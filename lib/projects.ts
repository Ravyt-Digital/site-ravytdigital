export const projectsPath = '/projetos';
export const projectsTitle = 'Sites criados pela Ravyt';
export const projectsDescription = 'Conheça sites reais criados pela Ravyt Digital para uma consultora de imagem, uma associação de capoeira na França e um centro público de saúde.';

// Only published client sites. Concept studies stay in lib/home-content.ts.
// `card` is the short label on the home page, which does not name the city of a client.
// Describe what a visitor can check on the site; never results that were not measured.
export const projects = [
  {
    id: 'ananda-oliveira',
    name: 'Ananda Oliveira',
    area: 'Consultoria de imagem · Teresina, PI',
    card: { name: 'Ananda Oliveira', area: 'Consultoria de imagem' },
    url: 'https://anandaoliveira.rvt.bio',
    summary: 'Consultoria de imagem é um serviço que muita gente ainda não conhece. O site explica cada etapa antes de convidar para agendar.',
    features: [
      'Cinco serviços, cada um com explicação e botão de agendamento',
      'Demonstração das quatro estações da coloração pessoal',
      'Método em quatro passos e respostas às dúvidas mais comuns',
    ],
    alt: 'Página inicial do site de Ananda Oliveira, com o título “Descubra sua verdadeira identidade” e o retrato da consultora',
  },
  {
    id: 'capoeira-haute-savoie',
    name: 'Capoeira Haute-Savoie',
    area: 'Associação esportiva e cultural · França',
    card: { name: 'Capoeira Haute-Savoie', area: 'Associação na França' },
    url: 'https://capoeirahautesavoie.rvt.bio',
    summary: 'A associação dá aulas em três cidades francesas. O site, todo em francês, ajuda o aluno a achar a turma mais próxima e pedir uma aula experimental.',
    features: [
      'Dia, horário e endereço das aulas em cada cidade',
      'Formulário que prepara a mensagem e abre o WhatsApp',
      'Páginas sobre o mestre e a associação, com fotos do grupo',
    ],
    alt: 'Página inicial do site Capoeira Haute-Savoie, em francês, com dois capoeiristas em frente aos Alpes',
  },
  {
    id: 'cerest-tiangua',
    name: 'CEREST Tianguá',
    area: 'Saúde pública · Tianguá, CE',
    card: { name: 'CEREST', area: 'Centro público de saúde' },
    url: 'https://site-cerest-tiangua.tianguacerest.workers.dev/',
    summary: 'O centro público atende trabalhadores com doenças e acidentes ligados ao trabalho. O site mostra o que ele faz e como procurar orientação.',
    features: [
      'Acesso rápido ao WhatsApp, ao material educativo e à orientação sobre acidentes',
      'Seis áreas de atuação resumidas já na página inicial',
      'Agenda, downloads e blog sobre saúde do trabalhador',
    ],
    alt: 'Página inicial do site do CEREST Tianguá, com o título “Proteção, cuidado e vigilância para quem trabalha” e a fachada do centro',
  },
];
