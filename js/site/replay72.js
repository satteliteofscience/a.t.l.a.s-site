(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const ids=['noaid','gps','dcm'], titles=['NoAID','EKF3 GPS','DCM'];
  const colors=['#a8e58c','#82cafd','#f6ad73'], gold='#ffda7b';
  const text={
    title:['Авиагоризонт и маршрут','Авіагоризонт і маршрут','Horizon and flight path'],
    run:['Повтор','Повтор','Run'],
    map:['Карта','Мапа','Map'],
    overview:['Весь маршрут','Увесь маршрут','Full track'],
    segment:['Участок','Ділянка','Segment'],
    height:['Высота','Висота','Height'],
    distance:['Путь','Шлях','Travelled'],
    ref:['Эталон SIM','Еталон SIM','SIM reference'],
    att:['Горизонт фильтра','Горизонт фільтра','Filter horizon'],
    err:['Ошибка','Похибка','Tilt error'],
    roll:['Крен','Крен','Roll'],pitch:['Тангаж','Тангаж','Pitch'],
    zero:['К 0 с','До 0 с','Go to 0 s'],
    banks:['Крен','Крен','Banks'],right:['Бочка →','Бочка →','Roll →'],
    left:['Бочка ←','Бочка ←','Roll ←'],spin:['Вращение','Обертання','Rotation'],
    wind:['Ветер','Вітер','Wind'],
    speed:['Скорость повтора','Швидкість повтору','Playback speed'],
    all:['Весь полёт','Увесь політ','Full flight'],
    replay:['С начала','Спочатку','Restart'],
    play:['Старт','Старт','Play'],pause:['Пауза','Пауза','Pause'],
    s:['с','с','s'],m:['м','м','m'],km:['км','км','km'],
    loading:['Загружаю кадры SITL…','Завантажую кадри SITL…','Loading SITL frames…'],
    failure:['Запись не загрузилась. Сводные таблицы и графики доступны ниже.','Запис не завантажився. Зведені таблиці й графіки доступні нижче.','Replay unavailable. Summary tables and charts are still available below.'],
    retry:['Повторить загрузку','Завантажити знову','Try again'],
    before:['До манёвра','Перед маневром','Before manoeuvre'],
    during:['Манёвр','Маневр','Manoeuvre'],
    after:['Восстановление','Відновлення','Recovery'],
    later:['После манёвра','Після маневру','After manoeuvre'],
    start:['Старт','Старт','Start'],end:['Финиш','Фініш','Finish'],
    note:[
      'Здесь показан один повтор. Ноль на шкале — конец команды для каждого фильтра. Золотая линия показывает его оценку, белая пунктирная — горизонт модели. На карте показан путь выбранной модели по данным SIM относительно старта. Высота отсчитывается от старта. Весь полёт доступен в общем для трёх записей интервале. В карточках ниже — медианы трёх повторов.',
      'Тут показано один повтор. Нуль на шкалі — кінець команди для кожного фільтра. Золота лінія показує його оцінку, біла пунктирна — горизонт моделі. На мапі показано шлях обраної моделі за даними SIM відносно старту. Висоту відлічено від старту. Увесь політ доступний у спільному для трьох записів інтервалі. У картках нижче — медіани трьох повторів.',
      'This is one run. Zero marks command end for each filter. Gold shows its horizon estimate, dashed white the simulated horizon. The map uses the selected model’s SIM track and height relative to its start. Full flight playback covers the time shared by all three records. Cards below show medians across three runs.'
    ]
  };
  const labels=$('replay72').querySelectorAll('[data-r]');
  let lang=0,phase='',key='',request=0,active=0,wide=false;
  let flights=null,manifest=null,controller=null,seekFrom=0,seekTo=30,at=0;
  let playing=false,last=0,frame=0,bin=-1,scene=null,resize=0;
  let longRun=null;
  const hour=()=>!!longRun && phase==='hour';
  const recovery=()=>longRun?.duration||30;
  const t=k=>text[k][lang];
  const fmt=(v,n=1)=>lang===2?v.toFixed(n):v.toFixed(n).replace('.',',');
  const stamp=(v,d=1)=>(v>0?'+':'')+fmt(v,d)+' '+t('s');
  const length=v=>v>=1000?fmt(v/1000,2)+' '+t('km'):Math.round(v)+' '+t('m');
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const phaseKey=()=>phase==='extended'?'spin':phase;
  const windowOf=f=>hour()?[0,0]:f.meta.phases[phaseKey()];
  const offset=f=>(windowOf(f)[0]-windowOf(f)[1])/1000;
  const dials=titles.map((name,i)=>{
    const el=document.createElement('div');
    el.className='r-dial';el.style.setProperty('--accent',colors[i]);
    const tag=document.createElement('b'),can=document.createElement('canvas');
    const value=document.createElement('div'),caption=document.createElement('small');
    const angles=document.createElement('div');
    angles.className='r-angles';
    const roll=document.createElement('span'),pitch=document.createElement('span');
    angles.append(roll,pitch);
    tag.textContent=name;can.setAttribute('role','img');can.setAttribute('aria-label',name);
    value.className='r-err';el.append(tag,can,value,caption,angles);$('dials').append(el);
    return {can,value,caption,roll,pitch};
  });
  // Each frame is one real ATT + SIM pair. Find the closest sample, including small timestamp gaps.
  function near(f,time) {
    const target=time*100;
    let lo=0,hi=f.meta.count-1;
    while(lo<hi){const m=(lo+hi)>>1;if(f.raw[m*10]<target)lo=m+1;else hi=m;}
    if(lo>0 && target-f.raw[(lo-1)*10]<f.raw[lo*10]-target)lo--;
    return lo;
  }
  function parse(buffer,info,longFormat=false){
    // LE 20-byte frame: time (10 ms), ATT roll/pitch and SIM roll/pitch/yaw (0.01°),
    // local east/north (m), height from start (dm), vertical separation (0.001°).
    const dv=new DataView(buffer);
    let pos=0;
    const list=ids.map(id=>{
      const meta=info[id],size=meta.count;
      const raw=new Int32Array(size*10),dist=new Float64Array(size);
      for(let i=0;i<size;i++){
        const k=i*10;
        if(longFormat){
          // Long records use milliseconds and signed 32-bit local coordinates.
          raw[k]=Math.round(dv.getUint32(pos,true)/10);
          for(let j=1;j<=5;j++)raw[k+j]=dv.getInt16(pos+2+2*j,true);
          raw[k+6]=dv.getInt32(pos+14,true);raw[k+7]=dv.getInt32(pos+18,true);
          raw[k+8]=dv.getInt16(pos+22,true);raw[k+9]=dv.getUint32(pos+24,true);pos+=28;
        }else{
          raw[k]=dv.getUint16(pos,true);
          for(let j=1;j<=8;j++)raw[k+j]=dv.getInt16(pos+2*j,true);
          raw[k+9]=dv.getUint16(pos+18,true);pos+=20;
        }
        if(i>0 && raw[k]<=raw[k-10])throw Error('Bad time series');
        // Integrate over several frames to limit accumulated grid-rounding error.
        const a=i-i%10;
        const prev=i===a?Math.max(0,i-10):a;
        dist[i]=dist[prev]+Math.hypot(raw[k+6]-raw[prev*10+6],raw[k+7]-raw[prev*10+7]);
      }
      return {meta,raw,dist,last:raw[(size-1)*10]/100};
    });
    if(pos!==buffer.byteLength)throw Error('Unexpected data length');
    return list;
  }
  function prep(canvas){
    const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(2.5,window.devicePixelRatio||1);
    if(w<2||h<2)return null;
    const width=Math.round(w*dpr),height=Math.round(h*dpr);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    const g=canvas.getContext('2d');
    g.setTransform(width/w,0,0,height/h,0,0);g.clearRect(0,0,w,h);
    return {g,w,h};
  }
  const rad=Math.PI/180;
  function line(g,x1,y1,x2,y2,col,weight=1){
    g.strokeStyle=col;g.lineWidth=weight;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
  }
  function dial(i,f,k){
    const el=dials[i],view=prep(el.can);
    if(!view)return;
    const {g,w,h}=view,a=f.raw;
    const roll=a[k+1]/100,pitch=a[k+2]/100;
    const simRoll=a[k+3]/100,simPitch=a[k+4]/100;
    const err=fmt(a[k+9]/1000,3)+'°';
    el.value.textContent=err;
    el.roll.textContent=fmt(roll)+'°';el.pitch.textContent=fmt(pitch)+'°';
    el.can.setAttribute('aria-label',titles[i]+' · '+t('roll')+' '+fmt(roll)+'° · '+t('pitch')+' '+fmt(pitch)+'° · '+t('err')+' '+err);
    g.save();g.translate(w/2,h/2);g.scale(w/200,h/200);
    g.beginPath();g.arc(0,0,96,0,2*Math.PI);g.fillStyle='#030b0b';g.fill();
    g.lineWidth=1.4;g.strokeStyle='#4b635a';g.stroke();
    g.beginPath();g.arc(0,0,90,0,Math.PI*2);g.clip();
    const ppd=2.1;
    g.save();g.rotate(-roll*rad);g.translate(0,pitch*ppd);
    const sky=g.createLinearGradient(0,-120,0,0);
    sky.addColorStop(0,'#15466d');sky.addColorStop(1,'#388fc5');
    const land=g.createLinearGradient(0,0,0,130);
    land.addColorStop(0,'#9b6141');land.addColorStop(1,'#452f22');
    g.fillStyle=sky;g.fillRect(-110,-310,220,310);
    g.fillStyle=land;g.fillRect(-110,0,220,310);
    g.fillStyle='#f3fafb';g.textAlign='center';g.textBaseline='middle';
    g.font='bold 10px Consolas,monospace';
    for(let d=-90;d<=90;d+=5){
      if(!d || Math.abs(d-pitch)>41)continue;
      const y=-d*ppd,len=d%10===0?19:9;
      line(g,-len,y,len,y,'#f4fafacc',1.15);
      if(len===19 && w>=125){
        g.fillText(String(Math.abs(d)),-29,y);g.fillText(String(Math.abs(d)),29,y);
      }
    }
    line(g,-105,0,105,0,'#392814',4.6);line(g,-105,0,105,0,gold,3.2);g.restore();
    g.save();g.rotate(-simRoll*rad);g.translate(0,simPitch*ppd);
    g.setLineDash([6,4]);line(g,-100,0,100,0,'#192021bb',3.5);line(g,-100,0,100,0,'#fff',1.9);g.restore();
    for(const d of [-60,-45,-30,-20,-10,0,10,20,30,45,60]){
      g.save();g.rotate(d*rad);line(g,0,-89,0,d%30===0?-78:-83,'#fff',d%30===0?2.5:1.4);g.restore();
    }
    g.save();g.rotate(-roll*rad);g.fillStyle=gold;g.beginPath();
    g.moveTo(0,-80);g.lineTo(-5,-70);g.lineTo(5,-70);g.fill();g.restore();
    g.lineJoin='round';g.lineCap='round';
    for(const [col,weight] of [['#05141b',6],['#fff7cf',2.5]]){
      g.strokeStyle=col;g.lineWidth=weight;g.beginPath();
      g.moveTo(-60,0);g.lineTo(-27,0);g.lineTo(-19,9);
      g.moveTo(60,0);g.lineTo(27,0);g.lineTo(19,9);
      g.moveTo(-3,0);g.lineTo(3,0);g.stroke();
    }
    g.restore();
  }
  function mapBase(view,f){
    const {w,h}=view,layer=document.createElement('canvas');
    layer.width=$('route').width;layer.height=$('route').height;
    const g=layer.getContext('2d');g.scale(layer.width/w,layer.height/h);
    const [from,to]=windowOf(f),all=wide||$('fullFlight').checked||hour();
    const a=all?0:near(f,to/1000+seekFrom),b=hour()?near(f,3600):all?f.meta.count-1:near(f,to/1000+seekTo);
    const raw=f.raw,first=near(f,from/1000),end=near(f,to/1000);
    let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
    for(let j=a;j<=b;j++){
      const e=raw[j*10+6],n=raw[j*10+7];
      xmin=Math.min(xmin,e);xmax=Math.max(xmax,e);ymin=Math.min(ymin,n);ymax=Math.max(ymax,n);
    }
    const scale=Math.min((w-74)/Math.max(1,xmax-xmin),(h-(all?100:62))/Math.max(1,ymax-ymin));
    const x=e=>w/2+(e-(xmin+xmax)/2)*scale,y=n=>h/2-(n-(ymin+ymax)/2)*scale;
    const east=j=>x(raw[j*10+6]),north=j=>y(raw[j*10+7]);
    const sizes=[5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000,100000];
    const step=sizes.find(v=>v*scale>=42)||100000;
    const bg=g.createRadialGradient(w/2,h/2,10,w/2,h/2,Math.max(w,h)*.65);
    bg.addColorStop(0,'#15312b');bg.addColorStop(1,'#0b1c1c');g.fillStyle=bg;g.fillRect(0,0,w,h);
    for(let i=-1;i<=w/(scale*step)+1;i++){
      const u=(x(0)%(step*scale)+step*scale)%(step*scale)+i*scale*step;
      line(g,u,0,u,h,'#2a483f');
    }
    for(let i=-1;i<=h/(scale*step)+1;i++){
      const v=(y(0)%(step*scale)+step*scale)%(step*scale)+i*scale*step;
      line(g,0,v,w,v,'#2a483f');
    }
    g.fillStyle='#d7e6d8';g.font='bold 11px Consolas,monospace';
    g.textAlign='center';g.fillText('N',w-18,16);
    g.beginPath();g.moveTo(w-18,20);g.lineTo(w-13,35);g.lineTo(w-18,32);g.lineTo(w-23,35);g.fill();
    const unit=sizes.filter(v=>v*scale<w*.25).pop()||step;
    const edge=14+unit*scale;
    line(g,14,h-12,edge,h-12,'#dbe6db',2);
    for(const u of [14,edge])line(g,u,h-16,u,h-11,'#dbe6db',1.5);
    g.textAlign='left';g.fillText(length(unit),14,h-20);
    g.textAlign='right';g.fillStyle='#b0c8b7';g.fillText('SIM  /  '+titles[active],w-12,h-12);
    function path(ctx,left,right,style,width){
      ctx.strokeStyle=style;ctx.lineWidth=width;ctx.lineJoin='round';ctx.beginPath();
      ctx.moveTo(east(left),north(left));
      for(let j=left+1;j<right;j+=all?7:1)ctx.lineTo(east(j),north(j));
      ctx.lineTo(east(right),north(right));ctx.stroke();
    }
    path(g,a,b,'#041511',5);g.setLineDash([4,4]);path(g,a,b,'#c8d7cf',1.6);g.setLineDash([]);
    path(g,first,end,'#ffda7b88',5);
    function mark(j,label,above){
      const u=east(j),v=north(j);
      g.beginPath();g.arc(u,v,4,0,2*Math.PI);g.fillStyle='#12261d';g.fill();
      g.strokeStyle=gold;g.lineWidth=1.7;g.stroke();
      g.font='bold 11px system-ui';g.textAlign='center';
      g.fillStyle=gold;
      const pad=g.measureText(label).width/2+6;
      g.fillText(label,clamp(u,pad,w-pad),clamp(v+(above?-11:19),14,h-8));
    }
    if(all){
      // Fixed label slots keep neighbouring manoeuvres legible even on the narrowest map.
      const stages=longRun?['1','2','3','4']:['wind','banks','right','left','spin'];
      const rail=w-30;
      g.font='600 '+(w<325?9:11)+'px system-ui';g.textAlign='center';
      stages.forEach((stage,i)=>{
        const j=longRun?near(f,900*(i+1)):near(f,(stage==='wind'?f.meta.wind:f.meta.phases[stage][1])/1000);
        const u=rail*(i+.5)/stages.length,v=23+(i%2)*14;
        const col=stage===phaseKey()?gold:'#cfe1d3';
        g.setLineDash([2,3]);line(g,u,v,east(j),north(j),col+'a0');g.setLineDash([]);
        g.fillStyle=col;g.fillText(longRun?String(15*(i+1))+' '+longRun.min:t(stage),u,v-5,rail/5-2);
        g.beginPath();g.arc(east(j),north(j),3.5,0,2*Math.PI);g.fill();
      });
      mark(a,t('start'),false);mark(b,t('end'),false);
    }else mark(end,'0 '+t('s'),north(end)>h/2);
    return {layer,east,north,a,b,path};
  }
  function map(f,j){
    const can=$('route'),view=prep(can);
    if(!view)return;
    const {g,w,h}=view;
    if(!scene||scene.layer.width!==can.width||scene.layer.height!==can.height)scene=mapBase(view,f);
    const {path,layer,a,b,east,north}=scene;
    g.drawImage(layer,0,0,w,h);
    const pos=clamp(j,a,b);
    path(g,a,pos,colors[active],2.8);
    g.save();g.translate(east(pos),north(pos));g.rotate(f.raw[pos*10+5]/100*rad);
    g.beginPath();
    for(const [x,y] of [[0,-15],[2,-10],[2,-3],[13,3],[13,5],[2,2],[1,9],[5,12],[5,14],[0,12],[-5,14],[-5,12],[-1,9],[-2,2],[-13,5],[-13,3],[-2,-3],[-2,-10]])g.lineTo(x,y);
    g.closePath();g.fillStyle='#fafff4';g.strokeStyle='#061310';g.lineWidth=3;g.lineJoin='round';g.stroke();g.fill();g.restore();
    $('r-height').textContent=(longRun?'Δh':t('height'))+' '+Math.round(f.raw[10*j+8]/10)+' '+t('m');
    $('r-length').textContent=t('distance')+' '+length(f.dist[j]);
  }
  function repaint(){
    if(!flights||$('replayContent').hidden)return;
    for(let i=0;i<3;i++){
      const f=flights[i],j=near(f,windowOf(f)[1]/1000+at);
      dial(i,f,j*10);
      if(i===active)map(f,j);
    }
    $('r-time').value=String(at);
    $('r-clock').textContent=hour()?longRun.clock(at):stamp(at,2);
    $('r-time').setAttribute('aria-valuetext',$('r-clock').textContent);
    $('r-state').textContent=hour()?longRun.stage(flights[active].meta,at):t(at<offset(flights[active])?'before':at<0?'during':at<=recovery()?'after':'later');
    const idx=clamp(Math.floor(at/(hour()?5:.5)),0,hour()?719:recovery()*2-1);
    if(idx!==bin){
      bin=idx;
      window.dispatchEvent(new CustomEvent('atlas:replay-bin',{detail:bin}));
    }
  }
  function playState(){
    $('r-play').textContent=playing?'Ⅱ  '+t('pause'):'▶  '+t('play');
  }
  function stop(){
    playing=false;cancelAnimationFrame(frame);playState();
  }
  function tick(now){
    if(!playing)return;
    at=Math.min(seekTo,at+Math.max(0,now-last)*Number($('speed').value)/1000);
    last=now;repaint();
    if(at>=seekTo)stop();else frame=requestAnimationFrame(tick);
  }
  function play(){
    if(!flights)return;
    if(playing){stop();return;}
    if(at>=seekTo-.001)at=seekFrom;
    playing=true;last=performance.now();playState();frame=requestAnimationFrame(tick);
  }
  function seek(seconds){
    if(!flights)return;
    stop();at=clamp(seconds,seekFrom,seekTo);repaint();
  }
  function limits(reset){
    if(!flights)return;
    const all=$('fullFlight').checked;
    seekFrom=hour()?0:all?Math.max(...flights.map(f=>-windowOf(f)[1]/1000)):Math.min(...flights.map(offset))-1.5;
    seekTo=hour()?3600:all?Math.min(...flights.map(f=>f.last-windowOf(f)[1]/1000)):recovery();
    const slider=$('r-time');
    slider.min=String(seekFrom);slider.max=String(seekTo);
    $('r-track').style.setProperty('--zero',(-seekFrom/(seekTo-seekFrom)*100)+'%');
    $('r-from').textContent=hour()?'00:00':stamp(seekFrom);
    $('r-until').textContent=hour()?'60:00':stamp(seekTo);
    $('wide').hidden=hour();
    $('r-zero').hidden=hour();
    $('fullFlight').parentElement.hidden=!!longRun;
    slider.step=hour()?'0.1':'0.01';
    $('wide').disabled=all;
    $('wide').setAttribute('aria-pressed',wide||all);
    $('wide').textContent=t(wide&&!all?'segment':'overview');
    $('route').setAttribute('aria-label',t('map')+' · SIM · '+titles[active]);
    scene=null;bin=-1;
    if(reset)seek(seekFrom);
    else {at=clamp(at,seekFrom,seekTo);repaint();}
  }
  function translate(){
    for(const node of labels)node.textContent=t(node.dataset.r);
    $('r-back').setAttribute('aria-label',t('replay'));$('r-back').title=t('replay');
    $('speed').setAttribute('aria-label',t('speed'));
    $('r-time').setAttribute('aria-label',t('title'));
    dials.forEach(el=>{
      el.caption.textContent=t('err');
      el.roll.dataset.angle=t('roll');el.pitch.dataset.angle=t('pitch');
    });
    $('r-zero').title=t('after')+' · 0 '+t('s');
    playState();
  }
  async function select(next,locale,extended=null){
    longRun=extended;
    lang=['ru','uk','en'].indexOf(locale);
    const different=next!==phase;
    phase=next;
    $('replay72').hidden=false;
    translate();
    if(longRun)document.querySelector('[data-r="note"]').textContent=longRun.note;
    const wanted=longRun?'run'+$('rep').value:(phase==='extended'?'extended':'r')+$('rep').value;
    if(different){$('fullFlight').checked=false;wide=false;$('speed').value=hour()?'64':'1';}
    if(flights && key===wanted){limits(different);return;}
    stop();flights=null;
    const id=++request;
    controller?.abort();controller=new AbortController();
    const options={signal:controller.signal};
    const base='data/sitl/replay72/';
    $('r-status').textContent=t('loading');
    $('r-reload').hidden=true;$('replayContent').hidden=true;
    try{
      if(longRun){
        const chunks=await Promise.all(ids.flatMap(id=>[0,1].map(async n=>{
          const res=await fetch('data/sitl/hour72/'+wanted+'/'+id+'-'+n+'.dat',options);
          if(!res.ok)throw Error('hourly frames');
          return new Uint8Array(await res.arrayBuffer());
        })));
        if(id!==request)return;
        const buffer=new Uint8Array(chunks.reduce((len,chunk)=>len+chunk.length,0));
        let cursor=0;
        for(const chunk of chunks){buffer.set(chunk,cursor);cursor+=chunk.length;}
        flights=parse(buffer.buffer,longRun.meta,true);
      }else{
      if(!manifest){
        const index=await fetch(base+'index.json',options);
        if(!index.ok)throw Error('index');
        const m=await index.json();
        if(m.version!==1)throw Error('format');
        manifest=m;
      }
      if(id!==request)return;
      const res=await fetch(base+wanted+'.dat',options);
      if(!res.ok)throw Error('frames');
      const bytes=await res.arrayBuffer();
      if(id!==request)return;
      flights=parse(bytes,manifest.runs[wanted]);
      }
      key=wanted;
      $('r-status').textContent='';$('replayContent').hidden=false;
      $('replay72').dataset.run=key;
      limits(true);
    }catch(e){
      if(id!==request)return;
      flights=null;$('replayContent').hidden=true;
      $('r-status').textContent=t('failure');$('r-reload').hidden=false;
    }
  }
  $('r-play').onclick=play;
  $('r-back').onclick=()=>seek(seekFrom);
  $('r-zero').onclick=()=>seek(0);
  $('r-time').oninput=e=>seek(Number(e.target.value));
  $('rep').onchange=$('r-reload').onclick=()=>longRun?longRun.reload():select(phase,['ru','uk','en'][lang]);
  $('plane').onchange=()=>{active=Number($('plane').value);limits(false);};
  $('wide').onclick=()=>{wide=!wide;limits(false);};
  $('fullFlight').onchange=()=>{wide=false;limits(true);};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  window.addEventListener('pagehide',stop);
  function redraw(){
    cancelAnimationFrame(resize);resize=requestAnimationFrame(()=>{scene=null;repaint();});
  }
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(redraw);
    observer.observe($('route'));observer.observe($('dials'));
  }else window.addEventListener('resize',redraw);
  window.AtlasReplay={select,seek,stop};
})();
