'use client';
import { useRef, useState } from 'react';
import { homeContent } from '@/lib/home-content';
import { Mockup } from './Showcase';
export default function PortfolioGallery({ projectId }: { projectId: string }) {
  const item = homeContent.projects.find((entry) => entry.id === projectId);
  const dialog = useRef<HTMLDialogElement>(null);
  const [project, select] = useState<(typeof homeContent.projects)[number]>();
  if (!item) return null;
  return (
    <>
      <div className="portfolio-grid">
        <div>
          <span className="kicker">Projeto conceitual</span>
          <h2>Exemplo de site para {item.id === 'nina-valenca' ? 'arquitetos' : 'engenheiros'}</h2>
          <p>{item.description}</p>
        </div>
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
        </article>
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
