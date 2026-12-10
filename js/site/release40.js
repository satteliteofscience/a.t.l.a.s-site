/* Release 4.0 stays on the home page and lands at all five firmware boards. */
(() => {
  'use strict';
  const button=document.getElementById('r40Boom');
  const target=document.getElementById('downloads');
  if(!button||!target)return;
  const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
  let running=false,timer=0;
  function reset(){running=false;button.removeAttribute('aria-busy');button.classList.remove('is-travelling');target.classList.remove('release-arrival');}
  button.addEventListener('click',event=>{
    event.preventDefault();if(running)return;running=true;
    const search=document.getElementById('boardSearch');
    if(search&&search.value){search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));}
    document.querySelector('.filter-chip[data-filter="all"]')?.click();
    document.getElementById('boardGrid')?.scrollTo({left:0,behavior:calm.matches?'instant':'smooth'});
    if(location.hash!=='#downloads')history.pushState(null,'','#downloads');
    if(!calm.matches){button.classList.add('is-travelling');target.classList.add('release-arrival');button.setAttribute('aria-busy','true');}
    target.scrollIntoView({behavior:calm.matches?'instant':'smooth',block:'start'});
    target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
    clearTimeout(timer);timer=window.setTimeout(reset,calm.matches?0:1200);
  });
  window.addEventListener('pageshow',reset);
})();
