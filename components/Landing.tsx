import { contactHref, estimateHref } from '@/lib/services';
import ArchitectureQuestions from './ArchitectureQuestions';
import EngineeringExamples from './EngineeringExamples';
import EngineeringQuestions from './EngineeringQuestions';
import { rates } from '@/lib/site-estimate';
import PortfolioGallery from './PortfolioGallery';
import HomeNavigation from './HomeNavigation';
import SiteFooter from './SiteFooter';
import StructuredData from './StructuredData';
import { Photo, AppDemo, HeroPhoto, whatsapp } from './Showcase';
import { pages } from '@/lib/landing';
import { checklist, upkeepCost } from '@/lib/blog';
import { detailsFor } from '@/lib/landing-details';
import { SitePlan, LandingAreas, LandingPrices, LandingWork, LandingChoose, LandingRules, LandingRequest, LandingQuestions } from './LandingSections';
import { webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

export default function Landing({ kind }: { kind: keyof typeof pages }) {
  const p = pages[kind],
    path = '/' + p.slug,
    url = SITE_URL + path,
    architecture = kind === 'arquitetos',
    engineering = kind === 'engenheiros',
    app = kind === 'apps',
    local = kind === 'teresina' || app,
    details = detailsFor(kind),
    sector = !local;
  const examplesHref = architecture || engineering ? '#projetos' : details?.prices ? '#precos' : '#duvidas';
  const examplesLabel = architecture || engineering ? 'Ver exemplo de site' : details?.prices ? 'Ver preços' : 'Tirar dúvidas';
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
              <a className="action" href={details?.prices ? estimateHref : contactHref} data-quote-cta>
                {details?.prices ? 'Calcular o valor do meu site' : 'Solicitar orçamento'} <span>→</span>
              </a>
              {kind === 'teresina' && (
                <a
                  className="underline-link"
                  data-contact-cta
                  href={whatsapp + '?text=' + encodeURIComponent(details!.questions.whatsapp)}
                >
                  Conversar pelo WhatsApp <span aria-hidden="true">↗</span>
                </a>
              )}
              {!app && (
                <a className="underline-link" href={examplesHref}>
                  {examplesLabel} <span aria-hidden="true">↓</span>
                </a>
              )}
            </div>
            {app ? <AppDemo /> : details?.plan ? <SitePlan plan={details.plan} /> : local || architecture ? <HeroPhoto /> : <Photo priority />}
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
        {details?.work && <LandingWork work={details.work} />}
        {details?.prices && <LandingPrices prices={details.prices} />}
        {details?.choose && <LandingChoose choose={details.choose} />}
        {details?.areas && <LandingAreas areas={details.areas} />}
        {details?.rules && <LandingRules rules={details.rules} />}
        {details?.request && <LandingRequest request={details.request} />}
        {(architecture || engineering) && (
          <section id="projetos">
            <div className="frame">
              <PortfolioGallery projectId={kind === 'arquitetos' ? 'nina-valenca' : 'vertice-norte'} />
            </div>
          </section>
        )}
        {engineering && <EngineeringExamples />}
        {architecture && (
          <section className="night">
            <div className="frame two">
              <div>
                <h2>O que você precisa saber para passar um orçamento?</h2>
                <p>Podemos incluir no seu site um formulário que pergunta a cidade, a metragem, os ambientes e a data prevista para começar. Você já tem um ponto de partida para a primeira conversa.</p>
                <a className="action" href={contactHref} data-quote-cta>
                  Quero um site para meu escritório <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="chats">
                <p>Uma pergunta comum</p>
                <blockquote>Quanto custa um projeto de interiores?</blockquote>
                <p>Exemplo de pedido com essas informações</p>
                <blockquote>Recebo em maio as chaves de um apartamento de 68 m² em Teresina. Quero integrar a sala à cozinha e montar um escritório no segundo quarto. Vocês fazem o projeto e acompanham a obra?</blockquote>
              </div>
            </div>
          </section>
        )}
        <section>
          <div className="frame two">
            <div>
              <h2>{p.detail}</h2>
              {sector && (
                <p>
                  <b>A partir de R$ {rates.base} para uma página com até cinco seções.</b>{' '}
                  Cada página adicional custa R$ {rates.page} na estrutura de até cinco páginas. Conteúdo, integrações e domínio podem ter custos à parte.
                </p>
              )}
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
                  <a href="/projetos" className="underline-link">
                    Ver sites criados pela Ravyt ↗
                  </a>
                  <a href="/site-profissional#investimento" className="underline-link">
                    Comparar valores por página ↗
                  </a>
                  <a href={upkeepCost.path} className="underline-link">
                    {upkeepCost.title} ↗
                  </a>
                  {(architecture || engineering) && <a href={checklist.path} className="underline-link">
                    {checklist.title} ↗
                  </a>}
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
        {architecture && <ArchitectureQuestions />}
        {engineering && <EngineeringQuestions />}
        {details && <LandingQuestions questions={details.questions} />}
      </main>
      <SiteFooter />
    </>
  );
}
