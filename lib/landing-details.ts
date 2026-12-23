import {rates} from './site-estimate';

type Pair = readonly [title: string, text: string];
export type LandingDetails = {
  /** Browser title, when it should say more than the H1. */
  metaTitle?: string;
  shareImage: string;
  plan?: {address: string; heading: string; rows: readonly string[]; label: string};
  areas?: {heading: string; items: readonly Pair[]; note: string};
  prices?: {heading: string; intro: string};
  rules?: {heading: string; intro: string; items: readonly string[]; note: string; sources: readonly {label: string; href: string}[]};
  request?: {heading: string; text: string; action: string; question: string; example: string};
  questions: {heading: string; whatsapp: string; items: readonly Pair[]};
};

const shareImage = '/brand/ravyt-sites-profissionais.webp';
const extraPage = 'Cada página adicional custa R$ ' + rates.page + ', nas opções de até cinco páginas.';
const deadline = 'O prazo depende das páginas, dos recursos e de quando recebemos os textos e as imagens. Confirmamos a data na proposta, antes da contratação.';

export const landingDetails = {
  teresina: {
    metaTitle: 'Criação de Sites em Teresina: Preços e Etapas',
    shareImage,
    areas: {
      heading: 'Como mostrar no site onde você atende em Teresina?',
      items: [
        ['Quem recebe clientes',
          'Mostre o endereço completo, um ponto de referência, os horários e como chegar. Quem pesquisa pelo celular decide ali se vale a pena ir.'],
        ['Quem vai até o cliente',
          'Diga quais zonas e bairros você atende: Centro, Norte, Sul, Leste ou Sudeste. Se também atende em Timon, do outro lado do rio, deixe isso claro.'],
        ['Quem atende a distância',
          'Separe o que exige visita do que pode ser resolvido online. Assim, quem mora no interior do Piauí ou em outro estado sabe se pode contratar você.'],
      ],
      note: 'Você não precisa de uma página quase igual para cada bairro. Uma página completa por serviço, com a região atendida, costuma informar melhor o cliente.',
    },
    prices: {
      heading: 'Quanto custa criar um site em Teresina?',
      intro: 'Na Ravyt, a estrutura do site custa de R$ ' + rates.base + ' a R$ ' + (rates.base + 4 * rates.page).toLocaleString('pt-BR') +
        ', de uma a cinco páginas. Os valores consideram textos e imagens enviados por você.',
    },
    questions: {
      heading: 'Dúvidas sobre criação de sites em Teresina',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para minha empresa em Teresina.',
      items: [
        ['O que está incluído no site de R$ ' + rates.base + '?',
          'Uma página com até cinco seções, botão de WhatsApp, versão para celular e computador, Política de Privacidade e aviso de cookies. Você envia os textos e as imagens. Se quiser que a Ravyt produza o material dessa página, a criação fica em R$ ' + (rates.base + rates.content) + '.'],
        ['Em quanto tempo o site fica pronto?', deadline],
        ['Meu site vai aparecer quando pesquisarem em Teresina?',
          'Preparamos as páginas para o Google encontrar seus serviços e a região atendida. A posição depende da pesquisa, da concorrência e do trabalho contínuo, por isso não garantimos um lugar específico. Para aparecer no mapa, você também precisa de um Perfil da Empresa no Google.'],
        ['Já uso o Instagram. Preciso de um site?',
          'O Instagram ajuda quem já segue você. No site, quem ainda não conhece a empresa encontra serviços, região atendida e contato no mesmo lugar. Você pode usar os dois e colocar o link do site na bio.'],
        ['Posso usar meu próprio domínio?',
          'Sim. Você registra e renova o domínio no seu nome, e o custo é pago ao fornecedor. Para sites estáticos, a Ravyt também oferece hospedagem na Cloudflare com um endereço em rvt.bio.'],
        ['Vocês atendem empresas de fora de Teresina?',
          'Sim. A Ravyt tem sede em Teresina e atende online empresas de Timon, do interior do Piauí e de todo o Brasil.'],
      ],
    },
  },
  advogados: {
    shareImage,
    plan: {
      address: 'seuescritorio.adv.br',
      heading: 'Seu escritório, explicado com clareza',
      rows: ['Áreas de atuação', 'Equipe e inscrição na OAB', 'Artigos e dúvidas frequentes', 'Endereço e contato'],
      label: 'Exemplo de organização de um site para advogado: áreas de atuação, equipe e inscrição na OAB, artigos e dúvidas frequentes, endereço e contato',
    },
    rules: {
      heading: 'O que as regras da OAB mudam no site?',
      intro: 'O Provimento 205/2021 permite que advogados tenham site e publiquem conteúdo jurídico, com comunicação informativa e sóbria. Por isso, planejamos as páginas com estes cuidados:',
      items: [
        'Nada de honorários, descontos ou formas de pagamento para atrair clientes',
        'Nenhuma promessa de resultado nem casos de clientes usados para oferecer serviços',
        'Especialidade apenas com título certificado ou notória especialização',
        'Áreas de atuação explicadas sem comparação com outros escritórios',
      ],
      note: 'O responsável pelo escritório revisa e aprova os textos antes da publicação. Este resumo foi conferido em dezembro de 2026 e não substitui a consulta à norma.',
      sources: [{label: 'Ler o Provimento 205/2021', href: 'https://www.oabes.org.br/arquivos/sociedade-dos-advogados/Provimento-N-205-2021.pdf'}],
    },
    request: {
      heading: 'O que perguntar antes da primeira conversa?',
      text: 'O formulário pode pedir a área do assunto, a cidade e o melhor horário. Evitamos perguntar detalhes do caso: documentos e informações sensíveis ficam para o canal que o escritório definir.',
      action: 'Quero um site para meu escritório',
      question: 'Vocês atendem na área trabalhista?',
      example: 'Moro em Teresina e preciso de orientação sobre a rescisão do meu contrato de trabalho. Prefiro atendimento online, à tarde. Quando podemos conversar?',
    },
    questions: {
      heading: 'Dúvidas sobre site para advogado',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para meu escritório de advocacia.',
      items: [
        ['Advogado pode ter site?',
          'Sim. O Provimento 205/2021 da OAB permite a presença digital com caráter informativo, discrição e sobriedade. Não pode haver captação de clientela nem mercantilização da profissão.'],
        ['Posso colocar um botão de WhatsApp?',
          'Sim. O provimento admite aplicativos de mensagens como dado de contato. Usamos um texto neutro no botão, sem oferta de serviço nem chamada promocional.'],
        ['Preciso de uma página para cada área de atuação?',
          'Vale a pena quando as áreas atendem públicos diferentes, como família e tributário. Se o escritório atua em uma área principal, uma página bem organizada pode bastar. ' + extraPage],
        ['Quem escreve os textos jurídicos?',
          'Você pode enviar os textos ou pedir que a Ravyt organize o conteúdo. Em qualquer caso, a revisão técnica e a aprovação são do advogado responsável.'],
        ['Posso publicar artigos no site?',
          'Sim. Para publicar com frequência, escolha a opção com blog em WordPress, a partir de R$ ' + rates.blog.toLocaleString('pt-BR') + '. A produção dos artigos é orçada à parte.'],
      ],
    },
  },
  dentistas: {
    shareImage,
    plan: {
      address: 'suaclinica.com.br',
      heading: 'O paciente entende antes de marcar',
      rows: ['Tratamentos', 'Equipe e inscrição no CRO', 'Como é a primeira consulta', 'Endereço, horários e contato'],
      label: 'Exemplo de organização de um site para dentista: tratamentos, equipe e inscrição no CRO, primeira consulta, endereço, horários e contato',
    },
    rules: {
      heading: 'O que as regras do CFO mudam no site?',
      intro: 'O Conselho Federal de Odontologia define o que precisa aparecer e o que não pode ser anunciado. Por isso, planejamos as páginas com estes cuidados:',
      items: [
        'Nome, profissão e número do CRO; em clínicas, também o nome e o CRO do responsável técnico',
        'Nada de preços, serviços gratuitos ou formas de pagamento',
        'Antes e depois só do dentista que fez o tratamento, com termo de consentimento assinado e sem promessa de resultado',
        'Nenhuma foto ou vídeo do procedimento em andamento',
      ],
      note: 'O dentista ou responsável técnico revisa e aprova o conteúdo antes da publicação. Este resumo foi conferido em dezembro de 2026 e não substitui a consulta às normas.',
      sources: [
        {label: 'Ler a Resolução CFO 196/2019', href: 'https://website.cfo.org.br/wp-content/uploads/2019/01/Resolu%c3%a7%c3%a3o-CFO-196-2019.pdf'},
        {label: 'Ler o Código de Ética Odontológica', href: 'https://site.crosp.org.br/uploads/etica/d7298aa38d661434f465bd376ec1470d.pdf'},
      ],
    },
    request: {
      heading: 'O que perguntar antes de marcar a consulta?',
      text: 'O formulário pode pedir o tratamento de interesse, se é a primeira consulta e o melhor horário. Informações sobre a saúde do paciente ficam para o atendimento, não para o formulário do site.',
      action: 'Quero um site para meu consultório',
      question: 'Vocês fazem implante?',
      example: 'Quero marcar uma avaliação para implante. Moro em Teresina, seria minha primeira consulta e tenho as manhãs livres. Quais horários vocês têm?',
    },
    questions: {
      heading: 'Dúvidas sobre site para dentista',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para meu consultório odontológico.',
      items: [
        ['Dentista pode mostrar antes e depois no site?',
          'O cirurgião-dentista pode mostrar imagens do diagnóstico e do resultado final dos tratamentos que ele mesmo fez, com termo de consentimento do paciente. A autorização é do profissional, não da clínica. O texto não pode prometer resultado.'],
        ['Posso informar o preço dos tratamentos?',
          'Não. O Código de Ética Odontológica trata como infração anunciar preços, serviços gratuitos e formas de pagamento. O site pode explicar o tratamento e convidar o paciente para uma avaliação.'],
        ['Preciso de uma página para cada tratamento?',
          'Vale a pena para os tratamentos que geram mais dúvidas, como implante e ortodontia. Os demais podem ficar reunidos em uma página. ' + extraPage],
        ['O site pode ter agendamento online?',
          'Pode. Se você já usa uma agenda ou um CRM, avaliamos a integração. Uma integração padrão com outra plataforma custa R$ ' + rates.other + ', e a assinatura da ferramenta é paga ao fornecedor.'],
        ['Tenho mais de um dentista na clínica. Como fica?',
          'Cada profissional pode aparecer com nome, foto, formação e CRO. Informamos também o responsável técnico da clínica.'],
      ],
    },
  },
} satisfies Record<string, LandingDetails>;

export function detailsFor(kind: string): LandingDetails | undefined {
  return Object.hasOwn(landingDetails, kind) ? landingDetails[kind as keyof typeof landingDetails] : undefined;
}
