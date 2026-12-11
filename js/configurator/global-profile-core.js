/* EKF3 G.L.O.B.A.L. activation profile: the validated parameter set, status and diff. No MAVLink and no aircraft outputs here.
 * The values are the EKF3 block of atlas.param shipped with the 2.0 firmware (flown in the one-hour SITL test, see sitl-demo-global.html).
 * Firmware 2.2 adds the two station-correction parameters (EK3_MAV_POS, EK3_MAV_HGT, both 1). A board whose firmware lacks them is
 * diffed and written without them, so the profile keeps working on 2.0 and 2.1.
 * Firmware 4.0 adds NOAID_VMODEL and NOAID_TILT_REC (both 1); missing parameters are skipped in the same way. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasGlobalCore=api;})(globalThis,()=>{
 'use strict';
 const GPS_SKIP_PARAM='ARMING_SKIPCHK';
 const GPS_SKIP_MASK=(1<<3)|(1<<12);
 const isMask=value=>Number.isInteger(value)&&value>=-2147483648&&value<=2147483647;
 const OPTIONS=Object.freeze(['EK3_NOAID_POS','EK3_NOAID_GPS','EK3_NOAID_AUTO']);
 /** Firmware 2.2: the operator correction from the station (the EKF3 correction button) and the height tie to HOME on the ground. */
 const CORRECTION=Object.freeze(['EK3_MAV_POS','EK3_MAV_HGT']);
 const RECOVERY=Object.freeze(['NOAID_VMODEL','NOAID_TILT_REC']);
 // Order matters: the source sets and AHRS first, the three options last, so an interrupted write never leaves NOAID_AUTO on without a GPS source set.
 // The two correction parameters only act while EK3_NOAID_POS is on, so they come before the options as well.
 const PROFILE=Object.freeze([
  ['EK3_SRC2_POSXY',3],['EK3_SRC2_POSZ',1],['EK3_SRC2_VELXY',3],['EK3_SRC2_VELZ',3],['EK3_SRC2_YAW',1],
  ['EK3_SRC1_POSXY',0],['EK3_SRC1_POSZ',1],['EK3_SRC1_VELXY',0],['EK3_SRC1_VELZ',0],['EK3_SRC1_YAW',1],
  ['AHRS_EKF_TYPE',3],['AHRS_GPS_USE',1],['EK3_NOAID_M_NSE',5],
  ['EK3_MAV_POS',1],['EK3_MAV_HGT',1],
  ['NOAID_VMODEL',1],['NOAID_TILT_REC',1],
  ['EK3_NOAID_POS',1],['EK3_NOAID_GPS',1],['EK3_NOAID_AUTO',1]
 ].map(Object.freeze));
 const specs=Object.freeze({
  NOAID_VMODEL:[0,1],NOAID_TILT_REC:[0,1],
  EK3_NOAID_POS:[0,1],EK3_NOAID_GPS:[0,1],EK3_NOAID_AUTO:[0,1],EK3_MAV_POS:[0,1],EK3_MAV_HGT:[0,1],EK3_NOAID_M_NSE:[0.5,50],AHRS_EKF_TYPE:[0,3],AHRS_GPS_USE:[0,1],
  EK3_SRC1_POSXY:[0,6],EK3_SRC1_POSZ:[0,3],EK3_SRC1_VELXY:[0,6],EK3_SRC1_VELZ:[0,6],EK3_SRC1_YAW:[0,8],
  EK3_SRC2_POSXY:[0,6],EK3_SRC2_POSZ:[0,3],EK3_SRC2_VELXY:[0,6],EK3_SRC2_VELZ:[0,6],EK3_SRC2_YAW:[0,8]
 });
 const valid=(name,value)=>{
  if(name===GPS_SKIP_PARAM)return isMask(value)&&Math.fround(value)===value&&(value&GPS_SKIP_MASK)===GPS_SKIP_MASK;
  const s=specs[name];
  return !!s&&Number.isFinite(value)&&value>=s[0]&&value<=s[1]&&(name==='EK3_NOAID_M_NSE'||Number.isInteger(value));
 };
 function gpsSkipTarget(current){
  if(!isMask(current))return null;
  const target=current|GPS_SKIP_MASK;
  return valid(GPS_SKIP_PARAM,target)?target:null;
 }
 const value=(params,name)=>{const p=params.get(name);return p&&Number.isFinite(p.value)?p.value:null;};
 /** Firmware 2.0 has the three new options; older firmware does not. */
 function supported(params){return OPTIONS.every(name=>params.has(name));}
 /** Parameters that differ from the profile: [{name, current, target}] (parameters missing on the board are skipped). */
 function diff(params,profile=PROFILE){return profile.filter(([name])=>params.has(name)).map(([name,target])=>({name,current:value(params,name),target})).filter(x=>x.current!==x.target);}
 /** 'unsupported' | 'active' | 'off' | 'partial'. 'active' = the whole profile is in place; 'off' = the three options are 0. */
 function status(params){
  if(!supported(params))return {state:'unsupported',changes:[]};
  const changes=diff(params);
  if(!changes.length)return {state:'active',changes};
  if(OPTIONS.every(name=>value(params,name)===0))return {state:'off',changes};
  return {state:'partial',changes};
 }
 /** The updates that switch the three options off (EK3_NOAID_AUTO first), nothing else is touched. */
 const disableUpdates=()=>Object.fromEntries(['EK3_NOAID_AUTO','EK3_NOAID_GPS','EK3_NOAID_POS'].map(name=>[name,0]));
 const applyUpdates=params=>Object.fromEntries(diff(params).map(({name,target})=>[name,target]));
 return Object.freeze({OPTIONS,CORRECTION,RECOVERY,PROFILE,GPS_SKIP_PARAM,gpsSkipTarget,specs,valid,supported,diff,status,disableUpdates,applyUpdates});
});
