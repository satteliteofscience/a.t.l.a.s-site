'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const core=require('../js/configurator/ahrs-filter-core.js');
const read=path=>fs.readFileSync(path,'utf8');
function p(...rows){return new Map(rows.map(([name,value])=>[name,{value,type:9,index:0}]));}
(function testAuthoritativeActiveFilter(){
 assert.equal(core.activeFromText('AHRS: EKF3 active'),'EKF3');
 assert.equal(core.activeFromText('AHRS: DCM active'),'DCM');
 assert.equal(core.activeFromText(' AHRS: EKF2 active '),'EKF2');
 assert.equal(core.activeFromText('AHRS: External active'),'EXTERNAL');
 for(const t of ['PreArm: EKF3 configured','AHRS: EKF3 configured','AHRS: EKF3 failed','EKF3 active','AHRS: DCM inactive','noise AHRS: EKF3 active',''])
  assert.equal(core.activeFromText(t),null,'untrusted text must not mark a runtime estimator confirmed: '+t);
 assert.equal(core.activeFromText(null),null);
})();
(function testStatusLineNamesTheBackend(){
 // the A.T.L.A.S. status line "AHRS: <backend>; POS: <source>" (on connect, on a parameter read or banner request, and on every position-source change; earlier firmware also every 30 s) is as authoritative as "AHRS: X active"
 assert.equal(core.activeFromText('AHRS: EKF3; POS: EKF3 DR'),'EKF3');
 assert.equal(core.activeFromText('AHRS: DCM; POS: DCM'),'DCM');
 assert.equal(core.activeFromText('AHRS: EKF2; POS: EKF2'),'EKF2');
 assert.equal(core.activeFromText('AHRS: EXTERNAL; POS: EXTERNAL'),'EXTERNAL');
 assert.equal(core.activeFromText(' AHRS: EKF3; POS: UNAVAILABLE '),'EKF3','the backend is known even when there is no position');
 for(const t of ['AHRS: EKF3;','AHRS: EKF3; POS:','AHRS: UNKNOWN; POS: DCM','AHRS: EKF3 POS: EKF3','noise AHRS: EKF3; POS: EKF3','HOME: SET; EKF origin: SET','Filter: EKF3','AHRS: EKF3; HOME: SET'])
  assert.equal(core.activeFromText(t),null,'not the backend status line: '+t);
})();
(function testPeriodicStatusCorrectsAStaleBadge(){
 // the real bench case: the board announces "AHRS: DCM active" while EKF3 starts, the single "AHRS: EKF3 active" is missed (or sent before
 // the configurator connected); until the fix the badge kept DCM although EKF3 was in use
 let announced=null;
 const feed=text=>{const found=core.activeFromText(text);if(found)announced=found;return core.indication({connected:true,live:true,announced,params:p(['AHRS_EKF_USE',1],['AHRS_EKF_TYPE',3]),language:'ru'});};
 assert.equal(feed('Platform MatekH743 CPU: 480MHz Loop: 100Hz').label,'EKF3 · CFG','no announcement yet: the configured estimator, marked as not confirmed');
 let s=feed('AHRS: DCM active');
 assert.equal(s.label,'DCM');assert.equal(s.verified,true);
 assert.equal(feed('CPU Load:9% FreeRAM:321KB').label,'DCM','unrelated texts change nothing');
 s=feed('AHRS: EKF3; POS: EKF3 DR');
 assert.equal(s.label,'EKF3','a later status line (banner on connect or parameter read, or a change of the source) replaces the stale DCM');
 assert.equal(s.verified,true);
 assert.equal(feed('HOME: SET; EKF origin: SET').label,'EKF3');
 // and the other way: a real fall back to the DCM is shown by the next status line as well
 assert.equal(feed('AHRS: DCM; POS: DCM').label,'DCM');
 assert.equal(feed('AHRS: EKF3 active').label,'EKF3');
})();
(function testConfiguredIsNotActive(){
 const selected=p(['AHRS_EKF_USE',1],['AHRS_EKF_TYPE',3]);
 assert.equal(core.configured(selected),'EKF3');
 assert.equal(core.configured(p(['AHRS_EKF_USE',0],['AHRS_EKF_TYPE',3])),'DCM');
 assert.equal(core.configured(p(['AHRS_EKF_TYPE',0])),'DCM');
 assert.equal(core.configured(p(['AHRS_EKF_TYPE',2])),'EKF2');
 assert.equal(core.configured(p(['AHRS_EKF_TYPE',11])),'EXTERNAL');
 assert.equal(core.configured(new Map()),null);
 let state=core.indication({connected:true,live:true,params:selected,language:'ru'});
 assert.equal(state.label,'EKF3 · CFG');
 assert.equal(state.verified,false,'an AHRS parameter is not proof of active EKF3');
 assert.match(state.detail,/параметрах/,'configured AHRS status must identify source');
 assert.doesNotMatch(state.detail,/не подтверждён/,'obsolete long warning removed');
 state=core.indication({connected:true,live:true,announced:'DCM',params:selected});
 assert.equal(state.label,'DCM');
 assert.equal(state.verified,true,'live AHRS: DCM active message overrides EKF3 selection');
 state=core.indication({connected:true,live:true,announced:'EKF3',params:p(['AHRS_EKF_USE',0])});
 assert.equal(state.label,'EKF3');
 assert.equal(state.verified,true,'actual AHRS messages are more authoritative than cached selection');
 state=core.indication({connected:true,live:false,announced:'EKF3',params:selected});
 assert.equal(state.label,'—');
 assert.equal(state.verified,false,'lost heartbeat must suppress even previously confirmed estimator');
 state=core.indication({connected:false,live:false,announced:'EKF3',params:selected});
 assert.equal(state.verified,false);
 state=core.indication({demo:true,connected:false,params:selected});
 assert.equal(state.label,'SIM');assert.equal(state.verified,false);
})();
(function integrationAndPerformance(){
 const js=read('js/configurator/configurator.js'),html=read('configurator.html'),css=read('css/configurator.css');
 const first=js.indexOf('function navigate(tab){'),last=js.indexOf('function heartbeatLive(',first);
 assert.ok(first>=0&&last>first);
 const nav=js.slice(first,last);
 assert.match(nav,/if\(tab==='params'&&previous!=='params'\)renderParams\(\);/,
 'entering the parameter list should immediately show cached values');
 assert.match(js,/function renderParams\(\)\{[\s\S]*?showProgress\(\);\s*\}/,
 'the parameter render must also update download progress');
 assert.match(nav,/state\.params\.size===0&&!state\.paramTransfer/,
 'navigation should only start an initial read when no cache or prior transfer exists');
 assert.doesNotMatch(nav,/tab==='params'&&previous!=='params'\)\|\|/,
 'ordinary revisit must not trigger another full parameter download');
 assert.match(js,/connected&&state\.transport==='bridge'\?tr\('disconnectTcp'\)/,
 'toolbar button must show Disconnect TCP/UDP for bridge connections');
 assert.match(js,/if\(state\.connected\)\{await disconnect\(\);return;\}/,
 'toolbar button should actually disconnect an active bridge');
 assert.match(js,/updateNetworkLabels\(\);\s*\}/,
 'manual network button should synchronize with main connection state');
 assert.match(js,/activeFilter:null/,'runtime AHRS state must be tracked per connection');
 assert.match(js,/message\.compid===state\.compid[\s\S]{0,220}activeFromText\(entry\.text\)/,
 'only actual FC component status messages should set the active backend');
 assert.match(js,/state\.activeFilter=null;state\.statusTextAssembler\.reset\(\);updateConnectionUI\(\);updateTelemetryUI\(\)/,
 'lost heartbeat must reset estimator confidence');
 assert.match(js,/const info=core\.indication\(/,'AHRS on the dashboard must use provenance-sensitive state');
 assert.doesNotMatch(js,/ctx\.fillText\('EKF3',15,26\)/,
 'the horizon must not paint decorative EKF3 text');
 assert.match(html,/id="ahrsFilterBadge"/,'horizon AHRS badge required');
 assert.match(html,/id="ahrsFilterDetail"/,'show the configured/verified status');
 assert.match(html,/src="js\/configurator\/ahrs-filter-core\.js" defer/,
 'AHRS parser module must be loaded before main code');
 assert.match(css,/\.cc-filter-indicator\[data-verified="true"\]/,
 'confirmed AHRS indication must differ visually from configured-only');
 const update=js.slice(js.indexOf('function updateTelemetryUI(){'),js.indexOf('function enterDemo(){'));
 assert.doesNotMatch(update,/showProgress\(\)/,
 'HUD refresh loop must not rewrite parameter progress each frame');
})();
console.log('PASS: cached parameter list without repeat download, TCP button state, live AHRS/DCM with honest configured-only fallback.');
