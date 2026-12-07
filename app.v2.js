/* RASA × REMOTO proposal, version 2. Builds the data plates, then adds motion on top of a static page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]static\b/.test(location.search);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const CHECK = '<span class="check"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg></span>';
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  /* ---------- data, from the Figma short version ---------- */
  // P05: lit months of 2026 per world (0 = Jan)
  const WORLDS = [['PP',[4,8,9]],['TC',[]],['MO',[3,10]],['PV',[]],['NW',[11]],['GY',[]]];
  // P06: audience, area in proportion
  const AUD = [[130000,'130K','Tabulah community'],[32600,'32.6K','Instagram @rasa.us'],[24000,'24K','Instagram @pierplay.festival'],[14800,'14.8K','TikTok @rasa.world'],[5300,'5.3K','Instagram @thrillcityfestival'],[1900,'1.9K','LinkedIn'],[299,'299','YouTube']];
  // P08: n = a RASA night, c = a campaign or drop, b = something we build
  const CAL = [
    ['Jan 2027',[['b','Audit of every brand, channel and funnel'],['b','A waitlist page for every world'],['c','Quick fixes shipped in two weeks'],['b','Brand architecture begins']]],
    ['Feb 2027',[['b','Pier Play launch kit'],['b','Interactive pier map, first version'],['c','A creator crew signed in each city'],['b','Sponsor kit, version one']]],
    ['Mar 2027',[['b','Pier Play promo site with a countdown'],['c','Lineup reveal reel'],['c','Presale to the 130K list'],['b','Recap tool for sponsors']]],
    ['Apr 2027',[['n','Monuments night'],['c','Landmark film and a numbered print'],['c','Pier Play ticket drop'],['b','The RASA Report, first issue']]],
    ['May 2027',[['n','Pier Play'],['b','Live map with set times and bars'],['c','Recap film inside 48 hours'],['c','Bring-your-four referral codes']]],
    ['Jun 2027',[['c','Thrill City park pitch'],['c','Summer content series'],['b','Member survey and segments'],['c','Mid-year sponsor report']]],
    ['Jul 2027',[['b','Thrill City waitlist site'],['c','Ride-cam teaser'],['b','RASA Pass, beta'],['b','Atelier case studies']]],
    ['Aug 2027',[['c','Fall lineup reveal'],['b','Generative poster system'],['c','City takeover for Pier Play'],['c','Creator campaign']]],
    ['Sep 2027',[['n','Pier Play'],['c','Recap film'],['c','Next date sent to the list first']]],
    ['Oct 2027',[['n','Pier Play'],['b','Nights of Wonder site and gift guide'],['c','Nights of Wonder announcement film']]],
    ['Nov 2027',[['n','Monuments night'],['b','Holiday market interactive map'],['c','Twelve stamps passport'],['c','Nights of Wonder on sale']]],
    ['Dec 2027',[['n','Nights of Wonder'],['c','Your year with RASA, sent to every guest'],['b','Year-end report and the 2028 plan']]],
  ];
  // P09
  const TEN = [
    ['Promo site with a countdown','A page per world that opens the waitlist weeks before tickets.','Presale sign-ups'],
    ['Interactive venue map','Stages, bars, sponsor points and set times on one map.','Spend per guest'],
    ['Set-time builder','Guests plan their night and save it to their phone.','Return visits'],
    ['Motion identity kit','One moving system per world. Every post starts from a template.','Posts per week'],
    ['Lineup reveal reels','Short loops made for drop day.','Shares on reveal day'],
    ['Recap film in 48 hours','Shot on the night and out before the buzz fades.','Next-date sign-ups'],
    ['AR on the livestream','A creature over the pier, live on the stream.','Reach beyond the venue'],
    ['Membership pass','Early access, a lane at the door, a lounge.','Repeat purchase'],
    ['Screen takeover','LA’s digital screens, one night, made by motion artists.','Earned press'],
    ['Posters as a series','One poster system per world, a new colour for every night.','Shares on announce day'],
  ];
  // P11
  const M90 = [
    ['Month 1','Foundation',['Chemistry session','Full audit of brands, channels and funnels','Baseline scorecard from your real numbers','One request queue live for the whole team','Quick wins shipped','Tissue session']],
    ['Month 2','System',['Brand architecture, approved','IP launch kit, version one','On-sale playbook','Content templates for each world','Flyer builder for the first IP','Proof session, roadmap signed']],
    ['Month 3','First full cycle',['One event run start to finish on the new system','First monthly growth report','Atelier deck and two case studies','Sponsor kit, version one','90-day review against the scorecard']],
  ];
  // P15: REMOTO's own job-by-job estimates
  const SIX = [
    ['Month 1 · January','Foundation',[['Audit of every brand, channel and funnel',4000],['Baseline scorecard and tracking',1500],['A waitlist page for every world',4000],['Quick fixes shipped in two weeks',2000],['Brand architecture begins',3000]],'Checkpoint · Day 30','Baseline scorecard signed. These are the numbers we are measured on.'],
    ['Month 2 · February','System',[['Brand architecture, approved',4000],['Pier Play launch kit',4000],['Interactive pier map, first version',4000],['On-sale playbook and presale to the 130K list',2500],['Content templates for each world',3000],['Sponsor kit, version one',2500]],'Checkpoint · Day 60','Roadmap signed in the proof session.'],
    ['Month 3 · March','First full cycle',[['Pier Play promo site with a countdown',6000],['Line-up reveal reel',3000],['Flyer builder for Pier Play',5000],['Recap tool for sponsors',2500],['Atelier deck and two case studies',3000],['First monthly growth report',1000]],'Checkpoint · Day 90','Review against the scorecard. If we have not delivered, this is your exit.'],
    ['Month 4 · April','On sale',[['Event site template for every world',8000],['Pier Play ticket drop campaign',3000],['Monuments night film, edit and direction',3000],['The RASA Report, first issue',2500],['Referral codes and CRM flows',2000]],'Checkpoint · Pier Play on sale','Presale against the baseline, on the monthly report.'],
    ['Month 5 · May','Show month',[['Live map with set times and bars',4000],['Recap film inside 48 hours',3000],['Bring-your-four referral push',2500],['Always-on content calendar',2500],['Sponsor recap report',1500]],'Checkpoint · Pier Play night','Tickets, list growth and sponsor value on one page.'],
    ['Month 6 · June','Next world',[['Thrill City park pitch',3000],['Summer content series',4000],['Member survey and segments',2000],['Mid-year sponsor report',1500],['The next six months, planned',1500]],'Checkpoint · Half-year review','We set the next six months together.'],
  ];
  const usd = n => '$' + n.toLocaleString('en-US');
  // Single-job prices, halved on 2026-12-07 to sit in line with what single jobs have cost RASA so far.
  // false hides every price and the fee comparison plate.
  const SHOW_PRICES = true;
  const pad = n => String(n).padStart(2, '0');

  /* ---------- build ---------- */
  // P01 month rings
  const mw = $('[data-months]');
  MONTHS.forEach((m, i) => { const c = h('div', 'm pop' + (i === 0 ? ' on' : ''), `<i></i><b></b><span>${m.toUpperCase()}</span>`); c.style.setProperty('--i', i); mw.append(c); });

  // P05 year grid
  const yg = $('[data-ygrid]'); let li = 0;
  WORLDS.forEach(([code, lit], r) => {
    const row = h('div', 'c row pop', `<i></i><b></b><span>${code}</span>`); row.style.setProperty('--i', r * 13); yg.append(row);
    MONTHS.forEach((m, k) => {
      const on = lit.includes(k);
      const c = h('div', 'c pop' + (on ? ' lit' : ''), `<i></i><b></b>${on ? `<span>${m.toUpperCase()}</span>` : ''}`);
      c.style.setProperty('--i', r * 13 + k + 1);
      if (on) c.style.setProperty('--li', li++);
      yg.append(c);
    });
  });

  // P06 audience discs
  const aw = $('[data-aud]');
  AUD.forEach(([v, lab, name], i) => {
    const d = Math.max(14, 340 * Math.sqrt(v / 130000));
    const a = h('div', 'a');
    const shape = h('div', 'shape');
    if (i === 0) shape.innerHTML = `<div class="big"><span class="ringo"></span><span class="fill">${lab}</span></div>`;
    else { const disc = h('span', 'disc pop'); disc.style.setProperty('--dia', `calc(${d.toFixed(1)} * var(--u))`); disc.style.setProperty('--i', i + 4); disc.style.transitionDelay = `calc(.3s + ${i * 90}ms)`; shape.append(disc); }
    a.append(shape, h('div', 'up', `<p class="num">${lab}</p><p class="small">${name}</p>`));
    a.lastChild.style.setProperty('--i', i);
    aw.append(a);
  });

  // P08 calendar
  const cw = $('[data-cal]');
  CAL.forEach(([mon, items], i) => {
    const col = h('div', 'mo up', `<h4>${mon}</h4><ul>${items.map(([t, s]) => `<li class="${t}"><i class="mk ${t}"></i><span>${s}</span></li>`).join('')}</ul>`);
    col.style.setProperty('--i', i);
    cw.append(col);
  });

  // P09 ten things
  const tw = $('[data-ten]');
  TEN.forEach(([t, d, mv], i) => {
    const c = h('div', 'up', `<span class="fnum">${pad(i + 1)}</span><h4>${t}</h4><p class="small">${d}</p><p class="label mv">Moves · ${mv}</p>`);
    c.style.setProperty('--i', i);
    tw.append(c);
  });

  // P11 90 days
  const nw = $('[data-m90]');
  M90.forEach(([m, t, items], i) => {
    const c = h('div', 'mcol up', `<p class="label mute">${m}</p><h3>${t}</h3><ul>${items.map(s => `<li>${CHECK}<span>${s}</span></li>`).join('')}</ul>`);
    c.style.setProperty('--i', i * 2);
    nw.append(c);
  });


  // Launch agenda (long deck plate 33): S ships that week, R running, o idle. Weeks count down to the night, then up.
  const AG = [
    ['Brand and kit', 'SSRRRRRRSoooo', 'Alexis'],
    ['Content', 'oSSRSSSSSSSRR', 'Second designer'],
    ['Owned channels', 'SRSSRSSSSSSRS', 'Your team, templates from REMOTO'],
    ['Paid', 'oooSRRSSooooo', 'Paid specialist'],
    ['Creators and press', 'oSRSRSRSSSooo', 'RASA, kit from REMOTO'],
    ['Site and tracking', 'SSRRRRRRRSRRR', 'Nicolas'],
    ['Sponsors', 'SSRRRRRSSSSoo', 'RASA sales, kit from REMOTO'],
    ['On site', 'oooooRSSSoooo', 'RASA production'],
  ];
  const WK = ['8', '7', '6', '5', '4', '3', '2', '1', 'N', '+1', '+2', '+3', '+4'];
  const ag = $('[data-agenda]');
  if (ag) {
    let g = '<span class="gh" style="grid-column:2 / span 4">Pre-launch · Tease the world</span><span class="gh" style="grid-column:6 / span 4">Launch · Sell the night</span><span class="gh" style="grid-column:10 / span 1">Night</span><span class="gh" style="grid-column:11 / span 4">After · Keep the guest</span><span class="gh ow" style="grid-column:15">Owner</span>';
    g += '<span></span>' + WK.map(w => `<span class="wk">${w}</span>`).join('') + '<span class="own-sp"></span>';
    AG.forEach(([lane, st, owner], r) => {
      g += `<span class="lane">${lane}</span>` + [...st].map((c, k) => `<i class="cell ${c === 'S' ? 's' : c === 'R' ? 'r' : 'o'}${k === 8 ? ' nt' : ''}" style="--c:${k};--r:${r}"></i>`).join('') + `<span class="own small">${owner}</span>`;
    });
    ag.innerHTML = g + '<i class="now" aria-hidden="true"></i>';
    ag.setAttribute('role', 'img');
    ag.setAttribute('aria-label', 'Launch agenda: eight lanes over thirteen weeks, from eight weeks before the night to four weeks after, with an owner per lane.');
  }


  // Flyer builder plate: two rows of flyers made in the builder, with its background loops, drifting in opposite directions.
  const fly = $('[data-flyers]');
  if (fly) {
    const F = n => `<img src="assets/flyers/f${String(n).padStart(2, '0')}.jpg" alt="" loading="lazy">`;
    const V = n => `<video src="assets/flyers/${n}.mp4" muted loop playsinline ${reduce ? '' : 'autoplay'} preload="metadata"></video>`;
    const rowA = [F(0), F(1), V('bg02-rainbow'), F(2), F(3), F(4), V('bg11-holo-film'), F(5), F(6)];
    const rowB = [F(7), F(8), V('bg07-chrome-bubbles'), F(9), F(10), F(11), F(12), F(13), F(14)];
    const row = (items, cls) => `<div class="frow ${cls}"><div class="ftrack">${items.join('')}${items.join('')}</div></div>`;
    fly.innerHTML = row(rowA, 'a') + row(rowB, 'b');
  }

  // P15 six months
  const sw = $('[data-six]');
  SIX.forEach(([m, t, items, cpl, cpt], i) => {
    const total = items.reduce((s, [, p]) => s + p, 0);
    const c = h('div', 'mon up', `<p class="label mute">${m}</p><h3>${t}</h3><ul>${items.map(([s, p]) => `<li><span>${s}</span>${SHOW_PRICES ? `<b data-money>${usd(p)}</b>` : ''}</li>`).join('')}</ul><div class="cp"><p class="label">${cpl}</p><p>${cpt}</p></div>${SHOW_PRICES ? `<div class="tot" data-money><p class="label mute">Job by job</p><p class="num" data-count="${total}" data-prefix="$">${usd(total)}</p></div>` : ''}`);
    c.style.setProperty('--i', i);
    sw.append(c);
  });

  if (SHOW_PRICES) {
    const tots = SIX.map(([, , items]) => items.reduce((t, [, p]) => t + p, 0));
    const avg = Math.round(tots.reduce((a, b) => a + b, 0) / tots.length / 500) * 500;
    const av = $('[data-avg]');
    if (av) av.setAttribute('data-money', ''); if (av) av.innerHTML = `<p class="label mute">Bought one job at a time, on average</p><p class="num" data-count="${avg}">≈ ${usd(avg)}</p><p class="label mute">a month, against $10,000 at Partner</p>`;
  }
  // P16 tally discs (a fraction ends in a half disc)
  $$('[data-tally]').forEach(t => { const n = +t.dataset.tally; for (let i = 0; i < Math.ceil(n); i++) { const d = h('i', 'pop' + (i + 1 > n ? ' half' : '')); d.style.setProperty('--i', i); t.append(d); } });

  // phones show the section label above the headline (the side column moves below)
  $$('.split').forEach(sp => {
    const side = $(':scope > .side', sp), main = $(':scope > .col-main', sp), lab = side && $(':scope > .label:first-child', side);
    if (!lab || !main) return;
    main.dataset.sec = lab.textContent; sp.classList.add('has-sec');
    if (![...side.children].some(c => c !== lab && !c.classList.contains('spacer'))) side.classList.add('empty');
  });

  // plates shown: all of them, minus the money plates when fees are hidden, or only the call cut
  if (!SHOW_PRICES) $$('[data-prices]').forEach(p => p.remove());
  const allPlates = $$('.plate');
  let plates = allPlates;
  const idx = $('.index');
  const root = document.documentElement;
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const qs = new URLSearchParams(location.search);
  const mode = {
    nofees: qs.has('fees') ? qs.get('fees') === 'off' : store.get('rasa-v2-fees') === 'off',
    cut: qs.has('cut') ? qs.get('cut') !== 'off' : store.get('rasa-v2-cut') === 'on',
  };
  const layout = () => {
    root.classList.toggle('nofees', mode.nofees); root.classList.toggle('cut', mode.cut);
    allPlates.forEach(p => { p.hidden = (mode.nofees && p.hasAttribute('data-money')) || (mode.cut && !p.hasAttribute('data-cut')); });
    plates = allPlates.filter(p => !p.hidden);
    // plate numbers in the footers and the index follow the plates actually shown
    plates.forEach((p, i) => { const c = $('.coord', p); if (c) c.textContent = c.textContent.replace(/plate \d+ of \d+/, `plate ${i + 1} of ${plates.length}`); });
    $$('a', idx).forEach(a => a.remove());
    plates.forEach((p, i) => { const a = h('a', null, `<span>${pad(i + 1)}</span>${p.dataset.title}`); a.href = '#' + p.id; idx.append(a); });
  };
  layout();

  /* ---------- word split for headlines ---------- */
  $$('[data-split]').forEach(el => {
    let n = 0;
    const walk = node => {
      [...node.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(' '); return; }
            const w = h('span', 'w'); const wi = h('span', 'wi'); wi.textContent = part; wi.style.setProperty('--wi', n++); w.append(wi); frag.append(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1) walk(ch);
      });
    };
    el.setAttribute('aria-label', el.textContent.trim());
    walk(el);
    $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
  });

  /* ---------- one-line statements: sized by their own words so the line fills the width ---------- */
  const fitMega = () => $$('.mega.fit').forEach(el => {
    el.style.fontSize = '';
    if (innerWidth <= 860) return;
    const box = el.parentElement.clientWidth, w = el.offsetWidth; if (!w) return;
    const fs = parseFloat(getComputedStyle(el).fontSize), u = Math.min(innerWidth / 1920, innerHeight / 1080);
    // tight tracking is also cut after the last letter, so the ink runs about .04em past the box: leave that room
    el.style.fontSize = Math.min(fs * box / (w + fs * 0.04), 250 * u) + 'px';
  });
  fitMega(); addEventListener('resize', fitMega); if (document.fonts) document.fonts.ready.then(fitMega);

  /* ---------- digit roll (after the split-flap and pricing previews on annnimate) ----------
     Each digit is a strip 0-9 0-9; it spins once and lands on its own beat. The final text is the static default. */
  $$('[data-count]').forEach(el => {
    const txt = el.textContent; let k = 0;
    el.setAttribute('aria-label', txt);
    el.innerHTML = [...txt].map(ch => {
      if (!/\d/.test(ch)) return `<span class="nd" aria-hidden="true">${ch === " " ? "&nbsp;" : ch}</span>`;
      const strip = Array.from({ length: 20 }, (_, i) => `<span>${i % 10}</span>`).join('');
      return `<span class="dg" aria-hidden="true"><span class="strip" style="--to:${10 + +ch};--k:${k++}">${strip}</span></span>`;
    }).join('');
    el.classList.add('roll');
  });

  /* ---------- label scramble (after "Dual Scramble"): small labels run through violet glyphs, then settle ---------- */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  $$('.label.sec, .split > .side > .label:first-child, .cp .label, #p1 .top .label, .say-top .label').forEach(el => { el.dataset.scramble = el.textContent; });
  // always lands on the real words: on its last tick, on a timeout, and whenever the tab comes back
  const settle = el => { clearInterval(el._sc); clearTimeout(el._st); el.textContent = el.dataset.scramble; };
  addEventListener('visibilitychange', () => $$('[data-scramble]').forEach(settle));
  const scramble = el => {
    const final = el.dataset.scramble; const t0 = performance.now(); const dur = 650 + final.length * 12;
    clearInterval(el._sc); clearTimeout(el._st); el._st = setTimeout(() => settle(el), dur + 120);
    el._sc = setInterval(() => {
      const p = Math.min(1, (performance.now() - t0) / dur); const fixed = Math.floor(p * final.length);
      if (p >= 1) { settle(el); return; }
      el.innerHTML = final.slice(0, fixed) + '<span class="sc">' + [...final.slice(fixed)].map(c => c === ' ' ? ' ' : GLYPHS[Math.random() * GLYPHS.length | 0]).join('') + '</span>';
    }, 45);
  };

  /* ---------- process rail (after "Process Rail"): nodes match the columns below ---------- */
  $$('[data-rail]').forEach(r => {
    const n = +r.dataset.rail; r.style.setProperty('--n', n);
    r.innerHTML = '<i class="track"></i><i class="bead"></i>' + Array.from({ length: n }, (_, i) => `<span class="node" style="--j:${i}"></span>`).join('');
  });

  /* ---------- reveal ---------- */
  let revealOn = false;
  const reveal = el => {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    $$('[data-scramble]', el).forEach((s, i) => setTimeout(() => scramble(s), 120 + i * 90));
  };
  const startReveal = () => {
    if (reduce) return;
    revealOn = true;
    // any part on screen starts the reveal; leaving the screen resets it so it plays again
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) reveal(e.target); else e.target.classList.toggle('in', false);
    }), { threshold: [0, 0.01], rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(el => io.observe(el));
    setTimeout(() => dispatchEvent(new Event('scroll')), 0);
  };

  /* ---------- preloader (after "Gooey Preloader"): discs melt into one, count to 100 in four beats,
     then the disc grows into the black cover. First visit per session only. ---------- */
  const pre = $('.pre');
  let seen = false; try { seen = sessionStorage.getItem('rasa-pre') === '1'; } catch (e) {}
  if (reduce || seen || !pre) { pre && pre.remove(); if (!reduce) document.documentElement.classList.add('anim'); startReveal(); }
  else {
    document.documentElement.classList.add('anim', 'preloading');
    const num = $('.pre .n'); const beats = [0, 27, 64, 88, 100]; let b = 0;
    const done = () => {
      if (!pre.isConnected) return;
      try { sessionStorage.setItem('rasa-pre', '1'); } catch (e) {}
      pre.classList.add('open');
      setTimeout(() => { document.documentElement.classList.remove('preloading'); startReveal(); }, 450);
      setTimeout(() => pre.remove(), 1100);
    };
    const beat = setInterval(() => { b++; num.textContent = String(beats[b]).padStart(3, '0'); if (b >= beats.length - 1) { clearInterval(beat); setTimeout(done, 380); } }, 330);
    pre.addEventListener('click', () => { clearInterval(beat); done(); });
  }

  /* ---------- loops (cover months), only while the cover is on screen ---------- */
  let coverOn = false;
  if (!reduce) {
    const ms = $$('#p1 .m'); let k = 0;
    new IntersectionObserver(([e]) => { coverOn = e.isIntersecting; }, { threshold: 0.4 }).observe($('#p1'));
    setInterval(() => {
      if (!coverOn) return;
      k = (k + 1) % ms.length;
      ms.forEach((m, i) => m.classList.toggle('on', i === 0 || i === k));
    }, 900);
  }

  /* ---------- live site in the devices ---------- */
  const devices = $('.devices');
  const fit = () => $$('.screen iframe').forEach(f => { const w = f.parentElement.clientWidth; f.style.transform = `scale(${w / parseFloat(getComputedStyle(f).width)})`; });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) $$('iframe[data-src]', devices).forEach(f => { f.addEventListener('load', () => setTimeout(() => f.classList.add('ready'), 1800), { once: true }); f.src = f.dataset.src; f.removeAttribute('data-src'); });
  }, { rootMargin: '100% 0px' }).observe(devices);
  addEventListener('resize', fit); fit();
  const liveBtn = $('[data-live]');
  liveBtn.addEventListener('click', () => {
    const on = devices.classList.toggle('live');
    liveBtn.textContent = on ? 'Back to the deck' : 'Browse it live here';
    $$('iframe', devices).forEach(f => f.tabIndex = on ? 0 : -1);
  });

  /* ---------- navigation ---------- */
  const cur = $('.hud .cur'); const prog = $('.progress');
  let current = 0;
  const update = () => {
    const y = innerHeight * 0.45; let c = 0;
    plates.forEach((p, i) => { if (p.getBoundingClientRect().top <= y) c = i; });
    if (c !== current || !cur.dataset.ok) {
      current = c; cur.dataset.ok = 1;
      cur.textContent = `${pad(c + 1)} / ${pad(plates.length)}`;
      $$('a', idx).forEach((a, i) => a.toggleAttribute('aria-current', i === c));
    }
    prog.style.setProperty('--p', (c + 1) / plates.length);
    // second trigger, independent of the observer: the plate under the reading line is always revealed
    if (revealOn) $$('.rv', plates[c]).forEach(reveal);
    // the HUD takes the colour of the plate right under it, with no delay
    let under = plates[0]; for (const p of plates) { if (p.getBoundingClientRect().top <= 24) under = p; else break; }
    document.body.classList.toggle('hud-dark', under.classList.contains('dark'));
  };
  addEventListener('scroll', update, { passive: true });
  update();
  // own scroll tween: native smooth scroll fights scroll-snap in some browsers
  let tween = 0, target = 0, moving = false;
  const at = () => moving ? target : current;
  const go = i => {
    i = Math.max(0, Math.min(plates.length - 1, i));
    target = i;
    const to = plates[i].offsetTop, from = scrollY, html = document.documentElement;
    if (reduce || Math.abs(to - from) < 2) { scrollTo(0, to); return; }
    const id = ++tween, t0 = performance.now(), dur = 900;
    html.style.scrollSnapType = 'none'; moving = true;
    const step = now => {
      if (id !== tween) return;
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      scrollTo(0, from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step); else { html.style.scrollSnapType = ''; moving = false; update(); }
    };
    requestAnimationFrame(step);
    // safety net when frames are paused (background tab): land on the plate anyway
    setTimeout(() => { if (id === tween && moving) { tween++; scrollTo(0, to); html.style.scrollSnapType = ''; moving = false; update(); } }, dur + 150);
  };
  $('.pager .next').addEventListener('click', () => go(at() + 1));
  $('.pager .prev').addEventListener('click', () => go(at() - 1));
  const openIdx = o => idx.classList.toggle('open', o);
  $('.hud .count').addEventListener('click', () => openIdx(!idx.classList.contains('open')));
  $('.index .close').addEventListener('click', () => openIdx(false));
  idx.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); openIdx(false); go($$('a', idx).indexOf(a)); } });
  addEventListener('keydown', e => {
    if (e.target.closest?.('input,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (k === 'Escape') return openIdx(false);
    if (idx.classList.contains('open')) return;
    if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(at() + 1); }
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(k)) { e.preventDefault(); go(at() - 1); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(plates.length - 1); }
    else if (k.toLowerCase() === 'i') openIdx(true);
    else if (k.toLowerCase() === 'f') setMode('nofees', !mode.nofees);
    else if (k.toLowerCase() === 'c') setMode('cut', !mode.cut);
  });

  /* ---------- presenting modes: F hides every fee and the money plates, C switches to the call cut ---------- */
  const toast = h('div', 'toast'); toast.setAttribute('role', 'status'); document.body.append(toast); let tt = 0;
  const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2000); };
  function setMode(k, v) {
    const keep = plates[current];
    mode[k] = v;
    if (k === 'nofees') store.set('rasa-v2-fees', v ? 'off' : 'on'); else store.set('rasa-v2-cut', v ? 'on' : 'off');
    layout();
    // stay on the same plate, or on the next one still shown
    let i = allPlates.indexOf(keep), t = keep;
    while (t && t.hidden) t = allPlates[++i];
    if (!t) t = plates[plates.length - 1];
    tween++; moving = false; root.style.scrollSnapType = 'none';
    scrollTo(0, t.offsetTop); requestAnimationFrame(() => { root.style.scrollSnapType = ''; });
    delete cur.dataset.ok; update(); fitMega();
    document.dispatchEvent(new CustomEvent('rasa-mode', { detail: mode }));
    say(k === 'nofees' ? (v ? 'Fees hidden · press F to show them' : 'Fees shown · press F to hide them') : (v ? `Call cut · ${plates.length} plates · press C for the full deck` : `Full deck · ${plates.length} plates`));
  }
  window.RASA = { mode, toggle: k => setMode(k, !mode[k]) };
})();
