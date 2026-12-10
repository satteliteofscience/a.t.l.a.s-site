/* AI-assisted. Release 4.0 on the home page: the launch button and its burst. The button is shown by app.js once the catalogue holds a
   4.0 file; the effect is decoration only and is skipped for people who ask for reduced motion. */
(() => {
  'use strict';
  const button = document.getElementById('r40Boom');
  if (!button) return;
  const section = button.closest('.r40');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const colors = ['#ffffff', '#9fe0ff', '#6fd3ff', '#ffd666', '#ffb02e', '#b9f5c8'];
  let running = false;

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
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      canvas.remove();
      if (done) done();
    }
    window.setTimeout(finish, (duration + 1) * 1000);          // also where the browser draws no frames at all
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
        g.fillText('4.0', width / 2, height / 2);
      }
      g.globalAlpha = 1;
      if (age < duration) window.requestAnimationFrame(frame);
      else finish();
    }
    window.requestAnimationFrame(frame);
  }

  function originOf(element) {
    const box = element.getBoundingClientRect();
    return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
  }

  function toDownloads() {
    window.location.assign(new URL('configurator.html#firmware', document.baseURI).href);
  }

  button.addEventListener('click', event => {
    event.preventDefault();
    if (calm.matches) { toDownloads(); return; }
    if (running) return;
    running = true;
    section?.classList.add('is-boom');
    burst(originOf(button), 1.25, () => { running = false; section?.classList.remove('is-boom'); });
    document.body.classList.add('r40-depart');
    window.setTimeout(toDownloads, 420);
  });

  window.addEventListener("pageshow", () => { document.body.classList.remove("r40-depart"); running = false; section?.classList.remove("is-boom"); });
  // one small salute when the button is first seen
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      seen.disconnect();
      window.setTimeout(() => {
        if (!calm.matches && !running && !button.hidden && !document.hidden) burst(originOf(button), 0.45);
      }, 350);
    }, { threshold: 1 });
    seen.observe(button);
  }
})();
