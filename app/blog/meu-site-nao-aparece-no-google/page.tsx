import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { blogLink, blogPath, notOnGoogle, upkeepCost } from '@/lib/blog';
import { pageMetadata, webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const {path,title,description} = notOnGoogle;
const url = SITE_URL + path;
const organization = {'@id': SITE_URL + '/#organization'};
export const metadata = pageMetadata(path, title+' | Ravyt Digital', description, 'article');

export default function NotOnGoogle() {
  return <>
    <HomeNavigation />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      webpage(path,title,description,url+'#article'),
      breadcrumb(path,title,{path:blogPath,name:'Blog'}),
      {'@type':'Article','@id':url+'#article',url,headline:title,description,inLanguage:'pt-BR',
        mainEntityOfPage:{'@id':url+'#webpage'},author:organization,publisher:organization,
        datePublished:'2026-12-23',dateModified:'2026-12-23'},
    ]}} />
    <main id="conteudo" className="studio journal">
      <article className="frame journal-reading">
        <a className="kicker" href={blogLink}>← Blog da Ravyt Digital</a>
        <h1>{title}</h1>
        <p className="byline">Equipe Ravyt Digital · Publicado em <time dateTime="2026-12-23">23 de dezembro de 2026</time></p>
        <p>Você pesquisa no Google o serviço que oferece, encontra seus concorrentes e não vê sua empresa. Antes de pagar por anúncios ou por um site novo, descubra o que está acontecendo.</p>
        <p>Quando um site não aparece no Google, quase sempre é por um destes motivos: o Google ainda não encontrou as páginas, algo no site impede que elas entrem na busca ou elas já entraram, mas estão longe das primeiras posições.</p>
        <p>Se o que não aparece é sua empresa no mapa, o problema é outro. Nesse caso, vá direto para <a href="#google-maps">por que minha empresa não aparece no Google Maps</a>.</p>

        <h2>Como descobrir qual é o seu caso?</h2>
        <p>Faça estas três pesquisas, nesta ordem:</p>
        <ol>
          <li><strong>site:seudominio.com.br</strong>, com o endereço do seu site e sem espaço depois dos dois-pontos. Se aparecerem páginas suas, o Google já conhece o site.</li>
          <li><strong>O nome da empresa e a cidade.</strong> Se o site só aparece aqui, quem já conhece você consegue encontrá-lo. Quem procura pelo serviço, ainda não.</li>
          <li><strong>O serviço e a cidade</strong>, como “conserto de ar-condicionado em Teresina”. É assim que um cliente novo costuma pesquisar.</li>
        </ol>
        <p>A primeira pesquisa é só um indício, porque pode deixar páginas de fora. Para ter certeza, use o Google Search Console, uma ferramenta gratuita para donos de sites. Cole o endereço da página no campo de inspeção e veja se a resposta é “O URL está no Google” ou “O URL não está no Google”.</p>

        <h2>O site não está no Google. O que pode ser?</h2>
        <ul>
          <li><strong>O site é novo.</strong> O Google leva de um dia a algumas semanas para visitar e incluir uma página. Depois de pedir a inclusão, espere pelo menos uma semana antes de procurar um defeito.</li>
          <li><strong>A página está marcada para não aparecer.</strong> Um código chamado “noindex” tira a página da busca. Ele é comum em sites em construção, e às vezes ninguém lembra de removê-lo na publicação.</li>
          <li><strong>O Google não consegue entrar.</strong> A página pode pedir senha ou ter a leitura bloqueada em um arquivo chamado robots.txt. Nesse segundo caso, o endereço às vezes até aparece na busca, mas sem descrição.</li>
          <li><strong>A página dá erro.</strong> Abra o endereço em uma janela anônima. Se aparecer “página não encontrada” ou erro do servidor, o Google também não consegue ler o conteúdo.</li>
          <li><strong>Nenhum link leva até a página.</strong> Se ela não está no menu, em outra página nem no sitemap (a lista de endereços do site), o Google pode não saber que ela existe.</li>
          <li><strong>Há outra página igual.</strong> Quando o mesmo conteúdo está em dois endereços, o Google costuma mostrar só um deles.</li>
          <li><strong>O site mudou de endereço.</strong> Sem um redirecionamento permanente do domínio antigo para o novo, o Google pode tratar o novo como um site desconhecido.</li>
          <li><strong>Existe uma punição ou um problema de segurança.</strong> O Search Console mostra os dois casos em “Segurança e ações manuais”.</li>
        </ul>
        <p>Na inspeção do Search Console, o motivo aparece em “Indexação das páginas”. Corrija o que ele apontar e clique em “Testar URL publicado” para confirmar que o problema acabou. Se o teste passar, clique em “Solicitar indexação”. O pedido não garante a inclusão, mas avisa o Google de que a página mudou.</p>
        <p>No caso de uma punição, chamada de ação manual, corrigir não basta: peça também uma revisão no próprio relatório de ações manuais.</p>

        <h2>Por que meu site aparece pelo nome da empresa, mas não pelo serviço?</h2>
        <p>Porque quase ninguém disputa o nome da sua empresa, enquanto o serviço é disputado por todos os concorrentes. Seu site já está no Google. Falta mostrar que a página responde ao que a pessoa procurou. Confira três pontos:</p>
        <h3>A página diz o que você faz e onde atende?</h3>
        <p>“Soluções completas para o seu conforto” não diz nada a quem está com o aparelho pingando. “Conserto e limpeza de ar-condicionado em Teresina e Timon, com visita no mesmo bairro em dias marcados” informa o serviço, a região e como funciona o atendimento. Use as palavras do seu cliente no título e no começo da página, contando só o que você realmente oferece.</p>
        <h3>Cada serviço importante tem um espaço próprio?</h3>
        <p>Uma lista com dez serviços em uma linha dificilmente responde às dúvidas de quem procura um deles. Se um serviço traz boa parte dos seus pedidos, dê a ele uma página com o que está incluído, como funciona, quanto custa ou como pedir um orçamento.</p>
        <h3>Você está disputando uma busca muito ampla?</h3>
        <p>Um site novo tem pouca chance em buscas como “advogado” ou “dentista”, dominadas por portais e sites antigos. Comece por serviço e região e avance conforme os resultados.</p>
        <p>Se essa é a sua profissão, veja como planejamos <a href="/criacao-de-sites-para-advogados">sites para advogados</a> e <a href="/criacao-de-sites-para-dentistas">sites para dentistas</a>.</p>

        <h2 id="google-maps">Por que minha empresa não aparece no Google Maps?</h2>
        <p>O mapa não mostra o seu site, e sim o seu Perfil da Empresa, um cadastro gratuito e separado. Ter um não cria o outro. Se você ainda não tem o perfil, ou não concluiu a verificação, comece por aí.</p>
        <p>Com o perfil verificado, o Google leva em conta principalmente:</p>
        <ul>
          <li><strong>Relevância:</strong> se a categoria, os serviços e as informações do perfil combinam com a pesquisa.</li>
          <li><strong>Distância:</strong> se a empresa fica perto de quem pesquisa. Por isso você pode aparecer no topo do seu bairro e sumir do outro lado da cidade.</li>
          <li><strong>Destaque:</strong> se a empresa é conhecida, o que inclui avaliações e links de outros sites.</li>
        </ul>
        <p>Não teste só do seu escritório, porque a distância favorece você. Peça a alguém de outro bairro para fazer a mesma pesquisa. E desconfie de quem vende o primeiro lugar no mapa: o Google não aceita pagamento para melhorar essa posição.</p>

        <h2>Quanto tempo demora para o site aparecer?</h2>
        <p>Entrar na busca leva de um dia a algumas semanas. Já subir nas pesquisas pelo seu serviço costuma levar meses e depende da concorrência, do conteúdo e dos sites que citam o seu. Ninguém consegue prometer uma data.</p>

        <h2>Preciso pagar para aparecer no Google?</h2>
        <p>Não. Aparecer nos resultados comuns é gratuito, e o Google não aceita pagamento para melhorar a posição neles. Os anúncios são outra coisa: aparecem identificados como patrocinados e somem quando você para de pagar. Eles ajudam enquanto o site ganha espaço, mas não consertam uma página bloqueada ou confusa.</p>

        <h2>O que fazer ainda hoje?</h2>
        <ol>
          <li>Faça as três pesquisas do começo deste guia e anote o que apareceu.</li>
          <li>Cadastre o site no Search Console e inspecione a página principal.</li>
          <li>Envie o sitemap. Em muitos sites, ele fica em seudominio.com.br/sitemap.xml.</li>
          <li>Reescreva o título e o primeiro parágrafo da página do seu principal serviço.</li>
          <li>Confira se nome, endereço, telefone e horários são os mesmos no site e no Perfil da Empresa.</li>
          <li>Peça uma avaliação a clientes que você atendeu de verdade. Não ofereça nada em troca.</li>
        </ol>
        <p>Volte ao Search Console depois de algumas semanas. Veja em quais pesquisas o site apareceu, mesmo sem cliques: elas mostram qual página melhorar primeiro.</p>

        <h2>Preciso refazer o site?</h2>
        <p>Nem sempre. Um bloqueio, um título vago ou a falta de sitemap se resolvem no site atual. Vale pensar em um novo quando você não consegue editar as páginas, quando ele é difícil de usar no celular ou quando não há como criar uma página para cada serviço.</p>
        <p>Nenhuma agência pode garantir o primeiro lugar no Google, e a Ravyt também não garante. Criamos sites que explicam o que você faz e que o Google consegue ler. Veja <a href="/site-profissional">quanto custa um site profissional</a> e <a href={upkeepCost.path}>quanto custa mantê-lo no ar</a> ou, se sua empresa é da região, como funciona a <a href="/criacao-de-sites-em-teresina">criação de sites em Teresina</a>.</p>
        <a className="action" data-quote-cta href="/#simular-site">Calcular o valor do meu site →</a>

        <h2>Fontes</h2>
        <ul>
          <li><a href="https://support.google.com/webmasters/answer/7474347?hl=pt-BR" target="_blank" rel="noopener">Google: por que minha página não está na Pesquisa</a></li>
          <li><a href="https://support.google.com/webmasters/answer/9012289?hl=pt-BR" target="_blank" rel="noopener">Google: ferramenta de inspeção de URL</a></li>
          <li><a href="https://developers.google.com/search/docs/fundamentals/how-search-works?hl=pt-br" target="_blank" rel="noopener">Google: como a Pesquisa funciona</a></li>
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro?hl=pt-br" target="_blank" rel="noopener">Google: o que é o arquivo robots.txt</a></li>
          <li><a href="https://support.google.com/business/answer/7091?hl=pt-BR" target="_blank" rel="noopener">Google: como melhorar a classificação local</a></li>
        </ul>
      </article>
    </main>
    <SiteFooter />
  </>;
}
