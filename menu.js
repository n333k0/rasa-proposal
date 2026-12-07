/* Corner menu shared by every page: a small pill that expands into the list of links and folds back.
   It carries the same links and the two presenting switches (hide fees, call cut) on every page. */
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
  // the same three links on every page of the microsite
  const L = [
    ['Proposal', './', 'index.html'],
    ['Work', 'work.html', 'work.html'],
    ['Full portfolio', 'https://remoto.xyz', ''],
  ];
  const nav = document.createElement('nav');
  nav.className = 'cmenu';
  nav.setAttribute('aria-label', 'Site');
  nav.innerHTML = `<button class="cm-btn" aria-expanded="false" aria-controls="cm-list"><span class="cm-dot"></span><span class="cm-t">Menu</span></button>
    <ul id="cm-list">${L.map(([t, href, page]) => { const ext = /^https?:/.test(href); return `<li><a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}${page && page === here ? ' aria-current="page"' : ''}>${t}${ext ? ' ↗' : ''}</a></li>`; }).join('')}
    <li class="sep"><button type="button" data-mode="nofees"><span></span><kbd>F</kbd></button></li>
    <li><button type="button" data-mode="cut"><span></span><kbd>C</kbd></button></li></ul>`;
  document.body.append(nav);
  const btn = nav.querySelector('.cm-btn');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); nav.querySelector('.cm-t').textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!nav.classList.contains('open')); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });

  // The two presenting switches, on every page and remembered on this computer (same keys the proposal reads).
  // On the proposal they act at once; on other pages they are saved, and the call cut opens the proposal.
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const local = () => ({ nofees: store.get('rasa-v2-fees') === 'off', cut: store.get('rasa-v2-cut') === 'on' });
  const mode = () => (window.RASA ? window.RASA.mode : local()) || {};
  const label = () => {
    const m = mode();
    nav.querySelector('[data-mode="nofees"] span').textContent = m.nofees ? 'Show fees' : 'Hide fees';
    nav.querySelector('[data-mode="cut"] span').textContent = m.cut ? 'Full deck' : 'Call cut';
    nav.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', !!m[b.dataset.mode]));
  };
  const toggle = k => {
    if (window.RASA) { window.RASA.toggle(k); return; }
    const m = local();
    if (k === 'nofees') store.set('rasa-v2-fees', m.nofees ? 'on' : 'off');
    else { store.set('rasa-v2-cut', m.cut ? 'off' : 'on'); if (!m.cut) { location.href = './'; return; } }
    label();
  };
  nav.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { toggle(b.dataset.mode); set(false); }));
  if (!window.RASA) document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
    const k = e.key.toLowerCase(); if (k === 'f') toggle('nofees'); else if (k === 'c') toggle('cut');
  });
  addEventListener('storage', label);
  document.addEventListener('rasa-mode', label);
  label();
})();
