import { homeContent } from '@/lib/home-content';

export const whatsapp = 'https://wa.me/5586995502940';
export function WhatsIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M16 2A14 14 0 0 0 3.9 23.1L2 30l7.2-1.9A14 14 0 1 0 16 2Zm0 2.5a11.5 11.5 0 1 1-5.8 21.4l-.5-.3-4.2 1.1 1.1-4.1-.3-.5A11.5 11.5 0 0 1 16 4.5ZM11 9.3c-.5 0-2.3 1.6-2.3 3.7 0 2 2 4.8 3.7 6.5 2 1.9 5.7 4 8 3.2 1.7-.5 2.5-1.7 2.5-3.2 0-.5-.4-.7-1.6-1.3l-2.2-1c-.5-.2-.8 0-1.1.4l-1.1 1.3c-.3.3-.6.4-1 .1-2.1-1-3-2-3.9-3.5-.2-.4-.1-.6.1-.9l1-1.3c.2-.4.2-.6 0-1l-1-2.6c-.2-.4-.6-.4-1.1-.4Z"
      />
    </svg>
  );
}
export function HeroPhoto() {
  return (
    <img
      className="hero-photo"
      src="/projects/casa-1440.webp"
      srcSet="/projects/casa-720.webp 720w, /projects/casa-1440.webp 1440w"
      sizes="(max-width:760px) 98vw, (max-width:1500px) 56vw, 800px"
      width={1440}
      height={960}
      alt="Site de arquitetura em um notebook e celular com a fachada de uma casa contemporânea"
      fetchPriority="high"
    />
  );
}
export function Photo({ arch = false, priority = false }: { arch?: boolean; priority?: boolean }) {
  return (
    <div className={'sector-photo' + (arch ? ' interiors' : '')}>
      <img
        src="/projects/obras.webp"
        alt={arch ? 'Sala de estar com jardim e painéis de madeira' : 'Estrutura de concreto armado em construção'}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        width={1800}
        height={600}
      />
    </div>
  );
}
export function Mockup({ item }: { item: (typeof homeContent.projects)[number] }) {
  return (
    <div className="display-kit">
      <div className="desktop-case">
        <img
          src={item.image.replace('.webp', '-800.webp')}
          srcSet={
            item.image.replace('.webp', '-480.webp') +
            ' 480w, ' +
            item.image.replace('.webp', '-800.webp') +
            ' 800w, ' +
            item.image +
            ' 1440w'
          }
          sizes="(max-width:760px) 85vw, 510px"
          width={1440}
          height={689}
          loading="lazy"
          alt={'Página inicial de ' + item.name}
        />
      </div>
      <div className="mobile-case" aria-hidden="true">
        <img
          src={item.image.replace('.webp', '-480.webp')}
          width={480}
          height={230}
          loading="lazy"
          alt={item.name}
        />
        <b>{item.name}</b>
      </div>
    </div>
  );
}
export function AppDemo({ general = false }: { general?: boolean }) {
  const tasks = general
    ? ['Confirmar pedido', 'Separar documentos', 'Enviar proposta']
    : ['Revisar projeto', 'Registrar vistoria', 'Enviar relatório'];
  return (
    <div
      className="app-demo"
      role="img"
      aria-label={general ? 'Exemplo de aplicativo para acompanhar pedidos e tarefas' : 'Exemplo de aplicativo de gestão de obras, com progresso, vistorias e tarefas'}
    >
      <div className="app-device">
        <div className="app-top">
          9:41 <i /> ▮▮▮
        </div>
        <b>{general ? 'Meus pedidos' : 'Minhas obras'}</b>
        {!general && <Photo />}
        <strong>{general ? 'Pedido nº 1042' : 'Residência Ipê'}</strong>
        <div className="app-line">
          Execução <b>65%</b>
        </div>
        <div className="app-bar" />
        <strong>Tarefas de hoje</strong>
        {tasks.map((a, i) => (
          <div key={a} className="app-task">
            <i>{!i ? '✓' : ''}</i>
            {a}
          </div>
        ))}
      </div>
    </div>
  );
}
