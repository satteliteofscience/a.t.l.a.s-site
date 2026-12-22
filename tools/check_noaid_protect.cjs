/* The NoAID protection section of the Flight-data screen (firmware 4.1): the recommended profile and the bits against the parameter page of the site, the writes, the writer in
 * configurator.js against a fake link, the card against a fake DOM in three languages, and the wiring of configurator.html. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(require.resolve('../'+p),'utf8').replace(/\r\n/g,'\n');
const core=require('../js/configurator/noaid-protect-core.js');
const P=o=>new Map(Object.entries(o).map(([k,v])=>[k,{value:v,type:9}]));
const REC={NOAID_PROT:44,NOAID_SPDEST:1,NOAID_PWATCH:7,NOAID_MWATCH:0,NOAID_TRIM_THR:0,NOAID_TRIM_PTCH:0};

// ---- the profile and the bits
assert.ok(Object.isFrozen(core)&&Object.isFrozen(core.PRESETS)&&Object.isFrozen(core.PRESETS[0].params[0])&&Object.isFrozen(core.BITS[0]));
assert.deepEqual(Object.fromEntries(core.preset('recommended').params),REC);assert.deepEqual(Object.fromEntries(core.preset('off').params),{NOAID_PROT:0,NOAID_SPDEST:0,NOAID_MWATCH:0});
assert.deepEqual(core.BITS.map(b=>b.bit).sort((a,b)=>a-b),[1,2,4,8,16,32]);assert.equal(core.BITS.filter(b=>b.rec).reduce((s,b)=>s+b.bit,0),core.RECOMMENDED,'the bits marked as recommended make 44');
const cfg=read('js/configurator/configurator.js');
for(const [name,value] of Object.entries(REC))assert.ok(new RegExp(`key:'${name}',group:'noaid',rec:${value},`).test(cfg),'the same recommended value on the Basic Setup page: '+name);
for(const p of core.PRESETS)assert.ok(p.params.every(([n,v])=>core.valid(n,v)));
for(const [n,v] of [['NOAID_PROT',64],['NOAID_PROT',-1],['NOAID_PROT',44.5],['NOAID_PROT','44'],['NOAID_WIND',1],['TRIM_THROTTLE',45],['SERVO1_FUNCTION',0],['NOAID_TRIM_PTCH',6],['NOAID_SPDEST',2],['NOAID_PWATCH',32]])assert.equal(core.valid(n,v),false,`${n}=${v} is refused`);
assert.equal(core.toggle(44,2,true),46);assert.equal(core.toggle(44,4,false),40);assert.equal(core.risky(46),true);assert.equal(core.risky(62),false);assert.equal(core.risky(44),false);assert.equal(core.sum(44),'44 (4 + 8 + 32)');assert.equal(core.sum(0),'0');

// ---- the state of the board and the writes
assert.equal(core.status(P({NOAID_WIND:0})),'unsupported');assert.equal(core.status(P(REC)),'recommended');assert.equal(core.status(P({...REC,NOAID_PROT:0,NOAID_SPDEST:0})),'off');assert.equal(core.status(P({...REC,NOAID_PROT:62})),'custom');assert.equal(core.status(P({...REC,NOAID_PWATCH:23})),'custom');
assert.deepEqual(core.plan(P({...REC,NOAID_PROT:63,NOAID_PWATCH:23}),'recommended'),[['NOAID_PWATCH',7],['NOAID_PROT',44]],'only what differs, the mask last');
assert.deepEqual(core.plan(P(REC),'recommended'),[]);assert.deepEqual(core.maskPlan(P(REC),62),[['NOAID_PROT',62]]);assert.deepEqual(core.maskPlan(P(REC),44),[]);assert.throws(()=>core.maskPlan(P(REC),64),/Invalid/);assert.throws(()=>core.plan(P(REC),'x'),/Unknown preset/);

// ---- wiring
const html=read('configurator.html'),ui=read('js/configurator/noaid-protect-ui.js'),css=read('css/dashboard.css');
const scripts=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]),at=n=>scripts.indexOf('js/configurator/'+n+'.js');
assert.ok(at('noaid-protect-core')>=0&&at('noaid-protect-core')<at('configurator')&&at('noaid-protect-ui')>at('configurator')&&at('noaid-protect-ui')<at('dashboard-ui'),'the core before configurator.js, the card before the panel');
assert.ok(read('js/configurator/dashboard-ui.js').includes("g_noaid:'Защита NoAID'"),'the section is called «Защита NoAID»');
assert.ok(ui.includes('noaid-parameters.html#noaid_prot')&&/noaid_prot/i.test(read('noaid-parameters.html')+read('data/noaid-parameters.js')),'the link to the parameter page');
for(const sel of ['.protect-bits','#protectRisk','.protect-card'])assert.ok(css.includes(sel),'style '+sel);

// ---- the writer in configurator.js
const from=cfg.indexOf('writeNoaidProtection:async'),writer=cfg.slice(from,cfg.indexOf('// DO_SET_SERVO is supported only on Disabled'));assert.ok(from>0);
function runWriter({canWrite=true,params,echo=(n,v)=>v}={}){
 const state={params:params||P({...REC,NOAID_PROT:63,NOAID_PWATCH:23}),connected:true,armed:false,lastHeartbeat:Date.now(),servoConfigBusy:false},writes=[];
 const ctx={window:{AtlasNoaidProtect:core},state,txGeneration:1,Date,Error,Array,Number,Set,Promise,canWrite:()=>canWrite,renderParams(){},renderBasic(){},
  writeParameterWithAck:async(name,value,type)=>{writes.push([name,value,type]);const v=echo(name,value);state.params.set(name,{value:v,type});return v;}};
 const api=vm.runInNewContext('({'+writer.trim().replace(/,\s*$/,'')+'})',ctx);
 return {state,writes,run:x=>api.writeNoaidProtection(x)};
}
(async()=>{
 const ok=runWriter(),plan=core.plan(ok.state.params,'recommended');await ok.run(plan);assert.deepEqual(ok.writes,[['NOAID_PWATCH',7,9],['NOAID_PROT',44,9]]);assert.equal(core.status(ok.state.params),'recommended');assert.equal(ok.state.servoConfigBusy,false);
 await assert.rejects(runWriter({canWrite:false}).run(plan),/Live USB/);
 for(const bad of [[['NOAID_WIND',1]],[['NOAID_PROT',64]],[['NOAID_PROT',44],['NOAID_PROT',40]],[],'NOAID_PROT',[['TRIM_THROTTLE',45]]]){const w=runWriter();await assert.rejects(w.run(bad),/Invalid NoAID protection/);assert.equal(w.writes.length,0);}
 await assert.rejects(runWriter({params:P({NOAID_PWATCH:23})}).run([['NOAID_PROT',44]]),/not present on FC/);
 const mid=runWriter({echo:(n,v)=>{mid.state.armed=true;return v;}});await assert.rejects(mid.run(plan),/Recorded 1\/2: Disconnected or ARM state changed/);assert.equal(mid.writes.length,1,'ARM in the middle stops the rest');

 // ---- the card against a fake DOM
 function make(){const el={children:[],dataset:{},hidden:false,disabled:false,checked:false,textContent:'',className:'',title:'',attrs:{},classes:new Set(),append(...k){this.children.push(...k);},prepend(...k){this.children.unshift(...k);},after(){},replaceChildren(...k){this.children=k;},setAttribute(n,v){this.attrs[n]=v;}};
  el.classList={toggle:(c,on)=>{if(on)el.classes.add(c);else el.classes.delete(c);}};return el;}
 function runCard(language,initial,{confirm=true,canWrite=true,write}={}){
  const els=new Map(),mounted=[],byId=id=>{if(!els.has(id))els.set(id,make());return els.get(id);},statusPanel=make();statusPanel.after=c=>mounted.push(c);
  const lang={v:language},params=P(initial),calls=[],confirms=[],handlers={};
  const api={getState:()=>({connected:true,demo:false,params,paramLoading:false}),canWrite:()=>canWrite,writeNoaidProtection:write||(async(updates,cb)=>{calls.push(updates.map(x=>[...x]));for(const [k,v] of updates){cb({done:0,total:updates.length,name:k});params.set(k,{value:v,type:9});}return {done:updates.length,total:updates.length};})};
  const window={AtlasCC:api,AtlasNoaidProtect:core,AtlasLanguage:()=>lang.v,addEventListener:(e,f)=>{handlers[e]=f;},confirm:t=>{confirms.push(t);return confirm;}};
  vm.runInNewContext(ui,{window,document:{createElement:()=>make(),getElementById:byId,querySelector:s=>s==='.cc-status-panel'?statusPanel:null,hidden:false},setInterval:()=>1,clearInterval(){},Math,Number,Object,String,Error,Promise,Array,Map});
  const box=bit=>byId('protectBits').children.map(l=>l.children[0]).find(b=>b.dataset.bit===String(bit));
  return {byId,calls,confirms,params,mounted,box,setLanguage(l){lang.v=l;handlers['atlas:language']();},buttons:()=>byId('protectButtons').children,tick(bit,on){const b=box(bit);b.checked=on;b.onchange();}};
 }
 const text={ru:['Профиль защиты','Подключи контроллер','РЕКОМЕНДУЕМЫЙ ПРОФИЛЬ · 44','СВОИ ЗНАЧЕНИЯ · маска 62','нужна прошивка','Записано и подтверждено','рекомендуется 7'],
  uk:['Профіль захисту','Підключи контролер','РЕКОМЕНДОВАНИЙ ПРОФІЛЬ · 44','ВЛАСНІ ЗНАЧЕННЯ · маска 62','потрібна прошивка','Записано й підтверджено','рекомендовано 7'],
  en:['Protection profile','Connect the controller','RECOMMENDED PROFILE · 44','CUSTOM VALUES · mask 62','firmware 4.1 is needed','Written and confirmed','recommended 7']};
 for(const lang of ['ru','uk','en']){
  const [title,none,rec,custom,old,written,rec7]=text[lang];
  let c=runCard(lang,{});assert.equal(c.mounted.length,1);assert.equal(c.byId('protectTitle').textContent,title);assert.ok(c.byId('protectStatus').textContent.includes(none));assert.ok(c.buttons().every(b=>b.disabled)&&c.box(4).disabled&&c.byId('protectWrite').hidden);
  c=runCard(lang,{NOAID_WIND:0});assert.ok(c.byId('protectStatus').textContent.includes(old),'firmware before 4.1');assert.ok(c.buttons().every(b=>b.disabled)&&c.box(4).disabled);
  c=runCard(lang,{...REC,TRIM_THROTTLE:45});assert.ok(c.byId('protectStatus').textContent.includes(rec));assert.equal(c.buttons()[0].disabled,true);assert.equal(c.buttons()[0].attrs['aria-pressed'],'true');assert.deepEqual([1,2,4,8,16,32].filter(b=>c.box(b).checked),[4,8,32]);assert.ok(c.byId('protectWrite').disabled);
  assert.ok(c.byId('protectValues').children.some(r=>r.children[0].textContent==='TRIM_THROTTLE'&&r.children[1].textContent==='45')&&c.byId('protectValues').children.every(r=>r.className!=='is-other'));
  // another mask and another watch: one button brings the recommended profile back
  c=runCard(lang,{...REC,NOAID_PROT:62,NOAID_PWATCH:23});assert.ok(c.byId('protectStatus').textContent.includes(custom));assert.ok(c.byId('protectValues').children.some(r=>r.className==='is-other'&&r.children[1].textContent.includes(rec7)));
  await c.buttons()[0].onclick();assert.deepEqual(c.calls,[[['NOAID_PWATCH',7],['NOAID_PROT',44]]]);assert.ok(c.confirms[0].includes('NOAID_PROT: 62 → 44')&&c.byId('protectResult').textContent.includes(written)&&c.byId('protectStatus').textContent.includes(rec));
  // the check boxes: nothing is written until the button; 2 without 16 is warned about, in the card and in the confirmation
  c.tick(2,true);assert.ok(!c.byId('protectRisk').hidden&&c.byId('protectWrite').textContent.includes('46')&&!c.byId('protectWrite').disabled);assert.equal(c.calls.length,1);
  c.tick(16,true);assert.ok(c.byId('protectRisk').hidden&&c.byId('protectWrite').textContent.includes('62'));c.tick(16,false);await c.byId('protectWrite').onclick();assert.ok(c.confirms[1].includes(c.byId('protectRisk').textContent));assert.deepEqual(c.calls[1],[['NOAID_PROT',46]]);
  c.tick(2,false);c.tick(2,true);assert.ok(c.byId('protectWrite').disabled,'back at the mask of the board: nothing to write');
  c=runCard(lang,{...REC,NOAID_PROT:0,NOAID_SPDEST:0},{confirm:false});await c.buttons()[0].onclick();assert.equal(c.calls.length,0,'declined');
  c=runCard(lang,{...REC,NOAID_PROT:63},{canWrite:false});assert.ok(c.buttons().every(b=>b.disabled)&&c.box(1).disabled);
  c=runCard(lang,{...REC,NOAID_PROT:63},{write:async()=>{throw Error('Recorded 0/1: no acknowledgement');}});await c.buttons()[0].onclick();assert.match(c.byId('protectResult').textContent,/Recorded 0\/1/);assert.ok(!c.buttons()[0].disabled);
 }
 {const c=runCard('ru',REC);c.setLanguage('en');assert.equal(c.byId('protectTitle').textContent,'Protection profile');}

 // ---- the texts
 const words=vm.runInNewContext('('+ui.match(/const words=(\{[^]*?\n\});/)[1]+')'),keys=Object.keys(words.ru).sort();
 for(const l of ['uk','en'])assert.deepEqual(Object.keys(words[l]).sort(),keys,l);
 for(const l of ['ru','uk','en'])for(const k of keys){assert.ok(words[l][k].length>0,k);assert.ok(!/kalman|калман|covariance|ковариац|коваріац|threshold|порог|поріг|×/i.test(words[l][k]),`plain words: ${l}.${k}`);assert.ok(!/\d\s?(?:с|s|м|m|мс|ms|метр\S*)(?![\p{L}\d])/u.test(words[l][k]),`no units of the tuning: ${l}.${k}`);}
 assert.ok(!/[ыэёъ]/i.test(Object.values(words.uk).join(' ')));assert.ok(Object.values(words.en).every(x=>!/[а-яіїєґ]/i.test(x)));
 console.log('PASS: the NoAID protection section: the recommended profile 44, the bits, the writes and the writer, the card in three languages, the wiring and the texts.');
})().catch(e=>{console.error(e);process.exit(1);});
