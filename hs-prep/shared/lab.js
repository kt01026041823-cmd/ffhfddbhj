/* 고등 준비 교실 — 실험실 화면 엔진 (수학 실험실 · 과학 실험실)
   Lab.start({
     key, name, logo, art,                 저장 이름, 사이트 이름, 로고 SVG, 첫 화면 그림 SVG
     hero:{ kick, title, lead, ph },       첫 화면 큰 글
     tracks:[{ key, title, short, sub, c, units }],    교과 과정 (c: 색 t1~t4)
     groups:[{ key, title, c }],           단원과 이어지지 않은 교구 묶음
     tools:[{ id, t, d, g, field, icon, lab }],        따로 만든 교구
     icons:{ 이름: '<svg 안쪽>' }
   })
   단원(unit)은 course.js 형식 그대로 쓰고, 여기에 tool:{t,d,icon,field}, words:[[용어, 뜻]] 를 더 붙여요.
   주소: #home · #tools(-묶음) · #t-교구 · #courses · #c-과정 · #u-단원 · #words */
(function () {
  'use strict';
  const K = window.Course;
  const { M, esc, R, SFX, TTS } = K;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const ROMAN = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ'];

  let CFG, KEY, SAVE = {}, cleanup = [];
  const load = () => { try { SAVE = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { SAVE = {}; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) {} };
  const P = id => (SAVE[id] = SAVE[id] || { v: 0, l: 0, m: 0, best: 0 });

  /* ── 자료 정리 ── */
  const D = { units: [], unitById: {}, tools: [], toolById: {}, groups: [] };
  function prep() {
    CFG.tracks.forEach((t, ti) => {
      let part = null, pi = -1, si = 0;
      t.units.forEach(u => {
        if (u.part !== part) { part = u.part; pi++; si = 0; }
        si++;
        u._track = t; u._pi = pi; u._si = si;
        u._part = String(u.part || t.title).replace(/^[ⅠⅡⅢⅣⅤⅥⅦⅧ]+\.?\s*/, '');
        u._code = ROMAN[pi] + '−' + si;
        D.units.push(u); D.unitById[u.id] = u;
        if (u.lab && u.tool) {
          const tl = { id: u.id, t: u.tool.t, d: u.tool.d, icon: u.tool.icon, g: t.key, field: u.tool.field || u._part, lab: u.lab, unit: u };
          D.tools.push(tl);
        }
      });
      D.groups.push({ key: t.key, title: t.title, c: t.c });
    });
    (CFG.groups || []).forEach(g => D.groups.push(g));
    (CFG.tools || []).forEach(t => D.tools.push(t));
    D.tools.forEach(t => (D.toolById[t.id] = t));
  }
  const grp = k => D.groups.find(g => g.key === k) || { title: '', c: 't1' };
  const cvar = c => `--c:var(--${c});--soft:var(--${c}-soft)`;
  const icon = n => `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(CFG.icons && CFG.icons[n]) || ICONS[n] || ICONS.dot}</svg>`;

  /* ── 틀 ── */
  function shell() {
    document.title = CFG.name + ' · 고등 준비 교실';
    document.body.innerHTML = `
<header class="nav"><div class="in">
  <a class="logo" href="#home"><i>${CFG.logo}</i><b>${esc(CFG.name)}</b></a>
  <nav class="menu" aria-label="메뉴">
    <a href="#home" data-pg="home">홈</a><a href="#tools" data-pg="tools">교구실</a><a href="#courses" data-pg="courses">교과</a><a href="#words" data-pg="words">용어 단어장</a>
  </nav>
  <span class="sp"></span>
  <a class="homebtn" href="${CFG.home || '../index.html'}">← ${esc(CFG.homeLabel || '전체 과목')}</a>
  <button class="iconbtn" id="theme" aria-label="밝게·어둡게"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="4"/><path d="M10 1.5v2.5M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.7 1.7M14.3 14.3 16 16M4 16l1.7-1.7M14.3 5.7 16 4"/></svg></button>
</div></header>
<main id="main"></main>`;
    $('#theme').onclick = () => {
      const de = document.documentElement;
      const dark = de.dataset.theme ? de.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
      de.dataset.theme = dark ? 'light' : 'dark';
      try { localStorage.setItem('hs-prep-theme', de.dataset.theme); } catch (e) {}
    };
  }
  const main = () => $('#main');
  function crumbs(list) { return `<nav class="crumbs">${list.map((c, i) => (i < list.length - 1 ? `<a href="${c[1]}">${esc(c[0])}</a><i>›</i>` : `<span>${M(c[0])}</span>`)).join('')}</nav>`; }
  function setMenu(pg) { $$('.menu a').forEach(a => a.setAttribute('aria-current', a.dataset.pg === pg ? 'page' : 'false')); }

  /* ── 카드 ── */
  function toolCard(t) {
    const g = grp(t.g);
    return `<a class="tc" href="#t-${t.id}" style="${cvar(g.c)}"><div class="ic">${icon(t.icon)}</div><div class="tx">
      <span class="tag"><span class="lv">${esc(g.title)}</span>${esc(t.field || '')}</span><b>${M(t.t)}</b><small>${M(t.d)}</small></div></a>`;
  }
  function mastered(t) { return t.units.filter(u => P(u.id).m).length; }

  /* ═════════ 홈 ═════════ */
  function pageHome() {
    setMenu('home');
    const H = CFG.hero, first = D.units[0];
    const pop = (CFG.popular || D.tools.slice(0, 8).map(t => t.id)).map(id => D.toolById[id]).filter(Boolean);
    main().innerHTML = `<div class="wrap">
      <section class="hero"><div>
        <span class="kick">${esc(H.kick)}</span><h1>${H.title}</h1><p>${esc(H.lead)}</p>
        <form class="search" id="hsearch"><input name="q" placeholder="${esc(H.ph || '교구 찾기')}" aria-label="교구 찾기"><button class="btn pri">찾기</button></form>
      </div><div class="art">${CFG.art}</div></section>
      <a class="band" href="#u-${first.id}"><div><span class="kick">처음이라면</span><b>영상 → 직접 해보기 → 문제 풀기</b><small>칠판 영상으로 개념을 듣고, 교구로 직접 움직여 보고, 연속 5문제를 맞혀 마스터해요.</small></div><span class="go">첫 단원 시작 →</span></a>
      <div class="cats">${D.groups.map(g => {
        const n = D.tools.filter(t => t.g === g.key);
        return `<a class="cat" href="#tools-${g.key}" style="${cvar(g.c)}"><span class="n">${n.length}종</span><b>${esc(g.title)} 교구</b><small>${n.slice(0, 4).map(t => esc(t.t)).join(' · ')}</small><span class="go">교구 보기 →</span></a>`;
      }).join('')}</div>
      <h2 class="sec">교과 단원 학습 <a href="#courses">교과 목록 보기 →</a></h2>
      <div class="courses">${CFG.tracks.map(t => {
        const m = mastered(t), parts = new Set(t.units.map(u => u.part)).size;
        return `<a class="course" href="#c-${t.key}" style="${cvar(t.c)}"><span class="badge">${esc(t.short)}</span><b>${esc(t.title)}</b><small>${parts}개 대단원 · ${t.units.length}개 소단원</small><span class="m">마스터 ${m} / ${t.units.length}</span><span class="mbar"><i style="width:${(100 * m) / t.units.length}%"></i></span></a>`;
      }).join('')}</div>
      <h2 class="sec">많이 쓰는 교구 <a href="#tools">전체 보기 →</a></h2>
      <div class="grid">${pop.map(toolCard).join('')}</div>
      <div class="tip"><span style="font-size:26px">🖥️</span><div><b>수업 화면으로</b><br>교구 화면의 ‘크게 보기’를 누르면 화면 가득 커져요 · Esc로 닫기</div></div>
    </div>`;
    $('#hsearch').onsubmit = e => { e.preventDefault(); location.hash = 'tools'; setTimeout(() => { const i = $('#tq'); if (i) { i.value = e.target.q.value; i.dispatchEvent(new Event('input')); } }, 30); };
  }

  /* ═════════ 교구실 ═════════ */
  const TF = { g: 'all', f: 'all', q: '' };
  function pageTools(g) {
    setMenu('tools');
    if (g) { TF.g = g; TF.f = 'all'; }
    main().innerHTML = `<div class="wrap">${crumbs([['홈', '#home'], ['교구실']])}
      <h1 class="pg">교구실</h1><p class="pg">과정 → 분야 → 교구 순서로 고르기 · 모든 교구는 끌고, 바꾸고, 눌러 보며 써요</p>
      <div class="filters"><div class="pills" id="tg"></div><input id="tq" placeholder="교구 이름·내용으로 찾기" value="${esc(TF.q)}"></div>
      <div class="chips" id="tf"></div><div class="grid" id="tl"></div></div>`;
    const draw = () => {
      const inG = D.tools.filter(t => TF.g === 'all' || t.g === TF.g);
      $('#tg').innerHTML = [['all', '전체', D.tools.length]].concat(D.groups.map(g => [g.key, g.title, D.tools.filter(t => t.g === g.key).length])).map(([k, n, c]) => `<button data-g="${k}" aria-pressed="${TF.g === k}">${esc(n)}<small>${c}</small></button>`).join('');
      const fields = [...new Set(inG.map(t => t.field))];
      if (TF.f !== 'all' && !fields.includes(TF.f)) TF.f = 'all';
      $('#tf').innerHTML = ['all'].concat(fields).map(f => `<button data-f="${esc(f)}" aria-pressed="${TF.f === f}">${f === 'all' ? '모든 분야' : esc(f)}</button>`).join('');
      const q = TF.q.trim().toLowerCase();
      const list = inG.filter(t => (TF.f === 'all' || t.field === TF.f) && (!q || (t.t + ' ' + t.d + ' ' + t.field).toLowerCase().includes(q)));
      $('#tl').innerHTML = list.map(toolCard).join('') || '<p class="empty">찾는 교구가 없어요. 다른 낱말로 찾아보세요.</p>';
      $$('#tg button').forEach(b => (b.onclick = () => { TF.g = b.dataset.g; draw(); }));
      $$('#tf button').forEach(b => (b.onclick = () => { TF.f = b.dataset.f; draw(); }));
    };
    $('#tq').oninput = e => { TF.q = e.target.value; draw(); };
    draw();
  }

  /* ═════════ 해보기 (교구) 붙이기 ═════════ */
  function mountLab(root, lab, onDone) {
    root.innerHTML = `<div class="lab2"><div class="lside">
        <div class="note info">${M(lab.intro)}</div><div class="ctl"></div><div class="rd"></div>
        <h4 class="h">미션</h4><ul class="miss"></ul><div class="ldone"></div></div>
      <div class="lmain"><div class="labstage"></div><div class="labbar"></div></div></div>`;
    const stage = $('.labstage', root), bar = $('.labbar', root), ctl = $('.ctl', root);
    let missions = [], done = new Set();
    const api = {
      stage, bar, ctl, M, tex: K.tex, plane: K.plane, drag: K.drag, svgEl: K.svgEl, num: K.num, sgn: K.sgn, poly: K.poly, frac: K.frac, gcd: K.gcd, R,
      read(html) { $('.rd', root).innerHTML = html ? `<div class="read">${html}</div>` : ''; },
      setBar(html) { bar.innerHTML = html; },
      slider(label, min, max, step, val, on, fmt) {
        const id = 'sl' + Math.random().toString(36).slice(2, 7);
        const w = document.createElement('div'); w.className = 'sl';
        w.innerHTML = `<label for="${id}"><span>${M(label)}</span><output></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
        ctl.appendChild(w);
        const inp = $('input', w), out = $('output', w);
        const f = () => { const v = +inp.value; out.textContent = fmt ? fmt(v) : v; on(v); };
        inp.addEventListener('input', f);
        out.textContent = fmt ? fmt(val) : val;
        return { el: inp, set(v) { inp.value = v; out.textContent = fmt ? fmt(+v) : v; } };
      },
      choice(label, opts, val, on) {
        const w = document.createElement('div'); w.className = 'sl';
        w.innerHTML = `<label><span>${M(label)}</span></label><div class="seg">${opts.map(([v, t]) => `<button data-v="${v}" aria-pressed="${v === val}">${M(t)}</button>`).join('')}</div>`;
        ctl.appendChild(w);
        $$('button', w).forEach(b => (b.onclick = () => { $$('button', w).forEach(x => x.setAttribute('aria-pressed', x === b)); on(b.dataset.v); }));
        return w;
      },
      button(text, on, pri) { const b = document.createElement('button'); b.className = 'btn sm' + (pri ? ' pri' : ''); b.innerHTML = M(text); b.onclick = on; let r = $('.row.btns', ctl); if (!r) { r = document.createElement('div'); r.className = 'row btns'; ctl.appendChild(r); } r.appendChild(b); return b; },
      missions(list) { missions = list; drawMiss(); },
      check(state) {
        let newly = false;
        missions.forEach((m, i) => { if (!done.has(i)) { let ok = false; try { ok = m.ok(state); } catch (e) {} if (ok) { done.add(i); newly = true; } } });
        if (newly) {
          drawMiss();
          if (done.size === missions.length) { SFX.play('win'); $('.ldone', root).innerHTML = `<div class="note"><b>미션을 모두 깼어요!</b>${onDone ? '이제 문제를 풀어 볼까요?' : '다른 값으로도 더 움직여 보세요.'}</div>`; onDone && onDone(); }
          else SFX.play('ok');
        }
      },
      sfx: k => SFX.play(k)
    };
    function drawMiss() { $('.miss', root).innerHTML = missions.map((m, i) => `<li class="${done.has(i) ? 'ok' : ''}"><i>${done.has(i) ? '✓' : i + 1}</i><span>${M(m.t)}</span></li>`).join(''); $('.h', root).hidden = !missions.length; }
    drawMiss();
    let inst = {};
    try { inst = lab.mount(api) || {}; } catch (e) { console.error(e); stage.textContent = '교구를 불러오지 못했어요.'; }
    return { destroy() { try { inst.destroy && inst.destroy(); } catch (e) {} } };
  }

  /* ═════════ 교구 화면 ═════════ */
  function pageTool(id) {
    setMenu('tools');
    const t = D.toolById[id]; if (!t) return pageTools();
    const g = grp(t.g);
    const same = D.tools.filter(x => x !== t && x.field === t.field).concat(D.tools.filter(x => x !== t && x.g === t.g && x.field !== t.field)).slice(0, 4);
    main().innerHTML = `<div class="wrap">${crumbs([['홈', '#home'], ['교구실', '#tools'], [g.title + ' 교구', '#tools-' + t.g], [t.t]])}
      <section class="tool" id="tool" style="${cvar(g.c)}">
        <div class="thead"><span class="lv">${esc(g.title)}</span><h1>${M(t.t)}</h1><span class="ttag">${esc(t.field)}</span><span class="sp"></span>
          <button class="btn sm" id="reset">처음부터</button><button class="btn sm" id="big">크게 보기</button></div>
        <div id="lab"></div>
        ${t.unit ? `<div class="gostudy"><a class="btn" href="#u-${t.unit.id}">이 교구로 배우는 단원: ${M(t.unit.t)} →</a></div>` : ''}
      </section>
      <h2 class="sec">같은 분야 · ${esc(t.field)}</h2><div class="grid">${same.map(toolCard).join('')}</div></div>`;
    let L = mountLab($('#lab'), t.lab);
    cleanup.push(() => L.destroy());
    $('#reset').onclick = () => { L.destroy(); L = mountLab($('#lab'), t.lab); };
    const big = () => { const on = $('#tool').classList.toggle('big'); $('#big').textContent = on ? '닫기 (Esc)' : '크게 보기'; document.body.style.overflow = on ? 'hidden' : ''; };
    $('#big').onclick = big;
    const esck = e => { if (e.key === 'Escape' && $('#tool') && $('#tool').classList.contains('big')) big(); };
    addEventListener('keydown', esck); cleanup.push(() => { removeEventListener('keydown', esck); document.body.style.overflow = ''; });
  }

  /* ═════════ 교과 목록 ═════════ */
  function trackBlock(t, open) {
    const parts = [];
    t.units.forEach(u => { let p = parts[u._pi]; if (!p) p = parts[u._pi] = { name: u._part, units: [] }; p.units.push(u); });
    const m = mastered(t);
    return `<section class="trk" style="${cvar(t.c)}">
      <button data-open="${t.key}"><span class="badge">${esc(t.short)}</span><span><b>${esc(t.title)}</b><small>${parts.length}개 대단원 · ${t.units.length}개 소단원 · 마스터 ${m}</small></span><span class="open">${open ? '접기 ▲' : '열기 →'}</span></button>
      ${open ? `<div class="parts">${parts.map((p, i) => `<div class="part"><button><span class="rn">${ROMAN[i]}</span><b>${esc(p.name)}</b><span class="cnt">${p.units.filter(u => P(u.id).m).length}/${p.units.length}</span></button>
        <ul class="subs">${p.units.map(u => `<li><a href="#u-${u.id}"><span class="k">${u._si}</span><span class="tl">${M(u.t)}</span>${P(u.id).m ? '<span class="ms">✓ 마스터</span>' : ''}<span class="tt">${u.tool ? esc(u.tool.t) : ''}</span></a></li>`).join('')}</ul></div>`).join('')}</div>` : ''}
    </section>`;
  }
  const OPEN = {};
  function pageCourses() {
    setMenu('courses');
    const total = D.units.length;
    const draw = () => {
      main().innerHTML = `<div class="wrap narrow">${crumbs([['홈', '#home'], ['교과 목록']])}
        <h1 class="pg">교과 목록</h1><p class="pg">${CFG.tracks.map(t => esc(t.title)).join(' · ')} · ${total}개 소단원 · 과정을 펼쳐 단원 고르기</p>
        ${CFG.tracks.map(t => trackBlock(t, OPEN[t.key] !== false)).join('')}</div>`;
      $$('[data-open]').forEach(b => (b.onclick = () => { OPEN[b.dataset.open] = OPEN[b.dataset.open] === false; draw(); }));
    };
    draw();
  }
  function pageTrack(key) {
    setMenu('courses');
    const t = CFG.tracks.find(x => x.key === key); if (!t) return pageCourses();
    const m = mastered(t);
    main().innerHTML = `<div class="wrap narrow">${crumbs([['홈', '#home'], ['교과 목록', '#courses'], [t.title]])}
      <h1 class="pg">${esc(t.title)}</h1><p class="pg">${esc(t.sub)} · 대단원을 펼쳐 소단원 고르기 · 연속 5문제 정답이면 마스터</p>
      <div class="row" style="margin-bottom:18px"><span class="btn" style="${cvar(t.c)}"><b style="color:var(--c)">${m}</b> / ${t.units.length} 마스터</span><a class="btn" href="#words-${t.key}">${esc(t.short)} 용어 단어장</a><a class="btn" href="#courses">교과 목록 보기</a></div>
      ${trackBlock(t, true)}</div>`;
    $('[data-open]').onclick = () => (location.hash = 'courses');
  }

  /* ═════════ 영상 재생기 ═════════ */
  function Player(root, unit, onEnd) {
    const V = unit.video;
    root.innerHTML = `<div class="player"><div class="screen"><div class="vboard"></div><button class="cover"><span>▶ 영상 보기 · 장면 ${V.length}개</span></button></div>
      <div class="ctrl"><button class="pbtn" data-a="prev" aria-label="앞 장면"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 4h2v12H5zM16 4v12L8 10z"/></svg></button>
        <button class="pbtn main" data-a="play" aria-label="재생"></button>
        <button class="pbtn" data-a="next" aria-label="다음 장면"><svg viewBox="0 0 20 20" fill="currentColor"><path d="M13 4h2v12h-2zM4 4v12l8-6z"/></svg></button>
        <div class="segs"></div><span class="cnt2"></span>
        <button class="pbtn" data-a="snd" aria-label="소리 끄기"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor"/><path d="M13 7.5a3.5 3.5 0 0 1 0 5M15.5 5a7 7 0 0 1 0 10"/></svg></button></div>
      <div class="sub" aria-live="polite"></div></div>
      <details class="scr"><summary>영상 대본 보기 (누르면 그 장면으로)</summary><ol class="script">${V.map((s, i) => `<li data-i="${i}">${M(s.say)}</li>`).join('')}</ol></details>`;
    const vb = $('.vboard', root), scr = $('.screen', root);
    const S = new K.Stage(vb);
    const st = { i: 0, playing: false, timer: null, dead: false };
    const fit = () => { const w = scr.clientWidth; vb.style.transform = `scale(${w / 960})`; };
    const ro = new ResizeObserver(fit); ro.observe(scr); fit();
    const dur = s => Math.max(3.2, K.voiceOf(s).length * 0.115 + 1.2);
    function show(i, animate) {
      S.instant = true; vb.classList.add('instant'); S.clear();
      for (let j = 0; j < i; j++) try { V[j].run(S); } catch (e) { console.error(e); }
      void vb.offsetWidth;
      S.instant = !animate; vb.classList.toggle('instant', !animate);
      try { V[i].run(S); } catch (e) { console.error(e); }
      S.instant = false; vb.classList.remove('instant');
      $('.sub', root).innerHTML = '<span>' + M(V[i].say) + '</span>';
      st.i = i; segs();
    }
    function segs() {
      $('.segs', root).innerHTML = V.map((_, i) => `<i data-i="${i}" class="${i < st.i ? 'done' : i === st.i ? 'now' + (st.playing ? '' : ' paused') : ''}" style="--dur:${dur(V[i])}s"><b style="${i < st.i ? 'width:100%' : ''}"></b></i>`).join('');
      $$('.segs i', root).forEach(s => (s.onclick = () => go(+s.dataset.i)));
      $('.cnt2', root).textContent = `${st.i + 1} / ${V.length}`;
      $('[data-a="play"]', root).innerHTML = st.playing ? '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z"/></svg>' : '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.5v13l11-6.5z"/></svg>';
      $$('.script li', root).forEach((li, i) => { li.classList.toggle('now', i === st.i); li.classList.toggle('seen', i < st.i); });
    }
    function go(i) {
      if (i < 0 || i >= V.length || st.dead) return;
      $('.cover', root).hidden = true;
      clearTimeout(st.timer); TTS.stop(); show(i, true);
      if (i === V.length - 1) onEnd && onEnd();
      if (st.playing) narrate();
    }
    function narrate() {
      const my = st.i, s = V[my]; clearTimeout(st.timer);
      const next = () => { if (!st.playing || st.i !== my || st.dead) return; if (st.i < V.length - 1) go(st.i + 1); else { st.playing = false; segs(); onEnd && onEnd(); } };
      const t0 = Date.now();
      if (TTS.ok && TTS.on) TTS.say(K.voiceOf(s), ok => { if (st.dead) return; if (!ok) { st.timer = setTimeout(next, Math.max(0, dur(s) * 1000 - (Date.now() - t0))); return; } st.timer = setTimeout(next, 700); });
      else st.timer = setTimeout(next, dur(s) * 1000);
    }
    function play() { $('.cover', root).hidden = true; st.playing = true; if (st.i >= V.length - 1 && st.i) go(0); else { show(st.i, true); narrate(); } segs(); }
    function pause() { st.playing = false; clearTimeout(st.timer); TTS.stop(); segs(); }
    $('.cover', root).onclick = play;
    $('[data-a="play"]', root).onclick = () => (st.playing ? pause() : play());
    $('[data-a="prev"]', root).onclick = () => go(st.i - 1);
    $('[data-a="next"]', root).onclick = () => go(st.i + 1);
    $('[data-a="snd"]', root).onclick = function () { TTS.on = SFX.on = !TTS.on; this.style.opacity = TTS.on ? 1 : 0.45; if (st.playing) { TTS.stop(); narrate(); } };
    $$('.script li', root).forEach(li => (li.onclick = () => go(+li.dataset.i)));
    show(0, false); $('.sub', root).innerHTML = '<span>' + M(V[0].say) + '</span>';
    return { destroy() { st.dead = true; clearTimeout(st.timer); TTS.stop(); ro.disconnect(); }, go };
  }

  /* ═════════ 문제 (연속 5문제 = 마스터) ═════════ */
  function Quiz(root, unit, onMaster) {
    const p = P(unit.id);
    const st = { pool: [], q: null, streak: 0, answered: false, picked: null, fb: '' };
    const nextQ = () => { if (!st.pool.length) st.pool = R.shuffle(K.makeQs(unit)); st.q = st.pool.pop(); st.answered = false; st.picked = null; st.fb = ''; draw(); };
    function draw() {
      const q = st.q;
      root.innerHTML = `<div class="streak">${[0, 1, 2, 3, 4].map(i => `<i class="${i < st.streak ? 'on' : ''}"></i>`).join('')}<span>연속 5문제를 맞히면 마스터</span>${p.m ? '<span class="ms">✓ 마스터</span>' : ''}</div>
        <div class="ask">${M(q.q)}</div>
        <div class="choices">${q.c.map((c, i) => `<button data-c="${i}" ${st.answered ? 'disabled' : ''} class="${st.answered ? (i === q.a ? 'right' : i === st.picked ? 'wrong' : '') : ''}"><i>${'①②③④⑤'[i]}</i><span>${M(c)}</span></button>`).join('')}</div>
        <div style="margin-top:12px">${st.fb}</div>
        <div class="row" style="margin-top:12px">${st.answered ? '' : '<button class="btn sm" data-a="idk">모르겠어요</button>'}<span style="flex:1"></span>${st.answered ? '<button class="btn pri" data-a="next">다음 문제 →</button>' : ''}</div>`;
      $$('[data-c]', root).forEach(b => (b.onclick = () => answer(+b.dataset.c)));
      const idk = $('[data-a="idk"]', root); if (idk) idk.onclick = () => answer(-1);
      const nx = $('[data-a="next"]', root); if (nx) { nx.onclick = nextQ; nx.focus({ preventScroll: true }); }
    }
    function answer(c) {
      if (st.answered) return;
      const q = st.q, ok = c === q.a; st.answered = true; st.picked = c;
      st.streak = ok ? st.streak + 1 : 0;
      p.best = Math.max(p.best || 0, st.streak);
      SFX.play(ok ? 'ok' : 'bad');
      let extra = '';
      if (ok && st.streak >= 5 && !p.m) { p.m = 1; extra = '<br><b>🎉 연속 5문제 정답! 이 단원을 마스터했어요.</b>'; SFX.play('win'); onMaster && onMaster(); }
      save();
      st.fb = `<div class="note ${ok ? '' : c < 0 ? 'info' : 'bad'}"><b>${ok ? '정답이에요!' : c < 0 ? '정답은 ' + '①②③④⑤'[q.a] + ' 이에요' : '아쉬워요. 정답은 ' + '①②③④⑤'[q.a]}</b>${M(q.why || '')}${extra}</div>`;
      draw();
    }
    nextQ();
  }

  /* ═════════ 단원 노트 ═════════ */
  function pageUnit(id) {
    setMenu('courses');
    const u = D.unitById[id]; if (!u) return pageCourses();
    const t = u._track, i = t.units.indexOf(u), prev = t.units[i - 1], next = t.units[i + 1];
    const p = P(u.id);
    main().innerHTML = `<div class="wrap narrow" style="${cvar(t.c)}">
      <div class="row" style="justify-content:space-between">${crumbs([['홈', '#home'], ['교과 목록', '#courses'], [t.title, '#c-' + t.key], [ROMAN[u._pi] + '. ' + u._part]])}<a class="btn sm" href="#c-${t.key}">단원 목록</a></div>
      <div class="uh"><div><span class="code">${u._code}</span><h1>${M(u.t)}</h1><p>${M(u.lead)}</p></div><span class="sp"></span>${u.words && u.words.length ? `<button class="btn sm" id="wcard">${ROMAN[u._pi]} 용어 카드</button>` : ''}</div>
      <section class="box"><h2>영상으로 배우기 <small>칠판에 그려지며 설명을 읽어 줘요</small></h2><div id="vid"></div></section>
      <section class="box"><h2>개념 정리</h2><div class="cgrid">${u.summary.map((s, k) => `<div><b>${k + 1}</b>${M(s)}</div>`).join('')}</div></section>
      ${u.lab ? `<section class="box lab"><h2>직접 해보기 <small>${u.tool ? esc(u.tool.t) : ''}</small><span class="sp"></span>${u.tool ? `<a class="btn sm" href="#t-${u.id}">교구실에서 크게 →</a>` : ''}</h2><div id="lab"></div></section>` : ''}
      <section class="box quiz"><h2>문제 풀기 <small>풀 때마다 새 문제</small></h2><div id="quiz"></div></section>
      <div class="unav">${prev ? `<a class="btn" href="#u-${prev.id}">← ${M(prev.t)}</a>` : '<span></span>'}${next ? `<a class="btn pri" href="#u-${next.id}">${M(next.t)} →</a>` : `<a class="btn pri" href="#c-${t.key}">단원 목록으로</a>`}</div>
    </div>`;
    const pl = Player($('#vid'), u, () => { p.v = 1; save(); });
    cleanup.push(() => pl.destroy());
    if (u.lab) { const L = mountLab($('#lab'), u.lab, () => { p.l = 1; save(); }); cleanup.push(() => L.destroy()); }
    Quiz($('#quiz'), u);
    const wc = $('#wcard');
    if (wc) wc.onclick = () => {
      const part = t.units.filter(x => x._pi === u._pi && x.words);
      const md = document.createElement('div'); md.className = 'modal';
      md.innerHTML = `<div class="in" style="${cvar(t.c)}"><h2>${ROMAN[u._pi]}. ${esc(u._part)} 용어 카드<button class="btn sm">닫기</button></h2><div class="words">${part.flatMap(x => x.words).map(w => `<div class="word"><b>${M(w[0])}</b><span>${M(w[1])}</span></div>`).join('')}</div></div>`;
      document.body.appendChild(md);
      const close = () => { md.remove(); removeEventListener('keydown', ek); };
      const ek = e => e.key === 'Escape' && close();
      addEventListener('keydown', ek);
      md.onclick = e => { if (e.target === md || e.target.tagName === 'BUTTON') close(); };
      cleanup.push(close);
    };
  }

  /* ═════════ 용어 단어장 ═════════ */
  const WF = { t: 'all', q: '' };
  function pageWords(tk) {
    setMenu('words');
    if (tk) WF.t = tk;
    main().innerHTML = `<div class="wrap">${crumbs([['홈', '#home'], ['용어 단어장']])}
      <h1 class="pg">용어 단어장</h1><p class="pg">단원마다 꼭 알아야 할 낱말 · 단원 이름을 누르면 그 단원으로 가요</p>
      <div class="filters"><div class="pills" id="wt"></div><input id="wq" placeholder="용어·뜻으로 찾기" value="${esc(WF.q)}"></div><div id="wl"></div></div>`;
    const draw = () => {
      $('#wt').innerHTML = [['all', '전체']].concat(CFG.tracks.map(t => [t.key, t.title])).map(([k, n]) => `<button data-t="${k}" aria-pressed="${WF.t === k}">${esc(n)}</button>`).join('');
      const q = WF.q.trim().toLowerCase();
      const html = D.units.filter(u => u.words && (WF.t === 'all' || u._track.key === WF.t)).map(u => {
        const ws = u.words.filter(w => !q || (w[0] + ' ' + w[1]).toLowerCase().includes(q));
        if (!ws.length) return '';
        return `<div class="wgroup" style="${cvar(u._track.c)}"><h3><span class="lv">${esc(u._track.short)} ${u._code}</span><a href="#u-${u.id}">${M(u.t)} →</a></h3><div class="words">${ws.map(w => `<div class="word"><b>${M(w[0])}</b><span>${M(w[1])}</span></div>`).join('')}</div></div>`;
      }).join('');
      $('#wl').innerHTML = html || '<p class="empty">찾는 용어가 없어요.</p>';
      $$('#wt button').forEach(b => (b.onclick = () => { WF.t = b.dataset.t; draw(); }));
    };
    $('#wq').oninput = e => { WF.q = e.target.value; draw(); };
    draw();
  }

  /* ── 주소 따라 화면 바꾸기 ── */
  function route() {
    cleanup.forEach(f => { try { f(); } catch (e) {} }); cleanup = [];
    TTS.stop();
    const h = decodeURIComponent(location.hash.slice(1));
    let m;
    if (!h || h === 'home') pageHome();
    else if ((m = h.match(/^tools(?:-(.+))?$/))) pageTools(m[1]);
    else if ((m = h.match(/^t-(.+)$/))) pageTool(m[1]);
    else if (h === 'courses') pageCourses();
    else if ((m = h.match(/^c-(.+)$/))) pageTrack(m[1]);
    else if ((m = h.match(/^u-(.+)$/))) pageUnit(m[1]);
    else if ((m = h.match(/^words(?:-(.+))?$/))) pageWords(m[1]);
    else pageHome();
    scrollTo(0, 0);
  }

  function start(cfg) {
    CFG = cfg; KEY = 'hs-prep-lab-' + cfg.key; load(); prep(); shell();
    if (cfg.brand) document.documentElement.style.setProperty('--brand', cfg.brand);
    addEventListener('hashchange', route); route();
    window.__lab = { D, SAVE: () => SAVE, route };
  }
  try { const th = localStorage.getItem('hs-prep-theme'); if (th) document.documentElement.dataset.theme = th; } catch (e) {}

  /* ── 기본 그림 (80×80) ── */
  const ICONS = {
    dot: '<circle cx="40" cy="40" r="14" fill="currentColor" fill-opacity=".25"/>',
    parabola: '<path d="M10 66h60M40 12v60" stroke-opacity=".35"/><path d="M14 16q26 90 52 0"/><circle cx="40" cy="61" r="4" fill="currentColor"/>',
    cubic: '<path d="M10 40h60" stroke-opacity=".35"/><path d="M12 70C26 0 38 70 46 40S62 6 70 10"/>',
    area: '<rect x="12" y="12" width="34" height="34" fill="currentColor" fill-opacity=".25"/><rect x="46" y="12" width="20" height="34" fill="currentColor" fill-opacity=".12"/><rect x="12" y="46" width="34" height="20" fill="currentColor" fill-opacity=".12"/><rect x="46" y="46" width="20" height="20" fill="currentColor" fill-opacity=".35"/>',
    divide: '<path d="M14 26h52M14 26v40M30 40h30M30 54h30" /><circle cx="22" cy="40" r="3" fill="currentColor"/>',
    equal: '<path d="M12 60C30 10 50 10 68 60" stroke-opacity=".35" stroke-width="9"/><path d="M12 60C30 10 50 10 68 60"/>',
    factor: '<rect x="10" y="22" width="26" height="36" rx="6"/><rect x="44" y="22" width="26" height="36" rx="6" fill="currentColor" fill-opacity=".2"/><path d="M36 40h8"/>',
    complex: '<path d="M10 40h60M40 10v60" stroke-opacity=".35"/><path d="M40 40l18-18" /><circle cx="58" cy="22" r="5" fill="currentColor"/><path d="M60 40a20 20 0 0 1-20 20" stroke-dasharray="4 5"/>',
    disc: '<path d="M10 50h60" stroke-opacity=".35"/><path d="M14 14q26 70 52 0"/><path d="M14 30q26 70 52 0" stroke-opacity=".45"/><circle cx="29" cy="50" r="4" fill="currentColor"/><circle cx="51" cy="50" r="4" fill="currentColor"/>',
    roots: '<path d="M10 52h60" stroke-opacity=".35"/><path d="M12 70C22 20 32 30 40 52s18 30 28-40"/><circle cx="18" cy="52" r="4" fill="currentColor"/><circle cx="40" cy="52" r="4" fill="currentColor"/><circle cx="60" cy="52" r="4" fill="currentColor"/>',
    ineq: '<path d="M8 40h64" /><path d="M24 40h32" stroke-width="10" stroke-opacity=".3"/><circle cx="24" cy="40" r="5" fill="currentColor"/><circle cx="56" cy="40" r="5" fill="currentColor"/>',
    tree: '<circle cx="40" cy="14" r="5" fill="currentColor"/><path d="M40 18L20 40M40 18l20 22M20 44l-8 20M20 44l8 20M60 44l-8 20M60 44l8 20"/><circle cx="20" cy="42" r="4" fill="currentColor"/><circle cx="60" cy="42" r="4" fill="currentColor"/>',
    perm: '<rect x="8" y="28" width="18" height="24" rx="4" fill="currentColor" fill-opacity=".25"/><rect x="31" y="28" width="18" height="24" rx="4"/><rect x="54" y="28" width="18" height="24" rx="4" fill="currentColor" fill-opacity=".5"/><path d="M17 20q23-14 46 0" stroke-dasharray="4 5"/>',
    matrix: '<path d="M18 12h-6v56h6M62 12h6v56h-6"/><circle cx="30" cy="28" r="4" fill="currentColor"/><circle cx="50" cy="28" r="4" fill="currentColor"/><circle cx="30" cy="52" r="4" fill="currentColor"/><circle cx="50" cy="52" r="4" fill="currentColor"/>',
    dist: '<path d="M14 64L64 16" /><circle cx="14" cy="64" r="6" fill="currentColor"/><circle cx="64" cy="16" r="6" fill="currentColor"/><circle cx="34" cy="45" r="4" fill="currentColor" fill-opacity=".5"/><path d="M14 64h50V16" stroke-dasharray="4 5" stroke-opacity=".5"/>',
    lines: '<path d="M8 62L72 18"/><path d="M8 26l64 36" stroke-opacity=".5"/><circle cx="40" cy="40" r="5" fill="currentColor"/>',
    circle: '<circle cx="40" cy="44" r="22" fill="currentColor" fill-opacity=".15"/><path d="M6 20l68 30" /><circle cx="40" cy="44" r="3" fill="currentColor"/>',
    move: '<path d="M14 62l14-26 14 26z" fill="currentColor" fill-opacity=".2"/><path d="M40 40l14-26 14 26z"/><path d="M30 26q10-14 22-8" stroke-dasharray="4 5"/>',
    venn: '<circle cx="30" cy="40" r="20" fill="currentColor" fill-opacity=".2"/><circle cx="50" cy="40" r="20" fill="currentColor" fill-opacity=".2"/>',
    logic: '<path d="M12 40h22l10-14h24M44 54h24" /><circle cx="12" cy="40" r="4" fill="currentColor"/><path d="M60 20l8 6-8 6M60 48l8 6-8 6"/>',
    map: '<circle cx="18" cy="22" r="5" fill="currentColor"/><circle cx="18" cy="40" r="5" fill="currentColor"/><circle cx="18" cy="58" r="5" fill="currentColor"/><circle cx="62" cy="28" r="5"/><circle cx="62" cy="52" r="5"/><path d="M23 22l34 6M23 40l34-12M23 58l34-6"/>',
    hyper: '<path d="M10 46h60M46 10v60" stroke-opacity=".35" stroke-dasharray="4 5"/><path d="M12 42Q36 40 40 12M52 70Q56 50 70 50"/>',
    sqrt: '<path d="M10 66h60M14 10v60" stroke-opacity=".35"/><path d="M14 66C20 40 40 30 70 22"/>',
    trig: '<circle cx="26" cy="40" r="18" stroke-opacity=".5"/><path d="M26 40l13-12"/><path d="M44 40c4-16 8-16 13 0s9 16 15 0" /><circle cx="39" cy="28" r="3.5" fill="currentColor"/>',
    exp: '<path d="M10 66h60M14 10v60" stroke-opacity=".35"/><path d="M14 64C40 62 56 50 66 12"/><path d="M18 12C24 50 40 62 70 64" stroke-opacity=".45"/>',
    integral: '<path d="M10 66h60" stroke-opacity=".35"/><path d="M14 60C30 50 50 20 68 14"/><path d="M20 66v-10h10v10M30 66V48h10v18M40 66V34h10v32M50 66V24h10v42" fill="currentColor" fill-opacity=".2" stroke-width="2.5"/>',
    galton: '<circle cx="40" cy="14" r="3" fill="currentColor"/><circle cx="32" cy="24" r="3" fill="currentColor"/><circle cx="48" cy="24" r="3" fill="currentColor"/><circle cx="24" cy="34" r="3" fill="currentColor"/><circle cx="40" cy="34" r="3" fill="currentColor"/><circle cx="56" cy="34" r="3" fill="currentColor"/><path d="M16 70v-8M28 70v-18M40 70V46M52 70v-18M64 70v-8" stroke-width="7" stroke-opacity=".5"/>',
    seq: '<circle cx="14" cy="58" r="5" fill="currentColor"/><circle cx="30" cy="48" r="5" fill="currentColor"/><circle cx="46" cy="36" r="5" fill="currentColor"/><circle cx="62" cy="20" r="5" fill="currentColor"/><path d="M14 58L62 20" stroke-dasharray="3 5" stroke-opacity=".5"/>'
  };

  window.Lab = { start, icon, mountLab };
})();
