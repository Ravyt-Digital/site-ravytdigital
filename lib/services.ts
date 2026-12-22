export const websitePath = '/site-profissional';
export const quotePath = '/proposta';
export const homePath = '/';
export const projectsHref = websitePath + '#projetos';
export const contactHref = '/#contato';
export const estimateId = 'simular-site';
export const estimateHref = '/#' + estimateId;

export const agencyTitle = 'Criação de Sites Profissionais | Ravyt Digital';
export const agencyDescription = 'Criação e reformulação de sites para empresas e profissionais de todo o Brasil. Veja exemplos e simule seu orçamento com a Ravyt Digital, de Teresina (PI).';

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
