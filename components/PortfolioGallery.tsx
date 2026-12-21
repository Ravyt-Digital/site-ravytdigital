'use client';
import { useRef, useState } from 'react';
import { homeContent } from '@/lib/home-content';
import { Mockup } from './Showcase';
export default function PortfolioGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [project, select] = useState<(typeof homeContent.projects)[number]>();
  return (
    <>
      <div className="portfolio-grid">
        {[...homeContent.projects].reverse().map((item) => (
          <article id={'projeto-' + item.id} key={item.id}>
            <button
              type="button"
              onClick={() => {
                select(item);
                dialog.current?.showModal();
              }}
              aria-label={'Visualizar projeto ' + item.name}
            >
              <Mockup item={item} />
              <span className="project-title">
                {item.name} <span>↗</span>
              </span>
              <span>
                {item.id === 'nina-valenca'
                  ? 'Portfólio de arquitetura e interiores.'
                  : 'Site institucional para engenharia civil.'}
              </span>
              <span className="underline-link">Visualizar projeto →</span>
            </button>
            {item.id === 'nina-valenca' ? (
              <a className="underline-link" id="arquitetura" href="/criacao-de-sites-para-arquitetos">
                Sites para arquitetos <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <a className="underline-link" id="engenharia" href="/criacao-de-sites-para-engenheiros">
                Sites para engenheiros <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="rv-project-dialog"
        aria-labelledby="project-title"
        onClose={() => select(undefined)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {project && (
          <>
            <div className="rv-project-dialog-header">
              <h3 id="project-title">{project.name}</h3>
              <button type="button" onClick={() => dialog.current?.close()}>
                Fechar ×
              </button>
            </div>
            <img src={project.image} alt={'Captura ampliada de ' + project.name} width={1440} height={689} />
            <p>Projeto conceitual · {project.description}</p>
          </>
        )}
      </dialog>
    </>
  );
}
