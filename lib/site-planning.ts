import {money, rates} from './site-estimate';

export const websiteStartingPriceAnswer = `Na Ravyt, a estrutura de um site de uma página, com até cinco seções, custa ${money.format(rates.base)}. Cada página comercial adicional custa ${money.format(rates.page)}, nas opções de até cinco páginas. Produção de materiais, integrações e custos de fornecedores dependem das escolhas no simulador e do escopo da proposta.`;

export const websitePlanningFaqs = [
  {
    question:'Quanto custa um site para arquitetos ou engenheiros?',
    answer:websiteStartingPriceAnswer,
  },
  {
    question:'Uma galeria de projetos conta como várias páginas?',
    answer:'Uma galeria com vários projetos no mesmo endereço pode ocupar uma única página. Se cada projeto tiver um endereço próprio, com fotos e descrição, cada endereço conta como uma página de projeto. Essa organização é definida no orçamento.',
  },
  {
    question:'O que devo preparar para criar o site do meu escritório?',
    answer:'Separe a descrição dos serviços, as regiões atendidas, os contatos e uma seleção de projetos ou obras. Para cada trabalho, informe tipologia, escopo, etapa, imagens autorizadas e créditos. O orçamento define quem prepara os textos e as imagens.',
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
