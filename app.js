/* ==========================================================================
   The Jesus Journey — app
   Hash-routed single page app · offline-first PWA
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- data ---------- */
  const DATA = window.JOURNEY_DATA || { total: 180, chapters: [], days: [] };
  const DAYS = DATA.days;
  const TOTAL = DATA.total;
  const LAST = DAYS.length;
  const byN = new Map(DAYS.map(d => [d.n, d]));
  const CH = new Map(DATA.chapters.map(c => [c.id, c]));
  const CHAPTER_OF = new Map();
  DATA.chapters.forEach(c => c.days.forEach(n => CHAPTER_OF.set(n, c)));

  /* ---------- icons ---------- */
  const P = {
    today: '<path d="M12 2.5v2.2M4.9 8.4l1.7 1.7M19.1 8.4l-1.7 1.7M3 17.5h18M7.4 17.5a4.6 4.6 0 0 1 9.2 0M2 21.5h20"/>',
    journey: '<circle cx="6" cy="18.5" r="2"/><circle cx="18" cy="5.5" r="2"/><path d="M8 18.5h7a3.8 3.8 0 0 0 0-7.6H9a3.8 3.8 0 0 1 0-7.6h6.9"/>',
    map: '<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
    you: '<circle cx="12" cy="8" r="3.6"/><path d="M4.6 20.4a7.4 7.4 0 0 1 14.8 0"/>',
    play: '<path d="M7.5 4.8v14.4L19.5 12z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4.8" width="4" height="14.4" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="4.8" width="4" height="14.4" rx="1.2" fill="currentColor" stroke="none"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10.5" rx="2.4"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12.6 4.4 4.4L19 7.4"/>',
    chevL: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
    chevR: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    arrowR: '<path d="M4.5 12h14.5M13 6l6 6-6 6"/>',
    upRight: '<path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7"/>',
    share: '<path d="M12 15.5V3.5M8 6.8 12 3l4 3.8"/><path d="M5 12.5v6.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    pin: '<path d="M12 21.5s-7-5.7-7-11.2a7 7 0 0 1 14 0c0 5.5-7 11.2-7 11.2z"/><circle cx="12" cy="10.2" r="2.5"/>',
    headphones: '<path d="M4 14.5v-2.3a8 8 0 0 1 16 0v2.3"/><rect x="3" y="14" width="4.6" height="6.6" rx="2"/><rect x="16.4" y="14" width="4.6" height="6.6" rx="2"/>',
    music: '<path d="M9 18V6l10-2.2V16"/><circle cx="6.6" cy="18" r="2.5"/><circle cx="16.6" cy="16" r="2.5"/>',
    book: '<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h13v15H7a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M4.5 20.5A2.5 2.5 0 0 1 7 18h13v3H7a2.5 2.5 0 0 1-2.5-2.5z"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10.4 5.5-3.2v9.6L16 13.6z"/>',
    sparkle: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="m18.6 15.6.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>',
    download: '<path d="M12 3.5v11.5M7.4 10.6 12 15.2l4.6-4.6M4.5 20h15"/>',
    moon: '<path d="M20 14.3A8.4 8.4 0 1 1 9.7 4a6.8 6.8 0 0 0 10.3 10.3z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.2 5.2l1.8 1.8M17 17l1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2.5 3C12.5 8 11 5.5 12 3z"/>',
    refresh: '<path d="M20 11.5A8 8 0 0 0 5.6 7.4M4.5 4.5v3.5H8"/><path d="M4 12.5A8 8 0 0 0 18.4 16.6M19.5 19.5V16H16"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.2M12 7.8h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    expand: '<path d="M9 4.5H4.5V9M15 4.5h4.5V9M9 19.5H4.5V15M15 19.5h4.5V15"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 1.9"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    apple: '<path d="M15.8 12.4c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.8-1.5 0-3 .9-3.7 2.2-1.6 2.8-.4 6.9 1.1 9.1.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.6zM13.6 5.4c.6-.8 1.1-1.9 1-3-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.6 2.9-1.4z" fill="currentColor" stroke="none"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.9 12.2a2 2 0 0 0 2 1.8h5.2a2 2 0 0 0 2-1.8L17.5 7"/>',
  };
  const ic = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ''}</svg>`;
  const icf = (name, cls = '') => `<svg class="ic fill ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ''}</svg>`;

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const dateStr = (d = new Date()) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const parseDate = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  const addDays = (s, n) => { const dt = new Date(parseDate(s) + n * 86400000); return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`; };
  const diffDays = (a, b) => Math.round((parseDate(b) - parseDate(a)) / 86400000);
  const fmtDate = (s, o = { day: 'numeric', month: 'long' }) => new Date(parseDate(s)).toLocaleDateString(undefined, { ...o, timeZone: 'UTC' });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- state ---------- */
  const KEY = 'jj.v1';
  const DEFAULTS = { v: 1, welcomed: false, startedAt: null, completed: {}, pacing: 'daily', theme: 'auto', installHidden: false, installed: false };
  let state = (() => {
    try { return { ...DEFAULTS, ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; }
    catch (e) { return { ...DEFAULTS }; }
  })();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

  const ui = { mapSel: null, lastRoute: '' };

  const journeyDay = () => !state.startedAt ? 1 : clamp(diffDays(state.startedAt, dateStr()) + 1, 1, TOTAL);
  const unlocked = n => state.pacing === 'free' || (!state.startedAt ? n === 1 : n <= journeyDay());
  const opensOn = n => addDays(state.startedAt || dateStr(), n - 1);
  const isDone = n => !!state.completed[n];
  const doneCount = () => Object.keys(state.completed).filter(k => byN.has(+k)).length;
  const todayDay = () => Math.min(journeyDay(), LAST);

  function streak() {
    const days = new Set(Object.values(state.completed).map(iso => dateStr(new Date(iso))));
    if (!days.size) return 0;
    let cursor = days.has(dateStr()) ? dateStr() : addDays(dateStr(), -1);
    let n = 0;
    while (days.has(cursor)) { n++; cursor = addDays(cursor, -1); }
    return n;
  }

  /* ---------- theme ---------- */
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const dark = state.theme === 'dark' || (state.theme === 'auto' && mqDark.matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0F0C08' : '#F5EFE2');
  }
  mqDark.addEventListener && mqDark.addEventListener('change', () => { if (state.theme === 'auto') applyTheme(); });

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg, ms = 2400) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), ms);
  }
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

  /* ---------- map ---------- */
  function mapGroups(jd) {
    const groups = [];
    const seen = new Map();
    for (const d of DAYS) {
      if (!d.pin) continue;
      const k = d.pin.x + ',' + d.pin.y;
      if (!seen.has(k)) { const g = { x: d.pin.x, y: d.pin.y, days: [] }; seen.set(k, g); groups.push(g); }
      seen.get(k).days.push(d.n);
    }
    for (const g of groups) {
      g.rep = g.days.includes(jd) ? jd : (g.days.filter(n => n <= jd).pop() || g.days[0]);
    }
    return groups;
  }

  function mapSVG(opt = {}) {
    const mini = !!opt.mini;
    const jd = todayDay();
    const groups = mapGroups(jd);
    const sel = opt.sel || (groups.find(g => g.days.includes(jd)) || groups[0] || {}).rep || 1;

    const base = `
      <rect class="mp-land" x="0" y="0" width="400" height="500"/>
      <path class="mp-contour" d="M122 78 C168 56 244 60 288 84"/>
      <path class="mp-contour" d="M116 196 C160 176 232 180 274 206"/>
      <path class="mp-contour" d="M118 430 C160 410 224 414 268 438"/>
      <path class="mp-road" d="M212 142 C198 190 224 236 210 286 C204 314 208 328 208 340"/>
      <path class="mp-road" d="M298 330 C268 340 238 344 208 340"/>
      <path class="mp-road" d="M210 340 C190 376 160 392 128 408"/>
      <path class="mp-water" d="M0 0 H128 C136 40 128 66 142 96 C156 124 132 150 112 176 C92 206 86 250 76 300 C66 352 52 410 34 500 H0 Z"/>
      <path class="mp-coast" d="M128 0 C136 40 128 66 142 96 C156 124 132 150 112 176 C92 206 86 250 76 300 C66 352 52 410 34 500"/>
      <path class="mp-wave" d="M22 60 q8 -5 16 0 q8 5 16 0"/>
      <path class="mp-wave" d="M26 132 q8 -5 16 0 q8 5 16 0"/>
      <path class="mp-wave" d="M30 214 q8 -5 16 0 q8 5 16 0"/>
      <path class="mp-wave" d="M22 300 q8 -5 16 0 q8 5 16 0"/>
      <path class="mp-wave" d="M16 388 q8 -5 16 0 q8 5 16 0"/>
      <path class="mp-water" d="M262 100 C282 94 290 108 286 124 C282 140 266 146 254 138 C244 130 246 106 262 100 Z"/>
      <path class="mp-water" d="M300 323 C313 330 317 352 314 376 C311 402 303 424 298 432 C292 420 286 398 288 374 C290 350 287 330 300 323 Z"/>
      <path class="mp-river" d="M268 136 C272 148 280 152 284 168 C288 190 296 220 292 250 C290 272 296 296 301 322"/>`;

    const labels = mini ? '' : `
      <text class="mp-label sea" x="30" y="252" transform="rotate(-72 30 252)">Mediterranean Sea</text>
      <text class="mp-label" x="112" y="164">Galilee</text>
      <text class="mp-label" x="150" y="232">Samaria</text>
      <text class="mp-label" x="112" y="398">Judea</text>
      <text class="mp-label" x="336" y="214" transform="rotate(78 336 214)">Jordan Valley</text>
      <text class="mp-label" x="330" y="392">Dead Sea</text>
      <text class="mp-label" x="200" y="127" text-anchor="end">Nazareth</text>
      <text class="mp-label" x="198" y="358" text-anchor="end">Jerusalem</text>
      <g transform="translate(368 40)"><path class="mp-compass" d="M0 -15 L5.5 7 L0 2.5 L-5.5 7 Z"/><text class="mp-label" y="23" text-anchor="middle">N</text></g>`;

    let pins = '';
    if (!mini) {
      const order = groups.slice().sort((a, b) => a.rep - b.rep);
      const pts = order.map(g => `${(g.x / 100 * 400).toFixed(1)},${(g.y / 100 * 500).toFixed(1)}`).join(' ');
      const path = `<polyline class="mp-path" points="${pts}"/>`;
      const marks = order.map(g => {
        const cx = g.x / 100 * 400, cy = g.y / 100 * 500;
        const n = g.rep, done = isDone(n), now = state.startedAt && n === jd && !isDone(n) && unlocked(n);
        const cls = [done ? 'done' : '', now ? 'now' : '', !unlocked(n) ? 'lock' : '', sel === n ? 'sel' : ''].join(' ');
        const extra = g.days.length > 1 ? `<text class="p-more" y="-25" text-anchor="middle">${g.days.length} days</text>` : '';
        return `<g class="mp-pin ${cls}" data-day="${n}" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})" role="button" tabindex="0" aria-label="Day ${n}: ${esc(byN.get(n).title)}">
          <circle class="p-halo" r="17"/><circle class="p-dot" r="15"/><text class="p-txt" y="0.5">${n}</text>${extra}<circle class="hit" r="26"/></g>`;
      }).join('');
      pins = path + marks;
    } else {
      const focus = byN.get(opt.focus || jd);
      if (focus && focus.pin) {
        const cx = focus.pin.x / 100 * 400, cy = focus.pin.y / 100 * 500;
        pins = `<g class="mp-pin now" transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><circle class="p-halo" r="19"/><circle class="p-ring" r="23"/><circle class="p-dot" r="15"/><text class="p-txt" y="0.5">${focus.n}</text></g>`;
      }
    }

    return `<svg class="${mini ? 'map map-mini-svg' : 'map map-full'}" viewBox="0 0 400 500" preserveAspectRatio="${mini ? 'xMidYMid slice' : 'xMidYMid meet'}" role="img" aria-label="Map of the land where Jesus walked">${base}${labels}${pins}</svg>`;
  }

  /* ---------- shared pieces ---------- */
  function ring(percent, size = 54) {
    const r = 22, c = 2 * Math.PI * r, off = c * (1 - clamp(percent, 0, 100) / 100);
    return `<svg class="ring" viewBox="0 0 54 54" aria-hidden="true"><circle class="ring-track" cx="27" cy="27" r="${r}"/><circle class="ring-fill" cx="27" cy="27" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg>`;
  }

  function parseScripture(text) {
    if (!text) return [];
    return text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => {
      const lines = p.split('\n').map(s => s.trim()).filter(Boolean).join(' ');
      const m = lines.match(/^((?:[1-3]\s)?[A-Z][a-z]+)\s+(\d+:\d+[\d\-–]*)\s*[-–—:]?\s*/);
      if (m) return `<p><span class="ref">${esc(m[1])} ${esc(m[2])}</span>${esc(lines.slice(m[0].length))}</p>`;
      return `<p>${esc(lines)}</p>`;
    });
  }

  function firstVerse(text) {
    if (!text) return null;
    const p = text.split(/\n\s*\n/)[0].trim().split('\n').join(' ');
    const m = p.match(/^((?:[1-3]\s)?[A-Z][a-z]+)\s+(\d+:\d+[\d\-–]*)\s*[-–—:]?\s*/);
    if (m) return { ref: `${m[1]} ${m[2]}`, text: p.slice(m[0].length).trim() };
    return { ref: '', text: p };
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  }

  function chapterOf(n) { return CHAPTER_OF.get(n) || DATA.chapters[0] || { id: 1, title: '', blurb: '', days: [] }; }

  function dayState(n) {
    if (isDone(n)) return 'done';
    if (state.startedAt && n === todayDay() && journeyDay() <= LAST && unlocked(n)) return 'now';
    if (!unlocked(n)) return 'lock';
    if (!byN.get(n).ready) return 'soon';
    return 'open';
  }

  /* ---------- tabs ---------- */
  const TABS = [
    ['today', 'Today', 'today'],
    ['journey', 'Journey', 'journey'],
    ['map', 'Map', 'map'],
    ['you', 'You', 'you'],
  ];
  function renderTabs() {
    const bar = $('#tabbar');
    bar.innerHTML = `
      <div class="brand"><img src="icons/icon-192.png" alt=""><div><b>The Jesus Journey</b><small>M.A.S.H.</small></div></div>
      ${TABS.map(([id, label, icon]) => `<a class="tab" href="#/${id}" data-tab="${id}">${ic(icon)}<span class="tab-lb">${label}</span>${id === 'today' && !isDone(todayDay()) && state.startedAt ? '<i class="tab-badge"></i>' : ''}</a>`).join('')}
      <div class="side-foot">Walk in His footsteps,<br>one day at a time.</div>`;
  }
  function markTab(route) {
    $$('#tabbar .tab').forEach(a => {
      if (a.dataset.tab === route) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ======================================================================
     VIEWS
     ====================================================================== */

  /* ---------- welcome ---------- */
  function viewWelcome() {
    return `<div class="welcome" id="welcome">
      <div class="welcome-bg"><img src="img/d1-hero.webp" alt="" fetchpriority="high"></div>
      <div class="welcome-in">
        <div class="welcome-brand"><img src="icons/icon-192.png" alt=""><span>The Jesus Journey<small>M.A.S.H.</small></span></div>
        <div class="welcome-copy">
          <span class="eyebrow">${ic('sparkle')} One day at a time</span>
          <h1>Walk in His <em>footsteps.</em></h1>
          <p class="lead">A daily journey through the life of Jesus — the places He walked, the voices He heard, and the words He came to fulfill.</p>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-gold" data-action="begin-today">${state.startedAt ? 'Continue your journey' : 'Begin today'} ${ic('arrowR')}</button>
          <button class="btn btn-ghost" data-action="pick-date">I've already started — choose a day</button>
        </div>
        <div class="welcome-meta">
          <span>${ic('calendar')} ${LAST} days available</span>
          <span>${ic('download')} Installable app</span>
          <span>${ic('clock')} Works offline</span>
        </div>
      </div>
    </div>`;
  }

  /* ---------- today ---------- */
  function viewToday() {
    const started = !!state.startedAt;
    const jd = journeyDay();
    const finished = started && jd > LAST;
    const n = Math.min(jd, LAST);
    const d = byN.get(n);
    const done = isDone(n);
    const doneToday = started && !finished && isDone(n) && dateStr(new Date(state.completed[n])) === dateStr();
    const pct = Math.round(doneCount() / TOTAL * 100);
    const ch = chapterOf(n);
    const dateLine = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

    let card;
    if (finished) {
      card = `<a class="today-card done" href="#/journey">
        <img class="bg" src="${d.hero || d.card}" alt="">
        <div class="tc-top"><span class="chip glass">${ic('pin')} ${esc(d.location || 'Judea')}</span><span class="chip gold">${ic('check')} All caught up</span></div>
        <div class="tc-body"><div class="tc-day">Day ${n} of ${TOTAL} · ${esc(ch.title)}</div><h2>You've walked every published day</h2><div class="tc-sub">New chapters are on the way — revisit any day whenever you like.</div></div>
        <span class="tc-go">${ic('check')}</span></a>`;
    } else {
      card = `<a class="today-card ${done ? 'done' : ''}" href="#/day/${n}">
        <img class="bg" src="${d.hero || d.card}" alt="${esc(d.title)}" fetchpriority="high">
        <div class="tc-top">
          <span class="chip glass">${ic('pin')} ${esc(d.location || ch.title)}</span>
          ${doneToday ? `<span class="chip gold">${ic('check')} Complete</span>` : started ? `<span class="chip glass"><span class="pulse-dot"></span> Today</span>` : `<span class="chip glass">${ic('sparkle')} Day 1</span>`}
        </div>
        <div class="tc-body">
          <div class="tc-day">Day ${d.n} of ${TOTAL} · ${esc(ch.title)}</div>
          <h2>${esc(d.title)}</h2>
          <div class="tc-sub">${esc(d.subtitle || '')}</div>
        </div>
        <span class="tc-go">${ic(done ? 'check' : started ? 'play' : 'arrowR')}</span>
      </a>`;
    }

    // chapter dots
    const dots = ch.days.map(dn => {
      const st = dayState(dn);
      const cls = st === 'done' ? 'done' : st === 'now' ? 'now' : st === 'lock' ? 'lock' : '';
      return `<a class="dot ${cls}" href="#/day/${dn}" aria-label="Day ${dn}: ${esc(byN.get(dn).title)}">${st === 'lock' ? ic('lock') : st === 'done' ? ic('check') : dn}</a>`;
    }).join('');

    // verse
    const verse = d.ready ? firstVerse(d.scripture) : null;

    // up next
    let upnext = '';
    if (!finished && n + 1 <= LAST) {
      const nx = byN.get(n + 1);
      const lock = !unlocked(n + 1);
      upnext = `<a class="upnext" href="#/day/${nx.n}">
        <span class="un-img">${nx.card || nx.hero ? `<img src="${nx.card || nx.hero}" alt="" loading="lazy">` : ic('calendar')}</span>
        <span><b>Up next · Day ${nx.n} — ${esc(nx.title)}</b><small>${lock && state.startedAt ? `Opens ${fmtDate(opensOn(nx.n), { weekday: 'long', day: 'numeric', month: 'long' })}` : (nx.location ? esc(nx.location) : esc(chapterOf(nx.n).title))}</small></span>
        ${ic(lock ? 'lock' : 'chevR')}
      </a>`;
    }

    const showInstall = !state.installHidden && !state.installed && !isStandalone() && (deferredPrompt || isIOS());

    return `
      <div class="topline">
        <div><div class="date">${esc(dateLine)}</div><div class="hello">${greeting()}</div></div>
        <a class="ring-btn" href="#/you" aria-label="Your progress: ${doneCount()} days walked">${ring(pct)}<b>${doneCount()}</b></a>
      </div>

      ${card}

      ${!started ? `<div style="margin-top:14px"><button class="btn btn-gold btn-block" data-action="begin-today">Begin the journey today ${ic('arrowR')}</button></div>` : ''}

      ${!finished && d.ready && !done && started ? `<p style="margin-top:12px;text-align:center;font-size:12.5px;color:var(--ink-3)">Take a quiet moment. Today's journey takes about 6 minutes.</p>` : ''}

      <div class="chapter-strip">
        <div class="cs-head">
          <div class="cs-name"><small>Chapter ${ch.id}</small>${esc(ch.title)}</div>
          <span class="cs-count">${ch.days.filter(isDone).length}/${ch.days.length} walked</span>
        </div>
        <div class="dots">${dots}</div>
      </div>

      <div class="bento">
        <a href="#/map" class="b-map">
          <span class="b-arrow">${ic('upRight')}</span>
          <span class="b-ic">${ic('map')}</span>
          <span><b>Where is Jesus?</b><span>Follow His steps on the map</span></span>
        </a>
        <a href="#/journey">
          <span class="b-arrow">${ic('upRight')}</span>
          <span class="b-ic">${ic('journey')}</span>
          <span><b>The Journey</b><span>${LAST} days · ${DATA.chapters.length} chapters</span></span>
        </a>
      </div>

      ${verse && !finished ? `<a class="verse-strip" href="#/day/${n}" style="display:block">
        <span class="vq">“</span>
        <p>${esc(verse.text)}</p>
        <cite>${esc(verse.ref)}</cite>
      </a>` : ''}

      ${upnext}

      ${showInstall ? `<div class="install-card">
        <span class="ic-wrap">${ic(isIOS() ? 'apple' : 'download')}</span>
        <span style="min-width:0"><b>Keep the journey with you</b><span>Install the app — it works offline.</span></span>
        <button class="btn btn-gold" data-action="install">${isIOS() ? 'How' : 'Install'}</button>
      </div>` : ''}
    `;
  }

  /* ---------- journey (list) ---------- */
  function viewJourney() {
    const jd = todayDay();
    const dc = doneCount();
    const pct = Math.round(dc / TOTAL * 100);

    const chaptersHtml = DATA.chapters.map(ch => {
      const first = ch.days[0], last = ch.days[ch.days.length - 1];
      const chDone = ch.days.filter(isDone).length;
      const chPct = Math.round(chDone / ch.days.length * 100);
      const rows = ch.days.map(n => {
        const d = byN.get(n);
        const st = dayState(n);
        const icon = st === 'done' ? 'check' : st === 'lock' ? 'lock' : st === 'soon' ? 'clock' : 'play';
        const kicker = st === 'lock' && state.startedAt ? `Opens ${fmtDate(opensOn(n), { weekday: 'short', day: 'numeric', month: 'short' })}` : st === 'soon' ? 'Coming soon' : (d.location || d.subtitle || '');
        const thumb = (d.card || d.hero)
          ? `<img src="${d.card || d.hero}" alt="" loading="lazy">`
          : ic('sparkle');
        return `<a class="dayrow ${st}" href="#/day/${n}">
          <span class="dr-thumb">${thumb}<span class="dr-num">${n}</span></span>
          <span class="dr-body">
            <span class="dr-k">Day ${n}${kicker ? ` <em>${ic(st === 'lock' ? 'lock' : 'pin')} ${esc(kicker)}</em>` : ''}</span>
            <b>${esc(d.title)}</b>
            <small>${esc(d.subtitle || ch.title)}</small>
          </span>
          <span class="dr-state">${ic(icon)}</span>
        </a>`;
      }).join('');
      return `<section class="chapter" id="chapter-${ch.id}">
        <div class="ch-head">
          <span class="eyebrow">Chapter ${ch.id} · Days ${first}–${last}</span>
          <h2>${esc(ch.title)}</h2>
          <p>${esc(ch.blurb || '')}</p>
          <div class="ch-meta"><span>${chDone}/${ch.days.length} walked</span><div class="bar"><i style="width:${chPct}%"></i></div></div>
        </div>
        <div class="daylist">${rows}</div>
      </section>`;
    }).join('');

    return `
      <div class="page-head">
        <span class="eyebrow">${ic('journey')} The Journey</span>
        <h1>${TOTAL} days with Jesus</h1>
        <p>From Nazareth to the cross and the empty tomb — one day at a time.</p>
      </div>
      <div class="journey-progress">
        <div class="jp-row"><b>${dc} <span>of ${TOTAL} days walked</span></b><span>${pct}%</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </div>
      ${state.pacing === 'daily' && state.startedAt ? `<p class="map-note" style="text-align:left;margin-top:12px">${ic('clock','inl')} One day unfolds each morning. Today is <b>Day ${cd(jd)}</b>${jd <= LAST ? '' : ' — all published days are open'}.</p>` : ''}
      ${chaptersHtml}
      <div class="soon-card">
        <b>Chapter ${DATA.chapters.length + 1} — coming soon</b>
        <span>The journey continues through all ${TOTAL} days. New chapters are added one at a time.</span>
      </div>`;
  }
  const cd = n => `Day ${n}`;

  /* ---------- map view ---------- */
  function viewMap() {
    const jd = journeyDay();
    const jdC = Math.min(jd, LAST);
    const groups = mapGroups(jdC);
    if (!ui.mapSel || !byN.has(ui.mapSel)) {
      const g = groups.find(g => g.days.includes(jdC)) || groups[0];
      ui.mapSel = g ? g.rep : 1;
    }
    const sel = byN.get(ui.mapSel) || byN.get(1);
    const st = dayState(sel.n);
    const label = st === 'lock' ? `Opens ${fmtDate(opensOn(sel.n), { weekday: 'long', day: 'numeric', month: 'long' })}` : (sel.location || chapterOf(sel.n).title);
    return `
      <div class="page-head">
        <span class="eyebrow">${ic('map')} The Map</span>
        <h1>Where Jesus is</h1>
        <p>Trace His steps through the land — from the hills of Galilee to the Jordan and the Judean wilderness.</p>
      </div>
      <div class="map-card">${mapSVG({ sel: sel.n })}
        <div class="map-legend"><span class="l-done"><i></i>Walked</span><span class="l-now"><i></i>Today</span><span class="l-lock"><i></i>Ahead</span></div>
      </div>
      <div class="map-sel">
        <span class="ms-img">${sel.card || sel.hero ? `<img src="${sel.card || sel.hero}" alt="">` : ic('pin')}</span>
        <span style="min-width:0;flex:1">
          <span class="eyebrow" style="font-size:10px">Day ${sel.n} of ${TOTAL}${sel.location ? ` · ${esc(sel.location)}` : ''}</span>
          <b>${esc(sel.title)}</b>
          <small>${esc(label)}</small>
        </span>
        <a class="btn btn-${st === 'lock' ? 'soft' : 'gold'} btn-sm" href="#/day/${sel.n}">${st === 'lock' ? `${ic('lock')} Locked` : `Open ${ic('arrowR')}`}</a>
      </div>
      <p class="map-note">Tap a pin to see that day${state.pacing === 'daily' ? ' — new places unlock one day at a time.' : '.'}</p>`;
  }

  /* ---------- you ---------- */
  function viewYou() {
    const dc = doneCount();
    const pct = Math.round(dc / TOTAL * 100);
    const st = streak();
    const chaptersDone = DATA.chapters.filter(c => c.days.every(isDone)).length;
    const theme = state.theme;
    const started = state.startedAt ? `Walking since ${fmtDate(state.startedAt, { day: 'numeric', month: 'long', year: 'numeric' })}` : 'Your journey hasn’t begun yet';
    const installRow = isStandalone() || state.installed
      ? `<div class="set-row">${ic('check')}<div class="sr-txt"><b>Installed on this device</b><small>The journey is with you on your home screen.</small></div></div>`
      : `<button class="set-row" data-action="install">${ic('download')}<div class="sr-txt"><b>Install the app</b><small>Home screen · full screen · works offline</small></div>${ic('chevR')}</button>`;

    return `
      <div class="page-head">
        <span class="eyebrow">${ic('you')} Your Journey</span>
        <h1>${greeting()}</h1>
      </div>
      <div class="you-hero">
        <div class="yh-top">
          <div class="yh-ring">${ring(pct).replace('class="ring"', 'class="ring"')}<div><b>${pct}%</b><small>of ${TOTAL}</small></div></div>
          <div class="yh-txt">
            <h2>${dc === 0 ? 'The road begins here' : dc === 1 ? 'One day walked' : `${dc} days walked`}</h2>
            <p>${esc(started)}</p>
          </div>
        </div>
        <div class="yh-stats">
          <div><b>${dc}</b><small>Days walked</small></div>
          <div><b>${st}</b><small>Day streak</small></div>
          <div><b>${chaptersDone}/${DATA.chapters.length}</b><small>Chapters</small></div>
        </div>
      </div>

      <div class="settings">
        <div class="set-row">
          ${ic('clock')}
          <div class="sr-txt"><b>One day at a time</b><small>${state.pacing === 'daily' ? 'Each day unlocks on its morning.' : 'Every day is open — walk at your own pace.'}</small></div>
          <button class="switch ${state.pacing === 'daily' ? 'on' : ''}" data-action="toggle-pacing" role="switch" aria-checked="${state.pacing === 'daily'}" aria-label="One day at a time"></button>
        </div>
        <div class="set-row">
          ${ic('sun')}
          <div class="sr-txt"><b>Appearance</b><small>Light, dark, or auto.</small></div>
          <div class="seg" role="group" aria-label="Appearance">
            ${['auto', 'light', 'dark'].map(t => `<button class="${theme === t ? 'on' : ''}" data-action="theme" data-theme-val="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}
          </div>
        </div>
        ${installRow}
        <a class="set-row" href="https://www.mash160k.com/jesus-journey" target="_blank" rel="noopener">
          ${ic('book')}<div class="sr-txt"><b>The original Jesus Journey</b><small>Visit M.A.S.H. at mash160k.com</small></div>${ic('upRight')}
        </a>
        <button class="set-row" data-action="reset">
          ${ic('trash')}<div class="sr-txt"><b>Start over</b><small>Clear your progress and begin again.</small></div>${ic('chevR')}
        </button>
      </div>

      <div class="you-foot">
        <div class="brandline">The Jesus Journey</div>
        A ministry of M.A.S.H. — Motivated Army Seeking Heaven<br>
        “Walk in His footsteps, one day at a time.”<br>
        <span style="opacity:.7">v1.0 · Works offline</span>
      </div>`;
  }

  /* ---------- day ---------- */
  function trackMeta(n, kind) {
    const d = byN.get(n);
    if (!d.audio) return null;
    if (kind === 'journey') return { n, kind, src: d.audio.journey, label: 'Journey audio', title: `Day ${n} · ${d.title}`, sub: "Hear today's setting", art: null, icon: 'headphones', loop: false };
    if (kind === 'ambient') return { n, kind, src: d.audio.ambient, label: 'Sounds of First Century Israel', title: d.ambientTitle || 'Ambient soundscape', sub: 'Ambient sound', art: null, icon: 'music', loop: true };
    return { n, kind, src: d.audio.music, label: "Today's music", title: d.musicTitle || "Today's music", sub: 'Music for the devotional', art: d.musicImg, icon: 'music', loop: true };
  }

  function trackRow(n, kind) {
    const t = trackMeta(n, kind); if (!t) return '';
    const playing = player.current && player.current.n === n && player.current.kind === kind && !player.audio.paused;
    const art = t.art ? `<span class="tr-art"><img src="${t.art}" alt="" loading="lazy"></span>` : `<span class="tr-art gold">${ic(t.icon)}</span>`;
    return `<button class="track ${playing ? 'playing' : ''}" data-action="play" data-kind="${kind}" data-n="${n}">
      ${art}
      <span class="tr-body"><small>${esc(t.label)}</small><b>${esc(t.title)}</b><span>${esc(t.sub)}</span></span>
      <span class="tr-play">${playing ? `<span class="eq"><i></i><i></i><i></i><i></i></span>` : ic('play')}</span>
    </button>`;
  }

  function galleryCard(n, g, i) {
    const short = g.title.length <= 62;
    const heading = short ? g.title : esc(g.title.slice(0, 60)).trim() + '…';
    const desc = g.desc || (short ? '' : g.title);
    return `<button class="gcard" data-action="gallery" data-n="${n}" data-i="${i}">
      <span class="gc-img"><img src="${g.img}" alt="${esc(g.title)}" loading="lazy"><span class="gc-plus">${ic('expand')}</span></span>
      <b>${esc(heading)}</b>
      ${desc ? `<span>${esc(desc)}</span>` : ''}
    </button>`;
  }

  function dayHero(d, opts = {}) {
    const img = d.ready ? (d.hero || d.card) : null;
    const ch = chapterOf(d.n);
    const hebrew = d.hebrew ? `<span class="hero-hebrew">${esc(d.hebrew)}<small>${esc(d.hebrewDay || `Day ${d.n}`)}</small></span>` : `<span class="hero-hebrew"><small>Day ${d.n}</small></span>`;
    const media = img
      ? `<div class="hero-media" id="heroMedia"><img src="${img}" alt="${esc(d.title)}" fetchpriority="high"></div>`
      : `<div class="hero-media hero-noimg" id="heroMedia"><span>${d.n}</span></div>`;
    return `<header class="hero ${img ? '' : 'no-img'}" id="hero">
      ${media}
      <div class="hero-top">${hebrew}</div>
      <div class="hero-foot">
        <div class="hf-k"><span>Day ${d.n} of ${TOTAL}</span><span class="sep"></span><span class="mut">Chapter ${ch.id}</span></div>
        <h1>${esc(d.title)}</h1>
        ${d.subtitle ? `<div class="hf-sub"><span>${esc(d.subtitle)}</span></div>` : ''}
        <div style="margin-top:11px;display:flex;gap:8px;flex-wrap:wrap">
          ${d.location ? `<a class="chip glass" href="#/map">${ic('pin')} ${esc(d.location)}</a>` : ''}
          ${opts.chip || ''}
        </div>
      </div>
    </header>`;
  }

  function dayNav(d) {
    return `<nav class="day-nav" id="daynav" aria-label="Day navigation">
      <div class="dn-side">
        <a class="orb ghost" href="#/journey" data-action="back" aria-label="Back to the journey">${ic('chevL')}</a>
        <a class="orb on-light" href="#/journey" data-action="back" aria-label="Back to the journey">${ic('chevL')}</a>
      </div>
      <span class="dn-title">Day ${d.n} · ${esc(d.title)}</span>
      <div class="dn-side">
        <button class="orb ghost" data-action="share-day" data-n="${d.n}" aria-label="Share this day">${ic('share')}</button>
        <button class="orb on-light" data-action="share-day" data-n="${d.n}" aria-label="Share this day">${ic('share')}</button>
      </div>
    </nav>`;
  }

  function dayPager(n) {
    const prev = byN.get(n - 1), next = byN.get(n + 1);
    return `<div class="daypager">
      ${prev ? `<a href="#/day/${prev.n}"><small>← Previous</small><b>Day ${prev.n} · ${esc(prev.title)}</b></a>` : `<span></span>`}
      ${next ? `<a class="next" href="#/day/${next.n}"><small>Next →</small><b>Day ${next.n} · ${esc(next.title)}</b></a>` : `<span></span>`}
    </div>`;
  }

  function dayLocked(d) {
    const n = d.n;
    const when = fmtDate(opensOn(n), { weekday: 'long', day: 'numeric', month: 'long' });
    let body;
    if (!state.startedAt) {
      body = `<h2>Begin the journey to open Day ${n}</h2>
        <p>The Jesus Journey unfolds one day at a time. Start today with Day 1 — ${esc(byN.get(1).title)}.</p>
        <button class="btn btn-gold" data-action="begin-today">Begin today ${ic('arrowR')}</button>
        <button class="linky" data-action="free-mode">Or explore all days freely →</button>`;
    } else {
      body = `<h2>Day ${n} opens ${when}</h2>
        <p>${state.pacing === 'daily' ? `Today is Day ${Math.min(journeyDay(), TOTAL)} of your journey. Each morning a new day unfolds — come back on ${when}, or walk ahead freely.` : ''}</p>
        <a class="btn btn-gold" href="#/day/${todayDay()}">Go to today's journey ${ic('arrowR')}</a>
        <button class="linky" data-action="free-mode">Explore freely — unlock all days →</button>`;
    }
    return `<div class="day-body"><section class="locked-panel rv in">
      <div class="lp-ic">${ic('lock')}</div>${body}
    </section>${dayPager(n)}</div>`;
  }

  function daySoon(d) {
    return `<div class="day-body">
      ${d.card ? `<div class="poster-card rv in"><img src="${d.card}" alt="Day ${d.n} cover art" loading="lazy"></div>` : ''}
      <section class="notice rv in" style="margin-top:24px">
        ${ic('clock')}
        <div><b>Day ${d.n} is being prepared</b>This day's full journey — the audio, the Scripture, the places and the devotional — is coming soon. Walk with us where we are today.</div>
      </section>
      <div class="day-end">
        <a class="btn btn-gold btn-block" href="#/day/${todayDay()}">Go to today's journey ${ic('arrowR')}</a>
      </div>
      ${dayPager(d.n)}
    </div>`;
  }

  function dayContent(d) {
    const n = d.n;
    const done = isDone(n);
    const ch = chapterOf(n);
    const next = byN.get(n + 1);
    const nextOpen = next && unlocked(next.n);

    const summary = d.summary ? `<section class="day-summary rv"><span class="qs">“</span><p>${esc(d.summary)}</p></section>` : '';

    const tracks = d.audio ? `<section class="sec rv">
      <div class="sec-head"><div><span class="eyebrow">${ic('headphones')} Listen</span><h2 class="sec-title">Hear the journey</h2></div></div>
      <div class="tracks">${trackRow(n, 'journey')}${trackRow(n, 'ambient')}${trackRow(n, 'music')}</div>
    </section>` : '';

    const mapSec = `<section class="sec rv">
      <div class="sec-head">
        <div><span class="eyebrow">${ic('pin')} Today's location</span><h2 class="sec-title">${esc(d.location || ch.title)}</h2></div>
        <a class="sec-link" href="#/map">Map ${ic('chevR')}</a>
      </div>
      <a class="map-card map-mini" href="#/map" aria-label="See ${esc(d.location || 'this place')} on the map">${mapSVG({ mini: true, focus: n })}</a>
    </section>`;

    const verses = parseScripture(d.scripture);
    const scripture = verses.length ? `<section class="sec rv">
      <div class="sec-head"><div><span class="eyebrow">${ic('book')} Today's Scripture</span><h2 class="sec-title">The Word for today</h2></div></div>
      <div class="scripture"><div class="sc-ref">${ic('book')} Read slowly</div>${verses.join('')}</div>
    </section>` : '';

    const gallery = d.gallery && d.gallery.length ? `<section class="sec rv">
      <div class="sec-head">
        <div><span class="eyebrow">${ic('sparkle')} Wayside</span><h2 class="sec-title">The world He walked through</h2></div>
        <span class="sec-link" style="pointer-events:none">${d.gallery.length} discoveries</span>
      </div>
      <div class="gallery">${d.gallery.map((g, i) => galleryCard(n, g, i)).join('')}</div>
    </section>` : '';

    const video = d.video ? `<section class="sec rv">
      <div class="sec-head"><div><span class="eyebrow">${ic('video')} Watch</span><h2 class="sec-title">Journey video</h2></div></div>
      <div class="video-card" data-action="video" data-src="${esc(d.video)}" role="button" tabindex="0" aria-label="Play journey video for day ${n}">
        <img class="poster" src="${d.musicImg || d.hero}" alt="" loading="lazy">
        <span class="vc-play">${ic('play')}</span>
        <div class="vc-label"><b>Day ${n} · ${esc(d.title)}</b><small>Video · plays online</small></div>
      </div>
    </section>` : '';

    let devo = '';
    if (d.devotionBody || d.devotionTitle) {
      const paras = (d.devotionBody || '').split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
      const body = paras.map(p => {
        const verse = /^[“"]/.test(p) && /[”"]$/.test(p);
        return `<p class="${verse ? 'verse' : ''}">${esc(p)}</p>`;
      }).join('');
      devo = `<section class="sec rv">
        <div class="devo">
          <span class="eyebrow">${ic('sparkle')} Today's Devotional</span>
          ${d.musicTitle ? `<div class="dv-music">${ic('music')} ${esc(d.musicTitle)}</div>` : ''}
          <h2>${esc(d.devotionTitle || 'A word for the road')}</h2>
          <div class="dv-body">${body}</div>
          <div class="dv-end">End of Day ${n}</div>
        </div>
      </section>`;
    }

    const nextNote = next ? (unlocked(next.n) ? `Day ${next.n} is open whenever you're ready` : `Day ${next.n} opens ${fmtDate(opensOn(next.n), { weekday: 'long', day: 'numeric', month: 'long' })}`) : '';
    const endBlock = done ? `<div class="day-complete rv">
        ${ic('check')}
        <div><b>Day ${n} complete</b><small>Walked on ${fmtDate(dateStr(new Date(state.completed[n])), { weekday: 'long', day: 'numeric', month: 'long' })}${nextNote ? ' · ' + nextNote : ''}</small></div>
      </div>` : '';

    return `<div class="day-body">
      ${summary}
      ${tracks}
      ${mapSec}
      ${scripture}
      ${gallery}
      ${video}
      ${devo}
      <div class="day-end">${endBlock}</div>
      ${dayPager(n)}
    </div>
    <div class="day-cta" id="daycta">
      ${done
        ? (next && nextOpen
            ? `<a class="btn btn-gold" href="#/day/${next.n}">Next · Day ${next.n} ${ic('arrowR')}</a>`
            : `<a class="btn btn-soft" href="#/journey">${ic('book')} Back to the journey</a>`)
        : `<button class="btn btn-gold" data-action="complete" data-n="${n}">${ic('check')} Complete Day ${n}</button>`}
    </div>`;
  }

  function viewDay(n) {
    const d = byN.get(n);
    if (!d) {
      return `<div class="page-head"><span class="eyebrow">Not found</span><h1>That day isn't on the map</h1><p>Try the journey list to find your place.</p></div>
        <a class="btn btn-gold" href="#/journey">Open the journey ${ic('arrowR')}</a>`;
    }
    const locked = !unlocked(n);
    const done = isDone(n);
    const chip = done ? `<span class="chip glass">${ic('check')} Walked</span>` : '';
    let body;
    if (locked) body = dayLocked(d);
    else if (!d.ready) body = daySoon(d);
    else body = dayContent(d);
    return `<article class="day" data-day="${n}">
      ${dayHero(d, { chip })}
      ${body}
    </article>${dayNav(d)}`;
  }

  /* ======================================================================
     PLAYER
     ====================================================================== */
  const player = { audio: new Audio(), current: null };

  function setPlayStateUI() {
    const a = player.audio, c = player.current;
    const el = $('#player');
    if (!c || !el || el.hidden) return;
    const btn = $('.pl-btn.main', el);
    if (btn) btn.innerHTML = a.paused ? ic('play') : ic('pause');
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = a.paused ? 'paused' : 'playing';
    }
  }
  function renderPlayer() {
    const el = $('#player'), c = player.current;
    if (!c) { el.hidden = true; el.innerHTML = ''; document.body.classList.remove('has-player'); return; }
    el.hidden = false; document.body.classList.add('has-player');
    const art = c.art ? `<img src="${c.art}" alt="">` : ic(c.icon || 'music');
    el.innerHTML = `
      <span class="pl-art">${art}</span>
      <span class="pl-info"><small>${esc(c.label)}</small><b>${esc(c.title)}</b><span>${esc(c.sub)}</span></span>
      <span class="pl-btns">
        <button class="pl-btn main" data-paction="toggle" aria-label="Play or pause">${player.audio.paused ? ic('play') : ic('pause')}</button>
      </span>
      <button class="pl-close" data-paction="close" aria-label="Close player">${ic('close')}</button>
      <div class="pl-prog" data-paction="seek" aria-hidden="true"><div class="pl-bar"><i></i></div></div>`;
    updateProgress();
  }
  function updateProgress() {
    const el = $('#player'); if (!el || el.hidden) return;
    const a = player.audio;
    const bar = $('.pl-bar i', el);
    if (bar && a.duration) bar.style.width = `${(a.currentTime / a.duration * 100).toFixed(1)}%`;
  }
  function syncTracks() {
    $$('.track').forEach(btn => {
      const on = player.current && +btn.dataset.n === player.current.n && btn.dataset.kind === player.current.kind && !player.audio.paused;
      btn.classList.toggle('playing', !!on);
      const play = $('.tr-play', btn);
      if (play) play.innerHTML = on ? `<span class="eq"><i></i><i></i><i></i><i></i></span>` : ic('play');
    });
  }
  function setupMediaSession(c) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: c.title, artist: 'The Jesus Journey', album: c.label,
        artwork: [{ src: new URL(c.art || 'icons/icon-512.png', location.href).href, sizes: '512x512', type: 'image/png' }],
      });
      navigator.mediaSession.setActionHandler('play', () => player.audio.play());
      navigator.mediaSession.setActionHandler('pause', () => player.audio.pause());
      navigator.mediaSession.setActionHandler('seekto', e => { if (e.seekTime != null) player.audio.currentTime = e.seekTime; });
      navigator.mediaSession.setActionHandler('seekbackward', () => { player.audio.currentTime = Math.max(0, player.audio.currentTime - 10); });
      navigator.mediaSession.setActionHandler('seekforward', () => { player.audio.currentTime = Math.min(player.audio.duration || 0, player.audio.currentTime + 10); });
    } catch (e) {}
  }
  function playTrack(n, kind) {
    const t = trackMeta(n, kind); if (!t) return;
    const a = player.audio;
    if (player.current && player.current.n === n && player.current.kind === kind) {
      if (a.paused) a.play().catch(() => toast('Tap again to play')); else a.pause();
      return;
    }
    player.current = t;
    a.src = t.src; a.loop = !!t.loop; a.preload = 'metadata';
    // warm the offline cache (plain GET, no Range header) so this track can be replayed offline
    try { fetch(t.src).catch(() => {}); } catch (e) {}
    renderPlayer(); setupMediaSession(t);
    a.play().then(() => { setPlayStateUI(); syncTracks(); buzz(8); }).catch(() => { setPlayStateUI(); syncTracks(); });
  }
  function initPlayer() {
    const a = player.audio;
    a.addEventListener('play', () => { setPlayStateUI(); syncTracks(); });
    a.addEventListener('pause', () => { setPlayStateUI(); syncTracks(); });
    a.addEventListener('ended', () => { setPlayStateUI(); syncTracks(); });
    a.addEventListener('timeupdate', updateProgress);
    a.addEventListener('loadedmetadata', updateProgress);
    $('#player').addEventListener('click', e => {
      const act = e.target.closest('[data-paction]');
      if (!act) return;
      const pa = act.dataset.paction;
      if (pa === 'toggle') { if (a.paused) a.play().catch(() => {}); else a.pause(); }
      if (pa === 'close') { a.pause(); a.removeAttribute('src'); try { a.load(); } catch (er) {} player.current = null; renderPlayer(); syncTracks(); }
      if (pa === 'seek') {
        const r = act.getBoundingClientRect();
        const ratio = clamp((e.clientX - r.left) / r.width, 0, 1);
        if (a.duration) { a.currentTime = ratio * a.duration; updateProgress(); }
      }
    });
  }

  /* ======================================================================
     SHEETS & LIGHTBOX
     ====================================================================== */
  let sheetEls = [];
  function openSheet(html, onMount) {
    const root = $('#sheet-root');
    const back = document.createElement('div'); back.className = 'backdrop';
    const sheet = document.createElement('div'); sheet.className = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true');
    sheet.innerHTML = `<div class="grab"></div>${html}`;
    root.append(back, sheet);
    document.body.classList.add('lock');
    requestAnimationFrame(() => requestAnimationFrame(() => { back.classList.add('show'); sheet.classList.add('show'); }));
    back.addEventListener('click', closeSheet);
    sheetEls = [back, sheet];
    if (onMount) onMount(sheet);
  }
  function closeSheet() {
    const [back, sheet] = sheetEls; if (!sheet) return;
    back.classList.remove('show'); sheet.classList.remove('show');
    document.body.classList.remove('lock');
    setTimeout(() => { back.remove(); sheet.remove(); }, 380);
    sheetEls = [];
  }

  function pickDateSheet() {
    const today = dateStr();
    openSheet(`<h3>When did you begin?</h3>
      <p class="sub">Choose the day you started walking. We'll place you right where you are today.</p>
      <label class="field"><span>Start date</span><input type="date" id="startDate" max="${today}" value="${state.startedAt || today}"></label>
      <div class="sheet-actions">
        <button class="btn btn-gold" data-action="confirm-start">Start from this day ${ic('arrowR')}</button>
        <button class="btn btn-ghost" data-action="close-sheet">Cancel</button>
      </div>`, sheet => {
      $('[data-action="confirm-start"]', sheet).addEventListener('click', () => {
        const v = $('#startDate', sheet).value || today;
        state.startedAt = v <= today ? v : today;
        state.welcomed = true; save(); closeSheet();
        toast(`Day ${Math.min(journeyDay(), TOTAL)} of your journey`);
        go('#/today');
      });
    });
  }

  function installSheet() {
    if (deferredPrompt) { promptInstall(); return; }
    openSheet(`<h3>Add to your home screen</h3>
      <p class="sub">The Jesus Journey works like a native app — full screen, instant, and offline.</p>
      <div class="sheet-actions" style="gap:14px;margin-top:18px">
        <div class="notice" style="margin-top:0">${ic('share')}<div><b>On iPhone &amp; iPad (Safari)</b>Tap the Share button, then “Add to Home Screen”.</div></div>
        <div class="notice" style="margin-top:0">${ic('download')}<div><b>On Android (Chrome)</b>Open the menu (⋮), then “Install app” or “Add to Home screen”.</div></div>
        <div class="notice" style="margin-top:0">${ic('info')}<div><b>On a computer</b>Look for the install icon in the address bar.</div></div>
      </div>
      <div class="sheet-actions"><button class="btn btn-soft" data-action="close-sheet">Got it</button></div>`);
  }

  function resetSheet() {
    openSheet(`<h3>Start over?</h3>
      <p class="sub">This clears the days you've walked, your streak and your start date. It can't be undone.</p>
      <div class="sheet-actions">
        <button class="btn btn-ink" data-action="reset-yes">${ic('refresh')} Reset my journey</button>
        <button class="btn btn-ghost" data-action="close-sheet">Keep my journey</button>
      </div>`);
  }

  /* ---------- lightbox ---------- */
  let lb = null;
  function openLightbox(n, i) {
    const d = byN.get(n); if (!d || !d.gallery.length) return;
    closeLightbox();
    i = clamp(i, 0, d.gallery.length - 1);
    const wrap = document.createElement('div'); wrap.className = 'lightbox'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
    document.body.append(wrap);
    document.body.classList.add('lock');
    lb = { n, i, el: wrap };
    renderLightbox();
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('show')));
  }
  function renderLightbox() {
    if (!lb) return;
    const d = byN.get(lb.n), g = d.gallery[lb.i], total = d.gallery.length;
    lb.el.innerHTML = `
      <div class="lb-top">
        <span class="lb-count">${lb.i + 1} / ${total}</span>
        <button class="orb" data-lb="close" aria-label="Close">${ic('close')}</button>
      </div>
      <div class="lb-media">
        <img src="${g.img}" alt="${esc(g.title)}">
        ${total > 1 ? `<button class="lb-nav prev" data-lb="prev" ${lb.i === 0 ? 'disabled' : ''} aria-label="Previous">${ic('chevL')}</button>
        <button class="lb-nav next" data-lb="next" ${lb.i === total - 1 ? 'disabled' : ''} aria-label="Next">${ic('chevR')}</button>` : ''}
      </div>
      <div class="lb-info">
        <h3>${esc(g.title)}</h3>
        ${g.desc ? `<p>${esc(g.desc)}</p>` : ''}
      </div>`;
  }
  function closeLightbox() {
    if (!lb) return;
    const el = lb.el; lb = null;
    el.classList.remove('show');
    document.body.classList.remove('lock');
    setTimeout(() => el.remove(), 300);
  }
  function stepLightbox(dir) {
    if (!lb) return;
    const d = byN.get(lb.n), ni = lb.i + dir;
    if (ni < 0 || ni >= d.gallery.length) return;
    lb.i = ni; renderLightbox();
  }

  /* ======================================================================
     ACTIONS
     ====================================================================== */
  function beginToday() {
    const fresh = !state.startedAt;
    if (fresh) state.startedAt = dateStr();
    state.welcomed = true; save();
    buzz(12);
    if (fresh) toast('Welcome. Today is Day 1.');
    go(fresh ? '#/day/1' : '#/day/' + todayDay());
  }
  function completeDay(n) {
    if (!byN.get(n).ready) return;
    if (!state.startedAt) { state.startedAt = dateStr(); state.welcomed = true; }
    state.completed[n] = new Date().toISOString(); save();
    buzz(24); celebrate();
    const next = byN.get(n + 1);
    const msg = next && unlocked(next.n) ? `Day ${n} complete — on to Day ${n + 1}` : `Day ${n} complete — well done`;
    toast(msg, 2600);
    render({ keepScroll: true });
    // scroll a bit to reveal the "complete" block smoothly
    setTimeout(() => { const el = $('.day-complete'); if (el && el.getBoundingClientRect().bottom > innerHeight) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); }, 60);
  }
  function celebrate() {
    if (reduceMotion) return;
    const box = document.createElement('div'); box.className = 'confetti';
    const cx = innerWidth / 2, cy = innerHeight * 0.56;
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('i');
      const ang = Math.random() * Math.PI * 2, dist = 90 + Math.random() * 180;
      s.style.left = cx + 'px'; s.style.top = cy + 'px';
      s.style.background = ['#D8A23F', '#EBC57E', '#B87A1B', '#F3E2BC'][i % 4];
      s.style.setProperty('--dx', Math.cos(ang) * dist + 'px');
      s.style.setProperty('--dy', (Math.sin(ang) * dist - 40) + 'px');
      s.style.setProperty('--rot', (Math.random() * 360 - 180) + 'deg');
      s.style.borderRadius = i % 3 === 0 ? '50%' : '2px';
      s.style.animationDelay = (Math.random() * 0.08) + 's';
      box.append(s);
    }
    document.body.append(box);
    setTimeout(() => box.remove(), 1900);
  }
  async function shareDay(n) {
    const d = byN.get(n);
    const url = location.href;
    const data = { title: `Day ${n} · ${d.title}`, text: `The Jesus Journey — Day ${n}: ${d.title}`, url };
    try {
      if (navigator.share) { await navigator.share(data); return; }
      await navigator.clipboard.writeText(url); toast('Link copied');
    } catch (e) { if (e && e.name !== 'AbortError') { try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch (er) {} } }
  }
  function setFreeMode() {
    state.pacing = 'free'; if (!state.startedAt) state.startedAt = dateStr(); state.welcomed = true; save();
    toast('Free exploration is on — every day is open');
    render({ keepScroll: true });
  }

  /* ---------- install ---------- */
  let deferredPrompt = null;
  const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function promptInstall() {
    if (!deferredPrompt) { installSheet(); return; }
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(choice => {
      if (choice && choice.outcome === 'accepted') { state.installed = true; save(); toast('Installed — welcome home'); }
      deferredPrompt = null;
      render({ keepScroll: true });
    }).catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferredPrompt = e;
    if (routeName() === 'today') render({ keepScroll: true });
  });
  window.addEventListener('appinstalled', () => { state.installed = true; deferredPrompt = null; save(); toast('The journey is on your home screen'); render({ keepScroll: true }); });

  /* ======================================================================
     ROUTER
     ====================================================================== */
  function routeName() {
    const h = location.hash.replace(/^#\/?/, '');
    const seg = h.split('/').filter(Boolean);
    return seg[0] || '';
  }
  function parseRoute() {
    const h = location.hash.replace(/^#\/?/, '');
    const seg = h.split('/').filter(Boolean);
    const name = seg[0] || '';
    if (name === 'day') return { name: 'day', n: parseInt(seg[1], 10) || 1 };
    if (['today', 'journey', 'map', 'you', 'welcome'].includes(name)) return { name };
    return { name: '' };
  }
  function go(hash) {
    if (location.hash === hash) { render(); return; }
    location.hash = hash;
  }

  let firstRender = true;
  function render(opts = {}) {
    const r = parseRoute();
    const view = $('#view');
    const y = opts.keepScroll ? window.scrollY : 0;

    // default route
    if (!r.name) {
      const dest = state.welcomed || state.startedAt ? '#/today' : '#/welcome';
      history.replaceState(null, '', dest);
      return render(opts);
    }

    document.body.classList.toggle('day-page', r.name === 'day');
    document.body.classList.toggle('welcome-page', r.name === 'welcome');
    renderTabs();
    markTab(r.name);

    let html = '';
    if (r.name === 'welcome') html = viewWelcome();
    else if (r.name === 'today') html = viewToday();
    else if (r.name === 'journey') html = viewJourney();
    else if (r.name === 'map') html = viewMap();
    else if (r.name === 'you') html = viewYou();
    else if (r.name === 'day') html = viewDay(r.n);

    view.innerHTML = html;
    window.scrollTo(0, y);
    ui.lastRoute = r.name + (r.n ? ':' + r.n : '');

    afterRender(r);
  }

  function afterRender(r) {
    // reveal on scroll
    const rvs = $$('#view .rv');
    if (reduceMotion || !('IntersectionObserver' in window)) { rvs.forEach(el => el.classList.add('in')); }
    else {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
      rvs.forEach(el => io.observe(el));
      // anything already in view gets revealed immediately
      rvs.forEach(el => { const b = el.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) { el.classList.add('in'); io.unobserve(el); } });
    }
    syncTracks();

    if (r.name === 'day') setupDayScroll();
    if (r.name === 'map' || (r.name === 'today' && false)) {}
  }

  let dayScrollBound = false;
  let dayRefs = { hero: null, media: null, nav: null };
  function onDayScroll() {
    const { hero, media, nav } = dayRefs;
    const y = window.scrollY;
    if (nav) nav.classList.toggle('solid', y > 120);
    const h = hero ? hero.offsetHeight : 0;
    if (media && !reduceMotion && y < h + 40) media.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0) scale(1.06)`;
  }
  function setupDayScroll() {
    dayRefs = { hero: $('#hero'), media: $('#heroMedia'), nav: $('#daynav') };
    if (!dayScrollBound) {
      window.addEventListener('scroll', () => requestAnimationFrame(onDayScroll), { passive: true });
      dayScrollBound = true;
    }
    onDayScroll();
  }

  /* ---------- global events ---------- */
  function bindEvents() {
    document.addEventListener('click', e => {
      const act = e.target.closest('[data-action]');
      if (act) {
        const a = act.dataset.action;
        if (a === 'begin-today') { e.preventDefault(); beginToday(); return; }
        if (a === 'pick-date') { e.preventDefault(); pickDateSheet(); return; }
        if (a === 'close-sheet') { e.preventDefault(); closeSheet(); return; }
        if (a === 'toggle-pacing') {
          state.pacing = state.pacing === 'daily' ? 'free' : 'daily'; save(); buzz(8);
          toast(state.pacing === 'daily' ? 'One day at a time is on' : 'Free exploration is on');
          render({ keepScroll: true }); return;
        }
        if (a === 'theme') {
          state.theme = act.dataset.themeVal; save(); applyTheme(); render({ keepScroll: true }); return;
        }
        if (a === 'install') { e.preventDefault(); promptInstall(); return; }
        if (a === 'reset') { resetSheet(); return; }
        if (a === 'reset-yes') {
          const theme = state.theme; state = { ...DEFAULTS, theme };
          save(); closeSheet(); toast('A fresh start'); go('#/welcome'); render(); return;
        }
        if (a === 'share-day') { shareDay(+act.dataset.n); return; }
        if (a === 'play') { playTrack(+act.dataset.n, act.dataset.kind); return; }
        if (a === 'complete') { completeDay(+act.dataset.n); return; }
        if (a === 'free-mode') { setFreeMode(); return; }
        if (a === 'gallery') { openLightbox(+act.dataset.n, +act.dataset.i); return; }
        if (a === 'video') { playVideo(act); return; }
        if (a === 'back') {
          e.preventDefault();
          if (history.length > 1 && ui.lastRoute.startsWith('day')) { history.back(); } else go('#/journey');
          return;
        }
      }
      // map pins
      const pin = e.target.closest('.mp-pin[data-day]');
      if (pin) {
        const n = +pin.dataset.day;
        if (ui.mapSel === n) { go('#/day/' + n); return; }
        ui.mapSel = n; buzz(6); render({ keepScroll: true });
        return;
      }
      // lightbox controls
      const lbtn = e.target.closest('[data-lb]');
      if (lbtn && lb) {
        const k = lbtn.dataset.lb;
        if (k === 'close') closeLightbox();
        if (k === 'prev') stepLightbox(-1);
        if (k === 'next') stepLightbox(1);
        return;
      }
      if (lb && e.target === lb.el.querySelector('.lb-media')) closeLightbox();
    });

    document.addEventListener('keydown', e => {
      if (lb) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') stepLightbox(-1);
        if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (e.key === 'Escape' && sheetEls.length) { closeSheet(); return; }
      const pin = e.target.closest && e.target.closest('.mp-pin[data-day]');
      if (pin && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ui.mapSel = +pin.dataset.day; render({ keepScroll: true }); }
      const vid = e.target.closest && e.target.closest('[data-action="video"]');
      if (vid && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); playVideo(vid); }
    });

    // lightbox swipe
    let sx = 0, sy = 0, tracking = false;
    document.addEventListener('touchstart', e => {
      if (!lb) return; const t = e.touches[0]; sx = t.clientX; sy = t.clientY; tracking = true;
    }, { passive: true });
    document.addEventListener('touchend', e => {
      if (!lb || !tracking) return; tracking = false;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) stepLightbox(dx < 0 ? 1 : -1);
      else if (dy > 80 && Math.abs(dy) > Math.abs(dx)) closeLightbox();
    }, { passive: true });

    window.addEventListener('hashchange', () => {
      if (document.startViewTransition && !reduceMotion) {
        try { document.startViewTransition(() => render()); return; } catch (e) {}
      }
      render();
    });
  }

  function playVideo(card) {
    const src = card.dataset.src;
    if (!src || card.querySelector('iframe') || card.classList.contains('loading')) return;
    if (navigator.onLine === false) {
      toast('Videos need a connection — the readings, audio and photos work offline');
      return;
    }
    const iframe = document.createElement('iframe');
    iframe.src = src + '?autoplay=true&loop=false&muted=false&preload=true&responsive=true';
    iframe.setAttribute('allow', 'accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;fullscreen');
    iframe.setAttribute('allowfullscreen', 'true');
    iframe.setAttribute('title', 'Journey video');
    card.classList.add('loading');
    const fail = () => {
      clearTimeout(timer);
      card.classList.remove('loading');
      iframe.remove();
      toast("The video couldn't load — check your connection and tap to try again");
    };
    const timer = setTimeout(fail, 10000);
    iframe.addEventListener('load', () => { clearTimeout(timer); card.classList.remove('loading'); });
    iframe.addEventListener('error', fail);
    card.append(iframe);
  }

  /* ---------- PWA ---------- */
  function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').then(reg => {
          reg.addEventListener('updatefound', () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener('statechange', () => {
              if (nw.state === 'installed' && navigator.serviceWorker.controller) toast('A new version is ready — reopen to refresh', 3600);
            });
          });
        }).catch(() => {});
      });
      let refreshing = false;
      navigator.serviceWorker.addEventListener && navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return; refreshing = true;
      });
    }
  }

  /* ---------- boot ---------- */
  function boot() {
    applyTheme();
    renderTabs();
    bindEvents();
    initPlayer();
    setupPWA();
    render();
    if (state.welcomed && !state.startedAt && routeName() === 'welcome' && false) {}
  }
  boot();
})();
