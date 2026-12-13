(() => {
  'use strict';
  const words = {
    back: ['На главную','На головну','Home'],
    title: ['Максимальный тест всех моделей фильтра','Максимальний тест усіх моделей фільтра','Ultimate test of all three filters'],
    lead: [
      'На обеих бочках ATLAS NoAID точнее удерживал горизонт. При вращении с потерей высоты меньшую ошибку показал EKF3 GPS. Точность горизонта и точность позиции расходятся особенно сильно к концу серии.',
      'На обох бочках ATLAS NoAID точніше тримав горизонт. Під час обертання з втратою висоти меншу похибку показав EKF3 GPS. Точність горизонту й точність позиції особливо різняться наприкінці серії.',
      'ATLAS NoAID tracked the horizon most closely in both rolls. EKF3 GPS had the smallest tilt error during descending rotation. The final interval shows how far position and horizon accuracy can diverge.'
    ],
    flights: ['21 прогон в симуляторе','21 прогін у симуляторі','21 simulation runs'],
    location: ['7,2 кг · виртуальный Днепр (UKDD)','7,2 кг · віртуальний Дніпро (UKDD)','7.2 kg · virtual Dnipro (UKDD)'],
    bias: ['Без добавленного смещения акселерометра','Без доданого зміщення акселерометра','No injected accelerometer bias'],
    lab: ['01 / Манёвры','01 / Маневри','01 / Manoeuvres'],
    download: ['Все повторы · CSV','Усі повтори · CSV','All runs · CSV'],
    data: ['Сводные данные · JSON','Зведені дані · JSON','Summary data · JSON'],
    calm: ['Штиль','Штиль','Calm'],
    wind: ['С ветром','З вітром','Wind'],
    banks: ['Смена крена','Зміна крену','Bank reversals'],
    right: ['Правая бочка','Права бочка','Right roll'],
    left: ['Левая бочка','Ліва бочка','Left roll'],
    spin: ['Вращение · 7 с','Обертання · 7 с','Rotation · 7 s'],
    extended: ['Вращение · 13 с','Обертання · 13 с','Rotation · 13 s'],
    final: ['Финал','Фінал','Final'],
    intro_right: ['У DCM медиана пиков достигла 30°. Обе версии EKF3 уже в начале следующего участка укладывались в порог 2°.','У DCM медіана піків сягнула 30°. Обидві версії EKF3 вже на початку наступної ділянки вкладалися в межі 2°.','The median peak reached 30° for DCM. Both EKF3 variants were within 2° from the start of the next interval.'],
    intro_left: ['Во всех трёх повторах DCM за 30 с так и не удержал ошибку ниже 2° две секунды подряд.','У всіх трьох повторах DCM за 30 с так і не втримав похибку нижче 2° дві секунди поспіль.','In all three runs DCM failed to sustain an error below 2° for two consecutive seconds within 30 s.'],
    intro_banks: ['Все три фильтра начали следующий участок с ошибкой меньше 2°. У EKF3 GPS минимальная ошибка за сам манёвр.','Усі три фільтри почали наступну ділянку з похибкою менш ніж 2°. В EKF3 GPS найменша похибка під час самого маневру.','All three started the next interval below 2°. EKF3 GPS had the lowest RMS error during the manoeuvre.'],
    intro_spin: ['Короткая попытка штопора дала около половины оборота вокруг вертикали. Установившийся штопор не подтверждён.','Коротка спроба штопора дала приблизно пів оберту навколо вертикалі. Усталений штопор не підтверджено.','The short spin attempt produced roughly half a turn about the vertical. A developed spin was not confirmed.'],
    intro_extended: ['В девяти дополнительных прогонах модель теряла высоту. Интеграл угловой скорости вокруг вертикали составил 458–464°. Этого недостаточно, чтобы подтвердить установившийся штопор.','У дев’яти додаткових прогонах модель втрачала висоту. Інтеграл кутової швидкості навколо вертикалі становив 458–464°. Цього недостатньо, щоб підтвердити усталений штопор.','In nine additional runs the model lost altitude. Angular rate integrated about the vertical was 458–464°. This alone does not establish a developed spin.'],
    rms: ['RMS за манёвр','RMS за маневр','Manoeuvre RMS'],
    peak: ['Пик','Пік','Peak'],
    range: ['Разброс RMS','Діапазон RMS','RMS range'],
    rec: ['До < 2°','До < 2°','Time to < 2°'],
    hits: ['В пороге','У межах','Met criterion'],
    after: ['RMS на 20–30 с','RMS на 20–30 с','RMS at 20–30 s'],
    sec: ['с','с','s'], m: ['м','м','m'], ms: ['м/с','м/с','m/s'],
    recover: ['Ошибка горизонта после манёвра','Похибка горизонту після маневру','Tilt error after the manoeuvre'],
    zoom: ['Шкала до 2°','Шкала до 2°','Zoom to 2°'],
    window: ['Отсчёт от конца команды. Каждая точка показывает медиану RMS за полсекунды. На увеличенной шкале значения выше 2° выходят за границу графика.','Відлік від кінця команди. Кожна точка показує медіану RMS за пів секунди. На збільшеній шкалі значення понад 2° виходять за межі графіка.','Time starts at command end. Each point shows the median half-second RMS. Values above 2° are clipped when zoomed.'],
    rule: ['Критерий восстановления — ошибка ниже 2° минимум две секунды подряд в первые 30 с. Указано начало такого интервала. «< 0,04 с» означает, что критерий выполнялся с первого отсчёта. Прочерк означает, что его достигли менее двух раз из трёх.','Критерій відновлення — похибка нижче 2° щонайменше дві секунди поспіль у перші 30 с. Вказано початок такого інтервалу. «< 0,04 с» означає, що критерій виконувався з першого відліку. Риска означає, що його досягли менш ніж двічі з трьох.','Recovery starts at the first sample of two consecutive seconds below 2° within 30 s. “< 0.04 s” means the first sample already qualifies. A dash means fewer than two of three runs qualified.'],
    stages: ['02 / Все этапы','02 / Усі етапи','02 / All stages'],
    horizon: ['Где точнее горизонт','Де точніший горизонт','Horizon accuracy by stage'],
    units: ['Среднеквадратическая ошибка наклона в градусах. В каждой строке выделено наименьшее значение.','Середньоквадратична похибка нахилу в градусах. У кожному рядку виділено найменше значення.','Root mean square tilt error in degrees. The lowest value in each row is highlighted.'],
    test: ['Этап','Етап','Stage'],
    history: ['Строка за 13 с относится к дополнительной серии. Финал относится к основной серии с вращением 7 с. Участки одной записи зависят от предыдущих манёвров.','Рядок за 13 с належить до додаткової серії. Фінал стосується основної серії з обертанням 7 с. На кожну ділянку запису впливають попередні маневри.','The 13 s row is from the extra series. The final row is from the main series with 7 s of rotation. Previous manoeuvres can affect each later stage.'],
    windtag: ['03 / Ветер и позиция','03 / Вітер і позиція','03 / Wind and position'],
    windtitle: ['Что удалось узнать о ветре','Що вдалося дізнатися про вітер','What the wind estimates show'],
    windintro: ['В симуляторе задание ветра изменилось с 0 до 6 м/с с постоянной времени 5 с. Пунктир показывает заданное значение. Внизу приведены медианы сообщений WIND за финальные 20 с измерений.','У симуляторі задану швидкість вітру змінили з 0 до 6 м/с зі сталою часу 5 с. Пунктир показує задане значення. Внизу наведено медіани повідомлень WIND за останні 20 с вимірювань.','The simulator wind setting changed from 0 to 6 m/s with a 5 s time constant. The dashed line marks the setting. Figures below the chart are median WIND reports over the final 20 s measurement window.'],
    windcurve: ['Оценка скорости ветра в первые 39 с','Оцінка швидкості вітру в перші 39 с','Estimated wind speed in the first 39 s'],
    windnote: ['Линии NoAID и DCM совпадают на нуле. В штиль EKF3 GPS уже показывал 1,80 м/с. По одной скорости нельзя судить о точности направления.','Лінії NoAID та DCM збігаються на нулі. У штиль EKF3 GPS уже показував 1,80 м/с. За самою швидкістю не можна оцінити точність напрямку.','NoAID and DCM overlap at zero. EKF3 GPS already reported 1.80 m/s during calm conditions. Speed alone does not establish direction accuracy.'],
    postitle: ['Ошибка позиции в финале','Похибка позиції у фіналі','Final position error'],
    poses: ['RMS горизонтального расстояния до позиции симулятора за 20 с. У DCM отсутствует запись POS.','RMS горизонтальної відстані до позиції симулятора за 20 с. У DCM відсутній запис POS.','RMS horizontal distance from simulator position over 20 s. No POS record was available for DCM.'],
    learn: ['NoAID получил позицию только на старте. В журнале нет новых событий обучения ветру, и оценка осталась нулевой. В этом сценарии обучение не наблюдалось. Результаты с повторными обновлениями позиции требуют отдельного сравнения.','NoAID отримав позицію лише на старті. У журналі немає нових подій навчання вітру, оцінка залишилася нульовою. У цьому сценарії навчання не спостерігалося. Результати з повторними оновленнями позиції потребують окремого порівняння.','NoAID received position only at startup. There were no new wind learning events in the log and the reported estimate stayed at zero. This run provides no evidence of learning. Repeated position updates would represent a different test.'],
    prior: ['Предыдущее исследование ветра · ATLAS 3.1 ↗','Попереднє дослідження вітру · ATLAS 3.1 ↗','Earlier wind study · ATLAS 3.1 ↗'],
    method: ['Методика и ограничения','Методика й обмеження','Method and limits'],
    m1: [
      'Программная симуляция ArduPlane 4.7.3 с моделью ATLAS 7,2 кг. В основной серии (r) по три прогона у каждого фильтра и ещё три у контрольной сборки NoAID. В дополнительной (extended) по три прогона у трёх фильтров. Всего 12 + 9. Реальный самолёт в испытании не участвовал.',
      'Програмна симуляція ArduPlane 4.7.3 з моделлю ATLAS 7,2 кг. В основній серії (r) по три прогони кожного фільтра та ще три контрольної збірки NoAID. У додатковій (extended) по три прогони трьох фільтрів. Загалом 12 + 9. Реальний літак у випробуванні участі не брав.',
      'ArduPlane 4.7.3 software simulation using the 7.2 kg ATLAS model. The main series (r) includes three runs per filter and three more with a control build of NoAID. The extended series adds three runs per filter. Total 12 + 9. No real aircraft was tested.'
    ],
    m2: [
      'ATLAS NoAID работал на экспериментальной сборке. Для EKF3 GPS, DCM и контроля NoAID (original) взята одна базовая сборка. В контроле RMS на правой и левой бочках составила 0,208° и 0,203°, в финале 0,119°. Три повтора не позволяют доказать преимущество одной сборки NoAID над другой.',
      'ATLAS NoAID працював на експериментальній збірці. Для EKF3 GPS, DCM і контролю NoAID (original) взято одну базову збірку. У контролі RMS на правій і лівій бочках становила 0,208° і 0,203°, у фіналі 0,119°. Трьох повторів недостатньо для доведення переваги однієї збірки NoAID над іншою.',
      'ATLAS NoAID ran on an experimental build. EKF3 GPS, DCM and the NoAID control (original) shared the baseline build. Control RMS was 0.208° and 0.203° in the right and left rolls and 0.119° in the final interval. Three repeats cannot establish superiority of either NoAID build.'
    ],
    m3: [
      'В NoAID заданы начальная позиция, точка дома и начало координат. NoAID и DCM с запуска не получали спутниковых фиксаций. DCM принял дом и начало координат, отдельное задание позиции отклонил. EKF3 GPS получал спутниковые данные симулятора. Переход GPS → NoAID и искусственное смещение акселерометра в эту серию не входили.',
      'Для NoAID задано початкову позицію, точку дому та початок координат. NoAID і DCM від запуску не отримували супутникових фіксацій. DCM прийняв дім і початок координат, окреме задання позиції відхилив. EKF3 GPS отримував супутникові дані симулятора. Перехід GPS → NoAID і штучне зміщення акселерометра в цю серію не входили.',
      'NoAID received an initial position, home and origin. NoAID and DCM had no satellite fixes from startup. DCM accepted home and origin but declined the separate initial position request. EKF3 GPS received simulated satellite data. GPS → NoAID transitions and injected accelerometer bias were outside the scope.'
    ],
    m4: [
      'Сценарий одинаковый, каждый прогон имеет собственную траекторию. Внешний виртуальный пилот использовал состояние модели для контроля высоты и границ этапов. Ошибка горизонта — угол между вертикалями ATT и SIM с совпадающим временем, 25 Гц. Ошибку курса он не учитывает.',
      'Сценарій однаковий, кожен прогін має власну траєкторію. Зовнішній віртуальний пілот використовував стан моделі для контролю висоти та меж етапів. Похибка горизонту — кут між вертикалями ATT та SIM з однаковим часом, 25 Гц. Похибку курсу він не враховує.',
      'Each run followed the same scenario with its own trajectory. An external simulated pilot used model state for altitude and stage boundaries. Tilt is the angle between the verticals from time-matched ATT and SIM records at 25 Hz. This excludes heading error.'
    ],
    m5: [
      'Сначала для каждого прогона считались RMS и максимум по этапу, затем медианы трёх повторов. Разброс показывает минимум и максимум RMS. Ветер на графике сгруппирован по секундам. Финал охватывает от 22 до 2 с до окончания сценария. Пустая ячейка CSV означает, что метрика недоступна или неприменима.',
      'Спершу для кожного прогону обчислено RMS та максимум за етап, далі медіани трьох повторів. Діапазон показує мінімум і максимум RMS. Вітер на графіку згруповано за секундами. Фінал охоплює від 22 до 2 с до завершення сценарію. Порожня клітинка CSV означає, що метрика недоступна або не застосовується.',
      'Stage RMS and peak are calculated per run, then summarised by the median of three runs. Ranges show the minimum and maximum RMS. Wind points use one-second bins. The final window spans 22 to 2 seconds before the end. Empty CSV cells mean unavailable or inapplicable.'
    ],
    fail: ['Не удалось загрузить сводку. Скачать CSV','Не вдалося завантажити дані. Завантажити CSV','Summary unavailable. Download CSV']
  };
  const $ = id => document.getElementById(id);
  const ids = ['noaid','gps','dcm'];
  const names = ['ATLAS NoAID','EKF3 GPS','DCM'];
  const colors = ['#a8e58c','#82cafd','#f6ad73'];
  const langs = ['ru','uk','en'];
  const phases = ['right','left','banks','spin','extended'];
  let lang = 'ru', phase = 'right', zoom = false, data;
  try { const pref=localStorage.getItem('atlas-language'); if(langs.includes(pref)) lang=pref; } catch {}
  const t = key => words[key][langs.indexOf(lang)];
  const fmt = (n,d=3) => n.toLocaleString(lang,{minimumFractionDigits:d,maximumFractionDigits:d});
  const deg = n => fmt(n)+'°';
  const seconds = n => fmt(n,2)+' '+t('sec');
  const add = (parent, tag, text, cls) => {
    const a=document.createElement(tag);
    if (text!==undefined) a.textContent=text;
    if (cls) a.className=cls;
    parent.append(a);
    return a;
  };
  function stat(box,key,value) {
    const row=add(box,'div','','stat');
    add(row,'span',key);
    add(row,'b',value);
  }
  function tint(el,i) { el.style.setProperty('--tint',colors[i]); }
  function legend(box, values) {
    box.replaceChildren();
    names.forEach((name,i)=>{
      const item=add(box,'span');
      tint(add(item,'b',name+' '),i);
      item.append(values[i]);
    });
  }
  function cards() {
    $('cards').replaceChildren();
    $('phase').textContent=t(phase);
    $('what').textContent=t('intro_'+phase);
    for(const button of $('phases').children) button.setAttribute('aria-pressed',button.dataset.key===phase);
    ids.forEach((id,i)=>{
      const row=data[id][phase], box=add($('cards'),'article','','card');
      tint(box,i);
      add(box,'h3',names[i]);
      add(box,'div',deg(row.tilt),'value');
      add(box,'p',t('rms'),'sub');
      const detail=add(box,'div','','detail');
      stat(detail,t('peak'),deg(row.peak));
      stat(detail,t('range'),fmt(row.lo)+'–'+deg(row.hi));
      stat(detail,t('rec'),row.rec===null?'—':row.rec<0.04?'< '+seconds(.04):seconds(row.rec));
      stat(detail,t('hits'),row.hits+' / 3');
      stat(detail,t('after'),deg(row.after));
    });
    draw(false);
    window.AtlasReplay?.select(phase,lang);
  }
  function draw(wind) {
    if (!data || $('results').hidden) return;
    const canvas=$(wind?'wind':'plot'), ctx=canvas.getContext('2d');
    const live=wind?null:window.HourView?.chart;
    const series=live?.traces||ids.map(id=>wind?data[id].curve:data[id][phase].trace);
    const w=canvas.clientWidth, h=canvas.clientHeight, ratio=Math.min(window.devicePixelRatio||1,3);
    if(w<65 || h<50) return;
    const width=Math.round(w*ratio), height=Math.round(h*ratio);
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,w,h);
    const max=wind?8:zoom?2:Math.max(2,Math.ceil(Math.max(...series.flat())/2)*2);
    const duration=wind?39:live?.duration||30, L=40, R=w-24, T=16, B=h-31, n=series[0].length;
    const x=j=>L+(R-L)*(j+.5)/n, y=v=>B-(B-T)*v/max;
    const line=(x0,y0,x1,y1,stroke,dash=[])=>{
      ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.setLineDash(dash);
      ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke();
    };
    ctx.font='12px Consolas,monospace';
    ctx.fillStyle='#b0bdb1';ctx.textAlign='right';
    for(let j=0;j<=4;j++){
      const val=max*j/4, y0=y(val);
      line(L,y0,R,y0,'#304137');
      ctx.fillText(fmt(val,Number.isInteger(val)?0:1)+(wind?'':'°'),L-6,y0+4);
    }
    ctx.textAlign='center';
    const steps=w<480||wind?3:6;
    for(let j=0;j<=steps;j++){
      const p=L+(R-L)*j/steps;
      ctx.fillText(live?.hour?(60*j/steps)+' '+live.min:(duration*j/steps)+' '+t('sec'),p,h-8);
    }
    if(wind) line(L,y(6),R,y(6),'#e9ce7f',[6,4]);
    else if(max>2) line(L,y(2),R,y(2),'#e9ce7f',[6,4]);
    ctx.save();ctx.beginPath();ctx.rect(L,T-1,R-L,B-T+4);ctx.clip();
    series.forEach((values,i)=>{
      ctx.strokeStyle=colors[i];ctx.lineWidth=2.5;
      ctx.setLineDash(i===1?[8,3]:i===2?[3,3]:[]);
      ctx.beginPath();
      values.forEach((v,j)=>{if(j===0)ctx.moveTo(x(j),y(v));else ctx.lineTo(x(j),y(v));});
      ctx.stroke();
    });
    ctx.restore();
    canvas.setAttribute('aria-label',wind?t('windcurve')+' · '+t('ms'):live?.title||t('recover')+' · '+t(phase));
    if (wind) return;
    const j=Number($('time').value);
    line(x(j),T,x(j),B,'#fbf2d9',[3,3]);
    series.forEach((s,i)=>{
      if(s[j]>max)return;
      ctx.fillStyle=colors[i];ctx.beginPath();ctx.arc(x(j),y(s[j]),4,0,2*Math.PI);ctx.fill();
    });
    $('stamp').textContent=live?.hour?live.clock(j*5):fmt(j/2,1)+'–'+fmt((j+1)/2,1)+' '+t('sec');
    $('time').setAttribute('aria-valuetext',$('stamp').textContent);
    legend($('readings'),series.map(s=>deg(s[j])));
  }
  function render(){
    document.documentElement.lang=lang;
    document.title=t('title')+' · A.T.L.A.S.';
    document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
    document.querySelector('[data-t="windcurve"]').textContent=t('windcurve')+' · '+t('ms');
    document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===lang));
    if(!data)return;
    $('status').hidden=true;$('results').hidden=false;
    if(window.HourView?.render(lang,()=>draw(false)))return;
    $('time').max='59';
    $('time').value=String(Math.min(59,Number($('time').value)));
    $('phases').replaceChildren();
    for(const key of phases){
      const button=add($('phases'),'button',t(key));
      button.type='button';button.dataset.key=key;
      button.onclick=()=>{phase=key;cards();};
    }
    $('time').setAttribute('aria-label',t('recover'));
    $('rows').replaceChildren();
    for(const key of ['calm','wind','banks','right','left','spin','extended','final']){
      const tr=add($('rows'),'tr'), values=ids.map(id=>data[id][key].tilt);
      add(tr,'th',t(key)).scope='row';
      for(const v of values)add(tr,'td',deg(v),v===Math.min(...values)?'best':'');
    }
    $('method').replaceChildren();
    for(const k of ['m1','m2','m3','m4','m5']) add($('method'),'p',t(k));
    legend($('wind-values'),ids.map(id=>fmt(data[id].final.wind,2)+' '+t('ms')));
    $('pos').replaceChildren();
    ids.forEach((id,i)=>{
      const pos=data[id].final.pos;
      stat($('pos'),names[i],pos===null?'—':fmt(pos,2)+' '+t('m'));
      const el=$('pos').lastElementChild.firstElementChild;
      el.className='pos-label';tint(el,i);
    });
    $('status').hidden=true;$('results').hidden=false;
    cards();draw(true);
  }
  document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>{
    lang=el.dataset.lang;
    try{localStorage.setItem('atlas-language',lang);}catch{}
    render();
  });
  $('zoom').onclick=()=>{zoom=!zoom;$('zoom').setAttribute('aria-pressed',zoom);draw(false);};
  $('time').oninput=()=>{
    draw(false);
    window.AtlasReplay?.seek((Number($('time').value)+.5)*(window.HourView?.chart?.hour?5:.5));
  };
  window.addEventListener('atlas:replay-bin',event=>{
    const bin=String(event.detail);
    if($('time').value!==bin){$('time').value=bin;draw(false);}
  });
  function seek(e){
    const rect=$('plot').getBoundingClientRect();
    const top=Number($('time').max);
    const i=Math.floor((e.clientX-rect.left-40)*(top+1)/(rect.width-64));
    $('time').value=String(Math.min(top,Math.max(0,i)));$('time').oninput();
  }
  $('plot').onpointerdown=seek;
  $('plot').onpointermove=e=>{if(e.buttons===1)seek(e);};
  const redraw=()=>{draw(false);draw(true);};
  if('ResizeObserver' in window)new ResizeObserver(redraw).observe(document.querySelector('main'));
  else window.addEventListener('resize',redraw);
  window.addEventListener('hashchange',render);
  render();
  fetch('data/sitl/filter-max.json').then(response=>{
    if(!response.ok)throw new Error('HTTP '+response.status);
    return response.json();
  }).then(json=>{data=json;render();}).catch(error=>{
    console.error(error);
    data=null;$('results').hidden=true;$('status').hidden=false;
    const a=add($('status'),'a',t('fail'));a.href='data/sitl/filter-max.csv';a.dataset.t='fail';
  });
})();
