/* Work page: word rise for headlines and reveals that replay, same motion as the proposal. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static\b/.test(location.search);
  $$('[data-split]').forEach(el => {
    let n = 0; const frag = document.createDocumentFragment();
    el.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.append(' '); return; }
      const w = document.createElement('span'); w.className = 'w';
      const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = part; wi.style.setProperty('--wi', n++);
      w.append(wi); frag.append(w);
    });
    el.setAttribute('aria-label', el.textContent); el.textContent = ''; el.append(frag);
  });
  $$('.w-grid video, .w-sites video').forEach(v => { if (reduce) { v.removeAttribute('autoplay'); v.pause(); } });
  if (reduce) return;
  document.documentElement.classList.add('anim');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && e.intersectionRatio > 0.08) e.target.classList.add('in');
    else if (!e.isIntersecting) e.target.classList.remove('in');
  }), { threshold: [0, 0.08, 0.3] });
  $$('.rv').forEach(el => io.observe(el));
  // videos play only while on screen
  const vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }));
  $$('video').forEach(v => vo.observe(v));
})();
