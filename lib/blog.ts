export const blogPath = '/blog';
// Avoid browsers reusing the old permanent /blog redirect during migration.
// Keep metadata and the sitemap on the clean path. 'ref' is reserved for partners.
export const blogLink = blogPath + '?via=site';
export const checklist = {
  path: blogPath + '/checklist-site-arquitetos-engenheiros',
  title: 'Checklist do site para arquitetos e engenheiros',
  description: 'Veja quais textos, imagens e dados reunir para criar o site do seu escritório. Organize os materiais em seis etapas e calcule o valor do projeto.',
};
export const notOnGoogle = {
  path: blogPath + '/meu-site-nao-aparece-no-google',
  title: 'Meu site não aparece no Google: o que fazer?',
  description: 'Descubra se o Google ainda não encontrou seu site, se algo bloqueia as páginas ou se ele só está longe do topo. Veja o que fazer em cada caso.',
};
export const upkeepCost = {
  path: blogPath + '/quanto-custa-manter-um-site',
  title: 'Quanto custa manter um site no ar?',
  description: 'Veja quanto reservar por ano para domínio, hospedagem, e-mail e manutenção, com quatro contas prontas e o preço que muda na renovação.',
};
export const receipt = {
  path: blogPath + '/como-preencher-um-recibo',
  title: 'Como preencher um recibo: modelo e exemplo',
  description: 'Veja o que escrever em cada campo do recibo, como colocar o valor por extenso e um exemplo pronto. Inclui recibo de serviço, de aluguel e de venda.',
};
export const serviceQuote = {
  path: blogPath + '/como-fazer-um-orcamento-de-servico',
  title: 'Como fazer um orçamento de serviço',
  description: 'Aprenda a calcular o preço, o que a lei manda escrever e como apresentar o valor ao cliente. Com exemplo de conta, modelo de texto e lista para conferir.',
};
export const promoteWork = {
  path: blogPath + '/como-divulgar-meu-trabalho',
  title: 'Como divulgar meu trabalho e conseguir clientes',
  description: 'Um plano simples para o autônomo ser encontrado: Google, WhatsApp, grupos, indicação e site. Veja o que fazer primeiro e o que ainda não vale pagar.',
};
export const institutionalSite = {
  path: blogPath + '/site-institucional',
  title: 'Site institucional: o que é, exemplos e o que colocar',
  description: 'Entenda para que serve um site institucional, veja três exemplos reais com 1, 3 e 8 páginas e saiba o que colocar em cada parte do seu.',
  image: '/artigos/site-institucional-capa.webp',
};
export const lawyerLandingPage = {
  path: blogPath + '/landing-page-para-advogado',
  title: 'Landing page para advogado: exemplo e regras da OAB',
  description: 'Veja a ordem das partes, um exemplo de texto e o que o Provimento 205/2021 da OAB permite e proíbe em uma landing page de advocacia.',
  image: '/artigos/landing-page-advogado-capa.webp',
};
// Guides about running a small service business, shown after the website guides.
export const smallBusinessArticles = [receipt, serviceQuote, promoteWork];
// Free tools made by the same team. The source tag shows which visits come from the blog.
export const tools = {
  receipt: 'https://recibo.rvt.bio/?utm_source=blog-ravyt',
  serviceReceipt: 'https://recibo.rvt.bio/servico?utm_source=blog-ravyt',
  rentReceipt: 'https://recibo.rvt.bio/aluguel?utm_source=blog-ravyt',
  saleReceipt: 'https://recibo.rvt.bio/compra-e-venda?utm_source=blog-ravyt',
  amountInWords: 'https://recibo.rvt.bio/valor-por-extenso?utm_source=blog-ravyt',
  paintQuote: 'https://demao.rvt.bio/?utm_source=blog-ravyt',
  paintPrice: 'https://demao.rvt.bio/preco-pintura-m2?utm_source=blog-ravyt',
};
// The worker, the sitemap and the blog page read this list.
export const articles = [institutionalSite, lawyerLandingPage, checklist, notOnGoogle, upkeepCost, ...smallBusinessArticles];
