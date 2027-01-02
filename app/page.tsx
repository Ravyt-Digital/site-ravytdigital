import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import SiteEstimate from '@/components/SiteEstimate';
import StructuredData from '@/components/StructuredData';
import { webpage, pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { agencyTitle, agencyDescription } from '@/lib/services';
import { websiteService } from '@/lib/structured-data';
import { rates } from '@/lib/site-estimate';
import { projects, projectsPath } from '@/lib/projects';
import { institutionalSite, notOnGoogle, upkeepCost } from '@/lib/blog';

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

const questions = [
  ['O site de R$ ' + rates.base + ' inclui o quê?',
    'Uma página com até cinco seções e botão de WhatsApp. Você fornece os textos e as imagens. Se preferir que a Ravyt produza o material dessa página, a criação fica em R$ ' + (rates.base + rates.content) + '.'],
  ['Preciso saber quantas páginas quero?',
    'Não. Selecione “Outra quantidade ou ainda não sei”. Conte o que sua empresa vende e o que o visitante precisa fazer no site. A gente ajuda a definir a estrutura.'],
  ['Já tenho um site. Posso pedir uma reformulação?',
    'Sim. Escolha as páginas e os recursos que deseja manter ou acrescentar. Inclua o endereço atual na revisão do orçamento para avaliarmos o que pode ser aproveitado.'],
  ['Minha empresa fica em São Paulo. Posso contratar a Ravyt?',
    'Sim. Nossa equipe fica em Teresina e atende todo o Brasil online. Você monta o orçamento, envia suas escolhas pelo WhatsApp e combina o prazo com a gente. Depois, você revisa as páginas e aprova o site antes da publicação.'],
  ['Vou pagar mensalidade?',
    'Para sites estáticos, oferecemos hospedagem na Cloudflare com endereço rvt.bio. Domínio próprio, hospedagem externa e assinaturas de ferramentas podem gerar cobranças recorrentes.'],
  ['O valor da calculadora é definitivo?',
    '“Total do serviço” é o valor da criação para as escolhas indicadas. Se aparecer “Subtotal” ou “Sob análise”, vamos conferir os itens pendentes antes de fechar o preço. Custos de fornecedores aparecem separadamente.'],
  ['Em quanto tempo meu site fica pronto?',
    'O prazo depende das páginas, dos recursos e dos materiais. Informe quando precisa do site e confirmaremos a data na proposta.'],
  ['O site vai aparecer em primeiro no Google?',
    'Preparamos as páginas para que os buscadores encontrem o conteúdo. A posição varia conforme a pesquisa e a concorrência. Não garantimos uma posição específica.'],
];

function EstimateLink() {
  return <a className="action" href="#simular-site" data-quote-cta>
    Calcular o valor do meu site <span aria-hidden="true">→</span>
  </a>;
}

export default function Home() {
  return (
    <>
      <HomeNavigation calculator />
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@graph': [webpage('/', agencyTitle, agencyDescription, websiteService['@id']), websiteService],
      }} />
      <main id="conteudo" className="studio estimate-home">
        <section id="inicio" className="estimate-hero">
          <div className="frame estimate-grid">
            <div className="estimate-intro">
              <span className="kicker">De Teresina para todo o Brasil</span>
              <h1>Criação de sites <span>profissionais</span></h1>
              <p>Quanto custa criar um site para sua empresa? Escolha as páginas e os recursos em quatro etapas, veja o valor e envie seu orçamento pelo WhatsApp.</p>
              <p className="estimate-from"><b>Sites a partir de R$ {rates.base}</b>
                Uma página com até cinco seções, botão de WhatsApp e conteúdo fornecido por você.
              </p>
              <EstimateLink />
              <p className="fine">Simule sem informar nome ou telefone. Recursos adicionais e serviços de terceiros podem ter custos à parte.</p>
            </div>
            <div id="contato">
              <div id="investimento"><SiteEstimate /></div>
            </div>
          </div>
        </section>

        <section id="sites-criados" className="home-projects">
          <div className="frame">
            <h2>Sites que já criamos</h2>
            <div className="home-projects-grid">
              {projects.map(({ id, card }) => (
                <a key={id} href={projectsPath + '#' + id}>
                  <img
                    src={'/projects/' + id + '-800.webp'}
                    srcSet={`/projects/${id}-480.webp 480w, /projects/${id}-800.webp 800w`}
                    sizes="(max-width:760px) 92vw, 400px"
                    width={800}
                    height={500}
                    loading="lazy"
                    alt={'Página inicial do site ' + card.name}
                  />
                  <h3>{card.name}</h3>
                  <p>{card.area}</p>
                </a>
              ))}
            </div>
            <a className="underline-link" href={projectsPath}>Conhecer os três projetos <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section id="servicos" className="night">
          <div className="frame two">
            <div>
              <span className="kicker">O que você recebe</span>
              <h2>O que está incluído na criação do site?</h2>
              <p>Organizamos suas páginas para que o visitante entenda o que você oferece, onde atende e como entrar em contato.</p>
            </div>
            <div>
              <ul>
                <li>Design adaptado para celular e computador</li>
                <li>Página de Política de Privacidade e aviso de cookies</li>
                <li>Até seis ajustes pontuais antes da aprovação final</li>
                <li>Publicação sem taxa da Ravyt</li>
              </ul>
              <a className="underline-link" href="/site-profissional#investimento">Ver valores por página e condições ↗</a>
              <a className="underline-link" href={upkeepCost.path}>Ver quanto custa manter um site no ar ↗</a>
              <a className="underline-link" href={institutionalSite.path}>Ver exemplos de site institucional ↗</a>
            </div>
          </div>
        </section>

        <section>
          <div className="frame">
            <h2>Como escolher o tamanho do site?</h2>
            <div className="columns">
              <div><h3>Quero apresentar meu negócio</h3>
                <p>Uma página pode reunir apresentação, serviços, diferenciais, dúvidas e contato.</p></div>
              <div><h3>Quero detalhar cada serviço</h3>
                <p>Se os serviços têm públicos, preços ou processos diferentes, pode valer a pena dar a cada um uma página própria.</p></div>
              <div><h3>Quero publicar com frequência</h3>
                <p>Escolha um blog para publicar novidades, artigos e respostas às dúvidas dos seus clientes.</p></div>
            </div>
            <EstimateLink />
          </div>
        </section>

        <section className="night" id="como-funciona">
          <div className="frame">
            <h2>O que acontece depois que envio meu orçamento?</h2>
            <div className="columns steps">
              <div><strong>01.</strong><h3>Conferimos suas escolhas</h3>
                <p>Revisamos o resumo, esclarecemos o que ficou em aberto e confirmamos prazo, pagamento e validade da proposta.</p></div>
              <div><strong>02.</strong><h3>Criamos o site</h3>
                <p>Com a proposta aprovada e os materiais em mãos, organizamos o conteúdo e apresentamos as páginas para sua revisão.</p></div>
              <div><strong>03.</strong><h3>Colocamos no ar</h3>
                <p>Depois da sua aprovação, publicamos o site no endereço escolhido e conferimos os links e os canais de contato.</p></div>
            </div>
          </div>
        </section>

        <section>
          <div className="frame two">
            <div>
              <span className="kicker">SEO e GEO</span>
              <h2>Quer que mais clientes encontrem sua empresa?</h2>
              <p>A Ravyt Digital é uma agência de <a href="/criacao-de-sites-em-teresina">criação de sites em Teresina</a>, especializada em SEO e GEO. Atendemos empresas e profissionais de todo o Brasil.</p>
            </div>
            <div>
              <h3>Buscas no Google</h3>
              <p>Com SEO, trabalhamos a estrutura e o conteúdo do seu site para ajudar quem procura pelos seus serviços a encontrar sua empresa.</p>
              <h3>Respostas de inteligência artificial</h3>
              <p>Com GEO, analisamos como as ferramentas de IA apresentam sua empresa e quais fontes elas citam.</p>
              <p className="fine">Quer incluir SEO ou GEO? Mencione seu interesse na revisão do orçamento. As consultorias são orçadas à parte.</p>
              <a className="underline-link" href={notOnGoogle.path}>Meu site não aparece no Google: o que fazer? ↗</a>
            </div>
          </div>
        </section>

        <section id="perguntas" className="night">
          <div className="frame two faq">
            <div><span className="kicker">Dúvidas frequentes</span><h2>Antes de enviar seu orçamento</h2></div>
            <div>{questions.map(([title, answer]) => <details key={title}>
              <summary>{title}</summary><p>{answer}</p>
            </details>)}</div>
          </div>
        </section>

        <section className="estimate-end">
          <div className="frame">
            <h2>Quanto vai custar o seu site?</h2>
            <p>Confira o valor do seu projeto e envie suas escolhas para a Ravyt.</p>
            <EstimateLink />
          </div>
        </section>
      </main>
      <SiteFooter general />
    </>
  );
}
