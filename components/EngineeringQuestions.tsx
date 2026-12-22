import { whatsapp } from './Showcase';

const questions = [
  [
    'Meus clientes vêm por indicação. Por que ter um site?',
    'Pense em quem recebeu seu nome e quer conferir se você faz o serviço. Com um link, a pessoa vê sua experiência, a região atendida e como pedir uma proposta. Quem indica você também pode encaminhar esse link.',
  ],
  [
    'Trabalho com laudos e vistorias. O que posso mostrar?',
    'Explique em que situação o cliente costuma procurar você, que tipo de imóvel atende e o que entrega ao final. Um exemplo fictício, identificado como tal, ajuda a explicar o serviço sem publicar um laudo real.',
  ],
  [
    'E se eu não puder divulgar fotos das obras?',
    'Podemos descrever o tipo de empreendimento, sua participação e o resultado autorizado para divulgação. Se o trabalho for confidencial, apresentamos apenas os serviços e as etapas do atendimento, sem citar o cliente.',
  ],
  [
    'Sou autônomo e tenho poucas obras. Já vale a pena?',
    'Sim. Um site de uma página pode apresentar sua formação, os serviços que oferece, as cidades onde atua e como entrar em contato. Os exemplos de obras podem entrar depois.',
  ],
  [
    'Preciso de uma página para cada obra?',
    'Você pode reunir várias obras em uma galeria. Se quiser um endereço próprio para cada obra, com fotos e ficha técnica, conte cada uma como uma página adicional na simulação.',
  ],
  [
    'O formulário pode mudar conforme o serviço?',
    'Sim. Para uma vistoria, pode perguntar a data de entrega das chaves. Para um projeto estrutural, pode perguntar se o cliente já tem as plantas. Informe quais perguntas precisa fazer para incluirmos essa personalização na proposta.',
  ],
];

export default function EngineeringQuestions() {
  return (
    <section className="night" id="duvidas">
      <div className="frame two faq">
        <div>
          <h2>Dúvidas sobre sites para engenheiros</h2>
          <a className="action" data-contact-cta href={whatsapp + '?text=' + encodeURIComponent(
            'Olá, Ravyt! Quero um orçamento de site para divulgar meus serviços de engenharia.'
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
