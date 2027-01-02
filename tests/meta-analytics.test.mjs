import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function harness({accepted=true,ads=false,path='/'}={}) {
 const effects=[],listeners=new Map(),clicks=new Map(),calls=[],beacons=[];
 let choice=accepted;
 const window={dataLayer:[],addEventListener:(n,f)=>listeners.set(n,[...(listeners.get(n)??[]),f]),removeEventListener:(n,f)=>listeners.set(n,(listeners.get(n)??[]).filter(cb=>cb!==f))};
 class Element {
  constructor(selectors={},href=''){this.selectors=selectors;this.href=href;}
  closest(selector){return this.selectors[selector]??null;}
  getAttribute(){return this.href;}
  hasAttribute(name){return name==="data-contact-cta" || name==="data-quote-cta" || Boolean(this.selectors[name]);}
 }
 const document={head:{appendChild(){}},createElement:()=>({}),addEventListener:(n,f)=>clicks.set(n,f),removeEventListener:n=>clicks.delete(n)};
 const execute=(file,deps)=>{
  const exports={};vm.runInNewContext(ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText,
   {exports,require:n=>deps[n],window,document,Element,navigator:{sendBeacon:(_u,b)=>{beacons.push(b);return true;}},Blob,URL,crypto:{randomUUID:()=>`test-event-${calls.length}-${beacons.length}`},fetch:()=>{throw Error('Unexpected fetch');}});return exports;
 };
 const definitions=execute('lib/analytics.ts',{});
 const analytics=execute('components/Analytics.tsx',{'react':{useEffect:f=>effects.push(f),useRef:v=>({current:v})},'next/navigation':{usePathname:()=>path},'@/lib/analytics':definitions,'@/lib/privacy-consent':{savedConsent:()=>choice?'accepted':'rejected',hasAttributionConsent:()=>choice&&ads}});
 analytics.default();effects.forEach(f=>f());
 // Retain init/PageView calls queued before the external Pixel script loads.
 calls.push(...(window.fbq?.queue??[]));window.fbq=(...args)=>calls.push(args);
 return {calls,window,beacons,choice:v=>{choice=v;listeners.get('ravyt:consent')?.forEach(cb=>cb({detail:v?'accepted':'rejected'}));},
  event:(n,detail)=>listeners.get(n)?.forEach(cb=>cb({detail})),click:(selector,href='',section='inicio',estimate=false,defaultPrevented=false)=>{
   const target=new Element({[selector]:selector==='a'?new Element({"data-estimate-whatsapp":estimate},href):{},section:{id:section}});
   clicks.get('click')({target,defaultPrevented});
  },meta:()=>[...calls,...(window.fbq?.queue??[])].filter(c=>c[0]==='trackSingle'||c[0]==='trackSingleCustom')};
}

test('direct WhatsApp CTA measures intent and contact without sending message content',()=>{
 const h=harness();h.click('a','https://wa.me/5586995502940?text=private-message');
 assert.deepEqual(h.meta().map(c=>c[2]),['PageView','Falar com Especialistas','Contact']);
 assert.ok(h.meta().every(c=>c[1]==='2030474547612558'&&c[4].eventID));assert.equal(new Set(h.meta().map(c=>c[4].eventID)).size,h.meta().length);
 assert.doesNotMatch(JSON.stringify(h.meta()),/558699|private-message/);assert.equal(h.meta().filter(c=>c[2]==='Lead').length,0);
});
test('rejected consent prevents all transmissions; granting does not replay past clicks',()=>{
 const h=harness({accepted:false});h.click('a','https://wa.me/5586995502940');assert.equal(h.meta().length,0);assert.equal(h.beacons.length,0);
 h.choice(true);assert.deepEqual(h.meta().map(c=>c[2]),['PageView']);h.choice(false);const count=h.beacons.length;h.click('a','https://wa.me/5586995502940');assert.equal(h.beacons.length,count);
});

test('quote CTA measures intent without passing the destination or firing Lead',()=>{
 const h=harness();h.click('a','/proposta?projeto=aplicativo');
 assert.deepEqual(h.meta().map(c=>c[2]),['PageView','QuoteClick']);
 assert.doesNotMatch(JSON.stringify(h.meta()),/projeto=aplicativo/);
});

const allGaEvents=h=>h.window.dataLayer.filter(c=>c[0]==='event' && c[2]?.send_to==='G-ZVNJCHW09P');
const gaEvents=h=>allGaEvents(h).filter(c=>c[1]!=='contato_site');
const contacts=h=>allGaEvents(h).filter(c=>c[1]==='contato_site').map(c=>c[2].contact_channel);
test('every WhatsApp button and sent form counts as one contact, only with consent and without the message',()=>{
 const h=harness(), href='https://wa.me/5500000000000?text=private-message';
 h.click('a',href);h.click('a',href,'simular-site',true);h.event('ravyt:sales-event','form_submit');
 assert.deepEqual(contacts(h),['whatsapp','whatsapp','form']);
 h.click('a',href,'simular-site',true,true);h.click('a','https://example.com/');h.event('ravyt:sales-event','estimate_complete');
 assert.equal(contacts(h).length,3);
 assert.doesNotMatch(JSON.stringify(allGaEvents(h)),/550000|private-message|wa[.]me/);
 h.choice(false);h.click('a',href);h.event('ravyt:sales-event','form_submit');assert.equal(contacts(h).length,3);
 const r=harness({accepted:false});r.click('a',href);r.choice(true);assert.equal(contacts(r).length,0);
});
test('Only the final calculator CTA registers WhatsApp intent, never the estimate or a sale',()=>{
 const h=harness(), href='https://wa.me/5500000000000?text=private-estimate';
 h.click('a',href);
 h.click('a',href,'simular-site',true,true);
 h.click('a','https://example.com/','simular-site',true);
 assert.equal(gaEvents(h).length,0);
 for(const event of ['estimate_start','estimate_complete','estimate_copy','whatsapp_orcamento']){
   h.event('ravyt:sales-event',event);
 }
 assert.deepEqual(gaEvents(h).map(c=>c[1]),['estimate_start','estimate_complete','estimate_copy']);
 h.click('a',href,'simular-site',true);
 assert.deepEqual(gaEvents(h).map(c=>c[1]),['estimate_start','estimate_complete','estimate_copy','whatsapp_orcamento']);
 assert.doesNotMatch(JSON.stringify(h.window.dataLayer),/550000|private-estimate|wa[.]me|purchase|generate_lead/);
 const widget=readFileSync('components/SiteEstimate.tsx','utf8');
 assert.equal(widget.match(/data-estimate-whatsapp/g)?.length,1);
 assert.match(widget,/href=\{estimateWhatsApp\(summary,referral\)\}[^>]*data-estimate-whatsapp/);
});
test('No calculator analytics before opt-in, after opt-out or replayed on consent',()=>{
 const h=harness({accepted:false});
 const simulate=()=>{ h.event('ravyt:sales-event','estimate_start');h.click('a','https://wa.me/550000','simular-site',true); };
 simulate();h.choice(true);assert.equal(gaEvents(h).length,0);
 simulate();assert.equal(gaEvents(h).length,2);
 h.choice(false);simulate();assert.equal(gaEvents(h).length,2);
});

test('Only explicit attribution consent enables ads measurement and never Google personalization',()=>{
 const updates=h=>h.window.dataLayer.filter(e=>e[0]==='consent'&&e[1]==='update').map(e=>e[2]);
 const old=harness();
 assert.equal(updates(old)[0].ad_storage,'denied');
 const h=harness({ads:true,accepted:false});
 h.choice(true);h.choice(false);
 assert.deepEqual(updates(h).map(e=>e.ad_storage),['denied','granted','denied']);
 assert.deepEqual(updates(h).map(e=>e.ad_user_data),['denied','granted','denied']);
 assert.ok(updates(h).every(e=>e.ad_personalization==='denied'));
 assert.equal(Object.prototype.toString.call(h.window.dataLayer[0]),'[object Arguments]');
});

test('Receipt upgrade does not expand older consent and always honors rejection or GPC',()=>{
 const m=new Map(), navigator={globalPrivacyControl:false},exports={};
 const localStorage={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
 vm.runInNewContext(ts.transpileModule(readFileSync('lib/privacy-consent.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,
  {exports,window:{},navigator,localStorage});
 exports.saveConsent(true);assert.equal(exports.hasAttributionConsent(),true);
 const key=exports.CONSENT_KEY+'_receipt',receipt=JSON.parse(m.get(key));
 delete receipt.adsMeasurement;m.set(key,JSON.stringify(receipt));
 assert.equal(exports.savedConsent(),'accepted');assert.equal(exports.hasAttributionConsent(),false);
 exports.saveConsent(true);navigator.globalPrivacyControl=true;assert.equal(exports.hasAttributionConsent(),false);
 navigator.globalPrivacyControl=false;exports.saveConsent(false);assert.equal(exports.hasAttributionConsent(),false);
});
