/* Drifting slider shared by every page.
   Markup: <div class="sl" data-slider data-speed="30"><div class="sl-track"> items </div></div>
   The track drifts left at data-speed px/s, pauses on hover, focus or when off screen, and two small
   arrows step it one item at a time. Under prefers-reduced-motion it does not drift: arrows only. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static\b/.test(location.search);
  // no autoplaying video under reduced motion, on any page
  if (reduce) document.querySelectorAll('video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  const ease = t => 1 - Math.pow(1 - t, 3);
  document.querySelectorAll('[data-slider]').forEach(sl => {
    const track = sl.querySelector('.sl-track'); if (!track) return;
    const items = [...track.children];
    // a second copy makes the loop seamless; it is hidden from assistive tech
    items.forEach(it => { const c = it.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a,button,video').forEach(n => { n.tabIndex = -1; }); track.append(c); });
    const nav = document.createElement('div'); nav.className = 'sl-nav';
    nav.innerHTML = '<button class="sl-btn" data-d="-1" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></button><button class="sl-btn" data-d="1" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg></button>';
    sl.append(nav);
    const speed = +(sl.dataset.speed || 28);
    let x = 0, half = 0, hover = false, onScreen = false, tween = null, last = performance.now();
    const measure = () => { half = track.scrollWidth / 2; };
    const wrap = () => { if (half) { while (x <= -half) x += half; while (x > 0) x -= half; } };
    const paint = () => { track.style.transform = `translate3d(${x}px,0,0)`; };
    // the item nearest the left edge, then step to its neighbour
    const step = d => {
      measure(); if (tween) { x = tween.to; tween = null; } wrap();
      if (d < 0 && -x < 8) x -= half;
      const lefts = [...track.children].map(c => c.offsetLeft);
      const cur = -x; let i = lefts.findIndex(l => l > cur + 2); if (i < 0) i = lefts.length - 1;
      const back = lefts.filter(l => l < cur - 2); const target = d > 0 ? lefts[i] : (back.length ? back[back.length - 1] : 0);
      const from = x, to = -target, t0 = performance.now(), dur = 520;
      tween = { from, to, t0, dur };
    };
    nav.addEventListener('click', e => { const b = e.target.closest('.sl-btn'); if (b) step(+b.dataset.d); });
    sl.addEventListener('mouseenter', () => { hover = true; });
    sl.addEventListener('mouseleave', () => { hover = false; });
    sl.addEventListener('focusin', () => { hover = true; });
    sl.addEventListener('focusout', () => { hover = false; });
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) { track.querySelectorAll('img[loading="lazy"]').forEach(im => { im.loading = 'eager'; }); measure(); last = performance.now(); } }, { rootMargin: '60% 0px' }).observe(sl);
    addEventListener('resize', measure);
    track.querySelectorAll('img').forEach(im => im.addEventListener('load', measure, { once: true }));
    const frame = now => {
      const dt = Math.min(64, now - last); last = now;
      if (onScreen) {
        if (tween) {
          const p = Math.min(1, (now - tween.t0) / tween.dur); x = tween.from + (tween.to - tween.from) * ease(p);
          if (p >= 1) tween = null;
        } else if (!reduce && !hover) x -= speed * dt / 1000;
        if (!tween) wrap(); paint();
      }
      requestAnimationFrame(frame);
    };
    measure(); requestAnimationFrame(frame);
    sl.classList.add('sl-ready');
  });
  /* Crossfading frames: <figure data-fade data-offset="ms"> with img or .fr children, one shown at a time.
     Each frame waits until its next picture has loaded, pauses off screen, and stays on the first under reduced motion. */
  if (reduce) document.querySelectorAll('.mq-track').forEach(t => { t.style.animation = 'none'; });
  document.querySelectorAll('[data-fade]').forEach(f => {
    const kids = [...f.children].filter(c => c.tagName !== 'FIGCAPTION'); if (kids.length < 2) return;
    let k = 0, onScreen = false, timer = 0;
    const imgsOf = c => c.tagName === 'IMG' ? [c] : [...c.querySelectorAll('img')];
    const ready = c => imgsOf(c).every(i => i.complete && i.naturalWidth);
    const warm = c => imgsOf(c).forEach(i => { i.loading = 'eager'; });
    kids[0].classList.add('on'); f.classList.add('fade-ready');
    const every = +(f.dataset.every || 3400);
    const tick = () => {
      timer = 0; if (!onScreen || reduce) return;
      const n = (k + 1) % kids.length; warm(kids[(n + 1) % kids.length]);
      if (ready(kids[n])) { kids[k].classList.remove('on'); kids[n].classList.add('on'); k = n; }
      else warm(kids[n]);
      timer = setTimeout(tick, every);
    };
    new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) { warm(kids[0]); warm(kids[1]); if (!timer) timer = setTimeout(tick, every + +(f.dataset.offset || 0)); }
      else if (timer) { clearTimeout(timer); timer = 0; }
    }, { rootMargin: '30% 0px' }).observe(f);
  });
})();
