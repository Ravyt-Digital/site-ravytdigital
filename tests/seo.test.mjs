import test from 'node:test';import assert from 'node:assert/strict';import {existsSync} from 'node:fs';import worker from '../dist/server/index.js';
const ctx={waitUntil(){},passThroughOnException(){}},env={ASSETS:{fetch:async()=>new Response('',{status:404})}};
const origin='https://www.ravyt.digital';const request=(path,options)=>worker.fetch(new Request(origin+path,options),env,ctx);
const verticals=['/sites-para-escritorios-de-arquitetura','/sites-para-empresas-de-engenharia'];
const siteGuideRoutes=['/blog/checklist-site-arquitetos-engenheiros','/blog/landing-page-para-advogado','/blog/site-institucional','/blog/meu-site-nao-aparece-no-google','/blog/quanto-custa-manter-um-site'];
const smallBusinessRoutes=['/blog/como-preencher-um-recibo','/blog/como-fazer-um-orcamento-de-servico','/blog/como-divulgar-meu-trabalho'];
const articleRoutes=[...siteGuideRoutes,...smallBusinessRoutes];
const removedArticleRoutes=['/quanto-custa-criar-um-site','/site-institucional-paginas-essenciais','/blog/instagram-nao-substitui-site-proprio','/blog/site-bonito-nao-basta','/blog/dominio-e-hospedagem','/blog/como-escolher-tecnologia-do-site','/blog/como-montar-portfolio-de-arquitetura-e-engenharia'];
const serviceRoutes=['/site-profissional','/criacao-de-sites-em-teresina','/criacao-de-sites-para-arquitetos','/criacao-de-sites-para-engenheiros','/criacao-de-sites-para-advogados','/criacao-de-sites-para-dentistas','/criacao-de-sites-para-medicos','/criacao-de-sites-para-contabilidade','/criacao-de-sites-para-industrias','/criacao-de-sites-para-corretoras-de-seguros','/desenvolvimento-de-aplicativos-em-teresina'];
const routes=['/','/projetos','/indique',...serviceRoutes,'/blog',...articleRoutes];
const rendered=new Map();const html=async path=>{if(!rendered.has(path))rendered.set(path,await(await request(path)).text());return rendered.get(path)};
const visible=h=>h.replace(/<script\b[\s\S]*?<\/script>/g,'').replace(/<style\b[\s\S]*?<\/style>/g,'');
test('every indexable page has unique server-rendered metadata and a self canonical',async()=>{
 const titles=new Set(),descriptions=new Set();for(const path of routes){const r=await request(path);assert.equal(r.status,200,path);const h=await html(path);const title=h.match(/<title>(.*?)<\/title>/s)?.[1],description=h.match(/<meta name="description" content="([^"]+)"/)?.[1];assert.ok(title);assert.ok(description);titles.add(title);descriptions.add(description);assert.equal((visible(h).match(/<h1(?:\s|>)/g)||[]).length,1,path);assert.ok(h.includes('lang="pt-BR"'));assert.ok(h.includes('rel="canonical" href="'+origin+path+'"'));assert.ok(h.includes('property="og:url" content="'+origin+path+'"'));assert.ok(h.includes('name="twitter:title" content="'+title+'"'));assert.doesNotMatch(h,/<meta[^>]+content="noindex/);}
 assert.ok(titles.has('Criação de Sites em Teresina: Preços e Etapas | Ravyt Digital'));
 for(const p of [...titles])assert.ok(p.length<=65,p);for(const d of descriptions)assert.ok(d.length<=165,d);
 assert.equal(titles.size,routes.length);assert.equal(descriptions.size,routes.length);
});
test('sitemap, robots, structured data and meaningful legacy redirects agree with current routes',async()=>{
 const sitemap=await(await request('/sitemap.xml')).text(),robots=await(await request('/robots.txt')).text();assert.equal((sitemap.match(/<loc>/g)||[]).length,routes.length);for(const p of routes)assert.ok(sitemap.includes('<loc>'+origin+p+'</loc>'));assert.match(robots,/Disallow: \/api\//);assert.match(robots,/Allow: \//);assert.match(robots,/Sitemap: https:\/\/www.ravyt.digital\/sitemap.xml/);
 for(const p of routes){const h=await html(p);const data=[...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));const nodes=data.flatMap(d=>d['@graph']||[d]);assert.ok(nodes.some(n=>n['@type']==='Organization' && n.logo?.url===origin+'/brand/ravyt-logo-high-contrast.webp'));assert.ok(nodes.some(n=>n['@type']==='WebSite'));assert.ok(!nodes.some(n=>n['@type']==='LocalBusiness'||n.aggregateRating));assert.ok(!nodes.some(n=>n.offers||n.price));if(p==='/'){assert.equal(nodes.find(n=>n['@type']==='Organization').address.addressLocality,'Teresina');assert.equal(nodes.find(n=>n['@type']==='Service').areaServed.name,'Brasil');assert.equal(nodes.filter(n=>n['@type']==='Service').length,1);}else if(serviceRoutes.includes(p)){const service=nodes.find(n=>n['@type']==='Service');assert.equal(service.url,origin+p);}else if(articleRoutes.includes(p)){assert.ok(nodes.some(n=>n['@type']==='Article'));const b=nodes.find(n=>n['@type']==='BreadcrumbList');assert.equal(b.itemListElement[1].item,origin+'/blog');assert.equal(b.itemListElement.at(-1).item,origin+p);}else if(p==='/blog'){assert.ok(nodes.some(n=>n['@type']==='CollectionPage'));}}

 for(const [oldPath,target] of [
  ['/sites','/site-profissional'],
  ['/orcamento','/proposta'],
  ['/planos','/proposta'],
 ]) {
  const legacy=await request(oldPath+'?utm_source=old');assert.equal(legacy.status,301);
  assert.equal(legacy.headers.get('location'),origin+target+'?utm_source=old');
 }
 const trailing=await request(routes[2]+'/');assert.equal(trailing.status,308);
 assert.equal(trailing.headers.get('location'),origin+routes[2]);
 assert.equal((await request('/proposta?projeto=site')).headers.get('x-robots-tag'),'noindex, follow');
 for(const path of ['/google-meu-negocio','/minha-empresa-nao-aparece-no-google','/como-colocar-empresa-no-google-maps','/quanto-custa-google-meu-negocio']){
  const retired=await request(path);assert.equal(retired.status,410);assert.equal(retired.headers.get('x-robots-tag'),'noindex');
 }

});
test('all rendered internal links, fragment targets and images resolve; the blog is on the main site',async()=>{
 const home=visible(await html('/'));
 const services=visible(await html('/site-profissional'));
 for(const p of routes.slice(1)){
  if(p.startsWith('/criacao-de-sites-para-') && !/para-(?:arquitetos|engenheiros)$/.test(p)) assert.ok(services.includes('href="'+p+'"'),p);
  else if(p.startsWith('/criacao-de-sites-para-')) assert.ok(services.includes('href="'+p+'#projetos"'),p);
  else if(p==='/blog') {
   assert.ok(home.includes('href="/blog?via=site"'));
   const page=await html('/blog?via=site');
   assert.ok(page.includes('rel="canonical" href="'+origin+'/blog"'));
   assert.ok(visible(page).includes('href="'+articleRoutes[0]+'"'));
  }
  else if(articleRoutes.includes(p)) assert.ok(visible(await html('/blog')).includes('href="'+p+'"'),p);
  else assert.ok(home.includes('href="'+p+'"'),p);
 }
 for(const path of routes) assert.doesNotMatch(visible(await html(path)),/href="https?:\/\/(?:www\.|blog\.)?ravytdigital\.com/i);
 for(const path of routes){const h=visible(await html(path));for(const [,href]of h.matchAll(/<a\b[^>]*href="([^"]+)"/g)){if(!href.startsWith('/')&&!href.startsWith('#'))continue;const u=new URL(href,origin+path);const target=visible(await html(u.pathname));assert.equal((await request(u.pathname)).status,200,path+' -> '+href);if(u.hash)assert.ok(target.includes('id="'+u.hash.slice(1)+'"'),path+' -> '+href);}
 for(const [tag,src]of [...h.matchAll(/(<img\b[^>]*src="([^"]+)"[^>]*>)/g)].map(m=>[m[1],m[2]])){assert.ok(existsSync('public'+src),src);assert.match(tag,/width="\d+"/);assert.match(tag,/height="\d+"/);}}
});
test('Blogger visitors reach the main site and removed articles return 410',async()=>{
 for(const [from,to] of [['/','/blog?via=blogger'],['/?utm_source=email','/blog?utm_source=email'],['/2026/12/blog-post.html?m=1&utm_source=email',articleRoutes[0]+'?utm_source=email'],['/sitemap.xml','/sitemap.xml']]){
  const response=await worker.fetch(new Request('https://blog.ravytdigital.com'+from),env,ctx);
  assert.equal(response.status,301);
  assert.equal(response.headers.get('location'),origin+to);
  assert.equal((await request(to)).status,200);
 }
 for(const path of ['/blog/','/en/blog','/fr/blog']){
  const response=await request(path+'?utm_source=old&lang=pt');
  assert.equal(response.status,301,path);
  assert.equal(response.headers.get('location'),origin+'/blog?utm_source=old');
 }
 for(const path of [...removedArticleRoutes,'/blog/antigo','/blog/como-escolher-tecnologia-site-ou-app','/blog/site-institucional-paginas-essenciais','/blog/criacao-de-site-profissional-para-empresas']){
  const response=await request(path);assert.equal(response.status,410,path);assert.equal(response.headers.get('x-robots-tag'),'noindex');
 }
 const sitemap=await(await request('/sitemap.xml')).text();
 assert.ok(sitemap.includes('/blog'));for(const path of removedArticleRoutes)assert.ok(!sitemap.includes(path));
});

test('analytics accepts only documented events and never stores injected fields or contact URLs',async()=>{
 for(const event of ['primary_cta_click','whatsapp_click','diagnostic_open','diagnostic_start','plan_click','quote_click','form_submit']){const r=await request('/api/analytics',{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify({event,path:'/diagnostico'})});assert.equal(r.status,204,event);}
 for(const body of [{event:'purchase',path:'/'},{event:'whatsapp_click',path:'/?phone=123'},{event:'page_view',path:'https://wa.me/123'}])assert.equal((await request('/api/analytics',{method:'POST',body:JSON.stringify(body)})).status,400);
 assert.equal((await request('/api/analytics',{method:'POST',headers:{origin:'https://foreign.example'},body:'{}'})).status,403);
});

test('old segment addresses lead to the corresponding service pages without losing campaign attribution',async()=>{
 const guide=serviceRoutes.at(-1);
 const examples=['Nina Valença Arquitetura','Vértice Norte Engenharia'];
 const sitemap=await(await request('/sitemap.xml')).text();
 for(const [index,id] of ['arquitetura','engenharia'].entries()){
  const destination=['/criacao-de-sites-para-arquitetos','/criacao-de-sites-para-engenheiros'][index];
  const path=verticals[index], proposal='/proposta?projeto=site&segmento='+id;
  for (const variant of [path,'/fr'+path+'/']){
   const response=await request(variant+'?utm_source=old&ref=partner&lang=pt');
   assert.equal(response.status,301);
   assert.equal(response.headers.get('location'),origin+destination+'?utm_source=old&ref=partner');
  }
  const page=visible(await html(destination));
  assert.ok(page.includes('id="projetos"'));
  assert.ok(page.includes(examples[index]));
  assert.ok(!page.includes(examples[1-index]));
  assert.ok(page.includes('Projeto conceitual'));
  assert.ok((await html('/')).includes('href="'+guide+'"'));
  assert.ok(!(await html('/site-profissional')).includes('href="'+path+'"'));
  assert.ok(!sitemap.includes(path));
  assert.match(visible(await html(proposal)),index===0?/tipos de projeto o escritório oferece/:/serviços técnicos sua empresa oferece/);
 }
});

test('architecture shows the portfolio, pricing, common questions and contact options',async()=>{
 const page=visible(await html('/criacao-de-sites-para-arquitetos'));
 assert.match(page,/Nina Valença Arquitetura/);
 assert.ok(page.includes('href="/#simular-site"'));
 assert.ok(page.includes('href="/#contato"'));
 assert.ok(page.includes('href="https://wa.me/5586995502940?text='));
 assert.ok(page.includes('Cada projeto conta como uma página?'));
 assert.ok(page.includes('sem expor o morador'));
 assert.ok((page.match(/<details[ >]/g)||[]).length>=5);
 assert.ok(!visible(await html('/criacao-de-sites-para-engenheiros')).includes('sem expor o morador'));
});

test('engineering includes its own quote examples, portfolio, pricing and contact options', async () => {
 const page=visible(await html('/criacao-de-sites-para-engenheiros'));
 assert.match(page,/Vértice Norte Engenharia/);
 assert.ok(page.includes('id="pedido-exemplo"'));
 assert.equal((page.match(/aria-controls="pedido-exemplo"/g)||[]).length,3);
 assert.equal((page.match(/aria-pressed="true"/g)||[]).length,1);
 for(const text of ['Vistoria','Projeto estrutural','Acompanhamento de obra','Trabalho com laudos e vistorias','Preciso de uma página para cada obra?']){
   assert.ok(page.includes(text),text);
 }
 assert.ok(page.includes('href="/#simular-site"'));
 assert.ok(page.includes('href="/#contato"'));
 const contact=page.match(/href="(https:\/\/wa\.me\/5586995502940\?text=[^"]+)"/)?.[1];
 assert.ok(contact && new URL(contact).searchParams.get('text').includes('serviços de engenharia'));
 assert.equal((page.split('id="duvidas"')[1].split('</section>')[0].match(/<details[ >]/g)||[]).length,6);
 const content=page.replace(/<[^>]+>/g,'');
 const values=visible(await html('/')).split('id="inicio"')[1].split('</section>')[0];
 const prices=[...values.matchAll(/<span class="rd-estimate-price">R\$\s*([\d.]+),00<\/span>/g)].map(m=>Number(m[1].replaceAll('.','')));
 assert.deepEqual(prices,[700,1050,1400,1750,2100]);
 assert.ok(content.includes('A partir de R$ '+prices[0]));
 assert.ok(content.includes('adicional custa R$ '+(prices[1]-prices[0])));
 for(const route of ['/','/criacao-de-sites-para-arquitetos','/criacao-de-sites-em-teresina','/desenvolvimento-de-aplicativos-em-teresina']){
   assert.ok(!visible(await html(route)).includes('id="pedido-exemplo"'),route);
 }
});

test('Teresina page answers price, area served and common questions in the initial HTML', async () => {
 const page=visible(await html('/criacao-de-sites-em-teresina'));
 assert.match(page,/<h1[^>]*>Criação de sites em Teresina<\/h1>/);
 const table=page.match(/<table\b[\s\S]*?<\/table>/)?.[0] || '';
 for(const price of ['700,00','1.050,00','1.400,00','1.750,00','2.100,00'])assert.ok(table.includes(price),price);
 assert.ok(page.includes('Timon'));
 assert.equal((page.split('id="duvidas"')[1].split('</section>')[0].match(/<details[ >]/g)||[]).length,6);
 assert.ok(!visible(await html('/')).includes('<h1>Criação de sites em Teresina'));
 const work=page.split('id="sites-criados"')[1].split('</section>')[0];
 assert.ok(work.includes('href="https://anandaoliveira.rvt.bio"'));
 assert.doesNotMatch(work,/Tianguá<|depoimento/);
 assert.equal((page.split('id="como-escolher"')[1].split('</section>')[0].match(/<h3/g)||[]).length,4);
 assert.match(page.split('</h1>')[1].split('</section>')[0],/href="\/#simular-site"[\s\S]*href="https:\/\/wa\.me\/5586995502940/);
 const main=visible(await html('/')).split('<main')[1].split('</main>')[0];
 assert.ok(main.includes('href="/criacao-de-sites-em-teresina"'));
});

test('regulated professions show the advertising rules, the source and no invented client', async () => {
 for(const [path,rule,source] of [
  ['/criacao-de-sites-para-advogados','Provimento 205/2021','oabes.org.br'],
  ['/criacao-de-sites-para-dentistas','responsável técnico','website.cfo.org.br'],
  ['/criacao-de-sites-para-medicos','Resolução CFM 2.336/2023','sistemas.cfm.org.br'],
  ['/criacao-de-sites-para-contabilidade','NBC PG 01','sindcontsp.org.br'],
 ]){
  const page=visible(await html(path));
  assert.ok(page.includes(rule),path);assert.ok(page.includes(source),path);
  assert.ok(page.includes('não substitui a consulta'),path);
  assert.ok(page.includes('href="/#simular-site"'),path);
  assert.doesNotMatch(page,/Nina Valença|Vértice Norte|depoimento|nossos clientes/i,path);
 }
});

test('the portfolio lists published client sites with working captures and no invented result', async () => {
 const page=visible(await html('/projetos'));
 for(const [id,name,url] of [
  ['ananda-oliveira','Ananda Oliveira','https://anandaoliveira.rvt.bio'],
  ['capoeira-haute-savoie','Capoeira Haute-Savoie','https://capoeirahautesavoie.rvt.bio'],
  ['cerest-tiangua','CEREST Tianguá','https://site-cerest-tiangua.tianguacerest.workers.dev/'],
 ]){
  assert.ok(page.includes(name),name);assert.ok(page.includes('href="'+url+'"'),url);
  for(const size of ['','-800','-480'])assert.ok(existsSync('public/projects/'+id+size+'.webp'),id+size);
 }
 assert.doesNotMatch(page,/Projeto conceitual|depoimento|\d+% (?:mais|de aumento)/i);
 for(const path of ['/site-profissional','/criacao-de-sites-para-medicos'])assert.ok(visible(await html(path)).includes('href="/projetos"'),path);
});

test('every page and structured data use only the current WhatsApp number',async()=>{
 for(const path of ['/','/site-profissional','/projetos','/indique','/blog','/criacao-de-sites-em-teresina']){
  const html=await(await request(path)).text();
  assert.doesNotMatch(html,/99677-?7332/,path);
  for(const [,number] of html.matchAll(/wa\.me\/(\d+)/g))assert.equal(number,'5586995502940',path);
 }
 assert.match(await(await request('/')).text(),/\+55-86-99550-2940/);
});

test('pages arrive as complete, ordered HTML for crawlers that do not run scripts',async()=>{
 for(const path of ['/','/site-profissional','/projetos','/blog/meu-site-nao-aparece-no-google']){
  assert.doesNotMatch(await(await request(path)).text(),/<template id="[PB]:|<div hidden id="S:/,path);
 }
});

test('the upkeep article shows sums that match the quoted supplier prices',async()=>{
 const page=visible(await html('/blog/quanto-custa-manter-um-site')).replace(/<!-- -->/g,'').replace(/\u00a0/g,' ');
 // 40; 40+38.99*12; +40.90*2*12; +100*12 and +400*12
 for(const value of ['R$ 40','R$ 508','R$ 1.489','R$ 2.689 a R$ 6.289','R$ 224 a R$ 524'])assert.ok(page.includes(value),value);
 assert.match(page,/consultados em 25 de dezembro de 2026/);
 assert.ok(visible(await html('/site-profissional')).includes('href="/blog/quanto-custa-manter-um-site"'));
});

test('blog guides receive contextual links from the home and the service pages',async()=>{
 const home=visible(await html('/'));
 // The first two guides serve one profession each, so that profession's page links to them.
 assert.ok(visible(await html('/criacao-de-sites-para-advogados')).includes('href="/blog/landing-page-para-advogado"'));
 for(const path of siteGuideRoutes.slice(2))assert.ok(home.includes('href="'+path+'"'),path);
 assert.ok(home.includes('href="/site-profissional#profissoes"'));
 assert.ok((await html('/site-profissional')).includes('id="profissoes"'));
 for(const path of ['/criacao-de-sites-em-teresina','/criacao-de-sites-para-medicos'])assert.ok(visible(await html(path)).includes('href="/blog/quanto-custa-manter-um-site"'),path);
});

test('the small business guides link to the free tools with a source tag, and the quote example adds up',async()=>{
 for(const path of smallBusinessRoutes){
  const page=visible(await html(path));
  for(const [,href] of page.matchAll(/href="(https:\/\/(?:recibo|demao)\.rvt\.bio[^"]*)"/g))assert.match(href,/\?utm_source=blog-ravyt$/,path);
  assert.match(page,/href="https:\/\/recibo\.rvt\.bio\//,path);
 }
 const quote=visible(await html(smallBusinessRoutes[1]));
 assert.equal((600+280+40)*1.15,1058);
 for(const value of ['R$ 600','R$ 280','R$ 40','R$ 920','R$ 138','R$ 1.058','R$ 423,20'])assert.ok(quote.includes(value),value);
});
