/* Release 4.0: a short signal glitch, then the actual five-board catalogue. */
(() => {
  'use strict';
  const button=document.getElementById('r40Boom');
  const section=document.getElementById('downloads');
  const catalogue=document.getElementById('boardCarousel');
  const track=document.getElementById('boardGrid');
  if(!button||!section||!catalogue||!track)return;
  const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
  const banner=button.closest('.r40');
  let running=false,arrived=false,frame=0,timer=0,observer=null,overlay=null,generation=0;
  function reset(){
    running=arrived=false;++generation;cancelAnimationFrame(frame);clearTimeout(timer);
    if(observer){observer.disconnect();observer=null;}
    button.removeAttribute('aria-busy');button.classList.remove('is-travelling');
    banner?.classList.remove('is-boom');catalogue.classList.remove('release-arrival');
    if(overlay){overlay.hidden=true;overlay.classList.remove('is-active');}
  }
  function topGap(){
    const head=document.querySelector('.site-header');
    const style=head&&getComputedStyle(head);
    const cover=head&&['fixed','sticky'].includes(style.position)?Math.max(0,head.getBoundingClientRect().bottom):0;
    return cover+16;
  }
  function wanted(){
    // Keep the first platform name as context, while bringing its version chooser
    // and download action into a laptop viewport. The decorative chip/status row
    // above the name must not consume that useful space.
    const title=[...track.querySelectorAll('.board-card h3')].find(node=>{
      const bounds=node.getBoundingClientRect(),view=track.getBoundingClientRect();
      return bounds.right>view.left&&bounds.left<view.right;
    });
    return Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,
      (title||catalogue).getBoundingClientRect().top+scrollY-topGap()));
  }
  function showGlitch(){
    if(calm.matches)return;
    if(!overlay){overlay=document.createElement('div');overlay.className='r40-transit';overlay.setAttribute('aria-hidden','true');overlay.hidden=true;document.body.append(overlay);}
    overlay.hidden=false;overlay.classList.add('is-active');
    button.classList.add('is-travelling');banner?.classList.add('is-boom');
  }
  button.addEventListener('click',event=>{
    event.preventDefault();if(running)return;
    reset();running=true;const token=generation;button.setAttribute('aria-busy','true');
    const search=document.getElementById('boardSearch');
    if(search&&search.value){search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));}
    document.querySelector('.filter-chip[data-filter="all"]')?.click();
    track.scrollTo({left:0,behavior:'instant'});
    if(location.hash!=='#downloads')history.pushState(null,'','#downloads');
    showGlitch();const began=performance.now();let arrivedAt=0;
    function settle(){
      if(!running||token!==generation)return;
      const distance=wanted()-scrollY;
      if(!arrived&&(Math.abs(distance)<2||performance.now()-began>1800)){
        arrived=true;arrivedAt=performance.now();
        if(Math.abs(distance)>2)window.scrollTo({top:wanted(),behavior:'instant'});
        if(!calm.matches)catalogue.classList.add('release-arrival');
        track.focus({preventScroll:true});
      }
      // A card may lift a few pixels when it arrives underneath the pointer.
      // Let that short hover transition settle before freezing the final position.
      if(arrived&&performance.now()-arrivedAt<260&&Math.abs(distance)>1)window.scrollTo({top:wanted(),behavior:'instant'});
      if(!arrived||performance.now()-arrivedAt<260)frame=requestAnimationFrame(settle);
    }
    requestAnimationFrame(()=>{
      if(!running||token!==generation)return;
      window.scrollTo({top:wanted(),behavior:calm.matches?'instant':'smooth'});
      frame=requestAnimationFrame(settle);
    });
    // Font, translation and catalogue updates may still change the landing geometry.
    const align=()=>{if(running&&arrived&&token===generation&&Math.abs(wanted()-scrollY)>2)window.scrollTo({top:wanted(),behavior:'instant'});};
    if(window.ResizeObserver){observer=new ResizeObserver(align);observer.observe(document.body);observer.observe(catalogue);}
    if(document.fonts?.ready)document.fonts.ready.then(align);
    timer=window.setTimeout(reset,calm.matches?600:2700);
  });
  for(const name of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(name,event=>{
    if(running&&(!(event.target instanceof Node)||!button.contains(event.target)))reset();
  },{passive:true});
  window.addEventListener('pageshow',reset);
})();
