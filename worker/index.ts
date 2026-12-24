import {handleImageOptimization,DEFAULT_DEVICE_SIZES,DEFAULT_IMAGE_SIZES} from 'vinext/server/image-optimization';
import handler from 'vinext/server/app-router-entry';
import {quotePath, websitePath} from '@/lib/services';
import {articles, blogPath, checklist} from '@/lib/blog';
import {SITE_URL} from '@/lib/site';
import {siteSegments} from '@/lib/site-segments';
import {submitProposal, type ProposalDatabase} from './proposals';
interface Env{DB?:ProposalDatabase;ASSETS:Fetcher;IMAGES:{input(stream:ReadableStream):{transform(options:Record<string,unknown>):{output(options:{format:string;quality:number}):Promise<{response():Response}>}}};}
interface ExecutionContext{waitUntil(promise:Promise<unknown>):void;passThroughOnException():void;}
const sectionRedirects:Record<string,string>={'/politica-de-privacidade':'privacidade','/privacidade':'privacidade','/politica-de-cookies':'cookies','/termos-de-uso':'termos','/termos':'termos',
};
const retired=['/quanto-custa-criar-um-site','/site-institucional-paginas-essenciais','/seo','/google-meu-negocio','/quanto-custa-google-meu-negocio','/minha-empresa-nao-aparece-no-google','/como-colocar-empresa-no-google-maps','/sites-para-moveis-planejados','/cases','/sobre','/autores/ytala-cabral','/servicos'];
const contentRedirects: Record<string,string> = {
 [siteSegments.arquitetura.path]:'/criacao-de-sites-para-arquitetos',
 [siteSegments.engenharia.path]:'/criacao-de-sites-para-engenheiros',
 '/brand/ravyt-logo-2026.webp':'/brand/ravyt-logo-high-contrast.webp',
 '/sites':websitePath,
 '/aplicativos':'/desenvolvimento-de-aplicativos-em-teresina',
 '/criacao-de-aplicativos':'/desenvolvimento-de-aplicativos-em-teresina',
 '/orcamento':quotePath,
 '/planos':quotePath,
 '/criacao-de-sites-online':'/site-profissional',
 '/servicos/criacao-de-sites':'/site-profissional',
};
const canonicalHost = new URL(SITE_URL).hostname;
const siteHosts = new Set([canonicalHost, 'ravyt.digital', 'ravytdigital.com', 'www.ravytdigital.com']);
const translatedRoutes = new Set([websitePath, quotePath]);
export default {async fetch(request:Request,env:Env,ctx:ExecutionContext):Promise<Response>{
 const url=new URL(request.url),path=url.pathname.replace(/\/$/,'')||'/',raw=path.replace(/^\/(en|fr|es)(?=\/|$)/,'')||'/';
 const reading = request.method==='GET' || request.method==='HEAD';
 // Only the former Blogger hostname uses these legacy paths.
 if(url.hostname==='blog.ravytdigital.com'){
  if(!reading) return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  const destination = path==='/2026/12/blog-post.html' ? checklist.path
   : path==='/sitemap.xml' || path==='/robots.txt' ? path
   : path==='/' || path.startsWith('/search') || path==='/2026/12' ? blogPath : null;
  if(!destination) return new Response(null,{status:410,headers:{'X-Robots-Tag':'noindex'}});
  const next=new URL(destination,SITE_URL);
  next.search=url.search;
  next.searchParams.delete('m');
  // Avoid reusing cached 301 responses from the former /blog -> Blogger redirect.
  if(destination===blogPath && !next.search) next.searchParams.set('via','blogger');
  return Response.redirect(next.href,301);
 }
 // Normalize before route-specific redirects so old campaigns land in a single hop.
 const redirectHost = reading && siteHosts.has(url.hostname) && url.origin!==SITE_URL;
 if(redirectHost){
  url.protocol='https:';
  url.host=canonicalHost;
  url.port='';
 }
 if(raw===blogPath && url.pathname!==blogPath){
  url.pathname=blogPath;
  url.searchParams.delete('lang');
  return Response.redirect(url.href,301);
 }
 const target=(Object.hasOwn(contentRedirects,raw)?contentRedirects[raw]:undefined)??(path!==raw&&translatedRoutes.has(raw)?raw:undefined);
 if(target){url.pathname=target;url.searchParams.delete('lang');return Response.redirect(url.href,301);}
 if(raw!=='/'&&Object.hasOwn(sectionRedirects,raw)){url.pathname='/';url.hash=sectionRedirects[raw];url.searchParams.delete('lang');return Response.redirect(url.href,301);}
 if(path!=='/'&&url.pathname.endsWith('/')){url.pathname=path;return Response.redirect(url.href,308);}
 if(['/diagnostico','/diagnosticos','/contato'].includes(raw)){url.pathname=quotePath;url.searchParams.delete('lang');return Response.redirect(url.href,301);}
 if((path==='/'&&url.searchParams.get('projeto')==='aplicativo')||((path==='/'||path===quotePath)&&url.searchParams.get('projeto')==='site-e-aplicativo')){
  url.searchParams.delete('projeto');
  return Response.redirect(url.href,301);
 }
 if(path===quotePath&&url.searchParams.has('plano')){
  const plan=url.searchParams.get('plano');
  url.searchParams.delete('plano');
  if(!url.searchParams.has('projeto')&&['essencial','profissional','sob-medida'].includes(plan??''))url.searchParams.set('projeto','site');
  return Response.redirect(url.href,301);
 }
 if(path!=='/'&&raw==='/'){url.pathname='/';url.searchParams.delete('lang');return Response.redirect(url.href,301);}
 if(retired.includes(raw)||(raw.startsWith('/blog/') && !articles.some(a=>a.path===raw))||/^\/recursos(?:\/|$)/.test(raw)||['/gestao-de-midias-sociais','/quanto-custa-gestao-de-midias-sociais','/social-media-para-psicologos-parentais'].includes(raw))return new Response('Este conteúdo foi retirado do site. Acesse a página principal em https://www.ravyt.digital.',{status:410,headers:{'Content-Type':'text/plain; charset=utf-8','X-Robots-Tag':'noindex'}});
 if(/^\/campanhas\/2026-11\/(?:criativos\.html|ravyt-59-90-(?:feed|stories)\.png)$/.test(path)){url.pathname='/site-profissional';return Response.redirect(url.href,302);}
 if(redirectHost) return Response.redirect(url.href,308);
 if(path==='/api/propostas'&&request.method==='POST')return submitProposal(request,env.DB);
 if(path==='/_vinext/image')return handleImageOptimization(request,{fetchAsset:p=>env.ASSETS.fetch(new Request(new URL(p,request.url))),transformImage:async(body,{width,format,quality})=>(await env.IMAGES.input(body).transform(width>0?{width}:{}).output({format,quality})).response()},[...DEFAULT_DEVICE_SIZES,...DEFAULT_IMAGE_SIZES]);
 const response=await handler.fetch(request,env,ctx);
 if(response.status===404){const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex');return new Response(response.body,{status:404,headers});}
 // Revalidate successful HTML; hashed CSS/JS and images retain their cache policy.
 if(response.ok&&response.headers.get('Content-Type')?.includes('text/html')){
  const headers=new Headers(response.headers);
  headers.set('Cache-Control','no-cache, max-age=0, must-revalidate');
  if(path===quotePath)headers.set('X-Robots-Tag','noindex, follow');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
 }
 return response;
}};
