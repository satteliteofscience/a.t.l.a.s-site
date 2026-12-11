/* A.T.L.A.S. TX16S DLC: release file lives on GitHub Pages, never in private firmware R2. */
(()=>{
'use strict';
const versions={
ru:{
 subtitle:'Дополнения к A.T.L.A.S.: наземная API-панель, фирменный комплект для RadioMaster TX16S и симулятор полёта для ПК.',
 description:'Фирменный комплект A.T.L.A.S. для RadioMaster TX16S: EdgeTX 2.12.6, полная SD-карта, оформление, Lua-скрипты, украинская озвучка и модели ATLPlane / ATL-FG.',
 download:'Скачать ZIP · полный комплект',
 pending:'ZIP готовится к публикации на GitHub',
 warning:'Для TX16S / SE / Hall / MKII. НЕ подходит для TX16S MK3. Архив для чистой SD: сохрани RADIO и MODELS, затем откалибруй стики, слайдеры и 6POS. Перед полётом проверь каналы и RF-модуль.',
 guideTitle:'Установка и состав пакета',
 step1:'Сохрани RADIO, MODELS и всю SD-карту. При уже установленной EdgeTX 2.12.6 повторная запись BIN не нужна.',
 step2:'Скопируй всё содержимое ZIP в корень чистой SD-карты. FIRMWARE/tx16s.bin — отдельная прошивка; остальные папки — данные SD.',
 step3:'После запуска выполни SYS → Hardware → Calibration, включая все положения 6POS. Проверь модель, направления каналов, RF-модуль и привязку.',
 details:'В архив входят тема A.T.L.A.S., splash и изображения, Lua-скрипты, украинские звуки, модели ATLPlane и ATL-FG. В модели ATL-FG добавлен спуск катапульты на SH / CH9 (−100% ожидание, +100% спуск). Озвучка ARM/DISARM реагирует на жест стиков, а не подтверждает фактический ARM автопилота.',
 official:'Официальный EdgeTX 2.12.6 ↗'
},
uk:{
 subtitle:'Доповнення до A.T.L.A.S.: наземна API-панель, фірмовий комплект для RadioMaster TX16S і симулятор польоту для ПК.',
 description:'Фірмовий комплект A.T.L.A.S. для RadioMaster TX16S: EdgeTX 2.12.6, повна SD-карта, оформлення, Lua-скрипти, українське озвучення та моделі ATLPlane / ATL-FG.',
 download:'Завантажити ZIP · повний комплект',
 pending:'ZIP готується до публікації на GitHub',
 warning:'Для TX16S / SE / Hall / MKII. НЕ підходить для TX16S MK3. Архів для чистої SD: збережи RADIO та MODELS, потім відкалібруй стіки, слайдери й 6POS. Перед польотом перевір канали та RF-модуль.',
 guideTitle:'Встановлення та склад пакета',
 step1:'Збережи RADIO, MODELS і всю SD-карту. Якщо EdgeTX 2.12.6 вже встановлено, повторно записувати BIN не потрібно.',
 step2:'Скопіюй увесь вміст ZIP у корінь чистої SD-карти. FIRMWARE/tx16s.bin — окрема прошивка; решта папок — дані SD.',
 step3:'Після запуску виконай SYS → Hardware → Calibration, зокрема всі положення 6POS. Перевір модель, напрямки каналів, RF-модуль та прив’язку.',
 details:'В архіві є тема A.T.L.A.S., splash і зображення, Lua-скрипти, українські звуки, моделі ATLPlane та ATL-FG. У моделі ATL-FG додано спуск катапульти на SH / CH9 (−100% очікування, +100% спуск). Озвучення ARM/DISARM реагує на жест стіків, а не підтверджує реальний ARM автопілота.',
 official:'Офіційний EdgeTX 2.12.6 ↗'
},
en:{
 subtitle:'A.T.L.A.S. add-ons: the ground-station API panel, a themed RadioMaster TX16S package and a flight simulator for the PC.',
 description:'A.T.L.A.S. TX16S edition: EdgeTX 2.12.6 firmware, full SD card pack, custom theme, Lua scripts, Ukrainian voice prompts, and ATLPlane / ATL-FG models.',
 download:'Download ZIP · full package',
 pending:'ZIP release is pending on GitHub',
 warning:'For TX16S / SE / Hall / MKII. NOT compatible with TX16S MK3. Designed for a clean SD card: back up RADIO and MODELS; recalibrate sticks, sliders and 6POS. Verify channel mapping and the RF module before flying.',
 guideTitle:'Installation and package contents',
 step1:'Back up RADIO, MODELS and the entire SD card. If EdgeTX 2.12.6 is already installed, there is no need to flash the BIN again.',
 step2:'Copy the ZIP contents directly to the root of a clean SD card. FIRMWARE/tx16s.bin is the separate firmware image; other folders hold SD data.',
 step3:'After boot, run SYS → Hardware → Calibration, including every 6POS position. Check the selected model, channel directions, RF module and binding.',
 details:'Includes A.T.L.A.S. theme, splash and images, Lua scripts, Ukrainian sounds, and ATLPlane / ATL-FG models. ATL-FG adds SH / CH9 catapult release (−100% idle, +100% release). ARM/DISARM sound prompts detect a stick gesture, not the actual flight-controller ARM state.',
 official:'Official EdgeTX 2.12.6 ↗'
}
};
const download=document.getElementById('tx16sDownload');
const pending=document.getElementById('tx16sPending');
if(!download||!pending)return;
function translate(){
 const lang=window.AtlasI18n?.lang||'ru';
 const dict=versions[lang]||versions.ru;
 document.querySelectorAll('[data-dlc-text]').forEach(element=>{
   const phrase=dict[element.dataset.dlcText];
   if(phrase)element.textContent=phrase;
 });
}
async function updateAvailability(){
 try{
   const target=new URL(download.getAttribute('href'),document.baseURI);
   // Only same-origin GitHub Pages files. A missing ZIP is never offered as a working download.
   if(target.origin!==location.origin)throw Error('External download rejected');
   const response=await fetch(target.href,{method:'HEAD',cache:'no-store',credentials:'same-origin'});
   const type=(response.headers.get('Content-Type')||'').toLowerCase();
   const rawSize=response.headers.get('Content-Length');
   const size=rawSize!==null?Number(rawSize):null;
   const available=response.ok&&!type.includes('text/html')&&(size===null||size===25521674);
   download.hidden=!available;
   pending.hidden=available;
 }catch{
   download.hidden=true;
   pending.hidden=false;
 }
}
window.addEventListener('atlas:languagechange',translate);
translate();
void updateAvailability();
// A newly uploaded public GitHub ZIP becomes visible without republishing site code.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void updateAvailability();});
})();
