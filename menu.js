/* Corner menu shared by every page: a small pill that expands into the list of links and folds back.
   On the proposal it also carries the two presenting switches (hide fees, call cut). */
(() => {
  const TGY = 'https://n333k0.github.io/the-good-years/presentacion-de-marca.html';
  // Links that are not ready yet: put the URL here and every "coming soon" slot becomes a live link.
  const SOON = { tgy: TGY }; // The Good Years presentation
  document.querySelectorAll('[data-soon]').forEach(el => {
    const url = SOON[el.dataset.soon]; if (!url) return;
    const a = document.createElement('a'); a.className = el.className.replace('soon', 'link'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'The Good Years presentation ↗'; if (el.getAttribute('style')) a.setAttribute('style', el.getAttribute('style')); el.replaceWith(a);
  });
  const here = location.pathname.split('/').pop() || 'index.html';
  const L = [
    ['Proposal', './', 'index.html'],
    ['Work', 'work.html', 'work.html'],
    ['Monuments', 'work.html#monuments', ''],
    ['The Good Years', TGY, ''],
    ['Portfolio', 'https://drive.google.com/file/d/1T7S46H3NOG4FsBfC_j1ZkXD0xt65TKNo/view', ''],
    ['remoto.xyz', 'https://remoto.xyz', ''],
  ];
  const modes = !!window.RASA; // only the proposal has them
  const nav = document.createElement('nav');
  nav.className = 'cmenu';
  nav.setAttribute('aria-label', 'Site');
  nav.innerHTML = `<button class="cm-btn" aria-expanded="false" aria-controls="cm-list"><span class="cm-dot"></span><span class="cm-t">Menu</span></button>
    <ul id="cm-list">${L.map(([t, href, page]) => { const ext = /^https?:/.test(href); return `<li><a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}${page && page === here ? ' aria-current="page"' : ''}>${t}${ext ? ' ↗' : ''}</a></li>`; }).join('')}${modes ? `
    <li class="sep"><button type="button" data-mode="nofees"><span></span><kbd>F</kbd></button></li>
    <li><button type="button" data-mode="cut"><span></span><kbd>C</kbd></button></li>` : ''}</ul>`;
  document.body.append(nav);
  const btn = nav.querySelector('.cm-btn');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); nav.querySelector('.cm-t').textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!nav.classList.contains('open')); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  if (!modes) return;

  // the switches say what a click will do, and follow the F and C keys
  const label = () => {
    const m = window.RASA.mode || {};
    nav.querySelector('[data-mode="nofees"] span').textContent = m.nofees ? 'Show fees' : 'Hide fees';
    nav.querySelector('[data-mode="cut"] span').textContent = m.cut ? 'Full deck' : 'Call cut';
    nav.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', !!m[b.dataset.mode]));
  };
  nav.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { window.RASA.toggle(b.dataset.mode); set(false); }));
  document.addEventListener('rasa-mode', label);
  label();
})();
