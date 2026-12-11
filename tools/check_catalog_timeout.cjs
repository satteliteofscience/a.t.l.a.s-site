'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const original=JSON.parse(fs.readFileSync('data/releases.json','utf8'));
async function stalled(stage){
 const timers=new Map();let timerId=0,requests=0,healthy=false;
 const entry={board_id:'cube-orange-plus',secure_id:'catalogue-label-test',channel:'release',version:'9.9',filename:'catalogue-label-test.hex',sha256:'a'.repeat(64),bytes:42,label:'ATLAS \u0412\u00b7 test \u00c2\u00b7 release'};
 const window={},ctx={window,document:{baseURI:'https://example.test/'},URL,AbortController,
  setTimeout:(fn,ms)=>{assert.equal(ms,8000);timers.set(++timerId,fn);return timerId;},clearTimeout:id=>timers.delete(id),
  fetch:async(url,options)=>{requests++;const endpoint=String(url),config=endpoint.includes('firmware-access.json');
   if(!healthy&&((stage==='config'&&config)||(stage==='gateway'&&!config)))return new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>reject(new Error('aborted')),{once:true}));
   return {ok:true,json:async()=>config?{enabled:true,gateway_url:'https://gateway.test/'}:{schema:1,builds:[entry],apps:[]}};
  }};
 vm.runInNewContext(fs.readFileSync('js/site/firmware-catalog.js','utf8'),ctx);
 const api=window.AtlasFirmwareCatalog;
 const merged=api.mergeSiteCatalog(original),apps=api.apps();
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(timers.size,1,'concurrent cards share one deadline');
 for(const fn of [...timers.values()])fn();
 const result=await merged;assert.equal((await apps).length,0);
 assert.equal(JSON.stringify(result.boards),JSON.stringify(original.boards),'timeout retains all bundled firmware cards');
 assert.equal(timers.size,0,'deadline is cleaned up');
 const before=requests;healthy=true;await api.apps();assert.ok(requests>before,'timed-out catalogue is retried');
 const files=await api.boardFiles('cube-orange-plus',[]);assert.equal(files[0].label,'ATLAS · test · release');assert.equal(files[0].sha256,entry.sha256);assert.equal(files[0].secure_id,entry.secure_id);
 const after=requests;await api.apps();assert.equal(requests,after,'successful response is reused');
 assert.equal(timers.size,0);
}
(async()=>{await stalled('config');await stalled('gateway');console.log('PASS: stalled config/catalogue deadlines, shared requests, bundled fallback, cleanup and recovery.');})().catch(error=>{console.error(error);process.exitCode=1;});
