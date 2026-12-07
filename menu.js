/* Corner menu shared by every page: a small pill that expands into the list of links and folds back. */
(() => {
  // Links that are not ready yet: put the URL here and every "coming soon" slot becomes a live link.
  const SOON = { tgy: 'https://n333k0.github.io/the-good-years/presentacion-de-marca.html' }; // The Good Years presentation
  document.querySelectorAll('[data-soon]').forEach(el => {
    const url = SOON[el.dataset.soon]; if (!url) return;
    const a = document.createElement('a'); a.className = el.className.replace('soon', 'link'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'The Good Years presentation ↗'; if (el.getAttribute('style')) a.setAttribute('style', el.getAttribute('style')); el.replaceWith(a);
  });
  const here = location.pathname.split('/').pop() || 'index.html';
  const L = [
    ['Proposal', 'index.html', false],
    ['Work', 'work.html', false],
    ['Monuments', 'work.html#monuments', false],
    ['Full deck in Figma', 'https://www.figma.com/design/ObSgTAWhxpP9v27JkMReKr', true],
    ['PDF, full deck', 'files/rasa-remoto-proposal.pdf', true],
    ['PDF, short', 'files/rasa-remoto-proposal-short.pdf', true],
    ['Portfolio', 'https://drive.google.com/file/d/1T7S46H3NOG4FsBfC_j1ZkXD0xt65TKNo/view', true],
    ['remoto.xyz', 'https://remoto.xyz', true],
  ];
  const nav = document.createElement('nav');
  nav.className = 'cmenu';
  nav.setAttribute('aria-label', 'Site');
  nav.innerHTML = `<button class="cm-btn" aria-expanded="false" aria-controls="cm-list"><span class="cm-dot"></span><span class="cm-t">Menu</span></button>
    <ul id="cm-list">${L.map(([t, href, ext]) => `<li><a href="${href}"${ext ? ' target="_blank" rel="noopener"' : ''}${href === here ? ' aria-current="page"' : ''}>${t}${ext ? ' ↗' : ''}</a></li>`).join('')}</ul>`;
  document.body.append(nav);
  const btn = nav.querySelector('.cm-btn');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); nav.querySelector('.cm-t').textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!nav.classList.contains('open')); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();
