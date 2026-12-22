import {homePath,estimateHref} from '@/lib/services';
import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import QuoteLink from '@/components/QuoteLink';
import {breadcrumb, pageMetadata, webpage} from '@/lib/seo';
import {websitePath as path} from '@/lib/services';
import {websiteService} from '@/lib/structured-data';
import {money, pageOptions, publicationFee, revisionPolicy} from '@/lib/site-estimate';
import {websitePlanningFaqs, websiteStartingPriceAnswer} from '@/lib/site-planning';

const title = 'Criação de Sites: Valores e Escopo | Ravyt Digital';
const description = 'Veja valores, páginas e materiais para criar um site de arquitetura ou engenharia. Entenda o escopo, prepare seu portfólio e simule um orçamento na Ravyt.';
export const metadata = pageMetadata(path, title, description);

export default function ProfessionalPage() {
  return <>
    <HomeNavigation />
    <main id="conteudo" className="rv-home">
      <div className="shell"><nav aria-label="Caminho da página"><ol className="rv-breadcrumb">
        <li><a href={homePath}>Início</a></li><li aria-current="page">Criação de sites</li>
      </ol></nav></div>
      <section className="rv-section shell rd-split rd-service-hero">
        <div><h1>Criação de sites para <em>arquitetos e engenheiros</em></h1>
          <p>Quem chega por uma indicação precisa entender seus serviços e ver projetos ou obras relevantes. Criamos sites para ajudar essa pessoa a avaliar seu trabalho e enviar um pedido de proposta com contexto.</p>
          <div className="rv-actions"><QuoteLink /></div>
        </div>
        <aside className="rd-service-panel" aria-labelledby="site-examples">
          <h2 id="site-examples">Que tipo de site você precisa?</h2>
          <ul>
            <li><strong>Institucional</strong><span>Para apresentar o escritório, as especialidades, as regiões atendidas e como solicitar uma proposta.</span></li>
            <li><strong>Portfólio</strong><span>Para mostrar projetos, obras e vistorias, com escopo, etapa, imagens e créditos.</span></li>
            <li><strong>Página de divulgação</strong><span>Para explicar um serviço específico, como interiores, projeto estrutural ou gerenciamento de obra.</span></li>
          </ul>
        </aside>
      </section>
      <section className="rv-section shell rv-seo-section"><h2>Como definimos o escopo</h2>
        <div className="rv-seo-grid">
          <article><h3>Páginas e conteúdo</h3><p>Definimos como apresentar serviços, equipe e portfólio. O orçamento indica quais páginas serão criadas, quem prepara fotos e textos e quais revisões estão previstas.</p></article>
          <article><h3>Navegação e funcionalidades</h3><p>Projetamos a navegação para celular e computador. Galerias por tipologia, páginas de obra e formulários por serviço entram no escopo conforme a necessidade.</p></article>
          <article><h3>Publicação e busca</h3><p>Definimos domínio, hospedagem e acessos. Na publicação, conferimos navegação, links e a configuração das páginas que devem aparecer nas buscas.</p></article>
        </div>
      </section>
      <section className="rv-section shell rv-seo-section" aria-labelledby="site-planning">
        <h2 id="site-planning">Antes de pedir um orçamento</h2>
        <div className="rv-seo-grid">
          <article><h3><a href="#investimento">Custos e escopo</a></h3><p>Compare os valores de estrutura e entenda o que pode mudar conforme os recursos e os materiais.</p></article>
          <article><h3><a href="#materiais">Páginas e portfólio</a></h3><p>Prepare serviços, projetos, obras e contatos com o checklist abaixo.</p></article>
          <article><h3><a href="#publicacao">Domínio e hospedagem</a></h3><p>Confira custos de fornecedores, acessos e responsabilidades após a publicação.</p></article>
        </div>
      </section>
      <section className="rv-section shell rv-seo-section rd-planning-section" id="investimento" aria-labelledby="investment-title">
        <h2 id="investment-title">Quanto custa criar um site para seu escritório?</h2>
        <p>{websiteStartingPriceAnswer}</p>
        <table className="rd-planning-table">
          <caption>Valores da estrutura do site, antes dos recursos adicionais</caption>
          <thead><tr><th scope="col">Páginas comerciais</th><th scope="col">Valor da estrutura</th></tr></thead>
          <tbody>{pageOptions.filter(option => option.price !== undefined).map(option => <tr key={option.id}>
            <th scope="row">{option.label}{option.detail ? ' — '+option.detail : ''}</th>
            <td>{money.format(option.price!)}</td>
          </tr>)}</tbody>
        </table>
        <p>Os valores acima usam a mesma tabela do simulador. Não representam um pacote com todos os recursos. Textos e imagens produzidos pela Ravyt, integrações, domínio e serviços de terceiros seguem as escolhas e as condições da proposta.</p>
        <p>{publicationFee} {revisionPolicy}</p>
        <a className="rv-text-link" href={estimateHref}>Simule o valor com os recursos do seu site</a>
      </section>
      <section className="rv-section shell rv-seo-section rd-planning-section" id="materiais" aria-labelledby="materials-title">
        <h2 id="materials-title">O que preparar para o site e o portfólio</h2>
        <p>O site precisa ajudar o visitante a entender o que seu escritório faz e como contratar. Use esta lista para organizar o material antes do briefing.</p>
        <ul>
          <li><strong>Escritório e equipe:</strong> apresentação, especialidades e informações profissionais que você autoriza divulgar.</li>
          <li><strong>Serviços:</strong> o que cada serviço inclui, para quem é indicado e quais regiões são atendidas.</li>
          <li><strong>Projetos e obras:</strong> selecione trabalhos relevantes e registre tipologia, escopo, etapa, imagens autorizadas e créditos. Identifique estudos e projetos conceituais.</li>
          <li><strong>Contato:</strong> defina quem recebe os pedidos e quais informações ajudam a preparar uma proposta.</li>
          <li><strong>Responsabilidades:</strong> combine quem fornece textos, fotos, identidade visual e aprova cada etapa.</li>
        </ul>
        <p>Para arquitetura e interiores, organize os projetos por tipologia e explique as decisões de cada trabalho. Para engenharia, apresente especialidades e escopo, distinguindo projetos, vistorias e obras executadas.</p>
        <div id="projetos">
          <h3>Exemplos de sites por área</h3>
          <p><a className="rv-text-link" href="/criacao-de-sites-para-arquitetos#projetos">Ver exemplo de site para arquitetos</a></p>
          <p><a className="rv-text-link" href="/criacao-de-sites-para-engenheiros#projetos">Ver exemplo de site para engenheiros</a></p>
        </div>
      </section>
      <section className="rv-section shell rv-seo-section rd-planning-section" id="publicacao" aria-labelledby="publication-title">
        <h2 id="publication-title">Como ficam domínio, hospedagem e acessos?</h2>
        <p>Para sites estáticos, a Ravyt oferece hospedagem na Cloudflare e endereço em rvt.bio. Você também pode usar domínio próprio ou hospedagem externa. Registro, renovação e serviços de fornecedores, quando necessários, são pagos separadamente.</p>
        <p>Blogs e portais em WordPress precisam de domínio e hospedagem externa compatível. A proposta confirma os requisitos, a compatibilidade das integrações, os acessos e as responsabilidades depois da publicação.</p>
      </section>
      <section className="rv-faq-section" aria-labelledby="planning-faq-title">
        <div className="shell rv-faq-grid">
          <h2 id="planning-faq-title">Dúvidas sobre <em>o seu site</em></h2>
          <div className="rv-faq-list">{websitePlanningFaqs.map(({question,answer}) => <details key={question}>
            <summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p>
          </details>)}</div>
        </div>
      </section>
      <section className="rv-final shell"><h2>Vamos definir <em>o seu site?</em></h2>
        <p>Conte quais serviços quer divulgar, que projetos ou obras pode mostrar e se já tem um site.</p>
        <div className="rd-actions"><QuoteLink /></div>
      </section>
    </main>
    <SiteFooter />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      {...webpage(path, title, description, websiteService['@id']),breadcrumb:{'@id':websiteService.url+'#breadcrumb'}},
      {...breadcrumb(path, 'Criação de sites'),'@id':websiteService.url+'#breadcrumb'},
      websiteService,
    ]}} />
  </>;
}
