import type { LandingDetails } from '@/lib/landing-details';
import { contactHref, estimateHref } from '@/lib/services';
import { money, pageOptions, publicationFee } from '@/lib/site-estimate';
import { projects, projectsPath } from '@/lib/projects';
import { whatsapp } from './Showcase';

const uses: Record<string, string> = {
  '1': 'Apresentar o negócio e receber contatos',
  '2': 'Detalhar os serviços em uma página própria',
  '3': 'Separar serviços e contato',
  '4': 'Contar a história da empresa e mostrar a equipe',
  '5': 'Apresentar também os produtos',
};

export function SitePlan({ plan }: { plan: NonNullable<LandingDetails['plan']> }) {
  return (
    <div className="site-plan" role="img" aria-label={plan.label}>
      <div className="site-plan-bar"><i /><i /><i /><span>{plan.address}</span></div>
      <div className="site-plan-body">
        <b>{plan.heading}</b>
        {plan.rows.map((row, i) => (
          <div key={row} className="site-plan-row"><i>{i + 1}</i>{row}</div>
        ))}
        <span className="site-plan-action">Entrar em contato</span>
      </div>
    </div>
  );
}

export function LandingAreas({ areas }: { areas: NonNullable<LandingDetails['areas']> }) {
  return (
    <section>
      <div className="frame">
        <h2>{areas.heading}</h2>
        <div className="columns">
          {areas.items.map(([title, text]) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
        <p>{areas.note}</p>
      </div>
    </section>
  );
}

export function LandingPrices({ prices }: { prices: NonNullable<LandingDetails['prices']> }) {
  return (
    <section className="night" id="precos">
      <div className="frame">
        <h2>{prices.heading}</h2>
        <p>{prices.intro}</p>
        <table className="landing-prices">
          <caption>Valor da estrutura do site por número de páginas</caption>
          <thead>
            <tr><th scope="col">Páginas</th><th scope="col">Quando faz sentido</th><th scope="col">Valor</th></tr>
          </thead>
          <tbody>
            {pageOptions.filter((option) => option.price !== undefined).map((option) => (
              <tr key={option.id}>
                <td>{option.label}</td><td>{uses[option.id]}</td><td>{money.format(option.price!)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="fine">{publicationFee} Domínio próprio, integrações e produção de textos e imagens podem ter custos à parte.</p>
        <a className="action" href={estimateHref} data-quote-cta>
          Calcular o valor do meu site <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export function LandingWork({ work }: { work: NonNullable<LandingDetails['work']> }) {
  const [main, ...others] = work.ids.map((id) => projects.find((project) => project.id === id)!);
  return (
    <section id="sites-criados">
      <div className="frame two project">
        <div className="project-shot">
          <img
            src={'/projects/' + main.id + '-800.webp'}
            srcSet={`/projects/${main.id}-480.webp 480w, /projects/${main.id}-800.webp 800w, /projects/${main.id}.webp 1280w`}
            sizes="(max-width:760px) 92vw, 560px"
            width={1280}
            height={800}
            loading="lazy"
            alt={main.alt}
          />
        </div>
        <div>
          <span className="kicker">{main.card.area}</span>
          <h2>{work.heading}</h2>
          <p><b>{main.name}.</b> {main.summary}</p>
          <ul>{main.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <p>{work.intro}</p>
          <a className="underline-link" href={main.url} rel="noopener">
            Abrir o site: {main.name} <span aria-hidden="true">↗</span>
          </a>
          {others.map(({ id, card }) => (
            <a key={id} className="underline-link" href={projectsPath + '#' + id}>
              Ver também: {card.name} <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingChoose({ choose }: { choose: NonNullable<LandingDetails['choose']> }) {
  return (
    <section id="como-escolher" className="landing-choose">
      <div className="frame two">
        <div>
          <h2>{choose.heading}</h2>
          <p>{choose.intro}</p>
        </div>
        <div>
          {choose.items.map(([title, text]) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingRules({ rules }: { rules: NonNullable<LandingDetails['rules']> }) {
  return (
    <section id="regras">
      <div className="frame two">
        <div>
          <h2>{rules.heading}</h2>
          <p>{rules.intro}</p>
        </div>
        <div>
          <ul>{rules.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="fine">{rules.note}</p>
          {rules.sources.map(({ label, href }) => (
            <a key={href} className="underline-link" href={href} rel="noopener">{label} ↗</a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingRequest({ request }: { request: NonNullable<LandingDetails['request']> }) {
  return (
    <section className="night">
      <div className="frame two">
        <div>
          <h2>{request.heading}</h2>
          <p>{request.text}</p>
          <a className="action" href={contactHref} data-quote-cta>
            {request.action} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="chats">
          <p>Uma pergunta comum</p>
          <blockquote>{request.question}</blockquote>
          <p>Exemplo de mensagem com essas informações</p>
          <blockquote>{request.example}</blockquote>
        </div>
      </div>
    </section>
  );
}

export function LandingQuestions({ questions }: { questions: LandingDetails['questions'] }) {
  return (
    <section className="night" id="duvidas">
      <div className="frame two faq">
        <div>
          <h2>{questions.heading}</h2>
          <a className="action" data-contact-cta href={whatsapp + '?text=' + encodeURIComponent(questions.whatsapp)}>
            Conversar pelo WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div>
          {questions.items.map(([question, answer]) => (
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
