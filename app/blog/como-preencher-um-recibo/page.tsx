import BlogArticle from '@/components/BlogArticle';
import { receipt, serviceQuote, tools } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(receipt.path, receipt.title+' | Ravyt Digital', receipt.description, 'article');

export default function ReceiptGuide() {
  return <BlogArticle article={receipt} date="2026-12-26" dateLabel="26 de dezembro de 2026">
    <p>Um recibo precisa de seis informações: valor, motivo do pagamento, nome de quem pagou, data, lugar e assinatura de quem recebeu. Quem assina é sempre quem recebeu o dinheiro.</p>
    <p>Se quiser pular a parte manual, use o nosso <a href={tools.receipt}>gerador de recibo grátis</a>. Ele escreve o valor por extenso, aceita assinatura na tela e não pede cadastro.</p>

    <h2>O que escrever em cada campo</h2>
    <table>
      <caption>Campos de um recibo simples</caption>
      <thead><tr><th scope="col">Campo</th><th scope="col">O que colocar</th></tr></thead>
      <tbody>
        <tr><th scope="row">Valor</th><td>Em números e por extenso. Exemplo: R$ 350,00 (trezentos e cinquenta reais).</td></tr>
        <tr><th scope="row">Recebi de</th><td>Nome completo de quem pagou. O CPF ou CNPJ ajuda a evitar confusão entre nomes iguais.</td></tr>
        <tr><th scope="row">Referente a</th><td>O que foi pago, com detalhe. “Conserto do portão da garagem” é melhor do que “serviços”.</td></tr>
        <tr><th scope="row">Lugar e data</th><td>A cidade e o dia em que o dinheiro foi recebido.</td></tr>
        <tr><th scope="row">Assinatura</th><td>De quem recebeu, com nome legível e CPF ou CNPJ embaixo.</td></tr>
      </tbody>
    </table>
    <p>Essa lista vem do artigo 320 do Código Civil. A mesma lei diz que o recibo pode valer mesmo sem todos os campos, se der para concluir que a dívida foi paga. Ainda assim, preencher tudo evita discussão.</p>

    <h2>Exemplo de recibo preenchido</h2>
    <p>“Recebi de Ana Lima, CPF 000.000.000-00, a quantia de R$ 350,00 (trezentos e cinquenta reais), referente ao conserto do portão da garagem, pago por Pix. Teresina, 26 de dezembro de 2026.”</p>
    <p>Abaixo do texto ficam a assinatura, o nome e o documento de quem recebeu. Numerar os recibos ajuda a encontrar cada um depois.</p>

    <h2>Como escrever o valor por extenso?</h2>
    <p>Ligue centenas, dezenas e unidades com “e”: R$ 234,00 é “duzentos e trinta e quatro reais”. Depois do milhar, o “e” só aparece se a centena terminar em 00 ou se vier um número menor que 100:</p>
    <ul>
      <li>R$ 1.200,00: mil e duzentos reais.</li>
      <li>R$ 1.050,00: mil e cinquenta reais.</li>
      <li>R$ 1.230,00: mil duzentos e trinta reais.</li>
      <li>R$ 1.250,50: mil duzentos e cinquenta reais e cinquenta centavos.</li>
    </ul>
    <p>Na dúvida, digite o número no <a href={tools.amountInWords}>conversor de valor por extenso</a> e copie o resultado.</p>

    <h2>O que muda em cada tipo de recibo</h2>
    <h3>Prestação de serviço</h3>
    <p>Descreva o serviço e diga se é entrada, parcela ou pagamento final. Faça um recibo para cada valor recebido, em vez de um só no fim. Veja o <a href={tools.serviceReceipt}>modelo de recibo de serviço</a>.</p>
    <h3>Aluguel</h3>
    <p>A Lei do Inquilinato manda separar cada valor pago: aluguel, condomínio, IPTU e o que mais houver. Um recibo só com o total não atende à lei. Inclua também o mês e o endereço. O <a href={tools.rentReceipt}>recibo de aluguel</a> já vem com essas linhas.</p>
    <h3>Compra e venda</h3>
    <p>Identifique o bem: marca, modelo, cor, estado e, se houver, número de série. Para carro e moto, o recibo prova o pagamento, mas a transferência é feita no Detran. Use o <a href={tools.saleReceipt}>recibo de compra e venda</a>.</p>

    <h2>Recibo substitui a nota fiscal?</h2>
    <p>Não. O recibo prova que alguém pagou. A nota fiscal registra a venda ou o serviço para o governo.</p>
    <p>Se você é MEI e atende empresas, a nota é obrigatória. Para pessoa física, em 2026 ela é dispensada em geral, a não ser que o cliente peça. A partir de 1º de janeiro de 2027, a declaração anual do MEI poderá valer como documento fiscal dessas vendas. Como a regra é nova, confirme com seu contador ou no Portal do Empreendedor.</p>

    <h2>Recibo digital com assinatura na tela vale?</h2>
    <p>Serve como registro do pagamento e resolve a maioria das situações do dia a dia. Só que a assinatura desenhada na tela é mais fácil de contestar do que uma feita à caneta ou com certificado digital. Para valores altos, assine no papel, na frente de quem pagou, ou use a assinatura eletrônica do gov.br.</p>
    <p>Guarde também o comprovante do Pix ou da transferência. Os dois juntos contam a história completa.</p>

    <h2>Erros que causam problema</h2>
    <ul>
      <li>Assinar um recibo com o valor em branco.</li>
      <li>Entregar o recibo antes de o dinheiro cair.</li>
      <li>Escrever “quitação total” quando ainda falta uma parcela.</li>
      <li>Não ficar com uma cópia.</li>
    </ul>
    <p>Antes do recibo vem o combinado. Veja <a href={serviceQuote.path}>como fazer um orçamento de serviço</a> que evita discussão sobre valor.</p>
    <a className="action" href={tools.receipt}>Fazer um recibo grátis →</a>

    <h2>Fontes</h2>
    <p>Este texto traz informações gerais e não substitui a orientação de um advogado ou contador.</p>
    <ul>
      <li><a href="https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" target="_blank" rel="noopener">Código Civil, artigo 320: o que o recibo deve ter</a></li>
      <li><a href="https://www.planalto.gov.br/ccivil_03/leis/l8245.htm" target="_blank" rel="noopener">Lei do Inquilinato, artigo 22: recibo de aluguel discriminado</a></li>
      <li><a href="https://www.metropoles.com/brasil/mei-nota-fiscal-pessoa-fisica" target="_blank" rel="noopener">Metrópoles: nota fiscal do MEI para pessoa física em 2027</a></li>
    </ul>
  </BlogArticle>;
}
