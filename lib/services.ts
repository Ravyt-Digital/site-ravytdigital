export const websitePath = '/site-profissional';
export const quotePath = '/proposta';
export const homePath = '/';
export const projectsHref = websitePath + '#projetos';
export const contactHref = '/#contato';
export const estimateId = 'simular-site';
export const estimateHref = '/#' + estimateId;

export const agencyTitle = 'Criação de Sites Profissionais com Orçamento Online – Ravyt Digital';
export const agencyDescription = 'Calcule o valor do seu site em quatro etapas. Escolha páginas, contato, conteúdo e publicação. A Ravyt Digital fica em Teresina e atende todo o Brasil.';

export const projectTypes = [
  {id: 'site', label: 'Criação ou reformulação de site'},
  {id: 'aplicativo', label: 'Desenvolvimento de aplicativo'},
  {id: 'nao-sei', label: 'Preciso de orientação'},
] as const;

export type ProjectType = typeof projectTypes[number]['id'];
export const isProjectType = (value: unknown): value is ProjectType => projectTypes.some(item => item.id === value);

export function quoteHref(type?: ProjectType) {
  return type ? quotePath + '?projeto=' + type : quotePath;
}
