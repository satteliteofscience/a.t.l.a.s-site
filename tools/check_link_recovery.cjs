/* The link after a short loss of the controller, and a large parameter list, without pressing buttons. AI-assisted.
 * - parameter repair waits while there is no HEARTBEAT (no tries used up) and goes on when it is back
 * - an incomplete list is continued by itself in calmer rounds while each brings something new, at most four
 * - disconnect() ends even when close() of a lost port never settles, so the next Connect is not blocked
 * - USB lost without the operator: the same board (USB vendor/product) is opened again by itself, another board is not;
 *   after two minutes it gives up and says so
 */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const js=fs.readFileSync('js/configurator/configurator.js','utf8').replace(/\r\n/g,'\n');
function extract(start,end){
 const a=js.indexOf(start),b=js.indexOf(end,a+start.length);
 assert.ok(a>=0&&b>a,'expected source markers: '+start);
 return js.slice(a,b);
}
const paramSource=extract('function stopParamRepair(){','function renderAhrsFilter(');
const linkSource=extract('function settleWithin(','async function transmit(')+extract('function armAutoReconnect(','const readTwoLex=');

function paramWorld(){
 let now=100000;const timers=[],requests=[],toasts=[];
 const state={connected:true,sysid:1,compid:1,lastHeartbeat:now,paramCount:6,paramLoading:true,params:new Map(),transport:'usb'};
 const x={seen:new Set([0,1,2]),attempts:new Map(),lastRequested:new Map(),phase:'receiving',started:now-20000,lastNew:now-10000,
  lastListRequest:now,listRetries:0,requests:0,repairBusy:false};
 state.paramTransfer=x;
 const context={state,Date:{now:()=>now},setInterval:()=>7,clearInterval(){},setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length;},
  showProgress(){},renderParams(){},renderBasic(){},scheduleParameterRerender(){},prepareImported(){},requestBridgeMissingStreams(){},
  window:{dispatchEvent(){}},CustomEvent:function(name,init){this.name=name;this.detail=init.detail;},
  toast:(m,e)=>toasts.push([m,!!e]),tr:k=>k,pl:k=>k,M:{paramList:()=>'list',paramReadByIndex:(_s,_c,i)=>i},
  transmit:async(id,payload)=>{requests.push([id,payload]);},
  startParamLoad(){context.resumed=(context.resumed||0)+1;state.paramLoading=true;x.phase='repair';x.attempts.clear();x.lastRequested.clear();x.lastNew=now-5000;}
 };
 vm.runInNewContext(paramSource,context);
 return {context,state,x,timers,requests,toasts,advance:ms=>{now+=ms;},now:()=>now,setHeartbeat:()=>{state.lastHeartbeat=now;}};
}

(async()=>{
 // 1. no HEARTBEAT: nothing asked, nothing used up; back: the missing ones are asked
 {
  const w=paramWorld();
  w.advance(4000);                                         // heartbeat 4 s old
  await w.context.recoverMissingParams();
  assert.equal(w.requests.length,0,'no requests while the link is down');
  assert.equal(w.x.paused,true,'the transfer says it waits for the link');
  assert.equal(w.x.attempts.size,0,'no tries used up while the link is down');
  w.advance(20000);await w.context.recoverMissingParams();
  assert.equal(w.requests.length,0,'still none after 20 s without HEARTBEAT');
  w.setHeartbeat();w.advance(500);await w.context.recoverMissingParams();
  assert.equal(w.x.paused,false,'link back: no longer waiting');
  assert.equal(w.requests.length,0,'the stream first gets time to settle');
  w.setHeartbeat();w.advance(3500);w.setHeartbeat();await w.context.recoverMissingParams();
  assert.deepEqual(w.requests.map(r=>r[1]),[3,4,5],'then exactly the missing indices are asked');
 }
 // 2. an incomplete list is continued by itself, calmer, while each round brings something
 {
  const w=paramWorld();
  w.context.finishParamTransfer(false);
  assert.equal(w.x.phase,'partial');
  assert.equal(w.timers.length,1,'a new round is planned');
  assert.equal(w.toasts.at(-1)[1],false,'said as information, not as an error');
  assert.match(w.toasts.at(-1)[0],/^autoResume/);
  w.timers.shift().fn();
  assert.equal(w.context.resumed,1,'the round starts by itself');
  // the calmer round: at most 6 requests at a time
  w.state.paramCount=40;w.x.lastNew=w.now()-5000;w.setHeartbeat();
  await w.context.recoverMissingParams();
  assert.equal(w.requests.length,6,'later rounds ask half as many at once');
  w.x.seen.add(5);w.context.finishParamTransfer(false);      // it brought something: another round
  assert.equal(w.timers.length,1);w.timers.shift().fn();
  w.context.finishParamTransfer(false);                      // nothing new this time: stop and say so
  assert.equal(w.timers.length,0,'a round that brings nothing ends it');
  assert.equal(w.toasts.at(-1)[1],true,'the incomplete list is then reported');
  // at most four rounds
  const v=paramWorld();
  for(let i=0;i<6;i++){v.state.paramLoading=true;v.x.seen.add(10+i);v.context.finishParamTransfer(false);}
  assert.equal(v.timers.length,4,'never more than four rounds');
  // link down at the end: no automatic round
  const d=paramWorld();d.advance(5000);d.context.finishParamTransfer(false);
  assert.equal(d.timers.length,0,'no round without a live HEARTBEAT');
 }
 // 3. teardown with a port whose close() never settles; 4. automatic reconnection
 {
  let opened=[],infoOf=new Map(),getPorts=[];
  const toasts=[],logs=[];
  const listeners={};
  const state={transport:'usb',connected:true,port:null,reader:null,params:new Map(),statusTextAssembler:{reset(){}},txPromise:Promise.resolve(),
   telemetry:{}};
  const navigator={serial:{getPorts:async()=>getPorts}};
  const context={state,lang:'uk',navigator,Date,setTimeout,clearTimeout,setInterval:(fn,ms)=>{context.poll=fn;return 9;},clearInterval(){context.poll=null;},
   console,Promise,Error,
   toast:(m,e)=>toasts.push([m,!!e]),log:m=>logs.push(m),tr:k=>k,stopParamRepair(){},updateConnectionUI(){},renderBasic(){},renderParams(){},updateTelemetryUI(){},
   window:{dispatchEvent(){}},Event:function(n){this.name=n;},
   openSerial:async(port,automatic)=>{opened.push([port,automatic]);if(port.fails)return false;state.connected=true;state.port=port;state.transport='usb';return true;}
  };
  vm.runInNewContext('let txGeneration=0;let closingConnection=false;\n'+linkSource+'\nthis.isClosing=()=>closingConnection;',context);
  const hanging={close:()=>new Promise(()=>{}),getInfo:()=>({usbVendorId:0x1209,usbProductId:0x5740})};
  state.port=hanging;state.lastSerial={port:hanging,info:hanging.getInfo()};
  const t0=Date.now();
  await context.disconnect(true);
  assert.ok(Date.now()-t0<3000,'disconnect() ends although close() never settles');
  assert.equal(context.isClosing(),false,'Connect is not blocked afterwards');
  assert.ok(state.autoReconnect,'USB lost without the operator: waiting for the board');
  assert.match(toasts.at(-1)[0],/USB втрачено/);
  // another board appears: not taken
  getPorts=[{getInfo:()=>({usbVendorId:0x0483,usbProductId:0x5740})}];
  state.connected=false;state.connecting=false;
  await context.tryAutoReconnect(null);
  assert.equal(opened.length,0,'a different board is not opened');
  // the same board, first still booting (open fails), then ready
  const same1={fails:true,getInfo:()=>({usbVendorId:0x1209,usbProductId:0x5740})};
  getPorts=[same1];
  await context.tryAutoReconnect(null);
  assert.equal(opened.length,1);assert.ok(state.autoReconnect,'a failed open keeps waiting');
  const same2={close:async()=>{},getInfo:()=>({usbVendorId:0x1209,usbProductId:0x5740})};
  await context.tryAutoReconnect(same2);
  assert.equal(opened.at(-1)[0],same2);assert.equal(opened.at(-1)[1],true,'opened as an automatic reconnection');
  assert.equal(state.autoReconnect,null,'done waiting');
  assert.match(toasts.at(-1)[0],/перепідключено/);
  // the operator's own disconnect does not arm it
  await context.disconnect(false);
  assert.equal(state.autoReconnect??null,null,'no automatic reconnection after the operator disconnects');
  // gives up after two minutes
  state.transport='usb';state.lastSerial={port:same2,info:same2.getInfo()};state.port=same2;same2.close=async()=>{};state.connected=true;
  await context.disconnect(true);
  state.connected=false;state.autoReconnect.until=Date.now()-1;
  await context.tryAutoReconnect(null);
  assert.equal(state.autoReconnect,null);assert.equal(toasts.at(-1)[1],true,'giving up is said as a warning');
 }
 // wiring
 assert.match(js,/navigator\.serial\?\.addEventListener\('connect'/,'the connect event of the browser is used');
 assert.match(js,/finally\{if\(active\(\)\)disconnect\(true\)/,'a lost read loop counts as a loss, not as the operator');
 assert.match(js,/recovered=state\.heartbeatStale\|\|\(!first&&gap>2500\)/,'a restart shorter than the stale timeout is noticed');
 assert.match(js,/if\(!active\(\)\|\|!port\.readable\|\|port\.readable===readable\)throw err;/,'a non-fatal read error reads on');
 console.log('PASS: repair waits for the link, incomplete lists continue by themselves (≤4 calmer rounds), teardown always ends, the same USB board reconnects by itself and gives up after 2 min.');
})().catch(e=>{console.error(e);process.exitCode=1;});
