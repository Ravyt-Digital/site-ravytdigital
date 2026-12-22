'use client';

import { useState } from 'react';
import { contactHref } from '@/lib/services';

const examples = [
  {
    service: 'Vistoria',
    question: 'Quanto custa uma vistoria?',
    request: 'Vou receber as chaves de um apartamento de 74 m² em Teresina na próxima sexta. Você pode acompanhar a entrega e me enviar um relatório?',
  },
  {
    service: 'Projeto estrutural',
    question: 'Quanto você cobra pelo projeto?',
    request: 'Vou construir uma casa de dois pavimentos, com 180 m², em Timon. Já tenho o projeto de arquitetura e quero começar a obra em agosto. Posso enviar as plantas para você avaliar?',
  },
  {
    service: 'Acompanhamento de obra',
    question: 'Você acompanha obras?',
    request: 'Estou reformando uma loja de 120 m² em Teresina. Já contratei a equipe e preciso de visitas semanais durante dois meses. Você tem disponibilidade?',
  },
];

export default function EngineeringExamples() {
  const [index, select] = useState(0);
  const example = examples[index];
  return (
    <section className="night" id="pedidos">
      <div className="frame two">
        <div>
          <h2>Quantas mensagens você troca até entender o pedido?</h2>
          <p>O formulário do seu site pode perguntar a cidade, a área do imóvel e o prazo antes de o cliente chamar você. Escolha um serviço e veja como a conversa pode começar.</p>
          <div className="engineering-options" role="group" aria-label="Escolha um serviço de engenharia">
            {examples.map(({ service }, i) => (
              <button key={service} type="button" aria-pressed={i === index}
                aria-controls="pedido-exemplo" onClick={() => select(i)}>
                {service}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="chats" id="pedido-exemplo" aria-live="polite" aria-atomic="true">
            <p>Pergunta inicial</p>
            <blockquote>{example.question}</blockquote>
            <p>Exemplo de pedido com mais detalhes</p>
            <blockquote>{example.request}</blockquote>
          </div>
          <a className="action" href={contactHref} data-quote-cta>
            Quero um site assim <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
