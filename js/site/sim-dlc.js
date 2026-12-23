/* A.T.L.A.S. Sim DLC card: the installer lives in the private R2 bucket and is downloaded through the PIN gateway.
 * The page knows nothing about the file in advance: its name, size and SHA-256 come from the gateway catalogue, so the card stays
 * in the "being prepared" state until the installer is really published, and the numbers shown can never differ from the file. */
(()=>{
'use strict';
const APP_ID='atlas-sim';
const text={
ru:{
 title:'Симулятор полёта A.T.L.A.S. Sim',
 description:'Полёт на нашей модели с прошивкой A.T.L.A.S. 4.1 прямо на ПК: FlightGear, управление с TX16S, Xbox 360 или клавиатуры, отказы датчиков и дрейф для проверки защиты NoAID, панель SkyLine LRS и Mission Planner — в одном окне управления.',
 os:'Windows 10 / 11 · 64 бит',
 download:'Скачать установщик · по PIN',
 pending:'Установщик пока недоступен. Попробуй обновить страницу.',
 pinNote:'Скачивание защищено PIN-кодом проекта — тем же, что для прошивок. После загрузки сверь SHA-256.',
 downloadNote:'Установщик пока без цифровой подписи, а файл новый: Microsoft Edge и SmartScreen могут написать, что файл «редко скачивают». Как его открыть — в разделе «Установка, управление и состав».',
 guideTitle:'Установка, управление и состав',
 unsigned:'Это предупреждение о репутации нового файла, а не вердикт антивируса. Чтобы убедиться, что файл не подменён, сверь его SHA-256 с указанным ниже (PowerShell: Get-FileHash путь\\к\\файлу.exe). Если Edge блокирует загрузку, открой меню «…» у файла в списке загрузок и выбери «Сохранить» (при необходимости «Показать больше» → «Всё равно сохранить»); при запуске в окне SmartScreen нажми «Подробнее» → «Выполнить в любом случае».',
 step1:"Скачай установщик по PIN и запусти его. По желанию отметь Mission Planner, FlightGear и «Следящая антенна». Эта галочка добавляет управление и карту антенны во встроенную панель.",
 step2:'FlightGear 2024.1 (установщик ≈ 79 МиБ и данные ≈ 1,8 ГиБ) скачивается с официальных серверов flightgear.org. Нужны интернет и около 5 ГБ места на время установки; загрузка продолжается после обрыва. Права администратора Windows запрашивает только установщик FlightGear.',
 step3:'Открой «A.T.L.A.S. Sim»: окно управления запускает симулятор и FlightGear вместе. Выбери устройство — TX16S, Xbox 360 или клавиатура; схема его управления показана на странице «Управление».',
 controls:'ARM и DISARM — удержание 1 с: Xbox — RT и LT (Start — оба действия), клавиатура — Enter и Backspace, TX16S — руль вправо/влево на 2 с при минимальном газе; сначала верни руль в центр. DISARM срабатывает на земле; в воздухе борт его отклонит, а окно покажет причину. Спуск с катапульты: Xbox — RB, клавиатура — Space, TX16S — SH / CH9 в обновлённой ATL-FG: −100% ожидание, +100% спуск (USB-кнопка 1). Любые кнопки можно переназначить.',
 news:'1.1.2 · панель SkyLine 1.21.4: после смены ID или перезапуска борта параметры перечитываются сами. С версии 1.1.1: переработанная следящая антенна, команды пульта по UDP симулятор принимает только с этого ПК. С версии 1.1.0: прошивка 4.1 с защитами NoAID, профиль 44 включён сразу, страница «Датчики и NoAID»: пропадание, зависание, сдвиг и шум Пито, барометров, гироскопов, акселерометров, компасов и GPS, дрейф гироскопов на прогреве и переключение профилей 0, 44, 62 и 63. Так видно разницу: дай один и тот же отказ на профиле 0 и на профиле 44. Отказ снимается сам и нигде не сохраняется. В панели также защита NoAID, поворотная камера и газ на взлёте. При обновлении с 1.0.x прежние параметры симулятора остаются в копии.',
 network:"Полётная симуляция работает внутри ПК. Карта антенны берётся из файлов SkyLine LRS (папка maps); без них видны только ранее загруженные участки мини-карты FlightGear. Реальная антенна подключается по Ethernet только после отдельного выбора.",
 antenna:"SH / CH9 запускает катапульту только перед взлётом; удержание и переподключение USB не повторяют импульс. В установщике отметь «Следящая антенна»: доступны виртуальное устройство, ручной поворот, позиция и север одной кнопкой, AUTO, источники NAV и SIM. Если AUTO уже разрешено, после потери и возврата координат слежение продолжается само; отменяют его «СТОП», ручной режим и DISARM. Виртуальная антенна останавливается на ±270°, чтобы не скручивать кабель; на настоящую плату это ограничение не распространяется. Виртуальная модель не проверяет механику и радиолинию настоящей антенны.",
 license:'Программа собрана из открытых компонентов (ArduPlane и Mission Planner — GPL v3, FlightGear — GPL); тексты лицензий лежат в папке программы. Исходный код частей на основе ArduPlane выдаётся лично по запросу: напиши через «Как запросить поддержку» в разделе загрузок.'
},
uk:{
 title:'Симулятор польоту A.T.L.A.S. Sim',
 description:'Політ на нашій моделі з прошивкою A.T.L.A.S. 4.1 просто на ПК: FlightGear, керування з TX16S, Xbox 360 або клавіатури, відмови датчиків і дрейф для перевірки захисту NoAID, панель SkyLine LRS і Mission Planner — в одному вікні керування.',
 os:'Windows 10 / 11 · 64 біт',
 download:'Завантажити інсталятор · за PIN',
 pending:'Інсталятор поки недоступний. Спробуй оновити сторінку.',
 pinNote:'Завантаження захищене PIN-кодом проєкту — тим самим, що для прошивок. Після завантаження звір SHA-256.',
 downloadNote:'Інсталятор поки без цифрового підпису, а файл новий: Microsoft Edge і SmartScreen можуть написати, що файл «рідко завантажують». Як його відкрити — у розділі «Встановлення, керування та склад».',
 guideTitle:'Встановлення, керування та склад',
 unsigned:'Це попередження про репутацію нового файлу, а не вердикт антивіруса. Щоб переконатися, що файл не підмінено, звір його SHA-256 з наведеним нижче (PowerShell: Get-FileHash шлях\\до\\файлу.exe). Якщо Edge блокує завантаження, відкрий меню «…» біля файлу в списку завантажень і вибери «Зберегти» (за потреби «Показати більше» → «Усе одно зберегти»); під час запуску у вікні SmartScreen натисни «Докладніше» → «Усе одно запустити».',
 step1:"Завантаж інсталятор за PIN і запусти його. За бажанням познач Mission Planner, FlightGear і «Стежна антена». Ця галочка додає керування та мапу антени у вбудовану панель.",
 step2:'FlightGear 2024.1 (інсталятор ≈ 79 МіБ і дані ≈ 1,8 ГіБ) завантажується з офіційних серверів flightgear.org. Потрібні інтернет і близько 5 ГБ місця на час встановлення; завантаження продовжується після обриву. Права адміністратора Windows запитує лише інсталятор FlightGear.',
 step3:'Відкрий «A.T.L.A.S. Sim»: вікно керування запускає симулятор і FlightGear разом. Обери пристрій — TX16S, Xbox 360 або клавіатура; схема його керування показана на сторінці «Керування».',
 controls:'ARM і DISARM — утримання 1 с: Xbox — RT і LT (Start — обидві дії), клавіатура — Enter і Backspace, TX16S — кермо вправо/вліво на 2 с при мінімальному газі; спочатку поверни кермо в центр. DISARM спрацьовує на землі; в повітрі борт його відхилить, а вікно покаже причину. Спуск із катапульти: Xbox — RB, клавіатура — Space, TX16S — SH / CH9 в оновленій ATL-FG: −100% очікування, +100% спуск (USB-кнопка 1). Будь-які кнопки можна перепризначити.',
 news:'1.1.2 · панель SkyLine 1.21.4: після зміни ID або перезапуску борта параметри перечитуються самі. З версії 1.1.1: перероблена стежна антена, команди пульта через UDP симулятор приймає лише з цього ПК. З версії 1.1.0: прошивка 4.1 із захистами NoAID, профіль 44 увімкнено одразу, сторінка «Датчики й NoAID»: зникнення, зависання, зсув і шум Піто, барометрів, гіроскопів, акселерометрів, компасів і GPS, дрейф гіроскопів на прогріві та перемикання профілів 0, 44, 62 і 63. Так видно різницю: дай ту саму відмову на профілі 0 і на профілі 44. Відмова знімається сама й ніде не зберігається. У панелі також захист NoAID, поворотна камера й газ на зльоті. Під час оновлення з 1.0.x попередні параметри симулятора лишаються в копії.',
 network:"Польотна симуляція працює всередині ПК. Мапа антени береться з файлів SkyLine LRS (папка maps); без них видно лише раніше завантажені ділянки мінікарти FlightGear. Справжня антена підключається через Ethernet лише після окремого вибору.",
 antenna:"SH / CH9 запускає катапульту лише перед зльотом; утримання й перепідключення USB не повторюють імпульс. В інсталяторі познач «Стежна антена»: доступні віртуальний пристрій, ручний поворот, позиція й північ однією кнопкою, AUTO, джерела NAV та SIM. Якщо AUTO вже дозволено, після втрати й повернення координат супровід продовжується сам; скасовують його «СТОП», ручний режим і DISARM. Віртуальна антена зупиняється на ±270°, щоб не скручувати кабель; на справжню плату це обмеження не поширюється. Віртуальна модель не перевіряє механіку та радіолінію справжньої антени.",
 license:'Програма зібрана з відкритих компонентів (ArduPlane і Mission Planner — GPL v3, FlightGear — GPL); тексти ліцензій лежать у папці програми. Вихідний код частин на основі ArduPlane видається особисто на запит: напиши через «Як запросити підтримку» у розділі завантажень.'
},
en:{
 title:'A.T.L.A.S. Sim flight simulator',
 description:'Fly our model with the A.T.L.A.S. 4.1 firmware on a PC: FlightGear, control from a TX16S, an Xbox 360 pad or the keyboard, sensor faults and drift to try the NoAID protection, the SkyLine panel and Mission Planner — in one control window.',
 os:'Windows 10 / 11 · 64-bit',
 download:'Download installer · PIN',
 pending:'The installer is not available yet. Try refreshing the page.',
 pinNote:'The download is protected by the project PIN — the same one as for the firmware. Compare the SHA-256 after downloading.',
 downloadNote:'The installer has no digital signature yet and the file is new: Microsoft Edge and SmartScreen may say it is “not commonly downloaded”. How to open it is in “Installation, controls and contents”.',
 guideTitle:'Installation, controls and contents',
 unsigned:'This is a reputation warning about a new file, not an antivirus verdict. To make sure the file has not been replaced, compare its SHA-256 with the one below (PowerShell: Get-FileHash path\\to\\file.exe). If Edge blocks the download, open the “…” menu of the file in the downloads list and choose “Keep” (if needed “Show more” → “Keep anyway”); when you run it, click “More info” → “Run anyway” in the SmartScreen window.',
 step1:"Download the installer with the PIN and run it. Optionally select Mission Planner, FlightGear and Tracking antenna. The antenna checkbox adds its controls and map to the embedded panel.",
 step2:'FlightGear 2024.1 (installer ≈ 79 MiB and data ≈ 1.8 GiB) is downloaded from the official flightgear.org servers. You need internet access and about 5 GB of free space during setup; an interrupted download resumes. Only the FlightGear installer asks Windows for administrator rights.',
 step3:'Open “A.T.L.A.S. Sim”: the control window starts the simulator and FlightGear together. Pick a device — TX16S, Xbox 360 or keyboard; its control scheme is shown on the “Controls” page.',
 controls:'ARM and DISARM take a 1 s hold: Xbox — RT and LT (Start does both), keyboard — Enter and Backspace, TX16S — hold rudder right/left for 2 s at idle throttle, centering it first. DISARM works on the ground; in the air the aircraft refuses it and the window shows why. Catapult release: Xbox — RB, keyboard — Space, TX16S — SH / CH9 in the updated ATL-FG: −100% idle, +100% release (USB button 1). Every button can be reassigned.',
 news:'1.1.2 · SkyLine panel 1.21.4: after a new ID or a restart of the aircraft the parameters are read again by themselves. Since 1.1.1: the reworked tracking antenna, and the simulator takes RC commands over UDP from this PC only. Since 1.1.0: firmware 4.1 with the NoAID protections, profile 44 is on from the start, the page “Sensors and NoAID”: loss, freeze, shift and noise of the Pitot tube, barometers, gyros, accelerometers, compasses and GPS, the gyro drift while warming up and the choice of profiles 0, 44, 62 and 63. To see the difference give the same fault on profile 0 and on profile 44. A fault ends by itself and is never saved. The panel also has the NoAID protection, the camera head and the take-off throttle. When updating from 1.0.x the previous simulator parameters stay in a copy.',
 network:"Flight simulation runs inside the PC. The antenna map comes from the files of SkyLine LRS (folder maps); without them only the areas of the FlightGear mini-map loaded before are shown. Real antenna Ethernet access requires an explicit device selection.",
 antenna:"SH / CH9 releases the catapult only before takeoff; holding it or reconnecting USB does not repeat the pulse. Tick Tracking antenna in setup for the virtual device, manual rotation, position and north with one button, AUTO and separate NAV/SIM sources. If AUTO is already allowed, tracking goes on by itself after the coordinates are lost and come back; STOP, manual mode and DISARM cancel it. The virtual antenna stops at ±270° to spare the cable; the real board has no such limit. The virtual model does not verify real antenna mechanics or radio performance.",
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
