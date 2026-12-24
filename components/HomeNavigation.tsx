'use client';
import { blogLink } from '@/lib/blog';
import { homePath, contactHref } from '@/lib/services';
import { useState } from 'react';
import { websitePath } from '@/lib/services';
import { projectsPath } from '@/lib/projects';

const links = [
  ['Início', '/'],
  ['Sites', websitePath],
  ['Projetos', projectsPath],
  ['Aplicativos', '/#aplicativos'],
  ['Blog', blogLink],
];
const homeLinks = [
  ['Início', '#inicio'],
  ['Como funciona', '#como-funciona'],
  ['Valores', '#simular-site'],
  ['Dúvidas', '#perguntas'],
  ['Blog', blogLink],
];
export default function HomeNavigation({ calculator = false }: { calculator?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className={calculator ? 'brand-header estimate-header' : 'brand-header'}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <div className="frame">
        <a className="brand-home" href={homePath} aria-label="Ravyt Digital — início">
          {/* Reuse the original WebP contours. Red gives the silhouette, red minus blue isolates the chevron. */}
          <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
            <defs>
              <filter id="ravyt-on-light" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
                <feColorMatrix in="SourceGraphic" type="matrix" result="silhouette"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.14 0 0 0 -0.055" />
                <feColorMatrix in="SourceGraphic" type="matrix" result="accent"
                  values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.5 0 -2.5 0 -0.14" />
                <feFlood floodColor="#EF5309" result="orange" />
                <feComposite in="orange" in2="accent" operator="in" result="chevron" />
                <feFlood floodColor="#050C13" result="navy" />
                <feComposite in="chevron" in2="navy" operator="over" result="brand" />
                <feComposite in="brand" in2="silhouette" operator="in" />
              </filter>
            </defs>
          </svg>
          <img
            src="/brand/ravyt-logo-high-contrast.webp"
            width="900"
            height="300"
            alt="Ravyt Digital"
            style={{ filter: 'url(#ravyt-on-light)' }}
          />
        </a>
        <nav id="home-menu" className={open ? 'expanded' : ''} aria-label="Menu principal">
          {(calculator ? homeLinks : links).map(([label, url]) => (
            <a key={url} href={url} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-contact" href={calculator ? '#simular-site' : contactHref} data-quote-cta onClick={() => setOpen(false)}>
          {calculator ? <><span className="quote-new">Calcular orçamento</span><span className="quote-resume">Continuar orçamento</span></> : 'Solicitar orçamento'} <span aria-hidden="true">↗</span>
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
