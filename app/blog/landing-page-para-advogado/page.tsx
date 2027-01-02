import BlogArticle from '@/components/BlogArticle';
import { institutionalSite, lawyerLandingPage } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { money, pageOptions } from '@/lib/site-estimate';

const {path,title,description,image} = lawyerLandingPage;
export const metadata = pageMetadata(path, title+' | Ravyt', description, 'article', image);
const onePage = money.format(pageOptions[0].price!).replace(',00', '');
const rule = 'https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021';

export default function LawyerLandingPage() {
  return <BlogArticle article={lawyerLandingPage} date="2027-01-02" dateLabel="2 de janeiro de 2027">
    <p>Landing page para advogado é uma página sobre um único assunto jurídico, como rescisão de contrato ou inventário. Ela explica o tema, mostra quem atende e termina em um contato.</p>
    <p>A diferença para outras profissões está nas regras. Prometer resultado, oferecer desconto para atrair clientes ou pressionar quem lê a contratar contraria a ética da advocacia. Veja como montar a sua sem isso.</p>
    <figure><img src={image} alt="Landing page para advogado: um assunto, um responsável e um contato" width={1200} height={630} fetchPriority="high" /></figure>

    <h2>Advogado pode ter landing page?</h2>
    <p>O Provimento 205/2021 da OAB não cita a expressão “landing page”. Ele trata da publicidade em geral, admite anúncios pagos dentro dos limites éticos e exige conteúdo informativo e sóbrio, sem captação de clientela. Ou seja, o que importa é o que a página diz e como ela é divulgada.</p>
    <table>
      <caption>O que o Provimento 205/2021 diz, em resumo</caption>
      <thead><tr><th scope="col">Pode</th><th scope="col">Não pode</th></tr></thead>
      <tbody>
        <tr><td>Explicar um tema jurídico de forma informativa</td><td>Prometer resultado</td></tr>
        <tr><td>Mostrar títulos verdadeiros, que possam ser comprovados</td><td>Anunciar especialidade sem título certificado ou notória especialização</td></tr>
        <tr><td>Informar site, e-mail e aplicativo de mensagens</td><td>Citar honorários, desconto ou gratuidade para captar clientes</td></tr>
        <tr><td>Anunciar no Google para quem já está pesquisando, com palavras compatíveis com a ética</td><td>Usar casos concretos para oferecer serviços</td></tr>
        <tr><td>Usar chatbot para informações iniciais e coleta de dados, sem substituir a análise do advogado</td><td>Usar frases persuasivas, elogiar a própria atuação ou se comparar com colegas</td></tr>
      </tbody>
    </table>
    <p>Este quadro é um resumo e não substitui a norma. Na dúvida, consulte o <a href={rule} target="_blank" rel="noopener noreferrer">texto do provimento</a> ou o Tribunal de Ética da sua seccional.</p>

    <h2>Landing page ou site completo?</h2>
    <p>Escolha a landing page quando você quer explicar um assunto só ou receber quem vem de um anúncio. Escolha o <a href="/criacao-de-sites-para-advogados">site para advogado</a> quando precisa apresentar várias áreas, a equipe e seus artigos.</p>
    <p>Os dois podem funcionar juntos: o site apresenta o escritório e cada landing page cuida de um tema. Veja também <a href={institutionalSite.path}>como definir o tamanho do site</a>.</p>

    <h2>O que colocar, e em que ordem?</h2>
    <p>Quem chega está com um problema e pouca paciência. A página precisa responder a seis perguntas, nesta ordem:</p>
    <figure>
      <picture>
        <source media="(max-width: 760px)" srcSet="/artigos/landing-page-advogado-partes-celular.webp" width={780} height={1660} />
        <img src="/artigos/landing-page-advogado-partes.webp" alt="As seis partes da landing page: o assunto, o que observar, como é o atendimento, quem atende, dúvidas comuns e contato" width={1480} height={1180} loading="lazy" decoding="async" />
      </picture>
      <figcaption>Exemplo fictício, sobre rescisão de contrato de trabalho.</figcaption>
    </figure>

    <h2>Exemplo de texto para cada parte</h2>
    <p>O escritório abaixo não existe, e o texto é só uma ilustração, sem aprovação formal da OAB. Troque o assunto e os dados pelos seus.</p>
    <ol>
      <li><strong>O assunto.</strong> “Fui demitido: o que conferir na rescisão?”</li>
      <li><strong>O que observar.</strong> “Confira a data de saída, as verbas descritas no termo e os comprovantes de pagamento. Separe também o contrato e os últimos holerites.”</li>
      <li><strong>Como é o atendimento.</strong> “A conversa pode ser online ou no escritório. Primeiro entendemos a situação, depois explicamos quais documentos são necessários.”</li>
      <li><strong>Quem atende.</strong> “Nome da advogada, OAB/UF 00000. Atua com Direito do Trabalho.”</li>
      <li><strong>Dúvidas comuns.</strong> “Preciso ir até o escritório?” “Que documentos levo?” Use as perguntas que você já recebe.</li>
      <li><strong>Contato.</strong> “Falar com o escritório.” Se preferir um tom ainda mais neutro, use “Informações de contato”. Diga o horário e avise para não enviar documentos na primeira mensagem.</li>
    </ol>

    <h2>Frases para trocar antes de publicar</h2>
    <table>
      <thead><tr><th scope="col">Em vez de</th><th scope="col">Escreva</th></tr></thead>
      <tbody>
        <tr><td>“Garanta já seus direitos!”</td><td>“Entenda o que conferir na rescisão”</td></tr>
        <tr><td>“O melhor advogado trabalhista da cidade”</td><td>“Atuação em Direito do Trabalho”</td></tr>
        <tr><td>“Consulta grátis só hoje”</td><td>“Veja como funciona o atendimento”</td></tr>
        <tr><td>“Mais de mil causas ganhas”</td><td>“Nome, formação e inscrição na OAB”</td></tr>
      </tbody>
    </table>

    <h2>O que pedir no formulário?</h2>
    <p>Nome, contato, cidade e assunto bastam para começar. Evite um campo aberto que convide a pessoa a contar o caso inteiro. Ele pode receber dados de saúde, de família ou de trabalho que você ainda não precisa guardar.</p>
    <p>Explique para que os dados servem e coloque o link da política de privacidade perto do botão.</p>

    <h2>Como as pessoas encontram a página?</h2>
    <ul>
      <li><strong>Busca do Google.</strong> Use no título a pergunta do cliente, não o nome do ramo do Direito. Leva tempo, mas não cobra por clique.</li>
      <li><strong>Anúncio na pesquisa.</strong> O provimento admite a compra de palavras-chave quando o anúncio responde a uma busca da própria pessoa.</li>
      <li><strong>Redes sociais.</strong> O impulsionamento é permitido, desde que o post não ofereça serviços jurídicos. Divulgue o conteúdo, não a contratação.</li>
    </ul>

    <h2>Quanto custa uma landing page para advogado?</h2>
    <p>Na Ravyt, uma página com até cinco seções custa a partir de {onePage}. Textos, domínio e integrações podem ter custo à parte. A revisão técnica e a aprovação do conteúdo são sempre do advogado responsável.</p>

    <h2>Lista para conferir antes de publicar</h2>
    <ul>
      <li>A página trata de um só assunto.</li>
      <li>O nome e a inscrição na OAB estão visíveis.</li>
      <li>Não há promessa, preço, desconto nem comparação.</li>
      <li>O botão diz o que acontece depois do clique.</li>
      <li>O formulário pede só o necessário.</li>
      <li>O advogado responsável leu e aprovou tudo.</li>
    </ul>
    <p><a className="action" href="/#simular-site" data-quote-cta>Calcular minha landing page →</a></p>

    <h2>Fontes</h2>
    <ul>
      <li><a href={rule} target="_blank" rel="noopener noreferrer">OAB: Provimento 205/2021</a>, artigos 3º a 6º e Anexo Único. Consultado em 2 de janeiro de 2027.</li>
    </ul>
  </BlogArticle>;
}
