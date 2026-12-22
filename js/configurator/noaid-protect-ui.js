/* NoAID protection (firmware 4.1) on the Flight-data screen: the recommended profile, the behaviour of 4.0, every bit of NOAID_PROT with what it does, and the values on the
   board next to the recommended ones. Explicit, confirmed, DISARMED-only parameter writes. */
(()=>{'use strict';
const api=window.AtlasCC,core=window.AtlasNoaidProtect;if(!api||!core)return;
const words={
 ru:{title:'Профиль защиты',noparams:'Подключи контроллер и дождись чтения параметров',unsupported:'Нет параметра NOAID_PROT: нужна прошивка A.T.L.A.S. 4.1',
  s_recommended:'РЕКОМЕНДУЕМЫЙ ПРОФИЛЬ · 44',s_off:'ЗАЩИТА ВЫКЛЮЧЕНА · как в 4.0',s_custom:'СВОИ ЗНАЧЕНИЯ · маска {mask}',
  b_recommended:'РЕКОМЕНДУЕМЫЙ 44',b_off:'КАК В 4.0',t_recommended:'Сравнение IMU, зависший IMU, отказавший Пито. Обычный полёт не меняет.',t_off:'Все защиты и модель скорости по газу выключены.',
  bits:'Что проверяет защита',recTag:'входит в 44',labTag:'для опытов',
  bit_imu:'Два IMU сравниваются: EKF3 уходит с неисправного.',bit_frozen:'IMU с зависшими показаниями покидается.',bit_pitot:'Отказавший Пито отключается, скорость даёт модель газа. После минуты согласия с моделью датчик может вернуться, один раз за полёт.',
  bit_baro:'Барометр: неисправный не используется, высота считается недоверенной. Только вместе с битом 16.',bit_trim:'Резервный режим: без барометра или Пито самолёт летит на триме, высота не удерживается.',bit_compass:'Компас сверяется с гироскопами. В резком пилотаже изредка отключается исправный компас.',
  risk:'Бит 2 без бита 16: при отказе барометра самолёт может потерять высоту. Добавь 16 или сними 2.',
  write:'Записать NOAID_PROT {mask}',writeSame:'Маска на контроллере: {mask}',values:'Сейчас на контроллере',rec:'рекомендуется {v}',
  help:'Без GPS датчики инерциальной системы нечем проверить снаружи, поэтому защита сверяет их друг с другом. 44 — значение прошивки по умолчанию: в него вошло только то, что в проверках не сработало ложно и не меняет обычный полёт. 62 и 63 добавляют барометр, резервный режим и компас: их стоит сначала проверить в симуляторе.',
  note:'TRIM_THROTTLE — газ, на котором самолёт держит крейсерскую скорость: возьми его из своего лога. На нём самолёт летит без Пито, пока модель газа не обучилась. Одиночный отказавший барометр профиль 44 не закрывает: в AUTO без GPS следи за высотой сам.',
  more:'Все параметры NoAID',confirm:'Записать на контроллер: {label}?',written:'Записано и подтверждено контроллером.',already:'Контроллер уже в этом состоянии.',progress:'Записано'},
 uk:{title:'Профіль захисту',noparams:'Підключи контролер і дочекайся читання параметрів',unsupported:'Немає параметра NOAID_PROT: потрібна прошивка A.T.L.A.S. 4.1',
  s_recommended:'РЕКОМЕНДОВАНИЙ ПРОФІЛЬ · 44',s_off:'ЗАХИСТ ВИМКНЕНО · як у 4.0',s_custom:'ВЛАСНІ ЗНАЧЕННЯ · маска {mask}',
  b_recommended:'РЕКОМЕНДОВАНИЙ 44',b_off:'ЯК У 4.0',t_recommended:'Порівняння IMU, завислий IMU, Піто, що відмовив. Звичайний політ не змінює.',t_off:'Усі захисти й модель швидкості за газом вимкнено.',
  bits:'Що перевіряє захист',recTag:'входить у 44',labTag:'для дослідів',
  bit_imu:'Два IMU порівнюються: EKF3 іде з несправного.',bit_frozen:'IMU із завислими показами полишається.',bit_pitot:'Піто, що відмовив, вимикається, швидкість дає модель газу. Після хвилини згоди з моделлю датчик може повернутися, один раз за політ.',
  bit_baro:'Барометр: несправний не використовується, висота вважається недовіреною. Лише разом із бітом 16.',bit_trim:'Запасний режим: без барометра або Піто літак летить на тримі, висота не утримується.',bit_compass:'Компас звіряється з гіроскопами. У різкому пілотажі зрідка вимикається справний компас.',
  risk:'Біт 2 без біта 16: за відмови барометра літак може втратити висоту. Додай 16 або зніми 2.',
  write:'Записати NOAID_PROT {mask}',writeSame:'Маска на контролері: {mask}',values:'Зараз на контролері',rec:'рекомендовано {v}',
  help:'Без GPS датчики інерціальної системи нічим перевірити ззовні, тому захист звіряє їх між собою. 44 — значення прошивки за замовчуванням: до нього ввійшло лише те, що в перевірках не спрацювало хибно й не змінює звичайний політ. 62 і 63 додають барометр, запасний режим і компас: їх варто спершу перевірити в симуляторі.',
  note:'TRIM_THROTTLE — газ, на якому літак тримає крейсерську швидкість: візьми його зі свого логу. На ньому літак летить без Піто, поки модель газу не навчилася. Відмову єдиного барометра профіль 44 не закриває: в AUTO без GPS стеж за висотою сам.',
  more:'Усі параметри NoAID',confirm:'Записати на контролер: {label}?',written:'Записано й підтверджено контролером.',already:'Контролер уже в цьому стані.',progress:'Записано'},
 en:{title:'Protection profile',noparams:'Connect the controller and wait for the parameter read',unsupported:'No NOAID_PROT parameter: A.T.L.A.S. firmware 4.1 is needed',
  s_recommended:'RECOMMENDED PROFILE · 44',s_off:'PROTECTION OFF · as in 4.0',s_custom:'CUSTOM VALUES · mask {mask}',
  b_recommended:'RECOMMENDED 44',b_off:'AS IN 4.0',t_recommended:'IMU comparison, frozen IMU, failed Pitot. Ordinary flight does not change.',t_off:'All protections and the throttle speed model are off.',
  bits:'What the protection checks',recTag:'part of 44',labTag:'for tests',
  bit_imu:'The two IMUs are compared: EKF3 leaves the failed one.',bit_frozen:'An IMU whose readings froze is left.',bit_pitot:'A failed Pitot tube is switched off and the throttle model gives the speed. After a minute of agreement with the model the sensor may come back, once per flight.',
  bit_baro:'Barometer: a failed one is not used and the height is not trusted. Only together with bit 16.',bit_trim:'Reserve mode: without the barometer or the Pitot tube the aircraft flies on its trim, the height is not held.',bit_compass:'The compass is checked against the gyros. Hard aerobatics now and then drops a healthy compass.',
  risk:'Bit 2 without bit 16: the aircraft may lose height when the barometer fails. Add 16 or clear 2.',
  write:'Write NOAID_PROT {mask}',writeSame:'Mask on the controller: {mask}',values:'On the controller now',rec:'recommended {v}',
  help:'Without GPS nothing outside can check the sensors of the inertial system, so the protection checks them against each other. 44 is the default of the firmware: it has only what never triggered falsely in the tests and does not change an ordinary flight. 62 and 63 add the barometer, the reserve mode and the compass: try them in the simulator first.',
  note:'TRIM_THROTTLE is the throttle that keeps the cruise speed: take it from your own log. The aircraft flies on it without a Pitot tube until the throttle model has learnt. Profile 44 does not cover the failure of a single barometer: in AUTO without GPS watch the height yourself.',
  more:'All NoAID parameters',confirm:'Write to the controller: {label}?',written:'Written and confirmed by the controller.',already:'The controller is already in this state.',progress:'Written'}
};
const tr=key=>(words[window.AtlasLanguage?.()]||words.ru)[key];
const $=id=>document.getElementById(id);
const card=document.createElement('article');card.className='cc-card order-card fslog-card protect-card';card.id='protectPanel';
card.innerHTML='<div class="cc-card-title"><span>◈</span><strong id="protectTitle"></strong><small>NOAID_PROT</small></div><strong id="protectStatus" role="status" aria-live="polite"></strong><div class="fslog-buttons" id="protectButtons"></div><h4 class="protect-heading" id="protectBitsTitle"></h4><div class="protect-bits" id="protectBits"></div><p id="protectRisk" role="status" aria-live="polite" hidden></p><button class="cc-button ghost" type="button" id="protectWrite" disabled></button><h4 class="protect-heading" id="protectValuesTitle"></h4><div class="global-options" id="protectValues"></div><p id="protectHelp"></p><p id="protectNote"></p><p id="protectResult" role="status" aria-live="polite"></p><a class="protect-more" id="protectMore" href="noaid-parameters.html#noaid_prot"></a>';
const statusPanel=document.querySelector('.cc-status-panel');if(statusPanel)statusPanel.after(card);else document.querySelector('.cc-dashboard-right')?.prepend(card);
let busy=false,drawnLanguage=null,edited=null;   // edited: the mask put together with the check boxes, null while it follows the controller
const buttons=new Map(),bits=new Map();
for(const preset of core.PRESETS){
 const b=document.createElement('button');b.className='cc-button ghost';b.type='button';b.dataset.preset=preset.id;
 b.onclick=()=>run(core.plan(api.getState().params,preset.id),tr('b_'+preset.id));buttons.set(preset.id,b);$('protectButtons').append(b);
}
for(const item of core.BITS){
 const label=document.createElement('label'),box=document.createElement('input'),number=document.createElement('b'),text=document.createElement('span'),tag=document.createElement('small');
 box.type='checkbox';box.dataset.bit=String(item.bit);number.textContent=String(item.bit);tag.className=item.rec?'is-rec':'is-lab';
 box.onchange=()=>{const now=boardMask();if(now===null)return;const next=core.toggle(edited??now,item.bit,box.checked);edited=next===now?null:next;$('protectResult').textContent='';render();};
 label.append(box,number,text,tag);bits.set(item.bit,{box,text,tag,item});$('protectBits').append(label);
}
$('protectWrite').onclick=()=>{if(edited!==null)run(core.maskPlan(api.getState().params,edited),`NOAID_PROT ${core.sum(edited)}`);};
const boardMask=()=>{const v=core.value(api.getState().params,'NOAID_PROT');return v===null?null:Math.round(v)&63;};
// Static text: rebuilt only when the language changes.
function renderStatic(){
 const language=window.AtlasLanguage?.()||'ru';if(drawnLanguage===language)return;drawnLanguage=language;
 for(const [id,key] of [['protectTitle','title'],['protectBitsTitle','bits'],['protectValuesTitle','values'],['protectHelp','help'],['protectNote','note']])$(id).textContent=tr(key);
 $('protectRisk').textContent=tr('risk');$('protectMore').textContent=tr('more')+' ↗';
 for(const [id,b] of buttons){b.textContent=tr('b_'+id);b.title=tr('t_'+id);}
 for(const b of bits.values()){b.text.textContent=tr('bit_'+b.item.id);b.tag.textContent=tr(b.item.rec?'recTag':'labTag');}
}
function render(){
 const s=api.getState(),params=s.params,ready=s.connected&&!s.demo&&params.size>0&&!s.paramLoading;
 renderStatic();
 const st=ready?core.status(params):'noparams',known=st!=='noparams'&&st!=='unsupported',board=known?boardMask():null;
 if(board===null||edited===board)edited=null;
 const mask=edited??board;
 $('protectStatus').textContent=known?tr('s_'+st).replace('{mask}',core.sum(board)):tr(st);
 card.dataset.state=st==='recommended'?'active':known?'custom':st;
 const writable=known&&!busy&&api.canWrite();
 for(const [id,b] of buttons){const on=st===id;b.disabled=!writable||on;b.setAttribute('aria-pressed',String(on));const lead=id==='recommended'||on;b.classList.toggle('primary',lead);b.classList.toggle('ghost',!lead);}
 for(const [bit,b] of bits){b.box.disabled=!writable;b.box.checked=mask!==null&&(mask&bit)!==0;}
 $('protectRisk').hidden=mask===null||!core.risky(mask);
 const write=$('protectWrite');write.hidden=!known;write.disabled=!writable||edited===null;write.textContent=mask===null?'':tr(edited===null?'writeSame':'write').replace('{mask}',core.sum(mask));
 const rows=known?core.INFO.filter(n=>params.has(n)):[],box=$('protectValues');$('protectValuesTitle').hidden=!rows.length;box.replaceChildren();
 for(const name of rows){
  const v=core.value(params,name),rec=core.target(name),row=document.createElement('div'),a=document.createElement('small'),b=document.createElement('b');
  a.textContent=name;b.textContent=v===null?'—':String(Math.round(v*100)/100);
  if(rec!==null&&v!==null&&Math.abs(v-rec)>1e-3){row.className='is-other';b.textContent+=` · ${tr('rec').replace('{v}',String(rec))}`;}
  row.append(a,b);box.append(row);
 }
}
async function run(updates,label){
 if(busy||!api.canWrite())return;
 const s=api.getState();
 if(!updates.length){$('protectResult').textContent=tr('already');return;}
 const preview=updates.map(([n,v])=>`${n}: ${s.params.get(n)?.value??'—'} → ${v}`).join('\n'),mask=updates.find(([n])=>n==='NOAID_PROT')?.[1]??boardMask();
 if(!window.confirm(`${tr('confirm').replace('{label}',label)}\n\n${preview}${core.risky(mask)?`\n\n${tr('risk')}`:''}`))return;
 busy=true;$('protectResult').textContent='';render();
 try{
  const r=await api.writeNoaidProtection(updates,p=>{$('protectResult').textContent=`${tr('progress')}: ${p.done}/${p.total}${p.name?' · '+p.name:''}`;});
  edited=null;$('protectResult').textContent=`${tr('written')} (${r.done}/${r.total})`;
 }catch(e){$('protectResult').textContent=e.message;}
 finally{busy=false;render();}
}
for(const event of ['atlas:state','atlas:language','atlas:parameters'])window.addEventListener(event,render);
const refresh=()=>{if(!document.hidden)render();};let timer=setInterval(refresh,500);window.addEventListener('pagehide',()=>{clearInterval(timer);timer=null;});window.addEventListener('pageshow',()=>{if(!timer)timer=setInterval(refresh,500);render();});render();
})();
