'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const dir='data/sitl/replay72/';
const meta=JSON.parse(fs.readFileSync(dir+'index.json','utf8'));
const [header,...lines]=fs.readFileSync('data/sitl/filter-max.csv','utf8').trim().split(/\r?\n/).map(line=>line.split(','));
const rows=lines.map(line=>Object.fromEntries(header.map((name,i)=>[name,line[i]])));
const page=fs.readFileSync('sitl-filter-max.html','utf8'),js=fs.readFileSync('js/site/replay72.js','utf8');
for(const id of new Set([...js.matchAll(/\$\('([^']+)'\)/g)].map(m=>m[1])))assert.ok(page.includes('id="'+id+'"'),id);
assert.equal(meta.version,1);
let count=0,phases=0;
for(const profile of ['r','extended']){
  for(const repeat of [1,2,3]){
    const name=profile+repeat,packet=fs.readFileSync(dir+name+'.dat');
    let pos=0;
    for(const estimator of ['noaid','gps','dcm']){
      const header=meta.runs[name][estimator],frames=[];
      assert.ok(header.count>9000 && header.count<11000);
      for(let i=0;i<header.count;i++){
        const t=packet.readUInt16LE(pos)*10;
        if(i===0)assert.equal(t,0);
        else assert.ok(t>frames[i-1].t && t-frames[i-1].t<=80);
        const rad=Math.PI/18000;
        const a=packet.readInt16LE(pos+4)*rad,b=packet.readInt16LE(pos+8)*rad;
        const diff=(packet.readInt16LE(pos+2)-packet.readInt16LE(pos+6))*rad;
        const dot=Math.cos(a)*Math.cos(b)*Math.cos(diff)+Math.sin(a)*Math.sin(b);
        const tilt=Math.acos(Math.min(1,Math.max(-1,dot)))*180/Math.PI;
        const reported=packet.readUInt16LE(pos+18)/1000;
        assert.ok(Math.abs(tilt-reported)<.016,'angle derived from ATT and SIM must match recorded tilt');
        const east=packet.readInt16LE(pos+12),north=packet.readInt16LE(pos+14);
        if(i===0)assert.ok(east===0 && north===0);
        else assert.ok(Math.hypot(east-frames[i-1].east,north-frames[i-1].north)<12,'track discontinuity');
        frames.push({t,reported,east,north});pos+=20;count++;
      }
      for(const phase of ['banks','right','left','spin']){
        const [start,end]=header.phases[phase];
        assert.ok(start>1500 && end>start && frames.at(-1).t>=end+30000);
        const row=rows.find(r=>r.profile===profile && Number(r.repeat)===repeat && r.estimator===estimator && r.phase===phase);
        const during=frames.filter(f=>f.t>=start && f.t<end);
        const rms=seq=>Math.sqrt(seq.reduce((sum,x)=>sum+x.reported*x.reported,0)/seq.length);
        assert.equal(during.length,Number(row.samples));
        assert.ok(Math.abs(rms(during)-Number(row.tilt_RMS_deg))<.00051, name+estimator+phase);
        assert.ok(Math.abs(rms(frames.filter(f=>f.t>=end+20000 && f.t<end+30000))-Number(row.RMS_20_30s_deg))<.00051, phase+' recovery');
        phases++;
      }
    }
    assert.equal(pos,packet.length);
  }
}
console.log('PASS 18 SITL replays, '+count+' matched frames, '+phases+' phase windows and recovery intervals');
