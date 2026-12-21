'use client';
import { useState, useRef, type FormEvent } from 'react';
import { readUtms } from '@/lib/utm';
import { readReferral } from '@/lib/referral';
import { whatsapp } from './Showcase';

const steps = [
  ['Qual é a sua área de atuação?'],
  ['Como você trabalha?', 'Sou profissional autônomo', 'Tenho um negócio próprio', 'Represento uma empresa ou equipe'],
  [
    'O que você precisa?',
    'Criar meu primeiro site',
    'Modernizar meu site atual',
    'Desenvolver um aplicativo',
    'Preciso de orientação',
  ],
  [
    'Quando pretende começar?',
    'O quanto antes',
    'Nos próximos 30 dias',
    'Nos próximos 90 dias',
    'Estou pesquisando valores',
  ],
  ['Seu nome'],
  ['Seu WhatsApp'],
];
function mask(value: string) {
  const n = value
    .replace(/\D/g, '')
    .replace(/^55(?=\d{10,11}$)/, '')
    .slice(0, 11);
  return n.length < 3 ? n : '(' + n.slice(0, 2) + ') ' + n.slice(2).replace(/^(\d{4,5})(\d{4})$/, '$1-$2');
}
export default function LeadSteps() {
  const [index, move] = useState(0),
    [answers, set] = useState(['', '', '', '', '', '']),
    [consent, agree] = useState(false);
  const [sending, busy] = useState(false),
    [receipt, finish] = useState(''),
    [error, warn] = useState('');
  const request = useRef(''),
    title = useRef<HTMLHeadingElement>(null),
    locked = useRef(false);
  const last = index === 5;
  const [question, ...options] = steps[index];
  function update(v: string) {
    set(answers.map((a, i) => (i === index ? v : a)));
    warn('');
  }
  function next(i: number) {
    move(i);
    warn('');
    requestAnimationFrame(() => title.current?.focus({ preventScroll: true }));
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked.current) return;
    if (!answers[index].trim())
      return warn(index === 4 ? 'Digite seu nome.' : last ? 'Digite seu WhatsApp.' : index === 0 ? 'Informe sua área de atuação.' : 'Escolha uma opção.');
    if (!last) return next(index + 1);
    const [area, role, need, when, name, contact] = answers;
    if (!/^[1-9]\d[2-9]\d{7,8}$/.test(contact.replace(/\D/g, ''))) return warn('Confira seu WhatsApp com DDD.');
    if (!consent) return warn('Autorize o contato para receber a proposta.');
    locked.current = true;
    busy(true);
    warn('');
    try {
      request.current ||= crypto.randomUUID();
      const response = await fetch('/api/propostas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          name: name.trim(),
          contact,
          kind: 'proposta',
          requestId: request.current,
          consent: 'sim',
          business: area.trim() + ' — ' + role,
          projectType: need === steps[2][3] ? 'aplicativo' : need === steps[2][4] ? 'nao-sei' : 'site',
          description: need + '. Início: ' + when + '.',
          campaign: readUtms(),
          referral: readReferral(),
        }),
      });
      const data = (await response.json()) as { reference?: unknown };
      if (!response.ok || typeof data?.reference !== 'string' || !data.reference) throw new Error();
      finish(data.reference);
      window.dispatchEvent(new CustomEvent('ravyt:sales-event', { detail: 'form_submit' }));
    } catch {
      warn('Não foi possível confirmar o envio. Tente de novo ou fale pelo WhatsApp.');
    } finally {
      busy(false);
      locked.current = false;
    }
  }
  if (receipt)
    return (
      <div className="lead-form" role="status">
        <h3>Pedido recebido!</h3>
        <p>Vamos entrar em contato pelo WhatsApp informado. Seu protocolo é {receipt}.</p>
        <a className="underline-link" href={whatsapp}>
          Conversar pelo WhatsApp ↗
        </a>
      </div>
    );
  return (
    <form className="lead-form" onSubmit={submit}>
      <div className="progress-lines" aria-label={'Etapa ' + (index + 1) + ' de 6'}>
        {steps.map((s, i) => (
          <i key={s[0]} className={i <= index ? 'filled' : ''} />
        ))}
      </div>
      <h3 id="step-title" ref={title} tabIndex={-1}>
        {question}
      </h3>
      <fieldset key={index} disabled={sending} aria-labelledby="step-title">
        {options.length ? (
          options.map((o) => (
            <label key={o}>
              <input
                type="radio"
                name={'step-' + index}
                required
                value={o}
                checked={answers[index] === o}
                onChange={() => update(o)}
              />
              {o}
            </label>
          ))
        ) : (
          <input
            className="lead-input"
            aria-labelledby="step-title"
            type={last ? 'tel' : 'text'}
            autoComplete={last ? 'tel-national' : index === 0 ? 'off' : 'name'}
            required
            maxLength={last ? 22 : index === 0 ? 90 : 100}
            placeholder={last ? '(00) 00000-0000' : index === 0 ? 'Ex.: comércio, serviços ou educação' : 'Digite seu nome'}
            value={answers[index]}
            onChange={(e) => update(last ? mask(e.target.value) : e.target.value)}
          />
        )}
        {last && (
          <label className="permission">
            <input type="checkbox" required checked={consent} onChange={(e) => agree(e.target.checked)} />
            <span>
              Autorizo a Ravyt a entrar em contato sobre esta proposta.{' '}
              <a href="#privacidade">Política de Privacidade</a>
            </span>
          </label>
        )}
      </fieldset>
      {error && (
        <p role="alert">
          {error} {last && <a href={whatsapp}>Abrir WhatsApp</a>}
        </p>
      )}
      <div className="lead-actions">
        <button className="action" type="submit" disabled={sending}>
          {sending ? 'Enviando…' : last ? 'Quero receber uma proposta' : 'Continuar'} <span>→</span>
        </button>
        {index > 0 && (
          <button type="button" className="back" disabled={sending} onClick={() => next(index - 1)}>
            Voltar
          </button>
        )}
      </div>
    </form>
  );
}
