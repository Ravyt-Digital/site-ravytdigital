import { projectsHref, contactHref, estimateHref } from '@/lib/services';
import PortfolioGallery from './PortfolioGallery';
import HomeNavigation from './HomeNavigation';
import SiteFooter from './SiteFooter';
import StructuredData from './StructuredData';
import { Photo, AppDemo, HeroPhoto, whatsapp } from './Showcase';
import { pages } from '@/lib/landing';
import { webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export default function Landing({ kind }: { kind: keyof typeof pages }) {
  const p = pages[kind],
    path = '/' + p.slug,
    url = SITE_URL + path,
    app = kind === 'apps',
    local = kind === 'teresina' || app;
  const service = {
    '@type': 'Service',
    '@id': url + '#service',
    name: p.title,
    url,
    provider: { '@id': SITE_URL + '/#organization' },
    areaServed: local
      ? { '@type': 'City', name: 'Teresina', containedInPlace: { '@type': 'State', name: 'Piauí' } }
      : { '@type': 'Country', name: 'Brasil' },
  };
  return (
    <>
      <HomeNavigation />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [service, webpage(path, p.title, p.description, service['@id']), breadcrumb(path, p.title)],
        }}
      />
      <main className="studio landing" id="conteudo">
        <section>
          <div className="frame two">
            <div>
              <span className="kicker">{p.label}</span>
              <h1>{p.title}</h1>
              <p>{p.intro}</p>
              <a className="action" href={contactHref} data-quote-cta>
                Solicitar orçamento <span>→</span>
              </a>
              {!app && (
                <a className="underline-link" href={local ? projectsHref : '#projetos'}>
                  {local ? 'Ver projetos' : 'Ver exemplo de site'} ↗
                </a>
              )}
            </div>
            {app ? <AppDemo /> : local ? <HeroPhoto /> : <Photo arch={kind === 'arquitetos'} />}
          </div>
        </section>
        <section className="night">
          <div className="frame">
            <h2>{p.heading}</h2>
            <ol className="columns steps">
              {p.items.map(([h, d], i) => (
                <li key={h}>
                  <strong>0{i + 1}.</strong>
                  <h3>{h}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        {(kind === 'arquitetos' || kind === 'engenheiros') && (
          <section id="projetos">
            <div className="frame">
              <PortfolioGallery projectId={kind === 'arquitetos' ? 'nina-valenca' : 'vertice-norte'} />
            </div>
          </section>
        )}
        <section>
          <div className="frame two">
            <div>
              <h2>{p.detail}</h2>
              <p>{p.body}</p>
              <p>{p.note}</p>
            </div>
            <div>
              {app ? (
                <a
                  className="action"
                  href={
                    whatsapp +
                    '?text=' +
                    encodeURIComponent('Olá, quero conversar sobre um aplicativo sob medida.')
                  }
                  data-contact-cta
                >
                  Falar sobre meu aplicativo ↗
                </a>
              ) : (
                <>
                  <a className="action" href={estimateHref} data-quote-cta>
                    Simular o valor do meu site <span>→</span>
                  </a>
                  <a href="/site-profissional#investimento" className="underline-link">
                    Comparar valores por página ↗
                  </a>
                  {Object.values(pages)
                    .filter((s) => s !== p && s !== pages.apps)
                    .map((s) => (
                      <a key={s.slug} className="underline-link" href={'/' + s.slug}>
                        {s.title} ↗
                      </a>
                    ))}
                </>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
