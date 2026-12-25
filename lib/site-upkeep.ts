// Prices read on the suppliers' own pages on 25 December 2026. Review them every six months.
export const upkeep = {
  domainYear: 40,          // registro.br, .com.br
  domainTenYears: 364,     // registro.br, .com.br
  hostingFirst: 10.99,     // Hostinger Premium, 48 months paid up front
  hostingFirstTotal: 527.52,
  hostingRenewal: 38.99,   // Hostinger Premium, automatic renewal
  mailbox: 40.9,           // Google Workspace Business Starter, one-year contract, per user
  support: [100, 400],     // Wix guide, basic technical support per month
};

const hosted = upkeep.domainYear + upkeep.hostingRenewal * 12;
const withMail = hosted + upkeep.mailbox * 2 * 12;
export const upkeepExamples = [
  { name: 'Site estático em hospedagem gratuita', items: 'domínio .com.br', year: [upkeep.domainYear] },
  { name: 'Site em WordPress', items: 'domínio e hospedagem no preço de renovação', year: [hosted] },
  { name: 'Site em WordPress com e-mail', items: 'os itens acima e duas caixas de e-mail pagas', year: [withMail] },
  { name: 'Site em WordPress com e-mail e manutenção', items: 'os itens acima e suporte técnico contratado', year: upkeep.support.map((month) => withMail + month * 12) },
];
