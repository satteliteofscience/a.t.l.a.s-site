'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const crypto=require('node:crypto');
const html=fs.readFileSync('index.html','utf8');
const info=JSON.parse(fs.readFileSync('data/skyline-panel.json','utf8'));
assert.match(info.file,/^downloads\/ATLAS-SkyLine-LRS-Setup-[\d.]+\.exe$/);
const binary=fs.readFileSync(info.file);
assert.equal(binary.subarray(0,2).toString(),'MZ');
assert.equal(binary.length,info.bytes);
assert.equal(info.optionalTheme,true);
assert.equal(info.autoStartPanel,true);
assert.equal(info.apiWaitSeconds,45);
assert.equal(info.singleInstancePanel,true);
assert.equal(info.desktopShortcutsOnly,true);
assert.equal(info.takeoffIdleParameter,'TKOFF_THR_IDLE');
assert.deepEqual(info.failsafeLogPresets,['circle-off','rtl-off']);
assert.equal(info.themeLauncher,'javaw.exe');
assert.equal(info.themeConsoleWindow,false);
assert.equal(crypto.createHash('sha256').update(binary).digest('hex'),info.sha256);
assert.equal(fs.readFileSync(info.file+'.sha256','utf8').split(/\s+/)[0],info.sha256);
assert.ok(html.includes(info.sha256));
assert.ok(html.includes(`<span>v${info.version}</span>`));
assert.ok(html.includes(`js/site/api-panel.js?v=${info.version}`));
assert.ok(html.includes(`href="${info.file}" download=`));
assert.ok(html.includes('id="api-panel"'));
assert.ok(html.includes('skylinelrs.exe -api_port=45678'));
assert.ok(!/<details\s+open/.test(html.slice(html.indexOf('id="api-panel"'),html.indexOf('id="guide"'))));
// the installer has no digital signature: the short notice about the Edge / SmartScreen warning stands right under the download button, the full one opens the folded guide
const panelSection=html.slice(html.indexOf('id="api-panel"'),html.indexOf('id="guide"'));
assert.ok(panelSection.indexOf('data-panel-copy="downloadNote"')>panelSection.indexOf('data-panel-copy="download"')&&panelSection.indexOf('data-panel-copy="downloadNote"')<panelSection.indexOf('<details'),'the SmartScreen notice stands under the download button, outside the folded guide');
assert.ok(panelSection.indexOf('data-panel-copy="unsigned"')>panelSection.indexOf('<details')&&panelSection.indexOf('data-panel-copy="unsigned"')<panelSection.indexOf('<ol class="api-panel-steps">'),'the full notice opens the guide');
assert.ok(panelSection.includes('data-panel-copy="ahrs"'),'the EKF3 NoAID/DCM tab is described');
// quick-access bar: "API Плагин" stands right after the configurator in the desktop bar and in the burger menu and points at the panel section
const apiNavLink='<a class="nav-console-link" href="configurator.html">Конфигуратор ↗</a><a class="nav-console-link" href="#api-panel">A.T.L.A.S DLC</a>';
assert.equal(html.split(apiNavLink).length-1,2,'the desktop bar and the burger menu both carry the A.T.L.A.S DLC link right after the configurator');
const i18nSource=fs.readFileSync('js/site/i18n.js','utf8');
assert.ok(i18nSource.includes('"API Плагин": "API Плагін",')&&i18nSource.includes('"API Плагин": "API Plugin",'),'the label is translated to Ukrainian and English');
// ten links + language switch + Releases button need about 1540 px: the burger menu takes over below that, and the header uses the full width up to about 1860 px
const siteCss=fs.readFileSync('css/styles.css','utf8');
assert.ok(siteCss.includes('@media(max-width:1559.98px){.desktop-nav{display:none!important}.menu-toggle{display:flex!important}}'),'the burger menu shows where the whole bar does not fit (no gap for fractional widths)');
assert.ok(siteCss.includes('@media(min-width:1560px) and (max-width:1859.98px){.site-header{max-width:none}}'),'the bar uses the full width where the 1216 px column is too narrow (no gap for fractional widths)');
assert.ok(html.includes('i18n.js?v=release-3.1-nav')&&html.includes('styles.css?v=nav-api-1'),'the changed assets carry new cache tags');
// the small header bars of the FAQ, the changelog and the NoAID parameter page carry the same link to the panel section; their own scripts translate it
for(const [page,id,script] of [['faq.html','faqApiPlugin','js/site/faq.js'],['changelog.html','chApiPlugin','js/site/changelog.js'],['noaid-parameters.html','apiPluginLink','js/site/noaid-parameters.js']]){
 const pageHtml=fs.readFileSync(page,'utf8'),code=fs.readFileSync(script,'utf8');
 assert.ok(pageHtml.includes(`<a id="${id}" href="index.html#api-panel">API Плагин</a>`),`${page}: the API Плагин link in the header`);
 assert.ok(code.includes(id),`${script}: translates ${id}`);
 for(const label of ['API Плагин','API Плагін','API Plugin'])assert.ok(code.includes(label),`${script}: ${label}`);
}
assert.equal(typeof info.digitallySigned,'boolean');
const keys=[...new Set([...html.matchAll(/data-panel-copy="([^"]+)"/g)].map(m=>m[1]))];
const nodes=keys.map(panelCopy=>({dataset:{panelCopy},textContent:''}));
const handlers={};
const window={AtlasI18n:{lang:'ru'},addEventListener:(name,fn)=>{handlers[name]=fn;}};
const document={documentElement:{lang:'ru'},querySelectorAll:()=>nodes};
vm.runInNewContext(fs.readFileSync('js/site/api-panel.js','utf8'),{window,document});
const titles=[];
for(const lang of ['ru','uk','en','ru']){
 window.AtlasI18n.lang=lang;
 handlers['atlas:languagechange']();
 for(const node of nodes)assert.ok(node.textContent.trim(),`${lang}: missing ${node.dataset.panelCopy}`);
 titles.push(nodes.find(node=>node.dataset.panelCopy==='title').textContent);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='start').textContent,/-api_port=45678/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='compatibility').textContent,/SkyLine LRS/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='failsafe').textContent,/CIRCLE \/ LOG OFF/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='failsafe').textContent,/DISARM/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='install').textContent,/ATLAS-Panel/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='takeoff').textContent,/TKOFF_THR_IDLE/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='takeoff').textContent,/EK3_MAV_POS/);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='takeoff').textContent,/EK3_MAV_HGT/);
 assert.ok(nodes.find(node=>node.dataset.panelCopy==='news').textContent.includes(info.version),`${lang}: the news line names another version`);
 assert.match(nodes.find(node=>node.dataset.panelCopy==='auto').textContent,{ru:/закрывается вместе с ним/,uk:/закривається разом із ним/,en:/closes with it/}[lang]);
 const copyOf=key=>nodes.find(node=>node.dataset.panelCopy===key).textContent;
 for(const name of ['AHRS_EKF_TYPE','AHRS_RP_P','AHRS_YAW_P','AHRS_OPTIONS'])assert.ok(copyOf('ahrs').includes(name),`${lang}: the AHRS note names ${name}`);
 assert.ok(copyOf('board').includes('AHRS_EKF_TYPE')&&copyOf('board').includes('AHRS_OPTIONS'),`${lang}: the second click is said to cover the AHRS switches`);
 assert.ok(copyOf('intro').includes('EKF3 NoAID/DCM'),`${lang}: the intro names the renamed tab`);
 if(!info.digitallySigned){
  for(const word of ['Edge','SmartScreen','SHA-256'])assert.ok(copyOf('unsigned').includes(word),`${lang}: the full notice names ${word}`);
  assert.ok(copyOf('downloadNote').includes('SmartScreen')&&copyOf('downloadNote').includes('Edge'),`${lang}: the short notice names Edge and SmartScreen`);
 }
}
assert.equal(new Set(titles).size,3);
assert.equal(titles[0],titles[3]);
console.log('PASS: public panel installer hash/size, downloadable link, collapsed setup guide and RU/UA/EN switching.');
