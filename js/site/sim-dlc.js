/* A.T.L.A.S. Sim DLC card: the installer lives in the private R2 bucket and is downloaded through the PIN gateway.
 * The page knows nothing about the file in advance: its name, size and SHA-256 come from the gateway catalogue, so the card stays
 * in the "being prepared" state until the installer is really published, and the numbers shown can never differ from the file. */
(()=>{
'use strict';
const APP_ID='atlas-sim';
const text={
ru:{
 title:'Симулятор полёта A.T.L.A.S. Sim',
 description:'Полёт на нашей модели с прошивкой A.T.L.A.S. (NoAID) прямо на ПК: FlightGear, управление с TX16S, Xbox 360 или клавиатуры, панель SkyLine LRS и Mission Planner с плагином позиции — в одном окне управления.',
 os:'Windows 10 / 11 · 64 бит',
 download:'Скачать установщик · по PIN',
 pending:'Установщик готовится к публикации',
 pinNote:'Скачивание защищено PIN-кодом проекта — тем же, что для прошивок. После загрузки сверь SHA-256.',
 downloadNote:'Установщик пока без цифровой подписи, а файл новый: Microsoft Edge и SmartScreen могут написать, что файл «редко скачивают». Как его открыть — в разделе «Установка, управление и состав».',
 guideTitle:'Установка, управление и состав',
 unsigned:'Это предупреждение о репутации нового файла, а не вердикт антивируса. Чтобы убедиться, что файл не подменён, сверь его SHA-256 с указанным ниже (PowerShell: Get-FileHash путь\\к\\файлу.exe). Если Edge блокирует загрузку, открой меню «…» у файла в списке загрузок и выбери «Сохранить» (при необходимости «Показать больше» → «Всё равно сохранить»); при запуске в окне SmartScreen нажми «Подробнее» → «Выполнить в любом случае».',
 step1:"Скачай установщик по PIN и запусти его. По желанию отметь Mission Planner, FlightGear и «Следящая антенна». Эта галочка добавляет управление и карту антенны во встроенную панель.",
 step2:'FlightGear 2024.1 (установщик ≈ 79 МиБ и данные ≈ 1,8 ГиБ) скачивается с официальных серверов flightgear.org. Нужны интернет и около 5 ГБ места на время установки; загрузка продолжается после обрыва. Права администратора Windows запрашивает только установщик FlightGear.',
 step3:'Открой «A.T.L.A.S. Sim»: окно управления запускает симулятор и FlightGear вместе. Выбери устройство — TX16S, Xbox 360 или клавиатура; схема его управления показана на странице «Управление».',
 controls:'ARM и DISARM — удержание 1 с: Xbox — RT и LT (Start — оба действия), клавиатура — Enter и Backspace, TX16S — руль вправо/влево на 2 с при минимальном газе; сначала верни руль в центр. DISARM срабатывает на земле; в воздухе борт его отклонит, а окно покажет причину. Спуск с катапульты: Xbox — RB, клавиатура — Space, TX16S — USB-кнопка 1 (CH9, нужен микс на тумблер). Любые кнопки можно переназначить.',
 network:"Полётная симуляция работает внутри ПК. Карта антенны использует OpenStreetMap и общий кэш с мини-картой FlightGear; для новой местности нужен интернет. Реальная антенна подключается по Ethernet только после отдельного выбора.",
 antenna:"1.0.2 · Следящая антенна: Панель → Стежна антена → Подключить → калибровка севера → ARM → АВТО. По умолчанию устройство виртуальное. Для сравнения доступны NAV из EKF/Dead Reckoning и SIM — истинная позиция модели. Mission Planner и TrackerBoard для Mirror не нужны. Можно вручную вращать антенну, задавать азимут и ставить её позицию на карте. При потере координат AUTO останавливается; после восстановления его включает оператор. Виртуальная модель не проверяет механику и радиолинию реального устройства.",
 license:'Программа собрана из открытых компонентов (ArduPlane и Mission Planner — GPL v3, FlightGear — GPL); тексты лицензий лежат в папке программы. Исходный код частей на основе ArduPlane выдаётся лично по запросу: напиши через «Как запросить поддержку» в разделе загрузок.'
},
uk:{
 title:'Симулятор польоту A.T.L.A.S. Sim',
 description:'Політ на нашій моделі з прошивкою A.T.L.A.S. (NoAID) просто на ПК: FlightGear, керування з TX16S, Xbox 360 або клавіатури, панель SkyLine LRS і Mission Planner з плагіном позиції — в одному вікні керування.',
 os:'Windows 10 / 11 · 64 біт',
 download:'Завантажити інсталятор · за PIN',
 pending:'Інсталятор готується до публікації',
 pinNote:'Завантаження захищене PIN-кодом проєкту — тим самим, що для прошивок. Після завантаження звір SHA-256.',
 downloadNote:'Інсталятор поки без цифрового підпису, а файл новий: Microsoft Edge і SmartScreen можуть написати, що файл «рідко завантажують». Як його відкрити — у розділі «Встановлення, керування та склад».',
 guideTitle:'Встановлення, керування та склад',
 unsigned:'Це попередження про репутацію нового файлу, а не вердикт антивіруса. Щоб переконатися, що файл не підмінено, звір його SHA-256 з наведеним нижче (PowerShell: Get-FileHash шлях\\до\\файлу.exe). Якщо Edge блокує завантаження, відкрий меню «…» біля файлу в списку завантажень і вибери «Зберегти» (за потреби «Показати більше» → «Усе одно зберегти»); під час запуску у вікні SmartScreen натисни «Докладніше» → «Усе одно запустити».',
 step1:"Завантаж інсталятор за PIN і запусти його. За бажанням познач Mission Planner, FlightGear і «Стежна антена». Ця галочка додає керування та мапу антени у вбудовану панель.",
 step2:'FlightGear 2024.1 (інсталятор ≈ 79 МіБ і дані ≈ 1,8 ГіБ) завантажується з офіційних серверів flightgear.org. Потрібні інтернет і близько 5 ГБ місця на час встановлення; завантаження продовжується після обриву. Права адміністратора Windows запитує лише інсталятор FlightGear.',
 step3:'Відкрий «A.T.L.A.S. Sim»: вікно керування запускає симулятор і FlightGear разом. Обери пристрій — TX16S, Xbox 360 або клавіатура; схема його керування показана на сторінці «Керування».',
 controls:'ARM і DISARM — утримання 1 с: Xbox — RT і LT (Start — обидві дії), клавіатура — Enter і Backspace, TX16S — кермо вправо/вліво на 2 с при мінімальному газі; спочатку поверни кермо в центр. DISARM спрацьовує на землі; в повітрі борт його відхилить, а вікно покаже причину. Спуск із катапульти: Xbox — RB, клавіатура — Space, TX16S — USB-кнопка 1 (CH9, потрібен мікс на тумблер). Будь-які кнопки можна перепризначити.',
 network:"Польотна симуляція працює всередині ПК. Мапа антени використовує OpenStreetMap і спільний кеш із мінікартою FlightGear; для нової місцевості потрібен інтернет. Справжня антена підключається через Ethernet лише після окремого вибору.",
 antenna:"1.0.2 · Стежна антена: Панель → Стежна антена → Підключити → калібрування півночі → ARM → АВТО. Типово пристрій віртуальний. Для порівняння доступні NAV із EKF/Dead Reckoning і SIM — істинна позиція моделі. Mission Planner і TrackerBoard для Mirror не потрібні. Можна вручну обертати антену, задавати азимут і ставити її позицію на мапі. При втраті координат AUTO припиняється; після відновлення його вмикає оператор. Віртуальна модель не перевіряє механіку та радіолінію справжнього пристрою.",
 license:'Програма зібрана з відкритих компонентів (ArduPlane і Mission Planner — GPL v3, FlightGear — GPL); тексти ліцензій лежать у папці програми. Вихідний код частин на основі ArduPlane видається особисто на запит: напиши через «Як запросити підтримку» у розділі завантажень.'
},
en:{
 title:'A.T.L.A.S. Sim flight simulator',
 description:'Fly our model with the A.T.L.A.S. (NoAID) firmware on a PC: FlightGear, control from a TX16S, an Xbox 360 pad or the keyboard, the SkyLine panel and Mission Planner with the position plugin — in one control window.',
 os:'Windows 10 / 11 · 64-bit',
 download:'Download installer · PIN',
 pending:'The installer is being prepared for release',
 pinNote:'The download is protected by the project PIN — the same one as for the firmware. Compare the SHA-256 after downloading.',
 downloadNote:'The installer has no digital signature yet and the file is new: Microsoft Edge and SmartScreen may say it is “not commonly downloaded”. How to open it is in “Installation, controls and contents”.',
 guideTitle:'Installation, controls and contents',
 unsigned:'This is a reputation warning about a new file, not an antivirus verdict. To make sure the file has not been replaced, compare its SHA-256 with the one below (PowerShell: Get-FileHash path\\to\\file.exe). If Edge blocks the download, open the “…” menu of the file in the downloads list and choose “Keep” (if needed “Show more” → “Keep anyway”); when you run it, click “More info” → “Run anyway” in the SmartScreen window.',
 step1:"Download the installer with the PIN and run it. Optionally select Mission Planner, FlightGear and Tracking antenna. The antenna checkbox adds its controls and map to the embedded panel.",
 step2:'FlightGear 2024.1 (installer ≈ 79 MiB and data ≈ 1.8 GiB) is downloaded from the official flightgear.org servers. You need internet access and about 5 GB of free space during setup; an interrupted download resumes. Only the FlightGear installer asks Windows for administrator rights.',
 step3:'Open “A.T.L.A.S. Sim”: the control window starts the simulator and FlightGear together. Pick a device — TX16S, Xbox 360 or keyboard; its control scheme is shown on the “Controls” page.',
 controls:'ARM and DISARM take a 1 s hold: Xbox — RT and LT (Start does both), keyboard — Enter and Backspace, TX16S — hold rudder right/left for 2 s at idle throttle, centering it first. DISARM works on the ground; in the air the aircraft refuses it and the window shows why. Catapult release: Xbox — RB, keyboard — Space, TX16S — USB button 1 (CH9, needs a mix on a switch). Every button can be reassigned.',
 network:"Flight simulation runs inside the PC. The antenna map uses OpenStreetMap and shares the FlightGear mini-map cache; new areas need internet access. Real antenna Ethernet access requires an explicit device selection.",
 antenna:"1.0.2 · Tracking antenna: Panel → Стежна антена → Connect → North calibration → ARM → AUTO. The default device is virtual. Choose NAV from EKF/Dead Reckoning or SIM model truth for comparison. No Mission Planner or TrackerBoard is needed for Mirror. Manual rotation, target azimuth and map placement are available. Stale coordinates stop AUTO; fresh data does not resume it until the operator requests it. The virtual model does not verify real antenna mechanics or radio performance.",
 license:'The program is built from open components (ArduPlane and Mission Planner — GPL v3, FlightGear — GPL); the licence texts are in the program folder. The source code of the ArduPlane-based parts is handed out personally on request: write through “Request board support” in the downloads section.'
}};
const $=id=>document.getElementById(id);
const button=$('simDownload'),pending=$('simPending');
if(!button||!pending)return;
let entry=null;
const lang=()=>window.AtlasI18n?.lang||document.documentElement.lang||'ru';
const mib=bytes=>{const v=(bytes/1048576).toFixed(1);return (lang()==='en'?v:v.replace('.',','))+' MiB';};
function paint(){
 const available=!!entry;
 button.hidden=!available;
 pending.hidden=available;
 if(!available)return;
 $('simVersion').textContent='v'+entry.version;
 $('simSize').textContent=mib(entry.bytes);
 $('simShaLabel').textContent='SHA-256 · '+entry.filename;
 $('simSha').textContent=entry.sha256;
}
function translate(){
 const dict=text[lang()]||text.ru;
 document.querySelectorAll('[data-sim-text]').forEach(element=>{
  const phrase=dict[element.dataset.simText];
  if(phrase)element.textContent=phrase;
 });
 paint();
}
const newer=(a,b)=>{
 const x=a.version.split('.').map(Number),y=b.version.split('.').map(Number);
 for(let i=0;i<3;i++){const d=(y[i]||0)-(x[i]||0);if(d)return d;}
 return b.timestamp-a.timestamp;
};
async function refresh(){
 let list=[];
 try{list=await window.AtlasFirmwareCatalog?.apps?.()||[];}catch{list=[];}
 entry=list.filter(item=>item.app_id===APP_ID).sort(newer)[0]||null;
 paint();
}
button.addEventListener('click',async()=>{
 if(!entry||!window.AtlasFirmwareAccess)return;
 try{button.disabled=true;await window.AtlasFirmwareAccess.download(entry);}
 catch(error){if(error?.message!=='Access cancelled')window.alert(error?.message||'Download failed');}
 finally{button.disabled=false;}
});
window.addEventListener('atlas:languagechange',translate);
translate();
void refresh();
// A release published while the page is open shows up after the visitor comes back to the tab.
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!entry)void refresh();});
})();
