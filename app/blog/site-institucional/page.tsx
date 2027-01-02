import BlogArticle from '@/components/BlogArticle';
import { institutionalSite, notOnGoogle, upkeepCost } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { money, pageOptions } from '@/lib/site-estimate';
import { upkeep } from '@/lib/site-upkeep';

const {path,title,description,image} = institutionalSite;
export const metadata = pageMetadata(path, title+' | Ravyt', description, 'article', image);

const price = (pages: number) => money.format(pageOptions[pages-1].price!).replace(',00', '');
// TIC Empresas 2025, Cetic.br. Companies with ten or more people.
const presence = [
  {name: 'Conta no WhatsApp ou Telegram', value: 79},
  {name: 'Site', value: 53, strong: true},
];

export default function InstitutionalSite() {
  return <BlogArticle article={institutionalSite} date="2027-01-02" dateLabel="2 de janeiro de 2027">
    <p>Site institucional é o site que apresenta uma empresa: quem ela é, o que faz, para quem trabalha e como falar com ela. O trabalho dele é responder às dúvidas de quem está decidindo se entra em contato.</p>
    <p>E ele não precisa ser grande. Neste guia, abrimos três sites que criamos, com uma, três e oito páginas, para mostrar por que cada um tem o tamanho que tem. No fim, há uma lista para você planejar o seu.</p>
    <figure><img src={image} alt="Site institucional: três tamanhos para três necessidades, com uma, três e oito páginas" width={1200} height={630} fetchPriority="high" /></figure>

    <h2>Para que serve um site institucional?</h2>
    <p>Pense em alguém que recebeu a indicação do seu nome. Antes de chamar, essa pessoa pesquisa. Ela quer saber se você faz o que ela precisa, se atende onde ela está e se parece sério. O site responde a isso mesmo quando você está ocupado ou dormindo.</p>
    <p>Na prática, ele ajuda em quatro momentos:</p>
    <ul>
      <li><strong>Na busca.</strong> Uma página sobre cada serviço dá ao Google algo para mostrar a quem procura por ele.</li>
      <li><strong>Na indicação.</strong> O cliente manda um link, em vez de tentar explicar o que você faz.</li>
      <li><strong>Na conversa.</strong> O visitante pode tirar as dúvidas básicas antes de chamar você.</li>
      <li><strong>Na comparação.</strong> Com três orçamentos na mão, a pessoa volta aos sites para decidir.</li>
    </ul>

    <h2>Uma pequena empresa precisa de um?</h2>
    <p>Nem sempre. Se sua agenda está cheia só com indicação e você não quer crescer, dá para esperar. Ele começa a fazer falta quando as pessoas pesquisam antes de contratar, quando você repete as mesmas explicações todo dia ou quando depende de uma única rede social.</p>
    <p>Mesmo entre empresas com dez ou mais pessoas, ter um site ainda não é regra. Na pesquisa TIC Empresas 2025, do Cetic.br, 53% delas tinham site. Já a conta no WhatsApp ou no Telegram chegou a 79%.</p>
    <figure>
      <div className="journal-bars">
        <p>Presença das empresas brasileiras na internet em 2025</p>
        {presence.map(({name,value,strong}) => <div key={name} className={strong ? 'strong' : undefined}>
          <span>{name}<strong>{value+'%'}</strong></span><i style={{width: value+'%'}} aria-hidden="true" />
        </div>)}
      </div>
      <figcaption>Empresas com dez ou mais pessoas ocupadas. Fonte: <a href="#fontes">TIC Empresas 2025, Cetic.br</a>. Negócios menores não entram nessa conta.</figcaption>
    </figure>
    <p>Os dois canais se completam. O WhatsApp é ótimo para conversar, mas não explica seus serviços a quem ainda não tem o seu número.</p>

    <h2>Site institucional, landing page ou loja virtual?</h2>
    <p>A diferença está no que você espera que o visitante faça.</p>
    <table>
      <caption>Escolha pelo objetivo principal</caption>
      <thead><tr><th scope="col">Tipo</th><th scope="col">O visitante quer</th><th scope="col">Combina com</th></tr></thead>
      <tbody>
        <tr><th scope="row">Institucional</th><td>Conhecer a empresa e entrar em contato</td><td>Prestadores de serviço, clínicas, escritórios, indústrias e associações</td></tr>
        <tr><th scope="row">Landing page</th><td>Decidir sobre uma oferta</td><td>Campanha, curso, evento ou um único serviço anunciado</td></tr>
        <tr><th scope="row">Loja virtual</th><td>Escolher, pagar e receber</td><td>Quem vende produtos com preço, estoque e entrega</td></tr>
      </tbody>
    </table>
    <p>Dá para combinar. Muita empresa tem um site institucional e cria uma landing page só para o anúncio do mês.</p>

    <h2>Três exemplos reais, de 1 a 8 páginas</h2>
    <p>Estes sites foram feitos pela Ravyt. Repare que o tamanho acompanha a quantidade de assuntos, não o tamanho da empresa.</p>

    <h3>1 página: Ananda Oliveira, consultora de imagem</h3>
    <figure><img src="/projects/ananda-oliveira-800.webp" alt="Página inicial do site da consultora de imagem Ananda Oliveira, com o título “Descubra sua verdadeira identidade”" width={800} height={500} loading="lazy" decoding="async" /></figure>
    <p>Todos os serviços giram em torno do mesmo tema e levam ao mesmo passo: agendar uma conversa. Por isso, uma página basta. Ela apresenta os serviços, mostra as estações da coloração pessoal, conta a história da Ananda, explica o método e responde às dúvidas.</p>
    <p><strong>Para aplicar no seu:</strong> quando o serviço é pouco conhecido, explique antes de pedir o contato. <a href="https://anandaoliveira.rvt.bio" target="_blank" rel="noopener">Ver o site da Ananda Oliveira</a>.</p>

    <h3>3 páginas: Capoeira Haute-Savoie, associação na França</h3>
    <figure><img src="/projects/capoeira-haute-savoie-800.webp" alt="Página inicial do site Capoeira Haute-Savoie, em francês, com dois capoeiristas em frente aos Alpes" width={800} height={500} loading="lazy" decoding="async" /></figure>
    <p>O aluno novo quer saber onde e quando treinar, e isso fica na página inicial. A história do mestre e a da associação ganharam páginas próprias. Elas importam para quem quer confiar no grupo, mas atrasariam quem só procura o horário.</p>
    <p><strong>Para aplicar no seu:</strong> deixe na entrada o que a maioria procura e leve o resto para páginas internas. <a href="https://capoeirahautesavoie.rvt.bio" target="_blank" rel="noopener">Ver o site da Capoeira Haute-Savoie</a>.</p>

    <h3>8 páginas: CEREST, centro público de saúde</h3>
    <figure><img src="/projects/cerest-tiangua-800.webp" alt="Página inicial do site do CEREST, com o título “Proteção, cuidado e vigilância para quem trabalha”" width={800} height={500} loading="lazy" decoding="async" /></figure>
    <p>O centro atende públicos diferentes: o trabalhador que precisa de orientação, o profissional que busca um documento e quem acompanha os eventos. Cada um tem sua porta: sobre o centro, agenda, áreas de atuação, educação em saúde, downloads, blog e contato, além da página inicial.</p>
    <p><strong>Para aplicar no seu:</strong> crie uma página nova quando houver um público ou um assunto novo, não para encher o menu. <a href="/projetos">Ver os projetos da Ravyt</a>.</p>

    <h2>O que colocar em cada página?</h2>
    <p>Cada página precisa responder a uma pergunta do visitante. Se ela não responde a nenhuma, provavelmente pode sair.</p>
    <figure>
      <picture>
        <source media="(max-width: 600px)" srcSet="/artigos/site-institucional-paginas-celular.webp" width={780} height={1660} />
        <img src="/artigos/site-institucional-paginas.webp" alt="Infográfico com cinco páginas de um site institucional e a pergunta que cada uma responde: início, serviços, sobre, projetos e contato" width={1480} height={1180} loading="lazy" decoding="async" />
      </picture>
      <figcaption>Num site de uma página, essas cinco partes viram seções.</figcaption>
    </figure>
    <ul>
      <li><strong>Início:</strong> diga o que você faz, para quem e onde, já na primeira frase. “Reformas de apartamentos em Teresina” informa mais do que “Transformando sonhos em realidade”.</li>
      <li><strong>Serviços:</strong> explique o que está incluído, como funciona e para quem serve. Se dois serviços têm clientes diferentes, separe em duas páginas.</li>
      <li><strong>Sobre:</strong> mostre quem atende, a experiência e, se a profissão exigir, o número do registro.</li>
      <li><strong>Projetos ou trabalhos:</strong> conte o problema, o que foi feito e como ficou. Só fotos não explicam o que o cliente precisava. Peça autorização antes de publicar.</li>
      <li><strong>Contato:</strong> WhatsApp, região atendida e horário. Diga também o que a pessoa deve mandar na primeira mensagem.</li>
    </ul>
    <p>Se o site recolher dados, como em um formulário, inclua também a política de privacidade.</p>

    <h2>Como o site ajuda a conseguir clientes?</h2>
    <p>Publicar não basta. O site traz contatos quando as pessoas chegam até ele e encontram um próximo passo claro. Três cuidados ajudam:</p>
    <ol>
      <li><strong>Use as palavras do cliente.</strong> Ele procura “conserto de ar-condicionado”, não “soluções em climatização”.</li>
      <li><strong>Repita o botão de contato.</strong> Coloque um depois dos serviços, outro depois dos trabalhos e outro no fim, onde a pessoa pode estar pronta para pedir um orçamento.</li>
      <li><strong>Divulgue o endereço.</strong> Ponha o link no perfil do Google, no Instagram, na assinatura de e-mail e nos orçamentos.</li>
    </ol>
    <p>Se o site já existe e ninguém o encontra, veja <a href={notOnGoogle.path}>o que fazer quando ele não aparece no Google</a>.</p>

    <h2>Quanto custa criar e manter um site institucional?</h2>
    <p>Na Ravyt, a estrutura de um site de uma página custa {price(1)}. Com três páginas, {price(3)}. Com cinco, {price(5)}. Textos e fotos produzidos por nós e integrações são cobrados à parte. Veja <a href="/site-profissional">a tabela completa e o que muda o preço</a>.</p>
    <p>Depois de pronto, um site simples pode custar só o domínio, {money.format(upkeep.domainYear).replace(",00","")} por ano. Sites com painel de edição, como os feitos em WordPress, também pagam hospedagem. Fizemos as contas em <a href={upkeepCost.path}>quanto custa manter um site no ar</a>.</p>
    <p>O prazo depende do número de páginas e, principalmente, do material. Textos e fotos prontos adiantam o trabalho. Por isso, peça que a data de entrega e o que você precisa enviar estejam escritos na proposta.</p>

    <h2>Lista para planejar o seu</h2>
    <p>Responda a estas perguntas antes de pedir um orçamento. Elas ajudam qualquer agência a entender o que você precisa:</p>
    <ol>
      <li>O que eu faço, para quem e em qual região, em uma frase?</li>
      <li>Quais são as cinco perguntas que os clientes mais repetem?</li>
      <li>Meus serviços têm o mesmo público ou públicos diferentes?</li>
      <li>Que trabalhos posso mostrar, com autorização?</li>
      <li>O que a pessoa deve fazer no final: ligar, chamar no WhatsApp ou preencher um formulário?</li>
      <li>Quem vai atualizar o site quando algo mudar?</li>
    </ol>
    <p>A segunda e a terceira respostas ajudam a definir o tamanho. Poucas dúvidas sobre um único assunto costumam caber em uma página. Serviços e públicos diferentes pedem páginas próprias.</p>
    <a className="action" data-quote-cta href="/#simular-site">Calcular o valor do meu site →</a>

    <h2 id="fontes">Fontes</h2>
    <ul>
      <li><a href="https://cetic.br/media/docs/publicacoes/2/pt-br/20260831091252/TIC_EMPRESAS_2025_PT_RE.pdf" target="_blank" rel="noopener">Cetic.br: resumo executivo da TIC Empresas 2025 (PDF)</a>. Foram ouvidas 4.174 empresas entre fevereiro de 2025 e janeiro de 2026.</li>
      <li>Número de páginas dos três sites conferido no menu de cada um em 2 de janeiro de 2027.</li>
    </ul>
  </BlogArticle>;
}
