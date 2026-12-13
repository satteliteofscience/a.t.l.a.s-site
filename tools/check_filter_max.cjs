'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const read=f=>fs.readFileSync(f,'utf8');
const page=read('sitl-filter-max.html');
const landing=read('index.html');
assert.equal(landing.split('href="sitl-filter-max.html"').length,2);
const pair=landing.match(/<div class="r40-featured">([\s\S]*?)<\/div>/)[1];
assert.ok(pair.includes('href="sitl-filter-max.html"') && pair.includes('id="r40Boom" href="#downloads"'));
assert.ok(!/<a[^>]*\bhidden\b/.test(pair) && !read('js/site/app.js').includes('boom.hidden'));
for(const f of ['css/filter-max.css?v=2','js/site/filter-max.js?v=3','css/replay72.css?v=1','js/site/replay72.js?v=2','data/sitl/filter-max.csv','data/sitl/filter-max.json','css/hour72.css?v=1','js/site/hour72.js?v=1']){
  assert.ok(page.includes('"'+f+'"') && fs.existsSync(f.split('?')[0]),f);
}
const summary=JSON.parse(read('data/sitl/filter-max.json'));
const [header,...lines]=read('data/sitl/filter-max.csv').trim().split(/\r?\n/).map(l=>l.split(','));
const rows=lines.map(row=>{
  assert.equal(row.length,header.length);
  return Object.fromEntries(header.map((h,i)=>[h,row[i]]));
});
assert.equal(rows.length,147);
assert.equal(new Set(rows.map(r=>[r.profile,r.repeat,r.estimator].join('/'))).size,21);
const med=values=>[...values].sort((a,b)=>a-b)[1];
const matches=(a,b)=>assert.ok(Math.abs(a-b)<0.000051,a+' vs '+b);
for(const name of ['noaid','gps','dcm','original']){
  const d=summary[name];
  assert.equal(d.curve.length,39);
  assert.ok(d.curve.every(Number.isFinite));
  for(const key of ['calm','wind','banks','right','left','spin','final',...(name==='original'?[]:['extended'])]){
    const stats=d[key], extended=key==='extended';
    const subset=rows.filter(r=>r.estimator===name && r.profile===(extended?'extended':'r') && r.phase===(extended?'spin':key));
    assert.deepEqual(subset.map(r=>r.repeat).sort(),['1','2','3']);
    for(const [k,col] of Object.entries({tilt:'tilt_RMS_deg',peak:'peak_deg',pos:'position_RMS_m',wind:'wind_speed_m_s',after:'RMS_20_30s_deg'})){
      const nums=subset.filter(r=>r[col]!=='').map(r=>Number(r[col]));
      if(nums.length===0){assert.ok(stats[k]==null);continue;}
      assert.equal(nums.length,3);
      matches(stats[k],med(nums));
      if(k==='tilt'){matches(stats.lo,Math.min(...nums));matches(stats.hi,Math.max(...nums));}
    }
    if(['banks','right','left','spin','extended'].includes(key)){
      const times=subset.map(r=>r.first_2s_below_2deg_s===''?Infinity:Number(r.first_2s_below_2deg_s));
      assert.equal(stats.hits,times.filter(Number.isFinite).length);
      if(stats.hits<2)assert.equal(stats.rec,null);else matches(stats.rec,med(times));
      assert.equal(stats.trace.length,60);
      assert.ok(stats.trace.every(v=>Number.isFinite(v)&&v>=0));
    }
  }
}
console.log('PASS 21 SITL runs, 147 phase records, summary metrics, charts and links');
