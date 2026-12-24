"use client";

import {useEffect, useRef, useState} from 'react';
import {estimateId, quoteHref} from '@/lib/services';
import {readReferral} from '@/lib/referral';
import {
  calculateEstimate, commercialPages, contactOptions, contentPageLimit, estimateSummary, estimateWhatsApp,
  fixedNotice, initialEstimate, legalItems, materialOptions, money, pageOptions, pagesLabel, partialNotice, pendingNotice,
  publicationFee, publicationFor, requiresBrief, revisionPolicy, specialProjects, termsNote, timingOptions,
  type Estimate, type Option,
} from '@/lib/site-estimate';

const steps = [
  {key:'structure', label:'Estrutura'},
  {key:'contact', label:'Contato'},
  {key:'materials', label:'Conteúdo'},
  {key:'hosting', label:'Publicação'},
] as const;

const categories = [
  {id:'site', label:'Site'},
  {id:'special', label:'Blog ou portal'},
] as const;
type Category = typeof categories[number]['id'];

function Choices({field, value, options, onChange}: {
  field: string; value: string; options: Option[]; onChange: (value: string) => void;
}) {
  return options.map(({id,label,detail,price}) => <label key={id} className="rd-estimate-choice">
    <input type="radio" name={'site-estimate-'+field} value={id} checked={value===id} onChange={()=>onChange(id)} />
    <span><strong>{label}</strong>{detail && <small>{detail}</small>}</span>
    {price !== undefined && <span className="rd-estimate-price">{money.format(price)}</span>}
  </label>);
}

function BriefPrompt({structure}: {structure: string}) {
  if (structure === 'blog-site') return <>Quais páginas devem acompanhar o blog? Por exemplo, Sobre, Serviços e Contato.</>;
  if (structure === 'wordpress') return <>Conte o que sua equipe quer publicar e quem vai atualizar o conteúdo.</>;
  return <>Conte quais serviços, produtos ou trabalhos o site precisa mostrar. Se já tiver um endereço ou referência, indique aqui.</>;
}

export default function SiteEstimate() {
  const [category,setCategory] = useState<Category>('site');
  const [index,setIndex] = useState(0);
  const [estimate,setEstimate] = useState<Estimate>(initialEstimate);
  const [referral,setReferral] = useState('');
  const [copyStatus,setCopyStatus] = useState('');
  const [showCopyText,setShowCopyText] = useState(false);
  const [editing,setEditing] = useState(false);
  const started = useRef(false);
  const completed = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const summaryField = useRef<HTMLTextAreaElement>(null);
  const step = steps[index];
  const publication = publicationFor(estimate);
  const result = calculateEstimate(estimate);
  const hasPendingItems = result.pending.length > 0;
  const allItemsPending = hasPendingItems && !result.rows.length;
  const shownTotal = allItemsPending ? 'Sob análise' : money.format(result.total);
  const totalLabel = allItemsPending || !estimate.structure ? 'Valor do serviço' :
    hasPendingItems ? 'Subtotal · pode mudar' : step ? 'Itens selecionados' : 'Total do serviço';
  const maxContentPages = commercialPages(estimate.structure) || contentPageLimit;
  const nextLabels = ['Escolher como receber contatos', 'Escolher quem prepara o conteúdo', 'Escolher onde publicar', 'Revisar meu orçamento'];
  const titles = [
    category === 'special' ? 'O que você quer publicar?' : 'De quantas páginas seu site precisa?',
    'Como seus clientes vão falar com você?',
    'Quem prepara os textos e as imagens?', 'Onde seu site vai ficar?',
  ];
  const summary = !step ? estimateSummary(estimate) : '';
  useEffect(() => {
    setCopyStatus('');
    setShowCopyText(false);
  }, [summary]);
  const canReview = steps.every(({key}) => Boolean(estimate[key]));

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReferral(readReferral()));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (!showCopyText) return;
    summaryField.current?.focus();
    summaryField.current?.select();
  }, [showCopyText]);

  function goTo(next: number) {
    if (next === steps.length && !completed.current) {
      completed.current = true;
      track('estimate_complete');
    }
    setIndex(next);
    setCopyStatus('');
    setShowCopyText(false);
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      document.getElementById(estimateId)?.scrollIntoView({block:'start'});
    });
  }

  function changeCategory(next: Category) {
    if (next === category) return;
    const currentStructureIsSpecial = specialProjects.some(({id}) => id === estimate.structure);
    if (estimate.structure && currentStructureIsSpecial !== (next === 'special')) {
      setEstimate(current => ({...initialEstimate, timing:current.timing, business:current.business, currentUrl:current.currentUrl, notes:current.notes}));
    }
    setCategory(next);
    setIndex(0);
    setEditing(false);
    setCopyStatus('');
    setShowCopyText(false);
  }

  function select(key: typeof steps[number]['key'], value: string) {
    if (key === 'structure' && !started.current) {
      started.current = true;
      track('estimate_start');
    }
    setEstimate(current => {
      const updated = {...current, [key]: value};
      if (key === 'structure' && value !== current.structure) {
        updated.contentPages = commercialPages(value) || 1;
        updated.brief = '';
      }
      if (key === 'contact' && value !== current.contact) updated.contactDetail = '';
      if (!publicationFor(updated).options.some(option => option.id === updated.hosting)) updated.hosting = '';
      return updated;
    });
  }

  function track(event: 'estimate_start' | 'estimate_complete' | 'estimate_copy') {
    window.dispatchEvent(new CustomEvent('ravyt:sales-event', {detail:event}));
  }

  function editStep(next: number) {
    setEditing(true);
    goTo(next);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus('Orçamento copiado.');
      track('estimate_copy');
    } catch {
      setShowCopyText(true);
      setCopyStatus('O texto está selecionado. Use a opção de copiar do seu dispositivo.');
    }
  }

  const change = (value: string) => { if (step) select(step.key, value); };
  return <section id={estimateId} className="rd-estimate" data-started={Boolean(estimate.structure)} aria-labelledby="site-estimate-heading" tabIndex={-1}>
    <div className="rd-estimate-top">
      <div>
        <p className="rd-estimate-name">Calculadora de orçamento</p>
        <p className="rd-estimate-step">{step ? `Etapa ${index+1} de ${steps.length} · ${step.label}` : 'Resumo do orçamento'}</p>
      </div>
      {estimate.structure && <p className="rd-estimate-total" role="status"><small>{totalLabel}</small><strong>{shownTotal}</strong></p>}
    </div>

    {index === 0 && <fieldset className="rd-estimate-types">
      <legend>O que você quer criar?</legend>
      {categories.map(({id, label}) => <label key={id}>
        <input type="radio" name="site-estimate-category" value={id} checked={category === id} onChange={() => changeCategory(id)} />
        {label}
      </label>)}
    </fieldset>}

    {index === 0 && <p className="rd-estimate-note">{category === 'site'
      ? 'Apresente sua empresa e receba pedidos de orçamento.'
      : 'Publique artigos, notícias e outros conteúdos com frequência.'}</p>}
    <progress aria-label="Progresso da simulação" max={steps.length} value={Math.min(index+1,steps.length)} />
    <h2 id="site-estimate-heading" tabIndex={-1} ref={heading}>{step ? titles[index] : 'Revise suas escolhas'}</h2>

    {step?.key === 'structure' && <>
      {category === 'site' && <>
        <p className="rd-estimate-note">Uma página reúne até cinco seções no mesmo endereço. Os exemplos abaixo são sugestões.</p>
        <details className="rd-estimate-details rd-estimate-page-guide">
          <summary>Como contar as páginas do site</summary>
          <p className="rd-estimate-note">Se o visitante vê tudo ao rolar a tela, conte uma página. Se abre Serviços e Contato em endereços separados, conte essas duas páginas e a inicial. A Política de Privacidade e o aviso de cookies já estão incluídos.</p>
        </details>
      </>}
      <div className={'rd-estimate-options'+(category === 'site' ? ' rd-estimate-pages' : '')} role="radiogroup" aria-labelledby="site-estimate-heading">
        <Choices field={step.key} options={category === 'site' ? pageOptions : specialProjects} value={estimate.structure} onChange={change} />
      </div>
      {requiresBrief(estimate.structure) && <label className="rd-estimate-field">O que você já sabe sobre o projeto? (opcional)
        <small><BriefPrompt structure={estimate.structure} /></small>
        <textarea rows={2} maxLength={400} value={estimate.brief}
          onChange={event => setEstimate(current => ({...current, brief:event.target.value}))} />
      </label>}
    </>}

    {step?.key === 'contact' && <>
      <div className="rd-estimate-options" role="radiogroup" aria-labelledby="site-estimate-heading">
        <Choices field={step.key} options={contactOptions} value={estimate.contact} onChange={change} />
      </div>
      {['crm','other','custom'].includes(estimate.contact) && <>
        <label className="rd-estimate-field">Qual ferramenta você quer integrar? (opcional)
          <input type="text" value={estimate.contactDetail} maxLength={100} placeholder="Ex.: HubSpot ou Calendly"
            onChange={event=>setEstimate(current=>({...current, contactDetail:event.target.value}))} />
        </label>
        <p className="rd-estimate-note">A Ravyt confirma a compatibilidade. Assinaturas da ferramenta ou do conector, quando necessárias, são pagas aos fornecedores.</p>
      </>}
    </>}

    {step?.key === 'materials' && <>
      <div className="rd-estimate-options" role="radiogroup" aria-labelledby="site-estimate-heading">
        <Choices field={step.key} options={materialOptions} value={estimate.materials} onChange={change} />
      </div>
      {estimate.materials === 'ravyt' && <>
        {maxContentPages === 1 ? <p className="rd-estimate-note">Produção para 1 página.</p> :
          <label className="rd-estimate-field">Quantas páginas precisam de textos e imagens?
            <select value={result.contentCount} onChange={event=>setEstimate(current=>({...current,contentPages:Number(event.target.value)}))}>
              {Array.from({length:maxContentPages},(_,i)=><option key={i+1} value={i+1}>{pagesLabel(i+1)}</option>)}
            </select>
          </label>}
        <p className="rd-estimate-note">Textos e imagens formam um pacote por página. Se você já tem fotos ou textos, a Ravyt pode aproveitar esse material na produção.</p>
      </>}
    </>}

    {step?.key === 'hosting' && <>
      <p className="rd-estimate-note">{publication.help} {publicationFee}</p>
      <div className="rd-estimate-options" role="radiogroup" aria-labelledby="site-estimate-heading">
        <Choices field={step.key} options={publication.options} value={estimate.hosting} onChange={change} />
      </div>
      <label className="rd-estimate-field">Quando você precisa do site? (opcional)
        <select value={estimate.timing} onChange={event=>setEstimate(current=>({...current,timing:event.target.value}))}>
          <option value="">Selecione, se já souber</option>
          {timingOptions.map(option => <option key={option}>{option}</option>)}
        </select>
      </label>
    </>}

    {!step && <>
      <p className="rd-estimate-note">Confira o projeto. Você pode alterar as opções antes de enviar.</p>
      <ul className="rd-estimate-edits" aria-label="Editar escolhas do orçamento">
        <li><button type="button" className="rd-estimate-back" onClick={()=>editStep(0)}>Editar estrutura</button></li>
        <li><button type="button" className="rd-estimate-back" onClick={()=>editStep(1)}>Editar contato</button></li>
        <li><button type="button" className="rd-estimate-back" onClick={()=>editStep(2)}>Editar conteúdo</button></li>
        <li><button type="button" className="rd-estimate-back" onClick={()=>editStep(3)}>Editar publicação</button></li>
      </ul>
      <p className="rd-estimate-note">{result.structure} · {result.contact}{estimate.contactDetail.trim() ? ' ('+estimate.contactDetail.trim()+')' : ''}</p>
      {estimate.brief.trim() && <p className="rd-estimate-note rd-estimate-brief"><strong>O que você precisa.</strong> {estimate.brief.trim()}</p>}
      {estimate.timing && <p className="rd-estimate-note"><strong>Quando você precisa.</strong> {estimate.timing}.</p>}
      {result.rows.length > 0 && <dl className="rd-estimate-breakdown">{result.rows.map(({label,amount})=>
        <div key={label}><dt>{label}</dt><dd>{money.format(amount)}</dd></div>)}</dl>}
      {hasPendingItems ? <>
        <p className="rd-estimate-note"><strong>{allItemsPending ? pendingNotice : partialNotice}</strong></p>
        <ul className="rd-estimate-pending" aria-label="Itens que a Ravyt precisa analisar">{result.pending.map(item => <li key={item}>{item}</li>)}</ul>
      </> : <p className="rd-estimate-note"><strong>{fixedNotice}</strong></p>}
      <p className="rd-estimate-note"><strong>Publicação.</strong> {result.hosting} {publicationFee}</p>
      {result.providerCosts.length > 0 && <p className="rd-estimate-note"><strong>Custos de fornecedores.</strong> {result.providerCosts.join(' ')}</p>}
      <p className="rd-estimate-note"><strong>Textos e imagens.</strong> {result.materials}</p>
      <details className="rd-estimate-details">
        <summary>Como funciona a contratação</summary>
        <p className="rd-estimate-note">{termsNote}</p>
      </details>
      <p className="rd-estimate-note"><strong>Incluído na criação.</strong> {legalItems}. {revisionPolicy}</p>
      <label className="rd-estimate-field">Nome do negócio (opcional)
        <input maxLength={80} value={estimate.business} onChange={e=>setEstimate({...estimate,business:e.target.value})} />
      </label>
      <label className="rd-estimate-field">Vai reformular um site? Informe o endereço (opcional)
        <input inputMode="url" maxLength={180} value={estimate.currentUrl} onChange={e=>setEstimate({...estimate,currentUrl:e.target.value})} />
      </label>
      <label className="rd-estimate-field">Mais alguma informação? (opcional)
        <textarea rows={2} maxLength={240} placeholder="Ex.: também tenho interesse em SEO ou GEO" value={estimate.notes} onChange={e=>setEstimate({...estimate,notes:e.target.value})} />
      </label>
      <div className="rd-estimate-controls">
        <button type="button" className="rd-estimate-back" onClick={copySummary}>Copiar resumo</button>
        <a className="rv-button" href={estimateWhatsApp(summary,referral)} target="_blank" rel="noopener noreferrer"
          data-contact-cta data-estimate-whatsapp>{hasPendingItems ? 'Enviar para análise pelo WhatsApp' : 'Enviar minhas escolhas pelo WhatsApp'} <span className="rd-arrow rd-arrow-up" aria-hidden="true" /></a>
      </div>
      {copyStatus && <p className="rd-estimate-note" role="status">{copyStatus}</p>}
      {showCopyText && <label className="rd-estimate-field">Resumo para copiar<textarea ref={summaryField} value={summary} rows={5} readOnly /></label>}
      <p className="rd-estimate-note">O WhatsApp abre com suas escolhas preenchidas. Revise e toque em Enviar para a Ravyt receber o seu pedido.</p>
    </>}

    {step && <div className="rd-estimate-controls">
      {index > 0 && <button type="button" className="rd-estimate-back" onClick={()=>goTo(index-1)}>Voltar</button>}
      <button type="button" className="rv-button" disabled={!estimate[step.key]} onClick={()=>goTo(editing && canReview ? steps.length : index+1)}>
        {editing && canReview ? 'Voltar ao resumo' : nextLabels[index]} <span className="rd-arrow rd-arrow-up" aria-hidden="true" />
      </button>
    </div>}
    <noscript><p className="rd-estimate-note"><a href={quoteHref()}>Descreva seu projeto pelo formulário</a>.</p></noscript>
  </section>;
}
