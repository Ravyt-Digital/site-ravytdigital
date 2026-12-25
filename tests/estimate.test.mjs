import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

const source = readFileSync(new URL('../lib/site-estimate.ts', import.meta.url), 'utf8');
const { initialEstimate, calculateEstimate, estimateSummary, estimateWhatsApp } =
  await import('data:text/javascript;base64,'+Buffer.from(stripTypeScriptTypes(source)).toString('base64'));
const site = { ...initialEstimate, structure:'3', contact:'whatsapp', materials:'ready', hosting:'ravyt' };

test('calculated prices and WhatsApp message reflect the selected project and referral', () => {
  for (let n=1;n<=5;n++) {
    const result = calculateEstimate({...site,structure:String(n)});
    assert.equal(result.total,700+350*(n-1));
    assert.deepEqual(result.pending,[]);
  }
  const quote = estimateSummary({...site,business:'Pão & Cia',currentUrl:'https://example.org/',notes:'SEO e GEO',timing:'Em 1 a 3 meses'});
  const url = new URL(estimateWhatsApp(quote,'parceiro-1'));
  assert.equal(url.origin+url.pathname,'https://wa.me/5586995502940');
  const message=url.searchParams.get('text');
  for (const term of ['Pão & Cia','https://example.org/','SEO e GEO','Em 1 a 3 meses','3 páginas','WhatsApp','1.400,00','rvt.bio','parceiro-1']) assert.ok(message.includes(term),term);
  assert.equal(calculateEstimate({...site,structure:'1',materials:'ravyt'}).total,950);
});

test('partial and custom projects never promise an unverified total', () => {
  const crm={...site,contact:'crm',contactDetail:'HubSpot'};
  assert.equal(calculateEstimate(crm).total,1650);
  assert.match(estimateSummary(crm),/Subtotal/);
  assert.match(estimateSummary(crm),/HubSpot/);
  for (const item of [{structure:'custom'},{structure:'wordpress'},{structure:'blog-site'},{contact:'undecided'},{materials:'ravyt',contentPages:2}]) {
    const quote = estimateSummary({...site,...item});
    assert.ok(quote.includes('Itens a orçar'));
    assert.ok(!quote.includes('valor final do serviço'));
  }
  assert.equal(calculateEstimate({...site,structure:'blog',hosting:'external'}).total,1800);
});
