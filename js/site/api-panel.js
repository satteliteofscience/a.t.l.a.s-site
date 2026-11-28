(() => {
  'use strict';
  const copy = {
    ru: {
      themeBadge:'Тема A.T.L.A.S. по выбору',
      theme:'В установщике можно выбрать тему A.T.L.A.S. и папку SkyLine LRS. Ярлык «SkyLine LRS — A.T.L.A.S.» запускает станцию без консоли. Обычный ярлык сохраняет стандартное оформление.',
      updates:'Фирменный ярлык использует установленную редакцию SkyLine LRS через javaw.exe. Для проверки обновлений станции используй её обычный запускатель; затем снова открой фирменный ярлык.',
      jump:'API-панель для SkyLine LRS', title:'Фирменная API-панель A.T.L.A.S.',
      intro:'Ветер, П.Р.И.К.А.З., NoAID, запуск и посадка TAS, защита арминга по газу — в компактной панели с кнопками и подтверждением значений с борта.',
      download:'Скачать установщик для Windows', checksum:'Файл SHA-256',
      auto:'При запуске панель автоматически подключается к доступному API SkyLine LRS. Подключение считывает значения; запись на борт выполняется по нажатию кнопок.',
      guide:'Установка и подключение',
      install:'Скачай и запусти установщик. Выбери папку: ярлык «Панель A.T.L.A.S. — SkyLine LRS» появится на рабочем столе.',
      start:'Запусти SkyLine LRS с параметром -api_port=45678. Если приложение уже работает без API, перезапусти его с этим параметром. Сохрани остальные параметры своей команды запуска.',
      open:'Открой панель ярлыком. Автоподключение использует 127.0.0.1:45678. Для другого порта укажи его в поле API и нажми «Подключить».',
      board:'Подключи SkyLine LRS к самолёту и дождись чтения параметров. Доступность кнопок зависит от параметров установленной прошивки. После изменения дождись подтверждения с борта.',
      compatibility:'Эта версия работает с нативным API SkyLine LRS. Поддержка других наземных станций в сборку не включена.',
      unsigned:'Локальная сборка без цифровой подписи. Перед запуском можно сверить SHA-256 скачанного файла.',
    },
    uk: {
      themeBadge:'Тема A.T.L.A.S. на вибір',
      theme:'В інсталяторі можна обрати тему A.T.L.A.S. і папку SkyLine LRS. Ярлик «SkyLine LRS — A.T.L.A.S.» запускає станцію без консолі. Звичайний ярлик зберігає стандартне оформлення.',
      updates:'Фірмовий ярлик використовує встановлену редакцію SkyLine LRS через javaw.exe. Для перевірки оновлень станції використовуй її звичайний запускник; потім знову відкрий фірмовий ярлик.',
      jump:'API-панель для SkyLine LRS', title:'Фірмова API-панель A.T.L.A.S.',
      intro:'Вітер, Н.А.К.А.З., NoAID, запуск і завершення TAS, захист армінгу за газом — у компактній панелі з кнопками й підтвердженням значень із борту.',
      download:'Завантажити інсталятор для Windows', checksum:'Файл SHA-256',
      auto:'Під час запуску панель автоматично підключається до доступного API SkyLine LRS. Підключення зчитує значення; запис на борт відбувається натисканням кнопок.',
      guide:'Встановлення й підключення',
      install:'Завантаж і запусти інсталятор. Обери папку: ярлик «Панель A.T.L.A.S. — SkyLine LRS» з’явиться на робочому столі.',
      start:'Запусти SkyLine LRS із параметром -api_port=45678. Якщо застосунок уже працює без API, перезапусти його з цим параметром. Збережи решту параметрів своєї команди запуску.',
      open:'Відкрий панель ярликом. Автопідключення використовує 127.0.0.1:45678. Для іншого порту вкажи його в полі API й натисни «Подключить».',
      board:'Підключи SkyLine LRS до літака й дочекайся зчитування параметрів. Доступність кнопок залежить від параметрів установленої прошивки. Після зміни дочекайся підтвердження з борту.',
      compatibility:'Ця версія працює з нативним API SkyLine LRS. Підтримку інших наземних станцій у збірку не включено.',
      unsigned:'Локальна збірка без цифрового підпису. Перед запуском можна звірити SHA-256 завантаженого файлу.',
    },
    en: {
      themeBadge:'Optional A.T.L.A.S. theme',
      theme:'The installer lets you select the A.T.L.A.S. theme and your SkyLine LRS folder. The “SkyLine LRS — A.T.L.A.S.” shortcut starts the station without a console. The regular shortcut retains the standard appearance.',
      updates:'The branded shortcut runs your installed SkyLine LRS version through javaw.exe. Use the regular station launcher to check for updates, then open the branded shortcut again.',
      jump:'API panel for SkyLine LRS', title:'A.T.L.A.S. branded API panel',
      intro:'Wind, O.R.D.E.R., NoAID, TAS launch and landing options, and the arming throttle guard — in a compact button panel with values confirmed by the aircraft.',
      download:'Download Windows installer', checksum:'SHA-256 file',
      auto:'On startup, the panel automatically connects to the available SkyLine LRS API. Connecting reads values; writes to the aircraft require a button press.',
      guide:'Installation and connection',
      install:'Download and run the installer. Choose a folder: the “Панель A.T.L.A.S. — SkyLine LRS” shortcut will appear on your desktop.',
      start:'Start SkyLine LRS with -api_port=45678. If it is already running without the API, restart it with this option. Keep the other options in your launch command.',
      open:'Open the panel using the shortcut. Auto-connect uses 127.0.0.1:45678. For a different port, enter it in the API field and click “Подключить”.',
      board:'Connect SkyLine LRS to the aircraft and wait for the parameters to load. Button availability depends on the installed firmware parameters. Wait for the aircraft to confirm each change.',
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
