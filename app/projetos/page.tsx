import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { projects, projectsDescription, projectsPath, projectsTitle } from '@/lib/projects';
import { pageMetadata, webpage, breadcrumb } from '@/lib/seo';
import { contactHref, estimateHref } from '@/lib/services';
import { SITE_URL } from '@/lib/site';

const list = SITE_URL + projectsPath + '#lista';
export const metadata = pageMetadata(projectsPath, 'Portfólio de sites criados pela Ravyt Digital', projectsDescription);

export default function Projects() {
  return (
    <>
      <HomeNavigation />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            webpage(projectsPath, projectsTitle, projectsDescription, list),
            breadcrumb(projectsPath, projectsTitle),
            {
              '@type': 'ItemList',
              '@id': list,
              itemListElement: projects.map((project, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                  '@type': 'WebSite',
                  name: project.name,
                  url: project.url,
                  creator: { '@id': SITE_URL + '/#organization' },
                },
              })),
            },
          ],
        }}
      />
      <main className="studio landing" id="conteudo">
        <section className="projects-intro">
          <div className="frame">
            <span className="kicker">Portfólio</span>
            <h1>{projectsTitle}</h1>
            <p>Todos os sites desta página estão publicados. Abra, navegue pelo celular e veja como cada um apresenta o serviço e leva ao contato ou à inscrição.</p>
          </div>
        </section>
        {projects.map((project, i) => (
          <section key={project.id} id={project.id} className={i % 2 ? undefined : 'night'}>
            <div className="frame two project">
              <div className="project-shot">
                <img
                  src={'/projects/' + project.id + '-800.webp'}
                  srcSet={`/projects/${project.id}-480.webp 480w, /projects/${project.id}-800.webp 800w, /projects/${project.id}.webp 1280w`}
                  sizes="(max-width:760px) 92vw, 560px"
                  width={1280}
                  height={800}
                  loading={i ? 'lazy' : 'eager'}
                  alt={project.alt}
                />
              </div>
              <div>
                <span className="kicker">{project.area}</span>
                <h2>{project.name}</h2>
                <p>{project.summary}</p>
                <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <a className="underline-link" href={project.url} rel="noopener">
                  Abrir o site: {project.name} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </section>
        ))}
        <section>
          <div className="frame two">
            <div>
              <h2>Como seria o site do seu negócio?</h2>
              <p>Comece pelas páginas e pelos recursos de que precisa. A calculadora mostra o valor antes de você falar com a equipe.</p>
            </div>
            <div>
              <a className="action" href={estimateHref} data-quote-cta>
                Calcular o valor do meu site <span aria-hidden="true">→</span>
              </a>
              <a className="underline-link" href={contactHref} data-quote-cta>Solicitar orçamento ↗</a>
              <a className="underline-link" href="/site-profissional#investimento">Comparar valores por página ↗</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
