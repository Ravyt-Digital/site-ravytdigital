export const websitePath = '/site-profissional';
export const quotePath = '/proposta';
export const homePath = '/';
export const projectsHref = websitePath + '#projetos';
export const contactHref = '/#contato';
export const estimateId = 'simular-site';
export const estimateHref = '/#' + estimateId;

export const agencyTitle = 'Criação de Sites Profissionais | Ravyt Digital';
export const agencyDescription = 'Agência de criação de sites em Teresina com atendimento online em todo o Brasil. Sites profissionais a partir de R$ 700. Calcule seu orçamento em quatro etapas.';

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
