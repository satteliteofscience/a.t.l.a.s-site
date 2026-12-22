/* NoAID protection of firmware 4.1 on the main screen: the bits of NOAID_PROT, the recommended profile and the behaviour of 4.0. No MAVLink and no aircraft outputs here.
 * Recommended is 44 (4 + 8 + 32), which is the default of the firmware too: only the protections that never triggered falsely in the tests and do not change an ordinary flight. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasNoaidProtect=api;})(globalThis,()=>{
 'use strict';
 const freeze=p=>Object.freeze({...p,params:Object.freeze(p.params.map(Object.freeze))});
 const RECOMMENDED=44;
 // rec: part of the recommended profile; lab: only for tests in the simulator
 const BITS=Object.freeze([
  {bit:4,id:'imu',rec:true},{bit:8,id:'frozen',rec:true},{bit:32,id:'pitot',rec:true},{bit:2,id:'baro',rec:false},{bit:16,id:'trim',rec:false},{bit:1,id:'compass',rec:false}
 ].map(Object.freeze));
 const PRESETS=Object.freeze([
  {id:'recommended',params:[['NOAID_PROT',RECOMMENDED],['NOAID_SPDEST',1],['NOAID_PWATCH',7],['NOAID_MWATCH',0],['NOAID_TRIM_THR',0],['NOAID_TRIM_PTCH',0]]},
  {id:'off',params:[['NOAID_PROT',0],['NOAID_SPDEST',0],['NOAID_MWATCH',0]]}
 ].map(freeze));
 // [low, high, integer]: the only parameters this card may write
 const specs=Object.freeze({NOAID_PROT:[0,63,true],NOAID_SPDEST:[0,1,true],NOAID_PWATCH:[0,31,true],NOAID_MWATCH:[0,1,true],NOAID_TRIM_THR:[0,100,false],NOAID_TRIM_PTCH:[-5,5,false]});
 const NAMES=Object.freeze(Object.keys(specs));
 /** Shown next to the buttons; TRIM_THROTTLE is only shown: without a Pitot tube the aircraft flies on it until the speed model has learnt. */
 const INFO=Object.freeze([...NAMES,'TRIM_THROTTLE']);
 const valid=(name,value)=>{const s=specs[name];return !!s&&typeof value==='number'&&Number.isFinite(value)&&value>=s[0]&&value<=s[1]&&(!s[2]||Number.isInteger(value));};
 const value=(params,name)=>{const p=params.get(name);return p&&Number.isFinite(p.value)?p.value:null;};
 const same=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<=1e-4*Math.max(1,Math.abs(b));
 const preset=id=>PRESETS.find(p=>p.id===id)||null;
 const supported=params=>params.has('NOAID_PROT');
 const target=(name)=>{const x=PRESETS[0].params.find(([n])=>n===name);return x?x[1]:null;};
 const diff=(params,p)=>p.params.filter(([n])=>params.has(n)).filter(([n,t])=>!same(value(params,n),t));
 /** 'unsupported' (firmware before 4.1) | 'recommended' | 'off' | 'custom' */
 function status(params){
  if(!supported(params))return 'unsupported';
  const hit=PRESETS.find(p=>!diff(params,p).length);
  return hit?hit.id:'custom';
 }
 /** The writes [[name, value], ...] that bring the board to the preset: only what differs, the mask last. */
 function plan(params,id){
  const p=preset(id);if(!p)throw Error('Unknown preset: '+id);
  const changed=diff(params,p);
  return [...changed.filter(([n])=>n!=='NOAID_PROT'),...changed.filter(([n])=>n==='NOAID_PROT')].map(([n,v])=>[n,v]);
 }
 /** One write of the mask put together from the check boxes. */
 function maskPlan(params,mask){
  if(!valid('NOAID_PROT',mask))throw Error('Invalid NOAID_PROT: '+mask);
  return same(value(params,'NOAID_PROT'),mask)?[]:[['NOAID_PROT',mask]];
 }
 const toggle=(mask,bit,on)=>on?mask|bit:mask&~bit;
 /** The barometer check rejects the height, and only the reserve mode can fly without it: 2 without 16 lost height in the tests. */
 const risky=mask=>(mask&2)!==0&&(mask&16)===0;
 const sum=mask=>{const list=[1,2,4,8,16,32].filter(b=>mask&b);return list.length>1?`${mask} (${list.join(' + ')})`:String(mask);};
 return Object.freeze({RECOMMENDED,BITS,PRESETS,NAMES,INFO,specs,valid,value,preset,supported,target,status,plan,maskPlan,toggle,risky,sum});
});
