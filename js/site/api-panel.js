(() => {
  'use strict';
  const copy = {
    ru: {
      takeoff:'Предгаз TAKEOFF: TKOFF_THR_IDLE, 0–100%, задаёт газ после ARM до подтверждения запуска в TAKEOFF и AUTO-взлёте; 0 отключает предгаз. При значении выше 0 двигатель может работать ещё на земле. Коррекция EK3_MAV_POS: 0 выключает специальную обработку кнопки станции, 1 и 2 одинаково разрешают её до начала полёта; в воздухе используется команда перемещения позиции с карты. EK3_MAV_HGT=1 привязывает барометрическую высоту к HOME при наземной коррекции рядом с HOME или установке HOME рядом с самолётом (до 5 м), только в DISARM, неподвижности и без полёта. Требуются исправный барометр, EK3_OGN_HGT_MASK=0 и включённая коррекция; это не удержание высоты в полёте.',
      compact:'Панель узкая, а высота подстраивается под открытую вкладку. «Згорнути» (Ctrl+M) оставляет только строку состояния и прекращает опрос параметров, «Зверху» держит окно поверх других, Ctrl+1…7 открывает вкладки, F5 перечитывает открытую вкладку. Положение окна и выбранная вкладка запоминаются. Колесо мыши не меняет числа в полях.',
      failsafe:'Во вкладке «Відмова / лог» кнопки CIRCLE / LOG OFF и RTL / LOG OFF применяют те же профили, что и конфигуратор. Нужны подтверждённый DISARM и свежая связь с бортом; каждое значение проверяется по ответу. Это настройка отказа радио, а не команда смены режима. Для CIRCLE долгий отказ через 240 с задаёт GLIDE. LOG_BACKEND_TYPE полностью применяется после перезапуска контроллера.',
      themeBadge:'Тема A.T.L.A.S. по выбору',
      theme:'В установщике можно выбрать тему A.T.L.A.S. и папку SkyLine LRS. Ярлык «SkyLine LRS — A.T.L.A.S.» запускает станцию и панель без консоли. Обычный ярлык сохраняет стандартное оформление.',
      updates:'Фирменный ярлык использует установленную редакцию SkyLine LRS через javaw.exe. Для проверки обновлений станции используй её обычный запускатель; затем снова открой фирменный ярлык.',
      jump:'API-панель для SkyLine LRS', title:'Фирменная API-панель A.T.L.A.S.',
      intro:'Ветер, П.Р.И.К.А.З., NoAID, запуск и посадка TAS, защита арминга по газу — в компактной панели с кнопками и подтверждением значений с борта. Интерфейс панели — на украинском, размер рассчитан на экран ноутбука.',
      download:'Скачать установщик для Windows', checksum:'Файл SHA-256',
      auto:'Фирменный ярлык запускает SkyLine LRS и панель, дожидается готовности API и подключает панель автоматически. Повторный запуск открывает уже работающую панель. Подключение считывает значения открытой вкладки; запись на борт выполняется по нажатию кнопок или Enter в числовом поле. После обрыва связи панель переподключается сама; после кнопки «Відключити» сама не подключается.',
      guide:'Установка и подключение',
      install:'Скачай и запусти установщик. По умолчанию файлы размещаются в подпапке ATLAS-Panel рядом со SkyLine LRS, а если туда нельзя записать (например, станция в Program Files) — в %LOCALAPPDATA%\\Programs\\ATLAS\\SkylineLrsPanel. На рабочем столе создаются только ярлыки; прежние файлы панели переносятся в резервную папку установки. Если файл темы занят, закрой станцию и повтори установку.',
      start:'Запусти SkyLine LRS с параметром -api_port=45678. Если приложение уже работает без API, перезапусти его с этим параметром. Сохрани остальные параметры своей команды запуска.',
      open:'Открой ярлык «SkyLine LRS — A.T.L.A.S.»: станция и панель запустятся вместе. Ожидание API 127.0.0.1:45678 — до 45 секунд; если API ещё не готов, панель откроется и подключится сама, когда он ответит. Если станция закрылась при запуске, появится код выхода: открой её один раз обычным ярлыком (проверка Java и обновлений). Отдельный ярлык панели тоже работает; другой порт вводится в поле API (Enter — подключить).',
      board:'Подключи SkyLine LRS к самолёту и дождись чтения параметров. Доступность кнопок зависит от параметров установленной прошивки. После изменения дождись подтверждения с борта. Пока борт в ARM или его состояние неизвестно, переключатели EK3_NOAID_POS и EK3_NOAID_AUTO записываются только вторым нажатием.',
      compatibility:'Эта версия работает с нативным API SkyLine LRS. Поддержка других наземных станций в сборку не включена.',
      unsigned:'Локальная сборка без цифровой подписи. Перед запуском можно сверить SHA-256 скачанного файла.',
    },
    uk: {
      takeoff:'Передгаз TAKEOFF: TKOFF_THR_IDLE, 0–100%, задає газ після ARM до підтвердження запуску в TAKEOFF та AUTO-зльоті; 0 вимикає передгаз. За значення понад 0 двигун може працювати ще на землі. Корекція EK3_MAV_POS: 0 вимикає спеціальну обробку кнопки станції, 1 і 2 однаково дозволяють її до початку польоту; у повітрі використовується команда переміщення позиції з карти. EK3_MAV_HGT=1 прив’язує барометричну висоту до HOME під час наземної корекції поруч із HOME або встановлення HOME поруч із літаком (до 5 м), лише в DISARM, нерухомості та без польоту. Потрібні справний барометр, EK3_OGN_HGT_MASK=0 і ввімкнена корекція; це не утримання висоти в польоті.',
      compact:'Панель вузька, а висота підлаштовується під відкриту вкладку. «Згорнути» (Ctrl+M) залишає лише рядок стану й припиняє опитування параметрів, «Зверху» тримає вікно поверх інших, Ctrl+1…7 відкриває вкладки, F5 перечитує відкриту вкладку. Положення вікна й вибрана вкладка запам’ятовуються. Коліщатко миші не змінює числа в полях.',
      failsafe:'У вкладці «Відмова / лог» кнопки CIRCLE / LOG OFF і RTL / LOG OFF застосовують ті самі профілі, що й конфігуратор. Потрібні підтверджений DISARM і свіжий зв’язок із бортом; кожне значення перевіряється за відповіддю. Це налаштування відмови радіо, а не команда зміни режиму. Для CIRCLE тривала відмова через 240 с задає GLIDE. LOG_BACKEND_TYPE повністю застосовується після перезапуску контролера.',
      themeBadge:'Тема A.T.L.A.S. на вибір',
      theme:'В інсталяторі можна обрати тему A.T.L.A.S. і папку SkyLine LRS. Ярлик «SkyLine LRS — A.T.L.A.S.» запускає станцію й панель без консолі. Звичайний ярлик зберігає стандартне оформлення.',
      updates:'Фірмовий ярлик використовує встановлену редакцію SkyLine LRS через javaw.exe. Для перевірки оновлень станції використовуй її звичайний запускник; потім знову відкрий фірмовий ярлик.',
      jump:'API-панель для SkyLine LRS', title:'Фірмова API-панель A.T.L.A.S.',
      intro:'Вітер, Н.А.К.А.З., NoAID, запуск і завершення TAS, захист армінгу за газом — у компактній панелі з кнопками й підтвердженням значень із борту. Інтерфейс панелі — українською, розмір розрахований на екран ноутбука.',
      download:'Завантажити інсталятор для Windows', checksum:'Файл SHA-256',
      auto:'Фірмовий ярлик запускає SkyLine LRS і панель, очікує готовності API та підключає панель автоматично. Повторний запуск відкриває вже запущену панель. Підключення зчитує значення відкритої вкладки; запис на борт відбувається натисканням кнопок або Enter у числовому полі. Після обриву зв’язку панель перепідключається сама; після кнопки «Відключити» сама не підключається.',
      guide:'Встановлення й підключення',
      install:'Завантаж і запусти інсталятор. Типово файли розміщуються в підпапці ATLAS-Panel поруч зі SkyLine LRS, а якщо туди не можна записати (наприклад, станція в Program Files) — у %LOCALAPPDATA%\\Programs\\ATLAS\\SkylineLrsPanel. На робочому столі створюються лише ярлики; попередні файли панелі переміщуються до резервної папки встановлення. Якщо файл теми зайнятий, закрий станцію та повтори встановлення.',
      start:'Запусти SkyLine LRS із параметром -api_port=45678. Якщо застосунок уже працює без API, перезапусти його з цим параметром. Збережи решту параметрів своєї команди запуску.',
      open:'Відкрий ярлик «SkyLine LRS — A.T.L.A.S.»: станція й панель запустяться разом. Очікування API 127.0.0.1:45678 — до 45 секунд; якщо API ще не готовий, панель відкриється й підключиться сама, щойно він відповість. Якщо станція закрилася під час запуску, з’явиться код виходу: відкрий її один раз звичайним ярликом (перевірка Java та оновлень). Окремий ярлик панелі теж працює; інший порт вводиться в полі API (Enter — підключити).',
      board:'Підключи SkyLine LRS до літака й дочекайся зчитування параметрів. Доступність кнопок залежить від параметрів установленої прошивки. Після зміни дочекайся підтвердження з борту. Поки борт в ARM або його стан невідомий, перемикачі EK3_NOAID_POS і EK3_NOAID_AUTO записуються лише другим натисканням.',
      compatibility:'Ця версія працює з нативним API SkyLine LRS. Підтримку інших наземних станцій у збірку не включено.',
      unsigned:'Локальна збірка без цифрового підпису. Перед запуском можна звірити SHA-256 завантаженого файлу.',
    },
    en: {
      takeoff:'TAKEOFF idle throttle: TKOFF_THR_IDLE, 0–100%, sets throttle after ARM while waiting for launch in TAKEOFF and AUTO takeoff; 0 disables idle throttle. A value above 0 can run the motor on the ground. EK3_MAV_POS: 0 disables the special station-button handling; 1 and 2 identically enable it before flight. In flight, use the map position correction command. EK3_MAV_HGT=1 aligns barometric height to HOME during a ground correction near HOME or when HOME is set near the aircraft (within 5 m), only while disarmed, stationary and not flying. It requires a healthy barometer, EK3_OGN_HGT_MASK=0 and enabled correction; it does not hold flight altitude.',
      compact:'The panel is narrow and its height follows the open tab. “Згорнути” (fold, Ctrl+M) leaves only the status line and stops reading parameters, “Зверху” keeps the window on top, Ctrl+1…7 opens the tabs and F5 re-reads the open tab. The window position and the selected tab are remembered. The mouse wheel does not change numbers in the fields.',
      failsafe:'In the “Відмова / лог” (failsafe / log) tab, CIRCLE / LOG OFF and RTL / LOG OFF apply the same presets as the configurator. They require confirmed DISARM and a fresh aircraft connection; every value is checked against the reply. These configure radio failsafe behavior rather than command a mode change. The CIRCLE preset selects GLIDE after a 240-second long failsafe. Reboot the controller to fully apply LOG_BACKEND_TYPE.',
      themeBadge:'Optional A.T.L.A.S. theme',
      theme:'The installer lets you select the A.T.L.A.S. theme and your SkyLine LRS folder. The “SkyLine LRS — A.T.L.A.S.” shortcut starts the station and panel without a console. The regular shortcut retains the standard appearance.',
      updates:'The branded shortcut runs your installed SkyLine LRS version through javaw.exe. Use the regular station launcher to check for updates, then open the branded shortcut again.',
      jump:'API panel for SkyLine LRS', title:'A.T.L.A.S. branded API panel',
      intro:'Wind, O.R.D.E.R., NoAID, TAS launch and landing options, and the arming throttle guard — in a compact button panel with values confirmed by the aircraft. The panel interface is in Ukrainian and sized for a laptop screen.',
      download:'Download Windows installer', checksum:'SHA-256 file',
      auto:'The branded shortcut starts SkyLine LRS and the panel, waits for the API to become ready and connects the panel automatically. Starting it again brings up the existing panel. Connecting reads the values of the open tab; writes to the aircraft require a button press or Enter in a number field. After a lost connection the panel reconnects by itself; after you press “Відключити” (disconnect) it does not.',
      guide:'Installation and connection',
      install:'Download and run the installer. Files are installed into an ATLAS-Panel subfolder next to SkyLine LRS by default, or into %LOCALAPPDATA%\\Programs\\ATLAS\\SkylineLrsPanel if that folder cannot be written (for example, a station in Program Files). Only shortcuts are placed on the desktop; previous panel files are moved to a backup in the installation folder. If the theme file is in use, close the station and run the installer again.',
      start:'Start SkyLine LRS with -api_port=45678. If it is already running without the API, restart it with this option. Keep the other options in your launch command.',
      open:'Open “SkyLine LRS — A.T.L.A.S.” to start the station and panel together. It waits up to 45 seconds for the API at 127.0.0.1:45678; if the API is not ready yet, the panel opens and connects once the API answers. If the station closes during startup, its exit code is shown: start it once with its regular shortcut (Java and update check). The separate panel shortcut still works; type a different port into the API field (Enter connects).',
      board:'Connect SkyLine LRS to the aircraft and wait for the parameters to load. Button availability depends on the installed firmware parameters. Wait for the aircraft to confirm each change. While the aircraft is armed, or its state is unknown, the EK3_NOAID_POS and EK3_NOAID_AUTO switches need a second click.',
      compatibility:'This version supports the native SkyLine LRS API. Support for other ground stations is not included.',
      unsigned:'Locally built installer without a digital signature. You can verify the downloaded file using SHA-256 before running it.',
    },
  };
  function render() {
    const lang = window.AtlasI18n?.lang || document.documentElement.lang;
    const strings = copy[lang] || copy.ru;
    document.querySelectorAll('[data-panel-copy]').forEach(element => {
      const value = strings[element.dataset.panelCopy];
      if (value) element.textContent = value;
    });
  }
  window.addEventListener('atlas:languagechange',render);
  render();
})();
