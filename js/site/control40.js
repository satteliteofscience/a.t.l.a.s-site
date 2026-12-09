/* AI-assisted. sitl-demo-40.html: one recorded hour without GPS in SITL, computed as 3.1, as 4.0 and as 4.0 without the wind estimator */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const T={
ru:{title:'4.0 · Час без GPS: было и стало',
 scope:'Записанный полёт SITL над аэропортом Днепр (UKDD) на модели 7,2 кг: час без GPS от катапульты. Сначала штиль, потом ветер, пара коротких окон GPS и метки оператора, тяжёлые манёвры, отказ гироскопа на одном IMU и путь домой. Одни и те же данные датчиков посчитаны три раза: как 3.1, как 4.0 и как 4.0 без оценщика ветра. Это запись SITL, а не подключение к самолёту.',
 loading:'Загрузка записанных данных…',ready:'Данные загружены. Нажми «Воспроизвести».',error:'Не удалось загрузить запись. Попробуй обновить страницу.',back:'К списку изменений',play:'Воспроизвести',pause:'Пауза',again:'Сначала',speed:'Скорость',phase:'Участок',map:'Карта',all:'Весь маршрут',near:'За самолётом',
 pickTitle:'Что показывать',
 run_r31:'3.1 — как было',run_r31_d:'Те же данные датчиков, расчёт прошивки 3.1.',
 run_r40:'4.0 — как стало',run_r40_d:'Так самолёт и летел: горизонт держался по этому расчёту.',
 run_r40nw:'4.0 без оценщика ветра',run_r40nw_d:'NOAID_WIND 0: видно, что даёт оценка ветра.',
 ph_all:'Весь полёт',ph_calm:'Штиль',ph_wind:'Ветер',ph_wind_alone:'Ветер, без меток',ph_wind_change:'Ветер сменился',ph_manoeuvres:'Тяжёлые манёвры',ph_imu_fault:'Отказ гироскопа',ph_last_leg:'Путь домой',
 pt_all:'Весь час. Зелёные полосы на графиках — окна, когда есть GPS; красная — отказ гироскопа; жёлтые — манёвры; штрихи внизу — метки положения от оператора.',
 pt_calm:'Первые минуты без ветра: метки примерно раз в две минуты, долгий круг с креном 40° и одно окно GPS.',
 pt_wind:'Ветер набирает силу (7 м/с с юго-запада). Метки приходят регулярно, в конце участка — окно GPS.',
 pt_wind_alone:'После окна GPS — ни спутников, ни меток: счисление держится только на выученном ветре.',
 pt_wind_change:'Ветер меняется (9 м/с с юго-юго-востока), а меток ещё нет: оценка держится за старый ветер, пока метки не вернутся.',
 pt_manoeuvres:'Крутые виражи, нож, бочки, петли, перевёрнутый полёт, срывные бочки, плоский штопор, пикирование и беспорядочные манёвры; после части из них — метка.',
 pt_imu_fault:'На три минуты гироскоп первого IMU начинает врать. Второй IMU исправен.',
 pt_last_leg:'Конец полёта: без GPS и без меток.',
 legend:'Толстая линия — путь по оценке автопилота, белая тонкая — настоящий путь в симуляторе, ромбы — метки оператора, белый пунктир на линии — участки с GPS. Стрелки в углу карты — ветер: белая настоящая, цветные — то, что показывает OSD. Карта: Esri World Imagery (Esri, Maxar, Earthstar Geographics), грузится из интернета; без неё остаётся сетка.',
 c_err:'Ошибка позиции, м (логарифмическая шкала)',c_tilt:'Ошибка горизонта, °',c_head:'Ошибка курса, °',c_wspd:'Ветер: скорость, м/с (белая — настоящая)',c_wdir:'Ветер: откуда дует, °',
 gpsOn:'GPS есть',gpsOff:'без GPS',st_err:'позиция',st_tilt:'горизонт',st_head:'курс',st_wind:'ветер',now:'Сейчас',msgsTitle:'Сообщения автопилота 4.0',nomsg:'Сообщений пока нет.',homeName:'Днепр (UKDD)',realName:'настоящий',
 m_loiter:'круг с креном 40°',m_steep:'крутые виражи',m_knife_edge:'нож',m_rolls:'бочки',m_loops:'петли',m_inverted:'перевёрнутый полёт',m_snaps:'срывные бочки',m_fast_snap:'быстрая срывная',m_flat_spin:'плоский штопор',m_vertical_dive:'пикирование',m_wild_s:'резкие змейки',m_mayhem:'беспорядочные манёвры',m_imu1_gyro_fault:'отказ гироскопа',
 posTitle:'Ошибка позиции по участкам',posScope:'Расстояние между положением по оценке автопилота и настоящим, пока GPS нет: медиана / максимум в метрах. Зелёным — лучший результат в строке. Справа — насколько оценка ветра расходится с настоящим ветром (медиана, м/с). Щелчок по строке открывает участок.',
 posHead:['Участок','3.1','4.0','4.0 без ветра','Ветер: ошибка 3.1','Ветер: ошибка 4.0'],
 attTitle:'Горизонт и курс',attScope:'Ошибка горизонта (крен и тангаж вместе): среднеквадратичная / наибольшая, градусы. Ошибка курса — среднеквадратичная.',
 attHead:['Участок','Горизонт 3.1','Горизонт 4.0','Курс 3.1','Курс 4.0'],
 manTitle:'Каждый манёвр',manScope:'Наибольшая ошибка горизонта во время манёвра / средняя ошибка на прямой после него, градусы. Щелчок по строке переносит к манёвру.',
 manHead:['Манёвр','Время','3.1','4.0'],
 whatTitle:'Что показывает запись',what:['Горизонт и курс. В ровном полёте 4.0 и 3.1 почти не различаются. В манёврах 4.0 точнее: среднеквадратичная ошибка горизонта 1,0° против 1,5°, курса 3,1° против 3,5°. Пока врал гироскоп — 3,3° против 5,1° и 4,0° против 5,8°.','Счисление в штиль и в ветер. Позицию 4.0 считает примерно так же, как 3.1: медиана за час 68 м против 79 м. Решает оценщик ветра, он есть в обеих версиях: без него в ветре без меток ошибка около 1,4 км вместо 180 м, а в конце часа 2,2 км вместо 85 м. В штиль оценщик почти ничего не меняет.','Где выигрыш не гарантирован. Позиция во время отказа гироскопа зависит от полёта: переходя на второй IMU, 4.0 сохраняет прежние точку и ветер. В этом полёте вышло лучше, чем в 3.1 (медиана 19 м против 30 м), в другом таком же — хуже (150 м против 50 м). Когда ветер сменился, а меток не было, обе версии держались за старый ветер и ушли на 2 км; новый ветер выучился по следующим меткам.'],
 checksTitle:'Проверка',checks:['Расчёт 4.0, повторённый по записи, совпал с тем, что самолёт сам показывал в полёте: расхождение — доли метра, больше только в отдельные мгновения скачка по метке или смены ядра.','«3.1» здесь — расчёт с двумя новыми параметрами, равными 0: на 37 записанных полётах он отсчёт в отсчёт совпадает с прошивкой 3.1.','Кроме этого часа 4.0 проверена на сотнях фигур пилотажа и обычных манёвров, на отказах IMU, компаса и датчика скорости и в полётах, где самолёт управлялся по этой оценке. Всё это — SITL. Затем сборка 4.0 прошла ещё 761 полёт и 421 час SITL; этот час записан до двух доработок по их итогам (запуск и серии бочек), поэтому в записи их нет.'],
 limitsTitle:'Границы',limits:['Это запись SITL, а не лётные испытания: на настоящем самолёте 4.0 ещё предстоит проверить на стенде и в полёте.','Без GPS положение — только оценка: она не заменяет GPS, уходит со временем и от смены ветра, и исправляется метками оператора.','Оценка ветра — не измерение: если ветер сменился, а меток нет, она устаревает.','Переход на второй IMU помогает, когда врёт один IMU. Общий отказ обоих IMU или общего датчика (компас, Pitot) он не исправит.','Если в окне GPS приходят ложные координаты, вместе с ними переносится и ложный ветер.'],
 methodTitle:'Как сделана запись',method:['Модель 7,2 кг, пуск катапультой без GPS, прямоугольник около 3×2 км над аэропортом Днепр на высоте около 300 м; виртуальный пилот ведёт самолёт по настоящему положению в симуляторе, поэтому настоящий путь одинаков для всех расчётов. SITL ArduPlane 4.7.3 с прошивкой A.T.L.A.S 4.0. Настройки: NOAID_WIND 15, NOAID_HOLD 2, NOAID_SLEW 20, NOAID_WAGE 0, NOAID_PWATCH 15, NOAID_VMODEL 1, NOAID_TILT_REC 1. Расчёт «3.1» — те же данные датчиков с NOAID_VMODEL 0 и NOAID_TILT_REC 0.','Датчики с ошибками, как на обычном самолёте: Pitot завышает скорость на 3 %, склонение компаса смещено на 2°, у гироскопов, акселерометров и компаса есть малые ошибки. Метки оператора — настоящее положение плюс случайная ошибка около 20 м.']},
uk:{title:'4.0 · Година без GPS: було і стало',
 scope:'Записаний політ SITL над аеропортом Дніпро (UKDD) на моделі 7,2 кг: година без GPS від катапульти. Спочатку штиль, потім вітер, пара коротких вікон GPS і мітки оператора, важкі маневри, відмова гіроскопа на одному IMU і шлях додому. Ті самі дані датчиків пораховано тричі: як 3.1, як 4.0 і як 4.0 без оцінювача вітру. Це запис SITL, а не підключення до літака.',
 loading:'Завантаження записаних даних…',ready:'Дані завантажено. Натисни «Відтворити».',error:'Не вдалося завантажити запис. Спробуй оновити сторінку.',back:'До списку змін',play:'Відтворити',pause:'Пауза',again:'Спочатку',speed:'Швидкість',phase:'Ділянка',map:'Мапа',all:'Увесь маршрут',near:'За літаком',
 pickTitle:'Що показувати',
 run_r31:'3.1 — як було',run_r31_d:'Ті самі дані датчиків, розрахунок прошивки 3.1.',
 run_r40:'4.0 — як стало',run_r40_d:'Так літак і летів: горизонт тримався за цим розрахунком.',
 run_r40nw:'4.0 без оцінювача вітру',run_r40nw_d:'NOAID_WIND 0: видно, що дає оцінка вітру.',
 ph_all:'Увесь політ',ph_calm:'Штиль',ph_wind:'Вітер',ph_wind_alone:'Вітер, без міток',ph_wind_change:'Вітер змінився',ph_manoeuvres:'Важкі маневри',ph_imu_fault:'Відмова гіроскопа',ph_last_leg:'Шлях додому',
 pt_all:'Уся година. Зелені смуги на графіках — вікна, коли є GPS; червона — відмова гіроскопа; жовті — маневри; риски внизу — мітки положення від оператора.',
 pt_calm:'Перші хвилини без вітру: мітки приблизно раз на дві хвилини, довге коло з креном 40° і одне вікно GPS.',
 pt_wind:'Вітер набирає силу (7 м/с з південного заходу). Мітки надходять регулярно, наприкінці ділянки — вікно GPS.',
 pt_wind_alone:'Після вікна GPS — ні супутників, ні міток: лічба тримається тільки на вивченому вітрі.',
 pt_wind_change:'Вітер змінюється (9 м/с з південно-південного сходу), а міток ще немає: оцінка тримається за старий вітер, доки мітки не повернуться.',
 pt_manoeuvres:'Круті віражі, ніж, бочки, петлі, перевернутий політ, зривні бочки, плоский штопор, пікірування й безладні маневри; після частини з них — мітка.',
 pt_imu_fault:'На три хвилини гіроскоп першого IMU починає брехати. Другий IMU справний.',
 pt_last_leg:'Кінець польоту: без GPS і без міток.',
 legend:'Товста лінія — шлях за оцінкою автопілота, біла тонка — справжній шлях у симуляторі, ромби — мітки оператора, білий пунктир на лінії — ділянки з GPS. Стрілки в куті мапи — вітер: біла справжня, кольорові — те, що показує OSD. Мапа: Esri World Imagery (Esri, Maxar, Earthstar Geographics), вантажиться з інтернету; без неї лишається сітка.',
 c_err:'Похибка позиції, м (логарифмічна шкала)',c_tilt:'Похибка горизонту, °',c_head:'Похибка курсу, °',c_wspd:'Вітер: швидкість, м/с (біла — справжня)',c_wdir:'Вітер: звідки дме, °',
 gpsOn:'GPS є',gpsOff:'без GPS',st_err:'позиція',st_tilt:'горизонт',st_head:'курс',st_wind:'вітер',now:'Зараз',msgsTitle:'Повідомлення автопілота 4.0',nomsg:'Повідомлень поки немає.',homeName:'Дніпро (UKDD)',realName:'справжній',
 m_loiter:'коло з креном 40°',m_steep:'круті віражі',m_knife_edge:'ніж',m_rolls:'бочки',m_loops:'петлі',m_inverted:'перевернутий політ',m_snaps:'зривні бочки',m_fast_snap:'швидка зривна',m_flat_spin:'плоский штопор',m_vertical_dive:'пікірування',m_wild_s:'різкі змійки',m_mayhem:'безладні маневри',m_imu1_gyro_fault:'відмова гіроскопа',
 posTitle:'Похибка позиції за ділянками',posScope:'Відстань між положенням за оцінкою автопілота і справжнім, поки GPS немає: медіана / максимум у метрах. Зеленим — найкращий результат у рядку. Праворуч — наскільки оцінка вітру розходиться зі справжнім вітром (медіана, м/с). Клацання по рядку відкриває ділянку.',
 posHead:['Ділянка','3.1','4.0','4.0 без вітру','Вітер: похибка 3.1','Вітер: похибка 4.0'],
 attTitle:'Горизонт і курс',attScope:'Похибка горизонту (крен і тангаж разом): середньоквадратична / найбільша, градуси. Похибка курсу — середньоквадратична.',
 attHead:['Ділянка','Горизонт 3.1','Горизонт 4.0','Курс 3.1','Курс 4.0'],
 manTitle:'Кожен маневр',manScope:'Найбільша похибка горизонту під час маневру / середня похибка на прямій після нього, градуси. Клацання по рядку переносить до маневру.',
 manHead:['Маневр','Час','3.1','4.0'],
 whatTitle:'Що показує запис',what:['Горизонт і курс. У рівному польоті 4.0 і 3.1 майже не різняться. У маневрах 4.0 точніша: середньоквадратична похибка горизонту 1,0° проти 1,5°, курсу 3,1° проти 3,5°. Поки брехав гіроскоп — 3,3° проти 5,1° і 4,0° проти 5,8°.','Лічба в штиль і у вітер. Позицію 4.0 рахує приблизно так само, як 3.1: медіана за годину 68 м проти 79 м. Вирішує оцінювач вітру, він є в обох версіях: без нього у вітер без міток похибка близько 1,4 км замість 180 м, а наприкінці години 2,2 км замість 85 м. У штиль оцінювач майже нічого не змінює.','Де виграш не гарантований. Позиція під час відмови гіроскопа залежить від польоту: переходячи на другий IMU, 4.0 зберігає попередні точку й вітер. У цьому польоті вийшло краще, ніж у 3.1 (медіана 19 м проти 30 м), в іншому такому самому — гірше (150 м проти 50 м). Коли вітер змінився, а міток не було, обидві версії трималися за старий вітер і відійшли на 2 км; новий вітер вивчився за наступними мітками.'],
 checksTitle:'Перевірка',checks:['Розрахунок 4.0, повторений за записом, збігся з тим, що літак сам показував у польоті: розбіжність — частки метра, більша лише в окремі миті стрибка за міткою або зміни ядра.','«3.1» тут — розрахунок із двома новими параметрами, рівними 0: на 37 записаних польотах він відлік у відлік збігається з прошивкою 3.1.','Крім цієї години, 4.0 перевірено на сотнях фігур пілотажу та звичайних маневрів, на відмовах IMU, компаса й датчика швидкості та в польотах, де літак керувався за цією оцінкою. Усе це — SITL. Потім збірка 4.0 пройшла ще 761 політ і 421 годину SITL; цю годину записано до двох доопрацювань за їхніми підсумками (запуск і серії бочок), тому в записі їх немає.'],
 limitsTitle:'Межі',limits:['Це запис SITL, а не льотні випробування: на справжньому літаку 4.0 ще треба перевірити на стенді та в польоті.','Без GPS положення — лише оцінка: вона не замінює GPS, відходить із часом і від зміни вітру й виправляється мітками оператора.','Оцінка вітру — не вимірювання: якщо вітер змінився, а міток немає, вона застаріває.','Перехід на другий IMU допомагає, коли бреше один IMU. Спільну відмову обох IMU або спільного датчика (компас, Pitot) він не виправить.','Якщо у вікні GPS надходять хибні координати, разом із ними переноситься й хибний вітер.'],
 methodTitle:'Як зроблено запис',method:['Модель 7,2 кг, пуск катапультою без GPS, прямокутник близько 3×2 км над аеропортом Дніпро на висоті близько 300 м; віртуальний пілот веде літак за справжнім положенням у симуляторі, тому справжній шлях однаковий для всіх розрахунків. SITL ArduPlane 4.7.3 з прошивкою A.T.L.A.S 4.0. Налаштування: NOAID_WIND 15, NOAID_HOLD 2, NOAID_SLEW 20, NOAID_WAGE 0, NOAID_PWATCH 15, NOAID_VMODEL 1, NOAID_TILT_REC 1. Розрахунок «3.1» — ті самі дані датчиків із NOAID_VMODEL 0 і NOAID_TILT_REC 0.','Датчики з похибками, як на звичайному літаку: Pitot завищує швидкість на 3 %, схилення компаса зміщене на 2°, у гіроскопів, акселерометрів і компаса є малі похибки. Мітки оператора — справжнє положення плюс випадкова похибка близько 20 м.']},
en:{title:'4.0 · One hour without GPS: before and after',
 scope:'A recorded SITL flight over Dnipro airport (UKDD) with the 7.2 kg model: one hour without GPS from the catapult. Calm air first, then wind, a couple of short GPS windows and operator fixes, hard manoeuvres, a failing gyro on one IMU and the way home. The same sensor data is computed three times: as 3.1, as 4.0 and as 4.0 without the wind estimator. This is a SITL recording, not a live link to an aircraft.',
 loading:'Loading the recorded data…',ready:'Data loaded. Press Play.',error:'The recording could not be loaded. Try reloading the page.',back:'Back to the changelog',play:'Play',pause:'Pause',again:'Restart',speed:'Speed',phase:'Part',map:'Map',all:'Whole route',near:'Follow the aircraft',
 pickTitle:'What to show',
 run_r31:'3.1 — before',run_r31_d:'The same sensor data, computed by the 3.1 firmware.',
 run_r40:'4.0 — now',run_r40_d:'This is how the aircraft flew: its horizon was held on this estimate.',
 run_r40nw:'4.0 without the wind estimator',run_r40nw_d:'NOAID_WIND 0: shows what the wind estimate gives.',
 ph_all:'Whole flight',ph_calm:'Calm',ph_wind:'Wind',ph_wind_alone:'Wind, no fixes',ph_wind_change:'The wind changed',ph_manoeuvres:'Hard manoeuvres',ph_imu_fault:'Gyro failure',ph_last_leg:'The way home',
 pt_all:'The whole hour. Green bands on the charts are the windows with GPS, the red one is the gyro failure, yellow ones are manoeuvres; the ticks at the bottom are operator position fixes.',
 pt_calm:'The first minutes without wind: a fix about every two minutes, a long 40° circle and one GPS window.',
 pt_wind:'The wind builds up (7 m/s from the south-west). Fixes arrive regularly; a GPS window closes the part.',
 pt_wind_alone:'After the GPS window there are neither satellites nor fixes: dead reckoning relies on the learned wind alone.',
 pt_wind_change:'The wind changes (9 m/s from the south-south-east) while there are no fixes yet: the estimate holds on to the old wind until fixes come back.',
 pt_manoeuvres:'Steep turns, knife edge, rolls, loops, inverted flight, snap rolls, a flat spin, a dive and chaotic manoeuvres; some of them are followed by a fix.',
 pt_imu_fault:'For three minutes the gyro of the first IMU starts to lie. The second IMU is healthy.',
 pt_last_leg:'The end of the flight: no GPS and no fixes.',
 legend:'The thick line is the path as the autopilot estimates it, the thin white one is the real path in the simulator, diamonds are operator fixes, white dashes on a line are parts with GPS. The arrows in the corner are the wind: white is the real one, coloured ones are what the OSD shows. Map: Esri World Imagery (Esri, Maxar, Earthstar Geographics), loaded from the internet; without it the grid stays.',
 c_err:'Position error, m (logarithmic scale)',c_tilt:'Horizon error, °',c_head:'Heading error, °',c_wspd:'Wind: speed, m/s (white is the real one)',c_wdir:'Wind: direction it blows from, °',
 gpsOn:'GPS on',gpsOff:'no GPS',st_err:'position',st_tilt:'horizon',st_head:'heading',st_wind:'wind',now:'Now',msgsTitle:'Messages of the 4.0 autopilot',nomsg:'No messages yet.',homeName:'Dnipro (UKDD)',realName:'real',
 m_loiter:'40° circle',m_steep:'steep turns',m_knife_edge:'knife edge',m_rolls:'rolls',m_loops:'loops',m_inverted:'inverted flight',m_snaps:'snap rolls',m_fast_snap:'fast snap roll',m_flat_spin:'flat spin',m_vertical_dive:'vertical dive',m_wild_s:'hard S-turns',m_mayhem:'chaotic manoeuvres',m_imu1_gyro_fault:'gyro failure',
 posTitle:'Position error by part',posScope:'Distance between the position the autopilot estimates and the real one while there is no GPS: median / maximum in metres. The best result of a row is green. On the right: how far the wind estimate is from the real wind (median, m/s). Click a row to open the part.',
 posHead:['Part','3.1','4.0','4.0, no wind','Wind error 3.1','Wind error 4.0'],
 attTitle:'Horizon and heading',attScope:'Horizon error (roll and pitch together): root mean square / largest, degrees. Heading error: root mean square.',
 attHead:['Part','Horizon 3.1','Horizon 4.0','Heading 3.1','Heading 4.0'],
 manTitle:'Every manoeuvre',manScope:'Largest horizon error during the manoeuvre / mean error on the straight leg after it, degrees. Click a row to jump to the manoeuvre.',
 manHead:['Manoeuvre','Time','3.1','4.0'],
 whatTitle:'What the recording shows',what:['Horizon and heading. In straight flight 4.0 and 3.1 hardly differ. In manoeuvres 4.0 is more accurate: root-mean-square horizon error 1.0° against 1.5°, heading 3.1° against 3.5°. While the gyro was lying: 3.3° against 5.1° and 4.0° against 5.8°.','Dead reckoning in calm air and in wind. 4.0 reckons the position about as well as 3.1: the median over the hour is 68 m against 79 m. The wind estimator, present in both versions, is what counts: without it, in wind with no fixes the error is about 1.4 km instead of 180 m, and at the end of the hour 2.2 km instead of 85 m. In calm air the estimator changes little.','Where the gain is not certain. The position during the gyro failure depends on the flight: moving to the second IMU, 4.0 keeps the point and the wind it had. In this flight that came out better than 3.1 (median 19 m against 30 m), in another such flight worse (150 m against 50 m). When the wind changed with no fixes, both versions held on to the old wind and went 2 km off; the new wind was learned from the next fixes.'],
 checksTitle:'Checks',checks:['The 4.0 estimate replayed from the recording matched what the aircraft itself reported in flight: they differ by fractions of a metre, more only for single moments when a fix moves the point or the core changes.','“3.1” here is the estimate with the two new parameters at 0: on 37 recorded flights it matches the 3.1 firmware sample for sample.','Besides this hour, 4.0 was checked on hundreds of aerobatic figures and ordinary manoeuvres, on failures of IMUs, the compass and the airspeed sensor, and in flights where the aircraft was flown on this estimate. All of it is SITL. After that the 4.0 build went through 761 more flights and 421 hours of SITL; this hour was recorded before the two additions made from their results (the launch and series of rolls), so they are not in the recording.'],
 limitsTitle:'Limits',limits:['This is a SITL recording, not flight testing: 4.0 still has to be checked on the bench and in flight on a real aircraft.','Without GPS the position is only an estimate: it does not replace GPS, drifts with time and with a change of wind, and is corrected by operator fixes.','The wind estimate is not a measurement: if the wind changes and no fix arrives, it grows stale.','Moving to the second IMU helps when one IMU lies. A failure common to both IMUs or to a shared sensor (compass, Pitot) is not repaired by it.','If a GPS window delivers false positions, a false wind is carried over with them.'],
 methodTitle:'How the recording was made',method:['7.2 kg model, catapult launch without GPS, a rectangle of about 3×2 km over Dnipro airport at about 300 m; a virtual pilot steers by the real position in the simulator, so the real path is the same for all three estimates. SITL ArduPlane 4.7.3 with A.T.L.A.S 4.0 firmware. Settings: NOAID_WIND 15, NOAID_HOLD 2, NOAID_SLEW 20, NOAID_WAGE 0, NOAID_PWATCH 15, NOAID_VMODEL 1, NOAID_TILT_REC 1. The "3.1" estimate is the same sensor data with NOAID_VMODEL 0 and NOAID_TILT_REC 0.','The sensors have the errors of an ordinary aircraft: the Pitot reads 3 % high, the compass declination is 2° off, gyros, accelerometers and the compass have small errors. The operator fixes are the real position plus a random error of about 20 m.']}
};
let lang='ru';try{const x=localStorage.getItem('atlas-language');if(T[x])lang=x;}catch{}
const tr=k=>T[lang][k]??T.ru[k]??k;
const RUNS=['r31','r40','r40nw'],COLOR={r31:'#d95926',r40:'#3987e5',r40nw:'#199e70'},TRUTH='#e4e8d4',GRID='#2a4130',MUTE='#a7bda6';
const PHASES=['calm','wind','wind_alone','wind_change','manoeuvres','imu_fault','last_leg'];
const M_DEG=111319.49,tiles=new Map();let redrawQueued=false;
const P={data:null,t:0,A:0,B:3600,playing:false,last:0,speed:128,view:'all',phase:'all',shown:new Set(RUNS),charts:[],box:null};
const run=id=>P.data?.runs.find(r=>r.id===id);
const shown=()=>RUNS.filter(id=>P.shown.has(id)).map(id=>({id,c:COLOR[id],r:run(id)}));
const mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
const nf=(x,d=0)=>x==null||!isFinite(x)?'–':Number(x).toLocaleString(lang==='en'?'en-US':'ru-RU',{minimumFractionDigits:d,maximumFractionDigits:d});
const idxAt=t=>Math.max(0,Math.min(P.data.n-1,Math.floor(t/P.data.step+1e-6)));
const at=(a,t)=>{const f=Math.max(0,Math.min(a.length-1,t/P.data.step)),i=Math.floor(f),j=Math.min(a.length-1,i+1);return a[i]==null||a[j]==null?a[i]:a[i]+(a[j]-a[i])*(f-i);};
const windPolar=(n,e)=>{if(n==null||e==null)return{s:null,d:null};const s=Math.hypot(n,e);if(s<0.8)return{s,d:null};let d=Math.atan2(-e,-n)*180/Math.PI;if(d<0)d+=360;return{s,d};};
const manoeuvres=()=>P.data.manoeuvres.filter(([k])=>k!=='gps_window');
const mName=k=>tr('m_'+k);
function nowText(t){const m=manoeuvres().find(([,a,b])=>t>=a&&t<=b+2);if(m)return mName(m[0]);const p=P.data.phases.find(([,a,b])=>t>=a&&t<b);return p?tr('ph_'+p[0]):'';}
function queueRedraw(){if(redrawQueued)return;redrawQueued=true;requestAnimationFrame(()=>{redrawQueued=false;if(P.data)draw();});}
function tile(z,tx,ty){const key=z+'/'+tx+'/'+ty;let t=tiles.get(key);if(!t){if(tiles.size>400)tiles.delete(tiles.keys().next().value);const img=new Image();t={img,ok:false};img.onload=()=>{t.ok=true;queueRedraw();};img.src='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+ty+'/'+tx;tiles.set(key,t);}return t.ok?t.img:null;}
function drawTiles(g,w,h,v,k,X,Y){
 const [lat0,lon0]=P.data.home,c0=Math.cos(lat0*Math.PI/180),z=Math.max(3,Math.min(17,Math.ceil(Math.log2(156543.03392*c0*k)))),N=2**z;
 const lat=n=>lat0+n/M_DEG,lon=e=>lon0+e/(M_DEG*c0),mx=l=>(l+180)/360*N,my=la=>{const s=Math.sin(la*Math.PI/180);return(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*N;};
 const lonT=tx=>tx/N*360-180,latT=ty=>Math.atan(Math.sinh(Math.PI-2*Math.PI*ty/N))*180/Math.PI,e1=v.e0+w/k,n1=v.n0+h/k;
 const x0=Math.max(0,Math.floor(mx(lon(v.e0)))),x1=Math.min(N-1,Math.floor(mx(lon(e1)))),y0=Math.max(0,Math.floor(my(lat(n1)))),y1=Math.min(N-1,Math.floor(my(lat(v.n0))));
 if((x1-x0+1)*(y1-y0+1)>80)return;
 for(let tx=x0;tx<=x1;tx++)for(let ty=y0;ty<=y1;ty++){const img=tile(z,tx,ty);if(!img)continue;const eA=(lonT(tx)-lon0)*M_DEG*c0,eB=(lonT(tx+1)-lon0)*M_DEG*c0,nA=(latT(ty)-lat0)*M_DEG,nZ=(latT(ty+1)-lat0)*M_DEG;g.drawImage(img,X(eA),Y(nA),X(eB)-X(eA)+.7,Y(nZ)-Y(nA)+.7);}
}
function prep(c){const r=c.getBoundingClientRect(),dpr=window.devicePixelRatio||1,w=Math.max(10,r.width),h=Math.max(10,r.height);if(c.width!==Math.round(w*dpr)||c.height!==Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);return{x,w,h};}
function niceStep(range,n){const raw=range/n,p=Math.pow(10,Math.floor(Math.log10(raw))),f=raw/p;return(f<1.5?1:f<3?2:f<7?5:10)*p;}
function ticks(a,b,n){const s=niceStep(b-a,n),o=[];for(let v=Math.ceil(a/s-1e-9)*s;v<=b+1e-9;v+=s)o.push(+v.toFixed(10));return o;}
function logTicks(a,b){const o=[];for(let e=Math.floor(Math.log10(a));e<=Math.ceil(Math.log10(b));e++)for(const m of[1,3]){const v=m*Math.pow(10,e);if(v>=a*.999&&v<=b*1.001)o.push(v);}return o;}
function bounds(){
 let a=1e9,b=-1e9,c=1e9,d=-1e9;const grow=(n,e)=>{if(n==null||e==null)return;if(e<a)a=e;if(e>b)b=e;if(n<c)c=n;if(n>d)d=n;};
 const d0=P.data,i0=idxAt(P.A),i1=idxAt(P.B),list=shown();
 for(let i=i0;i<=i1;i++){grow(d0.tn[i],d0.te[i]);for(const s of list)grow(s.r.en[i],s.r.ee[i]);}
 return{e0:a,e1:b,n0:c,n1:d};
}
function view(){
 let e0,e1,n0,n1;
 if(P.view==='near'){const ce=at(P.data.te,P.t),cn=at(P.data.tn,P.t),h=1200;e0=ce-h;e1=ce+h;n0=cn-h;n1=cn+h;}
 else{const b=P.box,m=.08*Math.max(b.e1-b.e0,b.n1-b.n0,400);e0=b.e0-m;e1=b.e1+m;n0=b.n0-m;n1=b.n1+m;const s=Math.max(e1-e0,n1-n0),ce=(e0+e1)/2,cn=(n0+n1)/2;e0=ce-s/2;e1=ce+s/2;n0=cn-s/2;n1=cn+s/2;}
 return{e0,e1,n0,n1};
}
function drawMap(){
 const c=$('cvMap'),{x,w,h}=prep(c),v=view(),sz=Math.max(v.e1-v.e0,v.n1-v.n0),k=Math.min(w,h)/sz,X=e=>(e-v.e0)*k,Y=n=>h-(n-v.n0)*k,d=P.data;
 x.fillStyle='#0b1714';x.fillRect(0,0,w,h);drawTiles(x,w,h,v,k,X,Y);x.fillStyle='rgba(6,12,8,.2)';x.fillRect(0,0,w,h);
 x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1;for(const e of ticks(v.e0,v.e1,5)){x.beginPath();x.moveTo(X(e),0);x.lineTo(X(e),h);x.stroke();}for(const n of ticks(v.n0,v.n1,5)){x.beginPath();x.moveTo(0,Y(n));x.lineTo(w,Y(n));x.stroke();}
 x.fillStyle='#e8f0da';x.font='11px IBM Plex Mono,monospace';x.textAlign='left';x.textBaseline='top';const gs=niceStep(sz,5);x.fillText(nf(gs/1000,gs<1000?1:0)+' km',6,6);
 const i0=idxAt(P.A),i1=idxAt(P.t),list=shown();
 const path=(E,N,col,lw,al,only)=>{x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=lw;x.beginPath();let pen=false;for(let i=i0;i<=i1;i++){if(E[i]==null||(only&&!only[i])){pen=false;continue;}const px=X(E[i]),py=Y(N[i]);if(pen)x.lineTo(px,py);else x.moveTo(px,py);pen=true;}x.stroke();x.globalAlpha=1;};
 for(const s of list){path(s.r.ee,s.r.en,s.c,2.2,.95);x.setLineDash([3,5]);path(s.r.ee,s.r.en,'#fff',1,.9,d.aided);x.setLineDash([]);}
 path(d.te,d.tn,TRUTH,1.1,.85);
 x.fillStyle='#c6a7ff';x.strokeStyle='#0b1714';x.lineWidth=1;for(const t of d.fix){if(t<P.A||t>P.t)continue;const px=X(at(d.te,t)),py=Y(at(d.tn,t));x.beginPath();x.moveTo(px,py-4.5);x.lineTo(px+4,py);x.lineTo(px,py+4.5);x.lineTo(px-4,py);x.closePath();x.fill();x.stroke();}
 for(const s of list){x.fillStyle=s.c;x.beginPath();x.arc(X(at(s.r.ee,P.t)),Y(at(s.r.en,P.t)),5,0,6.2832);x.fill();x.strokeStyle='#0b1714';x.lineWidth=2;x.stroke();}
 x.strokeStyle=TRUTH;x.lineWidth=2;x.beginPath();x.arc(X(at(d.te,P.t)),Y(at(d.tn,P.t)),6,0,6.2832);x.stroke();
 const cx=w-46,cy=46,sc=3.4;x.fillStyle='rgba(6,12,8,.55)';x.beginPath();x.arc(cx,cy,38,0,6.2832);x.fill();x.strokeStyle=GRID;x.stroke();x.fillStyle=MUTE;x.textAlign='center';x.textBaseline='middle';x.fillText('N',cx,cy-30);
 const arrow=(wn,we,col,lw)=>{if(wn==null||Math.hypot(wn,we)<.3)return;x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;const ex=cx+we*sc,ey=cy-wn*sc;x.beginPath();x.moveTo(cx,cy);x.lineTo(ex,ey);x.stroke();const a=Math.atan2(ey-cy,ex-cx);x.beginPath();x.moveTo(ex,ey);x.lineTo(ex-7*Math.cos(a-.4),ey-7*Math.sin(a-.4));x.lineTo(ex-7*Math.cos(a+.4),ey-7*Math.sin(a+.4));x.closePath();x.fill();};
 arrow(at(d.wind.n,P.t),at(d.wind.e,P.t),TRUTH,3.2);for(const s of list)if(s.id!=='r40nw')arrow(at(s.r.wn,P.t),at(s.r.we,P.t),s.c,1.8);
 x.fillStyle='#ff4d4d';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(X(0),Y(0),5,0,6.2832);x.fill();x.stroke();
 x.font='bold 11px IBM Plex Mono,monospace';x.fillStyle='#fff';x.shadowColor='#000';x.shadowBlur=4;x.textAlign='left';x.textBaseline='alphabetic';x.fillText(tr('homeName'),X(0)+9,Y(0)-7);
 x.textAlign='right';x.font='10px IBM Plex Mono,monospace';x.fillStyle='rgba(255,255,255,.82)';x.fillText('Esri, Maxar, Earthstar Geographics',w-6,h-6);x.shadowBlur=0;x.textAlign='left';
}
const CHARTS=[{id:'err',log:true,d:0},{id:'tilt',d:1},{id:'head',d:0},{id:'wspd',d:1},{id:'wdir',d:0,fixed:[0,360]}];
function value(df,r,i){if(df.id==='err'||df.id==='tilt'||df.id==='head')return r[df.id][i];if(r.id==='r40nw')return null;const w=windPolar(r.wn[i],r.we[i]);return df.id==='wspd'?w.s:w.d;}
function truth(df,i){if(df.id!=='wspd'&&df.id!=='wdir')return null;const w=windPolar(P.data.wind.n[i],P.data.wind.e[i]);return df.id==='wspd'?w.s:w.d;}
function drawChart(df){
 const{x,w,h}=prep(df.canvas),L=56,R=8,Tp=6,B=16,pw=w-L-R,ph=h-Tp-B,span=P.B-P.A,TX=t=>L+(t-P.A)/span*pw,d=P.data;
 x.font='11px IBM Plex Mono,monospace';df.title.textContent=tr('c_'+df.id);
 x.save();x.beginPath();x.rect(L,Tp,pw,ph);x.clip();
 x.fillStyle='rgba(25,158,112,.16)';for(const[a,b]of d.gps)x.fillRect(TX(a),Tp,TX(b)-TX(a),ph);
 for(const[k,a,b]of manoeuvres()){x.fillStyle=k==='imu1_gyro_fault'?'rgba(217,89,38,.24)':'rgba(231,196,119,.14)';x.fillRect(TX(a),Tp,Math.max(1,TX(b)-TX(a)),ph);}
 x.restore();
 x.fillStyle=MUTE;x.strokeStyle=GRID;x.lineWidth=1;x.textAlign='center';x.textBaseline='top';const ts=niceStep(span,6);for(let t=Math.ceil(P.A/ts)*ts;t<=P.B+1;t+=ts){x.beginPath();x.moveTo(TX(t),Tp);x.lineTo(TX(t),Tp+ph);x.stroke();x.fillText(mmss(t),TX(t),Tp+ph+3);}
 const i0=idxAt(P.A),i1=idxAt(P.B),list=shown(),sers=[];
 if(df.id==='wspd'||df.id==='wdir'){const pts=[];for(let i=i0;i<=i1;i++)pts.push([i*d.step,truth(df,i)]);sers.push({pts,col:TRUTH,lw:2});}
 for(const s of list){const pts=[];for(let i=i0;i<=i1;i++)pts.push([i*d.step,value(df,s.r,i)]);sers.push({pts,col:s.c,lw:1.6});}
 let lo=1e18,hi=-1e18;for(const s of sers)for(const p of s.pts){if(p[1]==null||!isFinite(p[1]))continue;if(p[1]<lo)lo=p[1];if(p[1]>hi)hi=p[1];}
 if(!isFinite(lo)||hi<lo){lo=0;hi=1;}
 if(df.fixed){[lo,hi]=df.fixed;}else if(df.log){lo=Math.max(1,lo);hi=Math.max(hi,lo*3);lo=Math.pow(10,Math.floor(Math.log10(lo)));hi=Math.pow(10,Math.ceil(Math.log10(hi)));}else{lo=0;hi=Math.max(hi*1.08,3);}
 const Yv=v=>df.log?Tp+(1-(Math.log10(Math.max(v,lo))-Math.log10(lo))/(Math.log10(hi)-Math.log10(lo)))*ph:Tp+(1-(v-lo)/(hi-lo))*ph;
 x.textAlign='right';x.textBaseline='middle';x.fillStyle=MUTE;const yt=df.log?logTicks(lo,hi):df.id==='wdir'?[0,90,180,270,360]:ticks(lo,hi,4);
 for(const v of yt){x.strokeStyle=GRID;x.beginPath();x.moveTo(L,Yv(v));x.lineTo(L+pw,Yv(v));x.stroke();x.fillText(v>=1000?nf(v/1000,0)+'k':nf(v,0),L-4,Yv(v));}
 x.save();x.beginPath();x.rect(L,Tp-2,pw,ph+4);x.clip();
 for(const s of sers){x.strokeStyle=s.col;x.lineWidth=s.lw;x.beginPath();let pen=false,prev=null;for(const p of s.pts){if(p[1]==null||!isFinite(p[1])){pen=false;continue;}const px=TX(p[0]),py=Yv(p[1]);if(df.id==='wdir'&&prev!==null&&Math.abs(p[1]-prev)>180)pen=false;if(pen)x.lineTo(px,py);else x.moveTo(px,py);pen=true;prev=p[1];}x.stroke();}
 x.strokeStyle='#c6a7ff';x.lineWidth=1.4;for(const t of d.fix){if(t<P.A||t>P.B)continue;x.beginPath();x.moveTo(TX(t),Tp+ph-6);x.lineTo(TX(t),Tp+ph);x.stroke();}
 x.strokeStyle='#ece5ae';x.lineWidth=1.2;x.beginPath();x.moveTo(TX(P.t),Tp);x.lineTo(TX(P.t),Tp+ph);x.stroke();x.restore();
 const i=idxAt(P.t),sw=c=>'<i class="c40-sw" style="background:'+c+'"></i>';
 df.val.innerHTML=(df.id==='wspd'||df.id==='wdir'?'<span>'+sw(TRUTH)+nf(truth(df,i),df.d)+'</span> ':'')+list.filter(s=>!(s.id==='r40nw'&&(df.id==='wspd'||df.id==='wdir'))).map(s=>'<span>'+sw(s.c)+nf(value(df,s.r,i),df.d)+'</span>').join(' ');
}
function drawStats(){
 const i=idxAt(P.t),d=P.data;
 $('stats').innerHTML='<div class="c40-now">'+tr('now')+': '+nowText(P.t)+' · '+(d.aided[i]?tr('gpsOn'):tr('gpsOff'))+'</div>'+shown().map(s=>{const w=windPolar(s.r.wn[i],s.r.we[i]);return '<div><i style="background:'+s.c+'"></i>'+tr('run_'+s.id)+' · '+tr('st_err')+' <b>'+nf(at(s.r.err,P.t))+' m</b> · '+tr('st_tilt')+' <b>'+nf(s.r.tilt[i],1)+'°</b> · '+tr('st_head')+' <b>'+nf(s.r.head[i],0)+'°</b>'+(s.id==='r40nw'?'':' · '+tr('st_wind')+' <b>'+nf(w.s,1)+' m/s'+(w.d===null?'':' / '+nf(w.d,0)+'°')+'</b>')+'</div>';}).join('');
}
function drawMsgs(){
 const list=P.data.messages.filter(([t])=>t<=P.t&&t>=P.A-1).slice(-8),ol=$('msgs');ol.textContent='';
 if(!list.length){const li=document.createElement('li');li.textContent=tr('nomsg');ol.append(li);return;}
 for(const[t,text]of list){const li=document.createElement('li'),b=document.createElement('b');b.textContent=mmss(t);li.append(b,document.createTextNode(text));ol.append(li);}
}
function draw(){if(!P.data)return;$('time').textContent=mmss(P.t)+' / '+mmss(P.B);$('scrub').value=String(Math.round(P.t));drawMap();for(const df of P.charts)drawChart(df);drawStats();drawMsgs();}
function setupCharts(){
 const host=$('charts');host.textContent='';P.charts=CHARTS.map(c=>({...c}));
 for(const df of P.charts){
  const box=document.createElement('div');box.className='c30-chart';box.innerHTML='<h3><span></span><span data-v></span></h3><canvas></canvas>';host.append(box);df.canvas=box.querySelector('canvas');df.val=box.querySelector('[data-v]');df.title=box.querySelector('h3 span');
  const timeOf=ev=>{const b=df.canvas.getBoundingClientRect();return Math.max(P.A,Math.min(P.B,P.A+(ev.clientX-b.left-56)/(b.width-64)*(P.B-P.A)));};
  df.canvas.addEventListener('click',ev=>{P.t=timeOf(ev);draw();});
  df.canvas.addEventListener('pointermove',ev=>{const t=timeOf(ev),i=idxAt(t),tip=$('tip'),rows=[mmss(t)+' · '+nowText(t)];if(df.id==='wspd'||df.id==='wdir')rows.push(tr('realName')+': '+nf(truth(df,i),df.d));for(const s of shown())if(value(df,s.r,i)!=null)rows.push(tr('run_'+s.id)+': '+nf(value(df,s.r,i),df.d));tip.textContent=rows.join('\n');tip.style.whiteSpace='pre';tip.style.display='block';tip.style.left=Math.min(innerWidth-290,ev.clientX+14)+'px';tip.style.top=(ev.clientY+14)+'px';});
  df.canvas.addEventListener('pointerleave',()=>{$('tip').style.display='none';});
 }
}
function setPhase(id){P.phase=id;const p=P.data.phases.find(q=>q[0]===id);P.A=p?p[1]:0;P.B=p?p[2]:(P.data.n-1)*P.data.step;P.t=Math.max(P.A,Math.min(P.t,P.B));$('scrub').min=String(P.A);$('scrub').max=String(Math.round(P.B));$('phase').value=id;$('phaseText').textContent=tr('pt_'+id);P.box=bounds();}
function renderPicker(){
 $('legend').innerHTML=shown().map(s=>'<span class="c30-run"><i style="background:'+s.c+'"></i>'+tr('run_'+s.id)+'</span>').join('')+'<br>'+tr('legend');
 const chips=$('chips');chips.textContent='';
 for(const id of RUNS){const b=document.createElement('button'),i=document.createElement('i'),box=document.createElement('span'),n=document.createElement('b'),s=document.createElement('small');b.type='button';b.setAttribute('aria-pressed',String(P.shown.has(id)));i.style.background=COLOR[id];n.textContent=tr('run_'+id);s.textContent=tr('run_'+id+'_d');box.append(n,s);b.append(i,box);b.addEventListener('click',()=>{if(P.shown.has(id)){if(P.shown.size===1)return;P.shown.delete(id);}else P.shown.add(id);if(P.data){P.box=bounds();renderPicker();draw();}else renderPicker();});chips.append(b);}
}
function renderTables(){
 const d=P.data;if(!d)return;
 const st=(id,p)=>run(id).stats[p],rows=PHASES.filter(p=>st('r40',p)).concat('all');
 const best=(values,v)=>v!=null&&v<=Math.min(...values.filter(x=>x!=null))*1.05+1?' class="c31-better"':'';
 const pName=p=>tr('ph_'+p);
 $('posHead').innerHTML='<tr>'+tr('posHead').map(h=>'<th>'+h+'</th>').join('')+'</tr>';
 $('posBody').innerHTML=rows.map(p=>{const m=RUNS.map(id=>st(id,p).pos_median);return '<tr data-p="'+p+'"'+(P.phase===p?' class="c40-on"':'')+'><td>'+pName(p)+'</td>'+RUNS.map((id,k)=>'<td'+best(m,m[k])+'>'+nf(st(id,p).pos_median)+' / '+nf(st(id,p).pos_max)+'</td>').join('')+['r31','r40'].map(id=>'<td>'+nf(st(id,p).wind_err,1)+'</td>').join('')+'</tr>';}).join('');
 $('attHead').innerHTML='<tr>'+tr('attHead').map(h=>'<th>'+h+'</th>').join('')+'</tr>';
 $('attBody').innerHTML=rows.map(p=>{const a=st('r31',p),b=st('r40',p),tilt=[a.tilt_rms,b.tilt_rms],head=[a.head_rms,b.head_rms];return '<tr data-p="'+p+'"><td>'+pName(p)+'</td><td'+(a.tilt_rms<b.tilt_rms*0.9?' class="c31-better"':'')+'>'+nf(a.tilt_rms,2)+' / '+nf(a.tilt_max,1)+'</td><td'+(b.tilt_rms<a.tilt_rms*0.9?' class="c31-better"':'')+'>'+nf(b.tilt_rms,2)+' / '+nf(b.tilt_max,1)+'</td><td'+best(head,head[0])+'>'+nf(a.head_rms,1)+'</td><td'+best(head,head[1])+'>'+nf(b.head_rms,1)+'</td></tr>';}).join('');
 const m31=run('r31').manoeuvres,m40=run('r40').manoeuvres;
 $('manHead').innerHTML='<tr>'+tr('manHead').map(h=>'<th>'+h+'</th>').join('')+'</tr>';
 $('manBody').innerHTML=m40.map((m,i)=>{const a=m31[i];return '<tr data-t="'+m[1]+'"><td>'+mName(m[0])+'</td><td>'+mmss(m[1])+'</td><td'+(a[2]<m[2]*0.8-0.3?' class="c31-better"':'')+'>'+nf(a[2],1)+' / '+nf(a[3],2)+'</td><td'+(m[2]<a[2]*0.8-0.3?' class="c31-better"':'')+'>'+nf(m[2],1)+' / '+nf(m[3],2)+'</td></tr>';}).join('');
 const jump=(t,phase)=>{P.playing=false;$('play').textContent=tr('play');setPhase(phase);P.t=t;renderTables();draw();$('cvMap').scrollIntoView({behavior:'smooth',block:'center'});};
 for(const row of document.querySelectorAll('#posBody tr,#attBody tr'))row.addEventListener('click',()=>{const p=row.dataset.p,q=d.phases.find(x=>x[0]===p);jump(q?q[1]:0,q?p:'all');});
 for(const row of $('manBody').querySelectorAll('tr'))row.addEventListener('click',()=>jump(Math.max(0,+row.dataset.t-6),'all'));
}
function texts(){
 document.documentElement.lang=lang;document.title='A.T.L.A.S. 4.0 — '+(lang==='en'?'one hour without GPS, Dnipro':lang==='uk'?'година без GPS, Дніпро':'час без GPS, Днепр');
 for(const k of ['title','scope','back','pickTitle','msgsTitle','posTitle','posScope','attTitle','attScope','manTitle','manScope','whatTitle','checksTitle','limitsTitle','methodTitle'])$(k).textContent=tr(k);
 $('status').textContent=P.data?tr('ready'):tr('loading');$('speedLabel').textContent=tr('speed');$('phaseLabel').textContent=tr('phase');$('mapLabel').textContent=tr('map');$('allOption').textContent=tr('all');$('nearOption').textContent=tr('near');
 $('play').textContent=P.playing?tr('pause'):(P.data&&P.t>=P.B?tr('again'):tr('play'));
 const list=a=>'<ul>'+a.map(s=>'<li>'+s+'</li>').join('')+'</ul>';
 $('what').innerHTML=list(tr('what'));$('checks').innerHTML=list(tr('checks'));$('limits').innerHTML=list(tr('limits'));$('method').innerHTML=tr('method').map(s=>'<p>'+s+'</p>').join('');
 const sel=$('phase'),cur=sel.value||'all';sel.textContent='';for(const id of ['all',...PHASES]){const o=document.createElement('option');o.value=id;o.textContent=tr('ph_'+id);sel.append(o);}sel.value=cur;
 for(const b of document.querySelectorAll('[data-language]')){const a=b.dataset.language===lang;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a));}
 renderPicker();
 if(P.data){$('phaseText').textContent=tr('pt_'+P.phase);renderTables();draw();}
}
function tick(ts){if(!P.playing)return;const dt=P.last?(ts-P.last)/1000:0;P.last=ts;P.t+=dt*P.speed;if(P.t>=P.B){P.t=P.B;P.playing=false;$('play').textContent=tr('again');}draw();if(P.playing)requestAnimationFrame(tick);}
async function load(){
 try{const r=await fetch('data/sitl/atlas-40-hour.json',{cache:'no-cache'});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(d.schema!==1||d.runs?.length!==3)throw Error('Invalid recording');P.data=d;}
 catch(e){$('status').textContent=tr('error');return;}
 setupCharts();setPhase('all');$('status').textContent=tr('ready');$('play').disabled=false;$('scrub').disabled=false;texts();
}
$('play').addEventListener('click',()=>{if(!P.data)return;if(P.t>=P.B)P.t=P.A;P.playing=!P.playing;P.last=0;$('play').textContent=P.playing?tr('pause'):tr('play');if(P.playing)requestAnimationFrame(tick);});
$('rate').addEventListener('change',e=>{P.speed=+e.target.value;});
$('scrub').addEventListener('input',e=>{P.t=+e.target.value;draw();});
$('phase').addEventListener('change',e=>{if(!P.data)return;P.playing=false;$('play').textContent=tr('play');P.t=0;setPhase(e.target.value);renderTables();draw();});
$('mapView').addEventListener('change',e=>{P.view=e.target.value;draw();});
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>{lang=b.dataset.language;try{localStorage.setItem('atlas-language',lang);}catch{}texts();});
addEventListener('resize',()=>draw());
P.speed=+$('rate').value;texts();load();
})();
