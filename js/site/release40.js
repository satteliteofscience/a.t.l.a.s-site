/* The release block on the home page: the entrance salute and the burst of the release number (data-release, 4.1 now), with the catalogue route. */
(() => {
  'use strict';
  const button=document.getElementById('r40Boom');
  const section=document.getElementById('downloads');
  const catalogue=document.getElementById('boardCarousel');
  const track=document.getElementById('boardGrid');
  if(!button||!section||!catalogue||!track)return;
  const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
  const banner=button.closest('.r40');
  const releaseText=banner?.dataset.release||'4.1';
  let running=false,arrived=false,frame=0,timer=0,observer=null,overlay=null,generation=0;
  const colors = ['#ffffff', '#9fe0ff', '#6fd3ff', '#ffd666', '#ffb02e', '#b9f5c8'];
  const effects = new Set();
  function burst(origin, size, done) {
    const canvas = document.createElement('canvas');
    canvas.className = 'r40-burst';
    canvas.setAttribute('aria-hidden', 'true');
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const g = canvas.getContext('2d');
    if (!g) { if (done) done(); return; }
    document.body.append(canvas);
    g.scale(ratio, ratio);
    const sparks = [];
    const count = Math.round(260 * size);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (140 + Math.random() * 900) * (0.5 + size / 2);
      sparks.push({
        x: origin.x, y: origin.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 160 * size,
        life: 0.55 + Math.random() * 0.9, width: 1 + Math.random() * 2.6, color: colors[i % colors.length]
      });
    }
    const duration = 1.5;
    let start = null;
    let last = null;
    let finished = false, effectFrame = 0, effectTimer = 0;
    function finish() {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(effectFrame);
      clearTimeout(effectTimer);
      effects.delete(finish);
      canvas.remove();
      if (done) done();
    }
    effects.add(finish);
    effectTimer = window.setTimeout(finish, (duration + 1) * 1000);          // also where the browser draws no frames at all
    function frame(now) {
      if (finished) return;
      // the age is real time, so the effect ends on time even when frames are slow; the step of the motion is capped
      if (start === null) start = now;
      const dt = last === null ? 0.016 : Math.min((now - last) / 1000, 0.05);
      last = now;
      const age = (now - start) / 1000;
      g.clearRect(0, 0, width, height);
      // flash
      const flash = Math.max(0, 1 - age / 0.35);
      if (flash > 0) {
        const glow = g.createRadialGradient(origin.x, origin.y, 0, origin.x, origin.y, 420 * size);
        glow.addColorStop(0, 'rgba(255,255,255,' + (0.85 * flash) + ')');
        glow.addColorStop(0.35, 'rgba(111,211,255,' + (0.5 * flash) + ')');
        glow.addColorStop(1, 'rgba(111,211,255,0)');
        g.fillStyle = glow;
        g.fillRect(0, 0, width, height);
      }
      // shock waves
      for (let ring = 0; ring < 3; ring++) {
        const t = age - ring * 0.12;
        if (t <= 0 || t > 0.9) continue;
        g.beginPath();
        g.arc(origin.x, origin.y, 30 + 720 * size * t, 0, Math.PI * 2);
        g.strokeStyle = ring === 1 ? '#ffd666' : '#9fe0ff';
        g.globalAlpha = Math.max(0, 1 - t / 0.9) * 0.8;
        g.lineWidth = 7 * (1 - t / 0.9) + 0.5;
        g.stroke();
      }
      // sparks with short trails
      g.lineCap = 'round';
      for (const s of sparks) {
        if (age > s.life) continue;
        const drag = Math.pow(0.12, dt);
        const px = s.x;
        const py = s.y;
        s.vx *= drag;
        s.vy = s.vy * drag + 620 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        g.globalAlpha = Math.max(0, 1 - age / s.life);
        g.strokeStyle = s.color;
        g.lineWidth = s.width;
        g.beginPath();
        g.moveTo(px - s.vx * 0.012, py - s.vy * 0.012);
        g.lineTo(s.x, s.y);
        g.stroke();
      }
      // the number itself
      if (size >= 1 && age < 1.1) {
        const zoom = 1 + 2.2 * Math.min(age / 1.1, 1);
        g.globalAlpha = Math.max(0, 1 - age / 1.1);
        g.fillStyle = '#eaf8ff';
        g.font = '400 ' + Math.round(Math.min(width * 0.16, 150) * zoom * 0.6) + "px 'Russo One', sans-serif";
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(releaseText, width / 2, height / 2);
      }
      g.globalAlpha = 1;
      if (age < duration) effectFrame = window.requestAnimationFrame(frame);
      else finish();
    }
    effectFrame = window.requestAnimationFrame(frame);
  }

  function originOf(element) {
    const box = element.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  }

  function reset(){
    for(const finish of [...effects])finish();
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
    showGlitch();if(!calm.matches)burst(originOf(button),1.25);const began=performance.now();let arrivedAt=0;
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
  window.addEventListener('resize',reset,{passive:true});
  // One small salute when the published release button first enters the viewport.
  if('IntersectionObserver' in window){
    const entrance=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting)||button.hidden)return;
      entrance.disconnect();
      window.setTimeout(()=>{
        const box=button.getBoundingClientRect();
        if(!calm.matches&&!running&&!button.hidden&&!document.hidden&&box.bottom>0&&box.top<innerHeight)burst(originOf(button),0.45);
      },350);
    },{threshold:1});
    entrance.observe(button);
  }
})();
