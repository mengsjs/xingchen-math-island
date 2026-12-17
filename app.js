/* 星辰数学岛 · 游戏引擎（20关 + 终局大考） */
(function () {
  'use strict';

  const XC = window.XC;
  const UNITS = XC.UNITS;
  const LEVELS = XC.LEVELS;
  const LEVEL_MAP = XC.LEVEL_MAP;
  const LEVEL_TOTAL = XC.LEVELS.length;
const STAR_TOTAL = XC.LEVELS.length * 3;
  const LS_KEY = 'xingchen_math_island_v2';
  const DEFAULT_PIN = '2026';

  const A = {
    kids: 'assets/kids.png',
    isle: 'assets/isle.png',
    designer: 'assets/designer.png',
    medal: 'assets/medal.png',
    qr: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlgAAAJYAQMAAACEqAqfAAAABlBMVEX///8AAABVwtN+AAAACXBIWXMAAA7EAAAOxAGVKw4bAAACwklEQVR4nO3cMXKzMBCGYTIuXPoIPgpHw0fjKBzBJQVj/UG7Wq0ETib5wUOS92sSg/QolSSvIE1DCCHkj+QSqgzz1S6MZTO7Pa12umNhYWFh7WI9XJe32TrNd0fpH2+epUNu+G6VA2FhYWFh7Wa10vguVjPP9zHxd38zz/dNc5XrIxYWFhbWC6083w/Sf7SGGiwsLCys32DFnKV5vDm6Gsx7blhYWFhYL7Qsab6/iRXjB+rl5pfqOVhYWFhY37eqeMvP95VVBgsLCwvr6NaHucrCcnbNo/WdYGFhYWF92fJTtx59pvgyi30ROKmrC0PvvghgYWFhYW1sNbLVPpfTeCf99WY1qO3JJ22d9+RYWFhYWEe1Fk0Gs+ZPaX/vi/NdWjvqYGFhYWFtbT0W18rnyWPKUnj+A6rvClhYWFhYW1ox8biyK2owOt+Hek8+uW4nbYiFhYWFdXzrYlv4W7GFD1Zzj1ZYy7IGg4WFhYW1pRXTpln7baW00qau1UAfrR1YWFhYWNtaXWqemqirVn6+UKODPqnBYGFhYWFtZNmePGayOnmObd79M+Cr8z0WFhYW1iEt7b/Qz8b088f5l4euI37QVhaZOxYWFhbWLlYureT/OXiTS/m9zPlHenc+yPOF2UrBwsLCwtrFWpxl5iZxjjdLO6X5vqjBYGFhYWEd3tKkc9FO+l+lz2gN2+AzVQV5LCwsLKxtrZUszkVH9zy43/znYGFhYWHtYV1ClaFu3kvNPL/EE+vk5WLQYGFhYWEd3nq6v/drh6YVSwd68v4QFhYWFtaWVitd87locHv6GBv05C6uPruChYWFhfUaa7Dzy1Bk8f4PFhYWFtZPtYI9ktKmDrHh+gtBDRYWFhbWXpYlWTf5eLWbOpCei+biev/J84VYWFhYWP9lVfHz/dWu2sIwPS+iY2FhYWEd2CKEEPIH8g+81XDzaXSZWwAAAABJRU5ErkJggg=='
  };
  const SCENE = {
    home: 'assets/world.jpg',
    u1: 'assets/world_u1.jpg', u2: 'assets/world_u2.jpg', u3: 'assets/world_u3.jpg',
    u4: 'assets/world_u4.jpg', u5: 'assets/world_u5.jpg', u6: 'assets/world_u6.jpg'
  };
  const MUSIC = {
    home: 'assets/music_real/home.mp3',
    u1: 'assets/music_real/u1.mp3', u2: 'assets/music_real/u2.mp3',
    u3: 'assets/music_real/u3.mp3', u4: 'assets/music_real/u4.mp3',
    u5: 'assets/music_real/u5.mp3', u6: 'assets/music_real/u6.mp3',
    final: 'assets/music_real/final.mp3'
  };
  function sceneUrl(w) { return SCENE[w] || SCENE.home; }
  const WORKED = {
    '1-1': '240 ÷ 40：把 240 看成 24 个十，40 看成 4 个十。24 ÷ 4 = 6，所以商是 6。验算：6 × 40 = 240。',
    '1-2': '213 ÷ 34：把 34 看作 30，试商 7（30 × 7 = 210）。7 × 34 = 238，超过 213，商大了，改 6。6 × 34 = 204，213 - 204 = 9。商 6，余 9。',
    '1-3': '672 ÷ 28：前两位 67 > 28，商写在十位：67 ÷ 28 商 2，2 × 28 = 56，余 11；落下 2 得 112，112 ÷ 28 = 4。商 24。验算：24 × 28 = 672。',
    '1-4': '240 ÷ 3 ÷ 2：先算 240 ÷ 3 = 80，再算 80 ÷ 2 = 40；也可以先算 3 × 2 = 6，再算 240 ÷ 6 = 40。两种方法结果一样。',
    '2-1': '给花坛围一圈栅栏，求的是周长（边线的长度）；给桌面铺桌布，求的是面积（面的大小）。周长是一条线，面积是一片面。',
    '2-2': '长 8 厘米、宽 5 厘米：周长 = (8 + 5) × 2 = 26 厘米。正方形边长 6 厘米：周长 = 6 × 4 = 24 厘米。',
    '2-3': '长 8 分米、宽 4 分米：面积 = 8 × 4 = 32 平方分米。1 平方分米 = 100 平方厘米，所以 32 平方分米 = 3200 平方厘米。',
    '2-4': '长 8 厘米、宽 3 厘米：面积 8 × 3 = 24 平方厘米；长增加 2 厘米变成 10 厘米，面积 10 × 3 = 30 平方厘米，增加了 6 平方厘米。',
    '3-1': '单价 × 数量 = 总价：4 件衣服每件 36 元，总价 = 36 × 4 = 144 元。已知总价和数量，求单价：144 ÷ 4 = 36 元。',
    '3-2': '速度 80 千米/时，3 小时：路程 = 80 × 3 = 240 千米。速度 = 路程 ÷ 时间；时间 = 路程 ÷ 速度。',
    '3-3': '3 个书架，每个 4 层，共放 240 本：240 ÷ 3 ÷ 4 = 20 本。归总：每天读 6 页，8 天读完；每天读 8 页，6 × 8 ÷ 8 = 6 天。',
    '4-1': '36 + 48 ÷ 6 × 2：先算 48 ÷ 6 = 8，再算 8 × 2 = 16，最后 36 + 16 = 52。先乘除，后加减；同级从左往右。',
    '4-2': '(36 + 48) ÷ 6 × 2：先算小括号 36 + 48 = 84，再算 84 ÷ 6 = 14，最后 14 × 2 = 28。72 ÷ [(12 - 6) × 2] 先算小括号得 6，再算中括号 6 × 2 = 12，最后 72 ÷ 12 = 6。',
    '4-3': '4 张车票每张 45 元，午餐 120 元：45 × 4 = 180 元，180 + 120 = 300 元。带 350 元够，应找回 50 元。',
    '5-1': '由 3 个亿、5 个千万、2 个万组成的数：3 亿 = 300000000，5 千万 = 50000000，2 万 = 20000，合起来是 350020000，读作三亿五千零二万。',
    '5-2': '3,845,000 四舍五入到万位：万位是 4，后面千位是 5，向万位进 1，约是 385 万。身份证前 6 位是地址码，第 7—14 位是出生日期码。',
    '5-3': '1 千米 = 1000 米，1 吨 = 1000 千克，1 小时 = 60 分，1 分 = 60 秒。成语“咫尺千里”里的“尺”是长度单位。',
    '6-1': '128 × 36：128 × 30 = 3840，128 × 6 = 768，3840 + 768 = 4608。一个因数乘 10，另一个因数不变，积也乘 10：128 × 360 = 46080。',
    '6-2': '用计算器算 99 × 1 = 99，99 × 2 = 198，99 × 3 = 297……发现：99 乘几，积就是 99、198、297 依次加 99。先猜规律，再用计算器验证。',
    '6-3': '1 亿粒米：每 100 粒约 2 克，1 亿 ÷ 100 = 1000000（份），1000000 × 2 = 2000000 克 = 2000 千克 = 2 吨。先换算单位，再算。'
  };

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');
  const fxRoot = document.getElementById('fx-root');
  const bg = document.getElementById('bg');

  let state = loadState();
  let demoMode = false;
  let session = null;
  let lastResult = null;
  let lastFinal = null;
  let activeField = 0;
  let currentView = 'home';
  let audioCtx = null;
  let bgmAudio = null;
  let bgmKey = null;

  const SCENES = {
    u1: '除法律动站', u2: '周长面积园', u3: '数量关系港',
    u4: '运算引擎室', u5: '大数天文台', u6: '计算器工坊'
  };

  // ---------- tiny utils ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  }
  function unit(id) { return UNITS.find((u) => u.id === id); }
  function levelColor(lv) { const u = unit(lv.unit); return u ? u.color : '#ffd166'; }
  function fmtTime(sec) { const s = Math.max(0, Math.round(sec)); return s < 60 ? s + ' 秒' : Math.floor(s / 60) + ' 分 ' + (s % 60) + ' 秒'; }
  function today() { const d = new Date(); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; }

  // ---------- state ----------
  function freshState() {
    const levels = {};
    LEVELS.forEach((lv) => {
      levels[lv.id] = { passed: false, stars: 0, bossFirst: null, exploreFirst: null, hints: 0, wrongs: 0, attempts: 0 };
    });
    return {
      version: 4,
      name: '小星', pin: DEFAULT_PIN, sound: true, unlockAll: false,
      levels,
      final: { passed: false, best: 0, attempts: 0, lastWrong: [] },
      wrongBook: [],
      created: Date.now()
    };
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return freshState();
      const s = JSON.parse(raw);
      if (!s || !s.levels) return freshState();
      const base = freshState();
      const out = Object.assign(base, s);
      out.levels = out.levels || {};
      LEVELS.forEach((lv) => {
        out.levels[lv.id] = Object.assign({ passed: false, stars: 0, bossFirst: null, exploreFirst: null, hints: 0, wrongs: 0, attempts: 0 }, out.levels[lv.id] || {});
      });
      out.final = Object.assign({ passed: false, best: 0, attempts: 0, lastWrong: [] }, out.final || {});
      out.wrongBook = Array.isArray(out.wrongBook) ? out.wrongBook : [];
      out.pin = String(out.pin || DEFAULT_PIN);
      out.name = out.name || '小星';
      // 旧版没有 version 字段：升到4.0先默认全开验收；保留本机改过的名字和密码。
      if (s.version !== 4) out.unlockAll = false;
      else out.unlockAll = out.unlockAll === true;
      out.version = 4;
      return out;
    } catch (e) {
      return freshState();
    }
  }
  function save(force) {
    if (demoMode && !force) return;
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function passedCount() { return LEVELS.filter((lv) => state.levels[lv.id].passed).length; }
  function allPassed() { return passedCount() === LEVELS.length; }
  function starsCount() { return LEVELS.reduce((s, lv) => s + (state.levels[lv.id].stars || 0), 0); }
  function currentLevelId() {
    const lv = LEVELS.find((x) => !state.levels[x.id].passed);
    return lv ? lv.id : null;
  }
  function isUnlocked(id) {
    if (demoMode || state.unlockAll) return true;
    const idx = LEVELS.findIndex((lv) => lv.id === id);
    if (idx <= 0) return idx === 0;
    return !!state.levels[LEVELS[idx - 1].id].passed;
  }
  function finalUnlocked() { return demoMode || state.unlockAll || allPassed(); }
  function starHtml(n) {
    let out = '';
    for (let i = 0; i < 3; i++) out += `<span class="${i < (n || 0) ? 'on' : ''}">★</span>`;
    return out;
  }
  function answerText(q) {
    if (!q) return '';
    if (q.type === 'choice') return String(q.answer);
    if (q.type === 'number') return String(q.answer);
    if (q.type === 'multi') return q.fields.map((f) => `${f.label} ${f.answer}${f.suffix || ''}`).join('，');
    return '';
  }

  // ---------- audio ----------
  function getAudio() {
    try {
      if (!audioCtx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        audioCtx = new C();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, vol, delay) {
    const c = getAudio();
    if (!c) return;
    try {
      const t = c.currentTime + (delay || 0);
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol || 0.04, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) {}
  }
  function sfx(kind) {
    if (!state.sound) return;
    if (kind === 'correct') {
      [659, 784, 988, 1319].forEach((f, i) => tone(f, .26, 'triangle', .045, i * .075));
      tone(1976, .35, 'sine', .025, .24);
    } else if (kind === 'wrong') {
      tone(392, .18, 'sine', .035); tone(330, .22, 'sine', .03, .11);
    } else if (kind === 'boss') {
      [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, .3, 'triangle', .05, i * .09));
      tone(1568, .6, 'sine', .03, .45); tone(2093, .5, 'sine', .022, .54);
    } else if (kind === 'level') {
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .3, 'triangle', .05, i * .11));
      [1568, 2093].forEach((f, i) => tone(f, .65, 'sine', .03, .55 + i * .12));
    } else if (kind === 'click') {
      tone(880, .06, 'sine', .02); tone(1175, .07, 'sine', .012, .04);
    }
  }
  function startBgm(world) {
    const key = world || 'home';
    if (!state.sound) { stopBgm(); return; }
    const url = MUSIC[key] || MUSIC.home;
    if (bgmAudio && bgmKey === key) {
      if (bgmAudio.paused) bgmAudio.play().catch(() => {});
      return;
    }
    stopBgm();
    bgmKey = key;
    try {
      bgmAudio = new Audio(url);
      bgmAudio.loop = true;
      bgmAudio.volume = .5;
      bgmAudio.play().catch(() => { /* 浏览器需一次点击后才能播放 */ });
    } catch (e) { bgmAudio = null; }
  }
  function stopBgm() {
    if (bgmAudio) { try { bgmAudio.pause(); bgmAudio.currentTime = 0; } catch (e) {} bgmAudio = null; }
    bgmKey = null;
  }

  // ---------- visuals ----------
  function visualHtml(v) {
    if (!v) return '';
    if (v.type === 'svg' && v.svg) return v.svg;
    if (v.type === 'rect') {
      const rw = 210, rh = 104, x = 78, y = 34;
      const fill = v.mode === 'area' ? 'url(#hatch)' : v.mode === 'perimeter' ? 'rgba(92,225,230,.07)' : 'rgba(255,255,255,.05)';
      const stroke = v.mode === 'area' ? '#8de6a8' : v.mode === 'perimeter' ? '#5ce1e6' : 'rgba(180,215,255,.8)';
      const dash = v.mode === 'perimeter' ? 'stroke-dasharray="8 5"' : '';
      const topLabel = v.perimeter ? `周长 ${v.perimeter}` : (v.square ? `边长 ${v.l}` : `长 ${v.l}`);
      const sideLabel = v.square ? '' : `宽 ${v.w}`;
      return `<svg viewBox="0 0 380 180" role="img" aria-label="图形">
        <defs><pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9 L9 0" stroke="rgba(141,230,168,.55)" stroke-width="1.4"/></pattern></defs>
        <rect x="${x}" y="${y}" width="${rw}" height="${rh}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="3" ${dash}/>
        <text x="${x + rw / 2}" y="${y + rh / 2 + 8}" text-anchor="middle" fill="#eaf4ff" font-size="26" font-weight="700">${esc(v.mode === 'area' ? '面积' : v.mode === 'perimeter' ? '周长' : '图形')}</text>
        <text x="${x + rw / 2}" y="${y - 13}" text-anchor="middle" fill="#ffd166" font-size="18" font-weight="700">${esc(topLabel)}</text>
        ${sideLabel ? `<text x="${x - 13}" y="${y + rh / 2 + 6}" text-anchor="end" fill="#ffd166" font-size="18" font-weight="700">${esc(sideLabel)}</text>` : ''}
      </svg>`;
    }
    if (v.type === 'numbercard') {
      const s = String(v.value).replace(/\B(?=(\d{4})+(?!\d))/g, ' ');
      return `<svg viewBox="0 0 560 160" role="img" aria-label="大数">
        <rect x="4" y="18" width="552" height="118" rx="22" fill="rgba(8,22,56,.8)" stroke="rgba(120,195,255,.35)" stroke-width="2"/>
        <text x="280" y="90" text-anchor="middle" fill="#ffd166" font-size="48" font-weight="800" letter-spacing="2">${esc(s)}</text>
        <text x="280" y="152" text-anchor="middle" fill="#9fb4d8" font-size="13">从右往左，每四位分一级</text>
      </svg>`;
    }
    if (v.type === 'idcard') {
      const id = v.id || '';
      const parts = [id.slice(0, 6), id.slice(6, 14), id.slice(14)];
      return `<svg viewBox="0 0 560 170" role="img" aria-label="身份证号码">
        <rect x="8" y="12" width="544" height="146" rx="20" fill="rgba(8,22,56,.86)" stroke="rgba(120,195,255,.35)" stroke-width="2"/>
        <text x="36" y="48" fill="#9fb4d8" font-size="13" letter-spacing="2">居民身份证（示例）</text>
        <text x="36" y="98" fill="#eef6ff" font-size="23" font-weight="700">${esc(parts[0])}<tspan fill="#5ce1e6">${esc(parts[1])}</tspan><tspan fill="#9fb4d8">${esc(parts[2])}</tspan></text>
        <text x="36" y="136" fill="#ffd166" font-size="12">前 6 位：地址码</text>
        <text x="236" y="136" fill="#ffd166" font-size="12">第 7~14 位：出生日期</text>
      </svg>`;
    }
    return '';
  }

  function bossSvg(color, seed, name) {
    const c = color || '#ff7aa8';
    const s = (seed || 1) % 4;
    const horn = s === 0
      ? `<path d="M94 110 Q72 50 62 48 Q76 94 82 126 Z" fill="${c}" opacity=".9"/><path d="M226 110 Q248 50 258 48 Q244 94 238 126 Z" fill="${c}" opacity=".9"/>`
      : s === 1
        ? `<path d="M104 104 Q84 34 72 32 Q92 78 90 118 Z" fill="${c}" opacity=".95"/><path d="M216 104 Q236 34 248 32 Q228 78 230 118 Z" fill="${c}" opacity=".95"/><circle cx="70" cy="28" r="7" fill="#ffd166"/><circle cx="250" cy="28" r="7" fill="#ffd166"/>`
        : s === 2
          ? `<path d="M105 110 Q70 95 62 62 Q95 78 114 96 Z" fill="${c}" opacity=".9"/><path d="M215 110 Q250 95 258 62 Q225 78 206 96 Z" fill="${c}" opacity=".9"/>`
          : `<path d="M100 108 L78 74 L104 84 Z" fill="${c}"/><path d="M220 108 L242 74 L216 84 Z" fill="${c}"/><path d="M160 60 Q150 30 160 18" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="160" cy="14" r="9" fill="#ffd166"/>`;
    const mouth = s === 2 ? `<path d="M132 202 Q160 190 188 202" fill="none" stroke="#101425" stroke-width="6" stroke-linecap="round"/>` : `<path d="M132 197 Q160 221 188 197" fill="none" stroke="#101425" stroke-width="6" stroke-linecap="round"/>`;
    return `<svg class="boss-svg" viewBox="0 0 320 300" role="img" aria-label="${esc(name || 'Boss')}">
      <defs><radialGradient id="bossGrad" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#ffffff" stop-opacity=".38"/><stop offset=".28" stop-color="${c}"/><stop offset=".78" stop-color="#1a1238"/><stop offset="1" stop-color="#0b071c"/></radialGradient></defs>
      <ellipse cx="160" cy="264" rx="96" ry="16" fill="rgba(0,0,0,.34)"/>
      ${horn}
      <path d="M72 174 Q28 186 34 226" fill="none" stroke="${c}" stroke-width="24" stroke-linecap="round"/>
      <path d="M248 174 Q292 186 286 226" fill="none" stroke="${c}" stroke-width="24" stroke-linecap="round"/>
      <ellipse cx="160" cy="166" rx="94" ry="88" fill="url(#bossGrad)" stroke="rgba(255,255,255,.38)" stroke-width="2.5"/>
      <ellipse cx="126" cy="150" rx="19" ry="25" fill="#f4fbff"/><ellipse cx="194" cy="150" rx="19" ry="25" fill="#f4fbff"/>
      <circle cx="130" cy="154" r="8" fill="#101425"/><circle cx="190" cy="154" r="8" fill="#101425"/>
      <circle cx="133" cy="151" r="2.4" fill="#fff"/><circle cx="193" cy="151" r="2.4" fill="#fff"/>
      ${mouth}
      <ellipse cx="100" cy="194" rx="13" ry="7" fill="${c}" opacity=".55"/><ellipse cx="220" cy="194" rx="13" ry="7" fill="${c}" opacity=".55"/>
      <text x="160" y="286" text-anchor="middle" fill="rgba(255,255,255,.45)" font-size="10" letter-spacing="3">BOSS</text>
    </svg>`;
  }

  // ---------- topbar / bg / toast / modal ----------
  function setBg(world) {
    if (world && world !== 'home') {
      bg.style.backgroundImage = `url("${sceneUrl(world)}")`;
      bg.classList.add('scene');
    } else {
      bg.style.backgroundImage = `url("${SCENE.home}")`;
      bg.classList.remove('scene');
    }
  }

  function topbar(opts) {
    opts = opts || {};
    return `<header class="topbar">
      <button class="brand" data-action="home"><span class="mark"></span>星辰数学岛 <small>· 四年级上册</small></button>
      <div class="top-actions">
        ${demoMode ? '<button class="icon-btn demo-btn" data-action="exit-demo">老师演示中 · 退出</button>' : ''}
        <button class="icon-btn" data-action="toggle-sound">${state.sound ? '♪ 音乐' : '♪ 静音'}</button>
        ${opts.back ? `<button class="icon-btn" data-action="${opts.back.action}">${opts.back.label}</button>` : ''}
        ${opts.share === false ? '' : '<button class="icon-btn" data-action="share-game">分享</button>'}
        ${opts.parent === false ? '' : '<button class="icon-btn" data-action="open-parent">家长</button>'}
      </div>
    </header>`;
  }

  function toast(msg) {
    toastRoot.innerHTML = `<div class="toast">${esc(msg)}</div>`;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toastRoot.innerHTML = ''; }, 1900);
  }

  function openModal(html) {
    modalRoot.innerHTML = `<div class="modal-mask" role="dialog" aria-modal="true"><div class="modal">${html}</div></div>`;
  }
  function closeModal() { modalRoot.innerHTML = ''; }

  function openHowto() {
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">玩法说明</div>
      <h2>7 大堡垒，${LEVEL_TOTAL} 个小关卡，1 场终局大考</h2>
      <p><b>1. 先看关卡汇总：</b>每个小关卡对应一个知识点。金色=已击败，灰色=还没解锁。</p>
      <p><b>2. 每关：</b>探索 1 题（有提示）→ Boss 5 题（没有提示）。Boss 全部打空才过关。</p>
      <p><b>3. 不会怎么办：</b>星仔会换一组数字，给你看同类题的思路和步骤；讲完再回到刚才那道原题，做对才放行。绝不直接显示原题答案。</p>
      <p><b>4. 3 星标准：</b>探索 1/1 一次对、Boss 一次对、不点提示。3 星=吃透；1 星也能过关，但要再练。</p>
      <p><b>5. 终极试炼：</b>30 题混合，答对 27 题（90%）通过。通过后才算毕业，生成通关证书。</p>
      <p class="music-credit">音乐：Kevin MacLeod（incompetech.com），CC BY 4.0。曲目：Carefree、The Builder、Happy Bee、Life of Riley、Sneaky Snitch、Wallpaper、Aces High、Rynos Theme。</p>
      <div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">知道了</button></div>`);
  }

  // ---------- home ----------
  function openPin() {
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">家长 / 老师入口</div>
      <h2>请输入家长密码</h2>
      <p>默认密码：<b>2026</b>（进入后可修改）。只有家长能切换全关验收和查看报告。</p>
      <div class="pin-row"><input id="pinInput" class="pin-input" type="password" inputmode="numeric" maxlength="8" placeholder="输入密码" autocomplete="off"></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-action="pin-cancel">取消</button><button class="btn btn-primary" data-action="pin-submit">进入家长中心</button></div>`);
    setTimeout(() => { const i = document.getElementById('pinInput'); if (i) i.focus(); }, 30);
  }
  function checkPin() {
    const el = document.getElementById('pinInput');
    const v = el ? el.value.trim() : '';
    if (v === String(state.pin)) { closeModal(); showParent(); }
    else { toast('密码不对，再试一次'); if (el) { el.value = ''; el.focus(); } }
  }

  function showHome() {
    return showMap();
  }

  function showOldHome() {
    session = null; currentView = 'home'; closeModal(); setBg('home'); startBgm('home');
    const passed = passedCount();
    const all = allPassed();
    const fin = state.final.passed;
    const cta = all ? (fin ? '查看通关证书' : '挑战终局大考') : (passed > 0 ? '继续闯关' : '开始闯关');
    const ctaAction = all ? (fin ? 'show-cert' : 'final-intro') : 'map';
    const pct = Math.round(passed / LEVELS.length * 100);
    app.innerHTML = `<div class="home">
      ${topbar({ back: false })}
      <div class="home-main">
        <div class="home-copy">
          <div class="eyebrow">苏教版 · 四年级上册 · 2026 新教材</div>
          <h1 class="home-title">星辰<span class="gold">数学岛</span></h1>
          <p class="tagline">把课本，变成你的主场。</p>
          <p class="lead">${esc(state.name)}，欢迎登岛。7 个堡垒、${LEVEL_TOTAL} 个小关卡、1 场终局大考。每关 5–8 分钟：先看方法，再探索 1 题，最后打 Boss 5 题；答错不扣分，星仔会换一组数字把方法讲会，再回来打原题。全部击败后，挑战 30 题终局大考，27 题过关，才算毕业。</p>
          <div class="home-actions">
            <button class="btn btn-primary" data-action="${ctaAction}">▶ ${cta}</button>
            <button class="btn btn-ghost" data-action="map">🗺 7 堡垒 · ${LEVEL_TOTAL} 关通关图</button>
          </div>
          <div class="home-stats">
            <span class="chip cyan">7 座堡垒</span>
            <span class="chip">6 大单元</span>
            <span class="chip gold">${LEVEL_TOTAL} 个小关卡</span>
            <span class="chip pink">终局大考 30 题 · 90 分</span>
          </div>
          <div class="home-progress">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <small>已击败 ${passed} / ${LEVEL_TOTAL} 个小关卡${all ? (fin ? ' · 终局大考已通过' : ' · 终局大考待挑战') : ''}</small>
          </div>
        </div>
        <div class="home-hero">
          <div class="glow"></div><div class="orbit"></div><div class="orbit two"></div>
          <img class="kids" src="${A.kids}" alt="小星和星仔">
          <div class="hero-note"><b>星仔说：</b>${esc(state.name)}，答错不扣分，我会换一组数字陪你练，学会再回去打。</div>
        </div>
      </div>
      <div class="home-foot">
        <span>建议使用电脑 / 平板打开 · 进度只保存在本机浏览器</span>
        <span><button class="text-btn" data-action="howto">玩法说明</button></span>
      </div>
    </div>`;
  }

  // ---------- map / boss summary ----------
  function cardFor(lv) {
    const u = unit(lv.unit);
    const st = state.levels[lv.id];
    const unlocked = isUnlocked(lv.id);
    const stateTxt = st.passed ? '已击败' : (unlocked ? '待挑战' : '未解锁');
    return `<button class="boss-card ${unlocked ? '' : 'locked'} ${st.passed ? 'passed' : ''}" data-action="open-level" data-id="${lv.id}"
      style="--c:${u.color};--scene:url('${sceneUrl(u.world)}')" aria-label="${esc(lv.name)}">
      <span class="boss-bg"></span>
      <span class="boss-num">${String(lv.order).padStart(2, '0')}</span>
      <span class="boss-state">${st.passed ? '✓ 已击败' : (unlocked ? '待挑战' : '🔒 未解锁')}</span>
      <span class="boss-name">${esc(lv.name)}</span>
      <span class="boss-topic">${esc(lv.topic)}</span>
      <span class="boss-points">${esc(lv.keyPoints.join(' · '))}</span>
      <span class="boss-stars">${starHtml(st.stars)}</span>
    </button>`;
  }

  const FORT_POS = {
    1: { x: 8, y: 62 }, 2: { x: 22, y: 30 }, 3: { x: 36, y: 62 },
    4: { x: 50, y: 30 }, 5: { x: 64, y: 62 }, 6: { x: 78, y: 30 },
    7: { x: 92, y: 62 }
  };
  let mapFort = 1;

  function fortData(id) {
    if (id === 7) {
      return { id: 7, name: '终局大考', short: '终局', desc: '30 题混合大考', color: '#ffd166', world: 'home', levels: [], final: true };
    }
    const u = UNITS.find((x) => x.id === id);
    return u ? { ...u, final: false } : null;
  }
  function fortLevelCards(u, finalOpen) {
    if (u.final) {
      const f = state.final;
      return `<div class="fort-final-note"><b>终局大魔王</b><span>30 题混合 · 答对 27 题（90%）通关 · 通过后生成通关证书</span><span class="fort-final-state">${f.passed ? `已通过 · 最佳 ${f.best}/30` : (finalOpen ? '已解锁 · 点击进入' : ('需要先击败全部 ' + LEVEL_TOTAL + ' 个小关卡'))}</span></div>
        <button class="btn btn-primary" data-action="open-final">${finalOpen ? '进入终局大考' : '终局大考未解锁'}</button>`;
    }
    return u.levels.map((id) => {
      const lv = LEVEL_MAP[id];
      const st = state.levels[id];
      const unlocked = isUnlocked(id);
      return `<button class="fort-level ${unlocked ? '' : 'locked'} ${st.passed ? 'passed' : ''}" data-action="open-level" data-id="${id}" style="--c:${u.color}">
        <span class="fort-level-top"><span class="fort-level-state">${st.passed ? '✓ 已击败' : (unlocked ? '待挑战' : '🔒 未解锁')}</span></span>
        <span class="fort-level-name">${esc(lv.name)}</span>
        <span class="fort-level-topic">${esc(lv.topic)}</span>
        <span class="fort-level-foot"><span>${esc(lv.keyPoints[0] || '')}</span><span class="fort-level-stars">${starHtml(st.stars)}</span></span>
      </button>`;
    }).join('');
  }

  function showMap() {
    session = null; currentView = 'map'; closeModal(); setBg('home'); startBgm('home');
    const passed = passedCount();
    const all = allPassed();
    const f = state.final;
    const finalOpen = finalUnlocked();
    const forts = [1, 2, 3, 4, 5, 6, 7].map(fortData);
    const sel = fortData(mapFort) || forts[0];
    const selId = sel.id;
    const path = [1, 2, 3, 4, 5, 6, 7].map((id, i) => `${i ? 'L' : 'M'} ${FORT_POS[id].x} ${FORT_POS[id].y}`).join(' ');
    const fortNodes = forts.map((u) => {
      const pos = FORT_POS[u.id];
      const uDone = u.final ? (f.passed ? 1 : 0) : u.levels.filter((id) => state.levels[id].passed).length;
      const uTotal = u.final ? 1 : u.levels.length;
      const uUnlocked = u.final ? finalOpen : u.levels.some((id) => isUnlocked(id));
      const uStars = u.final ? (f.passed ? 3 : 0) : u.levels.reduce((s, id) => s + state.levels[id].stars, 0);
      return `<button class="fort-node ${u.id === selId ? 'active' : ''} ${u.final ? 'is-final' : ''} ${uUnlocked ? '' : 'locked'}" data-action="select-fort" data-fort="${u.id}" style="--c:${u.color};--scene:url('${sceneUrl(u.world)}');left:${pos.x}%;top:${pos.y}%" aria-label="${esc(u.name)}">
        <span class="fort-orb"><span class="fort-icon">${u.final ? '♜' : String(u.id)}</span><span class="fort-orb-ring"></span></span>
        <span class="fort-node-name">${esc(u.name)}</span>
        <span class="fort-node-meta">${u.final ? (f.passed ? '已毕业' : (finalOpen ? '已解锁' : '未解锁')) : `${uDone}/${uTotal} 小关`}</span>
        <span class="fort-node-stars">${uStars ? '★ ' + uStars : '☆'}</span>
      </button>`;
    }).join('');
    app.innerHTML = `<div class="fort-map-screen">
      ${topbar({ back: false })}
      <div class="fort-head">
        <div>
          <div class="eyebrow">7 大堡垒 · ${LEVEL_TOTAL} 个知识点小关卡 · 1 场终局大考</div>
          <h1 class="fort-title">星辰数学岛 · 通关总图</h1>
          <p class="fort-sub">沿着星路一座堡垒一座堡垒地打；每座堡垒里，再把知识点小关卡一个个啃透。</p>
        </div>
        <div class="fort-summary">
          <div class="fort-summary-item"><b>${passed}/${LEVEL_TOTAL}</b><span>已击败小关卡</span></div>
          <div class="fort-summary-item"><b>${starsCount()}/${STAR_TOTAL}</b><span>总星数</span></div>
          <div class="fort-summary-item"><b>${forts.filter((u) => u.final ? f.passed : u.levels.every((id) => state.levels[id].passed)).length}/7</b><span>堡垒攻破</span></div>
        </div>
      </div>
      ${demoMode ? `<div class="demo-note">老师演示中：所有关卡已打开，可查看任意关卡的知识点与老师预览题目；演示不保存进度。</div>` : ''}
      ${!demoMode && state.unlockAll ? `<div class="demo-note">当前为全开验收模式：7 座堡垒、${LEVEL_TOTAL} 个小关卡全部可点；交给小星前，到右上角“家长”中心点“切换为孩子逐关”。</div>` : ''}
      <div class="fort-stage" style="--scene:url('${sceneUrl('home')}')">
        <div class="fort-stage-bg"></div>
        <svg class="fort-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="${path}" class="fort-path-glow"></path>
          <path d="${path}" class="fort-path-line"></path>
        </svg>
        ${fortNodes}
      </div>
      <div class="fort-detail" style="--c:${sel.color}">
        <div class="fort-detail-head">
          <div class="fort-detail-title"><span class="unit-tag" style="--c:${sel.color}">${esc(sel.short)}</span><div><h2>${esc(sel.name)}</h2><p>${esc(sel.desc)}</p></div></div>
          <div class="fort-detail-meta">${sel.final ? (finalOpen ? '终局大考已开' : ('要先击败全部 ' + LEVEL_TOTAL + ' 个小关卡')) : `${sel.levels.filter((id) => state.levels[id].passed).length}/${sel.levels.length} 小关已破`}</div>
        </div>
        <div class="fort-levels">${fortLevelCards(sel, finalOpen)}</div>
      </div>
      <div class="fort-foot"><span>7 堡垒连线 · ${LEVEL_TOTAL} 关覆盖 6 大单元 + 3 个综合实践 + 4 个探索点</span><button class="text-btn" data-action="howto">玩法说明</button></div>
    </div>`;
  }

  // ---------- intro / preview ----------
  function openIntro(id) {
    const lv = LEVEL_MAP[id];
    if (!lv) return;
    if (!isUnlocked(id)) return toast('先击败前一个 Boss，才能打开这一关');
    const u = unit(lv.unit);
    const st = state.levels[id];
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="intro-grid">
        <div>
          <div class="level-code" style="--c:${u.color}">${esc(u.name)} · ${esc(lv.name)}</div>
          <h2 class="level-title">${esc(lv.name)}</h2>
          <p class="level-topic">${esc(lv.topic)} · ${esc(lv.tag)}</p>
          <div class="mission"><b>Boss：</b>${esc(lv.boss)}（${lv.bossN} 格能量）<br><b>任务：</b>${esc(lv.mission)}</div>
          <div class="intro-formula">${esc(lv.formula)}</div>
          <div class="teach-head">本关核心思路（先啃透，再开打）</div>
          <ol class="mini-concepts">${lv.concept.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
          <div class="method-example"><b>老师示范：</b>${esc(WORKED[lv.id] || lv.example || lv.formula)}</div>
          ${lv.hint ? `<div class="method-trap"><b>易错提醒：</b>${esc(lv.hint)}</div>` : ''}
          <p class="level-topic">本关知识点：${esc(lv.keyPoints.join('、'))}${st.passed ? ` · 已击败（${st.stars} 星）` : ''}</p>
        </div>
        <div><img class="intro-art" src="${A.isle}" alt="星仔"></div>
      </div>
      <div class="intro-flow"><span>探索 1 题</span><i>→</i><span>Boss ${lv.bossN} 题</span><i>→</i><span>点亮核心</span><i>→</i><span>${lv.bossN} 格能量打空</span></div>
      <div class="modal-actions">
        <button class="btn btn-ghost" data-action="close-modal">先回星图</button>
        ${(demoMode || state.unlockAll) ? `<button class="btn btn-ghost" data-action="preview-questions" data-id="${id}">老师预览本关题单</button>` : ''}
        <button class="btn btn-primary" data-action="start-level" data-id="${id}">开始探索</button>
      </div>`);
  }

  function previewQuestions(id) {
    const lv = LEVEL_MAP[id];
    const qs = [
      { tag: '探索 1 / 1', q: makeQuestion(id, 'explore', 0) }
    ];
    for (let i = 0; i < lv.bossN; i++) qs.push({ tag: `Boss ${i + 1} / ${lv.bossN}`, q: makeQuestion(id, 'boss', i) });
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">老师预览 · ${esc(lv.name)}</div>
      <h2>本关一局的全部题目（含答案，仅演示可见）</h2>
      <p class="level-topic">下面是按本关规则随机生成的一局：探索 1 题 + Boss ${lv.bossN} 题。实际闯关时每次数字都会换，但知识点和题型不变。</p>
      ${qs.map((item, i) => { const q = item.q; return `<div class="preview-q"><div class="preview-num">${esc(item.tag)}</div><p>${esc(q.prompt)}</p>${q.choices ? `<div class="preview-choices">${q.choices.map((c) => `<span class="${c.correct ? 'right' : ''}">${esc(c.text)}</span>`).join('')}</div>` : ''}<div class="preview-answer">答案：<b>${esc(answerText(q))}</b></div>${(q.explanation || []).length ? `<div class="preview-exp">${q.explanation.map((x) => `<div>· ${esc(x)}</div>`).join('')}</div>` : ''}</div>`; }).join('')}
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">关闭</button></div>`);
  }

  function openMethod(id) {
    const lv = LEVEL_MAP[id] || (session && session.levelId ? LEVEL_MAP[session.levelId] : null);
    if (!lv) return;
    const u = unit(lv.unit);
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker" style="color:${u.color}">本关思路卡 · ${esc(lv.name)}</div>
      <h2>先懂方法，再打 Boss</h2>
      <p class="level-topic">${esc(lv.topic)} · 核心不是背答案，是知道每一步为什么这么做。</p>
      <div class="intro-formula">${esc(lv.formula)}</div>
      <ol class="method-steps">${lv.concept.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="method-example"><b>老师带你走一遍：</b>${esc(WORKED[lv.id] || lv.example || lv.formula)}</div>
      ${lv.hint ? `<div class="method-trap"><b>易错提醒：</b>${esc(lv.hint)}</div>` : ''}
      <div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">看懂了，继续</button></div>`);
  }

  function openFinalIntro() {
    if (!finalUnlocked()) return toast('先击败全部 ' + LEVEL_TOTAL + ' 个小关卡，才能挑战终局大考');
    const f = state.final;
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">终局大考 · 终极 Boss</div>
      <h2>终局大魔王</h2>
      <p class="level-topic">30 题混合 · 答对 27 题（90%）通关 · 没有提示，没有补练</p>
      <div class="mission"><b>规则：</b>考完一次性看结果；答错不显示答案，只记录知识点。未达到 27 题，换新题重考。</div>
      <ul class="mini-concepts">
        <li>覆盖 ${LEVEL_TOTAL} 个小关卡 的全部知识点</li>
        <li>每次重新抽题，不能靠背答案</li>
        <li>通过后获得“星辰数学岛通关证书”</li>
      </ul>
      ${f.passed ? `<div class="cert-done">已通过 · 最佳 ${f.best}/30</div>` : (f.attempts ? `<p class="level-topic">上次成绩：${f.best}/30，再试一次。</p>` : '')}
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">先回星图</button><button class="btn btn-primary" data-action="start-final">挑战终局大考</button></div>`);
  }

  // ---------- question selection ----------
  function signature(q) {
    const shape = (q.prompt || '').replace(/\d+/g, '#').replace(/\s+/g, '').slice(0, 14);
    const v = q.visual ? q.visual.type : '';
    return [q.type, v, shape, q.fields ? q.fields.length : ''].join('|');
  }
  function markSource(q, source) {
    if (q) { q._source = source; q._sig = signature(q); }
    return q;
  }
  function makeQuestion(id, phase, idx) {
    const lv = LEVEL_MAP[id];
    let source = 'core';
    let q;
    if (phase === 'explore') {
      if (idx === 2 && lv.bonus) { source = 'bonus'; q = XC.bonusGenerate(id, 3); }
      else q = XC.generate(id, 3);
    } else {
      q = (idx % 2 === 0) ? XC.hardGenerate(id) : XC.generate(id, 3);
      if (idx % 2 === 0) q._hard = true;
    }
    return markSource(q, source);
  }

  function makeSimilar(id, original) {
    const lv = LEVEL_MAP[id];
    const source = original._source || 'core';
    const sig = original._sig || signature(original);
    let sameSig = null, sameSource = null, fallback = null;
    for (let i = 0; i < 55; i++) {
      const q = (original._hard && i < 14) ? XC.hardGenerate(id) : (source === 'bonus' ? XC.bonusGenerate(id, 3) : XC.generate(id, 3));
      fallback = q;
      const good = q.prompt !== original.prompt && signature(q) !== (original._sig || '');
      if (!good) {
        const a = original.type === 'multi' ? original.fields.map((f) => f.answer).join(',') : String(original.answer);
        const b = q.type === 'multi' ? q.fields.map((f) => f.answer).join(',') : String(q.answer);
        if (q.prompt === original.prompt && a === b) continue;
      }
      if (!sameSource) sameSource = q;
      if (q.type === original.type && signature(q) === sig) { sameSig = q; break; }
    }
    return markSource(sameSig || sameSource || fallback || XC.generate(id, 1), source);
  }

  // ---------- session ----------
  function startLevel(id) {
    const lv = LEVEL_MAP[id];
    if (!lv) return;
    if (!isUnlocked(id)) return toast('先击败前一个 Boss，才能打开这一关');
    closeModal();
    session = {
      kind: 'level', levelId: id, phase: 'explore',
      exploreIdx: 0, exploreTotal: 1,
      bossIdx: 0, bossTotal: lv.bossN, bossHp: lv.bossN,
      exploreFirst: 0, bossFirst: 0,
      hints: 0, wrongs: 0, firstTry: true, locked: false,
      startedAt: Date.now(), q: null, original: null
    };
    setBg(lv.scene); stopBgm(); startBgm(lv.scene); currentView = 'game';
    loadExplore();
  }
  function loadExplore() {
    const id = session.levelId;
    session.exploreIdx++;
    session.q = makeQuestion(id, 'explore', session.exploreIdx - 1);
    session.original = session.q;
    session.firstTry = true; session.locked = false; renderGame();
  }
  function loadBoss() {
    const id = session.levelId;
    session.bossIdx++;
    session.q = makeQuestion(id, 'boss', session.bossIdx - 1);
    session.original = session.q;
    session.firstTry = true; session.locked = false; renderGame();
  }
  function startFinal() {
    if (!finalUnlocked()) return toast('先击败全部 ' + LEVEL_TOTAL + ' 个小关卡');
    closeModal();
    const list = XC.finalQuestions();
    session = {
      kind: 'final', phase: 'final', finalList: list, finalIdx: 0, finalTotal: 30,
      score: 0, bossHp: 27, bossMax: 27, finalWrong: [],
      wrongs: 0, firstTry: true, locked: false, startedAt: Date.now(), q: null
    };
    setBg('u6'); stopBgm(); startBgm('final'); currentView = 'game';
    loadFinal();
  }
  function loadFinal() {
    session.finalIdx++;
    session.q = session.finalList[session.finalIdx - 1];
    session.firstTry = true; session.locked = false; renderGame();
  }

  // ---------- game rendering ----------
  function hpText() {
    if (session.kind === 'final') return `${session.bossHp} / ${session.bossMax}`;
    return `${session.bossHp} / ${session.bossTotal}`;
  }
  function progressInfo() {
    if (session.kind === 'final') return { label: '终局大考', tag: 'boss', idx: session.finalIdx, total: session.finalTotal, title: '终局大魔王', color: '#ffd166', scene: 'u6' };
    const lv = LEVEL_MAP[session.levelId];
    if (session.phase === 'explore') return { label: '探索', tag: '', idx: session.exploreIdx, total: session.exploreTotal, title: lv.name, color: levelColor(lv), scene: lv.scene, lv, boss: lv.boss };
    return { label: 'Boss 战', tag: 'boss', idx: session.bossIdx, total: session.bossTotal, title: lv.name, color: levelColor(lv), scene: lv.scene, lv, boss: lv.boss };
  }

  function keypadHtml() {
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '清', '0', '⌫'];
    return `<div class="keypad">${keys.map((k) => `<button class="key" data-action="key" data-key="${k}" type="button">${k}</button>`).join('')}</div>`;
  }

  function answerUi(q) {
    if (q.type === 'choice') {
      return `<div class="choice-grid">${q.choices.map((c, i) => `<button class="choice" type="button" data-action="choose" data-idx="${i}" ${session.locked ? 'disabled' : ''}><span class="key">${'ABCD'[i] || (i + 1)}</span><span>${esc(c.text)}</span></button>`).join('')}</div>`;
    }
    if (q.type === 'multi') {
      return `<div class="input-zone"><div class="input-fields">${q.fields.map((f, i) => `<div class="input-field"><label>${esc(f.label)}</label><input class="answer-input" data-field="${i}" type="text" inputmode="decimal" autocomplete="off" ${i === 0 ? 'autofocus' : ''}><span class="suffix">${esc(f.suffix || '')}</span></div>`).join('')}</div>${keypadHtml()}</div>`;
    }
    return `<div class="input-zone"><div class="input-fields"><div class="input-field"><label>答案</label><input id="answerInput" class="answer-input" type="text" inputmode="decimal" autocomplete="off" autofocus></div></div>${keypadHtml()}</div>`;
  }

  function renderGame() {
    if (!session) return;
    const info = progressInfo();
    const q = session.q;
    const isFinal = session.kind === 'final';
    const lv = isFinal ? null : LEVEL_MAP[session.levelId];
    const u = isFinal ? { color: '#ffd166', world: 'u6' } : unit(lv.unit);
    const bossName = isFinal ? '终局大魔王' : lv.boss;
    const color = isFinal ? '#ffd166' : levelColor(lv);
    const hp = session.kind === 'final' ? session.bossHp : session.bossHp;
    const hpMax = session.kind === 'final' ? session.bossMax : session.bossTotal;
    const hint = session.phase === 'explore' && q.hint ? `<button class="hint-btn" data-action="show-hint">💡 提示</button><span class="hint-text" id="hintText"></span>` : '';
    const guide = session.kind === 'final'
      ? `${esc(state.name)}，这是终局大考：先想清楚，再提交。答错不显示答案，考完看结果。`
      : (session.phase === 'explore'
        ? `${esc(state.name)}，先看题。不会就点“提示”，答错我会换一组数字陪你讲思路，再回来打原题。`
        : `${esc(state.name)}，Boss 战没有提示。答错我会换一组数字带你练，讲完再回来打这道原题。`);
    app.innerHTML = `<div class="game-screen">
      ${topbar({ back: { action: 'exit-game', label: '← 退出' }, share: false })}
      <div class="game-main">
        <section class="question-panel glass" style="--c:${color}">
          <div class="q-hud">
            <div class="q-hud-left">
              <span class="q-tag ${info.tag}">${info.label}</span>
              <span class="chip">${esc(info.title)}</span>
              ${isFinal ? '<span class="chip gold">30 题 · 90 分过关</span>' : `<span class="chip">${esc(lv.topic)}</span>`}
              ${!isFinal ? `<button class="method-btn" data-action="show-method" data-id="${lv.id}">🧠 本关思路</button>` : ''}
            </div>
            <span class="q-progress-text">第 ${info.idx} / ${info.total} 题</span>
          </div>
          <div class="q-card">
            <div class="level-code" style="--c:${color}">${isFinal ? '终局大考' : `${esc(unit(lv.unit).name)} · ${esc(lv.name)}`} · ${esc(bossName)}</div>
            <h2 class="q-prompt ${q.prompt.length > 34 ? 'small' : ''}">${esc(q.prompt)}</h2>
            <div class="method-strip"><b>核心思路：</b>${esc(isFinal ? '综合运用，先找数量关系，再列式检验。' : lv.concept[0])}</div>
            <div class="q-visual">${visualHtml(q.visual)}</div>
            <div class="answer-area">${answerUi(q)}</div>
            <div class="answer-footer">
              <div class="hint-wrap">${hint}</div>
              ${q.type !== 'choice' ? `<button class="btn btn-primary submit-btn" data-action="submit-answer" ${session.locked ? 'disabled' : ''}>提交答案</button>` : '<span class="feedback-strip">点击选项直接作答</span>'}
            </div>
            <div class="feedback-strip" id="feedback"></div>
          </div>
        </section>
        <section class="arena" style="--c:${color};--scene:url('${sceneUrl(info.scene)}')">
          <div class="scene-fx" aria-hidden="true">
            <div class="fx-aurora"></div>
            <div class="fx-orbit one"></div><div class="fx-orbit two"></div>
            <div class="fx-planet"></div><div class="fx-planet small"></div>
            <span class="fx-spark s1"></span><span class="fx-spark s2"></span><span class="fx-spark s3"></span><span class="fx-spark s4"></span>
          </div>
          <div class="arena-top">
            <span class="chip" style="border-color:${color};color:${color}">${esc(SCENES[info.scene] || '星辰世界')}</span>
            <span class="chip gold">Boss 护盾 ${hpText()}</span>
          </div>
          <div class="boss-wrap">
            ${bossSvg(color, (isFinal ? 4 : lv.order), bossName)}
            <div class="boss-name">${esc(bossName)}</div>
            <div class="hp-bar"><i style="width:${Math.max(0, Math.round((hp / hpMax) * 100))}%"></i></div>
          </div>
          <div class="guide-bubble"><b>星仔说：</b>${guide}</div>
          <img class="mascot" src="${A.isle}" alt="星仔">
          <img class="hero" src="${A.designer}" alt="${esc(state.name)}">
        </section>
      </div>
    </div>`;
    setTimeout(() => {
      const inputs = Array.from(document.querySelectorAll('.answer-input'));
      inputs.forEach((el, i) => el.addEventListener('focus', () => { activeField = i; }));
      const first = document.getElementById('answerInput') || inputs[0];
      if (first) first.focus();
    }, 30);
  }

  function showHint() {
    if (!session || session.phase !== 'explore' || session.locked) return;
    const q = session.q;
    if (!q.hint) return;
    const el = document.getElementById('hintText');
    if (el) {
      if (!el.textContent) session.hints++;
      el.textContent = q.hint;
    }
  }

  function setLocked(v) { if (session) session.locked = v; }

  function chooseAnswer(idx) {
    if (!session || session.locked) return;
    const q = session.q;
    if (!q || q.type !== 'choice') return;
    const pick = q.choices[idx];
    if (!pick) return;
    if (pick.correct) resolveCorrect(); else resolveWrong();
  }

  function submitAnswer() {
    if (!session || session.locked) return;
    const q = session.q;
    if (!q) return;
    if (q.type === 'choice') return;
    let ok = false;
    if (q.type === 'number') {
      const el = document.getElementById('answerInput');
      const v = el ? el.value.trim() : '';
      if (v === '') return toast('先输入答案');
      ok = Number(v) === Number(q.answer);
    } else if (q.type === 'multi') {
      const els = Array.from(document.querySelectorAll('.answer-input'));
      if (els.some((e) => e.value.trim() === '')) return toast('两个空都要填哦');
      ok = q.fields.every((f, i) => Number(els[i].value.trim()) === Number(f.answer));
    }
    if (ok) resolveCorrect(); else resolveWrong();
  }

  function playAttack() {
    const arena = document.querySelector('.arena');
    if (!arena) return;
    const beam = document.createElement('div');
    beam.className = 'math-beam';
    arena.appendChild(beam);
    arena.classList.remove('boss-hit');
    const boss = arena.querySelector('.boss-wrap');
    if (boss) { boss.classList.remove('hit'); void boss.offsetWidth; boss.classList.add('hit'); }
    setTimeout(() => { beam.remove(); if (boss) boss.classList.remove('hit'); }, 700);
  }
  function playShield() {
    const boss = document.querySelector('.arena .boss-wrap');
    if (!boss) return;
    boss.classList.remove('shielded'); void boss.offsetWidth; boss.classList.add('shielded');
    setTimeout(() => boss.classList.remove('shielded'), 700);
  }

  function resolveCorrect() {
    const q = session.q;
    if (!q) return;
    const first = session.firstTry;
    setLocked(true);
    if (session.kind === 'final') {
      session.score++;
      session.bossHp = Math.max(0, 27 - session.score);
    } else if (session.phase === 'explore') {
      if (first) session.exploreFirst++;
    } else {
      if (first) session.bossFirst++;
      session.bossHp = Math.max(0, session.bossHp - 1);
    }
    sfx(session.phase === 'boss' || session.phase === 'final' ? 'boss' : 'correct');
    playAttack();
    showPraise(pickPraise(), session.phase === 'boss' || session.phase === 'final' ? '击破一层护盾！' : '答对了！');
    confetti(session.phase === 'final' ? 18 : 26);
    setTimeout(() => { if (!session) return; advance(); }, 820);
  }

  function resolveWrong() {
    const q = session.q;
    if (!q) return;
    session.firstTry = false;
    session.wrongs++;
    sfx('wrong');
    playShield();
    if (session.kind === 'final') {
      const src = q._source ? LEVEL_MAP[q._source] : null;
      session.finalWrong.push({ prompt: q.prompt, topic: src ? src.name : '终局大考', levelId: q._source || null, answer: answerText(q), explanation: q.explanation || [] });
      setLocked(true);
      toast('已记录，继续下一题');
      setTimeout(() => { if (!session) return; advance(); }, 900);
      return;
    }
    addWrongBook(q);
    showRemediation();
  }

  function addWrongBook(q) {
    if (demoMode) return;
    const item = {
      levelId: session.levelId,
      prompt: q.prompt,
      answer: answerText(q),
      explanation: q.explanation || [],
      date: today(),
      count: 1
    };
    const old = state.wrongBook.find((x) => x.prompt === item.prompt && x.levelId === item.levelId);
    if (old) old.count = (old.count || 1) + 1;
    else state.wrongBook.unshift(item);
    state.wrongBook = state.wrongBook.slice(0, 60);
    save();
  }

  function workedHtml(q) {
    const choices = q.type === 'choice' ? `<div class="worked-choices">${q.choices.map((c) => `<span class="${c.correct ? 'right' : ''}">${esc(c.text)}${c.correct ? ' ✓' : ''}</span>`).join('')}</div>` : '';
    const fields = q.type === 'multi' ? `<div class="worked-answer">答案：<b>${esc(answerText(q))}</b></div>` : '';
    return `<div class="worked-q"><div class="worked-prompt">${esc(q.prompt)}</div>${choices}${fields}<div class="worked-exp">${(q.explanation || []).map((x) => `<div>· ${esc(x)}</div>`).join('')}</div></div>`;
  }

  function showRemediation() {
    const q = session.q;
    const lv = LEVEL_MAP[session.levelId];
    const similar = makeSimilar(session.levelId, q);
    setLocked(true);
    openModal(`<div class="modal-kicker">星仔的思维小课堂 · 换一组数字</div>
      <h2>这道题先放一放，看一道“数字不同、方法一样”的例题</h2>
      <p>不直接看原题答案。先把方法走一遍，再回去打原题。</p>
      <div class="method-trap"><b>本关核心思路：</b>${esc(lv.concept[0])}<br><b>方法：</b>${esc(lv.formula)}</div>
      ${workedHtml(similar)}
      <div class="remedial-note">看懂了就回去打原题。原题的数字不会变，这次用刚才的方法自己算。</div>
      <div class="modal-actions"><button class="btn btn-primary" data-action="back-original">看懂了，回去再试原题</button></div>`);
  }

  function advance() {
    if (!session) return;
    if (session.kind === 'final') {
      if (session.finalIdx >= session.finalTotal) return finishFinal();
      loadFinal(); return;
    }
    if (session.phase === 'explore') {
      if (session.exploreIdx >= session.exploreTotal) {
        session.phase = 'boss';
        session.bossIdx = 0;
        session.bossHp = session.bossTotal;
        showPraise('探索完成！', 'Boss 出现，准备迎战', 1200);
        setTimeout(() => { if (!session) return; loadBoss(); }, 700);
        return;
      }
      loadExplore(); return;
    }
    if (session.bossIdx >= session.bossTotal) return finishLevel();
    loadBoss();
  }

  function finishLevel() {
    const lv = LEVEL_MAP[session.levelId];
    const st = state.levels[lv.id];
    let stars = 1;
    if (session.bossFirst === session.bossTotal) stars = 2;
    if (stars === 2 && session.exploreFirst === session.exploreTotal && session.hints === 0) stars = 3;
    const res = {
      levelId: lv.id, stars,
      exploreFirst: session.exploreFirst, exploreTotal: session.exploreTotal,
      bossFirst: session.bossFirst, bossTotal: session.bossTotal,
      hints: session.hints, wrongs: session.wrongs, time: Math.round((Date.now() - session.startedAt) / 1000)
    };
    if (!demoMode) {
      st.attempts = (st.attempts || 0) + 1;
      st.passed = true;
      st.stars = Math.max(st.stars || 0, stars);
      st.bossFirst = session.bossFirst;
      st.exploreFirst = session.exploreFirst;
      st.hints = session.hints;
      st.wrongs = (st.wrongs || 0) + session.wrongs;
      save();
    }
    session = null; stopBgm(); currentView = 'result'; lastResult = res;
    sfx('boss'); confetti(70);
    renderResult(res);
  }

  function renderResult(res) {
    const lv = LEVEL_MAP[res.levelId];
    const u = unit(lv.unit);
    const next = LEVELS.find((x) => x.order === lv.order + 1);
    const all = allPassed();
    const title = res.stars === 3 ? '完美通关！' : (res.stars === 2 ? 'Boss 击破！' : '过关了！');
    const sub = res.stars === 3 ? '探索和 Boss 全部一次答对，还没有用提示。这个核心，你拿得很稳。' : (res.stars === 2 ? 'Boss 全部一次答对。再冲一次 3 星，把探索也拿满。' : 'Boss 打通了。错题已经用同类题讲过，再闯一次可以拿更高星。');
    setBg('home');
    app.innerHTML = `<div class="result-screen">
      <div class="result-card glass" style="--c:${u.color}">
        <div>
          <div class="result-kicker">${esc(u.name)} · ${esc(lv.name)}</div>
          <h1 class="result-title">${title}</h1>
          <div class="result-sub">${sub}</div>
          <div class="result-stars">${starHtml(res.stars)}</div>
          <div class="result-metrics">
            <div class="stat-card"><b>${res.stars}</b><span>本关星级</span></div>
            <div class="stat-card"><b>${res.bossFirst}/${res.bossTotal}</b><span>Boss 首次答对</span></div>
            <div class="stat-card"><b>${res.exploreFirst}/${res.exploreTotal}</b><span>探索首次答对</span></div>
            <div class="stat-card"><b>${fmtTime(res.time)}</b><span>用时</span></div>
          </div>
          <div class="result-evidence">本关掌握证据：探索首次答对 ${res.exploreFirst}/${res.exploreTotal}，Boss 首次答对 ${res.bossFirst}/${res.bossTotal}，提示 ${res.hints} 次，补练 ${res.wrongs} 次。Boss 的 ${res.bossTotal} 格能量全部打空。${res.stars >= 2 ? '结论：核心已掌握。' : '结论：已过关，建议再闯一次拿 3 星。'}</div>
          <div class="result-actions">
            ${all && !state.final.passed ? '<button class="btn btn-primary" data-action="final-intro">挑战终局大考 →</button>' : (next && !all ? `<button class="btn btn-primary" data-action="next-level" data-id="${next.id}">下一关：${esc(next.name)} →</button>` : '<button class="btn btn-primary" data-action="map">回星图</button>')}
            <button class="btn btn-ghost" data-action="retry-level" data-id="${lv.id}">再闯一次</button>
            <button class="btn btn-ghost" data-action="map">回星图</button>
          </div>
        </div>
        <div class="result-art"><img src="${A.medal}" alt="奖杯"><div class="badge"><b>${esc(lv.boss)}</b><br>已被击破</div></div>
      </div>
    </div>`;
  }

  function finishFinal() {
    const score = session.score;
    const passed = score >= 27;
    const wrong = session.finalWrong.slice();
    if (!demoMode) {
      state.final.attempts = (state.final.attempts || 0) + 1;
      state.final.best = Math.max(state.final.best || 0, score);
      state.final.passed = state.final.passed || passed;
      state.final.lastWrong = passed ? [] : wrong;
      save();
    }
    session = null; stopBgm(); currentView = 'finalResult';
    lastFinal = { score, passed, total: 30, wrong, demo: demoMode };
    if (passed) { sfx('boss'); confetti(130); } else sfx('wrong');
    renderFinalResult(lastFinal);
  }

  function renderCertificate(score, demo) {
    return `<div class="certificate">
      <div class="k">星辰数学岛 · 终局大考</div>
      <h2>通关证书</h2>
      <div class="name">${esc(state.name)}</div>
      <div class="desc">完成苏教版 2026 新教材 四年级上册 6 大单元、7 大堡垒、${LEVEL_TOTAL} 个小关卡、3 个综合实践和 4 个探索点，<br>并在终局大考中答对 <b>${score} / 30</b> 题，达到 90% 通关标准。<br>从今天起，课本不只是要背的内容——它可以是你亲手打通的一关。</div>
      <img src="${A.medal}" alt="奖杯">
      <div class="date">${today()} · 星辰数学岛${demo ? ' · 老师演示' : ''}</div>
    </div>`;
  }

  function renderFinalResult(res) {
    setBg('home');
    if (res.passed) {
      app.innerHTML = `<div class="result-screen"><div style="width:min(980px,96vw)">
        ${topbar({ back: { action: 'map', label: '← 回星图' } })}
        ${renderCertificate(res.score, res.demo)}
        <div class="result-actions" style="justify-content:center">
          <button class="btn btn-primary" data-action="map">回星图</button>
          <button class="btn btn-ghost" data-action="open-parent">看家长报告</button>
          <button class="btn btn-ghost" data-action="final-intro">再考一次</button>
        </div>
        ${res.demo ? '<p class="level-topic" style="text-align:center">老师演示模式：成绩不保存。</p>' : ''}
      </div></div>`;
      return;
    }
    const topics = Array.from(new Set(res.wrong.map((w) => w.topic)));
    const review = res.wrong.length ? `<div class="result-review"><div class="review-head">考后复盘 · 错题回顾（不扣分，看懂了再回去补）</div><div class="review-list">${res.wrong.map((w, i) => `<div class="review-item"><div class="review-q"><b>${i + 1}.</b> ${esc(w.prompt)}</div><div class="review-meta">来源：${esc(w.topic)} · 正确答案：${esc(w.answer)}</div>${(w.explanation || []).length ? `<div class="review-exp">${w.explanation.map((x) => `· ${esc(x)}`).join('<br>')}</div>` : ''}</div>`).join('')}</div></div>` : '';
    app.innerHTML = `<div class="result-screen"><div class="result-card glass" style="grid-template-columns:1fr 220px">
      <div>
        <div class="result-kicker">终局大考 · 终极 Boss</div>
        <h1 class="result-title">差一点点！</h1>
        <div class="result-sub">答对 <b>${res.score} / 30</b> 题，还差 ${Math.max(0, 27 - res.score)} 题到 90 分。先去补一补薄弱的 Boss，再换新题重考。</div>
        <div class="result-metrics"><div class="stat-card"><b>${res.score}/30</b><span>本次得分</span></div><div class="stat-card"><b>${Math.round(res.score / 30 * 100)}%</b><span>正确率</span></div><div class="stat-card"><b>27</b><span>过关线</span></div><div class="stat-card"><b>${res.wrong.length}</b><span>错题数</span></div></div>
        <div class="result-evidence">考后复盘：错题涉及 <b>${topics.length ? topics.map((t) => esc(t)).join('、') : '暂无'}</b>。先看下面的正确解法，再回星图把对应 Boss 再打一次，最后换新题重考。</div>
        ${review}
        <div class="result-actions"><button class="btn btn-primary" data-action="final-intro">换新题再考一次</button><button class="btn btn-ghost" data-action="map">回星图补关</button><button class="btn btn-ghost" data-action="open-parent">看家长报告</button></div>
      </div>
      <div class="result-art"><img src="${A.isle}" alt="星仔"><div class="badge"><b>终局大魔王</b><br>还在等你</div></div>
    </div></div>`;
  }

  // ---------- parent report ----------
  function showParent() {
    session = null; currentView = 'parent'; closeModal(); stopBgm(); setBg('home');
    const passed = passedCount();
    const all = allPassed();
    const f = state.final;
    const pinMasked = '••••';
    app.innerHTML = `<div class="report-screen">
      ${topbar({ back: { action: 'map', label: '← 总图' }, parent: false })}
      <div class="report-wrap">
        <div class="report-head">
          <div><div class="eyebrow">家长 / 老师中心</div><h1 class="report-title">家长报告</h1><p class="report-sub">学员：${esc(state.name)} · 苏教版 2026 新教材 四年级上册 · 7 大堡垒 · ${LEVEL_TOTAL} 个小关卡 + 终局大考 · 密码 ${pinMasked}</p></div>
          <div class="report-controls">
            <button class="btn btn-ghost" data-action="toggle-unlock-all">${state.unlockAll ? '切换为孩子逐关' : '切换到全开验收'}</button>
            <button class="btn btn-ghost" data-action="rename">改名</button><button class="btn btn-ghost" data-action="change-pin">改密码</button>
          </div>
        </div>
        ${demoMode ? '<div class="demo-note">老师演示中：所有关卡开放，演示不保存进度。</div>' : ''}
        <div class="report-grid">
          <div class="stat-card"><b>${passed}/${LEVEL_TOTAL}</b><span>已击败小关卡</span></div>
          <div class="stat-card"><b>${starsCount()}/${STAR_TOTAL}</b><span>总星数</span></div>
          <div class="stat-card"><b>${f.passed ? '已毕业' : (all ? '待大考' : '未通关')}</b><span>终局状态</span></div>
          <div class="stat-card"><b>${f.best}/30</b><span>大考最佳</span></div>
        </div>
        <section class="report-section">
          <div class="section-head"><h2>6 个知识堡垒 · ${LEVEL_TOTAL} 个小关卡 + 终局堡垒</h2><span>每个小关卡对应一个知识点</span></div>
          <div class="report-units">${UNITS.map((u) => {
            const done = u.levels.filter((id) => state.levels[id].passed).length;
            const stars = u.levels.reduce((s, id) => s + state.levels[id].stars, 0);
            return `<div class="report-unit"><span class="dot" style="--c:${u.color}"></span><span class="name">${esc(u.name)}<small>${esc(u.desc)}</small></span><span class="count">${done}/${u.levels.length} 关 · ${stars}★</span></div>`;
          }).join('')}</div>
        </section>
        <section class="report-section">
          <div class="section-head"><h2>每一个小关卡的“掌握证据”</h2><span>看首次正确率，不只看有没有通关</span></div>
          <div class="report-levels">${LEVELS.map((lv) => {
            const st = state.levels[lv.id];
            const status = st.passed ? (st.stars === 3 ? '已精通' : '已通过') : (isUnlocked(lv.id) ? '待挑战' : '未解锁');
            return `<div class="report-level ${st.passed ? 'pass' : ''}"><span class="code">${lv.id}</span><span class="name">${esc(lv.name)}<small>${esc(lv.keyPoints.join(' · '))}</small></span><span class="status ${st.stars === 3 ? 'master' : ''}">${status}</span><span class="stars">${starHtml(st.stars)}</span><span class="acc">首次 <b>${st.bossFirst == null ? '—' : st.bossFirst + '/' + lv.bossN}</b><br>提示 ${st.hints || 0} 次</span></div>`;
          }).join('')}</div>
        </section>
        <section class="report-section">
          <div class="section-head"><h2>大考记录</h2><span>30 题 · 27 题过关</span></div>
          ${f.passed ? `<div class="cert-done">已通过 · 最佳 ${f.best}/30 · 共考 ${f.attempts} 次</div>` : `<p class="report-note">${f.attempts ? `已考 ${f.attempts} 次，最佳 ${f.best}/30。` : '还没参加终局大考。'} ${f.lastWrong && f.lastWrong.length ? '最近一次错题涉及：' + Array.from(new Set(f.lastWrong.map((w) => w.topic))).map(esc).join('、') : ''}</p>`}
        </section>
        <section class="report-section">
          <div class="section-head"><h2>错题本</h2><span>共 ${state.wrongBook.length} 条 · 最近 6 条</span></div>
          ${state.wrongBook.length ? state.wrongBook.slice(0, 6).map((w) => `<div class="wrong-item"><div class="wrong-k">${esc(w.levelId)} · ${esc(w.date)} · 错 ${w.count || 1} 次</div><div class="wrong-q">${esc(w.prompt)}</div><div class="wrong-a">答案：<b>${esc(w.answer)}</b></div><div class="wrong-e">${(w.explanation || []).map((x) => `<div>· ${esc(x)}</div>`).join('')}</div></div>`).join('') : '<p class="report-note">还没有错题记录。</p>'}
        </section>
        <section class="report-section">
          <div class="section-head"><h2>家长操作</h2><span>请谨慎操作</span></div>
          <div class="report-controls">
            <button class="btn btn-primary" data-action="toggle-unlock-all">${state.unlockAll ? '切换到孩子逐关' : '切换到全关验收'}</button>
            <button class="btn btn-ghost" data-action="reset">重置全部进度</button>
            <button class="btn btn-ghost" data-action="change-pin">修改密码</button>
          </div>
          <p class="report-note"><b>家长提示：</b>第一次玩，建议家长坐在旁边，只做一件事：孩子卡住时，让他点“提示”或“看同类例题”，不要直接告诉他答案。每天 1–2 关、10–15 分钟即可；周末再把剩下的 Boss 清完。</p>
          <p class="report-note"><b>全关验收：</b>当前默认全关；交给孩子前点“切换到孩子逐关”。全关时地图上每个小关卡都能点进去看知识卡、Boss 和方法卡；“老师预览”会显示本关一局全题单和答案。</p>
        </section>
      </div>
    </div>`;
  }

  function openRename() {
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">学员名字</div><h2>改名字</h2>
      <div class="pin-row"><input id="nameInput" class="pin-input" type="text" maxlength="12" value="${esc(state.name)}"></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="rename-submit">保存</button></div>`);
    setTimeout(() => { const i = document.getElementById('nameInput'); if (i) i.focus(); }, 30);
  }
  function saveName() {
    const el = document.getElementById('nameInput');
    const v = el ? el.value.trim() : '';
    if (!v) return toast('名字不能为空');
    state.name = v; save(true); closeModal(); showParent();
  }
  function openChangePin() {
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">家长密码</div><h2>设置新密码</h2>
      <p>4–8 位数字。只有知道密码的人，才能开启老师演示和查看报告。</p>
      <div class="pin-row"><input id="pinInput" class="pin-input" type="password" inputmode="numeric" maxlength="8" placeholder="新密码"></div>
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="change-pin-submit">保存密码</button></div>`);
    setTimeout(() => { const i = document.getElementById('pinInput'); if (i) i.focus(); }, 30);
  }
  function savePin() {
    const el = document.getElementById('pinInput');
    const v = el ? el.value.trim() : '';
    if (!/^\d{4,8}$/.test(v)) return toast('请输入 4–8 位数字');
    state.pin = v; save(true); closeModal(); showParent(); toast('密码已修改');
  }

  function openReset() {
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">重置全部进度</div><h2>确定要清空吗？</h2>
      <p>会清空 ${LEVEL_TOTAL} 个小关卡的通关记录、星星、错题本和终局大考成绩，无法恢复。</p>
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">先不重置</button><button class="btn btn-ghost danger" data-action="reset-confirm">确定重置</button></div>`);
  }

  // ---------- fx ----------
  const PRAISE = ['漂亮！', '这一击，准！', '护盾破了！', '好样的！', '思路对了！', '这一题拿下了！', '太稳了！', '星仔都看呆了！'];
  function pickPraise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }
  function showPraise(text, sub) {
    const el = document.createElement('div');
    el.className = 'praise-layer';
    el.innerHTML = `<div class="praise-text">${esc(text)}</div>${sub ? `<div class="praise-sub">${esc(sub)}</div>` : ''}`;
    fxRoot.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }
  function confetti(n) {
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    for (let i = 0; i < (n || 40); i++) {
      const p = document.createElement('i');
      p.className = 'confetti-piece';
      p.style.setProperty('--x', (Math.random() * 100).toFixed(1) + 'vw');
      p.style.setProperty('--d', (Math.random() * .4 + .7).toFixed(2) + 's');
      p.style.setProperty('--r', (Math.random() * 360).toFixed(0) + 'deg');
      p.style.setProperty('--c', ['#ffd166', '#5ce1e6', '#ff7aa8', '#8de6a8', '#b08cff'][i % 5]);
      layer.appendChild(p);
    }
    fxRoot.appendChild(layer);
    setTimeout(() => layer.remove(), 2400);
  }

  // ---------- share ----------
  function openShare() {
    const url = location.href.split('#')[0];
    const online = /^https?:$/.test(location.protocol);
    if (online && navigator.share) {
      navigator.share({ title: '星辰数学岛', text: '苏教版四年级上册数学闯关：41 个小关卡 + 终局大考', url })
        .catch(() => showShareModal(url, online));
      return;
    }
    showShareModal(url, online);
  }
  function showShareModal(url, online) {
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">分享给好友</div>
      <h2>把游戏发给微信好友</h2>
      <p>${online ? '复制链接，打开微信发给好友；对方在微信里点开就能玩。' : '当前是本地文件。请把在线版链接发给好友；要用微信直接打开，请先打开在线版再分享。'}</p>
      ${online ? `<div class="share-url">${esc(url)}</div><div class="share-qr-wrap"><img class="share-qr" src="${A.qr}" alt="微信扫码打开"><span>微信扫码，直接打开</span></div>` : ''}
      <div class="modal-actions">
        ${online ? '<button class="btn btn-primary" data-action="copy-link">复制链接</button>' : ''}
        <button class="btn btn-ghost" data-action="close-modal">关闭</button>
      </div>`);
  }
  function copyShareLink() {
    const url = location.href.split('#')[0];
    const done = () => toast('链接已复制，去微信粘贴发给好友');
    const fail = () => toast('复制失败，请长按链接手动复制');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done, () => fallbackCopy(url, done, fail));
    } else {
      fallbackCopy(url, done, fail);
    }
  }
  function fallbackCopy(text, done, fail) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { fail(); }
    ta.remove();
  }

  // ---------- event handling ----------
  function handleAction(a, el) {
    if (a === 'home') return showHome();
    if (a === 'share-game') return openShare();
    if (a === 'copy-link') return copyShareLink();
    if (a === 'map') return showMap();
    if (a === 'howto') return openHowto();
    if (a === 'close-modal') return closeModal();
    if (a === 'open-parent') { if (demoMode) return showParent(); return openPin(); }
    if (a === 'pin-submit') return checkPin();
    if (a === 'pin-cancel') return closeModal();
    if (a === 'toggle-sound') {
      state.sound = !state.sound; save();
      if (state.sound) {
        if (session) {
          startBgm(session.kind === 'final' ? 'final' : LEVEL_MAP[session.levelId].scene);
        } else {
          startBgm('home');
        }
      } else stopBgm();
      const b = document.querySelectorAll('[data-action="toggle-sound"]');
      b.forEach((x) => { x.textContent = state.sound ? '♪ 音乐' : '♪ 静音'; });
      return;
    }
    if (a === 'select-fort') { mapFort = Number(el.dataset.fort) || 1; showMap(); return; }
    if (a === 'show-method') { openMethod(el.dataset.id); return; }
    if (a === 'open-level') return openIntro(el.dataset.id);
    if (a === 'open-final') return openFinalIntro();
    if (a === 'final-intro') return openFinalIntro();
    if (a === 'start-level') return startLevel(el.dataset.id);
    if (a === 'preview-questions') return previewQuestions(el.dataset.id);
    if (a === 'start-final') return startFinal();
    if (a === 'choose') return chooseAnswer(Number(el.dataset.idx));
    if (a === 'key') return handleKey(el.dataset.key);
    if (a === 'submit-answer') return submitAnswer();
    if (a === 'show-hint') return showHint();
    if (a === 'back-original') { closeModal(); if (session) { session.q = session.original; session.firstTry = false; session.locked = false; renderGame(); } return; }
    if (a === 'next-level') { const id = el.dataset.id; return startLevel(id); }
    if (a === 'retry-level') { const id = el.dataset.id; return startLevel(id); }
    if (a === 'exit-game') { session = null; stopBgm(); return showMap(); }
    if (a === 'show-cert') { return openCert(); }
    if (a === 'enable-demo') { demoMode = true; return showMap(); }
    if (a === 'exit-demo') { demoMode = false; state = loadState(); return showHome(); }
    if (a === 'rename') return openRename();
    if (a === 'rename-submit') return saveName();
    if (a === 'change-pin') return openChangePin();
    if (a === 'change-pin-submit') return savePin();
    if (a === 'toggle-unlock-all') { if (demoMode) return toast('先退出老师演示，再切换孩子模式'); state.unlockAll = !state.unlockAll; save(true); showParent(); return toast(state.unlockAll ? ('已切到全开验收：' + LEVEL_TOTAL + ' 关全部可点') : '已切到孩子逐关：一关一关解锁'); }
    if (a === 'reset') { if (demoMode) return toast('先退出老师演示，再重置孩子进度'); return openReset(); }
    if (a === 'reset-confirm') { localStorage.removeItem(LS_KEY); state = freshState(); state.unlockAll = false; demoMode = false; save(true); closeModal(); return showHome(); }
  }

  function openCert() {
    const f = state.final;
    openModal(`<button class="modal-close icon-btn" data-action="close-modal">×</button>
      <div class="modal-kicker">我的通关证书</div>
      ${renderCertificate(f.best, false)}
      <div class="modal-actions"><button class="btn btn-ghost" data-action="close-modal">关闭</button><button class="btn btn-primary" data-action="map">回星图</button></div>`);
  }

  function handleKey(k) {
    if (!session || session.locked) return;
    const inputs = Array.from(document.querySelectorAll('.answer-input'));
    if (!inputs.length) return;
    let idx = Math.min(activeField, inputs.length - 1);
    const el = inputs[idx];
    if (k === '清') el.value = '';
    else if (k === '⌫') el.value = el.value.slice(0, -1);
    else el.value = (el.value + k).replace(/^0+(?=\d)/, '');
    el.focus();
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    if (a === 'open-parent' && el.closest('.report-screen')) { if (demoMode) return showParent(); return openPin(); }
    handleAction(a, el);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalRoot.innerHTML) { closeModal(); return; }
      if (session) { session = null; stopBgm(); showMap(); }
      return;
    }
    if (e.key === 'Enter') {
      const pin = document.getElementById('pinInput');
      if (pin && modalRoot.innerHTML) { e.preventDefault(); const btn = modalRoot.querySelector('[data-action="pin-submit"], [data-action="change-pin-submit"]'); if (btn) btn.click(); return; }
      const name = document.getElementById('nameInput');
      if (name && modalRoot.innerHTML) { e.preventDefault(); const btn = modalRoot.querySelector('[data-action="rename-submit"]'); if (btn) btn.click(); return; }
      if (session && !modalRoot.innerHTML && !session.locked) { const q = session.q; if (q && (q.type === 'number' || q.type === 'multi')) { e.preventDefault(); submitAnswer(); } }
    }
  });

  // ---------- boot ----------
  window.__XC_DEBUG__ = {
    getState: () => state,
    getSession: () => session,
    isDemo: () => demoMode,
    getBgm: () => ({ key: bgmKey, paused: bgmAudio ? bgmAudio.paused : null, ready: bgmAudio ? bgmAudio.readyState : -1 }),
    startLevel, showHome, showMap, showParent, startFinal,
    openIntro, showRemediation, openPin, checkPin, handleAction
  };
  const reviewMode = new URLSearchParams(location.search).get('review') === '1';
  if (reviewMode) { state = freshState(); demoMode = true; }
  showHome();
})();
