'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=p=>fs.readFileSync(p,'utf8');
const get=(p,name)=>{const sandbox={window:{}};vm.runInNewContext(read(p),sandbox);return sandbox.window[name];};
const faq=get('data/faq-20.js','AtlasFaq20').find(x=>x.id==='bias-handoff-40');
const param=Object.values(get('data/noaid-parameters.js','AtlasNoaidParameters')).flat().find(a=>a[0]==='NOAID_VMODEL');
const change=get('data/changelog/4.0.js','AtlasRelease40');
for(const [i,lang] of ['ru','uk','en'].entries()){
  assert.ok(/XKF2\.AX/.test(faq[lang][1]),lang+': the FAQ names the log fields');
  for(const text of [faq[lang][1],param[2+i],change.revisionNotice[lang]]){
    assert.ok(text.includes('SITL')&&text.includes('NoAID')&&[/не сбрасывайте/i,/не скидайте/i,/do not reset/i][i].test(text),lang+': the bias note says what not to do');
  }
}
const html=read('sitl-filter-max.html');
assert.ok(html.includes('href="#hour"')&&html.includes('href="#rapid"')&&html.includes('href="#short"'));
let pairs=0,windows=0;
for(const repeat of [1,2]){
  const dir='data/sitl/hour72/run'+repeat+'/';
  const series=JSON.parse(read(dir+'series.json'));
  const [head,...rows]=read(dir+'windows.csv').trim().split(/\r?\n/).map(line=>line.split(','));
  assert.equal(rows.length,66);
  for(const name of ['noaid','gps','dcm']){
    const f=series[name],bytes=Buffer.concat([0,1].map(n=>fs.readFileSync(dir+name+'-'+n+'.dat')));
    assert.equal(f.count*28,bytes.length);
    const frames=[];
    for(let i=0;i<bytes.length;i+=28){
      const t=bytes.readUInt32LE(i),r=Math.PI/18000;
      const a=r*bytes.readInt16LE(i+6),b=r*bytes.readInt16LE(i+10);
      const dr=r*(bytes.readInt16LE(i+4)-bytes.readInt16LE(i+8));
      const angle=Math.acos(Math.min(1,Math.max(-1,Math.sin(a)*Math.sin(b)+Math.cos(a)*Math.cos(b)*Math.cos(dr))))*180/Math.PI;
      const measured=bytes.readUInt32LE(i+24)/1000;
      assert.ok(Math.abs(angle-measured)<.016);
      if(i)assert.ok(t>frames.at(-1).t && t-frames.at(-1).t<=401);
      frames.push({t,measured});pairs++;
    }
    assert.deepEqual(f.phases.hour,[0,3600000]);
    assert.ok(f.phases.rapid[0]>=3600000&&frames.at(-1).t>f.phases.rapid[1]+90000*repeat);
    assert.equal(f.learning,0);
    assert.equal(f.rolls.length,4);
    assert.equal(f.stats.hour.trace.length,720);
    assert.equal(f.stats.hour.pos===null,name==='dcm');
    for(const [stage,[start,end]] of Object.entries(f.phases)){
      const row=rows.find(a=>a[0]===name&&a[1]===stage),m=f.stats[stage];
      assert.equal(Number(row[head.indexOf('tilt_rms_deg')]),m.tilt);
      assert.equal(Number(row[head.indexOf('samples')]),m.n);
      if(stage==='hour'){assert.equal(m.n,90000);continue;}
      assert.equal(m.trace.length,stage==='rapid'?180*repeat:60);
      const values=frames.filter(x=>x.t>=start&&x.t<end);
      assert.equal(values.length,m.n);
      const rms=Math.sqrt(values.reduce((s,x)=>s+x.measured**2,0)/values.length);
      assert.ok(Math.abs(rms-m.tilt)<.00056,name+stage);
      const tail=frames.filter(x=>x.t>=end&&x.t<end+m.trace.length*500);
      for(let n=0;n<m.trace.length;n++){
        const sample=tail.filter(s=>Math.floor((s.t-end)/500)===n);
        const value=Math.sqrt(sample.reduce((s,x)=>s+x.measured**2,0)/sample.length);
        assert.ok(Math.abs(value-m.trace[n])<.00056);
      }
      windows++;
    }
  }
}
console.log('PASS 6 hour records, '+pairs+' playback pairs, '+windows+' manoeuvre windows, 3 localized notices');
