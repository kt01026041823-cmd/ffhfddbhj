/* 고등 준비 교실 — 과목 공통 엔진
   COURSE = { key, title, sub, color, letter, tracks:[{ key, title, sub, pic, units:[unit] }] }
   unit = {
     id, t, lead, part?,
     video: [{ say, voice?, run(S) }],       영상: 장면마다 칠판에 그리고 설명을 읽어 줌
     lab:   { intro, mount(api) },           해보기: 직접 조작하는 실험 + 미션
     gen:   [ R => ({ q, c:[...], a, why }) ]  문제: 풀 때마다 숫자가 바뀌는 문제 생성기
     quiz:  [{ q, c, a, why }]               (생성기 대신 고정 문제도 가능)
     summary: [ '...' ]
   }
   글 속의 $...$ 는 수식(KaTeX), **...** 는 굵게. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';

  /* ── 수식 섞인 글 ── */
  function tex(s, display) {
    try { return katex.renderToString(String(s), { throwOnError: false, displayMode: !!display }); } catch (e) { return esc(s); }
  }
  function M(str) {
    return String(str).split(/(\$[^$]+\$)/g).map(p => (p[0] === '$' && p.length > 1 && p[p.length - 1] === '$' ? tex(p.slice(1, -1)) : esc(p).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'))).join('');
  }

  /* ── 수식을 소리로 읽기 좋게 ── */
  function speakTex(t) {
    let s = t;
    const rep = [
      [/\\left|\\right|\\,|\\;|\\!|\\quad|\\displaystyle/g, ' '],
      [/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, ' $2 분의 $1 '],
      [/\\sqrt\{([^{}]*)\}/g, ' 루트 $1 '],
      [/\\overline\{([^{}]*)\}/g, ' 선분 $1 '],
      [/\^\{?2\}?/g, ' 제곱 '], [/\^\{?3\}?/g, ' 세제곱 '], [/\^\{?-1\}?/g, ' 역 '], [/\^\{([^{}]*)\}/g, ' 의 $1 제곱 '], [/\^(\w)/g, ' 의 $1 제곱 '],
      [/_\{([^{}]*)\}/g, ' $1 '], [/_(\w)/g, ' $1 '],
      [/\\times/g, ' 곱하기 '], [/\\div/g, ' 나누기 '], [/\\cdot/g, ' 곱하기 '], [/\\pm/g, ' 플러스 마이너스 '],
      [/\\le(q)?/g, ' 작거나 같다 '], [/\\ge(q)?/g, ' 크거나 같다 '], [/\\ne(q)?/g, ' 같지 않다 '],
      [/\\alpha/g, '알파'], [/\\beta/g, '베타'], [/\\gamma/g, '감마'], [/\\theta/g, '세타'], [/\\pi/g, '파이'],
      [/\\in/g, ' 의 원소 '], [/\\cup/g, ' 합집합 '], [/\\cap/g, ' 교집합 '], [/\\subset(eq)?/g, ' 의 부분집합 '], [/\\emptyset|\\varnothing/g, ' 공집합 '],
      [/\\Rightarrow|\\to|\\rightarrow/g, ' 이면 '], [/\\Leftrightarrow/g, ' 필요충분 '], [/\\circ/g, ' 합성 '], [/\\infty/g, ' 무한대 '],
      [/\\text\{([^{}]*)\}|\\mathrm\{([^{}]*)\}/g, ' $1$2 '], [/\\[a-zA-Z]+/g, ' '],
      [/</g, ' 작다 '], [/>/g, ' 크다 '], [/=/g, ' 는 '], [/\+/g, ' 플러스 '], [/(^|[\s(])-/g, '$1 마이너스 '], [/-/g, ' 마이너스 '],
      [/[{}]/g, ' '], [/\|([^|]+)\|/g, ' 절댓값 $1 ']
    ];
    rep.forEach(([a, b]) => (s = s.replace(a, b)));
    return s.replace(/\s+/g, ' ');
  }
  const voiceOf = st => (st.voice || st.say).replace(/\$([^$]+)\$/g, (m, t) => speakTex(t)).replace(/\*\*/g, '').replace(/[·]/g, ', ');

  /* ── 저장 ── */
  let KEY = 'hs-prep', SAVE = {};
  const load = () => { try { SAVE = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { SAVE = {}; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) {} };
  const prog = id => (SAVE[id] = SAVE[id] || { v: 0, l: 0, s: 0 });

  /* ── 효과음 ── */
  const SFX = {
    on: true, ctx: null,
    play(kind) {
      if (!this.on) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const c = this.ctx, t = c.currentTime;
        const notes = kind === 'ok' ? [660, 880] : kind === 'bad' ? [240, 180] : kind === 'win' ? [523, 659, 784, 1047] : [600];
        notes.forEach((f, i) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = kind === 'bad' ? 'square' : 'triangle'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t + i * 0.09);
          g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.05 : 0.11, t + i * 0.09 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.22);
          o.connect(g).connect(c.destination); o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.25);
        });
      } catch (e) {}
    }
  };

  /* ── 읽어 주기 ── */
  const TTS = {
    ok: 'speechSynthesis' in window, voice: null, on: true,
    pick() { const v = speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang)); this.voice = v.find(x => /google|yuna|sun|female/i.test(x.name)) || v[0] || null; },
    say(text, done) {
      if (!this.ok || !this.on) { done && done(false); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ko-KR'; u.rate = 1.02; if (this.voice) u.voice = this.voice;
      let fired = false; const fin = ok => { if (!fired) { fired = true; done && done(ok); } };
      u.onend = () => fin(true); u.onerror = () => fin(false);
      speechSynthesis.speak(u);
      return u;
    },
    stop() { if (this.ok) speechSynthesis.cancel(); }
  };
  if (TTS.ok) { TTS.pick(); speechSynthesis.onvoiceschanged = () => TTS.pick(); }

  /* ═════════════ 칠판 (영상 무대) ═════════════
     가상 크기 960×540. 글자·수식은 (x, y)가 가운데. */
  const COL = { y: 'var(--chalk-y)', b: 'var(--chalk-b)', r: 'var(--chalk-r)', g: 'var(--chalk-g)', p: 'var(--chalk-p)', w: 'var(--board-ink)', m: 'var(--board-mute)' };
  const col = c => COL[c] || c || COL.w;
  const HEX = { y: '#FFD35A', b: '#7CC8FF', r: '#FF8A7A', g: '#8EE08B', p: '#D7A8FF', w: '#F4F1E6', m: '#9DB8B4' };
  const hex = c => HEX[c] || c || HEX.w;

  function Stage(box) {
    this.box = box;
    this.svg = document.createElementNS(NS, 'svg');
    this.svg.setAttribute('class', 'vs'); this.svg.setAttribute('viewBox', '0 0 960 540');
    this.svg.innerHTML = '<defs><marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>';
    this.layer = document.createElementNS(NS, 'g'); this.svg.appendChild(this.layer);
    box.appendChild(this.svg);
    this.els = {}; this.graphs = {}; this.instant = false;
  }
  Stage.prototype = {
    clear() { Object.keys(this.els).forEach(k => this.del(k)); this.graphs = {}; },
    del(k) { const e = this.els[k]; if (e) { e.remove(); delete this.els[k]; } },
    _show(el, op) {
      const o = op == null ? 1 : op;
      if (this.instant) { el.style.opacity = o; return; }
      el.style.opacity = 0;
      requestAnimationFrame(() => requestAnimationFrame(() => (el.style.opacity = o)));
    },
    _html(k, cls, html, x, y, o) {
      o = o || {};
      this.del(k);
      const el = document.createElement('div');
      el.className = 'vo ' + cls + (o.box ? ' box' : '') + (o.hl ? ' hl' : '');
      el.innerHTML = html;
      const tf = o.anchor === 'l' ? 'translate(0,-50%)' : o.anchor === 'r' ? 'translate(-100%,-50%)' : 'translate(-50%,-50%)';
      el.style.setProperty('--tf', tf);
      el.style.transform = tf; el.style.left = x + 'px'; el.style.top = y + 'px';
      if (o.size) el.style.fontSize = o.size + 'px';
      if (o.color) el.style.color = col(o.color);
      this.box.appendChild(el); this.els[k] = el; this._show(el, o.opacity);
      return el;
    },
    /* 수식 */
    tex(k, t, x, y, o) { o = o || {}; const el = this._html(k, 'tex', tex(t), x, y, o); el.style.fontSize = (o.size || 34) + 'px'; return this; },
    /* 글 (수식 섞어도 됨) */
    txt(k, t, x, y, o) { o = o || {}; this._html(k, o.cls || 'txt', M(t), x, y, o); return this; },
    title(k, t, x, y, o) { o = Object.assign({ cls: 'title' }, o); return this.txt(k, t, x == null ? 480 : x, y == null ? 70 : y, o); },
    set(k, p) {
      const el = this.els[k]; if (!el) return this;
      if (p.x != null) el.style.left = p.x + 'px';
      if (p.y != null) el.style.top = p.y + 'px';
      if (p.color) { el.style.color = col(p.color); if (el.tagName !== 'DIV') { if (el.getAttribute('stroke')) el.setAttribute('stroke', hex(p.color)); if (el.getAttribute('fill') && el.getAttribute('fill') !== 'none') el.setAttribute('fill', hex(p.color)); } }
      if (p.opacity != null) el.style.opacity = p.opacity;
      if (p.hl != null) el.classList.toggle('hl', !!p.hl);
      if (p.attr) Object.keys(p.attr).forEach(a => el.setAttribute(a, p.attr[a]));
      if (p.html != null) el.innerHTML = p.html;
      if (p.tex != null) el.innerHTML = tex(p.tex);
      return this;
    },
    hide(k) { return this.set(k, { opacity: 0 }); },
    pulse(k) { const el = this.els[k]; if (el && !this.instant) { el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); } return this; },
    /* SVG 도형 */
    _svg(k, tag, attrs, o) {
      o = o || {};
      this.del(k);
      const el = document.createElementNS(NS, tag);
      Object.keys(attrs).forEach(a => attrs[a] != null && el.setAttribute(a, attrs[a]));
      (o.parent || this.layer).appendChild(el); this.els[k] = el;
      if (o.draw && !this.instant && el.getTotalLength) {
        const L = el.getTotalLength();
        el.setAttribute('class', (el.getAttribute('class') || '') + ' draw');
        el.style.strokeDasharray = L + ' ' + L; el.style.strokeDashoffset = L;
        requestAnimationFrame(() => requestAnimationFrame(() => (el.style.strokeDashoffset = 0)));
        if (o.dash) setTimeout(() => { el.style.strokeDasharray = o.dash; }, 1500);
      } else this._show(el, o.opacity);
      return el;
    },
    line(k, x1, y1, x2, y2, o) { o = o || {}; this._svg(k, 'line', { x1, y1, x2, y2, stroke: hex(o.color), 'stroke-width': o.w || 3, 'stroke-linecap': 'round', 'stroke-dasharray': o.dash, 'marker-end': o.arrow ? 'url(#arw)' : null }, o); return this; },
    rect(k, x, y, w, h, o) { o = o || {}; this._svg(k, 'rect', { x, y, width: w, height: h, rx: o.rx == null ? 4 : o.rx, fill: o.fill ? hex(o.fill) : 'none', 'fill-opacity': o.fo == null ? 0.35 : o.fo, stroke: hex(o.color || o.fill), 'stroke-width': o.w || 2.5 }, o); return this; },
    circ(k, cx, cy, r, o) { o = o || {}; this._svg(k, 'circle', { cx, cy, r, fill: o.fill ? hex(o.fill) : 'none', 'fill-opacity': o.fo == null ? 1 : o.fo, stroke: o.color || !o.fill ? hex(o.color) : 'none', 'stroke-width': o.w || 3 }, o); return this; },
    path(k, d, o) { o = o || {}; this._svg(k, 'path', { d, fill: o.fill ? hex(o.fill) : 'none', 'fill-opacity': o.fo == null ? 0.3 : o.fo, stroke: hex(o.color), 'stroke-width': o.w || 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': o.dash, 'marker-end': o.arrow ? 'url(#arw)' : null }, Object.assign({ draw: o.draw !== false && !o.fill }, o)); return this; },
    label(k, t, x, y, o) { o = o || {}; const el = this._svg(k, 'text', { x, y, 'text-anchor': o.anchor || 'middle', class: o.big ? 'lb' : '', fill: o.color ? hex(o.color) : null, 'font-size': o.size }, o); el.textContent = t; return this; },
    /* 좌표평면 */
    axes(k, o) {
      const g = Object.assign({ x: 480, y: 270, w: 420, h: 420, xr: [-5, 5], yr: [-5, 5], grid: true, ticks: true }, o);
      g.X = v => g.x - g.w / 2 + ((v - g.xr[0]) / (g.xr[1] - g.xr[0])) * g.w;
      g.Y = v => g.y + g.h / 2 - ((v - g.yr[0]) / (g.yr[1] - g.yr[0])) * g.h;
      const grp = this._svg(k, 'g', {}, {});
      let s = '';
      if (g.grid) {
        for (let i = Math.ceil(g.xr[0]); i <= g.xr[1]; i++) s += `<line x1="${g.X(i)}" y1="${g.Y(g.yr[0])}" x2="${g.X(i)}" y2="${g.Y(g.yr[1])}" stroke="rgba(255,255,255,.08)"/>`;
        for (let i = Math.ceil(g.yr[0]); i <= g.yr[1]; i++) s += `<line x1="${g.X(g.xr[0])}" y1="${g.Y(i)}" x2="${g.X(g.xr[1])}" y2="${g.Y(i)}" stroke="rgba(255,255,255,.08)"/>`;
      }
      const ox = Math.max(g.xr[0], Math.min(g.xr[1], 0)), oy = Math.max(g.yr[0], Math.min(g.yr[1], 0));
      s += `<line x1="${g.X(g.xr[0])}" y1="${g.Y(oy)}" x2="${g.X(g.xr[1]) + 8}" y2="${g.Y(oy)}" stroke="#9DB8B4" stroke-width="2" marker-end="url(#arw)"/>`;
      s += `<line x1="${g.X(ox)}" y1="${g.Y(g.yr[0])}" x2="${g.X(ox)}" y2="${g.Y(g.yr[1]) - 8}" stroke="#9DB8B4" stroke-width="2" marker-end="url(#arw)"/>`;
      s += `<text x="${g.X(g.xr[1]) + 14}" y="${g.Y(oy) + 5}" font-style="italic">x</text><text x="${g.X(ox) + 8}" y="${g.Y(g.yr[1]) - 10}" font-style="italic">y</text>`;
      if (g.ticks) {
        const st = g.step || 1;
        for (let i = Math.ceil(g.xr[0] / st) * st; i < g.xr[1]; i += st) if (i) s += `<text x="${g.X(i)}" y="${g.Y(oy) + 18}" text-anchor="middle" font-size="12">${i}</text>`;
        for (let i = Math.ceil(g.yr[0] / st) * st; i < g.yr[1]; i += st) if (i) s += `<text x="${g.X(ox) - 8}" y="${g.Y(i) + 4}" text-anchor="end" font-size="12">${i}</text>`;
        s += `<text x="${g.X(ox) - 8}" y="${g.Y(oy) + 16}" text-anchor="end" font-size="12">O</text>`;
      }
      grp.innerHTML = s;
      this.graphs[k] = g;
      return g;
    },
    plot(k, gk, f, o) {
      o = o || {};
      const g = this.graphs[gk]; if (!g) return this;
      const a = o.from == null ? g.xr[0] : o.from, b = o.to == null ? g.xr[1] : o.to, n = o.n || 240;
      const lo = g.yr[0] - (g.yr[1] - g.yr[0]) * 0.6, hi = g.yr[1] + (g.yr[1] - g.yr[0]) * 0.6;
      let d = '', pen = false;
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n, y = f(x);
        if (!isFinite(y) || y < lo || y > hi) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + g.X(x).toFixed(1) + ' ' + g.Y(y).toFixed(1); pen = true;
      }
      return this.path(k, d || 'M0 0', o);
    },
    dot(k, gk, x, y, o) {
      o = o || {};
      const g = this.graphs[gk]; const px = g ? g.X(x) : x, py = g ? g.Y(y) : y;
      this.circ(k, px, py, o.r || 7, { fill: o.color || 'y', color: '#0F2A2E', w: 2 });
      if (o.label) this.label(k + '_l', o.label, px + (o.dx || 12), py + (o.dy || -12), { anchor: o.anchor || 'start', color: o.color || 'y', big: true });
      return this;
    },
    seg(k, gk, p, q, o) { const g = this.graphs[gk]; return this.line(k, g.X(p[0]), g.Y(p[1]), g.X(q[0]), g.Y(q[1]), o); }
  };

  /* ═════════════ 해보기 도구 ═════════════ */
  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(a => attrs[a] != null && el.setAttribute(a, attrs[a]));
    if (parent) parent.appendChild(el);
    return el;
  }
  /* 좌표평면 하나 만들기: plane(svg, {w,h,xr,yr,step}) → {X,Y,ix,iy,g} */
  function plane(svg, o) {
    const p = Object.assign({ w: 560, h: 560, xr: [-6, 6], yr: [-6, 6], pad: 24, step: 1, label: 1 }, o);
    svg.setAttribute('viewBox', `0 0 ${p.w} ${p.h}`);
    svg.setAttribute('width', p.w); svg.setAttribute('height', p.h);
    const iw = p.w - 2 * p.pad, ih = p.h - 2 * p.pad;
    p.X = v => p.pad + ((v - p.xr[0]) / (p.xr[1] - p.xr[0])) * iw;
    p.Y = v => p.pad + ih - ((v - p.yr[0]) / (p.yr[1] - p.yr[0])) * ih;
    p.ix = px => p.xr[0] + ((px - p.pad) / iw) * (p.xr[1] - p.xr[0]);
    p.iy = py => p.yr[0] + ((p.pad + ih - py) / ih) * (p.yr[1] - p.yr[0]);
    const base = svgEl('g', {}, svg);
    for (let i = Math.ceil(p.xr[0] / p.step) * p.step; i <= p.xr[1]; i += p.step) svgEl('line', { x1: p.X(i), y1: p.Y(p.yr[0]), x2: p.X(i), y2: p.Y(p.yr[1]), class: 'lab-grid' }, base);
    for (let i = Math.ceil(p.yr[0] / p.step) * p.step; i <= p.yr[1]; i += p.step) svgEl('line', { x1: p.X(p.xr[0]), y1: p.Y(i), x2: p.X(p.xr[1]), y2: p.Y(i), class: 'lab-grid' }, base);
    const ox = Math.max(p.xr[0], Math.min(p.xr[1], 0)), oy = Math.max(p.yr[0], Math.min(p.yr[1], 0));
    svgEl('line', { x1: p.X(p.xr[0]), y1: p.Y(oy), x2: p.X(p.xr[1]), y2: p.Y(oy), class: 'lab-axis' }, base);
    svgEl('line', { x1: p.X(ox), y1: p.Y(p.yr[0]), x2: p.X(ox), y2: p.Y(p.yr[1]), class: 'lab-axis' }, base);
    const ls = p.label * p.step;
    for (let i = Math.ceil(p.xr[0] / ls) * ls; i < p.xr[1]; i += ls) if (i) svgEl('text', { x: p.X(i), y: p.Y(oy) + 15, 'text-anchor': 'middle', class: 'lab-tick' }, base).textContent = +i.toFixed(4);
    for (let i = Math.ceil(p.yr[0] / ls) * ls; i < p.yr[1]; i += ls) if (i) svgEl('text', { x: p.X(ox) - 6, y: p.Y(i) + 4, 'text-anchor': 'end', class: 'lab-tick' }, base).textContent = +i.toFixed(4);
    p.g = svgEl('g', {}, svg);
    p.path = (f, a, b) => {
      a = a == null ? p.xr[0] : a; b = b == null ? p.xr[1] : b;
      const lo = p.yr[0] - 50, hi = p.yr[1] + 50; let d = '', pen = false;
      for (let i = 0; i <= 400; i++) { const x = a + (b - a) * i / 400, y = f(x); if (!isFinite(y) || y < lo || y > hi) { pen = false; continue; } d += (pen ? 'L' : 'M') + p.X(x).toFixed(1) + ' ' + p.Y(y).toFixed(1); pen = true; }
      return d || 'M0 0';
    };
    return p;
  }
  /* 끌 수 있는 점: drag(circle, p, (x,y)=>{}, {snap}) */
  function drag(el, p, onmove, o) {
    o = o || {};
    const svg = el.ownerSVGElement;
    const pt = ev => { const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; return [vb.x + (ev.clientX - r.left) * vb.width / r.width, vb.y + (ev.clientY - r.top) * vb.height / r.height]; };
    el.classList.add('handle');
    el.addEventListener('pointerdown', ev => {
      ev.preventDefault(); el.setPointerCapture(ev.pointerId);
      const mv = e => { const [x, y] = pt(e); let a = p.ix(x), b = p.iy(y); const s = o.snap == null ? 0.5 : o.snap; if (s) { a = Math.round(a / s) * s; b = Math.round(b / s) * s; } a = Math.max(p.xr[0], Math.min(p.xr[1], a)); b = Math.max(p.yr[0], Math.min(p.yr[1], b)); onmove(+a.toFixed(4), +b.toFixed(4)); };
      const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
      el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
  }
  /* 숫자 보기 좋게 */
  function num(v, d) { d = d == null ? 2 : d; const r = +(+v).toFixed(d); return Object.is(r, -0) ? 0 : r; }
  function sgn(v, first) { v = num(v); if (first) return v < 0 ? '-' + Math.abs(v) : '' + v; return v < 0 ? '- ' + Math.abs(v) : '+ ' + v; }
  /* 다항식 글자로: poly([1,-3,2]) → x^2-3x+2 (높은 차수부터) */
  function poly(cs, v) {
    v = v || 'x';
    const n = cs.length - 1; let s = '';
    cs.forEach((c, i) => {
      c = num(c, 4); if (!c) return;
      const p = n - i, ac = Math.abs(c);
      const body = p === 0 ? '' + ac : (ac === 1 ? '' : ac) + v + (p > 1 ? '^{' + p + '}' : '');
      s += (s ? (c < 0 ? ' - ' : ' + ') : c < 0 ? '-' : '') + body;
    });
    return s || '0';
  }
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(Math.abs(n), d) || 1; n /= g; d /= g;
    return d === 1 ? '' + n : (n < 0 ? '-' : '') + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  }
  function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }

  /* 문제 생성기용 난수 */
  const R = {
    int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    nz(a, b) { let v; do v = R.int(a, b); while (!v); return v; },
    pick: arr => arr[Math.floor(Math.random() * arr.length)],
    shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    /* 정답 하나와 오답 후보로 4지선다 만들기 */
    mc(ans, wrongs, why, q) {
      const seen = new Set([String(ans)]); const c = [ans];
      const add = w => { if (c.length < 4 && !seen.has(String(w))) { seen.add(String(w)); c.push(w); } };
      wrongs.forEach(add);
      /* 정답이 수 하나이면 가까운 수로 오답을 채워요 */
      const m = String(ans).match(/^(\$?)(-?\d+)(\$?)$/);
      if (m) { const v = +m[2]; [1, -1, 2, -2, 3, v ? -v : 4, 2 * v + 1].forEach(d => add(m[1] + (d === -v || d === 2 * v + 1 ? d : v + d) + m[3])); }
      return { q, c, a: 0, why };
    }
  };

  /* ═════════════ 화면 ═════════════ */
  const C = { course: null, track: null, ui: 0, unit: null, tab: 'video', step: 0, playing: false, stage: null, qz: null, timer: null, lab: null };

  function shell(course) {
    document.title = course.title + ' · 고등 준비 교실';
    document.body.innerHTML = `
<div class="app">
  <header class="top">
    <a class="brand" href="${course.home || '../index.html'}" aria-label="고등 준비 교실 처음으로"><span class="logo" style="background:${course.color}">${esc(course.letter)}</span><span><b>${esc(course.title)}</b><small id="trackname">${esc(course.sub)}</small></span></a>
    <span class="sp"></span>
    <button class="tbtn" id="switch">과정 바꾸기</button>
    <button class="tbtn icon" id="theme" aria-label="밝게·어둡게"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="4"/><path d="M10 1.5v2.5M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.7 1.7M14.3 14.3 16 16M4 16l1.7-1.7M14.3 5.7 16 4"/></svg></button>
  </header>
  <main class="stage">
    <section class="lpane" aria-label="영상과 실험">
      <div class="screen" id="screen"><div class="vboard" id="vbox"></div></div>
      <div class="ctrl" id="ctrl">
        <button class="pbtn" id="pprev" aria-label="앞 장면"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 4h2v12H5zM16 4v12L8 10z"/></svg></button>
        <button class="pbtn main" id="pplay" aria-label="재생"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.5v13l11-6.5z"/></svg></button>
        <button class="pbtn" id="pnext" aria-label="다음 장면"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M13 4h2v12h-2zM4 4v12l8-6z"/></svg></button>
        <div class="segs" id="segs"></div>
        <span class="cnt" id="cnt"></span>
        <button class="pbtn" id="psnd" aria-label="설명 소리 끄기" aria-pressed="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor"/><path class="w" d="M13 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10"/></svg></button>
      </div>
      <div class="sub" id="sub" aria-live="polite"></div>
      <div class="labwrap" id="labwrap" hidden><div class="labstage" id="labstage"></div><div class="labbar" id="labbar"></div></div>
    </section>
    <aside class="panel" id="panel"></aside>
  </main>
</div>
<div class="choose" id="choose" hidden><div class="in">
  <h2>${esc(course.title)}</h2><p class="lead">${esc(course.chooseLead || '과정을 골라 시작해요.')}</p>
  <div class="cgrid">${course.tracks.map(t => `<button class="cc" data-track="${t.key}"><div class="pic">${t.pic ? M(t.pic) : esc(t.title)}</div><div class="tx"><span class="prog" data-prog="${t.key}"></span><b>${esc(t.title)}</b><small>${esc(t.sub)}</small><br><span class="go">시작 →</span></div></button>`).join('')}</div>
  <div class="how"><span>영상 — 칠판 그림과 설명 듣기</span><span>해보기 — 직접 움직이며 미션 깨기</span><span>문제 — 풀 때마다 새 문제</span><span>정리 — 한 장으로 복습</span></div>
</div></div>`;
  }

  /* 영상 상자를 화면 크기에 맞추기 */
  function fit() {
    const sc = $('#screen'), vb = $('#vbox'); if (!sc || !vb) return;
    const r = sc.getBoundingClientRect();
    const s = Math.min((r.width - 16) / 960, (r.height - 16) / 540);
    vb.style.transform = `scale(${Math.max(0.1, s)})`;
    vb.style.margin = `${(540 * s - 540) / 2}px ${(960 * s - 960) / 2}px`;
  }

  const panel = () => $('#panel');
  function starStr(n) { return [0, 1, 2].map(i => `<span class="${i < n ? '' : 'off'}">★</span>`).join(''); }

  function openTrack(key, ui, tab) {
    const t = C.course.tracks.find(x => x.key === key); if (!t) return;
    $('#choose').hidden = true;
    C.track = t;
    $('#trackname').textContent = t.title + ' · ' + t.sub;
    openUnit(Math.max(0, Math.min(t.units.length - 1, ui || 0)), tab || 'video');
  }
  function openUnit(i, tab) { stopPlay(); C.ui = i; C.unit = C.track.units[i]; setTab(tab || 'video'); }
  function setHash() { history.replaceState(null, '', `#${C.track.key}-${C.ui + 1}-${C.tab}`); }

  function setTab(tab) {
    stopPlay();
    if (C.lab && C.lab.destroy) try { C.lab.destroy(); } catch (e) {}
    C.lab = null;
    C.tab = tab; setHash();
    const lab = tab === 'lab';
    $('#labwrap').hidden = !lab;
    document.body.dataset.tab = tab;
    if (tab === 'video') { C.step = 0; showStep(0, false); renderVideo(); }
    else if (tab === 'lab') startLab();
    else if (tab === 'quiz') startQuiz();
    else if (tab === 'sum') renderSum();
    else if (tab === 'toc') renderToc();
    if (tab !== 'video' && tab !== 'lab') idleBoard();
    requestAnimationFrame(fit);
  }
  /* 영상 탭이 아닐 때 칠판에 단원 제목 */
  function idleBoard() {
    const S = C.stage; S.instant = true; S.clear();
    S.txt('kick', C.track.title + ' · ' + (C.ui + 1) + '단원', 480, 220, { cls: 'small' });
    S.title('t', C.unit.t, 480, 270);
    S.txt('l', C.unit.lead, 480, 330, { cls: 'small' });
    S.instant = false;
    $('#sub').innerHTML = '';
    renderSegs();
  }

  function head() {
    const u = C.unit, p = prog(u.id);
    const tabs = [['video', '영상', p.v], ['lab', '해보기', p.l], ['quiz', '문제', p.s > 0], ['sum', '정리', 0]];
    return `<div class="uhead">
      <div class="crumb"><button data-act="toc">☰ 목차</button><span>${esc(C.track.title)} · ${C.ui + 1}단원 / ${C.track.units.length}</span></div>
      <h1>${M(u.t)}</h1><p>${M(u.lead)}</p>
      <div class="tabs" role="tablist">${tabs.map(([k, n, d]) => `<button role="tab" data-tab="${k}" aria-selected="${C.tab === k}">${d ? '<span class="ck">✓</span>' : ''}${n}</button>`).join('')}</div>
    </div>`;
  }
  function bindHead() {
    panel().querySelectorAll('[data-tab]').forEach(b => (b.onclick = () => setTab(b.dataset.tab)));
    panel().querySelector('[data-act="toc"]').onclick = () => setTab('toc');
  }

  /* ── 목차 ── */
  function renderToc() {
    let lastPart = null;
    const items = C.track.units.map((u, i) => {
      const p = prog(u.id);
      const part = u.part && u.part !== lastPart ? `<li class="part">${esc(u.part)}</li>` : '';
      lastPart = u.part || lastPart;
      return `${part}<li><button data-u="${i}" aria-current="${i === C.ui}"><span class="n">${i + 1}</span><span><b>${M(u.t)}</b><small>${M(u.lead)}</small></span><span class="st">${starStr(p.s)}</span></button></li>`;
    }).join('');
    panel().innerHTML = `<div class="uhead"><div class="crumb"><button data-act="back">← 돌아가기</button><span>${esc(C.track.title)}</span></div><h1>목차</h1><p>${esc(C.track.sub)}</p></div><div class="pbody"><ol class="toc">${items}</ol></div>`;
    panel().querySelector('[data-act="back"]').onclick = () => setTab('video');
    panel().querySelectorAll('[data-u]').forEach(b => (b.onclick = () => openUnit(+b.dataset.u, 'video')));
  }

  /* ── 영상 ── */
  function showStep(i, animate) {
    const S = C.stage, V = C.unit.video;
    S.instant = true; $('#vbox').classList.add('instant'); S.clear();
    for (let j = 0; j < i; j++) try { V[j].run(S); } catch (e) { console.error(e); }
    void $('#vbox').offsetWidth;
    S.instant = !animate; $('#vbox').classList.toggle('instant', !animate);
    try { V[i].run(S); } catch (e) { console.error(e); }
    S.instant = false; $('#vbox').classList.remove('instant');
    $('#sub').innerHTML = '<span>' + M(V[i].say) + '</span>';
    C.step = i;
    renderSegs();
  }
  function renderSegs() {
    const V = C.unit.video, segs = $('#segs');
    if (C.tab !== 'video') { segs.innerHTML = ''; $('#cnt').textContent = ''; return; }
    segs.innerHTML = V.map((_, i) => `<i data-i="${i}" class="${i < C.step ? 'done' : i === C.step ? 'now' + (C.playing ? '' : ' paused') : ''}" style="--dur:${dur(V[i])}s"><b style="${i < C.step ? 'width:100%' : ''}"></b></i>`).join('');
    segs.querySelectorAll('i').forEach(s => (s.onclick = () => go(+s.dataset.i)));
    $('#cnt').textContent = `${C.step + 1} / ${V.length}`;
    $('#pplay').innerHTML = C.playing ? '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z"/></svg>' : '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.5v13l11-6.5z"/></svg>';
    $('#pplay').setAttribute('aria-label', C.playing ? '멈추기' : '재생');
    const sc = panel().querySelectorAll('.script li');
    sc.forEach((li, i) => { li.classList.toggle('now', i === C.step); li.classList.toggle('seen', i < C.step); });
  }
  const dur = st => Math.max(3.2, voiceOf(st).length * 0.115 + 1.2);
  function go(i) {
    const V = C.unit.video; if (i < 0 || i >= V.length) return;
    clearTimeout(C.timer); TTS.stop();
    showStep(i, true);
    if (i === V.length - 1) { prog(C.unit.id).v = 1; save(); }
    if (C.playing) narrate();
  }
  function narrate() {
    const V = C.unit.video, st = V[C.step], my = C.step;
    clearTimeout(C.timer);
    const next = () => { if (!C.playing || C.step !== my || C.tab !== 'video') return; if (C.step < V.length - 1) go(C.step + 1); else { C.playing = false; prog(C.unit.id).v = 1; save(); renderSegs(); renderVideo(); } };
    const t0 = Date.now();
    if (TTS.ok && TTS.on) TTS.say(voiceOf(st), ok => { if (!ok) { C.timer = setTimeout(next, Math.max(0, dur(st) * 1000 - (Date.now() - t0))); return; } C.timer = setTimeout(next, 700); });
    else C.timer = setTimeout(next, dur(st) * 1000);
  }
  function startPlay() { C.playing = true; if (C.step >= C.unit.video.length - 1 && prog(C.unit.id).v && C.step) { go(0); } else { showStep(C.step, true); narrate(); } renderSegs(); }
  function stopPlay() { if (!C.playing) return; C.playing = false; clearTimeout(C.timer); TTS.stop(); renderSegs(); }
  function renderVideo() {
    const u = C.unit;
    panel().innerHTML = head() + `<div class="pbody">
      <div class="card"><div class="row"><button class="btn pri" data-act="play">${C.playing ? '■ 멈추기' : '▶ 영상 보기'}</button><span style="color:var(--muted);font-size:13.5px">장면 ${u.video.length}개 · 약 ${Math.round(u.video.reduce((a, s) => a + dur(s), 0) / 60) || 1}분</span></div>
      <p style="margin:.6em 0 0;color:var(--muted);font-size:14px">재생하면 칠판에 그림이 그려지며 설명을 읽어 줘요. 아래 대본을 누르면 그 장면으로 가요.</p></div>
      <h3 class="h mt2">대본</h3>
      <ol class="script">${u.video.map((s, i) => `<li data-i="${i}">${M(s.say)}</li>`).join('')}</ol>
      <div class="row end mt"><button class="btn pri" data-act="go-lab">직접 해보기 →</button></div>
    </div>`;
    bindHead();
    panel().querySelector('[data-act="play"]').onclick = () => { C.playing ? stopPlay() : startPlay(); renderVideo(); };
    panel().querySelector('[data-act="go-lab"]').onclick = () => setTab('lab');
    panel().querySelectorAll('.script li').forEach(li => (li.onclick = () => go(+li.dataset.i)));
    renderSegs();
  }

  /* ── 해보기 ── */
  function startLab() {
    const u = C.unit, L = u.lab;
    const stage = $('#labstage'), bar = $('#labbar');
    stage.innerHTML = ''; bar.innerHTML = '';
    panel().innerHTML = head() + `<div class="pbody">
      <div class="note info">${M(L.intro)}</div>
      <div class="ctl mt" id="ctl"></div>
      <div id="read" class="mt"></div>
      <h3 class="h mt2">미션</h3><ul class="miss" id="miss"></ul>
      <div id="labdone" class="mt"></div>
    </div>`;
    bindHead();
    const ctl = $('#ctl');
    let missions = [], done = new Set();
    const api = {
      stage, bar, ctl, M, tex, plane, drag, svgEl, num, sgn, poly, frac, gcd, R,
      read(html) { $('#read').innerHTML = html ? `<div class="read">${html}</div>` : ''; },
      setBar(html) { bar.innerHTML = html; },
      slider(label, min, max, step, val, on, fmt) {
        const id = 'sl' + Math.random().toString(36).slice(2, 7);
        const w = document.createElement('div'); w.className = 'sl';
        w.innerHTML = `<label for="${id}"><span>${M(label)}</span><output></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
        ctl.appendChild(w);
        const inp = w.querySelector('input'), out = w.querySelector('output');
        const f = () => { const v = +inp.value; out.textContent = fmt ? fmt(v) : v; on(v); };
        inp.addEventListener('input', f);
        out.textContent = fmt ? fmt(val) : val;
        return { el: inp, set(v) { inp.value = v; out.textContent = fmt ? fmt(+v) : v; } };
      },
      choice(label, opts, val, on) {
        const w = document.createElement('div'); w.className = 'sl';
        w.innerHTML = `<label><span>${M(label)}</span></label><div class="seg">${opts.map(([v, t]) => `<button data-v="${v}" aria-pressed="${v === val}">${M(t)}</button>`).join('')}</div>`;
        ctl.appendChild(w);
        w.querySelectorAll('button').forEach(b => (b.onclick = () => { w.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); on(b.dataset.v); }));
        return w;
      },
      button(text, on, pri) { const b = document.createElement('button'); b.className = 'btn' + (pri ? ' pri' : ''); b.innerHTML = M(text); b.onclick = on; let r = ctl.querySelector('.row.btns'); if (!r) { r = document.createElement('div'); r.className = 'row btns'; ctl.appendChild(r); } r.appendChild(b); return b; },
      missions(list) { missions = list; drawMiss(); },
      check(state) {
        let newly = false;
        missions.forEach((m, i) => { if (!done.has(i)) { let ok = false; try { ok = m.ok(state); } catch (e) {} if (ok) { done.add(i); newly = true; } } });
        if (newly) {
          drawMiss();
          if (done.size === missions.length) { SFX.play('win'); prog(u.id).l = 1; save(); $('#labdone').innerHTML = `<div class="note"><b>미션을 모두 깼어요!</b>이제 문제를 풀어 볼까요?</div><div class="row end mt"><button class="btn pri" id="goquiz">문제 풀기 →</button></div>`; $('#goquiz').onclick = () => setTab('quiz'); const tb = panel().querySelector('[data-tab="lab"]'); if (tb && !tb.querySelector('.ck')) tb.insertAdjacentHTML('afterbegin', '<span class="ck">✓</span>'); }
          else SFX.play('ok');
        }
      },
      sfx: k => SFX.play(k)
    };
    function drawMiss() { $('#miss').innerHTML = missions.map((m, i) => `<li class="${done.has(i) ? 'ok' : ''}"><i>${done.has(i) ? '✓' : i + 1}</i><span>${M(m.t)}</span></li>`).join(''); }
    try { C.lab = L.mount(api) || {}; } catch (e) { console.error(e); stage.textContent = '실험을 불러오지 못했어요.'; }
  }

  /* ── 문제 ── */
  function makeQs(u) {
    const out = [];
    if (u.gen && u.gen.length) {
      let order = [];
      while (out.length < 6) {
        if (!order.length) order = R.shuffle(u.gen.map((_, i) => i));
        const g = u.gen[order.pop()];
        let q = null;
        for (let t = 0; t < 12 && !q; t++) { try { const r = g(R); if (r && r.c && new Set(r.c.map(String)).size === r.c.length && r.c.length >= 3) q = r; } catch (e) { console.error(e); } }
        if (q) out.push(q);
        if (out.length === 0 && order.length === 0 && u.gen.length === 0) break;
      }
    }
    (u.quiz || []).forEach(q => out.push(q));
    return out.map(q => {
      const idx = R.shuffle(q.c.map((_, i) => i));
      return { q: q.q, c: idx.map(i => q.c[i]), a: idx.indexOf(q.a), why: q.why };
    });
  }
  function startQuiz() { C.qz = { qs: R.shuffle(makeQs(C.unit)).slice(0, 8), i: 0, right: 0, answered: false }; renderQuiz(); }
  function renderQuiz() {
    const Q = C.qz, q = Q.qs[Q.i];
    if (!q) return quizEnd();
    panel().innerHTML = head() + `<div class="pbody">
      <div class="meta"><span>문제 ${Q.i + 1} / ${Q.qs.length}</span><span>맞힌 문제 ${Q.right}</span></div>
      <div class="bar"><i style="width:${(100 * Q.i) / Q.qs.length}%"></i></div>
      <div class="card mt"><div class="ask">${M(q.q)}</div>
        <div class="choices mt">${q.c.map((c, i) => `<button data-c="${i}" ${Q.answered ? 'disabled' : ''} class="${Q.answered ? (i === q.a ? 'right' : i === Q.picked ? 'wrong' : '') : ''}"><i>${i + 1}</i><span>${M(c)}</span></button>`).join('')}</div></div>
      <div class="mt">${Q.fb || ''}</div>
      ${Q.answered ? `<div class="row end mt"><button class="btn pri" data-act="nextq">${Q.i === Q.qs.length - 1 ? '결과 보기' : '다음 문제 →'}</button></div>` : ''}
    </div>`;
    bindHead();
    panel().querySelectorAll('[data-c]').forEach(b => (b.onclick = () => {
      if (Q.answered) return;
      const c = +b.dataset.c; Q.answered = true; Q.picked = c;
      const ok = c === q.a; if (ok) Q.right++;
      SFX.play(ok ? 'ok' : 'bad');
      Q.fb = `<div class="note ${ok ? '' : 'bad'}"><b>${ok ? '정답이에요!' : '아쉬워요. 정답은 ' + (q.a + 1) + '번'}</b>${M(q.why || '')}</div>`;
      renderQuiz();
    }));
    const n = panel().querySelector('[data-act="nextq"]');
    if (n) { n.onclick = () => { Q.i++; Q.answered = false; Q.fb = ''; Q.picked = null; renderQuiz(); }; n.focus({ preventScroll: true }); }
  }
  function quizEnd() {
    const u = C.unit, Q = C.qz, r = Q.right / Q.qs.length;
    const stars = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.4 ? 1 : 0;
    const p = prog(u.id); const best = stars > p.s; p.s = Math.max(p.s, stars); save();
    SFX.play(stars >= 2 ? 'win' : 'ok');
    panel().innerHTML = head() + `<div class="pbody"><div class="card score">
      <div class="stars">${starStr(stars)}</div><div class="big mt">${Q.right} / ${Q.qs.length}</div>
      <p style="color:var(--muted)">${stars === 3 ? '완벽해요!' : stars === 2 ? '아주 잘했어요!' : stars === 1 ? '조금만 더 연습해 볼까요?' : '영상을 다시 보고 도전해 봐요.'}${best && stars ? ' 최고 기록이에요!' : ''}</p>
      <div class="row" style="justify-content:center"><button class="btn" data-act="re">${u.gen && u.gen.length ? '새 문제로 다시 풀기' : '다시 풀기'}</button><button class="btn pri" data-act="sum">한 장 정리 →</button></div>
    </div></div>`;
    bindHead();
    panel().querySelector('[data-act="re"]').onclick = startQuiz;
    panel().querySelector('[data-act="sum"]').onclick = () => setTab('sum');
  }

  /* ── 정리 ── */
  function renderSum() {
    const u = C.unit, next = C.track.units[C.ui + 1];
    panel().innerHTML = head() + `<div class="pbody">
      <h3 class="h">한 장 정리</h3><ul class="sum">${u.summary.map(s => `<li>${M(s)}</li>`).join('')}</ul>
      <div class="row mt2">${window.self === window.top ? '<button class="btn" data-act="print">인쇄하기</button>' : ''}<span style="flex:1"></span>
      ${next ? `<button class="btn pri" data-act="next">다음 단원: ${M(next.t)} →</button>` : '<button class="btn pri" data-act="home">다른 과정 하기</button>'}</div></div>`;
    bindHead();
    const b = a => panel().querySelector(`[data-act="${a}"]`);
    if (b('print')) b('print').onclick = () => window.print();
    if (b('next')) b('next').onclick = () => openUnit(C.ui + 1, 'video');
    if (b('home')) b('home').onclick = showChoose;
  }

  function showChoose() {
    stopPlay();
    document.querySelectorAll('[data-prog]').forEach(el => {
      const t = C.course.tracks.find(x => x.key === el.dataset.prog);
      const s = t.units.reduce((a, u) => a + prog(u.id).s, 0);
      el.textContent = s ? `★ ${s} / ${t.units.length * 3}` : '';
    });
    $('#choose').hidden = false;
    history.replaceState(null, '', location.pathname + location.search);
  }

  function start(course) {
    C.course = course; KEY = 'hs-prep-' + course.key; load();
    shell(course);
    C.stage = new Stage($('#vbox'));
    fit(); new ResizeObserver(fit).observe($('#screen'));
    $('#pplay').onclick = () => { C.playing ? stopPlay() : startPlay(); if (C.tab === 'video') renderVideo(); };
    $('#pprev').onclick = () => { if (C.tab !== 'video') setTab('video'); else go(C.step - 1); };
    $('#pnext').onclick = () => { if (C.tab !== 'video') setTab('video'); else go(C.step + 1); };
    $('#psnd').onclick = function () {
      TTS.on = SFX.on = !TTS.on; this.setAttribute('aria-pressed', TTS.on); this.style.opacity = TTS.on ? 1 : 0.45;
      this.setAttribute('aria-label', TTS.on ? '설명 소리 끄기' : '설명 소리 켜기');
      if (C.playing) { TTS.stop(); narrate(); }
    };
    $('#theme').onclick = () => {
      const de = document.documentElement;
      const dark = de.dataset.theme ? de.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
      de.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('hs-prep-theme', de.dataset.theme); } catch (e) {}
    };
    $('#switch').onclick = showChoose;
    document.querySelectorAll('.cc').forEach(b => (b.onclick = () => openTrack(b.dataset.track, 0, 'video')));
    addEventListener('keydown', e => {
      if (C.tab !== 'video' || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === 'ArrowRight') go(C.step + 1);
      if (e.key === 'ArrowLeft') go(C.step - 1);
      if (e.key === ' ' && document.activeElement === document.body) { e.preventDefault(); C.playing ? stopPlay() : startPlay(); renderVideo(); }
    });
    const keys = course.tracks.map(t => t.key).join('|');
    const m = location.hash.match(new RegExp('^#(' + keys + ')(?:-(\\d+))?(?:-(video|lab|quiz|sum|toc))?'));
    if (m) openTrack(m[1], (+m[2] || 1) - 1, m[3] || 'video');
    else if (course.tracks.length === 1) openTrack(course.tracks[0].key, 0, 'video');
    else showChoose();
    window.__course = C;
  }
  try { const th = localStorage.getItem('hs-prep-theme'); if (th) document.documentElement.dataset.theme = th; } catch (e) {}

  window.Course = { start, M, tex, esc, R, poly, frac, num, sgn, gcd, speakTex, Stage, SFX, TTS, plane, drag, svgEl, voiceOf, makeQs };
})();
