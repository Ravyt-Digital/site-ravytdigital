import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { articles, blogPath, checklist, institutionalSite, lawyerLandingPage, notOnGoogle, smallBusinessArticles, upkeepCost } from '@/lib/blog';
import { pageMetadata, webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const title = 'Blog sobre criação de sites e SEO | Ravyt Digital';
const description = 'Guias da Ravyt Digital para planejar seu site, organizar o conteúdo e facilitar os pedidos de orçamento dos seus clientes.';
export const metadata = pageMetadata(blogPath, title, description);

export default function Blog() {
  return <>
    <HomeNavigation />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      {...webpage(blogPath,title,description),'@type':'CollectionPage',hasPart:articles.map(a=>({'@id':SITE_URL+a.path+'#article'}))},
      breadcrumb(blogPath,'Blog'),
    ]}} />
    <main id="conteudo" className="studio journal">
      <section className="frame">
        <span className="kicker">Blog da Ravyt Digital</span>
        <h1>Como planejar o site da sua empresa</h1>
        <article className="journal-feature">
          <div>
            <span className="kicker">Custos do site</span>
            <h2><a href={upkeepCost.path}>{upkeepCost.title}</a></h2>
            <p>{upkeepCost.description}</p>
            <a className="underline-link" href={upkeepCost.path}>Ver as contas →</a>
          </div>
          <aside className="night">
            <h2>Quanto custa criar seu site?</h2>
            <p>Escolha o número de páginas e os recursos que precisa. Veja o valor antes de falar com a equipe.</p>
            <a className="action" href="/#simular-site" data-quote-cta>Calcular orçamento →</a>
          </aside>
        </article>
        <article className="journal-feature">
          <div>
            <span className="kicker">Planejamento do site</span>
            <h2><a href={institutionalSite.path}>{institutionalSite.title}</a></h2>
            <p>{institutionalSite.description}</p>
            <a className="underline-link" href={institutionalSite.path}>Ver os exemplos →</a>
          </div>
          <a href={institutionalSite.path} tabIndex={-1} aria-hidden="true"><img className="journal-cover" src={institutionalSite.image} alt="" width={1200} height={630} loading="lazy" decoding="async" /></a>
        </article>
        <article className="journal-feature">
          <div>
            <span className="kicker">Advocacia</span>
            <h2><a href={lawyerLandingPage.path}>{lawyerLandingPage.title}</a></h2>
            <p>{lawyerLandingPage.description}</p>
            <a className="underline-link" href={lawyerLandingPage.path}>Ver o exemplo →</a>
          </div>
          <a href={lawyerLandingPage.path} tabIndex={-1} aria-hidden="true"><img className="journal-cover" src={lawyerLandingPage.image} alt="" width={1200} height={630} loading="lazy" decoding="async" /></a>
        </article>
        <article className="journal-feature">
          <div>
            <span className="kicker">Aparecer no Google</span>
            <h2><a href={notOnGoogle.path}>{notOnGoogle.title}</a></h2>
            <p>{notOnGoogle.description}</p>
            <a className="underline-link" href={notOnGoogle.path}>Ler o guia →</a>
          </div>
        </article>
        <article className="journal-feature">
          <div>
            <span className="kicker">Arquitetura e engenharia</span>
            <h2><a href={checklist.path}>{checklist.title}</a></h2>
            <p>{checklist.description}</p>
            <a className="underline-link" href={checklist.path}>Ler o checklist →</a>
          </div>
        </article>
        {smallBusinessArticles.map(({path,title:name,description:summary}) => <article className="journal-feature" key={path}>
          <div>
            <span className="kicker">Autônomos e pequenos negócios</span>
            <h2><a href={path}>{name}</a></h2>
            <p>{summary}</p>
            <a className="underline-link" href={path}>Ler o guia →</a>
          </div>
        </article>)}
      </section>
    </main>
    <SiteFooter />
  </>;
}
