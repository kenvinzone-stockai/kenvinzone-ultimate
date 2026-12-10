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
    'hero.badge': 'FLAGSHIP COMMERCIAL V1.3 · 1 SCRIPT = 2 FULL SYSTEMS',
    'hero.title': 'The Ultimate Fusion of <span class="grad-gold">AURORA PRO</span> × <span class="grad-em">BABYBUMP CLOUD</span>',
    'hero.sub': '<strong>One single TradingView Invite-only script</strong> uniting Institutional Trend &amp; SMC (<strong>Order Block, FVG, 1st/2nd Break, SUNNY, Pullback, Family Score V11</strong>) with Pro Scalper <strong>DUAL-1234</strong> (<strong>Kumo Cloud, Storm Filter ⛈, 4-Setup Scaling &amp; Guard Line T-SL2</strong>).',
    'hero.c1': '👑 4 Master Presets',
    'hero.c2': '⛈ Kumo Storm Filter',
    'hero.c3': '⚡ Break + SUNNY + SMC',
    'hero.c4': '①②③④ DUAL-1234 Scalper',
    'hero.cta1': 'Claim 3-Day Free Trial →',
    'hero.cta2': 'Configure Your Preset ↓',
    'hero.tv': 'View on TradingView ↗',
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
    's6.title': 'Everything You Need to Know About ULTIMATE V1.3',
    'cine.eyebrow': '🎬 Cinema Motion Replay · Candle-by-Candle',
    'cine.title': 'Watch Both Engines Work Together in Real Time',
    'cine.sub': 'Press Auto-Play or scrub the timeline to see how ULTIMATE locks out Storm Zones ⛈, sweeps SMC liquidity, illuminates Entry Background Highlight, scales 4 DUAL-1234 positions, and protects capital with T-SL2 Guard.',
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

  // Trang hướng dẫn nạp thêm từ điển EN riêng (assets/guide-en.js)
  if (window.KZ_GUIDE_EN) Object.assign(EN_UI, window.KZ_GUIDE_EN);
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
      fusionBtns.forEach((b) => {
        const on = b.dataset.fmode === key;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
      });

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
    // Bàn phím cho tablist: mũi tên trái/phải, Home/End
    fusionBtns.forEach((b, i) => b.addEventListener('keydown', (e) => {
      const n = fusionBtns.length; let k = -1;
      if (e.key === 'ArrowRight') k = (i + 1) % n; else if (e.key === 'ArrowLeft') k = (i - 1 + n) % n;
      else if (e.key === 'Home') k = 0; else if (e.key === 'End') k = n - 1;
      if (k < 0) return; e.preventDefault(); fusionBtns[k].focus(); renderFusion(fusionBtns[k].dataset.fmode);
    }));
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
            body: JSON.stringify({ product: 'ULTIMATE', plan, tv, email, contact, lang: currentLang, page: location.href, website: $('fWeb').value })
          });
          clearTimeout(tm);
          const out = await res.json();
          if (out.ok) sent = true;
          else if (out.error === 'tv' || out.error === 'email' || out.error === 'rate') {
            const en = currentLang === 'en';
            const msg = {
              tv: en ? 'Invalid TradingView username.' : 'TradingView username không hợp lệ.',
              email: en ? 'Invalid email address.' : 'Email không hợp lệ.',
              rate: en ? 'Too many requests. Please try again in 10 minutes or message us on Telegram.' : 'Bạn đã gửi nhiều lần. Vui lòng thử lại sau 10 phút hoặc nhắn Telegram.'
            }[out.error];
            $('fErr').textContent = msg; $('fErr').hidden = false;
            btn.disabled = false; btn.textContent = old;
            return;
          }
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

    document.querySelectorAll('.card, .price-card').forEach((c) => {
      c.classList.add('holo');
      let raf = 0, mx = 0, my = 0, rx = 0, ry = 0;
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        mx = e.clientX - r.left; my = e.clientY - r.top;
        ry = ((mx / r.width) - 0.5) * 5.5;
        rx = (0.5 - (my / r.height)) * 4.5;
        if (!raf) raf = requestAnimationFrame(() => {
          raf = 0;
          c.classList.add('tilt-on');
          c.style.setProperty('--mx', mx + 'px');
          c.style.setProperty('--my', my + 'px');
          c.style.setProperty('--rx', rx.toFixed(2) + 'deg');
          c.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        });
      }, { passive: true });
      c.addEventListener('pointerleave', () => {
        c.classList.remove('tilt-on');
        c.style.setProperty('--rx', '0deg');
        c.style.setProperty('--ry', '0deg');
      }, { passive: true });
    });
  }

  /* ============================================================
     8. HERO VOLUMETRIC AURORA PARALLAX & SCROLL CRAFT CINEMA DOCK
     ============================================================ */
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => Array.from(p.querySelectorAll(s));
  const auroraLights = $('#ultAuroraLights');
  const dock = $('#ultDock');
  const dockPct = $('#ultDockPct');
  const dockTop = $('#ultDockTop');
  const dockLinks = $$('#ultDockLinks a');
  const dockSections = dockLinks
    .map((a) => ({ a, el: $(a.getAttribute('href')) }))
    .filter((x) => x.el);

  const hideZones = ['#bang-gia', 'footer'].map((s) => $(s)).filter(Boolean);

  const updateScrollCraft = () => {
    const sy = scrollY;
    const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const pct = Math.min(100, Math.max(0, Math.round((sy / maxS) * 100)));

    if (auroraLights && !prefersRed && sy < innerHeight * 1.4) {
      auroraLights.style.transform = `translate3d(0, ${(sy * 0.16).toFixed(1)}px, 0)`;
    }
    if (dockPct) dockPct.textContent = String(pct).padStart(2, '0') + '%';

    if (dock) {
      let shouldHide = sy < 180;
      for (const z of hideZones) {
        const r = z.getBoundingClientRect();
        if (r.top < innerHeight - 60 && r.bottom > 40) { shouldHide = true; break; }
      }
      dock.classList.toggle('hidden', shouldHide);

      let active = dockSections[0];
      for (const item of dockSections) {
        if (item.el.getBoundingClientRect().top <= innerHeight * 0.36) active = item;
      }
      dockSections.forEach((item) => item.a.classList.toggle('on', item === active));
    }
  };
  addEventListener('scroll', updateScrollCraft, { passive: true });
  updateScrollCraft();
  dockTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ============================================================
     9. ANIMATED KPI COUNTERS ON SCROLL
     ============================================================ */
  const cntEls = $$('.cnt[data-to]');
  if (cntEls.length && 'IntersectionObserver' in window && !prefersRed) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.to || '0');
        const suf = el.dataset.suf || '';
        const t0 = performance.now();
        const dur = 850;
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * ease) + suf;
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target + suf;
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.3 });
    cntEls.forEach((el) => cio.observe(el));
  }

  /* ============================================================
     10. KENVIN NEON LIVE VISUAL ENGINE SWITCHER
     ============================================================ */
  const NEON_PALETTES = {
    gold:    { a: '#F3BE62', b: '#00E676', c: '#A78BFA', cloud: 'rgba(0,230,118,0.18)', hl: 'rgba(0,230,118,0.16)' },
    aqua:    { a: '#38BDF8', b: '#2DD4BF', c: '#818CF8', cloud: 'rgba(56,189,248,0.20)', hl: 'rgba(45,212,191,0.18)' },
    violet:  { a: '#C084FC', b: '#F472B6', c: '#38BDF8', cloud: 'rgba(192,132,252,0.20)', hl: 'rgba(244,114,182,0.18)' },
    emerald: { a: '#00E676', b: '#34D399', c: '#FB7185', cloud: 'rgba(0,230,118,0.22)', hl: 'rgba(52,211,153,0.18)' }
  };
  let activeNeon = 'gold';

  /* ============================================================
     11. REMOTION-STYLE INTERACTIVE CINEMA REPLAY ENGINE
     ============================================================ */
  const cineSvg = $('#cineSvg');
  if (cineSvg) {
    const SCENARIOS = {
      A: {
        sym: 'XAUUSD · M5 · ULTIMATE COMMERCIAL V1.3',
        bars: [
          // [open, high, low, close, tsl1, tsl2, storm]
          [42, 46, 39, 43, 38, 45, true],
          [43, 45, 40, 41, 38, 45, true],
          [41, 44, 38, 42, 38, 44, true],
          [42, 44, 34, 41, 37, 43, true],  // SMC Sweep
          [41, 49, 40, 48, 39, 44, false], // 1st Break + B1
          [48, 53, 46, 52, 41, 46, false],
          [52, 55, 48, 50, 43, 47, false],
          [50, 58, 49, 57, 45, 50, false], // B2
          [57, 62, 55, 61, 48, 53, false], // TP1 @1R
          [61, 64, 57, 59, 50, 55, false],
          [59, 68, 58, 67, 53, 58, false], // SUNNY
          [67, 74, 65, 73, 56, 62, false], // B3
          [73, 80, 71, 79, 60, 66, false],
          [79, 85, 76, 83, 64, 71, false],
          [83, 84, 72, 74, 66, 76, false], // Guard cut
          [74, 76, 68, 70, 66, 75, false]
        ],
        ob: { x0: 2, x1: 6, yTop: 43, yBot: 35 },
        steps: [
          {
            bars: 4, status: 'storm', statusTxt: '⛈ VÙNG BÃO · NO TRADE',
            k: 'BƯỚC 1 / 8 · LỌC VÙNG BÃO KUMO',
            t: 'Mây Kumo chuyển xám — Khóa 100% tín hiệu sideway',
            d: 'Giá kẹt giữa 2 đường Trailing T-SL1 & T-SL2. Mây bão tự động kích hoạt nhãn ⛈ NO TRADE, chặn đứng mọi lệnh nhiễu trước khi cá mập quét thanh khoản.',
            fam: 34, bb: 28, r: '0.00R', rPct: 0,
            marks: [{ i: 2, type: 'storm', lbl: '⛈ NO TRADE' }],
            ledger: [{ tag: 'KUMO', act: 'Phát hiện sideway — khóa toàn bộ tín hiệu', r: '0.00R', cls: 'neu' }]
          },
          {
            bars: 5, status: 'clear', statusTxt: '☀ TRỜI QUANG · SMC SWEEP',
            k: 'BƯỚC 2 / 8 · SMC SWEEP + 1ST BREAK + B1',
            t: 'Quét râu Liquidity OB → Nổ 1st BREAK đồng thuận Setup B1',
            d: 'Nến #4 quét râu dưới Order Block rồi rút chân. Nến #5 đóng cửa vượt cả T-SL1 & T-SL2: cột Entry Background Highlight phát sáng, kích hoạt đồng thời AURORA 1st BREAK & BABYBUMP B1.',
            fam: 82, bb: 79, r: '+0.20R', rPct: 12,
            marks: [{ i: 3, type: 'smc', lbl: 'SMC SWEEP' }, { i: 4, type: 'entry', lbl: '⚡ 1st BREAK · B1' }],
            ledger: [
              { tag: 'SMC OB', act: 'Quét thanh khoản đáy vùng cầu H1', r: 'VALID', cls: 'neu' },
              { tag: 'B1 + BRK', act: 'Vào lệnh #1 (SL tại T-SL1 · Guard T-SL2)', r: 'OPEN', cls: 'pos' }
            ]
          },
          {
            bars: 8, status: 'clear', statusTxt: '☀ TRỜI QUANG · PYRAMID #2',
            k: 'BƯỚC 3 / 8 · NHỒI LỆNH SETUP B2',
            t: 'Nhịp hồi nhẹ chạm mây xanh → Nhồi thêm vị thế B2',
            d: 'Giá giữ vững phía trên Mây Kumo xanh và không vi phạm Guard line. Động lượng bật lại kích hoạt Setup B2 (lệnh #2) với SL tự động nâng lên theo đường Trailing.',
            fam: 86, bb: 84, r: '+1.10R', rPct: 24,
            marks: [{ i: 4, type: 'entry', lbl: '⚡ B1' }, { i: 7, type: 'entry', lbl: 'B2 · 84' }],
            ledger: [
              { tag: 'B1 + BRK', act: 'Lệnh #1 đang gồng lãi +0.9R', r: '+0.90R', cls: 'pos' },
              { tag: 'SETUP B2', act: 'Nhồi lệnh #2 thuận Mây Kumo xanh', r: '+0.20R', cls: 'pos' }
            ]
          },
          {
            bars: 9, status: 'clear', statusTxt: '☀ TRỜI QUANG · CHỐT 60% @ +1R',
            k: 'BƯỚC 4 / 8 · KHÓA RỦI RO TỰ ĐỘNG',
            t: 'Chạm mốc +1R → Chốt 60% khối lượng & dời SL về hòa vốn',
            d: 'Hệ thống phát tín hiệu ◆ TP1 cho lệnh #1: thu về 60% lợi nhuận chắc chắn và dời Stop Loss phần 40% runner về hòa vốn (BE). Từ đây lệnh không còn rủi ro mất vốn.',
            fam: 88, bb: 87, r: '+1.85R', rPct: 36,
            marks: [{ i: 4, type: 'entry', lbl: 'B1' }, { i: 7, type: 'entry', lbl: 'B2' }, { i: 8, type: 'tp', lbl: '◆ 60% @1R → BE' }],
            ledger: [
              { tag: 'TP1 B1', act: 'Chốt 60% @ +1R · dời SL về Breakeven', r: '+0.60R', cls: 'pos' },
              { tag: 'B1+B2', act: '40% Runner B1 + Lệnh B2 tiếp tục chạy', r: '+1.25R', cls: 'pos' }
            ]
          },
          {
            bars: 11, status: 'clear', statusTxt: '☀ TRỜI QUANG · AURORA SUNNY',
            k: 'BƯỚC 5 / 8 · TIẾP DIỄN AURORA SUNNY',
            t: 'Bật nến động lượng mạnh — Kích hoạt nhãn ☀ SUNNY',
            d: 'Lõi AURORA PRO V15.4 xác nhận Family Score 91/100 + 8/9 khung MTF đồng thuận tăng, phát tín hiệu ☀ SUNNY gia tăng vị thế #3 giữa sóng chính.',
            fam: 91, bb: 89, r: '+3.10R', rPct: 54,
            marks: [{ i: 4, type: 'entry', lbl: 'B1' }, { i: 7, type: 'entry', lbl: 'B2' }, { i: 8, type: 'tp', lbl: '◆ TP1' }, { i: 10, type: 'sunny', lbl: '☀ SUNNY · 91' }],
            ledger: [
              { tag: 'TP1 B1', act: 'Đã khóa 60% @ +1R + BE', r: '+0.60R', cls: 'pos' },
              { tag: 'TP1 B2', act: 'Chốt 60% lệnh B2 @ +1R → BE', r: '+0.60R', cls: 'pos' },
              { tag: '☀ SUNNY', act: 'Vào lệnh #3 theo xung lực tổ chức', r: '+1.90R', cls: 'pos' }
            ]
          },
          {
            bars: 12, status: 'clear', statusTxt: '☀ TRỜI QUANG · FULL 4 POSITIONS',
            k: 'BƯỚC 6 / 8 · NHỒI ĐỦ 4 NHỊP DUAL-1234',
            t: 'Setup B3 xác nhận — Mở tối đa 4 vị thế có kỷ luật',
            d: 'Cả 4 lệnh đều có SL riêng biệt bám sát đường Trailing. Rủi ro tổng vẫn luôn nằm trong giới hạn vì lệnh #1 & #2 đã về hòa vốn.',
            fam: 93, bb: 92, r: '+4.45R', rPct: 72,
            marks: [{ i: 4, type: 'entry', lbl: 'B1' }, { i: 7, type: 'entry', lbl: 'B2' }, { i: 10, type: 'sunny', lbl: '☀ SUNNY' }, { i: 11, type: 'entry', lbl: 'B3 · 92' }],
            ledger: [
              { tag: 'B1+B2', act: 'Runner 40% gồng trọn xu hướng', r: '+2.35R', cls: 'pos' },
              { tag: '☀ SUNNY', act: 'Chốt 60% @ +1R → BE', r: '+1.20R', cls: 'pos' },
              { tag: 'SETUP B3', act: 'Lệnh #4 bứt phá đỉnh mới', r: '+0.90R', cls: 'pos' }
            ]
          },
          {
            bars: 14, status: 'clear', statusTxt: '☀ TRỜI QUANG · RUNNER TRAILING',
            k: 'BƯỚC 7 / 8 · GỒNG SÓNG BÁM T-SL2',
            t: 'T-SL1 & Guard line T-SL2 đồng loạt dâng cao khóa lãi',
            d: 'Mây Kumo mở rộng cực đại, 2 đường Trailing tự động nâng sàn bảo vệ lên sát chân nến tăng — bảo toàn hơn 80% lợi nhuận mở của cả chuỗi 4 lệnh.',
            fam: 90, bb: 88, r: '+6.95R', rPct: 96,
            marks: [{ i: 4, type: 'entry', lbl: 'B1' }, { i: 7, type: 'entry', lbl: 'B2' }, { i: 10, type: 'sunny', lbl: '☀ SUNNY' }, { i: 11, type: 'entry', lbl: 'B3' }],
            ledger: [
              { tag: '4 LỆNH', act: 'Tất cả vị thế đang có SL dương khóa lãi', r: '+6.95R', cls: 'pos' },
              { tag: 'JSON V16', act: 'Bắn webhook UPDATE_STOP liên tục', r: 'SYNCED', cls: 'neu' }
            ]
          },
          {
            bars: 16, status: 'exit', statusTxt: '✕ GUARD EXIT · KHÓA +6.40R',
            k: 'BƯỚC 8 / 8 · THOÁT TOÀN BỘ TẠI GUARD LINE',
            t: 'Nến đóng cắt ngược T-SL2 → Thoát sạch 4 lệnh, khóa +6.40R',
            d: 'Ngay khi nến #15 đóng cửa dưới đường nét chấm T-SL2, hệ thống phát dấu ✕ GUARD EXIT và bắn JSON CLOSE đóng toàn bộ chuỗi lệnh trước khi giá rơi sâu về T-SL1.',
            fam: 61, bb: 52, r: '+6.40R', rPct: 100,
            marks: [{ i: 4, type: 'entry', lbl: 'B1' }, { i: 7, type: 'entry', lbl: 'B2' }, { i: 10, type: 'sunny', lbl: '☀ SUNNY' }, { i: 11, type: 'entry', lbl: 'B3' }, { i: 14, type: 'exit', lbl: '✕ GUARD +6.4R' }],
            ledger: [
              { tag: 'B1 (1st)', act: '60% @+1R + 40% Runner thoát tại T-SL2', r: '+2.30R', cls: 'pos' },
              { tag: 'B2', act: '60% @+1R + 40% Runner thoát tại T-SL2', r: '+1.85R', cls: 'pos' },
              { tag: '☀ SUNNY', act: 'Chốt gọn tại Guard line', r: '+1.40R', cls: 'pos' },
              { tag: 'B3', act: 'Thoát nhanh khi đảo chiều', r: '+0.85R', cls: 'pos' }
            ]
          }
        ]
      },
      B: {
        sym: 'US100 · M1 · T-SL2 GUARD PROTECTION',
        bars: [
          [44, 47, 42, 46, 39, 43, false],
          [46, 51, 45, 50, 40, 45, false],
          [50, 57, 49, 56, 42, 49, false], // Entry B1
          [56, 59, 53, 54, 42, 50, false],
          [54, 55, 47, 48, 42, 50, false], // Guard cut!
          [48, 50, 41, 42, 42, 49, false], // Would hit T-SL1 (-1R)
          [42, 44, 34, 36, 46, 41, false],
          [36, 39, 31, 33, 45, 39, false]
        ],
        ob: null,
        steps: [
          {
            bars: 3, status: 'clear', statusTxt: '☀ TRỜI QUANG · ENTRY B1',
            k: 'BƯỚC 1 / 4 · VÀO LỆNH ĐÚNG QUY TẮC',
            t: 'Bứt phá khỏi Mây Kumo — Mở lệnh B1 với SL tại T-SL1',
            d: 'Nến #3 đóng cửa xanh dứt khoát trên cả 2 đường Trailing. Lệnh B1 mở với rủi ro chuẩn 1R tại đường T-SL1 (xa hơn) và đường bảo vệ Guard line T-SL2 bám sát ngay dưới chân nến.',
            fam: 76, bb: 74, r: '0.00R', rPct: 10,
            marks: [{ i: 2, type: 'entry', lbl: '⚡ B1 ENTRY' }],
            ledger: [{ tag: 'SETUP B1', act: 'Mở lệnh Long · SL gốc T-SL1 (-1.0R)', r: 'OPEN', cls: 'neu' }]
          },
          {
            bars: 4, status: 'clear', statusTxt: '⚠ ĐỘNG LƯỢNG SUY YẾU',
            k: 'BƯỚC 2 / 4 · ÁP LỰC BÁN XUẤT HIỆN',
            t: 'Giá chững lại ngay sau nến Entry — Không nhồi thêm lệnh',
            d: 'Nến #4 tạo râu trên và đóng đỏ. Hệ thống giữ kỷ luật tuyệt đối: không bao giờ trung bình giá lỗ, chờ kiểm tra phản ứng tại đường Guard line T-SL2.',
            fam: 58, bb: 54, r: '-0.12R', rPct: 18,
            marks: [{ i: 2, type: 'entry', lbl: 'B1' }],
            ledger: [{ tag: 'SETUP B1', act: 'Đang theo dõi sát đường Guard T-SL2', r: '-0.12R', cls: 'neg' }]
          },
          {
            bars: 5, status: 'exit', statusTxt: '✕ GUARD EXIT · CẮT SỚM -0.35R',
            k: 'BƯỚC 3 / 4 · T-SL2 CẮT LỖ SỚM',
            t: 'Nến đóng xuyên T-SL2 → Thoát ngay ở -0.35R thay vì -1.0R',
            d: 'Thay vì ngồi nhìn lệnh thua trọn -1.0R ở T-SL1, Guard line phát dấu ✕ đỏ ngay khi nến đóng cắt ngược. Tiết kiệm 65% rủi ro cho tài khoản Prop Firm.',
            fam: 41, bb: 36, r: '-0.35R', rPct: 35,
            marks: [{ i: 2, type: 'entry', lbl: 'B1' }, { i: 4, type: 'exit', lbl: '✕ GUARD -0.35R' }],
            ledger: [{ tag: '✕ GUARD', act: 'Cắt lỗ sớm tại T-SL2 (tiết kiệm 0.65R)', r: '-0.35R', cls: 'neg' }]
          },
          {
            bars: 8, status: 'storm', statusTxt: '🛡 BẢO TOÀN DAILY LOSS',
            k: 'BƯỚC 4 / 4 · GIÁ RƠI THẲNG QUA SL GỐC',
            t: 'Thị trường sập mạnh — Tài khoản đã đứng ngoài an toàn',
            d: 'Chỉ 2 nến sau đó giá đâm thủng T-SL1 và lao dốc. Nhờ Guard line T-SL2, bạn chỉ mất 0.35R nhỏ và còn nguyên tâm lý + hạn mức Daily Loss cho cơ hội tiếp theo.',
            fam: 28, bb: 24, r: '-0.35R', rPct: 35,
            marks: [{ i: 2, type: 'entry', lbl: 'B1' }, { i: 4, type: 'exit', lbl: '✕ GUARD -0.35R' }],
            ledger: [
              { tag: '✕ GUARD', act: 'Đã đóng sớm ở nến #5', r: '-0.35R', cls: 'neg' },
              { tag: 'TIẾT KIỆM', act: 'Tránh được cú sập -1.00R ở T-SL1', r: '+0.65R', cls: 'pos' }
            ]
          }
        ]
      },
      C: {
        sym: 'BTCUSDT · M5 · KUMO STORM LOCKOUT',
        bars: [
          [52, 58, 49, 55, 46, 57, true],
          [55, 57, 47, 49, 46, 57, true],
          [49, 56, 48, 54, 46, 56, true],
          [54, 56, 46, 48, 46, 56, true],
          [48, 55, 47, 53, 46, 55, true],
          [53, 55, 45, 47, 46, 55, true],
          [47, 54, 46, 52, 46, 55, true],
          [52, 54, 46, 49, 46, 55, true]
        ],
        ob: null,
        steps: [
          {
            bars: 3, status: 'storm', statusTxt: '⛈ VÙNG BÃO · NO TRADE',
            k: 'BƯỚC 1 / 4 · NHẬN DIỆN VÙNG NHIỄU',
            t: 'Giá chui vào giữa 2 đường Trailing — Mây chuyển xám',
            d: 'Ngay khi nến giằng co kẹt giữa T-SL1 và T-SL2, Kumo Cloud chuyển sang màu Mây Bão xám. Toàn bộ tín hiệu BUY/SELL của cả AURORA & BABYBUMP lập tức bị khóa.',
            fam: 38, bb: 31, r: '0.00R', rPct: 0,
            marks: [{ i: 1, type: 'storm', lbl: '⛔ KHÓA LỆNH #1' }],
            ledger: [{ tag: '⛈ STORM', act: 'Chặn pha phá vỡ giả #1 trong sideway', r: '0.00R', cls: 'neu' }]
          },
          {
            bars: 5, status: 'storm', statusTxt: '⛈ VÙNG BÃO · CHẶN 2 BẪY',
            k: 'BƯỚC 2 / 4 · TRÁNH OVERTRADE',
            t: 'Hai đầu quét râu liên tục — Hệ thống đứng ngoài 100%',
            d: 'Các chỉ báo thông thường sẽ bắn BUY trên đỉnh và SELL dưới đáy liên tiếp. ULTIMATE giữ nguyên trạng thái ⛈ NO TRADE, bảo vệ bạn khỏi chuỗi thua liên hoàn.',
            fam: 35, bb: 29, r: '0.00R', rPct: 0,
            marks: [{ i: 1, type: 'storm', lbl: '⛔ #1' }, { i: 3, type: 'storm', lbl: '⛔ #2' }],
            ledger: [
              { tag: '⛈ STORM', act: 'Chặn 2 lệnh nhiễu liên tiếp', r: '0.00R', cls: 'neu' },
              { tag: 'DAILY DD', act: 'Hạn mức lỗ ngày giữ nguyên 100%', r: 'SAFE', cls: 'pos' }
            ]
          },
          {
            bars: 7, status: 'storm', statusTxt: '⛈ VÙNG BÃO · CHẶN 3 BẪY',
            k: 'BƯỚC 3 / 4 · BẢO VỆ TÂM LÝ TRADER',
            t: 'Không mất phí sàn, không mất tâm lý trong giờ nghỉ phiên',
            d: 'Màn hình hiển thị rõ ràng nhãn ⛈ NO TRADE kèm vùng nền mờ. Bạn biết chính xác khi nào nên đóng máy chờ phiên London/NY thay vì cố ép lệnh.',
            fam: 32, bb: 27, r: '0.00R', rPct: 0,
            marks: [{ i: 1, type: 'storm', lbl: '⛔ #1' }, { i: 3, type: 'storm', lbl: '⛔ #2' }, { i: 5, type: 'storm', lbl: '⛔ #3' }],
            ledger: [{ tag: '⛈ STORM', act: 'Đã chặn 3 bẫy quét 2 đầu (tiết kiệm ~3R)', r: '0.00R', cls: 'pos' }]
          },
          {
            bars: 8, status: 'storm', statusTxt: '⛈ VÙNG BÃO · 0 LỆNH THUA',
            k: 'BƯỚC 4 / 4 · BẢO TOÀN 100% VỐN',
            t: 'Kết thúc phiên sideway với 0.00R lỗ — Sẵn sàng cho sóng lớn',
            d: 'Trong trading quỹ, "không mất tiền lúc thị trường xấu" chính là bí quyết để pass thử thách. ULTIMATE làm điều đó một cách tự động và nhất quán.',
            fam: 33, bb: 28, r: '0.00R', rPct: 0,
            marks: [{ i: 1, type: 'storm', lbl: '⛔ #1' }, { i: 3, type: 'storm', lbl: '⛔ #2' }, { i: 5, type: 'storm', lbl: '⛔ #3' }, { i: 7, type: 'storm', lbl: '⛈ 0.0R LOST' }],
            ledger: [
              { tag: 'TỔNG KẾT', act: 'Chặn 4 bẫy sideway liên tiếp', r: '0.00R', cls: 'pos' },
              { tag: 'TRẠNG THÁI', act: 'Chờ trời quang ☀ để nổ sóng mới', r: 'READY', cls: 'neu' }
            ]
          }
        ]
      }
    };

    let curSc = 'A';
    let curStep = 0;
    let playTimer = null;

    const cineSym = $('#cineSym');
    const cineStatus = $('#cineStatus');
    const cineK = $('#cineK');
    const cineTitle = $('#cineTitle');
    const cineDesc = $('#cineDesc');
    const cineFam = $('#cineFam');
    const cineFamBar = $('#cineFamBar');
    const cineBb = $('#cineBb');
    const cineBbBar = $('#cineBbBar');
    const cineR = $('#cineR');
    const cineRBar = $('#cineRBar');
    const cineLedger = $('#cineLedger');
    const cineLedgerCnt = $('#cineLedgerCnt');
    const cineBarFill = $('#cineBarFill');
    const cineDots = $('#cineDots');
    const cinePlayBtn = $('#cinePlay');

    const stopPlay = () => {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      if (cinePlayBtn) cinePlayBtn.textContent = '▶ Tự động chạy';
    };

    const renderCinema = () => {
      const sc = SCENARIOS[curSc];
      const st = sc.steps[curStep];
      const pal = NEON_PALETTES[activeNeon] || NEON_PALETTES.gold;
      const totalSteps = sc.steps.length;
      const visibleBars = sc.bars.slice(0, st.bars);

      if (cineSym) cineSym.textContent = sc.sym;
      if (cineStatus) {
        cineStatus.className = 'cinema-status ' + st.status;
        cineStatus.textContent = st.statusTxt;
      }
      if (cineK) cineK.textContent = st.k;
      if (cineTitle) cineTitle.textContent = st.t;
      if (cineDesc) cineDesc.textContent = st.d;
      if (cineFam) cineFam.textContent = st.fam + ' / 100';
      if (cineFamBar) cineFamBar.style.width = st.fam + '%';
      if (cineBb) cineBb.textContent = st.bb + ' / 100';
      if (cineBbBar) cineBbBar.style.width = st.bb + '%';
      if (cineR) {
        cineR.textContent = st.r;
        cineR.style.color = st.r.startsWith('+') ? 'var(--kz-emerald)' : st.r.startsWith('-') ? 'var(--kz-rose)' : 'var(--kz-strong)';
      }
      if (cineRBar) cineRBar.style.width = st.rPct + '%';

      if (cineLedger) {
        cineLedger.innerHTML = st.ledger.map((row) =>
          `<div class="ledger-row"><span class="lr-tag">${row.tag}</span><span class="lr-act">${row.act}</span><span class="lr-r ${row.cls}">${row.r}</span></div>`
        ).join('');
      }
      if (cineLedgerCnt) cineLedgerCnt.textContent = st.ledger.length + ' sự kiện';
      if (cineBarFill) cineBarFill.style.width = (((curStep + 1) / totalSteps) * 100).toFixed(1) + '%';
      const cineBarEl = $('#cineBar');
      if (cineBarEl) { cineBarEl.setAttribute('aria-valuemax', String(totalSteps)); cineBarEl.setAttribute('aria-valuenow', String(curStep + 1)); cineBarEl.setAttribute('aria-valuetext', `Bước ${curStep + 1} / ${totalSteps}`); }

      if (cineDots) {
        cineDots.style.gridTemplateColumns = `repeat(${totalSteps}, 1fr)`;
        cineDots.innerHTML = sc.steps.map((_, idx) =>
          `<button type="button" class="cinema-dot ${idx === curStep ? 'on' : idx < curStep ? 'past' : ''}" data-cstep="${idx}">0${idx + 1}</button>`
        ).join('');
        $$('.cinema-dot', cineDots).forEach((btn) => {
          btn.addEventListener('click', () => {
            stopPlay();
            curStep = parseInt(btn.dataset.cstep, 10) || 0;
            renderCinema();
          });
        });
      }

      // Build Remotion-grade SVG Chart (Clean Split Wicks — NEVER piercing body!)
      const W = 720, H = 330, padL = 28, padR = 24, padT = 32, padB = 28;
      const nSlots = sc.bars.length;
      const stepX = (W - padL - padR) / Math.max(1, nSlots);
      const yMap = (v) => H - padB - ((v - 25) / 68) * (H - padT - padB);
      const xMap = (i) => padL + i * stepX + stepX * 0.5;

      let grid = '';
      for (let g = 0; g < 5; g++) {
        const gy = padT + (g / 4) * (H - padT - padB);
        grid += `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" stroke="rgba(148,163,184,0.09)" stroke-dasharray="3 5"/>`;
      }

      // SMC Order Block zone if present
      let obHtml = '';
      if (sc.ob && st.bars >= sc.ob.x0 + 1) {
        const ox = xMap(sc.ob.x0) - stepX * 0.45;
        const ow = xMap(Math.min(sc.ob.x1, st.bars - 1)) - ox + stepX * 0.45;
        const oy = yMap(sc.ob.yTop);
        const oh = Math.max(12, yMap(sc.ob.yBot) - oy);
        obHtml = `<rect x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" width="${ow.toFixed(1)}" height="${oh.toFixed(1)}" rx="5" fill="rgba(167,139,250,0.16)" stroke="${pal.c}" stroke-opacity="0.55" stroke-dasharray="4 3"/>
                  <text x="${(ox + 6).toFixed(1)}" y="${(oy + 12).toFixed(1)}" fill="${pal.c}" font-size="9.5" font-family="JetBrains Mono" font-weight="700">SMC OB + LIQUIDITY</text>`;
      }

      // Dual Kumo Cloud Polygon + T-SL1 + T-SL2 Guard
      const topPts = visibleBars.map((b, i) => `${xMap(i).toFixed(1)},${yMap(b[5]).toFixed(1)}`);
      const botPts = visibleBars.map((b, i) => `${xMap(i).toFixed(1)},${yMap(b[4]).toFixed(1)}`);
      const polyPts = topPts.concat(botPts.slice().reverse()).join(' ');
      const isAllStorm = visibleBars.every((b) => b[6]);
      const cloudFill = isAllStorm ? 'rgba(148,163,184,0.22)' : pal.cloud;

      // Vertical Entry Background Highlight beams
      let hlHtml = '';
      st.marks.forEach((m) => {
        if (m.i < st.bars && (m.type === 'entry' || m.type === 'sunny')) {
          const mx = xMap(m.i) - stepX * 0.42;
          hlHtml += `<rect x="${mx.toFixed(1)}" y="${padT}" width="${(stepX * 0.84).toFixed(1)}" height="${H - padT - padB}" fill="${m.type === 'sunny' ? 'rgba(243,190,98,0.15)' : pal.hl}"/>`;
        }
      });

      // Clean-Wick Candlesticks (upper wick yHigh -> bodyTop, lower wick bodyBot -> yLow)
      let candlesHtml = '';
      const cw = Math.min(20, Math.max(10, stepX * 0.46));
      visibleBars.forEach((b, i) => {
        const [o, h, l, c, , , isStorm] = b;
        const cx = xMap(i);
        const bull = c >= o;
        const col = isStorm ? '#8A93A6' : (bull ? pal.b : '#FF4D6A');
        const yH = yMap(h), yL = yMap(l), yO = yMap(o), yC = yMap(c);
        const bodyTop = Math.min(yO, yC);
        const bodyBot = Math.max(yO, yC);
        const bodyH = Math.max(2.5, bodyBot - bodyTop);
        const op = isStorm ? 0.58 : 0.94;
        if (yH < bodyTop) {
          candlesHtml += `<line x1="${cx.toFixed(1)}" y1="${yH.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${bodyTop.toFixed(1)}" stroke="${col}" stroke-width="1.6" stroke-opacity="${op}"/>`;
        }
        if (yL > bodyBot) {
          candlesHtml += `<line x1="${cx.toFixed(1)}" y1="${bodyBot.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yL.toFixed(1)}" stroke="${col}" stroke-width="1.6" stroke-opacity="${op}"/>`;
        }
        candlesHtml += `<rect x="${(cx - cw / 2).toFixed(1)}" y="${bodyTop.toFixed(1)}" width="${cw.toFixed(1)}" height="${bodyH.toFixed(1)}" rx="2" fill="${col}" fill-opacity="${op}"/>`;
      });

      // Signal Callout Badges
      let marksHtml = '';
      st.marks.forEach((m) => {
        if (m.i >= st.bars) return;
        const b = sc.bars[m.i];
        const mx = xMap(m.i);
        const isHigh = m.type === 'tp' || m.type === 'exit' || m.type === 'storm';
        const my = isHigh ? yMap(b[1]) - 18 : yMap(b[2]) + 22;
        const bg = m.type === 'exit' ? '#FF4D6A' : m.type === 'storm' ? '#475569' : m.type === 'sunny' ? '#F3BE62' : m.type === 'smc' ? pal.c : pal.b;
        const fg = (m.type === 'exit' || m.type === 'storm') ? '#FFFFFF' : '#08101F';
        const tw = Math.max(54, m.lbl.length * 6.4 + 14);
        const bx = Math.min(W - padR - tw, Math.max(padL, mx - tw / 2));
        marksHtml += `<g>
          <rect x="${bx.toFixed(1)}" y="${(my - 11).toFixed(1)}" width="${tw.toFixed(1)}" height="20" rx="6" fill="${bg}"/>
          <text x="${(bx + tw / 2).toFixed(1)}" y="${(my + 2.5).toFixed(1)}" text-anchor="middle" fill="${fg}" font-size="9.5" font-family="JetBrains Mono" font-weight="800">${m.lbl}</text>
        </g>`;
      });

      cineSvg.innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cinema Motion Replay">
        ${grid}
        ${hlHtml}
        ${obHtml}
        <polygon points="${polyPts}" fill="${cloudFill}"/>
        <polyline points="${botPts.join(' ')}" fill="none" stroke="${isAllStorm ? '#94A3B8' : pal.b}" stroke-width="2.2" stroke-linecap="round"/>
        <polyline points="${topPts.join(' ')}" fill="none" stroke="${isAllStorm ? '#94A3B8' : pal.a}" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round"/>
        ${candlesHtml}
        ${marksHtml}
      </svg>`;
    };

    $$('.cinema-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        stopPlay();
        $$('.cinema-tab').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        curSc = tab.dataset.csc || 'A';
        curStep = 0;
        renderCinema();
      });
    });

    $('#cinePrev')?.addEventListener('click', () => {
      stopPlay();
      curStep = Math.max(0, curStep - 1);
      renderCinema();
    });
    $('#cineNext')?.addEventListener('click', () => {
      stopPlay();
      const maxI = SCENARIOS[curSc].steps.length - 1;
      curStep = curStep < maxI ? curStep + 1 : 0;
      renderCinema();
    });
    $('#cineAll')?.addEventListener('click', () => {
      stopPlay();
      curStep = SCENARIOS[curSc].steps.length - 1;
      renderCinema();
    });
    cinePlayBtn?.addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      const maxI = SCENARIOS[curSc].steps.length - 1;
      if (curStep >= maxI) curStep = 0;
      cinePlayBtn.textContent = '⏸ Tạm dừng';
      renderCinema();
      playTimer = setInterval(() => {
        if (curStep < maxI) { curStep++; renderCinema(); }
        else { stopPlay(); }
      }, 1850);
    });
    // Tua bằng bàn phím: mũi tên, Home/End
    $('#cineBar')?.addEventListener('keydown', (e) => {
      const len = SCENARIOS[curSc].steps.length; let s = curStep;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') s = Math.min(len - 1, s + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') s = Math.max(0, s - 1);
      else if (e.key === 'Home') s = 0; else if (e.key === 'End') s = len - 1; else return;
      e.preventDefault(); stopPlay(); curStep = s; renderCinema();
    });
    $('#cineBar')?.addEventListener('click', (e) => {
      stopPlay();
      const r = e.currentTarget.getBoundingClientRect();
      const frac = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const len = SCENARIOS[curSc].steps.length;
      curStep = Math.min(len - 1, Math.floor(frac * len));
      renderCinema();
    });

    // Kenvin Neon Live Palette Switcher
    $$('[data-neon-pick]').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeNeon = chip.dataset.neonPick || 'gold';
        if (activeNeon === 'gold') delete root.dataset.neon;
        else root.dataset.neon = activeNeon;
        $$('[data-neon-pick]').forEach((c) => c.classList.toggle('active', c === chip));
        renderCinema();
      });
    });

    renderCinema();
  }
})();
