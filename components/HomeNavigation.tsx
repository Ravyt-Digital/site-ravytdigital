'use client';
import { homePath, contactHref } from '@/lib/services';
import { useState } from 'react';
import { websitePath } from '@/lib/services';

const links = [
  ['Início', '/'],
  ['Sites', websitePath],
  ['Aplicativos', '/#aplicativos'],
  ['Projetos', '/#projetos'],
  ['Blog', 'https://blog.ravytdigital.com/'],
];
export default function HomeNavigation({ sitesHref = websitePath }: { sitesHref?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="brand-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="frame">
        <a className="brand-home" href={homePath} aria-label="Ravyt Digital — início">
          <img src="/brand/ravyt-logo-2026.webp" width="875" height="235" alt="Ravyt Digital" />
        </a>
        <nav id="home-menu" className={open ? 'expanded' : ''} aria-label="Menu principal">
          {links.map(([label, url]) => (
            <a key={url} href={url === websitePath ? sitesHref : url} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-contact" href={contactHref} data-quote-cta onClick={() => setOpen(false)}>
          Solicitar orçamento <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="home-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            '×'
          ) : (
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2">
              <path d="M2 5h20M2 12h20M2 19h20" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
