/* AI-assisted. sitl-demo-41.html: two recorded SITL hours without GPS on the MATEK 1.4 profile (a calm hour and an hour with faults of
   the inertial system), each flown as 4.0 and as 4.1 with the same seed and the same imperfect sensors. Data: data/sitl/atlas-41-hour.json */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const T={
ru:{title:'4.1 · Два часа без GPS: 4.0 и 4.1',
 scope:'Два записанных часа SITL на профиле MATEK 1.4 с обычными неидеальными датчиками. Первый — спокойный полёт без отказов. Во втором по очереди отказывают датчики инерциальной системы: гироскоп первого IMU получает смещение и больше не исправляется, компас пять минут уводит нарастающая помеха, барометр скачком смещается на 40 м. Каждый час пролетан дважды с одним и тем же зерном: как 4.0 (файл параметров MATEK 1.4 для 4.0) и как 4.1 (файл для 4.1). Самолёт летит по собственной оценке, поэтому настоящие пути двух версий немного расходятся. Это запись SITL, а не подключение к самолёту.',
 loading:'Загрузка записанных данных…',ready:'Данные загружены. Нажми «Воспроизвести».',error:'Не удалось загрузить запись. Попробуй обновить страницу.',back:'К списку изменений',play:'Воспроизвести',pause:'Пауза',again:'Сначала',speed:'Скорость',phase:'Участок',map:'Карта',all:'Весь маршрут',near:'За самолётом',
 recTitle:'Какой час',rec_calm:'Спокойный час',rec_calm_d:'Ветер, болтанка, развороты; отказов нет.',rec_trouble:'Час с отказами ИНС',rec_trouble_d:'Гироскоп, компас и барометр отказывают по очереди.',
 pickTitle:'Что показывать',run_r40:'4.0 — как было',run_r40_d:'Файл параметров MATEK 1.4 для 4.0.',run_r41:'4.1 — как стало',run_r41_d:'Файл параметров MATEK 1.4 для 4.1: защита ИНС включена.',
 ph_all:'Весь полёт',ph_healthy:'Всё исправно',ph_gyro:'Гироскоп IMU0 врёт',ph_compass:'+ помеха уводит компас',ph_healed:'Помеха прошла',ph_baro:'+ барометр скакнул на 40 м',
 pt_all_calm:'Час обычного полёта: смена ветра, болтанка, развороты. Датчики с малыми ошибками, как на настоящем самолёте; ни один не отказывает.',
 pt_all_trouble:'Весь час. Красные полосы на графиках — участки, когда датчик врёт.',
 pt_healthy:'Первые минуты: всё исправно.',
 pt_gyro:'С 10-й минуты гироскоп первого IMU показывает лишние 2,3°/с по крену и до конца полёта не исправляется. Второй IMU исправен.',
 pt_compass:'С 21-й минуты нарастающая помеха за 80 с уводит компас и держит его 7 минут. Поле при этом почти не меняется, проверка поля её не видит.',
 pt_healed:'Помеха прошла, компас снова показывает верно.',
 pt_baro:'С 40-й минуты барометр показывает на 40 м больше и так остаётся до конца полёта.',
 legend:'Толстая линия — путь по оценке автопилота, тонкая белая — настоящий путь в симуляторе (у каждой версии свой: самолёт летит по своей оценке). Карта: Esri World Imagery (Esri, Maxar, Earthstar Geographics), грузится из интернета; без неё остаётся сетка.',
 c_tilt:'Ошибка горизонта, °',c_head:'Ошибка курса, °',c_alterr:'Ошибка высоты, м (оценка минус настоящая)',c_lane:'Какой IMU в работе',
 st_tilt:'горизонт',st_head:'курс',st_alt:'высота',st_imu:'IMU',now:'Сейчас',msgs41:'Сообщения автопилота 4.1',msgs40:'Сообщения автопилота 4.0',nomsg:'Сообщений пока нет.',homeName:'Старт',
 attTitle:'Горизонт и курс по участкам',attScope:'Ошибка горизонта (крен и тангаж вместе): среднеквадратичная / наибольшая, градусы; ошибка курса — среднеквадратичная, градусы; смены IMU в воздухе. Зелёным — заметно лучший результат. Щелчок по строке открывает участок.',
 attHead:['Участок','Горизонт 4.0','Горизонт 4.1','Курс 4.0','Курс 4.1','Смены IMU 4.0 / 4.1'],
 altTitle:'Высота и позиция по участкам',altScope:'Ошибка высоты: медиана / наибольшая, метры. Ошибка позиции без GPS: медиана, метры.',
 altHead:['Участок','Высота 4.0','Высота 4.1','Позиция 4.0','Позиция 4.1'],
 whatTitle:'Что показывает запись',what:[],checksTitle:'Проверка',checks:[],limitsTitle:'Границы',limits:[],methodTitle:'Как сделана запись',method:[]},
uk:{title:'4.1 · Дві години без GPS: 4.0 і 4.1',
 scope:'Дві записані години SITL на профілі MATEK 1.4 зі звичайними неідеальними датчиками. Перша — спокійний політ без відмов. У другій по черзі відмовляють датчики інерціальної системи: гіроскоп першого IMU отримує зміщення й більше не виправляється, компас п’ять хвилин відводить наростаюча завада, барометр стрибком зміщується на 40 м. Кожну годину пролетано двічі з тим самим зерном: як 4.0 (файл параметрів MATEK 1.4 для 4.0) і як 4.1 (файл для 4.1). Літак летить за власною оцінкою, тому справжні шляхи двох версій трохи розходяться. Це запис SITL, а не підключення до літака.',
 loading:'Завантаження записаних даних…',ready:'Дані завантажено. Натисни «Відтворити».',error:'Не вдалося завантажити запис. Спробуй оновити сторінку.',back:'До списку змін',play:'Відтворити',pause:'Пауза',again:'Спочатку',speed:'Швидкість',phase:'Ділянка',map:'Мапа',all:'Увесь маршрут',near:'За літаком',
 recTitle:'Яка година',rec_calm:'Спокійна година',rec_calm_d:'Вітер, бовтанка, розвороти; відмов немає.',rec_trouble:'Година з відмовами ІНС',rec_trouble_d:'Гіроскоп, компас і барометр відмовляють по черзі.',
 pickTitle:'Що показувати',run_r40:'4.0 — як було',run_r40_d:'Файл параметрів MATEK 1.4 для 4.0.',run_r41:'4.1 — як стало',run_r41_d:'Файл параметрів MATEK 1.4 для 4.1: захист ІНС увімкнено.',
 ph_all:'Увесь політ',ph_healthy:'Усе справне',ph_gyro:'Гіроскоп IMU0 бреше',ph_compass:'+ завада відводить компас',ph_healed:'Завада минула',ph_baro:'+ барометр стрибнув на 40 м',
 pt_all_calm:'Година звичайного польоту: зміна вітру, бовтанка, розвороти. Датчики з малими похибками, як на справжньому літаку; жоден не відмовляє.',
 pt_all_trouble:'Уся година. Червоні смуги на графіках — ділянки, коли датчик бреше.',
 pt_healthy:'Перші хвилини: усе справне.',
 pt_gyro:'З 10-ї хвилини гіроскоп першого IMU показує зайві 2,3°/с по крену й до кінця польоту не виправляється. Другий IMU справний.',
 pt_compass:'З 21-ї хвилини наростаюча завада за 80 с відводить компас і тримає його 7 хвилин. Поле при цьому майже не змінюється, перевірка поля її не бачить.',
 pt_healed:'Завада минула, компас знову показує правильно.',
 pt_baro:'З 40-ї хвилини барометр показує на 40 м більше й так лишається до кінця польоту.',
 legend:'Товста лінія — шлях за оцінкою автопілота, тонка біла — справжній шлях у симуляторі (у кожної версії свій: літак летить за своєю оцінкою). Мапа: Esri World Imagery (Esri, Maxar, Earthstar Geographics), вантажиться з інтернету; без неї лишається сітка.',
 c_tilt:'Похибка горизонту, °',c_head:'Похибка курсу, °',c_alterr:'Похибка висоти, м (оцінка мінус справжня)',c_lane:'Який IMU у роботі',
 st_tilt:'горизонт',st_head:'курс',st_alt:'висота',st_imu:'IMU',now:'Зараз',msgs41:'Повідомлення автопілота 4.1',msgs40:'Повідомлення автопілота 4.0',nomsg:'Повідомлень поки немає.',homeName:'Старт',
 attTitle:'Горизонт і курс за ділянками',attScope:'Похибка горизонту (крен і тангаж разом): середньоквадратична / найбільша, градуси; похибка курсу — середньоквадратична, градуси; зміни IMU в повітрі. Зеленим — помітно кращий результат. Клацання по рядку відкриває ділянку.',
 attHead:['Ділянка','Горизонт 4.0','Горизонт 4.1','Курс 4.0','Курс 4.1','Зміни IMU 4.0 / 4.1'],
 altTitle:'Висота й позиція за ділянками',altScope:'Похибка висоти: медіана / найбільша, метри. Похибка позиції без GPS: медіана, метри.',
 altHead:['Ділянка','Висота 4.0','Висота 4.1','Позиція 4.0','Позиція 4.1'],
 whatTitle:'Що показує запис',what:[],checksTitle:'Перевірка',checks:[],limitsTitle:'Межі',limits:[],methodTitle:'Як зроблено запис',method:[]},
en:{title:'4.1 · Two hours without GPS: 4.0 and 4.1',
 scope:'Two recorded SITL hours on the MATEK 1.4 profile with ordinary imperfect sensors. The first is a calm flight without failures. In the second the sensors of the inertial system fail one after another: the gyro of the first IMU takes a bias and never recovers, a growing interference pulls the compass for five minutes, and the barometer steps by 40 m. Each hour was flown twice with the same seed: as 4.0 (the MATEK 1.4 parameter file for 4.0) and as 4.1 (the file for 4.1). The aircraft flies on its own estimate, so the true paths of the two versions differ a little. This is a SITL recording, not a connection to an aircraft.',
 loading:'Loading the recorded data…',ready:'Data loaded. Press Play.',error:'The recording could not be loaded. Try reloading the page.',back:'Back to the changelog',play:'Play',pause:'Pause',again:'Restart',speed:'Speed',phase:'Segment',map:'Map',all:'Whole route',near:'Follow the aircraft',
 recTitle:'Which hour',rec_calm:'Calm hour',rec_calm_d:'Wind, turbulence, turns; no failures.',rec_trouble:'Hour with INS failures',rec_trouble_d:'Gyro, compass and barometer fail one after another.',
 pickTitle:'What to show',run_r40:'4.0 — before',run_r40_d:'The MATEK 1.4 parameter file for 4.0.',run_r41:'4.1 — now',run_r41_d:'The MATEK 1.4 parameter file for 4.1: INS protection on.',
 ph_all:'Whole flight',ph_healthy:'All healthy',ph_gyro:'IMU0 gyro lies',ph_compass:'+ interference pulls the compass',ph_healed:'Interference gone',ph_baro:'+ barometer jumps by 40 m',
 pt_all_calm:'An hour of ordinary flight: wind changes, turbulence, turns. Sensors with small errors, as on a real aircraft; none fails.',
 pt_all_trouble:'The whole hour. Red bands on the charts are the stretches when a sensor lies.',
 pt_healthy:'The first minutes: everything healthy.',
 pt_gyro:'From minute 10 the gyro of the first IMU reads an extra 2.3°/s in roll and never recovers. The second IMU is healthy.',
 pt_compass:'From minute 21 a growing interference pulls the compass within 80 s and holds it for 7 minutes. The field strength hardly changes, so the field check does not see it.',
 pt_healed:'The interference is gone and the compass reads right again.',
 pt_baro:'From minute 40 the barometer reads 40 m high and stays so to the end of the flight.',
 legend:'Thick line — the path as the autopilot estimates it, thin white — the true path in the simulator (each version has its own: the aircraft flies on its estimate). Map: Esri World Imagery (Esri, Maxar, Earthstar Geographics), loaded from the internet; without it a grid remains.',
 c_tilt:'Horizon error, °',c_head:'Heading error, °',c_alterr:'Height error, m (estimate minus truth)',c_lane:'IMU in use',
 st_tilt:'horizon',st_head:'heading',st_alt:'height',st_imu:'IMU',now:'Now',msgs41:'Autopilot messages, 4.1',msgs40:'Autopilot messages, 4.0',nomsg:'No messages yet.',homeName:'Launch',
 attTitle:'Horizon and heading by segment',attScope:'Horizon error (roll and pitch together): RMS / largest, degrees; heading error: RMS, degrees; IMU changes in the air. Green marks a clearly better result. Click a row to open the segment.',
 attHead:['Segment','Horizon 4.0','Horizon 4.1','Heading 4.0','Heading 4.1','IMU changes 4.0 / 4.1'],
 altTitle:'Height and position by segment',altScope:'Height error: median / largest, metres. Position error without GPS: median, metres.',
 altHead:['Segment','Height 4.0','Height 4.1','Position 4.0','Position 4.1'],
 whatTitle:'What the recording shows',what:[],checksTitle:'Checks',checks:[],limitsTitle:'Limits',limits:[],methodTitle:'How the recording was made',method:[]}
};
let lang='ru';try{const x=localStorage.getItem('atlas-language');if(T[x])lang=x;}catch{}
const tr=k=>T[lang][k]??T.ru[k]??k;
const RUNS=['r40','r41'],COLOR={r40:'#d95926',r41:'#3987e5'},TRUTH='#e4e8d4',GRID='#2a4130',MUTE='#a7bda6';
const FAULT={gyro:'rgba(217,89,38,.20)',compass:'rgba(217,89,38,.32)',baro:'rgba(217,89,38,.32)',healed:'rgba(231,196,119,.12)'};
const M_DEG=111319.49,tiles=new Map();let redrawQueued=false;
const P={recs:null,data:null,t:0,A:0,B:3600,playing:false,last:0,speed:128,view:'all',phase:'all',shown:new Set(RUNS),charts:[]};
const run=id=>P.data?.runs.find(r=>r.id===id);
const shown=()=>RUNS.filter(id=>P.shown.has(id)).map(id=>({id,c:COLOR[id],r:run(id)}));
const mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
const nf=(x,d=0)=>x==null||!isFinite(x)?'–':Number(x).toLocaleString(lang==='en'?'en-US':'ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d});
const idxAt=t=>Math.max(0,Math.min(P.data.n-1,Math.floor(t/P.data.step+1e-6)));
const at=(a,t)=>{const f=Math.max(0,Math.min(a.length-1,t/P.data.step)),i=Math.floor(f),j=Math.min(a.length-1,i+1);return a[i]==null||a[j]==null?a[i]:a[i]+(a[j]-a[i])*(f-i);};
function nowText(t){const p=P.data.phases.find(([,a,b])=>t>=a&&t<b);return p?tr('ph_'+p[0]):'';}
function queueRedraw(){if(redrawQueued)return;redrawQueued=true;requestAnimationFrame(()=>{redrawQueued=false;if(P.data)draw();});}
function tile(z,tx,ty){const key=z+'/'+tx+'/'+ty;let t=tiles.get(key);if(!t){if(tiles.size>400)tiles.delete(tiles.keys().next().value);const img=new Image();t={img,ok:false};img.onload=()=>{t.ok=true;queueRedraw();};img.src='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+ty+'/'+tx;tiles.set(key,t);}return t.ok?t.img:null;}
function drawTiles(g,w,h,v,k,X,Y){
 const [lat0,lon0]=P.data.home,c0=Math.cos(lat0*Math.PI/180),z=Math.max(3,Math.min(17,Math.ceil(Math.log2(156543.03392*c0*k)))),N=2**z;
 const lat=n=>lat0+n/M_DEG,lon=e=>lon0+e/(M_DEG*c0),mx=l=>(l+180)/360*N,my=la=>{const s=Math.sin(la*Math.PI/180);return(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*N;};
 const lonT=tx=>tx/N*360-180,latT=ty=>Math.atan(Math.sinh(Math.PI-2*Math.PI*ty/N))*180/Math.PI,e1=v.e0+w/k,n1=v.n0+h/k;
 const x0=Math.max(0,Math.floor(mx(lon(v.e0)))),x1=Math.min(N-1,Math.floor(mx(lon(e1)))),y0=Math.max(0,Math.floor(my(lat(n1)))),y1=Math.min(N-1,Math.floor(my(lat(v.n0))));
 if((x1-x0+1)*(y1-y0+1)>80)return;
 for(let tx=x0;tx<=x1;tx++)for(let ty=y0;ty<=y1;ty++){const img=tile(z,tx,ty);if(!img)continue;const eA=(lonT(tx)-lon0)*M_DEG*c0,eB=(lonT(tx+1)-lon0)*M_DEG*c0,nA=(latT(ty)-lat0)*M_DEG,nZ=(latT(ty+1)-lat0)*M_DEG;g.drawImage(img,X(eA),Y(nA),X(eB)-X(eA),Y(nZ)-Y(nA));}
}
function prep(c){const r=c.getBoundingClientRect(),dpr=window.devicePixelRatio||1,w=Math.max(10,r.width),h=Math.max(10,r.height);if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return{x,w,h};}
function niceStep(range,n){const raw=range/n,p=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/p;return(f<1.5?1:f<3?2:f<7?5:10)*p;}
function ticks(a,b,n){const s=niceStep(b-a,n),o=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+1e-9;v+=s)o.push(+v.toFixed(10));return o;}
function bounds(){
 let a=1e9,b=-1e9,c=1e9,d=-1e9;const grow=(n,e)=>{if(n==null||e==null)return;if(e<a)a=e;if(e>b)b=e;if(n<c)c=n;if(n>d)d=n;};
 const i0=idxAt(P.A),i1=idxAt(P.B);
 for(const s of shown())for(let i=i0;i<=i1;i++){grow(s.r.tn[i],s.r.te[i]);grow(s.r.en[i],s.r.ee[i]);}
 return{e0:a,e1:b,n0:c,n1:d};
}
function view(){
 let e0,e1,n0,n1;const lead=shown()[0];
 if(P.view==='near'&&lead){const ce=at(lead.r.te,P.t),cn=at(lead.r.tn,P.t),h=1200;e0=ce-h;e1=ce+h;n0=cn-h;n1=cn+h;}
 else{const b=P.box||{e0:-1000,e1:1000,n0:-1000,n1:1000},m=.08*Math.max(b.e1-b.e0,b.n1-b.n0,400);e0=b.e0-m;e1=b.e1+m;n0=b.n0-m;n1=b.n1+m;const s=Math.max(e1-e0,n1-n0),ce=(e0+e1)/2,cn=(n0+n1)/2;e0=ce-s/2;e1=ce+s/2;n0=cn-s/2;n1=cn+s/2;}
 return{e0,e1,n0,n1};
}
function drawMap(){
 const c=$('cvMap'),{x,w,h}=prep(c),v=view(),sz=Math.max(v.e1-v.e0,v.n1-v.n0),k=Math.min(w,h)/sz,X=e=>(e-v.e0)*k,Y=n=>h-(n-v.n0)*k;
 x.fillStyle='#0b1714';x.fillRect(0,0,w,h);drawTiles(x,w,h,v,k,X,Y);x.fillStyle='rgba(6,12,8,.2)';x.fillRect(0,0,w,h);
 x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1;for(const e of ticks(v.e0,v.e1,5)){x.beginPath();x.moveTo(X(e),0);x.lineTo(X(e),h);x.stroke();}for(const n of ticks(v.n0,v.n1,5)){x.beginPath();x.moveTo(0,Y(n));x.lineTo(w,Y(n));x.stroke();}
 x.fillStyle='#e8f0da';x.font='11px IBM Plex Mono,monospace';x.textAlign='left';x.textBaseline='top';const gs=niceStep(sz,5);x.fillText(nf(gs/1000,gs<1000?1:0)+' km',6,6);
 const i0=idxAt(P.A),i1=idxAt(P.t),list=shown();
 const path=(E,N,col,lw,al)=>{x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();let pen=false;for(let i=i0;i<=i1;i++){if(E[i]==null||N[i]==null){pen=false;continue;}const px=X(E[i]),py=Y(N[i]);if(pen)x.lineTo(px,py);else x.moveTo(px,py);pen=true;}x.stroke();x.globalAlpha=1;};
 for(const s of list)path(s.r.ee,s.r.en,s.c,2.2,.95);
 for(const s of list)path(s.r.te,s.r.tn,TRUTH,1.1,.7);
 for(const s of list){x.fillStyle=s.c;x.beginPath();x.arc(X(at(s.r.ee,P.t)),Y(at(s.r.en,P.t)),5,0,6.2832);x.fill();x.strokeStyle='#0b1714';x.lineWidth=2;x.stroke();x.strokeStyle=TRUTH;x.lineWidth=1.6;x.beginPath();x.arc(X(at(s.r.te,P.t)),Y(at(s.r.tn,P.t)),6,0,6.2832);x.stroke();}
 x.fillStyle='#ff4d4d';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(X(0),Y(0),5,0,6.2832);x.fill();x.stroke();
 x.font='bold 11px IBM Plex Mono,monospace';x.fillStyle='#fff';x.shadowColor='#000';x.shadowBlur=4;x.textAlign='left';x.textBaseline='alphabetic';x.fillText(tr('homeName'),X(0)+9,Y(0)-7);
 x.textAlign='right';x.font='10px IBM Plex Mono,monospace';x.fillStyle='rgba(255,255,255,.82)';x.fillText('Esri, Maxar, Earthstar Geographics',w-6,h-6);x.shadowBlur=0;x.textAlign='left';
}
const CHARTS=[{id:'tilt',d:1},{id:'head',d:0},{id:'alterr',d:0,signed:true},{id:'lane',d:0,fixed:[-.4,1.4]}];
function drawChart(df){
 const{x,w,h}=prep(df.canvas),L=56,R=8,Tp=6,B=16,pw=w-L-R,ph=h-Tp-B,span=Math.max(1,P.B-P.A),TX=t=>L+(t-P.A)/span*pw,d=P.data;
 x.font='11px IBM Plex Mono,monospace';df.title.textContent=tr('c_'+df.id);
 x.save();x.beginPath();x.rect(L,Tp,pw,ph);x.clip();
 for(const[k,a,b]of d.phases){if(!FAULT[k])continue;x.fillStyle=FAULT[k];x.fillRect(TX(a),Tp,Math.max(1,TX(b)-TX(a)),ph);}
 x.restore();
 x.fillStyle=MUTE;x.strokeStyle=GRID;x.lineWidth=1;x.textAlign='center';x.textBaseline='top';const ts=niceStep(span,6);for(let t=Math.ceil(P.A/ts)*ts;t<=P.B+1;t+=ts){x.beginPath();x.moveTo(TX(t),Tp);x.lineTo(TX(t),Tp+ph);x.stroke();x.fillText(mmss(t),TX(t),Tp+ph+2);}
 const i0=idxAt(P.A),i1=idxAt(P.B),list=shown(),sers=[];
 for(const s of list){const pts=[];for(let i=i0;i<=i1;i++)pts.push([i*d.step,s.r[df.id][i]]);sers.push({pts,col:s.c,lw:1.6});}
 let lo=1e18,hi=-1e18;for(const s of sers)for(const p of s.pts){if(p[1]==null||!isFinite(p[1]))continue;if(p[1]<lo)lo=p[1];if(p[1]>hi)hi=p[1];}
 if(!isFinite(lo)||hi<lo){lo=0;hi=1;}
 if(df.fixed){[lo,hi]=df.fixed;}else if(df.signed){const m=Math.max(5,Math.abs(lo),Math.abs(hi))*1.08;lo=-m;hi=m;}else{lo=0;hi=Math.max(hi*1.08,df.id==='tilt'?3:10);}
 const Yv=v=>Tp+(1-(v-lo)/(hi-lo))*ph;
 x.textAlign='right';x.textBaseline='middle';x.fillStyle=MUTE;const yt=df.id==='lane'?[0,1]:ticks(lo,hi,4);
 for(const v of yt){x.strokeStyle=GRID;x.beginPath();x.moveTo(L,Yv(v));x.lineTo(L+pw,Yv(v));x.stroke();x.fillText(df.id==='lane'?'IMU'+v:nf(v,0),L-4,Yv(v));}
 x.save();x.beginPath();x.rect(L,Tp-2,pw,ph+4);x.clip();
 sers.forEach((s,k)=>{const off=df.id==='lane'?(k?.06:-.06):0;x.strokeStyle=s.col;x.lineWidth=s.lw;x.beginPath();let pen=false;for(const p of s.pts){if(p[1]==null||!isFinite(p[1])){pen=false;continue;}const px=TX(p[0]),py=Yv(p[1]+off);if(pen)x.lineTo(px,py);else x.moveTo(px,py);pen=true;}x.stroke();});
 x.strokeStyle='#ece5ae';x.lineWidth=1.2;x.beginPath();x.moveTo(TX(P.t),Tp);x.lineTo(TX(P.t),Tp+ph);x.stroke();x.restore();
 const i=idxAt(P.t),sw=c=>'<i class="c40-sw" style="background:'+c+'"></i>';
 df.val.innerHTML=list.map(s=>'<span>'+sw(s.c)+(df.id==='lane'?'IMU'+s.r.lane[i]:nf(s.r[df.id][i],df.d))+'</span>').join(' ');
}
function drawStats(){
 const i=idxAt(P.t),ph=nowText(P.t);
 $('stats').innerHTML='<div class="c40-now">'+tr('now')+': '+mmss(P.t)+(ph?' · '+ph:'')+'</div>'+shown().map(s=>'<div><i style="background:'+s.c+'"></i><b>'+tr('run_'+s.id)+'</b> · '+tr('st_tilt')+' '+nf(s.r.tilt[i],1)+'° · '+tr('st_head')+' '+nf(s.r.head[i],0)+'° · '+tr('st_alt')+' '+nf(s.r.alterr[i],0)+' m · '+tr('st_imu')+' '+s.r.lane[i]+'</div>').join('');
}
function drawMsgs(){
 for(const id of RUNS){
  const ol=$('msgs'+id.slice(1)),list=(run(id)?.messages||[]).filter(([t])=>t<=P.t&&t>=P.A-1).slice(-8);ol.textContent='';
  if(!list.length){const li=document.createElement('li');li.textContent=tr('nomsg');ol.append(li);continue;}
  for(const[t,text]of list){const li=document.createElement('li'),b=document.createElement('b');b.textContent=mmss(t);li.append(b,document.createTextNode(text));ol.append(li);}
 }
}
function draw(){if(!P.data)return;$('time').textContent=mmss(P.t)+' / '+mmss(P.B);$('scrub').value=String(Math.round(P.t));drawMap();for(const df of P.charts)drawChart(df);drawStats();drawMsgs();}
function setupCharts(){
 const host=$('charts');host.textContent='';P.charts=CHARTS.map(c=>({...c}));
 for(const df of P.charts){
  const box=document.createElement('div');box.className='c30-chart';box.innerHTML='<h3><span></span><span data-v></span></h3><canvas></canvas>';host.append(box);df.canvas=box.querySelector('canvas');df.val=box.querySelector('[data-v]');df.title=box.querySelector('h3 span');
  const timeOf=ev=>{const b=df.canvas.getBoundingClientRect();return Math.max(P.A,Math.min(P.B,P.A+(ev.clientX-b.left-56)/(b.width-64)*(P.B-P.A)));};
  df.canvas.addEventListener('click',ev=>{P.t=timeOf(ev);draw();});
  df.canvas.addEventListener('pointermove',ev=>{const t=timeOf(ev),i=idxAt(t),tip=$('tip'),rows=[mmss(t)+(nowText(t)?' · '+nowText(t):'')];for(const s of shown())rows.push(tr('run_'+s.id)+': '+(df.id==='lane'?'IMU'+s.r.lane[i]:nf(s.r[df.id][i],df.d)));tip.textContent=rows.join('\n');tip.style.display='block';tip.style.left=Math.min(innerWidth-220,ev.clientX+14)+'px';tip.style.top=(ev.clientY+14)+'px';});
  df.canvas.addEventListener('pointerleave',()=>{$('tip').style.display='none';});
 }
}
function setPhase(id){
 P.phase=id;const p=P.data.phases.find(q=>q[0]===id);P.A=p?p[1]:0;P.B=p?p[2]:(P.data.n-1)*P.data.step;P.t=Math.max(P.A,Math.min(P.t,P.B));
 $('scrub').min=String(P.A);$('scrub').max=String(Math.round(P.B));$('phase').value=id;P.box=bounds();
 $('phaseText').textContent=tr(id==='all'?'pt_all_'+P.data.id:'pt_'+id);
}
function setRecording(k){
 P.data=P.recs[k];P.playing=false;P.t=0;$('play').textContent=tr('play');
 const sel=$('phase');sel.textContent='';for(const id of ['all',...P.data.phases.map(q=>q[0])]){const o=document.createElement('option');o.value=id;o.textContent=tr('ph_'+id);sel.append(o);}
 setPhase('all');renderRecs();renderTables();draw();
}
function chip(host,on,label,desc,color,click){
 const b=document.createElement('button'),i=document.createElement('i'),box=document.createElement('span'),n=document.createElement('b'),s=document.createElement('small');
 b.type='button';b.setAttribute('aria-pressed',String(on));b.classList.toggle('on',on);if(color)i.style.background=color;n.textContent=label;s.textContent=desc;box.append(n,s);if(color)b.append(i);b.append(box);b.addEventListener('click',click);host.append(b);
}
function renderRecs(){
 const host=$('recs');host.textContent='';if(!P.recs)return;
 P.recs.forEach((r,k)=>chip(host,P.data===r,tr('rec_'+r.id),tr('rec_'+r.id+'_d'),null,()=>{if(P.data!==r)setRecording(k);}));
}
function renderPicker(){
 $('legend').innerHTML=shown().map(s=>'<span class="c30-run"><i style="background:'+s.c+'"></i>'+tr('run_'+s.id)+'</span>').join('')+'<br>'+tr('legend');
 const host=$('chips');host.textContent='';
 for(const id of RUNS)chip(host,P.shown.has(id),tr('run_'+id),tr('run_'+id+'_d'),COLOR[id],()=>{if(P.shown.has(id)&&P.shown.size>1)P.shown.delete(id);else P.shown.add(id);renderPicker();if(P.data){P.box=bounds();draw();}});
}
function renderTables(){
 const d=P.data;if(!d)return;
 const rows=[...d.phases.map(q=>q[0]),'all'].filter(p=>run('r40').stats[p]&&run('r41').stats[p]);
 const st=(id,p)=>run(id).stats[p],pName=p=>tr('ph_'+p);
 const better=(a,b,tol)=>a<b*0.8-tol?' class="c31-better"':'';
 $('attHead').innerHTML='<tr>'+tr('attHead').map(h=>'<th>'+h+'</th>').join('')+'</tr>';
 $('attBody').innerHTML=rows.map(p=>{const a=st('r40',p),b=st('r41',p);return '<tr data-p="'+p+'"'+(P.phase===p?' class="c40-on"':'')+'><td>'+pName(p)+'</td><td'+better(a.tilt_rms,b.tilt_rms,.1)+'>'+nf(a.tilt_rms,2)+' / '+nf(a.tilt_max,1)+'</td><td'+better(b.tilt_rms,a.tilt_rms,.1)+'>'+nf(b.tilt_rms,2)+' / '+nf(b.tilt_max,1)+'</td><td'+better(a.head_rms,b.head_rms,.5)+'>'+nf(a.head_rms,1)+'</td><td'+better(b.head_rms,a.head_rms,.5)+'>'+nf(b.head_rms,1)+'</td><td>'+a.switches+' / '+b.switches+'</td></tr>';}).join('');
 $('altHead').innerHTML='<tr>'+tr('altHead').map(h=>'<th>'+h+'</th>').join('')+'</tr>';
 $('altBody').innerHTML=rows.map(p=>{const a=st('r40',p),b=st('r41',p);return '<tr data-p="'+p+'"'+(P.phase===p?' class="c40-on"':'')+'><td>'+pName(p)+'</td><td'+better(a.alt_median,b.alt_median,1)+'>'+nf(a.alt_median,0)+' / '+nf(a.alt_max,0)+'</td><td'+better(b.alt_median,a.alt_median,1)+'>'+nf(b.alt_median,0)+' / '+nf(b.alt_max,0)+'</td><td>'+nf(a.pos_median,0)+'</td><td>'+nf(b.pos_median,0)+'</td></tr>';}).join('');
 for(const row of document.querySelectorAll('#attBody tr,#altBody tr'))row.addEventListener('click',()=>{P.playing=false;$('play').textContent=tr('play');setPhase(row.dataset.p);P.t=P.A;renderTables();draw();$('cvMap').scrollIntoView({behavior:'smooth',block:'center'});});
}
function texts(){
 document.documentElement.lang=lang;document.title='A.T.L.A.S. 4.1 — '+(lang==='en'?'two hours without GPS, 4.0 and 4.1':lang==='uk'?'дві години без GPS, 4.0 і 4.1':'два часа без GPS, 4.0 и 4.1');
 for(const k of ['title','scope','back','recTitle','pickTitle','attTitle','attScope','altTitle','altScope','whatTitle','checksTitle','limitsTitle','methodTitle'])$(k).textContent=tr(k);
 $('msgsTitle41').textContent=tr('msgs41');$('msgsTitle40').textContent=tr('msgs40');
 $('status').textContent=P.data?tr('ready'):tr('loading');$('speedLabel').textContent=tr('speed');$('phaseLabel').textContent=tr('phase');$('mapLabel').textContent=tr('map');$('allOption').textContent=tr('all');$('nearOption').textContent=tr('near');
 $('play').textContent=P.playing?tr('pause'):(P.data&&P.t>=P.B?tr('again'):tr('play'));
 const list=a=>'<ul>'+a.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
 $('what').innerHTML=list(tr('what'));$('checks').innerHTML=list(tr('checks'));$('limits').innerHTML=list(tr('limits'));$('method').innerHTML=tr('method').map(s=>'<p>'+s+'</p>').join('');
 for(const b of document.querySelectorAll('[data-language]')){const a=b.dataset.language===lang;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a));}
 renderPicker();
 if(P.data){const sel=$('phase');for(const o of sel.options)o.textContent=tr('ph_'+o.value);$('phaseText').textContent=tr(P.phase==='all'?'pt_all_'+P.data.id:'pt_'+P.phase);renderRecs();renderTables();draw();}
}
function tick(ts){if(!P.playing)return;const dt=P.last?(ts-P.last)/1000:0;P.last=ts;P.t+=dt*P.speed;if(P.t>=P.B){P.t=P.B;P.playing=false;$('play').textContent=tr('again');}draw();if(P.playing)requestAnimationFrame(tick);}
async function load(){
 try{const r=await fetch('data/sitl/atlas-41-hour.json',{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();
  if(d.schema!==1||d.recordings?.length!==2||!d.recordings.every(q=>q.runs?.length===2))throw Error('Invalid recording');P.recs=d.recordings;}
 catch(e){$('status').textContent=tr('error');return;}
 setupCharts();setRecording(0);$('status').textContent=tr('ready');$('play').disabled=false;$('scrub').disabled=false;texts();
}
$('play').addEventListener('click',()=>{if(!P.data)return;if(P.t>=P.B)P.t=P.A;P.playing=!P.playing;P.last=0;$('play').textContent=P.playing?tr('pause'):tr('play');if(P.playing)requestAnimationFrame(tick);});
$('rate').addEventListener('change',e=>{P.speed=+e.target.value;});
$('scrub').addEventListener('input',e=>{P.t=+e.target.value;draw();});
$('phase').addEventListener('change',e=>{if(!P.data)return;P.playing=false;$('play').textContent=tr('play');setPhase(e.target.value);P.t=P.A;renderTables();draw();});
$('mapView').addEventListener('change',e=>{P.view=e.target.value;draw();});
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>{lang=b.dataset.language;try{localStorage.setItem('atlas-language',lang);}catch{}texts();});
addEventListener('resize',()=>draw());
P.speed=+$('rate').value;texts();load();
})();
