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
// The worker, the sitemap and the blog page read this list.
export const articles = [checklist, notOnGoogle, upkeepCost];
