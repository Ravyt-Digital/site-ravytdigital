import BlogArticle from '@/components/BlogArticle';
import { notOnGoogle, promoteWork, receipt, serviceQuote, tools, upkeepCost } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(promoteWork.path, promoteWork.title+' | Ravyt Digital', promoteWork.description, 'article');

export default function PromoteWorkGuide() {
  return <BlogArticle article={promoteWork} date="2026-12-26" dateLabel="26 de dezembro de 2026">
    <p>Comece por onde o cliente já procura: crie um perfil gratuito no Google, organize o WhatsApp e peça indicação a quem ficou satisfeito. Só depois pense em anúncio. Um site ajuda quando você quer mostrar trabalhos, explicar preços e aparecer em buscas que o perfil não alcança.</p>

    <h2>1. Apareça no Google e no Maps</h2>
    <p>O Perfil da Empresa no Google é gratuito e mostra seu nome, telefone, fotos e avaliações. Também serve para quem atende na casa do cliente: nesse caso, você informa a região atendida e não precisa mostrar o seu endereço.</p>
    <ul>
      <li>Escolha a categoria que descreve o que você mais faz, como “pintor” ou “eletricista”.</li>
      <li>Coloque fotos reais dos seus serviços, com antes e depois.</li>
      <li>Mantenha telefone e horário corretos.</li>
      <li>Peça avaliação logo após a entrega e responda a todas. Nunca invente ou compre avaliações.</li>
    </ul>

    <h2>2. Arrume o WhatsApp</h2>
    <p>Use o WhatsApp Business, que também é gratuito. Preencha a descrição, a região atendida e o catálogo com fotos e faixas de preço. Crie respostas rápidas para as perguntas que se repetem, como prazo, forma de pagamento e visita.</p>
    <p>Responder rápido conta mais do que ter um texto bonito. Se não puder atender, avise a que horas volta.</p>

    <h2>3. Peça indicação do jeito certo</h2>
    <p>No dia da entrega, com o cliente satisfeito, diga: “Se você conhece alguém que precisa desse serviço, pode passar meu contato?”. Mande um cartão digital ou uma foto do trabalho para facilitar o encaminhamento.</p>
    <p>Combine também com profissionais que atendem o mesmo cliente. O pedreiro indica o pintor, o pintor indica o eletricista e todos ganham serviço.</p>

    <h2>4. Use grupos sem virar propaganda</h2>
    <p>Grupos de bairro e da sua profissão funcionam quando você participa. Leia as regras antes de postar, responda dúvidas e mostre um trabalho por vez, contando qual era o problema e como resolveu. Repetir o mesmo anúncio em vários grupos no mesmo dia irrita as pessoas e pode bloquear sua conta.</p>

    <h2>5. Mostre organização antes de começar</h2>
    <p>Quem não conhece você decide pelos sinais que vê. Um orçamento claro e um recibo bem feito passam confiança sem custar nada:</p>
    <ul>
      <li>Aprenda <a href={serviceQuote.path}>como fazer um orçamento de serviço</a> com valores separados e prazo.</li>
      <li>Emita um <a href={tools.receipt}>recibo grátis pelo celular</a> a cada pagamento. Se tiver dúvida, veja <a href={receipt.path}>como preencher</a>.</li>
      <li>Se você é pintor, monte o orçamento no <a href={tools.paintQuote}>Demão</a>, que calcula a tinta e manda um link para o cliente aprovar. Também é nosso e tem versão grátis.</li>
    </ul>

    <h2>6. Quando vale ter um site?</h2>
    <p>O site compensa quando o cliente pesquisa antes de chamar, quando você oferece mais de um serviço ou quando quer atender empresas. Nele cabem os trabalhos com detalhes, as dúvidas comuns, a região atendida e um botão para pedir orçamento. Diferente da rede social, o conteúdo continua sendo encontrado meses depois.</p>
    <p>Se a sua agenda já está cheia só com indicação, dá para esperar. E um site sozinho não traz cliente de um dia para o outro: veja o que fazer quando <a href={notOnGoogle.path}>o site não aparece no Google</a> e <a href={upkeepCost.path}>quanto custa mantê-lo no ar</a>.</p>

    <h2>7. Anúncio pago só depois do básico</h2>
    <p>Anunciar sem fotos, avaliações e um lugar claro para o cliente chamar desperdiça dinheiro. Quando o básico estiver pronto, comece com um valor que não faça falta, um único serviço e a sua cidade. Anote quantos contatos vieram e quantos fecharam antes de aumentar.</p>

    <h2>Um plano para a primeira semana</h2>
    <ol>
      <li>Separe dez fotos dos seus melhores serviços, com autorização dos clientes.</li>
      <li>Crie o perfil no Google e complete todos os campos.</li>
      <li>Preencha o WhatsApp Business e três respostas rápidas.</li>
      <li>Peça avaliação a cinco clientes antigos.</li>
      <li>Participe de dois grupos, respondendo dúvidas.</li>
      <li>Anote em uma lista de onde veio cada contato.</li>
    </ol>
    <p>No fim do mês, a lista mostra o que repetir. Se o próximo passo for um site, calcule o valor antes de falar com alguém.</p>
    <a className="action" data-quote-cta href="/#simular-site">Calcular o valor do meu site →</a>

    <h2>Onde criar os perfis</h2>
    <ul>
      <li><a href="https://www.google.com/intl/pt-BR/business/" target="_blank" rel="noopener">Perfil da Empresa no Google</a></li>
      <li><a href="https://business.whatsapp.com/" target="_blank" rel="noopener">WhatsApp Business</a></li>
    </ul>
  </BlogArticle>;
}
