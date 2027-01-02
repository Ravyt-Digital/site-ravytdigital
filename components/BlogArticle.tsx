import type { ReactNode } from 'react';
import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { blogLink, blogPath } from '@/lib/blog';
import { webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const organization = {'@id': SITE_URL + '/#organization'};

export default function BlogArticle({article, date, dateLabel, children}: {
  article: {path: string; title: string; description: string; image?: string}; date: string; dateLabel: string; children: ReactNode;
}) {
  const {path,title,description,image} = article;
  const url = SITE_URL + path;
  return <>
    <HomeNavigation />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      webpage(path,title,description,url+'#article'),
      breadcrumb(path,title,{path:blogPath,name:'Blog'}),
      {'@type':'Article','@id':url+'#article',url,headline:title,description,inLanguage:'pt-BR',
        mainEntityOfPage:{'@id':url+'#webpage'},author:organization,publisher:organization,
        datePublished:date,dateModified:date,
        ...(image ? {image:SITE_URL+image} : {})},
    ]}} />
    <main id="conteudo" className="studio journal">
      <article className="frame journal-reading">
        <a className="kicker" href={blogLink}>← Blog da Ravyt Digital</a>
        <h1>{title}</h1>
        <p className="byline">Equipe Ravyt Digital · Publicado em <time dateTime={date}>{dateLabel}</time></p>
        {children}
      </article>
    </main>
    <SiteFooter />
  </>;
}
