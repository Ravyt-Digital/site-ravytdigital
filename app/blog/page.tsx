import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { blogPath, checklist } from '@/lib/blog';
import { pageMetadata, webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const title = 'Blog sobre criação de sites e SEO | Ravyt Digital';
const description = 'Guias da Ravyt Digital para planejar seu site, organizar o conteúdo e facilitar os pedidos de orçamento dos seus clientes.';
export const metadata = pageMetadata(blogPath, title, description);

export default function Blog() {
  return <>
    <HomeNavigation />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      {...webpage(blogPath,title,description),'@type':'CollectionPage',hasPart:{'@id':SITE_URL+checklist.path+'#article'}},
      breadcrumb(blogPath,'Blog'),
    ]}} />
    <main id="conteudo" className="studio journal">
      <section className="frame">
        <span className="kicker">Blog da Ravyt Digital</span>
        <h1>Como planejar o site da sua empresa</h1>
        <article className="journal-feature">
          <div>
            <span className="kicker">Arquitetura e engenharia</span>
            <h2><a href={checklist.path}>{checklist.title}</a></h2>
            <p>{checklist.description}</p>
            <a className="underline-link" href={checklist.path}>Ler o checklist →</a>
          </div>
          <aside className="night">
            <h2>Quanto custa criar seu site?</h2>
            <p>Escolha o número de páginas e os recursos que precisa. Veja o valor antes de falar com a equipe.</p>
            <a className="action" href="/#simular-site" data-quote-cta>Calcular orçamento →</a>
          </aside>
        </article>
      </section>
    </main>
    <SiteFooter />
  </>;
}
