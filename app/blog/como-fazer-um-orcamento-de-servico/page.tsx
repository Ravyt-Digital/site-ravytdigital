import BlogArticle from '@/components/BlogArticle';
import { promoteWork, receipt, serviceQuote, tools } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(serviceQuote.path, serviceQuote.title+' | Ravyt Digital', serviceQuote.description, 'article');

export default function ServiceQuoteGuide() {
  return <BlogArticle article={serviceQuote} date="2026-12-26" dateLabel="26 de dezembro de 2026">
    <p>Um bom orçamento responde quatro perguntas do cliente: o que será feito, quanto custa, quando fica pronto e como pagar. Para chegar ao preço, some o seu tempo, o material, os gastos do dia e uma folga para imprevistos.</p>

    <h2>Como calcular o preço do serviço</h2>
    <ol>
      <li><strong>Seu tempo.</strong> Defina quanto precisa ganhar por dia e multiplique pelos dias de trabalho.</li>
      <li><strong>Material.</strong> Liste o que vai comprar, com o preço de hoje.</li>
      <li><strong>Gastos do serviço.</strong> Inclua transporte, alimentação, ajudante e aluguel de equipamento.</li>
      <li><strong>Folga.</strong> Acrescente uma parte para retrabalho, dias sem serviço e impostos.</li>
    </ol>
    <table>
      <caption>Exemplo com valores fictícios: troca da instalação elétrica de uma cozinha</caption>
      <thead><tr><th scope="col">Item</th><th scope="col">Valor</th></tr></thead>
      <tbody>
        <tr><th scope="row">2 dias de trabalho, a R$ 300 por dia</th><td>R$ 600</td></tr>
        <tr><th scope="row">Fios, tomadas e disjuntores</th><td>R$ 280</td></tr>
        <tr><th scope="row">Transporte</th><td>R$ 40</td></tr>
        <tr><th scope="row">Folga de 15% sobre os R$ 920</th><td>R$ 138</td></tr>
        <tr><th scope="row">Total</th><td>R$&nbsp;1.058</td></tr>
      </tbody>
    </table>
    <p>O preço do vizinho serve para comparar, não para copiar. Se a sua conta deu mais, veja o que está diferente antes de baixar: talvez ele não inclua o material ou a limpeza.</p>

    <h2>O que a lei manda colocar no orçamento?</h2>
    <p>Quando o cliente é consumidor, o artigo 40 do Código de Defesa do Consumidor pede um orçamento antes do serviço, com:</p>
    <ul>
      <li>valor da mão de obra;</li>
      <li>materiais e equipamentos que serão usados;</li>
      <li>condições de pagamento;</li>
      <li>datas de início e de término.</li>
    </ul>
    <p>Se você não escrever outro prazo, o valor vale por dez dias. Depois de aprovado, o orçamento só muda se os dois concordarem. Fazer o serviço sem orçamento e sem autorização pode ser considerado prática abusiva.</p>

    <h2>Modelo de texto para mandar no WhatsApp</h2>
    <p>Troque as partes entre colchetes pelas informações do serviço:</p>
    <p>“Olá, [nome]! Segue o orçamento de [serviço], em [endereço].<br />Mão de obra: R$ [valor]<br />Material: R$ [valor], com [itens]<br />Total: R$ [valor]<br />Pagamento: [entrada] para começar e [restante] na entrega<br />Início: [data]. Entrega: [data].<br />Não inclui: [o que fica de fora].<br />Valor válido até [data]. Se estiver de acordo, me responda ‘aprovado’.”</p>
    <p>O item “não inclui” é o que mais evita briga. Escreva ali o que o cliente pode achar que está no preço, como entulho, acabamento ou peça extra.</p>

    <h2>Como apresentar o valor para o cliente não achar caro</h2>
    <ul>
      <li>Separe mão de obra e material. Um número solto parece maior do que uma conta explicada.</li>
      <li>Mande logo depois da visita, enquanto o cliente ainda lembra da conversa.</li>
      <li>Ofereça duas opções, como o serviço completo e uma versão menor, em vez de dar desconto de cara.</li>
      <li>Peça a aprovação por escrito, mesmo que seja no WhatsApp.</li>
    </ul>

    <h2>Quanto pedir de entrada?</h2>
    <p>Não existe um percentual obrigatório. Um caminho seguro é a entrada cobrir pelo menos o material, para você não pagar a obra do seu bolso. No exemplo acima, 40% de R$ 1.058 dá R$ 423,20 e paga os R$ 280 de material.</p>
    <p>Quando receber a entrada, entregue um recibo. Veja <a href={receipt.path}>como preencher um recibo</a> ou use o <a href={tools.serviceReceipt}>modelo de recibo de serviço grátis</a>.</p>

    <h2>Trabalha com pintura?</h2>
    <p>Pintura tem uma conta a mais: a tinta. Criamos o <a href={tools.paintQuote}>Demão</a>, um gerador de orçamento em que você informa as medidas e ele calcula latas, preparo e mão de obra. O cliente recebe um link e aprova pelo celular. É grátis para usar, e há um plano pago para quem quer colocar a própria logo.</p>
    <p>Para saber quanto cobrar, compare as faixas em <a href={tools.paintPrice}>preço de pintura por m²</a>.</p>

    <h2>Confira antes de enviar</h2>
    <ol>
      <li>O serviço está descrito de um jeito que outra pessoa entenderia?</li>
      <li>Mão de obra e material estão separados?</li>
      <li>Há data de início, de entrega e de validade?</li>
      <li>Está escrito o que não está incluído?</li>
      <li>O cliente sabe como aprovar?</li>
    </ol>
    <p>Faltam pedidos de orçamento? Leia <a href={promoteWork.path}>como divulgar seu trabalho e conseguir clientes</a>.</p>

    <h2>Fontes</h2>
    <p>Este texto traz informações gerais e não substitui a orientação de um advogado ou contador.</p>
    <ul>
      <li><a href="https://idec.org.br/pagina-de-livro/artigo-40deg" target="_blank" rel="noopener">Idec: artigo 40 do Código de Defesa do Consumidor</a></li>
      <li><a href="https://www.tjdft.jus.br/institucional/imprensa/campanhas-e-produtos/direito-facil/edicao-semanal/pratica-abusiva-servico-sem-orcamento" target="_blank" rel="noopener">TJDFT: serviço sem orçamento é prática abusiva</a></li>
    </ul>
  </BlogArticle>;
}
