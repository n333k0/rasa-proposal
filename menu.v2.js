/* Corner menu for version 2: the links, plus the two presenting switches (hide fees, call cut). */
(() => {
  const here = location.pathname.split('/').pop() || 'index.html';
  const L = [
    ['Proposal, version 2', 'v2.html', false],
    ['First version', 'index.html', false],
    ['Work', 'work.html', false],
    ['Monuments', 'work.html#monuments', false],
    ['Portfolio', 'https://drive.google.com/file/d/1T7S46H3NOG4FsBfC_j1ZkXD0xt65TKNo/view', true],
    ['remoto.xyz', 'https://remoto.xyz', true],
  ];
  const nav = document.createElement('nav');
  nav.className = 'cmenu';
  nav.setAttribute('aria-label', 'Site');
  nav.innerHTML = `<button class="cm-btn" aria-expanded="false" aria-controls="cm-list"><span class="cm-dot"></span><span class="cm-t">Menu</span></button>
    <ul id="cm-list">${L.map(([t, href, ext]) => `<li><a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}${href === here ? ' aria-current="page"' : ''}>${t}${ext ? ' ↗' : ''}</a></li>`).join('')}
    <li class="sep"><button type="button" data-mode="nofees"><span></span><kbd>F</kbd></button></li>
    <li><button type="button" data-mode="cut"><span></span><kbd>C</kbd></button></li></ul>`;
  document.body.append(nav);
  const btn = nav.querySelector('.cm-btn');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); nav.querySelector('.cm-t').textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!nav.classList.contains('open')); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });

  // the switches say what a click will do, and follow the F and C keys
  const label = () => {
    const m = (window.RASA && window.RASA.mode) || {};
    nav.querySelector('[data-mode="nofees"] span').textContent = m.nofees ? 'Show fees' : 'Hide fees';
    nav.querySelector('[data-mode="cut"] span').textContent = m.cut ? 'Full deck' : 'Call cut';
    nav.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', !!m[b.dataset.mode]));
  };
  nav.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { if (window.RASA) window.RASA.toggle(b.dataset.mode); set(false); }));
  document.addEventListener('rasa-mode', label);
  label();
})();
