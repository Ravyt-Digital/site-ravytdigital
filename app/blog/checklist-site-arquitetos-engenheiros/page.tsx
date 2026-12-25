import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { blogLink, blogPath, checklist } from '@/lib/blog';
import { pageMetadata, webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const {path,title,description} = checklist;
const url = SITE_URL + path;
const organization = {'@id': SITE_URL + '/#organization'};
export const metadata = pageMetadata(path, title+' | Ravyt Digital', description, 'article');

export default function Checklist() {
  return <>
    <HomeNavigation />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      webpage(path,title,description,url+'#article'),
      breadcrumb(path,title,{path:blogPath,name:'Blog'}),
      {'@type':'Article','@id':url+'#article',url,headline:title,description,inLanguage:'pt-BR',
        mainEntityOfPage:{'@id':url+'#webpage'},author:organization,publisher:organization,
        datePublished:'2026-12-09',dateModified:'2026-12-23'},
    ]}} />
    <main id="conteudo" className="studio journal">
      <article className="frame journal-reading">
        <a className="kicker" href={blogLink}>← Blog da Ravyt Digital</a>
        <h1>{title}</h1>
        <p className="byline">Equipe Ravyt Digital · Atualizado em <time dateTime="2026-12-23">23 de dezembro de 2026</time></p>
        <p>Você tem fotos de vários projetos e quer montar o site do escritório. Por onde começar? Escolha um trabalho parecido com os que você quer fechar e explique o que o cliente pediu, o que sua equipe fez e qual foi o resultado.</p>
        <p>Use os seis grupos abaixo para organizar os arquivos e decidir quais páginas seu site precisa ter.</p>
        <h2>1. Apresentação do escritório</h2>
        <p>Escreva em poucas linhas quem vocês atendem, quais serviços oferecem e em quais cidades trabalham. Reúna os nomes, as funções e as fotos dos profissionais que autorizaram a divulgação.</p>
        <p>Um exemplo seria “Projetamos reformas de apartamentos em Teresina. Você pode contratar o projeto de interiores e o acompanhamento da obra separadamente”. Adapte a frase ao que o escritório realmente oferece.</p>
        <h2>2. Serviços e escopo</h2>
        <p>Prepare uma ficha para cada serviço. Em engenharia, você pode separar vistoria, projeto estrutural e acompanhamento de obra. Em arquitetura, pode distinguir estudo preliminar, projeto executivo e interiores.</p>
        <ul>
          <li>O que o cliente recebe ao contratar esse serviço?</li>
          <li>Quais etapas são cobradas à parte?</li>
          <li>Para que tipo de imóvel ou empreendimento ele é indicado?</li>
          <li>Que informações vocês precisam para preparar uma proposta?</li>
        </ul>
        <h2>3. Projetos, obras e portfólio</h2>
        <p>Escolha trabalhos que representem os serviços que você deseja vender. Para cada um, reúna o tipo de imóvel, o desafio do cliente, a participação da equipe e a etapa atual. Identifique estudos e projetos conceituais.</p>
        <p>Use fotos, plantas e imagens com autorização e créditos. Retire endereços, documentos e outros dados privados antes de enviar o material.</p>
        <p>Confira exemplos de <a href="/criacao-de-sites-para-arquitetos#projetos">portfólio de arquitetura</a> e de <a href="/criacao-de-sites-para-engenheiros#projetos">apresentação de obras de engenharia</a>.</p>
        <h2>4. Identidade visual e arquivos</h2>
        <p>Crie pastas para marca, equipe, serviços e projetos. Na primeira, coloque o logotipo original, as versões autorizadas, as cores e o manual de identidade visual, se houver. Guarde as imagens de cada projeto em alta resolução junto com a descrição e os créditos.</p>
        <h2>5. Contato e pedido de proposta</h2>
        <p>Defina quem recebe os pedidos pelo WhatsApp, telefone ou e-mail. Se optar por um formulário, peça apenas o que ajuda a responder ao cliente. Para uma reforma, cidade, metragem aproximada e prazo desejado podem ser um bom começo.</p>
        <h2>6. Domínio e publicação</h2>
        <p>Confira quem administra o domínio e a hospedagem, quando vencem e quem cuidará das renovações. Veja também <a href="/blog/quanto-custa-manter-um-site">quanto custa manter um site no ar</a>. Compartilhe acessos com segurança e mantenha senhas fora da pasta de materiais.</p>
        <p>Antes de aprovar a proposta, confira quem prepara os textos, trata as fotos e publica o site. Veja também quantas revisões estão incluídas e quais serviços têm custo recorrente.</p>
        <h2>Como transformar os materiais em páginas?</h2>
        <p>Uma galeria pode mostrar vários trabalhos em uma só página. Para explicar cada projeto em um endereço próprio, conte uma página por trabalho. Compare os <a href="/site-profissional#investimento">valores por página</a> e marque na calculadora os recursos que você precisa.</p>
        <a className="action" data-quote-cta href="/#simular-site">Calcular o valor do meu site →</a>
      </article>
    </main>
    <SiteFooter />
  </>;
}
