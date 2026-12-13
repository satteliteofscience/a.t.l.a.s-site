(() => {
  'use strict';
  const words={
    short:['Короткие манёвры','Короткі маневри','Short manoeuvres'],
    hour:['Часовой полёт','Годинний політ','One-hour flight'],
    rapid:['Быстрый пилотаж','Швидкий пілотаж','Rapid aerobatics'],
    all:['Весь час','Уся година','Full hour'],
    turn:['Развороты','Розвороти','Turns'],banks:['Смена крена','Зміна крену','Bank reversals'],
    right:['Правая бочка','Права бочка','Right roll'],left:['Левая бочка','Ліва бочка','Left roll'],
    spin:['Вращение','Обертання','Rotation'],cruise:['Ровный участок','Рівна ділянка','Cruise'],
    after:['Выравнивание','Вирівнювання','Levelling'],
    stage:['Этап','Етап','Stage'],min:['мин','хв','min'],sec:['с','с','s'],metres:['м','м','m'],
    title:['01 / Час и пилотаж','01 / Година та пілотаж','01 / Endurance and aerobatics'],
    n:['6 записей · 2 на фильтр','6 записів · 2 на фільтр','6 runs · 2 per filter'],
    intro:[
      'Четыре отрезка по 15 минут. В каждом — развороты, смены крена, две бочки и попытка штопора. После часа на тех же фильтрах начинается быстрый пилотаж.',
      'Чотири відрізки по 15 хвилин. У кожному — розвороти, зміни крену, дві бочки та спроба штопора. Після години на тих самих фільтрах починається швидкий пілотаж.',
      'Each 15-minute block contains turns, bank reversals, two rolls and a spin attempt. After four blocks the same filters continue into rapid aerobatics.'
    ],
    burst:[
      'Сразу после часа полёта модель выполняет четыре бочки с чередованием направления без промежуточного выравнивания. После последней бочки сравниваем показания горизонта и движение самой модели.',
      'Одразу після години польоту модель виконує чотири бочки зі зміною напрямку без проміжного вирівнювання. Після останньої бочки порівнюємо покази горизонту та рух самої моделі.',
      'Immediately after one hour the model performs four alternating rolls without levelling in between. We then compare horizon recovery with the motion of the model itself.'
    ],
    note:[
      'Золотая линия показывает горизонт фильтра, белая пунктирная — эталон SIM. На карте — путь выбранной модели относительно начала часа. Ноль отдельного манёвра совпадает с концом команды. Карточки и график относятся к выбранному повтору.',
      'Золота лінія показує горизонт фільтра, біла пунктирна — еталон SIM. На мапі — шлях вибраної моделі відносно початку години. Нуль окремого маневру збігається з кінцем команди. Картки й графік показують вибраний повтор.',
      'The gold line is the filter horizon, dashed white is SIM truth. The map shows the selected model’s path relative to the start of the hour. Individual manoeuvres use command end as time zero. Cards and plot refer to the selected run.'
    ],
    instructions:[
      'Для обзора выбран темп 64×. Выберите четверть часа и манёвр, чтобы посмотреть его с обычной скоростью. Под таблицей доступны оба повтора.',
      'Для огляду вибрано темп 64×. Оберіть чверть години й маневр, щоб переглянути його зі звичайною швидкістю. Під таблицею доступні обидва повтори.',
      'The overview starts at 64×. Select a quarter and a manoeuvre for normal-speed playback. Both runs are available below the table.'
    ],
    spinNote:['Вращение со снижением. Установившийся штопор в этой модели не подтверждён.','Обертання зі зниженням. Усталений штопор у цій моделі не підтверджено.','Descending rotation. A developed spin was not established in this model.'],
    hint:['После команды показаны первые 30 секунд выравнивания.','Після команди показано перші 30 секунд вирівнювання.','The first 30 seconds after command end are shown.'],
    duration:['Наблюдение после серии','Спостереження після серії','Post-series observation'],
    change:['Δh — изменение высоты от начала часа.','Δh — зміна висоти від початку години.','Δh is height change from the start of the hour.'],
    last:['Последний ≥ 2°','Останній ≥ 2°','Last ≥ 2°'],
    at90:['RMS 80–90 с','RMS 80–90 с','RMS 80–90 s'],
    warn:[
      'У DCM ошибка возвращалась выше порога после первого двухсекундного интервала. Сравните время первого попадания и последнего отсчёта ≥ 2°. В обеих записях EKF3 после серии таких отсчётов не было.',
      'У DCM похибка знову перевищувала поріг після першого двосекундного інтервалу. Порівняйте перший успішний інтервал і останній відлік ≥ 2°. В обох повторах EKF3 після серії таких відліків не було.',
      'DCM exceeded the threshold again after its first two-second recovery. Compare that time with the last sample ≥ 2°. Neither EKF3 configuration reached 2° after the sequence in either run.'
    ],
    take:[
      'В обоих повторах NoAID показал наименьшую ошибку наклона на бочках, а EKF3 GPS — на разворотах, при смене крена и вращении со снижением. При этом RMS ошибки позиции за час у NoAID превысил 11 км, у GPS был около 2,2 м.',
      'В обох повторах NoAID мав найменшу похибку нахилу на бочках, а EKF3 GPS — на розворотах, змінах крену та обертанні зі зниженням. За годину RMS похибки позиції NoAID перевищив 11 км, у GPS був близько 2,2 м.',
      'In both runs NoAID had the smallest tilt RMS in the rolls, while EKF3 GPS led in turns, bank reversals and descending rotation. Hourly position RMS exceeded 11 km for NoAID and was about 2.2 m for GPS.'
    ],
    primary:['RMS за час','RMS за годину','Hour RMS'],rms:['RMS за манёвр','RMS за маневр','Manoeuvre RMS'],
    peak:['Пик','Пік','Peak'],pos:['Позиция RMS','Позиція RMS','Position RMS'],
    tilt:['До < 2°','До < 2°','To < 2°'],level:['Модель выровнялась','Модель вирівнялася','Model level'],
    tail:['RMS в конце','RMS наприкінці','Final RMS'],wind:['Ветер в конце','Вітер наприкінці','Final wind'],
    rmsChart:['Ошибка горизонта за час','Похибка горизонту за годину','Tilt error over one hour'],
    recovery:['Восстановление горизонта','Відновлення горизонту','Horizon recovery'],
    bins:['RMS в интервалах по 5 секунд. По горизонтали — минуты от начала часа.','RMS в інтервалах по 5 секунд. По горизонталі — хвилини від початку години.','Five-second RMS bins. The horizontal axis shows minutes since the start of the hour.'],
    bins2:['RMS за каждые полсекунды после команды. Шкала до 2° обрезает более высокие значения.','RMS за кожні пів секунди після команди. Шкала до 2° обрізає вищі значення.','Half-second RMS after the command. The 2° zoom clips larger values.'],
    detail:['Все этапы повтора','Усі етапи повтору','All stages of this run'],
    explain:[
      'Горизонт восстановлен, когда ошибка ниже 2° не менее 2 с подряд. Для модели требуются крен и тангаж по модулю ниже 5° и вертикальная скорость по модулю ниже 1 м/с в течение 2 с. Скорость вычислена по изменению высоты SIM за секунду. В таблице времени указано начало интервала. Прочерк означает, что критерий не выполнен за время наблюдения.',
      'Горизонт відновлено, коли похибка нижче 2° протягом щонайменше 2 с поспіль. Для моделі потрібні крен і тангаж за модулем менші за 5° та вертикальна швидкість за модулем менша за 1 м/с упродовж 2 с. Швидкість обчислено за зміною висоти SIM за секунду. Час відповідає початку інтервалу. Риска означає, що критерій не виконано за час спостереження.',
      'Horizon recovery requires two consecutive seconds below 2° error. Levelling requires two seconds with absolute roll and pitch below 5° and absolute vertical speed below 1 m/s. Speed uses the one-second change in SIM height. Times indicate the start of the interval. A dash means the criterion was not met in the observed window.'
    ],
    units:[
      'RMS наклона в градусах. Итоговый RMS на карточках относится к последним 20 с часа или последним 10 с наблюдения после манёвра. Ошибка позиции измеряется отдельно. У DCM отсутствуют записи POS.',
      'RMS нахилу в градусах. Кінцевий RMS на картках стосується останніх 20 с години або останніх 10 с спостереження після маневру. Похибку позиції вимірюємо окремо. У DCM немає записів POS.',
      'Tilt RMS in degrees. Final RMS uses the last 20 seconds of the hour or the last 10 seconds of post-manoeuvre observation. Position error is measured separately. DCM has no POS records.'
    ],
    method:['Как сравнивали','Як порівнювали','How to read the results'],
    methodology:[
      'Две независимые серии по три прогона виртуальной модели ATLAS 7,2 кг. В первом повторе после быстрого пилотажа наблюдали 90 с, во втором 180 с. Сравнивайте одинаковые интервалы. Углы рассчитаны по синхронным ATT и SIM на частоте 25 Гц. В плеере спокойные участки прорежены до 2,5 Гц. Траектории виртуального пилота различаются. Эти результаты описывают симулятор.',
      'Дві незалежні серії по три прогони віртуальної моделі ATLAS 7,2 кг. У першому повторі після швидкого пілотажу спостерігали 90 с, у другому 180 с. Порівнюйте однакові інтервали. Кути розраховано за синхронними ATT та SIM із частотою 25 Гц. У плеєрі на спокійних ділянках залишено 2,5 Гц. Траєкторії віртуального пілота різняться. Результати стосуються симулятора.',
      'Two independent series with three runs each of a virtual 7.2 kg ATLAS model. Observation after rapid aerobatics lasted 90 s in run 1 and 180 s in run 2. Compare equivalent intervals. Time-matched ATT and SIM at 25 Hz were used for metrics. Quiet sections are shown at 2.5 Hz. Trajectories flown by the simulated pilot differ. Results apply to this simulator.'
    ],
    limitations:[
      'NoAID работал с запуска на экспериментальной сборке, EKF3 GPS и DCM — на базовой. Только EKF3 GPS получал спутниковые фиксации. NoAID получил начальную позицию один раз. Задание ветра было 6 м/с, обучения ветру в NoAID не зарегистрировано. Устойчивый штопор не подтверждён. Переход GPS → NoAID изучался отдельно.',
      'NoAID працював від запуску на експериментальній збірці, EKF3 GPS і DCM — на базовій. Лише EKF3 GPS отримував супутникові фіксації. NoAID отримав початкову позицію один раз. Задана швидкість вітру 6 м/с, навчання вітру в NoAID не зафіксовано. Усталений штопор не підтверджено. Перехід GPS → NoAID досліджували окремо.',
      'NoAID used the experimental build from startup. EKF3 GPS and DCM used the baseline build. Only EKF3 GPS received satellite fixes. NoAID received one initial position. Wind was set to 6 m/s with no recorded NoAID wind learning. A developed spin was not confirmed. GPS → NoAID transitions were studied separately.'
    ],
    rep:['Повтор','Повтор','Run'],loading:['Загружаю результаты…','Завантажую результати…','Loading results…'],
    failed:['Ошибка загрузки. Повторить','Помилка завантаження. Повторити','Load failed. Retry']
  };
  const $=id=>document.getElementById(id),ids=['noaid','gps','dcm'],names=['ATLAS NoAID','EKF3 GPS','DCM'];
  const colors=['#a8e58c','#82cafd','#f6ad73'],cache=new Map();
  const keys=['turn','banks','right','left','spin'];
  let lang='ru',locale=0,page='',picked='hour',part=1,rep=1,version=0,redraw;
  const t=k=>words[k][locale];
  const fmt=(v,n=3)=>v.toLocaleString(lang,{minimumFractionDigits:n,maximumFractionDigits:n});
  const deg=v=>fmt(v)+'°';
  const seconds=n=>n===null?'—':(n<.04?'< '+fmt(.04,2):fmt(n,2))+' '+t('sec');
  const clock=sec=>[Math.floor(sec/60),Math.floor(sec%60)].map(v=>String(v).padStart(2,'0')).join(':');
  const base=k=>'data/sitl/hour72/run'+k+'/';
  const el=(tag,label,cls)=>{
    const node=document.createElement(tag);if(label!=null)node.textContent=label;
    if(cls)node.className=cls;
    return node;
  };
  function stage(meta,time){
    for(const [key,[a,b]] of Object.entries(meta.phases)){
      if(key==='hour'||key==='rapid')continue;
      if(time*1000>=a&&time*1000<b)return t(key.slice(0,-1));
      if(time*1000>=b&&time*1000<b+30000)return t('after');
    }
    return t('cruise');
  }
  function description(key){
    if(key==='hour'||key==='rapid')return t(key);
    const idx=Number(key.slice(-1));
    return t(key.slice(0,-1))+(key.startsWith('spin')?' '+(idx%2?7:13)+' '+t('sec'):'')+' · '+(idx-1)*15+'–'+idx*15+' '+t('min');
  }
  function pick(k,scroll=false){
    if(k==='rapid'&&page!=='rapid'){location.hash='rapid';return;}
    if(k!=='hour'&&k!=='rapid')part=Number(k.slice(-1));
    picked=k;
    if(page==='rapid'&&k!=='rapid'){location.hash='hour';return;}
    refresh();
    if(scroll)$('phase').scrollIntoView({block:'start'});
  }
  function tabs(){
    const buttons=(parent,entries)=>{
      parent.replaceChildren();
      entries.forEach(([label,active,click])=>{
        const button=el('button',label);button.type='button';
        button.setAttribute('aria-pressed',active);button.onclick=click;
        parent.append(button);
      });
    };
    $('h-picker').hidden=page!=='hour';
    buttons($('h-part'),[[t('all'),picked==='hour',()=>pick('hour')],...[1,2,3,4].map(i=>[
      (i-1)*15+'–'+i*15+' '+t('min'),picked!=='hour'&&part===i,()=>pick((picked==='hour'?'turn':picked.slice(0,-1))+i)
    ])]);
    buttons($('h-phases'),keys.map(k=>[t(k)+(k==='spin'?' '+(part%2?7:13)+' '+t('sec'):''),picked===k+part,()=>pick(k+part)]));
  }
  function details(meta){
    const body=$('longDetails');
    body.replaceChildren(el('div','02 / SITL','kicker'),el('h2',t('detail')+' '+rep),el('p',t('take'),'hint'),el('p',t('units'),'hint'));
    const table=el('table'),head=table.createTHead().insertRow();
    for(const title of [t('stage'),'NoAID','GPS','DCM'])head.append(el('th',title));
    const tbody=table.createTBody();
    const stages=Object.keys(meta.noaid.stats);
    for(const k of stages){
      const row=tbody.insertRow(),th=el('th');
      if(k===picked)row.setAttribute('data-on','');
      const btn=el('button',description(k));btn.type='button';
      btn.onclick=()=>{pick(k,true);$('phase').scrollIntoView({block:'start'});};
      th.scope='row';th.append(btn);row.append(th);
      const vals=ids.map(id=>meta[id].stats[k].tilt);
      for(const v of vals)row.append(el('td',deg(v),v===Math.min(...vals)?'best':''));
    }
    const box=el('div',null,'table-box');box.tabIndex=0;box.append(table);
    body.append(box,el('h3',t('method')),el('p',t('methodology'),'hint'),el('p',t('limitations'),'hint'));
    const links=el('div',null,'links');
    for(const i of [1,2]){
      const a=el('a',t('rep')+' '+i+' · CSV');
      a.href=base(i)+'windows.csv';a.download='ATLAS-hour-'+i+'.csv';links.append(a);
    }
    const note=el('a','FAQ · GPS → NoAID');note.href='faq.html#bias-handoff-40';links.append(note);
    body.append(links);
  }
  function populate(meta){
    const hour=picked==='hour',rapid=picked==='rapid';
    const duration=hour?3600:rapid?rep*90:30;
    $('phase').textContent=description(picked);
    $('what').textContent=hour?t('instructions'):rapid?t('duration')+' · '+duration+' '+t('sec'):picked.startsWith('spin')?t('spinNote'):t('hint');
    $('cards').replaceChildren();
    ids.forEach((id,i)=>{
      const row=meta[id].stats[picked];
      const card=el('article',null,'card'),detail=el('div',null,'detail');
      card.style.setProperty('--tint',colors[i]);
      card.append(el('h3',names[i]),el('div',deg(row.tilt),'value'),el('p',t(hour?'primary':'rms'),'sub'),detail);
      const stat=(k,value)=>{
        const line=el('div',null,'stat');
        line.append(el('span',t(k)),el('b',value));detail.append(line);
      };
      stat('peak',deg(row.peak));
      if(hour){
        stat('pos',row.pos===null?'—':fmt(row.pos,2)+' '+t('metres'));
        stat('wind',fmt(meta[id].windEnd,2)+' '+t('metres')+'/'+t('sec'));
      }else{
        stat('tilt',seconds(row.rec));
        if(rapid)stat('last',seconds(row.lastHigh));
        stat('level',seconds(row.level));
        if(rapid)stat('at90',deg(row.at90));
      }
      stat('tail',deg(row.tail));
      $('cards').append(card);
    });
    const traces=ids.map(id=>meta[id].stats[picked].trace);
    const title=t(hour?'rmsChart':'recovery');
    const chart={hour,title,clock,meta,duration,traces,min:t('min'),note:t('note')+' '+t('change'),stage,reload:refresh};
    window.HourView.chart=chart;
    document.querySelector('[data-t="recover"]').textContent=title;
    document.querySelector('[data-t="window"]').textContent=t(hour?'bins':'bins2');
    $('recnote').textContent=(rapid?t('warn')+' ':'')+t('explain');
    $('time').max=String(traces[0].length-1);$('time').value='0';
    $('time').setAttribute('aria-label',title);
    $('replay72').hidden=false;
    $('cards').hidden=false;$('plot').closest('.chart').hidden=false;
    details(meta);
    redraw();
    window.AtlasReplay.select(picked,lang,chart);
  }
  async function refresh(){
    const token=++version;
    window.AtlasReplay.stop();
    rep=Number($('rep').value);
    tabs();
    const dl=document.querySelector('.section-head .download');
    dl.href=base(rep)+'windows.csv';dl.download='ATLAS-hour-'+rep+'.csv';dl.textContent=t('rep')+' '+rep+' · CSV';
    if(cache.has(rep)){populate(cache.get(rep));return;}
    $('what').textContent=t('loading');
    $('phase').textContent=description(picked);
    $('cards').hidden=true;$('plot').closest('.chart').hidden=true;
    $('replay72').hidden=true;$('longDetails').replaceChildren();
    try{
      const res=await fetch(base(rep)+'series.json');
      if(!res.ok)throw Error('HTTP '+res.status);
      const meta=await res.json();
      if(token!==version)return;
      cache.set(rep,meta);populate(meta);
    }catch(e){
      if(token!==version)return;
      const btn=el('button',t('failed'));btn.onclick=refresh;$('what').replaceChildren(btn);
    }
  }
  function render(language,draw){
    ++version;
    lang=language;locale=['ru','uk','en'].indexOf(lang);redraw=draw;
    const next=['#hour','#rapid'].includes(location.hash)?location.hash.slice(1):'short';
    document.querySelectorAll('[data-h]').forEach(link=>{
      link.textContent=t(link.dataset.h);
      if(link.dataset.h===next)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
    });
    const short=next==='short';
    document.querySelectorAll('.short-only').forEach(block=>block.hidden=!short);
    $('phases').hidden=!short;$('longDetails').hidden=short;
    $('rep').options[2].hidden=!short;$('rep').options[2].disabled=!short;
    if(!short&&(page===''||page==='short'))$('rep').value='2';
    if(next!==page){
      if(next==='hour'&&!/\d$/.test(picked))picked='hour';
      if(next==='rapid')picked='rapid';
      if(short)picked='hour';
    }
    page=next;
    if(short){
      window.HourView.chart=null;
      $('cards').hidden=false;$('plot').closest('.chart').hidden=false;
      $('h-picker').hidden=true;
      const dl=document.querySelector('.section-head .download');
      dl.href='data/sitl/filter-max.csv';dl.download='';
      return false;
    }
    document.querySelector('.lead').textContent=t(page==='hour'?'intro':'burst');
    document.querySelector('[data-t="flights"]').textContent=t('n');
    document.querySelector('[data-t="lab"]').textContent=t('title');
    refresh();return true;
  }
  window.HourView={render,chart:null};
})();
