import { whatsapp } from './Showcase';

const questions = [
  [
    'Já mostro meus projetos no Instagram. Por que ter um site?',
    'Imagine que alguém salvou uma foto sua há seis meses. No site, essa pessoa pode ir direto a reformas, ver o projeto completo, conferir as cidades atendidas e pedir uma proposta. Você pode colocar esse link na bio e enviá-lo a quem chegar por indicação.',
  ],
  [
    'Tenho poucas obras prontas. Já posso começar?',
    'Sim. Comece com um projeto bem explicado, os serviços que oferece e as etapas do atendimento. Você também pode mostrar um estudo ou uma imagem 3D, identificando o que já foi executado e o que ainda é uma proposta.',
  ],
  [
    'Como mostrar um projeto sem expor o morador?',
    'Podemos apresentar o desafio e a solução com detalhes de materiais e imagens autorizadas. Omitimos nomes, endereço, número da unidade e outros dados que identifiquem a família. Você revisa o conteúdo antes da publicação.',
  ],
  [
    'Cada projeto conta como uma página?',
    'Uma galeria pode reunir vários projetos na mesma página. Se cada trabalho tiver um endereço próprio com fotos, ficha técnica e descrição, conte cada um como uma página adicional no simulador.',
  ],
  [
    'Consigo incluir projetos novos por conta própria?',
    'Se você quer atualizar o portfólio com frequência, peça um painel de edição no orçamento. A proposta vai indicar o que você poderá alterar e os custos dessa opção.',
  ],
];

export default function ArchitectureQuestions() {
  return (
    <section className="night" id="duvidas">
      <div className="frame two faq">
        <div>
          <h2>Dúvidas sobre o site do seu escritório</h2>
          <a className="action" data-contact-cta href={whatsapp + '?text=' + encodeURIComponent(
            'Olá, Ravyt! Quero conversar sobre um site para meu escritório de arquitetura.'
          )}>
            Conversar pelo WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
