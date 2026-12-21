/* Regress transient catalog and PIN gateway outages, plus current release copy. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const app=read('js/site/app.js'),gate=read('js/site/firmware-access.js');
const home=read('index.html'),translations=read('js/site/i18n.js'),meta=read('js/site/page-meta.js');
const css=read('css/styles.css');
const catalog=JSON.parse(read('data/releases.json'));
const ids=['cube-orange-plus','matek-h743-wing-v3','uni-ic743-mini'];
for(const id of ids)assert.ok(catalog.boards.some(b=>b.id===id && b.status==='available' && b.downloads.length),'Required protected board: '+id);
assert.ok(!home.includes('Для Uni-IC743 Mini пока доступна локальная установка HEX'),'stale public-copy restriction');
for(const name of ['Matek H743-WING V3','Cube Orange Plus','Uni-IC743 Mini']){
 assert.ok(home.includes(name),'homepage must name '+name);
 assert.ok(translations.includes(name),'translated catalogue copy must name '+name);
}
// The public previews and the localized descriptions now distinguish simulation from flight testing.
const summary='A.T.L.A.S. 4.1 на базе ArduPlane 4.7.3. Результаты испытаний версии 4.1 получены только в симуляторе (SITL).';
for(const tag of ['name="description"', 'property="og:description"', 'name="twitter:description"']){
 assert.ok(home.includes('<meta '+tag+' content="'+summary+'">'),tag+' must state the scope of the study');
}
for(const scope of [summary,'Результати випробувань версії 4.1 отримані лише в симуляторі (SITL).','Test results for version 4.1 are from simulation (SITL) only.']){
 assert.ok(meta.includes(scope),'localized simulation scope: '+scope);
}
assert.match(home,/проверены по формату и контрольным суммам; это не заменяет испытаний на конкретном контроллере/,'homepage must not overstate verification: format/checksum checks do not replace hardware testing');
for(const t of ['PIN-protected builds for Matek H743-WING V3, Cube Orange Plus, Uni-IC743 Mini, CUAV X25 MEGA and TBS Lucid H7 Wing 12S are published in the catalog','Захищені збірки для Matek H743-WING V3, Cube Orange Plus, Uni-IC743 Mini, CUAV X25 MEGA і TBS Lucid H7 Wing 12S публікуються в каталозі','Separate PIN-protected builds for six boards are available in the catalog','У каталозі доступні окремі захищені PIN-збірки для шести плат'])assert.ok(translations.includes(t),'translation: '+t);
// releases.json carries only the 1.0 files; the newer builds (all five boards have 3.1) come from the private catalogue through firmware-catalog.js.
// Holybro Pixhawk 6X Pro is in preparation (no build yet): the five-board sentence counts the boards with published builds.
assert.equal(catalog.boards.filter(b=>b.status==='available').length,5,'the five-board sentence of the homepage matches the catalogue');
assert.ok(catalog.boards.filter(b=>b.status!=='available').every(b=>b.status==='planned'&&Array.isArray(b.downloads)&&!b.downloads.length),'a board without a build is shown as in preparation');
for(const b of catalog.boards)assert.ok(read('js/site/firmware-catalog.js').includes("'"+b.id+"'"),'the published catalogue accepts '+b.id);
assert.ok(app.includes('plannedChip.hidden=!hasPlanned'),'hide empty Planned filter only while no future builds exist');
assert.ok(css.includes('.filter-chip[hidden]{display:none!important}'),'hidden filter must be invisible');
assert.ok(gate.includes("method:'POST'")&&gate.includes("JSON.stringify({pin})"),'PIN authorization must be preserved');
assert.ok(gate.includes("crypto.subtle.digest('SHA-256'"),'firmware integrity verification required');

async function checkCatalogRecovery(){
 const start=app.indexOf('  async function loadData() {');
 const end=app.indexOf("\n  el('boardSearch')",start);
 assert.ok(start>=0&&end>start,'catalog reload function missing');
 const loader=app.slice(start,end);
 let attempts=0,renders=0;
 const state={data:catalog,catalogSignature:JSON.stringify(catalog.boards),query:'',filter:'all',fetchFailed:false};
 const nodes={downloadStatus:{textContent:''}};
 const ctx={
  state,console,window:{},
  el:id=>id==='atlasEmbeddedData'?null:(nodes[id]||(nodes[id]={textContent:''})),
  tr:x=>x,
  renderBoards:()=>{renders++;nodes.downloadStatus.textContent='Recovered';},
  bindPublicCatalog:()=>{},
  fetch:async()=>{attempts++;if(attempts===1)throw Error('temporary outage');return {ok:true,json:async()=>catalog};},
  JSON
 };
 vm.runInNewContext('let catalogRequestActive=false;\n'+loader+'\nthis.testLoadData=loadData;',ctx);
 await ctx.testLoadData();
 assert.equal(renders,0,'transient outage must keep rendered firmware cards');
 assert.equal(state.data,catalog,'transient outage must retain last valid release catalog');
 assert.equal(state.fetchFailed,true);
 assert.match(nodes.downloadStatus.textContent,/Показаны ранее загруженные/);
 await ctx.testLoadData();
 assert.equal(attempts,2);
 assert.equal(renders,1,'recovery with unchanged data must refresh the warning status');
 assert.equal(state.fetchFailed,false);
 await ctx.testLoadData();
 assert.equal(attempts,3);
 assert.equal(renders,1,'unchanged healthy catalog should not rebuild cards every minute');
}
async function checkPinConfigRetry(){
 const start=gate.indexOf(' let configPromise=null;');
 const end=gate.indexOf(' let modal=null,active=false;',start);
 assert.ok(start>=0&&end>start,'resilient gateway config loader missing');
 const loader=gate.slice(start,end);
 let requests=0;
 const config={enabled:true,gateway_url:'https://atlas-firmware-gateway.gamingchanel57.workers.dev/'};
 const ctx={
  document:{baseURI:'https://satteliteofscience.github.io/a.t.l.a.s-site/'},
  URL,
  safeAPI:s=>s===config.gateway_url?'https://atlas-firmware-gateway.gamingchanel57.workers.dev':null,
  fetch:async()=>{requests++;if(requests===1)throw Error('offline');return {ok:true,json:async()=>config};}
 };
 vm.runInNewContext(loader+'\nthis.testLoadAccessConfig=loadAccessConfig;',ctx);
 assert.equal(await ctx.testLoadAccessConfig(),null,'first temporary outage is handled');
 const recovered=await ctx.testLoadAccessConfig();
 assert.equal(recovered.enabled,true,'second attempt recovers');
 assert.equal(await ctx.testLoadAccessConfig(),recovered,'valid configuration is cached');
 assert.equal(requests,2,'failed config retried once, successful config reused');
}
(async()=>{
 await checkCatalogRecovery();
 await checkPinConfigRetry();
console.log('PASS: simulation scope, five-board copy and translations, cached firmware cards during outages, planned-filter cleanup, PIN gateway retry and integrity guards.');
})().catch(e=>{console.error(e);process.exitCode=1;});
