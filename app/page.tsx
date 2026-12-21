import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import PortfolioGallery from '@/components/PortfolioGallery';
import SiteEstimate from '@/components/SiteEstimate';
import LeadSteps from '@/components/LeadSteps';
import StructuredData from '@/components/StructuredData';
import { webpage, pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { agencyTitle, agencyDescription } from '@/lib/services';
import { websiteService } from '@/lib/structured-data';
import { homeContent } from '@/lib/home-content';
import { rates } from '@/lib/site-estimate';
import { HeroPhoto, Mockup, AppDemo, whatsapp } from '@/components/Showcase';

const homeMeta = pageMetadata('/', agencyTitle, agencyDescription);
const shareImage = SITE_URL + '/brand/ravyt-sites-profissionais.webp';
export const metadata = {
  ...homeMeta,
  openGraph: {
    ...homeMeta.openGraph,
    images: [{ url: shareImage, width: 1200, height: 630, alt: agencyTitle }],
  },
  twitter: { ...homeMeta.twitter, images: [shareImage] },
};

const faqs = [
  [
    'Trabalho sozinho. Vale a pena ter um site?',
    'Sim. Você pode apresentar seus serviços profissionalmente mesmo trabalhando por conta própria.',
  ],
  [
    'Ainda não tenho portfólio. Posso criar meu site?',
    'Sim. Podemos começar pelos seus serviços, pela forma como você trabalha e pelas dúvidas mais comuns dos seus clientes.',
  ],
  ['Já tenho um site. Vocês podem melhorá-lo?', 'Sim. Também trabalhamos com a reformulação de sites existentes.'],
  ['Preciso entender de tecnologia?', 'Não. Você nos apresenta seu negócio e nós cuidamos da parte técnica.'],
  [
    'Quanto tempo demora para meu site ficar pronto?',
    'O prazo depende das funcionalidades escolhidas e será informado na proposta.',
  ],
  [
    'Quanto custa criar um site?',
    'A partir de R$ ' +
      rates.base +
      ' para uma estrutura de uma página com até cinco seções. Você pode usar nosso simulador para conhecer os valores.',
  ],
  [
    'Preciso pagar mensalidade?',
    'Oferecemos uma opção de hospedagem para sites estáticos. Domínio próprio e serviços adicionais podem gerar custos recorrentes.',
  ],
  [
    'Meu site vai aparecer no Google?',
    'Preparamos seu site para ser encontrado pelos mecanismos de busca. A posição nos resultados depende de diversos fatores.',
  ],
  [
    'Posso atualizar o site por conta própria?',
    'Depende da estrutura do site. Se quiser editar textos ou publicar fotos, avise no orçamento para avaliarmos uma opção com painel de edição.',
  ],
  [
    'Terei suporte após a entrega?',
    'Antes de fechar o projeto, confirme na proposta quais serviços de suporte estão incluídos, por quanto tempo e se há custos adicionais.',
  ],
  [
    'Vocês atendem todo o Brasil?',
    'Sim. A Ravyt Digital fica em Teresina, Piauí, e atende todo o Brasil. Todo o processo pode ser realizado pela internet, da primeira conversa até a entrega do seu site.',
  ],
];
const pains = [
  [
    'Depende de indicações para conseguir novos clientes?',
    'Quando as indicações diminuem, chegam menos pedidos de orçamento.',
    'M2 15l5-9 6 2m17 7-5-9-6 2M7 8l5 1 6-2 4 1 5 10-6 6-4 1-3-2M3 15l5 6 3-1 4 4m3-11-4 2c-3 1-4-2-2-4l3-3m3 5 8 7M8 21l2-3 3 2 2-1 3 3 2 1',
  ],
  [
    'Está cansado de competir por preço?',
    'O cliente pergunta quanto custa antes mesmo de entender o valor do seu trabalho.',
    'M3 17 17 3h12v12L15 29 3 17Zm18-8a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  ],
  [
    'Seus clientes sempre fazem as mesmas perguntas?',
    'Você perde tempo explicando no WhatsApp o que oferece, onde atende e como funciona.',
    'M3 7h23v21H3zM7 3h23v21M3 23l8-8 5 5 4-4 6 6M18 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  ],
  [
    'Seu cliente procura você no Google e encontra a concorrência?',
    'Até quem recebeu uma indicação pode desistir se não encontrar uma forma de falar com você.',
    'M24 14a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-3 7 9 9',
  ],
];
const options = [
  {
    title: 'Meu primeiro site',
    description: 'Reúna em um só lugar o que seus clientes precisam saber para contratar você.',
    items: ['Apresentação do negócio', 'Serviços e áreas de atendimento', 'Fotos e exemplos do seu trabalho', 'Contato pelo WhatsApp'],
    action: 'Quero criar meu site',
  },
  {
    title: 'Reformulação de site',
    description: 'Atualize um site que ficou difícil de usar ou já não representa o que você oferece.',
    items: ['Revisão das páginas atuais', 'Organização das informações', 'Navegação pelo celular', 'Acesso fácil ao orçamento'],
    action: 'Quero renovar meu site',
  },
] as const;
function CTA({
  children = 'Quero meu site profissional',
  href = '#contato',
}: {
  children?: string;
  href?: string;
}) {
  return (
    <a className="action" href={href} data-quote-cta>
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}
export default function Home() {
  return (
    <>
      <HomeNavigation sitesHref="#servicos" />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [webpage('/', agencyTitle, agencyDescription, websiteService['@id']), websiteService],
        }}
      />
      <main id="conteudo" className="studio">
        <section id="inicio" className="intro">
          <div className="frame intro-grid">
            <div className="intro-copy">
              <h1>
                <span className="kicker">Criação de sites profissionais</span>{' '}
                Você pode estar
                <br /> <span className="orange">perdendo clientes</span>
                <br /> por não ter um
                <br /> site profissional.
              </h1>
              <p>
                Criamos sites para empresas e profissionais de todo o Brasil. Apresente seus serviços e facilite o pedido de orçamento pelo WhatsApp.
              </p>
              <CTA />
              <a className="underline-link" href="#projetos">
                Ver projetos <span aria-hidden="true">↗</span>
              </a>
            </div>
            <HeroPhoto />
          </div>
        </section>

        <section className="night facts">
          <div className="frame">
            <h2>Quanto está custando não ter um site?</h2>
            <p>Veja o que os brasileiros pensam sobre empresas que não possuem um site.</p>
            <div className="columns stats">
              {[
                ['53%', 'Acreditam que a falta de um site transmite amadorismo.'],
                ['40%', 'Associam a ausência de um site à falta de transparência.'],
                [
                  '31%',
                  'Enxergam a falta de um site como sinal de dificuldade para acompanhar as mudanças no mundo digital.',
                ],
              ].map(([n, d]) => (
                <div key={n}>
                  <strong>{n}</strong>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <a
              className="source"
              href="https://www.metropoles.com/colunas/m-buzz/nike-adidas-e-amazon-sao-as-marcas-com-melhor-presenca-digital"
              target="_blank"
              rel="noopener noreferrer"
            >
              Fonte: Pesquisa Locaweb e Conversion, 2025, com 500 brasileiros de todas as regiões do país. ↗
            </a>
            <div className="action-line">
              <p>
                <b>
                  Você pode ser um excelente profissional e, ainda assim, passar a impressão errada na internet.
                </b>{' '}
                E o pior: o cliente que desiste antes de entrar em contato nunca aparece no seu WhatsApp.
              </p>
              <CTA />
            </div>
          </div>
        </section>

        <section>
          <div className="frame">
            <h2>Isso acontece com você?</h2>
            <div className="columns pains">
              {pains.map(([q, d, path]) => (
                <div key={q}>
                  <svg
                    viewBox="0 0 32 32"
                    aria-hidden="true"
                    width={52}
                    height={52}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.7}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    <path d={path} />
                  </svg>
                  <h3>{q}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <CTA>Quero mudar essa realidade</CTA>
          </div>
        </section>

        <section className="night" id="servicos">
          <div className="frame two">
            <div>
              <h2>
                Tenha um site que trabalhe por você <span className="orange">24 horas por dia.</span>
              </h2>
              <p>
                Mesmo quando você está atendendo outro cliente, quem chega ao site pode conhecer seus serviços, tirar dúvidas e pedir um orçamento.
              </p>
              <div className="benefits">
                {[
                  ['Mais autoridade', 'Mostre sua experiência e suas qualificações.'],
                  ['Mais visibilidade', 'Tenha a oportunidade de ser encontrado no Google.'],
                  ['Mais credibilidade', 'Mostre exemplos do seu trabalho e explique como é o atendimento.'],
                  [
                    'Contatos mais qualificados',
                    'Receba pedidos de orçamento com informações sobre o que o cliente precisa.',
                  ],
                ].map(([h, p]) => (
                  <div key={h}>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </div>
                ))}
              </div>
              <CTA />
            </div>
            <Mockup item={homeContent.projects[0]} />
          </div>
        </section>

        <section>
          <div className="frame">
            <h2>Você precisa criar um site ou renovar o que já tem?</h2>
            <div className="portfolio-grid">
              {options.map(({ title, description, items, action }) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <ul>
                    {items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <CTA>{action}</CTA>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="night">
          <div className="frame two">
            <div>
              <h2>Cansado de receber apenas um “quanto custa?”</h2>
              <p>Seu site pode ajudar a mudar a forma como os clientes chegam até você.</p>
              <p>
                Com um formulário personalizado, você pode conhecer as necessidades do cliente antes mesmo da
                primeira conversa.
              </p>
              <CTA>Quero receber contatos mais qualificados</CTA>
            </div>
            <div className="chats">
              <p>Imagine receber esta mensagem:</p>
              <blockquote>Quanto custa?</blockquote>
              <p>Agora imagine receber esta:</p>
              <blockquote>
                Olá! Vi no site que vocês atendem empresas. Preciso de atendimento mensal para duas unidades a partir de março. Podem me enviar uma proposta?
              </blockquote>
            </div>
          </div>
        </section>

        <section id="projetos">
          <div className="frame">
            <h2>Veja exemplos de sites que criamos.</h2>
            <p>Explore dois modelos e veja como apresentar serviços e trabalhos anteriores.</p>
            <PortfolioGallery />
            <div className="action-line">
              <p>Projetos conceituais desenvolvidos pela Ravyt Digital.</p>
              <CTA>Quero um site como esses</CTA>
            </div>
          </div>
        </section>

        <section className="night">
          <div className="frame two">
            <div>
              <h2>Tenho Instagram. Ainda preciso de um site?</h2>
              <p>
                Uma publicação desperta o interesse. No site, o cliente encontra seus serviços, vê exemplos e pede um orçamento sem precisar procurar entre os posts.
              </p>
              <p>Você pode colocar o link do site na bio e levar o cliente direto ao que ele procura.</p>
              <CTA />
            </div>
            <table>
              <thead>
                <tr>
                  <th>Instagram</th>
                  <th>Site profissional</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Publicações dispersas', 'Portfólio organizado'],
                  ['Dependência do algoritmo', 'Endereço próprio'],
                  ['Informações resumidas', 'Serviços detalhados'],
                  ['Conversas pelo direct', 'Pedidos de orçamento personalizados'],
                  ['Alcance nas redes sociais', 'Possibilidade de aparecer no Google'],
                ].map(([a, b]) => (
                  <tr key={a}>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="como-funciona">
          <div className="frame">
            <h2>Seu site em três etapas.</h2>
            <ol className="columns steps">
              {[
                ['Planejamento', 'Entendemos seu negócio e os clientes que você deseja conquistar.'],
                ['Desenvolvimento', 'Criamos seu site e apresentamos para sua aprovação.'],
                ['Publicação', 'Colocamos seu site no ar para apresentar seu trabalho ao mercado.'],
              ].map(([h, p], i) => (
                <li key={h}>
                  <strong>0{i + 1}.</strong>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            <div className="action-line">
              <p>Você cuida do seu negócio. Nós cuidamos do seu site.</p>
              <CTA>Quero começar</CTA>
            </div>
          </div>
        </section>

        <section className="night" id="investimento">
          <div className="frame two">
            <div>
              <h2>Quanto custa criar um site profissional?</h2>
              <p>Escolha quantas páginas precisa e simule o valor do seu site.</p>
              <p>Sites a partir de</p>
              <strong className="amount">R$ {rates.base}</strong>
              <p>Estrutura de uma página com até cinco seções.</p>
              <ul>
                <li>Design adaptado para celulares e computadores.</li>
                <li>Até seis ajustes pontuais antes da aprovação.</li>
                <li>Sem taxa de publicação.</li>
                <li>Atendimento em todo o Brasil.</li>
              </ul>
              <p className="fine">
                Produção de conteúdo, recursos adicionais, domínio e serviços de terceiros conforme a proposta.{' '}
                <a href="/site-profissional#investimento">Ver valores por página</a>.
              </p>
              <CTA href="/#simular-site">Simular o valor do meu site</CTA>
              <a className="underline-link" href={whatsapp} data-contact-cta>
                Prefiro conversar pelo WhatsApp ↗
              </a>
            </div>
            <SiteEstimate />
          </div>
        </section>

        <section id="aplicativos">
          <div className="frame two">
            <div>
              <h2>Sua equipe perde tempo procurando informações no WhatsApp?</h2>
              <p>Desenvolvemos aplicativos personalizados para simplificar sua rotina.</p>
              <ul>
                {[
                  'Acompanhamento de pedidos',
                  'Agenda de atendimentos',
                  'Gestão de documentos',
                  'Comunicação com clientes',
                  'Controle de tarefas',
                ].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p>
                <b>Reúna pedidos, prazos e responsáveis em um só lugar.</b>
              </p>
              <CTA href="/desenvolvimento-de-aplicativos-em-teresina">Quero desenvolver um aplicativo</CTA>
            </div>
            <AppDemo general />
          </div>
        </section>

        <section className="night" id="perguntas">
          <div className="frame two faq">
            <div>
              <h2>Ainda tem dúvidas?</h2>
              <a className="action" href={whatsapp} data-contact-cta>
                Ainda tenho dúvidas. Quero conversar <span>→</span>
              </a>
            </div>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato">
          <div className="frame two">
            <div>
              <h2>Vamos falar sobre o seu site?</h2>
              <p>Conte o que seu negócio faz e o que você quer que o cliente encontre no site. A Ravyt entra em contato pelo WhatsApp para conversar sobre a proposta.</p>
            </div>
            <LeadSteps />
          </div>
        </section>
      </main>
      <SiteFooter general />
    </>
  );
}
