import {calculateEstimate, initialEstimate, money, pageOptions, rates, type Estimate} from './site-estimate';

const pricedPages = pageOptions.filter(option => option.price !== undefined);
const topPrice = pricedPages.at(-1)!;
export const websitePriceSummary = `Na Ravyt, um site profissional custa de ${money.format(rates.base)}, com uma página, a ${money.format(topPrice.price!)}, com cinco páginas. Você envia os textos e as imagens. Conteúdo, integrações e domínio próprio podem ter custos à parte.`;

export const priceFactors = [
  ['Páginas extras', `${money.format(rates.page)} por página, nas opções de até cinco páginas`],
  ['Textos e imagens', `${money.format(rates.content)} para a Ravyt produzir o material de uma página; duas ou mais são orçadas à parte`],
  ['Formulário ligado ao CRM', `${money.format(rates.crm)}, mais a assinatura da ferramenta, se houver`],
  ['Integração com outra plataforma', `${money.format(rates.other)} por integração padrão`],
  ['Blog em WordPress', `${money.format(rates.blog)}, com domínio e hospedagem externa pagos aos fornecedores`],
] as const;

const total = (choices: Partial<Estimate>) => calculateEstimate({...initialEstimate, ...choices}).total;
export const priceExamples = [
  {scope: 'Uma página, com textos e imagens enviados por você', total: total({structure:'1', contact:'whatsapp', materials:'ready'})},
  {scope: 'Uma página, com material produzido pela Ravyt', total: total({structure:'1', contact:'whatsapp', materials:'ravyt'})},
  {scope: 'Três páginas e formulário ligado ao CRM', total: total({structure:'3', contact:'crm', materials:'ready'})},
  {scope: 'Blog em WordPress, com artigos enviados por você', total: total({structure:'blog', contact:'whatsapp', materials:'ready'})},
];

export const websiteStartingPriceAnswer = `Na Ravyt, a estrutura de um site de uma página, com até cinco seções, custa ${money.format(rates.base)}. Cada página comercial adicional custa ${money.format(rates.page)}, nas opções de até cinco páginas. Produção de materiais, integrações e custos de fornecedores dependem das escolhas no simulador e do escopo da proposta.`;

export const websitePlanningFaqs = [
  {
    question:'Quanto custa um site para minha empresa?',
    answer:websiteStartingPriceAnswer,
  },
  {
    question:'Uma galeria de projetos conta como várias páginas?',
    answer:'Uma galeria com vários projetos no mesmo endereço pode ocupar uma única página. Se cada projeto tiver um endereço próprio, com fotos e descrição, cada endereço conta como uma página de projeto. Essa organização é definida no orçamento.',
  },
  {
    question:'O que devo preparar para criar o site da minha empresa?',
    answer:'Separe a descrição dos serviços, as regiões atendidas, os contatos e exemplos de trabalhos realizados. Inclua uma breve descrição, imagens autorizadas e créditos. O orçamento define quem prepara os textos e as imagens.',
  },
  {
    question:'O site inclui domínio e hospedagem?',
    answer:'Para sites estáticos, a Ravyt oferece hospedagem na Cloudflare e endereço em rvt.bio. Domínio próprio e hospedagem externa, quando escolhidos, são contratados e pagos aos fornecedores. Sites em WordPress precisam de domínio e hospedagem externa compatível. As responsabilidades são detalhadas na proposta.',
  },
  {
    question:'Qual é o prazo de entrega do site?',
    answer:'O prazo é confirmado na proposta, conforme a quantidade de páginas, os recursos e a disponibilidade dos materiais. O simulador não promete uma data de entrega; ele ajuda a definir o escopo para o orçamento.',
  },
  {
    question:'Criar um site garante aparecer em primeiro no Google?',
    answer:'Não. Na publicação, conferimos a configuração das páginas que devem aparecer nas buscas. O Google decide quais páginas indexa e como as classifica. Conteúdo útil, acesso às páginas e acompanhamento dos resultados fazem parte do trabalho contínuo; nenhuma posição é garantida.',
  },
] as const;
