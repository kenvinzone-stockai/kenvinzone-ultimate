/* =====================================================================
   KZ AURORA PRO x BABYBUMP ULTIMATE — INTERACTIVE ENGINE
   ===================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;

  /* ---------- 1. Theme Sync (.kenvinzone.com) ---------- */
  const themeBtn = document.getElementById('kzTheme');
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', root.dataset.theme === 'light' ? 'true' : 'false');
    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('kz-theme', next); } catch (_) {}
      try { document.cookie = 'kz-theme=' + next + ';path=/;domain=.kenvinzone.com;max-age=31536000;SameSite=Lax'; } catch (_) {}
      themeBtn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
      window.dispatchEvent(new CustomEvent('ult:theme'));
    });
  }

  /* ---------- 2. Mobile Menu ---------- */
  const menuBtn = document.getElementById('kzMenu');
  const navEl = document.getElementById('kzNav');
  if (menuBtn && navEl) {
    menuBtn.addEventListener('click', () => {
      const open = navEl.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navEl.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        navEl.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- 3. Bilingual Engine (VI / EN) ---------- */
  const EN_UI = {
    'nav.fusion': 'Dual Fusion',
    'nav.presets': '4 Presets',
    'nav.config': 'Config Lab',
    'nav.compare': 'Compare',
    'nav.pricing': 'Pricing',
    'nav.faq': 'FAQ',
    'nav.guide': 'User Guide',
    'nav.back': '← Ultimate Home',
    'nav.cta': '3-Day Free Trial',
    'hero.badge': 'FLAGSHIP COMMERCIAL V1.0 · 1 SCRIPT = 2 FULL SYSTEMS',
    'hero.title': 'The Ultimate Fusion of <span class="grad-gold">AURORA PRO</span> × <span class="grad-em">BABYBUMP CLOUD</span>',
    'hero.sub': '<strong>One single TradingView Invite-only script</strong> uniting Institutional Trend &amp; SMC (<strong>Order Block, FVG, 1st/2nd Break, SUNNY, Pullback, Family Score V11</strong>) with Pro Scalper <strong>DUAL-1234</strong> (<strong>Kumo Cloud, Storm Filter ⛈, 4-Setup Scaling &amp; Guard Line T-SL2</strong>).',
    'hero.c1': '👑 4 Master Presets',
    'hero.c2': '⛈ Kumo Storm Filter',
    'hero.c3': '⚡ Break + SUNNY + SMC',
    'hero.c4': '①②③④ DUAL-1234 Scalper',
    'hero.cta1': 'Claim 3-Day Free Trial →',
    'hero.cta2': 'Configure Your Preset ↓',
    'hero.t1': '✓ Bar-Close Confirmed (No-Repaint)',
    'hero.t2': '✓ Works on TradingView Basic (1 Slot)',
    'hero.t3': '✓ V16 JSON Webhook Ready',
    's1.eyebrow': '01 · Two Legends, One Unified Engine',
    's1.title': 'Why Trade With Two Conflicting Scripts When ULTIMATE Synchronizes Both?',
    's1.sub': 'AURORA PRO defines macro structure, institutional SMC zones, and Family Score V11. BABYBUMP CLOUD protects you from choppy sideways storms and scales up to 4 independent positions with dual trailing stops.',
    's2.eyebrow': '02 · 4 Master Strategy Presets',
    's2.title': 'Switch Trading Styles With a Single Dropdown',
    's2.sub': 'Run the full Commercial Fusion, isolate BabyBump Scalper for M1–M15, switch to Aurora Trend Master for Swing/Intraday, or customize every module freely.',
    's3.eyebrow': '03 · Interactive Preset Configurator',
    's3.title': 'Find Your Exact ULTIMATE Settings in 5 Seconds',
    's3.sub': 'Pick your market and trading style below to get the recommended Master Strategy, Market Preset (including Auto-Futures CFD Volume mapping), and Stop Management.',
    'cfg.mktLbl': '1. Select Your Primary Market',
    'cfg.styLbl': '2. Select Your Trading Style',
    'cfg.outTitle': 'Recommended ULTIMATE Configuration',
    's4.eyebrow': '04 · Ecosystem Comparison',
    's4.title': 'Compare Standard vs AURORA Pro vs BabyBump vs 👑 ULTIMATE',
    's4.sub': 'ULTIMATE combines every engine from AURORA PRO V15.4 and BABYBUMP V1.6 inside a single TradingView indicator slot.',
    's5.eyebrow': '05 · Flagship Access Plans',
    's5.title': 'Simple Transparent Access — Manual Renewal, Zero Auto-Billing',
    's5.sub': 'Start with a 3-day free trial on your own TradingView chart before choosing a membership plan.',
    's6.eyebrow': '06 · Frequently Asked Questions',
    's6.title': 'Everything You Need to Know About ULTIMATE V1.0',
    'ft.desc': 'Technical analysis &amp; trading intelligence indicator on TradingView — not investment advice. Financial trading carries risk of capital loss.'
  };

  let currentLang = (() => {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'vi') return q;
      const c = (document.cookie.match(/(?:^|; )kz-lang=(en|vi)/) || [])[1];
      if (c) return c;
      const s = localStorage.getItem('kz-lang');
      if (s === 'en' || s === 'vi') return s;
    } catch (_) {}
    return 'vi';
  })();

  const viCache = new Map();
  const langBtn = document.getElementById('kzLang');

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    root.lang = currentLang;
    try { localStorage.setItem('kz-lang', currentLang); } catch (_) {}
    try { document.cookie = 'kz-lang=' + currentLang + ';path=/;domain=.kenvinzone.com;max-age=31536000;SameSite=Lax'; } catch (_) {}

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (!viCache.has(el)) viCache.set(el, el.textContent);
      el.textContent = currentLang === 'en' && EN_UI[k] ? EN_UI[k] : viCache.get(el);
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (!viCache.has(el)) viCache.set(el, el.innerHTML);
      el.innerHTML = currentLang === 'en' && EN_UI[k] ? EN_UI[k] : viCache.get(el);
    });
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? 'VI' : 'EN';
      langBtn.title = currentLang === 'en' ? 'Chuyển sang Tiếng Việt' : 'Switch to English';
    }
    window.dispatchEvent(new CustomEvent('ult:lang'));
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(currentLang === 'en' ? 'vi' : 'en'));
  }
  applyLang(currentLang);

  /* ---------- 4. Hero Canvas: 12 Clean-Wick Candlestick Archetypes + Dual Kumo Cloud ---------- */
  const cvs = document.getElementById('ultCanvas');
  const prefersRed = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (cvs && cvs.getContext) {
    const ctx = cvs.getContext('2d');
    const N = 48;
    const candles = [];
    const arch = [
      { d: 0.085, up: 0.015, dn: 0.020 }, { d: 0.042, up: 0.055, dn: 0.025 },
      { d: -0.018, up: 0.068, dn: 0.014 }, { d: -0.065, up: 0.022, dn: 0.018 },
      { d: 0.008, up: 0.052, dn: 0.056 }, { d: 0.022, up: 0.012, dn: 0.095 },
      { d: 0.098, up: 0.012, dn: 0.010 }, { d: 0.028, up: 0.042, dn: 0.036 },
      { d: -0.044, up: 0.030, dn: 0.022 }, { d: -0.024, up: 0.018, dn: 0.078 },
      { d: 0.072, up: 0.020, dn: 0.016 }, { d: 0.012, up: 0.034, dn: 0.030 }
    ];
    let p = 0.26;
    for (let i = 0; i < N; i++) {
      const a = arch[i % arch.length];
      const o = p;
      let c = o + a.d + Math.sin(i * 1.37) * 0.012;
      if (c > 0.84) { p = 0.34 + ((i * 7) % 10) * 0.014; c = p + a.d * 0.8; }
      else if (c < 0.16) { p = 0.24; c = p + Math.abs(a.d); }
      const tb = Math.max(o, c), bb = Math.min(o, c);
      candles.push({ o, c, h: Math.min(0.95, tb + a.up), l: Math.max(0.05, bb - a.dn), bull: c >= o });
      p = c;
    }

    const drawCleanCandle = (x, bw, yh, yl, bt, bh, fc, wc, sw) => {
      const bb = bt + bh;
      if (yh < bt - 0.5) { ctx.beginPath(); ctx.moveTo(x, yh); ctx.lineTo(x, bt); ctx.strokeStyle = wc; ctx.lineWidth = sw; ctx.stroke(); }
      if (yl > bb + 0.5) { ctx.beginPath(); ctx.moveTo(x, bb); ctx.lineTo(x, yl); ctx.strokeStyle = wc; ctx.lineWidth = sw; ctx.stroke(); }
      ctx.fillStyle = fc;
      ctx.fillRect(x - bw / 2, bt, bw, bh);
      ctx.strokeStyle = wc;
      ctx.lineWidth = 0.9;
      ctx.strokeRect(x - bw / 2, bt, bw, bh);
    };

    let t = 0, vis = true, rafId = null;
    const resize = () => {
      const r = cvs.parentElement.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      if (r.width <= 0 || r.height <= 0) return;
      cvs.width = Math.round(r.width * dpr);
      cvs.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = cvs.clientWidth, h = cvs.clientHeight;
      if (!w || !h) return;
      const light = root.dataset.theme === 'light';
      ctx.clearRect(0, 0, w, h);

      // Perspective 48px coordinate grid
      const gs = 48, sx = (t * 10) % gs;
      ctx.strokeStyle = light ? 'rgba(176,107,0,.065)' : 'rgba(243,190,98,.05)';
      ctx.lineWidth = 1;
      for (let gx = -gs; gx < w + gs * 2; gx += gs) {
        ctx.beginPath(); ctx.moveTo(gx - sx, -40); ctx.lineTo(gx - sx - 24, h + 40); ctx.stroke();
      }
      for (let gy = 0; gy < h + gs; gy += gs) {
        ctx.beginPath(); ctx.moveTo(-40, gy); ctx.lineTo(w + 40, gy); ctx.stroke();
      }

      // Subtle watermark
      ctx.font = "800 " + Math.max(24, Math.min(46, Math.round(w * 0.031))) + "px 'JetBrains Mono', monospace";
      ctx.fillStyle = light ? 'rgba(176,107,0,.05)' : 'rgba(243,190,98,.05)';
      ctx.fillText('AURORA PRO × BABYBUMP ULTIMATE', w * 0.36 - ((t * 5) % 95), 78);

      // Top panoramic clean-wick candlestick horizon
      const sp = Math.max(22, w / 42), lw = N * sp, sh = (t * 20) % lw;
      const tY = 12, tH = Math.min(155, h * 0.28);
      for (let ps = 0; ps < 2; ps++) {
        for (let i = 0; i < N; i++) {
          const c = candles[i], x = i * sp - sh + ps * lw;
          if (x < -sp || x > w + sp) continue;
          const yo = tY + (1 - c.o) * tH, yc = tY + (1 - c.c) * tH;
          const yh = tY + (1 - c.h) * tH, yl = tY + (1 - c.l) * tH;
          const bt = Math.min(yo, yc), bh = Math.max(2.5, Math.abs(yc - yo)), bw = Math.max(7, sp * 0.48);
          const isGold = i % 3 === 0;
          const fc = c.bull
            ? (light ? (isGold ? 'rgba(176,107,0,.24)' : 'rgba(0,155,77,.24)') : (isGold ? 'rgba(243,190,98,.34)' : 'rgba(0,230,118,.34)'))
            : (light ? 'rgba(109,79,208,.16)' : 'rgba(185,168,245,.22)');
          const wc = c.bull
            ? (light ? (isGold ? 'rgba(176,107,0,.36)' : 'rgba(0,155,77,.36)') : (isGold ? 'rgba(243,190,98,.62)' : 'rgba(0,230,118,.58)'))
            : (light ? 'rgba(109,79,208,.24)' : 'rgba(185,168,245,.42)');
          drawCleanCandle(x, bw, yh, yl, bt, bh, fc, wc, 1.4);
        }
      }

      if (w < 820) return;
      const pts = [[0.04, 0.84], [0.18, 0.70], [0.28, 0.75], [0.45, 0.54], [0.57, 0.60], [0.75, 0.34], [0.92, 0.19]];
      const P = pts.map((q, idx) => [q[0] * w, q[1] * h + Math.sin(t * 0.8 + idx * 0.7) * 4]);

      // Dual Kumo cloud band (Storm gray -> Gold/Emerald clear)
      const cg = ctx.createLinearGradient(0, 0, w, 0);
      cg.addColorStop(0, light ? 'rgba(96,107,130,.08)' : 'rgba(138,147,166,.12)');
      cg.addColorStop(0.45, light ? 'rgba(0,155,77,.07)' : 'rgba(0,230,118,.10)');
      cg.addColorStop(1, light ? 'rgba(176,107,0,.07)' : 'rgba(243,190,98,.11)');
      ctx.beginPath();
      P.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1] + 24) : ctx.moveTo(q[0], q[1] + 24)));
      for (let i = P.length - 1; i >= 0; i--) ctx.lineTo(P[i][0], P[i][1] + 64);
      ctx.closePath();
      ctx.fillStyle = cg;
      ctx.fill();

      const lg = ctx.createLinearGradient(0, 0, w, 0);
      lg.addColorStop(0, 'rgba(185,168,245,.30)');
      lg.addColorStop(0.5, light ? 'rgba(0,155,77,.52)' : 'rgba(0,230,118,.78)');
      lg.addColorStop(1, light ? 'rgba(176,107,0,.65)' : 'rgba(243,190,98,.95)');
      ctx.save();
      ctx.shadowColor = light ? 'rgba(176,107,0,.22)' : 'rgba(243,190,98,.58)';
      ctx.shadowBlur = light ? 6 : 16;
      ctx.strokeStyle = lg;
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      P.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
      ctx.stroke();

      const head = P[P.length - 1], prev = P[P.length - 2];
      const ang = Math.atan2(head[1] - prev[1], head[0] - prev[0]), hl = 13;
      ctx.beginPath();
      ctx.moveTo(head[0], head[1]); ctx.lineTo(head[0] - hl * Math.cos(ang - 0.45), head[1] - hl * Math.sin(ang - 0.45));
      ctx.moveTo(head[0], head[1]); ctx.lineTo(head[0] - hl * Math.cos(ang + 0.45), head[1] - hl * Math.sin(ang + 0.45));
      ctx.strokeStyle = light ? 'rgba(176,107,0,.78)' : 'rgba(243,190,98,.95)';
      ctx.stroke();
      ctx.fillStyle = light ? 'rgba(176,107,0,.18)' : 'rgba(243,190,98,.26)';
      ctx.beginPath(); ctx.arc(head[0], head[1], 6 + Math.sin(t * 2.4) * 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      if (!vis) { rafId = null; return; }
      if (!prefersRed) t += 0.016;
      draw();
      if (!prefersRed) rafId = requestAnimationFrame(tick);
    };
    resize();
    window.addEventListener('resize', () => { resize(); draw(); }, { passive: true });
    window.addEventListener('ult:theme', () => requestAnimationFrame(draw));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && !rafId) tick(); }, { threshold: 0.02 }).observe(cvs);
    }
    tick();
  }

  /* ---------- 5. Hero Interactive Fusion Terminal Switcher ---------- */
  const fusionSvg = document.getElementById('fusionSvg');
  const fusionStatus = document.getElementById('fusionStatus');
  const fusionNote = document.getElementById('fusionNote');
  const fusionBtns = document.querySelectorAll('[data-fmode]');
  if (fusionSvg && fusionBtns.length) {
    const MODES = {
      ultimate: {
        status: '👑 ULTIMATE · ALL SETUPS ACTIVE',
        note: 'SMC Sweep + 1st Break + BabyBump ①②③④ + Kumo Storm Filter ⛈ + Entry BG Highlight',
        showSmc: true,
        showBB: true,
        showStorm: true
      },
      aurora: {
        status: '💎 AURORA TREND MASTER · SMC + BREAK',
        note: 'Order Block · FVG · Liquidity Sweep · 1st/2nd Break · SUNNY · Family Score V11',
        showSmc: true,
        showBB: false,
        showStorm: false
      },
      babybump: {
        status: '⚡ BABYBUMP SCALPER · DUAL-1234',
        note: 'Kumo Cloud (T-SL1 ↔ T-SL2) · Vùng Bão ⛈ khóa sideway · Nhồi 4 Setup + Guard Exit ✕',
        showSmc: false,
        showBB: true,
        showStorm: true
      }
    };

    function renderFusion(key) {
      const m = MODES[key] || MODES.ultimate;
      if (fusionStatus) fusionStatus.textContent = m.status;
      if (fusionNote) fusionNote.textContent = m.note;
      fusionBtns.forEach((b) => b.classList.toggle('active', b.dataset.fmode === key));

      const stormBand = m.showStorm
        ? `<rect x="26" y="138" width="136" height="84" rx="8" fill="rgba(138,147,166,0.16)" stroke="rgba(138,147,166,0.45)" stroke-dasharray="4 4"/>
           <text x="40" y="156" fill="#C3CAD7" font-size="10.5" font-family="JetBrains Mono,monospace" font-weight="700">⛈ STORM · NO TRADE</text>`
        : '';
      const smcZone = m.showSmc
        ? `<rect x="176" y="168" width="140" height="36" rx="5" fill="rgba(185,168,245,0.16)" stroke="rgba(185,168,245,0.55)"/>
           <text x="184" y="189" fill="#B9A8F5" font-size="10" font-family="JetBrains Mono,monospace" font-weight="700">OB + FVG · SWEEP</text>`
        : '';
      const entryBg = m.showBB
        ? `<rect x="218" y="18" width="22" height="236" fill="rgba(0,230,118,0.14)"/>
           <rect x="336" y="18" width="22" height="236" fill="rgba(0,230,118,0.12)"/>`
        : '';
      const kumoCloud = m.showStorm || m.showBB
        ? `<path d="M26 226 L160 212 L228 192 L345 148 L475 104 L574 78 L574 114 L475 140 L345 184 L228 220 L160 232 L26 240 Z" fill="rgba(0,230,118,0.14)"/>
           <path d="M26 226 L160 212 L228 192 L345 148 L475 104 L574 78" fill="none" stroke="#FFD54F" stroke-width="1.8" stroke-dasharray="3 4"/>`
        : '';
      const bbBadges = m.showBB
        ? `<rect x="206" y="206" width="46" height="19" rx="4" fill="#00A152"/><text x="229" y="219" text-anchor="middle" fill="#fff" font-size="10" font-family="JetBrains Mono,monospace" font-weight="700">B1·B2</text>
           <rect x="324" y="156" width="46" height="19" rx="4" fill="#00A152"/><text x="347" y="169" text-anchor="middle" fill="#fff" font-size="10" font-family="JetBrains Mono,monospace" font-weight="700">B3·B4</text>`
        : '';
      const aurBadges = m.showSmc
        ? `<rect x="204" y="102" width="76" height="19" rx="4" fill="#B9A8F5"/><text x="242" y="115" text-anchor="middle" fill="#09071A" font-size="9.5" font-family="JetBrains Mono,monospace" font-weight="800">1st BREAK</text>
           <rect x="394" y="64" width="64" height="19" rx="4" fill="#F3BE62"/><text x="426" y="77" text-anchor="middle" fill="#1A1000" font-size="9.5" font-family="JetBrains Mono,monospace" font-weight="800">☀ SUNNY</text>`
        : '';

      fusionSvg.innerHTML = `
        <svg viewBox="0 0 600 270" role="img" aria-label="KZ AURORA PRO x BABYBUMP ULTIMATE chart preview">
          <rect width="600" height="270" rx="10" fill="#060B16"/>
          <g stroke="#14223B" stroke-width="1">
            <line x1="20" y1="50" x2="580" y2="50"/><line x1="20" y1="110" x2="580" y2="110"/>
            <line x1="20" y1="170" x2="580" y2="170"/><line x1="20" y1="230" x2="580" y2="230"/>
          </g>
          ${entryBg}
          ${stormBand}
          ${kumoCloud}
          ${smcZone}
          <!-- T-SL1 Core Trailing -->
          <path d="M26 240 L160 232 L228 220 L345 184 L475 140 L574 114" fill="none" stroke="#00E676" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Clean-Wick Price Candlesticks -->
          <g stroke-width="1.4">
            <line x1="56" y1="162" x2="56" y2="174" stroke="#8A93A6"/><rect x="51" y="174" width="10" height="14" fill="#8A93A6"/><line x1="56" y1="188" x2="56" y2="202" stroke="#8A93A6"/>
            <line x1="94" y1="168" x2="94" y2="178" stroke="#8A93A6"/><rect x="89" y="178" width="10" height="16" fill="#8A93A6"/><line x1="94" y1="194" x2="94" y2="206" stroke="#8A93A6"/>
            <line x1="134" y1="160" x2="134" y2="172" stroke="#8A93A6"/><rect x="129" y="172" width="10" height="14" fill="#8A93A6"/><line x1="134" y1="186" x2="134" y2="198" stroke="#8A93A6"/>
            <line x1="186" y1="172" x2="186" y2="180" stroke="#00E676"/><rect x="181" y="180" width="10" height="12" fill="#00E676"/><line x1="186" y1="192" x2="186" y2="212" stroke="#00E676"/>
            <line x1="229" y1="132" x2="229" y2="142" stroke="#00E676"/><rect x="223" y="142" width="12" height="38" fill="#00E676"/><line x1="229" y1="180" x2="229" y2="190" stroke="#00E676"/>
            <line x1="274" y1="118" x2="274" y2="128" stroke="#00E676"/><rect x="268" y="128" width="12" height="26" fill="#00E676"/><line x1="274" y1="154" x2="274" y2="164" stroke="#00E676"/>
            <line x1="308" y1="126" x2="308" y2="134" stroke="#FF4D6A"/><rect x="303" y="134" width="10" height="14" fill="#FF4D6A"/><line x1="308" y1="148" x2="308" y2="160" stroke="#FF4D6A"/>
            <line x1="347" y1="100" x2="347" y2="108" stroke="#00E676"/><rect x="341" y="108" width="12" height="32" fill="#00E676"/><line x1="347" y1="140" x2="347" y2="148" stroke="#00E676"/>
            <line x1="392" y1="88" x2="392" y2="96" stroke="#00E676"/><rect x="386" y="96" width="12" height="24" fill="#00E676"/><line x1="392" y1="120" x2="392" y2="128" stroke="#00E676"/>
            <line x1="436" y1="68" x2="436" y2="78" stroke="#00E676"/><rect x="430" y="78" width="12" height="28" fill="#00E676"/><line x1="436" y1="106" x2="436" y2="114" stroke="#00E676"/>
            <line x1="484" y1="46" x2="484" y2="56" stroke="#00E676"/><rect x="478" y="56" width="12" height="30" fill="#00E676"/><line x1="484" y1="86" x2="484" y2="94" stroke="#00E676"/>
            <line x1="534" y1="36" x2="534" y2="44" stroke="#F3BE62"/><rect x="528" y="44" width="12" height="20" fill="#F3BE62"/><line x1="534" y1="64" x2="534" y2="74" stroke="#F3BE62"/>
          </g>
          ${bbBadges}
          ${aurBadges}
          <!-- TP1 +1R & Score HUD badge -->
          <rect x="442" y="14" width="142" height="24" rx="6" fill="rgba(13,25,46,0.92)" stroke="rgba(243,190,98,0.45)"/>
          <text x="513" y="30" text-anchor="middle" fill="#F3BE62" font-size="10" font-family="JetBrains Mono,monospace" font-weight="700">FAMILY SCORE: 86/100 (A)</text>
        </svg>`;
    }

    fusionBtns.forEach((b) => b.addEventListener('click', () => renderFusion(b.dataset.fmode)));
    renderFusion('ultimate');
  }

  /* ---------- 6. Interactive Preset Configurator ---------- */
  const cfgOut = document.getElementById('cfgOut');
  if (cfgOut) {
    let mkt = 'cfd', sty = 'prop';
    const MKT_MAP = {
      cfd: { preset: 'CFD MODE (Auto Futures Volume: GC1!/NQ1!/ES1!)', dir: 'Long & Short', ses: 'Stats only' },
      forex: { preset: 'FOREX MODE (Tick RVOL + Session Score)', dir: 'Long & Short', ses: 'Score (London/NY Overlap +10)' },
      crypto: { preset: 'CRYPTO MODE (Exchange Volume + Open Interest)', dir: 'Long & Short', ses: 'Stats only (24/7)' },
      stock: { preset: 'STOCK MODE (Long only · Full RVOL/VWAP/CMF/Delta)', dir: 'Long only', ses: 'Off' }
    };
    const STY_MAP = {
      prop: { strat: 'ULTIMATE COMMERCIAL (All Setups)', style: 'Prop Firm (bảo toàn vốn)', filter: 'Strict / Core parity', stop: 'Bật T-SL2 Guard Exit + Storm Filter ⛈ + Chốt 60% @1R' },
      scalp: { strat: 'BABYBUMP SCALPER (Setup 1–4 + Dual Cloud)', style: 'Scalping (M1–M15)', filter: 'Core parity (recommended)', stop: 'Loại 2 Nhồi 4 lệnh + T-SL2 cắt lỗ sớm' },
      intraday: { strat: 'ULTIMATE COMMERCIAL (All Setups)', style: 'Intraday (M15–H1)', filter: 'Balanced', stop: 'Kết hợp 1st/2nd Break + SMC + BabyBump Kumo' },
      swing: { strat: 'AURORA TREND MASTER (Break + SUNNY + SMC)', style: 'Swing (H4–D1)', filter: 'Core parity (recommended)', stop: 'Gồng Runner theo T-SL1 gốc (tắt T-SL2 Exit)' }
    };

    function renderCfg() {
      const m = MKT_MAP[mkt], s = STY_MAP[sty];
      cfgOut.innerHTML = `
        <div class="cfg-kv"><span>Master Strategy</span><strong style="color:var(--kz-gold)">${s.strat}</strong></div>
        <div class="cfg-kv"><span>Market Preset</span><strong style="color:var(--kz-cyan)">${m.preset}</strong></div>
        <div class="cfg-kv"><span>Direction</span><strong class="mono">${m.dir}</strong></div>
        <div class="cfg-kv"><span>Trading Style</span><strong>${s.style}</strong></div>
        <div class="cfg-kv"><span>Entry Filter Profile</span><strong class="mono">${s.filter}</strong></div>
        <div class="cfg-kv"><span>Session Engine V12</span><strong>${m.ses}</strong></div>
        <div class="cfg-kv"><span>Quản lý Stop &amp; Mây</span><strong style="color:var(--kz-emerald)">${s.stop}</strong></div>`;
    }

    document.querySelectorAll('[data-cfg-mkt]').forEach((b) => b.addEventListener('click', () => {
      mkt = b.dataset.cfgMkt;
      document.querySelectorAll('[data-cfg-mkt]').forEach((x) => x.classList.toggle('active', x === b));
      renderCfg();
    }));
    document.querySelectorAll('[data-cfg-sty]').forEach((b) => b.addEventListener('click', () => {
      sty = b.dataset.cfgSty;
      document.querySelectorAll('[data-cfg-sty]').forEach((x) => x.classList.toggle('active', x === b));
      renderCfg();
    }));
    renderCfg();
  }

  /* ---------- 7. Register Modal (KenvinZone Apps Script + Telegram Fallback) ---------- */
  const KZ_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw2o1gP0WjUt8dPOT6O4TGRe5O6s2qmr37dL5Slr3xzx5b29YxWXPcLPlZuXiAaIIcTxw/exec';
  const modal = document.getElementById('regModal');
  if (modal) {
    const $ = (id) => document.getElementById(id);
    let opened = Date.now(), payload = '';
    const open = (plan) => {
      opened = Date.now();
      if (plan && $('fPlan')) $('fPlan').value = plan;
      $('fForm').hidden = false; $('fDone').hidden = true; $('fErr').hidden = true;
      modal.hidden = false; document.body.classList.add('modal-open');
      setTimeout(() => $('fTv') && $('fTv').focus(), 40);
    };
    const close = () => { modal.hidden = true; document.body.classList.remove('modal-open'); };
    document.querySelectorAll('[data-plan]').forEach((b) => b.addEventListener('click', () => open(b.dataset.plan)));
    if ($('fClose')) $('fClose').onclick = close;
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

    $('fForm').addEventListener('submit', async (e) => {
      e.preventDefault(); $('fErr').hidden = true;
      const tv = $('fTv').value.trim().replace(/^@/, '');
      const contact = $('fContact').value.trim();
      const email = $('fEmail').value.trim();
      const sel = $('fPlan'), plan = sel.options[sel.selectedIndex].text;
      if (!tv || !contact || !email) { $('fErr').textContent = 'Vui lòng điền đủ TradingView username, liên hệ và email.'; $('fErr').hidden = false; return; }
      if (!/^[A-Za-z0-9_.\-]{2,40}$/.test(tv)) { $('fErr').textContent = 'TradingView username không hợp lệ.'; $('fErr').hidden = false; return; }
      payload = '[ĐĂNG KÝ AURORA PRO x BABYBUMP ULTIMATE]\n• TV ID: ' + tv + '\n• Gói: ' + plan + '\n• Email: ' + email + '\n• Liên hệ: ' + contact;
      $('fPayload').textContent = payload;
      $('fTg').href = 'https://t.me/kenvinhoang?text=' + encodeURIComponent(payload);
      let sent = false;
      const btn = $('fSubmit'), old = btn.textContent;
      if (KZ_FORM_ENDPOINT && Date.now() - opened > 2000) {
        btn.disabled = true; btn.textContent = 'Đang gửi…';
        try {
          const ctrl = new AbortController(), tm = setTimeout(() => ctrl.abort(), 14000);
          const res = await fetch(KZ_FORM_ENDPOINT, {
            method: 'POST', signal: ctrl.signal,
            body: JSON.stringify({ product: 'AURORA_BABYBUMP_ULTIMATE', plan, tv, email, contact, lang: currentLang, page: location.href, website: $('fWeb').value })
          });
          clearTimeout(tm);
          const out = await res.json();
          if (out.ok) sent = true;
        } catch (_) {}
        btn.disabled = false; btn.textContent = old;
      }
      $('fSent').hidden = !sent; $('fManual').hidden = sent; $('fForm').hidden = true; $('fDone').hidden = false;
    });
    if ($('fCopy')) $('fCopy').onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText(payload).then(() => { $('fCopy').textContent = '✓ Đã sao chép'; setTimeout(() => ($('fCopy').textContent = 'Sao chép nội dung'), 2200); });
    };
    if ($('fAgain')) $('fAgain').onclick = () => { $('fForm').hidden = false; $('fDone').hidden = true; };
  }

  /* ---------- 8. Copy JSON on huong-dan.html ---------- */
  const copyJson = document.getElementById('copyJsonBtn'), jsonPre = document.getElementById('jsonAlertSample');
  if (copyJson && jsonPre) {
    copyJson.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(jsonPre.textContent.trim()).then(() => {
          copyJson.textContent = '✓ Đã sao chép JSON';
          setTimeout(() => (copyJson.textContent = '📋 Copy JSON'), 2200);
        });
      }
    });
  }

  /* ---------- 9. Scroll Progress, Fail-Safe Reveal, Cursor Orbs & Holo Tilt ---------- */
  const prog = document.getElementById('ultProgress');
  const revEls = [...document.querySelectorAll('.sec-head, .card, .tbl-wrap, .faq-list details')].filter((e) => !e.closest('.hero') && !e.closest('.modal'));
  const revealVis = () => {
    const vh = innerHeight;
    revEls.forEach((e) => {
      if (!e.classList.contains('in')) {
        const r = e.getBoundingClientRect();
        if (r.top < vh + 140 && r.bottom > -120) e.classList.add('in');
      }
    });
  };
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const dh = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.width = (dh > 0 ? Math.min(100, (scrollY / dh) * 100) : 0) + '%';
      revealVis();
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!prefersRed && 'IntersectionObserver' in window) {
    revEls.forEach((e) => e.classList.add('rv'));
    revealVis();
    root.classList.add('ult-motion');
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '160px 0px 100px 0px', threshold: 0.01 });
    revEls.forEach((e) => { if (!e.classList.contains('in')) io.observe(e); });
    const afterJump = () => { setTimeout(revealVis, 60); setTimeout(revealVis, 300); setTimeout(revealVis, 600); };
    addEventListener('hashchange', afterJump);
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', afterJump));
  }

  const fine = matchMedia('(pointer: fine)').matches;
  if (fine && !prefersRed && innerWidth >= 900) {
    document.querySelectorAll('#hop-nhat, #cau-hinh, #so-sanh, #bang-gia').forEach((sec) => {
      sec.classList.add('kz-orb-host');
      const orb = document.createElement('div');
      orb.className = 'kz-cursor-orb';
      orb.setAttribute('aria-hidden', 'true');
      sec.insertBefore(orb, sec.firstChild);
      let raf = 0, gx = 0, gy = 0;
      sec.addEventListener('pointermove', (e) => {
        const r = sec.getBoundingClientRect();
        gx = e.clientX - r.left; gy = e.clientY - r.top;
        orb.classList.add('is-active');
        if (!raf) raf = requestAnimationFrame(() => {
          orb.style.transform = `translate3d(${(gx - 220).toFixed(1)}px,${(gy - 220).toFixed(1)}px,0)`;
          raf = 0;
        });
      }, { passive: true });
      sec.addEventListener('pointerleave', () => orb.classList.remove('is-active'), { passive: true });
    });

    document.querySelectorAll('.card').forEach((c) => {
      c.classList.add('holo');
      let raf = 0, mx = 0, my = 0;
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        mx = e.clientX - r.left; my = e.clientY - r.top;
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0;
          c.style.setProperty('--mx', mx + 'px');
          c.style.setProperty('--my', my + 'px');
        });
      }, { passive: true });
    });
  }
})();
