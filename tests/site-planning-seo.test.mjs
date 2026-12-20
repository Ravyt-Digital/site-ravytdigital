import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';

const origin = 'https://www.ravyt.digital';
const env = {ASSETS:{fetch:async () => new Response('', {status:404})}};
const ctx = {waitUntil(){}, passThroughOnException(){}};
const render = async path => (await worker.fetch(new Request(origin+path), env, ctx)).text();
const visible = html => html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<style\b[\s\S]*?<\/style>/g, '');
const graph = html => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .flatMap(([,json]) => { const data = JSON.parse(json); return data['@graph'] || [data]; });

test('service planning answers and prices are present in initial HTML without completing the calculator', async () => {
  const html = visible(await render('/site-profissional'));
  const table = html.match(/<table\b[\s\S]*?<\/table>/)?.[0];
  assert.ok(table, 'reference prices must be readable before JavaScript interactions');
  for (const price of ['700,00','1.050,00','1.400,00','1.750,00','2.100,00']) assert.ok(table.includes(price), price);
  assert.match(html, /Não representam um pacote com todos os recursos/);
  assert.match(html, /nenhuma posição é garantida/);
  assert.equal((html.match(/<details\b/g) || []).length, 6);
  for (const anchor of ['investimento','materiais','publicacao']) assert.ok(html.includes('id="'+anchor+'"'));
  assert.ok(visible(await render('/')).includes('href="/site-profissional#investimento"'));
});

test('home and service resolve to one consistent service identity without unsupported rating or price claims', async () => {
  const home = graph(await render('/'));
  const detail = graph(await render('/site-profissional'));
  const serviceId = origin+'/site-profissional#service';
  const homeService = home.find(node => node['@type'] === 'Service');
  const detailService = detail.find(node => node['@type'] === 'Service');
  assert.deepEqual(homeService, detailService);
  assert.equal(detailService['@id'], serviceId);
  assert.equal(detailService.provider['@id'], origin+'/#organization');
  for (const nodes of [home, detail]) {
    assert.equal(nodes.find(node => node['@type'] === 'WebPage').mainEntity['@id'], serviceId);
    assert.ok(!nodes.some(node => node.aggregateRating || node.offers || node['@type'] === 'FAQPage'));
  }
  const page = detail.find(node => node['@type'] === 'WebPage');
  const breadcrumbs = detail.find(node => node['@type'] === 'BreadcrumbList');
  assert.equal(page.breadcrumb['@id'], breadcrumbs['@id']);
  assert.equal(breadcrumbs.itemListElement.at(-1).item, origin+'/site-profissional');
});
