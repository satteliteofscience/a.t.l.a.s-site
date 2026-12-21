/* AI-assisted. The 4.0 hour page (sitl-demo-40.html): its wiring, the three languages of its script, the recorded data and every comparison that the texts of the page rely on. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const page=read('sitl-demo-40.html'),js=read('js/site/control40.js'),log=read('js/site/changelog.js'),css=read('css/control40.css'),changelogPage=read('changelog.html'),home=read('index.html');
// wiring: the home page, the banner and the 4.0 section link the page; external scripts only; the data, the styles, the way back, the satellite map host in the CSP
assert.ok(read('changelog.html').includes('href="sitl-demo-40.html"'),'since 4.1 the 4.0 hour is linked from its banner among the earlier demonstrations');
assert.ok(changelogPage.includes('id="chSitl40" class="ch-sitl-demo" href="sitl-demo-40.html"'),'the 4.0 banner links the page');
assert.ok(log.includes('sitl-demo-40.html'),'the 4.0 section of the changelog links the page');
for(const f of ['js/site/control40.js','css/control40.css','css/control31.css','css/control30.css','css/control21.css'])assert.ok(page.includes(f),f);
assert.ok(page.includes('href="changelog.html#release-4-0"'),'the way back');
assert.ok(!/<script(?![^>]*\ssrc=)[^>]*>/.test(page),'the page has external scripts only');
assert.ok(js.includes("fetch('data/sitl/atlas-40-hour.json'")&&css.includes('.c40-chips'),'data and style files');
assert.ok(page.includes('https://server.arcgisonline.com')&&js.includes('World_Imagery/MapServer/tile/')&&js.includes('Esri, Maxar, Earthstar Geographics'),'the satellite map with its credit');
for(const id of new Set([...js.matchAll(/\$\('([A-Za-z0-9]+)'\)/g)].map(m=>m[1])))assert.ok(page.includes('id="'+id+'"'),'the page has #'+id);
// the texts: three languages with the same keys, lists of the same length, nothing left as a placeholder, the limits stated
const m=js.match(/const T=(\{[^]*?\n\});\nlet lang=/);assert.ok(m,'the texts');
const T=vm.runInNewContext('('+m[1]+')');
const keys=lang=>Object.keys(T[lang]).sort();
assert.deepEqual(keys('uk'),keys('ru'));assert.deepEqual(keys('en'),keys('ru'));
const data=JSON.parse(read('data/sitl/atlas-40-hour.json'));
const PHASES=['calm','wind','wind_alone','wind_change','manoeuvres','imu_fault','last_leg'];
for(const lang of ['ru','uk','en']){
 for(const [k,v] of Object.entries(T[lang])){
  if(Array.isArray(v)){assert.equal(v.length,T.ru[k].length,k+' ('+lang+')');assert.ok(v.every(s=>s&&s!=='…'),k+' filled ('+lang+')');}
  else assert.ok(typeof v==='string'&&v.length>0&&v!=='…',k+' ('+lang+')');
 }
 for(const k of ['what','checks','limits','method'])assert.ok(T[lang][k].every(s=>s.length>30),k+' written ('+lang+')');
 for(const p of ['all',...PHASES])assert.ok(T[lang]['ph_'+p]&&T[lang]['pt_'+p],'phase '+p+' ('+lang+')');
 for(const [k] of data.manoeuvres)if(k!=='gps_window')assert.ok(T[lang]['m_'+k],'the name of the manoeuvre '+k+' ('+lang+')');
 const lim=T[lang].limits.join(' ');
 assert.ok(/SITL/.test(lim)&&/(стенде|стенді|bench)/.test(lim),'bench and flight validation pending ('+lang+')');
 assert.ok(/(не заменяет GPS|не замінює GPS|does not replace GPS)/.test(lim),'does not replace GPS ('+lang+')');
}
// the data: three estimates of one hour on the same time grid
assert.equal(data.schema,1);assert.deepEqual(data.runs.map(r=>r.id).sort(),['r31','r40','r40nw']);
assert.ok(data.n*data.step>=3600&&data.seconds>=3600,'an hour');assert.equal(data.n,data.tn.length);assert.equal(data.n,data.te.length);
assert.deepEqual(data.phases.map(p=>p[0]),PHASES);assert.ok(data.gps.length>=2&&data.fix.length>=10);
assert.ok(data.manoeuvres.some(x=>x[0]==='knife_edge')&&data.manoeuvres.some(x=>x[0]==='flat_spin')&&data.manoeuvres.some(x=>x[0]==='imu1_gyro_fault'));
for(const k of ['n','e'])assert.equal(data.wind[k].length,data.n);
for(const r of data.runs){
 for(const k of ['en','ee','err','tilt','head','wn','we'])assert.equal(r[k].length,data.n,r.id+' '+k);
 for(const k of ['en','ee','err','tilt','head'])assert.ok(r[k].every(Number.isFinite),r.id+' '+k+' finite');
 for(const p of [...PHASES,'all'])assert.ok(Number.isFinite(r.stats[p].pos_median)&&Number.isFinite(r.stats[p].tilt_rms),r.id+' '+p);
 assert.equal(r.manoeuvres.length,data.runs[0].manoeuvres.length,r.id+' manoeuvres');
}
// the comparisons that the texts state
const s=(id,p)=>data.runs.find(r=>r.id===id).stats[p];
assert.ok(s('r40','manoeuvres').tilt_rms<s('r31','manoeuvres').tilt_rms&&s('r40','manoeuvres').head_rms<s('r31','manoeuvres').head_rms,'manoeuvres: 4.0 horizon and heading are better');
assert.ok(s('r40','imu_fault').tilt_rms<s('r31','imu_fault').tilt_rms&&s('r40','imu_fault').head_rms<=s('r31','imu_fault').head_rms,'gyro failure: 4.0 horizon and heading are not worse');
for(const p of ['calm','wind','wind_alone','last_leg'])assert.ok(Math.abs(s('r40',p).tilt_rms-s('r31',p).tilt_rms)<0.2,p+': in straight flight the horizon of 4.0 and 3.1 is about the same');
for(const p of ['calm','wind','wind_alone','all'])assert.ok(Math.abs(s('r40',p).pos_median-s('r31',p).pos_median)<=0.15*s('r31',p).pos_median+10,p+': 4.0 and 3.1 reckon the position about the same');
assert.ok(s('r40nw','wind_alone').pos_median>4*s('r40','wind_alone').pos_median&&s('r40nw','all').pos_median>4*s('r40','all').pos_median,'without the wind estimator the position is far worse');
assert.ok(Math.abs(s('r40nw','calm').pos_median-s('r40','calm').pos_median)<20,'in calm the wind estimator changes little');
// the text says: in this flight the position of 4.0 was better during the gyro failure, in another such flight worse
assert.ok(s('r40','imu_fault').pos_median<s('r31','imu_fault').pos_median,'during the gyro failure the position of 4.0 was better in this flight');
assert.ok(s('r40','wind_change').pos_max>1500&&s('r31','wind_change').pos_max>1500,'after the wind changed without fixes both versions went far off');
console.log('PASS: 4.0 hour page: wiring, three languages, three estimates of '+Math.round(data.seconds/60)+' minutes and the comparisons of its texts.');
