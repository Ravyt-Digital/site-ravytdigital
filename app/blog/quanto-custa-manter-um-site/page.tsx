import HomeNavigation from '@/components/HomeNavigation';
import SiteFooter from '@/components/SiteFooter';
import StructuredData from '@/components/StructuredData';
import { blogLink, blogPath, notOnGoogle, upkeepCost } from '@/lib/blog';
import { pageMetadata, webpage, breadcrumb } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';
import { upkeep, upkeepExamples } from '@/lib/site-upkeep';

const {path,title,description} = upkeepCost;
const url = SITE_URL + path;
const organization = {'@id': SITE_URL + '/#organization'};
export const metadata = pageMetadata(path, title+' | Ravyt Digital', description, 'article');

const reais = (value: number) => 'R$\u00a0' + value.toLocaleString('pt-BR', {minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2});
const range = (values: number[], divide = 1) => values.map(v => reais(Math.round(v / divide))).join(' a ');

export default function UpkeepCost() {
  return <>
    <HomeNavigation />
    <StructuredData data={{'@context':'https://schema.org','@graph':[
      webpage(path,title,description,url+'#article'),
      breadcrumb(path,title,{path:blogPath,name:'Blog'}),
      {'@type':'Article','@id':url+'#article',url,headline:title,description,inLanguage:'pt-BR',
        mainEntityOfPage:{'@id':url+'#webpage'},author:organization,publisher:organization,
        datePublished:'2026-12-25',dateModified:'2026-12-25'},
    ]}} />
    <main id="conteudo" className="studio journal">
      <article className="frame journal-reading">
        <a className="kicker" href={blogLink}>← Blog da Ravyt Digital</a>
        <h1>{title}</h1>
        <p className="byline">Equipe Ravyt Digital · Publicado em <time dateTime="2026-12-25">25 de dezembro de 2026</time></p>
        <p>Manter um site simples no ar pode custar só o domínio: {reais(upkeep.domainYear)} por ano. Um site em WordPress, com hospedagem paga, fica perto de R$ 510 por ano. Com duas caixas de e-mail profissionais, a conta chega a cerca de R$ 1.500.</p>
        <p>O que mais muda esse valor é o tipo de site e o preço da hospedagem depois da promoção. Veja cada gasto e compare com o seu caso.</p>

        <h2>O que se paga para manter um site?</h2>
        <ul>
          <li><strong>Domínio.</strong> É o endereço, como suaempresa.com.br. No Registro.br, custa {reais(upkeep.domainYear)} por ano. Quem paga dez anos de uma vez gasta {reais(upkeep.domainTenYears)}.</li>
          <li><strong>Hospedagem.</strong> É o serviço que guarda o site e o entrega a quem visita. Vai de gratuita, em sites estáticos, a cerca de R$ 50 por mês nos planos compartilhados mais comuns.</li>
          <li><strong>E-mail com o nome da empresa.</strong> Alguns planos de hospedagem incluem caixas de e-mail, às vezes só no primeiro ano. No Google Workspace, o plano de entrada custa {reais(upkeep.mailbox)} por pessoa ao mês, no contrato de um ano.</li>
          <li><strong>Manutenção.</strong> Inclui atualizar o sistema, fazer cópias de segurança e corrigir falhas. Você pode cuidar disso ou contratar alguém.</li>
          <li><strong>Ferramentas extras.</strong> Agenda online, CRM e alguns recursos do WordPress têm assinatura própria.</li>
        </ul>
        <p>O certificado de segurança, que mostra o cadeado no navegador, costuma vir incluído na hospedagem. Antes de pagar por ele, pergunte por que o gratuito não serve.</p>

        <h2>Quanto dá por ano? Quatro contas prontas</h2>
        <table>
          <caption>Valores arredondados. Preços dos fornecedores consultados em 25 de dezembro de 2026</caption>
          <thead><tr><th scope="col">Tipo de site</th><th scope="col">Por ano</th><th scope="col">Por mês</th></tr></thead>
          <tbody>{upkeepExamples.map(({name,items,year}) => <tr key={name}>
            <th scope="row">{name}<small>Inclui {items}</small></th><td>{range(year)}</td><td>{range(year,12)}</td>
          </tr>)}</tbody>
        </table>
        <p>Usamos como exemplo o plano Premium da Hostinger, já no preço de renovação, e o Google Workspace Business Starter. Para o suporte técnico básico, usamos a faixa de {reais(upkeep.support[0])} a {reais(upkeep.support[1])} por mês informada pela Wix. A criação do site não entra nessas contas.</p>

        <h2>Por que a hospedagem fica mais cara na renovação?</h2>
        <p>Porque o preço do anúncio costuma ser promocional e valer só para o primeiro contrato. No plano do nosso exemplo, a oferta é de {reais(upkeep.hostingFirst)} por mês, mas exige pagar 48 meses de uma vez: {reais(upkeep.hostingFirstTotal)}. Na renovação, o valor passa para {reais(upkeep.hostingRenewal)} por mês, mais de três vezes o inicial.</p>
        <p>Isso não quer dizer que o plano seja ruim. Quer dizer que o preço para comparar é o da renovação. Procure-o nas letras menores, perto do botão de compra, e confira também se o domínio e o e-mail “grátis” passam a ser cobrados no segundo ano.</p>

        <h2>Dá para manter um site sem pagar hospedagem?</h2>
        <p>Dá, se o site for estático. Nesse tipo de site, as páginas já ficam prontas, sem painel de edição nem banco de dados. É o suficiente para muitas empresas que querem apresentar serviços, mostrar trabalhos e receber contatos. A Cloudflare, por exemplo, não cobra pelo acesso a arquivos estáticos.</p>
        <p>A contrapartida é que mudar um texto exige mexer nos arquivos ou pedir a quem criou o site. Se você vai publicar toda semana, um sistema com painel pode compensar o custo da hospedagem.</p>
        <p>Você também pode usar um endereço emprestado, como suaempresa.rvt.bio, e não pagar nem o domínio. Funciona para começar. Já o domínio próprio continua com você se trocar de agência ou de hospedagem.</p>

        <h2>Site em WordPress custa mais para manter?</h2>
        <p>Em geral, sim. Ele precisa de hospedagem compatível e de atualizações frequentes do sistema, do tema e dos recursos instalados. Deixar isso de lado abre espaço para falhas e invasões. Em troca, você mesmo edita as páginas e publica artigos.</p>
        <p>Se ninguém na empresa vai cuidar das atualizações, inclua esse serviço na conta desde o começo.</p>

        <h2>O que acontece se eu parar de pagar?</h2>
        <ul>
          <li><strong>Domínio:</strong> o Registro.br congela o endereço. Depois de um período, ele é liberado e outra pessoa pode registrá-lo.</li>
          <li><strong>Hospedagem:</strong> o site sai do ar e os arquivos podem ser apagados. O prazo está no contrato de cada empresa.</li>
          <li><strong>E-mail:</strong> as caixas deixam de funcionar e as mensagens podem se perder.</li>
        </ul>
        <p>O domínio merece mais atenção, porque nem sempre dá para recuperá-lo. Mantenha o e-mail do cadastro atualizado e desconfie de boletos inesperados: o próprio Registro.br alerta para cobranças falsas em nome dele.</p>

        <h2>Preciso pagar mensalidade para a agência?</h2>
        <p>Só se houver um serviço em troca. Uma mensalidade pode incluir hospedagem, alterações, cópias de segurança e atendimento, e valer a pena para quem não quer cuidar de nada. O problema é pagar sem saber o que está incluído, ou descobrir que o site some quando o contrato acaba.</p>
        <p>Antes de assinar, pergunte:</p>
        <ol>
          <li>O domínio ficará registrado no meu CPF ou CNPJ?</li>
          <li>Quanto custam a hospedagem e o domínio a partir do segundo ano?</li>
          <li>Quais alterações estão incluídas e quanto custa cada uma fora do pacote?</li>
          <li>Quem faz as cópias de segurança e com que frequência?</li>
          <li>Se eu cancelar, levo os arquivos do site?</li>
        </ol>
        <p>Peça as respostas por escrito, na proposta.</p>

        <h2>Como gastar menos sem prejudicar o site?</h2>
        <ul>
          <li>Escolha o tipo de site pelo uso. Se o conteúdo muda poucas vezes por ano, talvez você não precise de WordPress.</li>
          <li>Registre o domínio no seu nome e anote o vencimento na agenda.</li>
          <li>Pague só pelas caixas de e-mail em uso. Endereços como contato@ e vendas@ podem cair na mesma caixa.</li>
          <li>Reveja as assinaturas uma vez por ano e cancele o que ninguém usa.</li>
        </ul>

        <h2>E para criar o site?</h2>
        <p>A criação é paga uma vez e depende das páginas e dos recursos. Veja <a href="/site-profissional">quanto custa um site profissional</a>. Para sites estáticos, a Ravyt oferece hospedagem na Cloudflare, com seu domínio ou com um endereço em rvt.bio. Blogs e portais em WordPress precisam de domínio e hospedagem pagos aos fornecedores.</p>
        <p>Já tem um site e ele não traz visitas? Leia <a href={notOnGoogle.path}>o que fazer quando o site não aparece no Google</a>.</p>
        <a className="action" data-quote-cta href="/#simular-site">Calcular o valor do meu site →</a>

        <h2>Fontes</h2>
        <p>Os preços mudam com frequência. Confira o valor atual antes de contratar.</p>
        <ul>
          <li><a href="https://registro.br/ajuda/pagamento-de-dominio/" target="_blank" rel="noopener">Registro.br: preços e pagamento de domínio</a></li>
          <li><a href="https://www.hostinger.com/br/precos" target="_blank" rel="noopener">Hostinger: planos e preços de renovação</a></li>
          <li><a href="https://workspace.google.com/intl/pt-BR/lp/gmail-for-business" target="_blank" rel="noopener">Google Workspace: preços no Brasil</a></li>
          <li><a href="https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/" target="_blank" rel="noopener">Cloudflare: cobrança de arquivos estáticos (em inglês)</a></li>
          <li><a href="https://pt.wix.com/blog/quanto-custa-manter-um-site" target="_blank" rel="noopener">Wix: faixas de preço de suporte técnico</a></li>
        </ul>
      </article>
    </main>
    <SiteFooter />
  </>;
}
