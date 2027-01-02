import {rates} from './site-estimate';

type Pair = readonly [title: string, text: string];
export type LandingDetails = {
  /** Browser title, when it should say more than the H1. */
  metaTitle?: string;
  shareImage: string;
  plan?: {address: string; heading: string; rows: readonly string[]; label: string};
  areas?: {heading: string; items: readonly Pair[]; note: string};
  prices?: {heading: string; intro: string};
  /** Published client sites: the first id is shown in full, the others as links. */
  work?: {heading: string; intro: string; ids: readonly string[]};
  choose?: {heading: string; intro: string; items: readonly Pair[]};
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
    work: {
      heading: 'Um site que criamos para uma empresa de Teresina',
      intro: 'Está publicado. Abra no celular e veja como o visitante chega até o contato.',
      ids: ['ananda-oliveira', 'capoeira-haute-savoie', 'cerest-tiangua'],
    },
    choose: {
      heading: 'Como escolher uma empresa de criação de sites em Teresina?',
      intro: 'Faça estas quatro perguntas antes de fechar, com a Ravyt ou com qualquer outra empresa.',
      items: [
        ['Quanto custa e o que está incluído?',
          'Peça o valor por escrito, com o que fica de fora. Na Ravyt, você vê o preço na calculadora antes de conversar, e os custos de fornecedores aparecem separados.'],
        ['O domínio fica no nome de quem?',
          'O endereço do site deve ser registrado no seu nome ou no da sua empresa. Assim, você pode trocar de fornecedor sem perder o endereço.'],
        ['Posso abrir sites que vocês já fizeram?',
          'Uma imagem bonita não mostra se o site funciona. Abra os projetos no celular, toque nos botões e veja se dá para entender o serviço.'],
        ['Vocês garantem o primeiro lugar no Google?',
          'Desconfie de quem garante. Ninguém controla a posição. O que dá para fazer é preparar bem as páginas e acompanhar as buscas.'],
      ],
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
      sources: [{label: 'Ler o Provimento 205/2021', href: 'https://www.oabes.org.br/arquivos/sociedade-dos-advogados/Provimento-N-205-2021.pdf'}, {label: 'Ver exemplo de landing page para advogado', href: '/blog/landing-page-para-advogado'}],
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
  medicos: {
    shareImage,
    plan: {
      address: 'seuconsultorio.com.br',
      heading: 'O paciente encontra você e entende como marcar',
      rows: ['O que você atende', 'Formação, CRM e RQE', 'Convênios e particular', 'Endereço, horários e agendamento'],
      label: 'Exemplo de organização de um site para médico: o que atende, formação, CRM e RQE, convênios e particular, endereço, horários e agendamento',
    },
    rules: {
      heading: 'O que as regras do CFM mudam no site?',
      intro: 'A Resolução CFM 2.336/2023 permite divulgar mais do que antes, inclusive o valor da consulta, mas exige identificação e cuidado com imagens. Por isso, planejamos as páginas com estes cuidados:',
      items: [
        'Nome, CRM e a palavra MÉDICO na página principal; para especialistas, também o RQE',
        'Em clínicas, registro no CRM e nome do diretor técnico médico',
        'Nenhuma promessa de resultado, sensacionalismo ou técnica apresentada como exclusiva',
        'Imagens de pacientes só com autorização, sem identificação, sem edição e com texto educativo',
      ],
      note: 'O médico ou diretor técnico revisa e aprova o conteúdo antes da publicação. Este resumo foi conferido em dezembro de 2026 e não substitui a consulta à norma.',
      sources: [{label: 'Ler a Resolução CFM 2.336/2023', href: 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2336_2023.pdf'}],
    },
    request: {
      heading: 'O que perguntar antes de marcar a consulta?',
      text: 'O formulário pode pedir a especialidade, se o atendimento é particular ou por convênio e o melhor horário. Sintomas e exames ficam para a consulta, não para o formulário do site.',
      action: 'Quero um site para meu consultório',
      question: 'O doutor atende convênio?',
      example: 'Quero marcar uma primeira consulta com ortopedista em Teresina. Tenho convênio e prefiro o período da tarde. Quais dias estão disponíveis?',
    },
    questions: {
      heading: 'Dúvidas sobre site para médico',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para meu consultório médico.',
      items: [
        ['Posso informar o valor da consulta no site?',
          'Sim. A Resolução CFM 2.336/2023 permite informar o valor da consulta e as formas de pagamento. Descontos em campanhas também são permitidos, desde que não estejam ligados a venda casada ou premiação.'],
        ['Posso mostrar fotos de antes e depois?',
          'Pode, com regras. As imagens precisam ter finalidade educativa e mostrar indicações, resultados satisfatórios e insatisfatórios e possíveis complicações. O paciente autoriza o uso e não pode ser identificado, e a foto não pode ser editada.'],
        ['Fiz pós-graduação, mas não tenho RQE. Como apresento isso?',
          'A resolução permite divulgar a pós-graduação cadastrada no CRM, acompanhada da expressão NÃO ESPECIALISTA em letras maiúsculas. Sem o RQE, o site não pode apresentar você como especialista.'],
        ['O site pode ter agendamento online?',
          'Pode. Se você já usa uma agenda ou um prontuário com agendamento, avaliamos a integração. Uma integração padrão com outra plataforma custa R$ ' + rates.other + ', e a assinatura da ferramenta é paga ao fornecedor.'],
        ['Já estou em um portal de médicos. Preciso de um site?',
          'O portal mostra você ao lado de outros profissionais. No seu site, o paciente encontra só o seu trabalho, com o espaço que você quiser para explicar o que atende. Você pode usar os dois.'],
      ],
    },
  },
  contabilidade: {
    shareImage,
    plan: {
      address: 'seuescritoriocontabil.com.br',
      heading: 'O empresário entende o que vai contratar',
      rows: ['Tipos de empresa atendidos', 'Serviços e o que está incluído', 'Como trocar de contador', 'Equipe, CRC e contato'],
      label: 'Exemplo de organização de um site para contabilidade: tipos de empresa atendidos, serviços incluídos, como trocar de contador, equipe, CRC e contato',
    },
    rules: {
      heading: 'O que o Código de Ética muda no site?',
      intro: 'A NBC PG 01, Código de Ética Profissional do Contador, permite divulgar serviços, especializações e trabalhos, com publicidade informativa, moderada e discreta. Por isso, planejamos as páginas com estes cuidados:',
      items: [
        'Nome, categoria profissional e número de registro no CRC à vista',
        'Lista ou logotipo de clientes somente com autorização deles',
        'Nenhuma comparação que diminua o trabalho de outro escritório',
        'Só afirmações que você consegue comprovar, sem exagerar experiência ou resultado',
      ],
      note: 'O contador responsável revisa e aprova os textos antes da publicação. Este resumo foi conferido em dezembro de 2026 e não substitui a consulta à norma.',
      sources: [{label: 'Ler a NBC PG 01', href: 'https://www.sindcontsp.org.br/wp-content/uploads/2021/04/NBCPG01.pdf'}],
    },
    request: {
      heading: 'O que perguntar antes de passar uma proposta?',
      text: 'O formulário pode pedir a atividade, o regime tributário, o número de funcionários e a cidade. Você já responde sabendo o tamanho do trabalho. Documentos e senhas ficam para um canal seguro, depois da contratação.',
      action: 'Quero um site para meu escritório',
      question: 'Quanto vocês cobram por mês?',
      example: 'Tenho uma loja de roupas em Teresina, no Simples Nacional, com quatro funcionários. Quero trocar de contador em janeiro. Vocês cuidam da folha e da mudança?',
    },
    questions: {
      heading: 'Dúvidas sobre site para contabilidade',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para meu escritório de contabilidade.',
      items: [
        ['Contador pode fazer propaganda na internet?',
          'Pode. O Código de Ética permite divulgar títulos, especializações, serviços e trabalhos realizados. A comunicação deve ser informativa, moderada e discreta, sem mercantilização.'],
        ['Posso colocar meus preços no site?',
          'As regras de publicidade da NBC PG 01 não citam preços, mas proíbem a mercantilização dos serviços. Na dúvida, consulte o CRC do seu estado. Uma alternativa é explicar o que muda o valor da mensalidade e convidar para uma proposta.'],
        ['O site pode ter área do cliente?',
          'Se você já usa um sistema contábil com portal, colocamos o acesso no menu. Quando for preciso integrar, uma integração padrão com outra plataforma custa R$ ' + rates.other + '.'],
        ['Preciso de uma página para cada serviço?',
          'Vale a pena para os serviços que trazem mais clientes, como abertura de empresa ou contabilidade para médicos. Os demais podem ficar reunidos. ' + extraPage],
        ['Posso publicar artigos sobre impostos?',
          'Sim. Para publicar com frequência, escolha a opção com blog em WordPress, a partir de R$ ' + rates.blog.toLocaleString('pt-BR') + '. Coloque a data em cada artigo, porque prazos e alíquotas mudam. A produção dos textos é orçada à parte.'],
      ],
    },
  },
  industrias: {
    shareImage,
    plan: {
      address: 'suaindustria.com.br',
      heading: 'O comprador encontra o produto e pede cotação',
      rows: ['Linhas de produtos', 'Dados técnicos e aplicações', 'Qualidade e certificações', 'Cotação e representantes'],
      label: 'Exemplo de organização de um site para indústria: linhas de produtos, dados técnicos e aplicações, qualidade e certificações, cotação e representantes',
    },
    areas: {
      heading: 'O que reunir antes de criar o site da indústria?',
      items: [
        ['Uma lista de produtos',
          'Comece pelas linhas que mais vendem. Para cada uma, separe foto, aplicação, medidas, materiais e norma atendida. O resto do catálogo pode entrar depois.'],
        ['Provas de qualidade',
          'Reúna certificados dentro da validade, laudos que podem ser divulgados e fotos reais da fábrica. Para citar o nome de um cliente, peça autorização.'],
        ['O caminho da venda',
          'Defina quem recebe a cotação, em quanto tempo responde e quais regiões têm representante. Um pedido sem dono é uma venda perdida.'],
      ],
      note: 'Se o catálogo já existe em PDF, ele serve de ponto de partida. Só não deixe os produtos apenas no arquivo: em páginas, eles ficam mais fáceis de ler no celular e de encontrar no Google.',
    },
    request: {
      heading: 'O que perguntar para montar uma cotação?',
      text: 'O formulário pode pedir o produto, a quantidade, a cidade de entrega e o prazo. Seu comercial começa a conversa com o que precisa para calcular, em vez de um “me passa o preço”.',
      action: 'Quero um site para minha indústria',
      question: 'Quanto custa a caixa de papelão?',
      example: 'Preciso de 5 mil caixas de papelão de 30 x 20 x 15 cm, sem impressão, com entrega em Teresina até o dia 20. Vocês atendem esse volume e emitem nota para revenda?',
    },
    questions: {
      heading: 'Dúvidas sobre site para indústria',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para minha indústria.',
      items: [
        ['Tenho muitos produtos. Todos precisam estar no site?',
          'Não no começo. Apresente as linhas principais e um exemplo de cada aplicação. Se o catálogo precisa de busca, filtros ou centenas de itens, preparamos um orçamento específico.'],
        ['Preciso mostrar os preços?',
          'Não. Na venda para empresas, o valor costuma depender de quantidade, frete e impostos. O site pode explicar o que muda o preço e pedir esses dados na cotação.'],
        ['O pedido de cotação pode ir para o meu CRM?',
          'Pode. O formulário ligado ao CRM custa R$ ' + rates.crm + ' na criação, mais a assinatura da ferramenta, se houver.'],
        ['O site pode indicar o representante de cada região?',
          'Sim. Uma lista por estado resolve na maioria dos casos. Mapa interativo ou distribuição automática dos pedidos são orçados à parte.'],
        ['Já temos um site antigo. Dá para aproveitar?',
          'Aproveitamos textos, fotos e produtos que continuam corretos. Na proposta, combinamos também o redirecionamento dos endereços que mudarem, para não perder quem já chega pelo Google.'],
      ],
    },
  },
  seguros: {
    shareImage,
    plan: {
      address: 'suacorretora.com.br',
      heading: 'O cliente sabe com quem está falando',
      rows: ['Seguros que você oferece', 'Como funciona a cotação', 'Apoio em caso de sinistro', 'Registro na Susep e contato'],
      label: 'Exemplo de organização de um site para corretora de seguros: seguros oferecidos, como funciona a cotação, apoio em sinistro, registro na Susep e contato',
    },
    rules: {
      heading: 'Como mostrar que a corretora é confiável?',
      intro: 'Seguro é uma compra de confiança. Estas informações ajudam quem quer conferir a corretora antes de enviar os próprios dados:',
      items: [
        'Nome da corretora, CNPJ e registro na Susep, para o cliente consultar a situação',
        'Nome e foto de quem atende, com telefone que ele consiga confirmar',
        'Marca das seguradoras somente com autorização de uso',
        'Coberturas explicadas com os limites, sem prometer indenização garantida',
      ],
      note: 'Qualquer pessoa pode consultar no site do governo se o corretor está com o cadastro ativo. O responsável pela corretora revisa e aprova os textos antes da publicação.',
      sources: [{label: 'Consultar um corretor na Susep', href: 'https://www.gov.br/pt-br/servicos/consultar-corretores-susep'}],
    },
    request: {
      heading: 'O que perguntar para fazer uma cotação?',
      text: 'Peça primeiro o tipo de seguro, a cidade e o melhor horário para falar. CPF, placa e dados de saúde ficam para depois, em um canal seguro e só quando forem necessários.',
      action: 'Quero um site para minha corretora',
      question: 'Quanto fica o seguro do meu carro?',
      example: 'Quero cotar o seguro de um carro 2022 que uso para trabalhar em Teresina. Hoje tenho seguro, e ele vence em março. Quais dados vocês precisam para comparar?',
    },
    questions: {
      heading: 'Dúvidas sobre site para corretora de seguros',
      whatsapp: 'Olá, Ravyt! Quero conversar sobre um site para minha corretora de seguros.',
      items: [
        ['O site pode calcular o seguro na hora?',
          'Isso depende do seu sistema de cálculo. Se ele oferece integração, avaliamos o que é possível. Uma integração padrão com outra plataforma custa R$ ' + rates.other + ', e a assinatura da ferramenta é paga ao fornecedor.'],
        ['Posso usar o logotipo das seguradoras?',
          'Use somente com autorização de cada seguradora e siga o manual da marca. Sem isso, você pode citar os ramos em que trabalha, sem os logotipos.'],
        ['Preciso de uma página para cada tipo de seguro?',
          'Vale a pena para os ramos que você mais quer vender, porque quem busca seguro empresarial tem dúvidas diferentes de quem busca seguro de vida. ' + extraPage],
        ['Trabalho sozinho. Um site faz sentido?',
          'Sim. Uma página já mostra quem é você, com o que trabalha e como pedir uma cotação. Ela custa a partir de R$ ' + rates.base + ' e serve de endereço para o cartão, o Instagram e as indicações.'],
        ['Como competir com os grandes comparadores?',
          'É difícil disputar buscas como “seguro auto”. Comece pelo que eles não oferecem: atendimento na sua região, ramos específicos e ajuda de uma pessoa no sinistro. Não garantimos posição no Google.'],
      ],
    },
  },
} satisfies Record<string, LandingDetails>;

export function detailsFor(kind: string): LandingDetails | undefined {
  return Object.hasOwn(landingDetails, kind) ? landingDetails[kind as keyof typeof landingDetails] : undefined;
}
