import {SITE_URL} from './site';
import {agencyDescription, websitePath} from './services';
export const organization={'@type':'Organization','@id':SITE_URL+'/#organization',name:'Ravyt Digital',url:SITE_URL,address:{'@type':'PostalAddress',addressLocality:'Teresina',addressRegion:'PI',addressCountry:'BR'},legalName:'YTALA RAVENA DE SOUSA SILVA CABRAL CONTEUDO DIGITAL LTDA - ME',taxID:'26.114.696/0001-70',sameAs:['https://www.instagram.com/ravyt.digital/','https://www.linkedin.com/company/ravytdigital/'],email:'contatoravyt@gmail.com',logo:{'@type':'ImageObject',url:SITE_URL+'/brand/ravyt-logo-high-contrast.webp'},description:agencyDescription,areaServed:{'@type':'Country',name:'Brazil'},contactPoint:[{'@type':'ContactPoint',name:'Ravyt Digital',telephone:'+55-88-99677-7332',contactType:'Atendimento comercial',availableLanguage:'pt-BR'}]};
export const website={'@type':'WebSite','@id':SITE_URL+'/#website',url:SITE_URL,name:'Ravyt Digital',inLanguage:'pt-BR',publisher:{'@id':SITE_URL+'/#organization'}};
export const websiteService = {
  '@type':'Service',
  '@id':SITE_URL+websitePath+'#service',
  name:'Criação de sites profissionais',
  serviceType:'Criação e reformulação de sites institucionais e portfólios',
  description:agencyDescription,
  url:SITE_URL+websitePath,
  audience:{'@type':'Audience',audienceType:'Empresas e profissionais autônomos'},
  provider:{'@id':SITE_URL+'/#organization'},
  areaServed:{'@type':'Country',name:'Brasil'},
};
