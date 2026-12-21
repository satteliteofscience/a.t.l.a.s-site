(() => {
  'use strict';
  const el = (id) => document.getElementById(id);
  const tr = (key) => window.AtlasI18n?.t(key) ?? key;
  function localText(key) {
    const data = {
      ru: {history:'Архив и откат к предыдущим версиям',source:'Исходный код',choose:'ВЫБОР ВЕРСИИ',pending:'Сборка ещё не опубликована',current:'НОВАЯ',archive:'АРХИВ',soon:'СКОРО',ready:'ГОТОВА'},
      uk: {history:'Архів і повернення до попередніх версій',source:'Вихідний код',choose:'ВИБІР ВЕРСІЇ',pending:'Збірку ще не опубліковано',current:'НОВА',archive:'АРХІВ',soon:'НЕЗАБАРОМ',ready:'ГОТОВА'},
      en: {history:'Release history and rollback',source:'Source code',choose:'SELECT RELEASE',pending:'Build not published yet',current:'LATEST',archive:'ARCHIVE',soon:'SOON',ready:'READY'}
    };
    return (data[window.AtlasI18n?.lang] || data.ru)[key];
  }
  const state = { data: null, catalogSignature: '', query: '', filter: 'all', fetchFailed: false, selectedVersions: Object.create(null) };
  let catalogRequestActive = false;
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m16-6h3m-3 6h3M9 9h6v6H9z"/></svg>';
  const $ = (tag, className, content) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = String(content);
    return node;
  };
  const safeUrl = (value) => {
    try { const u = new URL(value, document.baseURI); return u.protocol === 'https:' || (u.protocol === 'http:' && ['localhost','127.0.0.1'].includes(u.hostname)) ? u.href : null; }
    catch { return null; }
  };
  // Fail closed: no public direct download fallback for release archives.
  // Local-file flashing remains a separate user-supplied operation.
  // "2.0" > "1.2" > "1.0"; any number of dot-separated parts.
  const compareVersions = (a, b) => {
    const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (y[i] || 0) - (x[i] || 0); if (d) return d; }
    return 0;
  };
  const downloadItems = (board) => Array.isArray(board.downloads)
    ? board.downloads.filter(item => window.AtlasFirmwareAccess?.isProtected(item)
      && typeof item.filename === 'string' && item.filename.trim()
      && item.channel === 'release' && /^[a-f0-9]{64}$/i.test(item.sha256||''))
    : [];

  function renderCard(board) {
    const card = $('article', 'board-card');
    const top = $('div', 'top');
    const chip = $('div', 'board-icon'); chip.innerHTML = icon;
    const downloadable = downloadItems(board);
    const available = downloadable.length > 0 && board.status === 'available';
    const status = $('span', `board-status ${available ? 'available' : board.status === 'planned' ? 'planned' : 'unverified'}`,
      tr(available ? '● ОПУБЛИКОВАНО' : board.status === 'planned' ? '◷ ПОДГОТОВКА' : 'НЕ ПРОВЕРЕНО'));
    top.append(chip, status);
    card.append(top);
    card.append($('div', 'family', board[`family_${window.AtlasI18n?.lang}`] || board.family || tr('Flight controller')));
    card.append($('h3', '', board[`name_${window.AtlasI18n?.lang}`] || board.name || tr('Неизвестная плата')));
    const description=$('p', 'desc', board[`description_${window.AtlasI18n?.lang}`] || tr(board.description || 'Описание отсутствует.'));
    card.append(description);
    const meta = $('div', 'board-meta');
    const version = $('span');
    const versionValue=$('b', '', board.version || '—');
    version.append(tr('Версия '), versionValue);
    const target = $('span'); target.append('Target: ', $('b', '', board[`target_${window.AtlasI18n?.lang}`] || tr(board.target || '—')));
    meta.append(version, target); card.append(meta);
    const actions = $('div', 'board-actions');
    if (available) {
      const buildEntry = (item, historical = false) => {
        const wrap = $('div', historical ? 'version-history-row' : 'version-current');
        const link = $('button', 'download-btn');
        link.type='button';
        link.addEventListener('click',async()=>{
          try{link.disabled=true;await window.AtlasFirmwareAccess.download(item);}
          catch(error){if(error.message!=='Access cancelled')window.alert(error.message||'Firmware access failed');}
          finally{link.disabled=false;}
        });
        const name = $('span', '', item.label || item.version || item.filename);
        const isLatest = item.secure_id === downloadable[0]?.secure_id;
        const hint = $('small', '', isLatest ? `LATEST · PIN · ${tr('СКАЧАТЬ ↗')}` : 'PIN · '+tr('СКАЧАТЬ ↗'));
        link.append(name, hint); wrap.append(link);
        const details = $('div', 'version-meta');
        if (item.timestamp) {
          const date = new Date(Number(item.timestamp) * 1000);
          if (Number.isFinite(date.getTime())) details.append($('span', '', date.toLocaleDateString(window.AtlasI18n?.lang || 'ru')));
        }
        if (/^[0-9a-f]{64}$/i.test(item.sha256 || '')) {
          const short = $('code', '', `SHA-256: ${item.sha256.slice(0, 16)}…`);
          const copy = $('button', 'checksum-btn', tr('Копировать SHA-256'));
          copy.type = 'button'; copy.addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(item.sha256); copy.textContent = tr('Скопировано ✓'); }
            catch { copy.textContent = tr('Невозможно скопировать'); }
          });
          details.append(short, copy);
        }
        const sourceUrl = item.source_url || state.data?.project?.sources?.[item.version];
        if (sourceUrl && safeUrl(sourceUrl)) {
          const source = $('a', 'version-source-link', localText('source'));
          source.href = safeUrl(sourceUrl); source.rel = 'noopener noreferrer'; source.target = '_blank';
          details.append(source);
        }
        wrap.append(details);
        return wrap;
      };
      const chooser=$('fieldset','board-version-control');
      // Versions come from the catalogue: every published build plus the announced latest release (shown as "soon" until it is published).
      const announced=String(state.data?.project?.latest_release||'');
      const names=[...new Set([...downloadable.map(item=>String(item.version||'')),announced])].filter(Boolean).sort(compareVersions);
      const latestReady=names.find(name=>downloadable.some(item=>String(item.version)===name));
      const legend=$('legend','board-version-legend',`${localText('choose')} · ${names.length}`);
      const group=$('div','board-version-segmented board-version-list');
      group.setAttribute('role','group');
      group.setAttribute('aria-label',localText('choose')+' — '+(board.name||board.id));
      if(names.length>4)group.dataset.scroll='true';
      const versionArchive=$('details','board-version-archive');
      const versionToggle=$('summary','board-version-toggle');
      const currentVersion=$('strong','board-version-active');
      versionToggle.append($('span','board-version-caption',localText('choose')),currentVersion,$('span','board-version-caret','⌄'));
      versionArchive.append(versionToggle,group);
      group.addEventListener('keydown',event=>{if(event.key==='Escape'){versionArchive.open=false;versionToggle.focus();}});
      const view=$('div','board-version-result');
      const buttons=new Map();
      const releaseDescription=name=>{
        const lang=window.AtlasI18n?.lang||'ru';
        const versions=board.version_descriptions||{};
        const texts=versions[name];
        return texts?.[lang]||texts?.ru||board[`description_${lang}`]||tr(board.description||'Описание отсутствует.');
      };
      const renderSelection=name=>{
        const item=downloadable.find(entry=>String(entry.version)===name);
        const ready=!!item;
        const published=ready&&board.status==='available';
        state.selectedVersions[board.id]=name;
        versionValue.textContent=name;
        currentVersion.textContent=name;versionToggle.dataset.version=name;
        description.textContent=releaseDescription(name);
        status.className='board-status '+(published?'available':'planned');
        status.textContent=published?tr('● ОПУБЛИКОВАНО'):tr('◷ ПОДГОТОВКА');
        card.classList.toggle('board-card-latest',published&&item.secure_id===downloadable[0]?.secure_id);
        for(const [ver,button] of buttons){
          const active=ver===name;
          button.setAttribute('aria-pressed',String(active));
          button.classList.toggle('is-selected',active);
          // Keep the chosen row inside the scrollable list without scrolling the page.
          if(active&&group.scrollHeight>group.clientHeight){
            if(button.offsetTop<group.scrollTop)group.scrollTop=button.offsetTop-6;
            else if(button.offsetTop+button.offsetHeight>group.scrollTop+group.clientHeight)group.scrollTop=button.offsetTop+button.offsetHeight-group.clientHeight+6;
          }
        }
        view.replaceChildren(published?buildEntry(item):$('div','download-placeholder',localText('pending')));
      };
      for(const name of names){
        const entry=downloadable.find(item=>String(item.version)===name);
        const ready=!!entry;
        const button=$('button','board-version-option'+(ready?'':' is-pending'));
        button.type='button';
        button.dataset.version=name;
        button.setAttribute('aria-pressed','false');
        button.setAttribute('aria-label',localText('choose')+' '+name);
        button.append($('span','board-version-number',name));
        const info=$('span','board-version-info');
        const releaseName=state.data?.project?.release_names?.[name];
        if(releaseName)info.append($('b','board-version-name',releaseName));
        info.append($('small','board-version-kind',!ready?localText('soon'):name===latestReady?localText('current'):localText('archive')));
        button.append(info);
        const stamp=Number(entry?.timestamp);
        const when=stamp>0?new Date(stamp*1000):null;
        button.append($('span','board-version-date',when&&Number.isFinite(when.getTime())?when.toLocaleDateString(window.AtlasI18n?.lang||'ru'):''));
        button.addEventListener('click',()=>{renderSelection(name);versionArchive.open=false;versionToggle.focus({preventScroll:true});});
        button.addEventListener('keydown',event=>{
          if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
          const order=names,at=order.indexOf(name),next=order[at+(event.key==='ArrowDown'?1:-1)];
          if(!next)return;
          event.preventDefault();renderSelection(next);buttons.get(next).focus({preventScroll:true});
        });
        buttons.set(name,button);
        group.append(button);
      }
      chooser.append(legend,versionArchive);
      actions.append(chooser,view);
      const preferred=state.selectedVersions[board.id];
      renderSelection(names.includes(preferred)?preferred:String(latestReady||downloadable[0].version||''));
    } else {
      actions.append($('div', 'download-placeholder', board.status === 'unverified'
        ? tr('Нет подтверждённых сборок для этой платформы')
        : tr('Сборка пока не опубликована')));
    }
    card.append(actions);
    return card;
  }


  const boardCarousel=el('boardCarousel'), boardTrack=el('boardGrid');
  const boardPrev=el('boardPrev'), boardNext=el('boardNext');
  function updateBoardArrows(){
    const max=Math.max(0,boardTrack.scrollWidth-boardTrack.clientWidth);
    const overflow=max>3;
    boardCarousel.classList.toggle('is-static',!overflow);
    boardPrev.disabled=!overflow||boardTrack.scrollLeft<=2;
    boardNext.disabled=!overflow||boardTrack.scrollLeft>=max-2;
  }
  function moveBoardCards(direction){
    const card=boardTrack.querySelector('.board-card');
    const step=card?card.getBoundingClientRect().width+14:Math.max(200,boardTrack.clientWidth*.8);
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    boardTrack.scrollBy({left:direction*step,behavior:reduce?'auto':'smooth'});
  }
  function carouselLanguage(){
    const lang=window.AtlasI18n?.lang||'ru';
    const labels={
      ru:['Платформы A.T.L.A.S.','Прокручиваемые карточки контроллеров','Предыдущие контроллеры','Следующие контроллеры'],
      uk:['Платформи A.T.L.A.S.','Картки контролерів із прокруткою','Попередні контролери','Наступні контролери'],
      en:['A.T.L.A.S. platforms','Scrollable controller cards','Previous controllers','Next controllers']
    }[lang]||['Платформы A.T.L.A.S.','Прокручиваемые карточки контроллеров','Предыдущие контроллеры','Следующие контроллеры'];
    boardCarousel.setAttribute('aria-label',labels[0]);
    boardTrack.setAttribute('aria-label',labels[1]);
    boardPrev.setAttribute('aria-label',labels[2]);
    boardNext.setAttribute('aria-label',labels[3]);
  }
  boardPrev.addEventListener('click',()=>moveBoardCards(-1));
  boardNext.addEventListener('click',()=>moveBoardCards(1));
  boardTrack.addEventListener('scroll',updateBoardArrows,{passive:true});
  boardTrack.addEventListener('keydown',event=>{
    if(event.target!==boardTrack||!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();moveBoardCards(event.key==='ArrowLeft'?-1:1);
  });
  window.addEventListener('resize',updateBoardArrows);
  carouselLanguage();

  function renderBoards() {
    const grid = el('boardGrid');
    if (!state.data) return;
    const boards = Array.isArray(state.data.boards) ? state.data.boards : [];
    // When all supported platforms have releases, hide the empty "In preparation"
    // filter. Re-enable it automatically if a planned platform is added later.
    const plannedChip=document.querySelector('.filter-chip[data-filter="planned"]');
    if(plannedChip){
      const hasPlanned=boards.some(b=>b.status!=='available'||downloadItems(b).length===0);
      plannedChip.hidden=!hasPlanned;
      if(!hasPlanned&&state.filter==='planned'){
        state.filter='all';
        document.querySelectorAll('.filter-chip').forEach(chip=>{
          const selected=chip.dataset.filter==='all';
          chip.classList.toggle('is-active',selected);
          chip.setAttribute('aria-pressed',String(selected));
        });
      }
    }
    const filtered = boards.filter((b) => {
      const hasRelease = b.status === 'available' && downloadItems(b).length > 0;
      if (state.filter === 'available' && !hasRelease) return false;
      if (state.filter === 'planned' && hasRelease) return false;
      const haystack = `${b.name || ''} ${b.family || ''} ${b.target || ''}`.toLocaleLowerCase('ru');
      return haystack.includes(state.query);
    });
    grid.replaceChildren(...filtered.map(renderCard));
    requestAnimationFrame(updateBoardArrows);
    if (!filtered.length) grid.append($('div', 'empty-state', ''));
    if (!filtered.length) {
      const empty = grid.firstChild;
      empty.append($('strong', '', tr('Ничего не найдено')), $('span', '', tr('Измените поисковый запрос или фильтр.')));
    }
    const active = boards.filter(b => b.status === 'available' && downloadItems(b).length > 0).length;
    el('downloadStatus').textContent = `${tr('Показано')} ${filtered.length} ${tr('из')} ${boards.length} ${tr('платформ')} · ${tr('Опубликованных сборок')}: ${active}`;
  }

  function bindPublicCatalog(data) {
    const latest = String(data.project?.latest_release || '2.0');
    const name = data.project?.release_names?.[latest];
    el('releaseIndicator').textContent = `RELEASE ${latest}` + (name ? ` · ${name}` : '');
    // The release block on the home page: which of its boards already has a file of that release in the catalogue.
    const blockRelease = document.querySelector('.r40[data-release]')?.dataset.release || latest;
    for (const item of document.querySelectorAll('[data-r40-board]')) {
      const board = (data.boards || []).find(entry => entry.id === item.dataset.r40Board);
      const ready = !!board && board.status === 'available' && downloadItems(board).some(file => String(file.version) === blockRelease);
      const mark = item.querySelector('em');
      mark.textContent = localText(ready ? 'ready' : 'soon');
      mark.classList.toggle('is-ready', ready);
    }
    // Keep the catalogue reachable even while the remote list is loading or unavailable.
    const boom = el('r40Boom');
    if (boom) boom.classList.toggle('has-release', !!document.querySelector('[data-r40-board] em.is-ready'));
  }

  async function loadData() {
    if(catalogRequestActive)return;
    catalogRequestActive=true;
    try {
      const embedded = el('atlasEmbeddedData');
      if (embedded) {
        const data = JSON.parse(embedded.textContent);
        state.data = window.AtlasFirmwareCatalog ? await window.AtlasFirmwareCatalog.mergeSiteCatalog(data) : data;
        bindPublicCatalog(state.data); renderBoards(); return;
      }
      const response = await fetch('data/releases.json', { cache: 'no-store' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const rawData = await response.json();
      const data = window.AtlasFirmwareCatalog ? await window.AtlasFirmwareCatalog.mergeSiteCatalog(rawData) : rawData;
      if (!data || !Array.isArray(data.boards)) throw new Error('Неверный формат JSON');
      const signature=JSON.stringify(data.boards);
      if(signature===state.catalogSignature){
        if(state.fetchFailed){
          state.fetchFailed=false;
          renderBoards(); // restore normal status after a transient network outage
        }
        return; // preserve open archive panels on routine polling
      }
      state.fetchFailed=false;
      state.catalogSignature=signature;
      state.data = data; bindPublicCatalog(data); renderBoards();
    } catch (error) {
      state.fetchFailed=true;
      if(state.data&&Array.isArray(state.data.boards)){
        // Never make already validated PIN builds disappear due to a transient poll failure.
        el('downloadStatus').textContent=tr('Ошибка обновления каталога. Показаны ранее загруженные сборки.');
      }else{
        el('downloadStatus').textContent=tr('Не удалось прочитать каталог сборок.');
        const grid = el('boardGrid'); grid.replaceChildren();
        const placeholder = $('div', 'empty-state');
        placeholder.append($('strong', '', tr('Каталог пока недоступен')), $('span', '', tr('Запустите сайт через HTTP-сервер или проверьте файл data/releases.json.')));
        grid.append(placeholder);
      }
      console.error('A.T.L.A.S. releases catalog:', error);
    }finally{
      catalogRequestActive=false;
    }
  }

  el('boardSearch').addEventListener('input', (event) => {
    state.query = event.target.value.trim().toLocaleLowerCase('ru'); boardTrack.scrollLeft=0; renderBoards();
  });
  document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
    state.filter = button.dataset.filter; boardTrack.scrollLeft=0;
    document.querySelectorAll('.filter-chip').forEach(chip => {
      const active = chip === button; chip.classList.toggle('is-active', active); chip.setAttribute('aria-pressed', String(active));
    });
    renderBoards();
  }));
  const menu = el('menuToggle'), mobileNav = el('mobileNav');
  function setMenuOpen(open) {
    mobileNav.hidden = !open;
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',tr(open ? 'Закрыть меню' : 'Открыть меню'));
  }
  menu.addEventListener('click',()=>setMenuOpen(mobileNav.hidden));
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||mobileNav.hidden||event.defaultPrevented)return;
    event.preventDefault();
    setMenuOpen(false);
    menu.focus({preventScroll:true});
  });
  document.addEventListener('click',event=>{
    if(mobileNav.hidden||menu.contains(event.target))return;
    if(!mobileNav.contains(event.target)||event.target.closest('a'))setMenuOpen(false);
  });
  function syncMenu() {
    setMenuOpen(!mobileNav.hidden && menu.getClientRects().length>0);
  }
  window.addEventListener('resize',()=>{if(!mobileNav.hidden)syncMenu();},{passive:true});
  window.addEventListener('pageshow',syncMenu);
  window.addEventListener('atlas:languagechange', () => {
    syncMenu();
    carouselLanguage(); renderBoards();
    if (state.data) bindPublicCatalog(state.data);
  });
  el('copyrightYear').textContent = new Date().getFullYear();
  loadData();
  // Hash links (including index.html#support from the configurator) are aligned by js/site/anchor-land.js: offsets come from CSS, and the target is kept in place
  // while the catalogue, fonts and images settle.
  // Pick up newly published releases without requiring a hard reload.
  setInterval(()=>{if(document.visibilityState==='visible')loadData();},60000);
})();
