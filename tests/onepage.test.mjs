import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
import worker from '../dist/server/index.js';
const env={ASSETS:{fetch:async()=>new Response('',{status:404})}},ctx={waitUntil(){},passThroughOnException(){}};
const request=(path,headers={})=>worker.fetch(new Request('https://www.ravyt.digital'+path,{headers}),env,ctx);
const visible=s=>s.replace(/<script\b[\s\S]*?<\/script>/g,'').replace(/<style\b[\s\S]*?<\/style>/g,'');
let html;const home=async()=>html??=(await(await request('/')).text());
test('home offers professional websites nationwide and keeps the estimator without sector portfolios',async()=>{
 const h=await home(),v=visible(h);assert.equal((await request('/')).status,200);assert.equal((v.match(/<h1[ >]/g)||[]).length,1);
 for(const id of ['inicio','servicos','aplicativos','simular-site','perguntas','como-funciona','contato','guias'])assert.ok(v.includes('id="'+id+'"'),id);
 for(const text of ['Criação de sites','Quanto custa criar um site','Teresina, Piauí','Calculadora de orçamento','De quantas páginas seu site precisa?','todo o Brasil','Blog ou portal','SEO e GEO','Desenvolvimento de aplicativos'])assert.ok(v.includes(text),text);
 assert.equal(v.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,''),'Criação de sites profissionais');
 assert.doesNotMatch(v,/Nina Valença|Vértice Norte|Projetos conceituais|id="(?:projetos|arquitetura|engenharia)"|href="[^"]*#projetos"/i);
 assert.doesNotMatch(v,/href="\/criacao-de-sites-para-(?:arquitetos|engenheiros)/);
 const logo = '/brand/ravyt-logo-high-contrast.webp';
 for(const region of ['header','footer']){
  const block=v.split('<'+region)[1]?.split('</'+region+'>')[0] || '';
  assert.ok(block.includes('src="'+logo+'"'),region);
 }
 assert.ok(!existsSync('public/brand/ravyt-logo-2026.webp'));
 const oldLogo=await request('/brand/ravyt-logo-2026.webp');
 assert.equal(oldLogo.status,301);
 assert.equal(oldLogo.headers.get('location'),'https://www.ravyt.digital'+logo);
 assert.ok(v.includes('href="#como-funciona"'));
 assert.ok(h.includes('/brand/ravyt-sites-profissionais.webp'));
 assert.match(v,/empresas e profissionais de todo o Brasil/);
 assert.doesNotMatch(v.match(/<h1[ >][\s\S]*?<\/h1>/)?.[0] || '',/arquiteto|engenheiro/i);
 assert.doesNotMatch(v,/Qual é a sua área de atuação|perdendo clientes|class="wa-float"|<form[ >]/);
 const intro=v.split('id="inicio"')[1].split('id="servicos"')[0];
 assert.ok(intro.includes('De Teresina para todo o Brasil'));
 assert.ok(v.includes('Minha empresa fica em São Paulo. Posso contratar a Ravyt?'));
 assert.ok(intro.includes('href="#simular-site"'));
 assert.equal((v.match(/id="simular-site"/g)||[]).length,1);
 assert.ok(intro.includes('id="simular-site"'));
 assert.equal((intro.match(/name="site-estimate-structure"/g)||[]).length,6);
 for(const amount of ['700,00','1.050,00','1.400,00','1.750,00','2.100,00'])assert.ok(intro.includes(amount),amount);
 assert.doesNotMatch(v,/R\$\s*0,00|lojas? virtu(?:al|ais)/i);
 const work=v.split('id="sites-criados"')[1].split('</section>')[0];
 assert.deepEqual([...work.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['/projetos#ananda-oliveira','/projetos#capoeira-haute-savoie','/projetos#cerest-tiangua','/projetos']);
 assert.equal((v.match(/src="\/projects\//g)||[]).length,3);
 assert.doesNotMatch(v,/projeto-antonia-moreira|francisca-antonia-neuro|\/projects\/antonia-moreira/);
 assert.doesNotMatch(h,/id="clientes"|Quem já trabalhou|depoimentos|\/testimonials\//i);
 assert.doesNotMatch(v,/59,90|Cartão NFC|domínio grátis|Google Meu Negócio|data-plan-click|href="\/#planos"/);
 assert.match(h,/<title>Criação de Sites Profissionais \| Ravyt Digital<\/title>/);
});
test('old diagnostic and contact URLs lead to the quote form; retired content keeps Gone semantics',async()=>{
 for(const path of ['/contato','/diagnostico','/diagnosticos','/en/diagnostico','/fr/diagnostico']){const r=await request(path);assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://www.ravyt.digital/proposta');}
 for(const [path,id]of [['/politica-de-privacidade','privacidade'],['/politica-de-cookies','cookies'],['/termos','termos']]){const r=await request(path);assert.equal(r.status,301);assert.equal(new URL(r.headers.get('location')).hash,'#'+id);}
 for(const path of ['/seo','/cases','/sobre','/fr/seo','/google-meu-negocio','/blog/antigo','/blog/site-ou-aplicativo','/recursos/checklist-presenca-google']){const r=await request(path);assert.equal(r.status,410,path);assert.equal(r.headers.get('x-robots-tag'),'noindex');}
 assert.equal((await request('/inexistente')).status,404);
});
test('local brand assets, legal dialogs and responsive safeguards remain available on both pages',async()=>{
 for(const path of ['/','/indique','/site-profissional']){const h=visible(await(await request(path)).text());for(const [tag]of h.matchAll(/<img\b[^>]*>/g)){assert.match(tag,/width="\d+"/);assert.match(tag,/height="\d+"/);assert.match(tag,/alt="[^"]+"/);const src=tag.match(/src="([^"]+)"/)[1];assert.ok(existsSync('public'+src));}for(const id of ['privacidade','termos'])assert.ok(h.includes('id="'+id+'"'));}
 const css=readFileSync('app/globals.css','utf8');assert.match(css,/prefers-reduced-motion/);assert.match(css,/max-width:600px/);assert.match(css,/--paper:#050C13/);assert.match(css,/--copper:#EF5309/);const analytics=readFileSync('components/Analytics.tsx','utf8');assert.doesNotMatch(analytics,/leadFields|\.answers|\.phone|\.name|profile:/);
});
test('only the public site aliases redirect to the canonical host with path and campaign intact',async()=>{
 const origins=['http://ravytdigital.com','https://ravytdigital.com','http://www.ravytdigital.com','https://www.ravytdigital.com','http://ravyt.digital','https://ravyt.digital','http://www.ravyt.digital'];
 for(const origin of origins){
  for(const method of ['GET','HEAD']){
   for(const path of ['/','/criacao-de-sites-em-teresina','/site-profissional']){
    const suffix=path+'?utm_source=campaign&utm_medium=cpc&ref=a%2Fb';
    const r=await worker.fetch(new Request(origin+suffix,{method}),env,ctx);
    assert.equal(r.status,308,origin+suffix);
    assert.equal(r.headers.get('location'),'https://www.ravyt.digital'+suffix);
   }
  }
  for(const [from,to] of [['/blog/','https://www.ravyt.digital/blog'],['/sites','https://www.ravyt.digital/site-profissional'],['/contato','https://www.ravyt.digital/proposta']]){
   const r=await worker.fetch(new Request(origin+from+'?ref=partner'),env,ctx);
   assert.equal(r.status,301);
   assert.equal(r.headers.get('location'),to+'?ref=partner');
  }
 }
 assert.equal((await request('/')).headers.get('cache-control'),'no-cache, max-age=0, must-revalidate');
});

test('old page links and sitemap move to the matching canonical path',async()=>{
 const old='https://ravytdigital.com', current='https://www.ravyt.digital';
 const xml=await(await request('/sitemap.xml')).text();
 const urls=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
 assert.equal(urls.length,18);
 for(const url of [...urls,current+'/sitemap.xml']){
  assert.equal(new URL(url).origin,current);
  const r=await worker.fetch(new Request(url.replace(current,old)),env,ctx);
  assert.equal(r.status,308);
  assert.equal(r.headers.get('location'),url);
 }
});

test('quote buttons lead to a working home contact or estimate destination',async()=>{
 const h=visible(await home());
 assert.ok(!h.includes('href="https://wa.me/'), 'WhatsApp only after review');
 for(const tag of h.match(/<a [^>]*data-quote-cta[^>]*>/g)||[]) assert.ok(tag.includes('href="#simular-site"'),tag);
 assert.equal((h.split('id="perguntas"')[1].split('</section>')[0].match(/<details[ >]/g)||[]).length,8);
 assert.doesNotMatch(h, /<details[^>]+open/);
 for(const path of ['/aplicativos','/criacao-de-aplicativos']){
 const response=await request(path);assert.equal(response.status,301);assert.equal(new URL(response.headers.get('location')).pathname,'/desenvolvimento-de-aplicativos-em-teresina');
 }
 const categories=[...h.matchAll(/name="site-estimate-category"[^>]* value="([^"]+)"/g)].map(([,value])=>value);
 assert.deepEqual(categories,['site','special']);
 for(const [legacyPath,destination] of [['/?projeto=aplicativo&utm_source=old','/?utm_source=old'],['/proposta?projeto=site-e-aplicativo','/proposta']]){
  const response=await request(legacyPath);
  assert.equal(response.status,301);
  assert.equal(response.headers.get('location'),'https://www.ravyt.digital'+destination);
 }
 for(const path of ['/','/site-profissional']){
  const page=visible(await(await request(path)).text());
  const links=[...page.matchAll(/href="([^"]+)" data-quote-cta/g)];
  assert.ok(links.length>0,path);
  for(const [,href] of links) {
    const target=new URL(href,'https://www.ravyt.digital');
    assert.ok(['/#simular-site','/#contato','/criacao-de-sites-para-arquitetos','/criacao-de-sites-para-engenheiros','/desenvolvimento-de-aplicativos-em-teresina'].includes(target.pathname+target.hash),href);
    assert.equal(target.search,'',path);
  }
 }
 const form=visible(await(await request('/proposta?projeto=site')).text());
 assert.ok(form.includes('value="site" selected'));
 assert.match(form,/Enviar pedido de orçamento/);
 assert.doesNotMatch(form,/R\$|name="plan"|Site Essencial|Google Meu Negócio/i);
 const legacy=await request('/proposta?plano=profissional&segmento=arquitetura&utm_source=old');
 assert.equal(legacy.status,301);
 const target=new URL(legacy.headers.get('location'));
 assert.equal(target.searchParams.get('projeto'),'site');
 assert.equal(target.searchParams.get('segmento'),'arquitetura');
 assert.equal(target.searchParams.get('utm_source'),'old');
 assert.ok(!target.searchParams.has('plano'));
});
test('proposal submissions require same origin and consent, preserve attribution and tolerate retries',async()=>{
 const origin='https://www.ravyt.digital',records=new Map();
 const database={prepare:()=>({bind:(...params)=>({run:async()=>{if(!records.has(params[0]))records.set(params[0],params);}})})};
 const fields={requestId:'382317da-11e4-4b00-8f91-13695b3c6c18',kind:'proposta',consent:'sim',name:'Teste',business:'Empresa teste',contact:'teste@example.com',description:'Dados fictícios para teste.',projectType:'site',referral:'parceiro-1',campaign:{utm_source:'instagram'}};
 const send=(data,from=origin)=>worker.fetch(new Request(origin+'/api/propostas',{method:'POST',headers:{origin:from,'Content-Type':'application/json'},body:JSON.stringify(data)}),{...env,DB:database},ctx);
 assert.equal((await send(fields,'https://example.com')).status,403);
 assert.equal((await send({...fields,consent:''})).status,400);
 assert.equal((await send({...fields,contact:'incompleto'})).status,400);
 for(const projectType of ['invalido','site-e-aplicativo']){
  assert.equal((await send({...fields,projectType,plan:'profissional'})).status,400);
 }
 const first=await send(fields), second=await send(fields);
 assert.equal(first.status,201); assert.deepEqual(await first.json(),await second.json());
 assert.equal(records.size,1); assert.equal([...records.values()][0][7],'site'); assert.equal([...records.values()][0][8],'parceiro-1'); assert.equal([...records.values()][0][9],'instagram');
 const nicheId='382317da-11e4-4b00-8f91-13695b3c6c19';
 const niche=await send({...fields,requestId:nicheId,projectType:undefined,plan:'profissional',segment:'arquitetura'});
 assert.equal(niche.status,201); assert.equal(records.get(nicheId)[7],'site');
 assert.equal(records.get(nicheId)[6],'Página de origem: Arquitetura e interiores\n\n'+fields.description);
 assert.equal([...records.values()][0][6],fields.description);
 const appId='382317da-11e4-4b00-8f91-13695b3c6c20';
 assert.equal((await send({...fields,requestId:appId,projectType:'aplicativo'})).status,201);
 assert.equal(records.get(appId)[7],'aplicativo');

});
