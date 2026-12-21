/* AI-assisted. Holybro Pixhawk 6X Pro (ArduPilot target Pixhawk6X): the board is in the catalogue as "in preparation" until its
 * first build is published, and every place that knows the boards knows it too (DFU flasher, configurator, quick setup, published
 * catalogue, PIN gateway, R2 publishing tool). No HEX for it exists yet; nothing here may pretend that one does. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const ID='holybro-pixhawk-6x-pro';

const catalog=JSON.parse(read('data/releases.json'));
const board=catalog.boards.find(b=>b.id===ID);
assert.ok(board,'catalogue entry');
assert.equal(board.name,'Holybro Pixhawk 6X Pro');
assert.equal(board.status,'planned','no build yet: shown as in preparation');
assert.deepEqual(board.downloads,[],'no download is listed before a build is published');
for(const key of ['description','description_uk','description_en'])assert.ok(board[key]&&board[key].includes('Pixhawk 6X Pro')&&!/Release \d/.test(board[key]),key);
for(const key of ['target','target_uk','target_en'])assert.equal(board[key],'Pixhawk6X — STM32H753',key);

const manifest=JSON.parse(read('Firmware/Holybro Pixhawk 6X Pro/manifest.json'));
assert.equal(manifest.board_id,ID);assert.deepEqual(manifest.files,[]);assert.equal(manifest.latest,null);

const ui=read('js/configurator/dfu-ui.js');
assert.ok(ui.includes(`'${ID}':'Firmware/Holybro Pixhawk 6X Pro/manifest.json'`),'DFU manifest path');
assert.ok(ui.includes(`if(board==='${ID}')return image.detectedTarget==='${ID}';`),'DFU accepts only a Pixhawk6X image for this board');
assert.ok(ui.includes('Pixhawk6X target marker missing or wrong HEX. Flashing blocked.'),'a wrong HEX is refused');
for(const t of ['Holybro Pixhawk 6X Pro (STM32H753): A.T.L.A.S. ставится так же, как на остальные платы: полная очистка','Holybro Pixhawk 6X Pro (STM32H753): A.T.L.A.S. встановлюється так само, як на інші плати: повне очищення','Holybro Pixhawk 6X Pro (STM32H753): A.T.L.A.S. is installed the same way as on the other boards: a full erase'])assert.ok(ui.includes(t),t);
// every A.T.L.A.S. version is installed by a full erase and then the HEX; nothing for this board may send users to an .apj update instead
const px6Texts=ui.slice(ui.indexOf('const PX6_T='),ui.indexOf('const EXTRA_T='));
assert.ok(px6Texts.length>500&&!/\.apj/i.test(px6Texts),'the 6X Pro DFU texts do not recommend .apj');
for(const key of ['description','description_uk','description_en'])assert.ok(!/\.apj|загрузчик ArduPilot|завантажувач ArduPilot|ArduPilot bootloader/.test(board[key])&&/HEX/.test(board[key]),key+': installed by a full erase and the HEX');
assert.ok(!/Pixhawk[^.']*\.apj/.test(read('js/configurator/quick-setup.js')),'quick setup does not send Pixhawk users to .apj');

// the flasher's own parser: a Pixhawk6X image is detected as this board and never as another one
const sandbox={window:{},TextEncoder,Uint8Array,Error,Math,parseInt,Number,String};
vm.runInNewContext(read('js/configurator/dfu-flasher.js'),sandbox);
const parse=sandbox.window.AtlasDFU.parseIntelHex;
function hexFor(markers,size=80000){
 const data=Buffer.alloc(size,0xa5);let at=1000;for(const m of markers){data.write(m,at,'latin1');at+=64;}
 const rec=(addr,type,bytes)=>{const arr=[bytes.length,(addr>>8)&255,addr&255,type,...bytes];const sum=arr.reduce((s,b)=>(s+b)&255,0);return ':'+[...arr,(256-sum)&255].map(b=>b.toString(16).toUpperCase().padStart(2,'0')).join('');};
 const lines=[];let ext=-1;
 for(let off=0;off<size;off+=16){const abs=0x08000000+off,hi=abs>>>16;if(hi!==ext){lines.push(rec(0,4,[(hi>>8)&255,hi&255]));ext=hi;}lines.push(rec(abs&0xffff,0,[...data.subarray(off,Math.min(size,off+16))]));}
 lines.push(rec(0,1,[]));
 return lines.join('\r\n')+'\r\n';
}
assert.equal(parse(hexFor(['Pixhawk6X'])).detectedTarget,ID);
assert.equal(parse(hexFor(['CubeOrangePlus'])).detectedTarget,'cube-orange-plus');
assert.throws(()=>parse(hexFor(['Pixhawk6X','MatekH743'])),/Conflicting board target markers/);

const code=read('js/configurator/configurator.js');
assert.ok(code.includes(`'tbs-lucid-h7-wing','${ID}'].includes(id)`),'the configurator lets the board be selected');
assert.ok(code.includes(`{id:'${ID}',name:'Holybro Pixhawk 6X Pro',status:'planned'}`),'offline board list');
assert.ok(read('js/configurator/quick-setup.js').includes(`['${ID}','Holybro Pixhawk 6X Pro']`),'quick setup board list');
assert.ok(read('js/site/firmware-catalog.js').includes(`'${ID}'`),'the published catalogue accepts its builds');
assert.ok(read('firmware-gateway/src/index.js').includes(`'${ID}'`),'the PIN gateway serves its builds (deploy the worker again)');
const tool=read('tools/r2_publish_release.cjs');
assert.ok(tool.includes(`px6pro:{board_id:'${ID}'`)&&tool.includes("'4.1':'4.7.3'"),'R2 publishing tool knows the board and the 4.1 base');
assert.deepEqual(fs.readdirSync('Firmware/Holybro Pixhawk 6X Pro').filter(n=>/\.hex$/i.test(n)),[],'no HEX in the public repository');
console.log('PASS: Holybro Pixhawk 6X Pro in preparation: catalogue, manifest, DFU marker and texts, configurator, quick setup, catalogue, gateway, R2 tool.');
