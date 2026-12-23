export const blogPath = '/blog';
// Avoid browsers reusing the old permanent /blog redirect during migration.
// Keep metadata and the sitemap on the clean path. 'ref' is reserved for partners.
export const blogLink = blogPath + '?via=site';
export const checklist = {
  path: blogPath + '/checklist-site-arquitetos-engenheiros',
  title: 'Checklist do site para arquitetos e engenheiros',
  description: 'Veja quais textos, imagens e dados reunir para criar o site do seu escritório. Organize os materiais em seis etapas e calcule o valor do projeto.',
};
