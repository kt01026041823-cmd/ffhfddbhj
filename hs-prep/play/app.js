/* 놀이터 — 화면과 진행 (수학 및 과목별 놀이터 공용) */
(function () {
  const { div, btn, shuf, frHTML } = PG.util;
  const GAMES = PG.games, byId = Object.fromEntries(GAMES.map(g => [g.id, g]));
  const KEY = 'hs-prep-play';
  const SUBJ = PG.subject || { id: 'math', title: '수학 놀이터', hello: '안녕! 나는 몽이야. 오늘도 같이 수학 놀이 해 볼까?', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] };
  const GK = SUBJ.id === 'math' ? 'grade' : 'grade_' + SUBJ.id;
  document.title = SUBJ.title + ' · 고등 준비 교실';
  const S = Object.assign({ grade: 1, coins: 0, best: {}, lv: {}, stickers: [], days: [], mission: {}, sound: true, voice: true, solved: 0, lect: {}, ulect: {}, rv: [], grad: 0, auto: false }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
  if (!SUBJ.grades.includes(S[GK])) S[GK] = SUBJ.grades.find(g => g >= (S.grade || 1)) || SUBJ.grades[SUBJ.grades.length - 1];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const app = document.getElementById('app');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const LS = PG.lessons || {};

  /* 소리 */
  let AC;
  function tone(f, d, type, vol, delay) {
    if (!S.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t = AC.currentTime + (delay || 0), o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(vol || .14, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d);
    } catch (e) {}
  }
  const sfx = {
    ok() { tone(660, .12); tone(990, .18, 'sine', .14, .1); }, bad() { tone(190, .25, 'square', .06); }, tap() { tone(560, .05, 'triangle', .08); },
    pop() { tone(320, .08, 'square', .06); }, coin() { tone(988, .07); tone(1318, .12, 'sine', .12, .07); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .2, 'sine', .14, i * .12)); }
  };
  function say(t, lang) {
    if (!S.voice || !window.speechSynthesis) return;
    try {
      speechSynthesis.cancel();
      const clean = lang ? String(t) : String(t).replace(/<[^>]+>/g, '').replace(/(\d+)\/(\d+)/g, '$2분의 $1').replace(/[\u{1F000}-\u{1FAFF}☀-➿️]/gu, '').replace(/□/g, '네모').replace(/×/g, '곱하기').replace(/÷/g, '나누기').replace(/−/g, '빼기').replace(/\+/g, '더하기').replace(/=\s*\?/g, '는?');
      const u = new SpeechSynthesisUtterance(clean); u.lang = lang || 'ko-KR'; u.rate = lang ? .85 : 1.03; speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* 마스코트 "몽이" (직접 그린 캐릭터) */
  function mascot(mood, size) {
    const mouth = { teach: 'M42 62 Q50 72 58 62', happy: 'M42 62 Q50 72 58 62', cheer: 'M40 60 Q50 76 60 60 Z', oops: 'M43 66 Q50 60 57 66', think: 'M44 65 H56' }[mood || 'happy'];
    const eyes = mood === 'cheer' ? '<path d="M33 46 q5 -6 10 0 M57 46 q5 -6 10 0" stroke="#2B2F45" stroke-width="3.5" fill="none" stroke-linecap="round"/>' : '<circle cx="38" cy="47" r="5" fill="#2B2F45"/><circle cx="62" cy="47" r="5" fill="#2B2F45"/><circle cx="39.5" cy="45.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="45.5" r="1.6" fill="#fff"/>';
    const teach = mood === 'teach';
    return `<svg class="mascot ${mood || ''}" width="${size || 72}" height="${size || 72}" viewBox="0 0 100 100" aria-hidden="true">
      ${teach ? '' : '<path d="M50 14 C50 6 58 2 64 6 C58 8 54 12 52 16" fill="#3DBE7A"/>'}
      <ellipse cx="50" cy="56" rx="38" ry="35" fill="#FFB547"/><ellipse cx="50" cy="66" rx="24" ry="18" fill="#FFD48A"/>
      <circle cx="26" cy="58" r="6" fill="#FF8A80" opacity=".55"/><circle cx="74" cy="58" r="6" fill="#FF8A80" opacity=".55"/>
      ${eyes}<path d="${mouth}" stroke="#2B2F45" stroke-width="3.5" fill="${mood === 'cheer' ? '#E5675A' : 'none'}" stroke-linecap="round"/>
      ${teach ? '<g fill="none" stroke="#2B2F45" stroke-width="2.6"><circle cx="38" cy="47" r="9.5"/><circle cx="62" cy="47" r="9.5"/><path d="M47.5 46 Q50 43 52.5 46"/></g><path d="M18 24 L50 10 L82 24 L50 36 Z" fill="#2B2F45"/><path d="M36 30 v10 q14 6 28 0 v-10" fill="#2B2F45"/><path d="M82 24 v15" stroke="#FFD43B" stroke-width="2.5"/><circle cx="82" cy="41" r="3.5" fill="#FFD43B"/>' : ''}</svg>`;
  }

  const STICK = ['🦊', '🐼', '🐯', '🐨', '🐸', '🐙', '🦄', '🐳', '🦖', '🐝', '🦋', '🐢', '🍉', '🍔', '🍦', '🍰', '🚀', '🚂', '🚁', '⛵', '🎸', '🎨', '🏆', '👑', '🌈', '🌋', '🪐', '💎', '🧸', '🎁'];
  const totalStars = () => Object.values(S.best).reduce((a, b) => a + b, 0);
  const lvOf = g => S.lv[g.id] || g.lv0 || clamp(1 + (S[GK] - g.g[0]), 1, 5);
  const inGrade = g => g.g[0] <= S[GK] && S[GK] <= g.g[1];

  /* 하루 미션: 날짜와 학년으로 정해지는 5게임 */
  function seeded(seed) { let x = seed % 2147483647 || 1; return () => (x = x * 16807 % 2147483647) / 2147483647; }
  function missionGames() {
    const d = new Date(), rnd = seeded(d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() + S[GK] * 7919);
    const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const cur = sh(GAMES.filter(inGrade)), rev = sh(GAMES.filter(g => g.g[1] < S[GK]));
    const out = cur.slice(0, rev.length ? 4 : 5).concat(rev.slice(0, 1));
    for (const g of sh(GAMES.filter(g => g.g[0] <= S[GK]))) { if (out.length >= 5) break; if (!out.includes(g)) out.push(g); }
    return out.slice(0, 5);
  }
  const MK = () => today() + '-' + (SUBJ.id === 'math' ? '' : SUBJ.id + '-') + S[GK];
  const missionDone = () => S.mission[MK()];

  const gn = g => (g <= 6 ? '초' + g : g <= 9 ? '중' + (g - 6) : '고' + (g - 9));
  /* ── 홈 ── */
  function home() {
    stopSpeech(); PG.focus = null;
    const ms = missionGames(), done = missionDone();
    const week = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; return [['일', '월', '화', '수', '목', '금', '토'][d.getDay()], S.days.includes(k), i === 6]; });
    let streak = 0; for (let i = 0; ; i++) { const d = new Date(); d.setDate(d.getDate() - i); const k = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; if (S.days.includes(k)) streak++; else if (i) break; else continue; if (i > 400) break; }
    app.innerHTML = `
      <header class="top"><a class="back" href="../index.html">← 고등 준비 교실</a><span class="sp"></span><span class="chip">⭐ ${totalStars()}</span><span class="chip">🪙 ${S.coins}</span></header>
      ${window.PLAY_SUBJECTS ? `<nav class="subj">${PLAY_SUBJECTS.map(([id, nm, ic]) => `<a href="?s=${id}" class="${id === SUBJ.id ? 'on' : ''}">${ic} ${nm}</a>`).join('')}</nav>` : ''}
      <section class="hello">${mascot(done ? 'cheer' : 'happy', 92)}<div><h1>${SUBJ.title}</h1><p>${done ? '오늘 미션 완료! 자유롭게 놀아도 좋아요 🎉' : SUBJ.hello}</p></div></section>
      <div class="grades">${SUBJ.grades.map(g => `<button data-g="${g}" class="${S[GK] === g ? 'on' : ''} ${g > 9 ? 'hi' : g > 6 ? 'mid' : ''}">${gn(g)}</button>`).join('')}</div>
      <section class="mission ${done ? 'done' : ''}">
        <div class="mh"><b>오늘의 미션</b><small>${gn(S[GK])} · 게임 5개 × 3문제</small></div>
        <div class="micons">${ms.map(g => `<span title="${g.t}"><i>${g.icon}</i><small>${g.t}</small></span>`).join('')}</div>
        <button class="go big" id="startM">${done ? '한 번 더 하기' : '미션 시작!'}</button>
      </section>
      ${lecBox()}${rvBox()}${SUBJ.id === 'eng' ? '<a class="vlink" href="../vocab/index.html"><i>📝</i><span><b>영단어 학습지</b><small>초등~고등 900단어 · Day별 단어장 · 플래시카드 · 인쇄용 시험지</small></span><em>열기 →</em></a>' : ''}
      <section class="week"><b>🔥 연속 ${streak}일</b><div>${week.map(([n, on, t]) => `<span class="${on ? 'on' : ''} ${t ? 't' : ''}"><i>${on ? '✔' : ''}</i>${n}</span>`).join('')}</div></section>
      ${unitSection()}
      ${PG.topics.map(([tp, col]) => {
        const list = GAMES.filter(g => g.topic === tp && g.g[0] <= S[GK]).sort((a, b) => inGrade(b) - inGrade(a) || b.g[0] - a.g[0]);
        if (!list.length) return '';
        return `<h2 style="--c:${col}">${tp}</h2><div class="cards">${list.map(g => `<button class="card" data-id="${g.id}" style="--c:${col}"><i>${g.icon}</i><b>${g.t}</b><small>${g.d}</small><span class="meta"><span class="st">${'★'.repeat(S.best[g.id] || 0)}<em>${'★'.repeat(3 - (S.best[g.id] || 0))}</em></span><span>${inGrade(g) ? '' : '복습 · '}Lv.${lvOf(g)}</span></span></button>`).join('')}</div>`;
      }).join('')}
      <nav class="dock"><button class="on">🏠<small>홈</small></button><button id="toNote">📒<small>개념 노트</small></button><button id="toStk">🎁<small>스티커</small></button><button id="snd">${S.sound ? '🔊' : '🔇'}<small>소리</small></button><button id="vc">${S.voice ? '🗣' : '🤐'}<small>읽어 주기</small></button></nav>`;
    app.querySelectorAll('.grades button').forEach(b => b.onclick = () => { S[GK] = +b.dataset.g; save(); sfx.tap(); home(); });
    app.querySelectorAll('.card').forEach(b => b.onclick = () => detail(byId[b.dataset.id]));
    app.querySelectorAll('[data-lec]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.lec.split(':'); k === 'g' ? lecture(byId[v]) : unitLecture(+v); });
    app.querySelectorAll('[data-u]').forEach(b => b.onclick = () => unitLecture(+b.dataset.u));
    const rvb = document.getElementById('rvGo'); if (rvb) rvb.onclick = review;
    const rvl = document.getElementById('rvList'); if (rvl) rvl.onclick = wrongNote;
    document.getElementById('toNote').onclick = notes;
    document.getElementById('startM').onclick = () => play(ms.map(g => ({ g, n: 3 })), true);
    document.getElementById('toStk').onclick = stickers;
    document.getElementById('snd').onclick = () => { S.sound = !S.sound; save(); home(); };
    document.getElementById('vc').onclick = () => { S.voice = !S.voice; save(); if (!S.voice) stopSpeech(); home(); };
    window.scrollTo(0, 0);
  }
  const stopSpeech = () => { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} };

  /* ── 놀이 ── */
  function play(queue, isMission) {
    const total = queue.reduce((a, q) => a + q.n, 0), res = queue.map(q => ({ g: q.g, n: q.n, miss: 0, first: 0 }));
    let qi = 0, ri = 0, step = 0, earned = 0, timers = [];
    const later = (f, ms) => timers.push(setTimeout(f, ms));
    app.innerHTML = `<div class="playtop"><button class="x" id="quit">✕</button><div class="prog">${Array.from({ length: total }, () => '<i></i>').join('')}</div><button class="x" id="hint" title="개념 힌트">💡</button><span class="chip" id="cn">🪙 ${S.coins}</span></div>
      <div class="gname" id="gname"></div>
      <div class="ask">${mascot('happy', 64)}<div class="bubble" id="q"></div><button class="spk" id="spk" title="다시 듣기">🔈</button></div>
      <div class="stage" id="stage"></div><div class="toast" id="toast"></div>`;
    document.getElementById('quit').onclick = () => { timers.forEach(clearTimeout); home(); };
    const $q = document.getElementById('q'), $st = document.getElementById('stage'), $toast = document.getElementById('toast'), $gn = document.getElementById('gname');
    const moodTo = m => { const old = app.querySelector('.ask .mascot'); if (old) old.outerHTML = mascot(m, 64); };
    const toast = (t, cls, ms) => { $toast.className = 'toast show ' + (cls || ''); $toast.innerHTML = t; clearTimeout($toast._t); $toast._t = setTimeout(() => ($toast.className = 'toast'), ms || 1400); };

    function round() {
      if (qi >= queue.length) return finish();
      const G = queue[qi].g, lv = lvOf(G), r = G.make(lv, S[GK]);
      let tries = 0, lock = false, logged = false;
      const LX = lessonFor(G), hb = document.getElementById('hint');
      hb.style.visibility = LX ? 'visible' : 'hidden';
      hb.onclick = () => { if (!LX) return; sfx.tap(); const h = $st.querySelector('.hintbox') || div($st, 'hintbox'); $st.prepend(h); h.innerHTML = `<b>📌 ${esc(LX.key)}</b><small>🔮 ${esc(LX.tip)}</small>`; say(LX.key); };
      $gn.innerHTML = `<i>${G.icon}</i> ${G.t} <small>Lv.${lv} · ${ri + 1}/${queue[qi].n}</small>`;
      $q.innerHTML = r.qh ? frHTML(r.q) : esc(r.q);
      moodTo('think'); $st.innerHTML = ''; $st.className = 'stage';
      app.querySelectorAll('.prog i').forEach((e, i) => e.className = i < step ? 'done' : i === step ? 'now' : '');
      say(r.q); document.getElementById('spk').onclick = () => say(r.q);
      if (r.vis) { const v = div($st, 'vis'); r.vis(v); }
      const ans = div($st, 'ans');
      const done = (ok, reset) => {
        if (lock) return;
        if (ok) {
          lock = true; sfx.ok(); moodTo('cheer');
          if (!tries) { res[qi].first++; earned += 2; }
          toast(pick(['정답! 🎉', '최고야! ✨', '멋져요! 👏', '딩동댕! 🔔']), 'ok'); S.solved++;
          later(next, 950);
        } else {
          tries++; res[qi].miss++; sfx.bad(); if (!logged) { logged = true; logWrong(G, r, $q, $st); } moodTo('oops'); $st.classList.remove('shake'); void $st.offsetWidth; $st.classList.add('shake');
          if (tries >= 2) { lock = true; toast('정답은 <b>' + ansHTML(r) + '</b>' + (LX ? `<small class="kl">📌 ${esc(LX.key)}</small>` : ''), 'bad', LX ? 3000 : 1400); later(next, LX ? 3200 : 2200); }
          else { toast('다시 한 번 해 볼까? 💪', 'bad'); reset && reset(); }
        }
      };
      const kit = { pad: (el, o, d) => pad(el, o, d), sfx: k => sfx[k] && sfx[k](), say: (t, l) => say(t, l), voice: () => S.voice };
      if (r.ui) r.ui(ans, done, kit);
      else if (r.mode === 'pick') pickUI(ans, r, done);
      else pad(ans, r, done);
    }
    function next() { step++; ri++; if (ri >= queue[qi].n) { qi++; ri = 0; } round(); }
    function finish() {
      stopSpeech();
      let starsAll = 0;
      res.forEach(x => {
        const st = x.miss === 0 ? 3 : x.miss <= Math.ceil(x.n / 2) ? 2 : 1; x.st = st; starsAll += st;
        S.best[x.g.id] = Math.max(S.best[x.g.id] || 0, st);
        const cur = lvOf(x.g); S.lv[x.g.id] = clamp(cur + (st === 3 ? 1 : st === 1 ? -1 : 0), 1, 5); x.lvNew = S.lv[x.g.id]; x.lvOld = cur;
      });
      let bonus = 0;
      if (isMission) { const k = MK(); if (!S.mission[k]) { bonus = 20; S.mission[k] = 1; } if (!S.days.includes(today())) S.days.push(today()); S.days = S.days.slice(-400); }
      const coins = earned + starsAll + bonus; S.coins += coins; save(); sfx.win();
      app.innerHTML = `<section class="result">${mascot('cheer', 120)}<h1>${isMission ? '오늘의 미션 완료!' : '잘했어요!'}</h1>
        <div class="rlist">${res.map(x => `<div><i>${x.g.icon}</i><b>${x.g.t}</b><span class="st">${'★'.repeat(x.st)}<em>${'★'.repeat(3 - x.st)}</em></span><small>${x.lvNew > x.lvOld ? `Lv.${x.lvNew} 레벨 업! ⬆` : x.lvNew < x.lvOld ? `Lv.${x.lvNew} 연습하기 좋아요` : `Lv.${x.lvNew}`}</small></div>`).join('')}</div>
        <p class="earn">🪙 +${coins} ${bonus ? '<small>(미션 보너스 +20 포함)</small>' : ''}</p>
        <div class="row"><button class="ghost" id="again">다시 하기</button><button class="go" id="stk">스티커 뽑으러 가기 🎁</button><button class="go" id="hm">홈으로</button></div></section>`;
      document.getElementById('again').onclick = () => play(queue, isMission);
      document.getElementById('stk').onclick = stickers;
      document.getElementById('hm').onclick = home;
      confetti();
    }
    round();
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  /* 숫자 패드 */
  function pad(el, r, done) {
    const w = div(el, 'pad'), disp = div(w, 'disp'), keys = div(w, 'keys'); let v = '';
    const upd = () => { disp.innerHTML = (v ? esc(v.replace('-', '−')) : '<span class="ph">?</span>') + (r.unit ? ` <small>${esc(r.unit)}</small>` : ''); };
    const press = k => {
      sfx.tap();
      if (k === '⌫') v = v.slice(0, -1);
      else if (k === '−') v = v[0] === '-' ? v.slice(1) : '-' + v;
      else if (k === '.') { if (!v.includes('.')) v = (v || '0') + '.'; }
      else if (v.length < 9) v = v === '0' ? k : v === '-0' ? '-' + k : v + k;
      upd();
    };
    ['7', '8', '9', '4', '5', '6', '1', '2', '3', r.dec ? '.' : r.neg ? '−' : '', '0', '⌫'].forEach(k => { const b = btn(keys, 'k' + (k ? '' : ' empty'), k); if (k) b.onclick = () => press(k); });
    const ok = btn(w, 'go', '확인');
    const submit = () => { if (!v || !isFinite(parseFloat(v))) return; done(Math.abs(parseFloat(v) - Number(r.ans)) < 1e-6, () => { v = ''; upd(); }); };
    ok.onclick = submit;
    const kd = e => { if (!document.body.contains(w)) return removeEventListener('keydown', kd); if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('⌫'); else if (e.key === '.' && r.dec) press('.'); else if (e.key === '-' && r.neg) press('−'); else if (e.key === 'Enter') submit(); };
    addEventListener('keydown', kd);
    upd();
  }
  /* 고르기 */
  function pickUI(el, r, done) {
    const g = div(el, 'picks' + (r.long ? ' long' : '') + (r.opts.length > 3 ? '' : r.opts.length === 2 ? ' two2' : ' three'));
    r.opts.forEach(o => {
      const b = btn(g, 'tile', r.fmt ? r.fmt(o) : esc(o));
      b.onclick = () => { const ok = String(o) === String(r.ans); b.classList.add(ok ? 'yes' : 'no'); if (!ok) b.disabled = true; done(ok); };
    });
  }

  /* ── 스티커 ── */
  function stickers() {
    stopSpeech();
    app.innerHTML = `<header class="top"><button class="back" id="bk">← 홈</button><span class="sp"></span><span class="chip">🪙 ${S.coins}</span></header>
      <section class="stk"><h1>스티커북 <small>${S.stickers.length} / ${STICK.length}</small></h1>
      <div class="draw">${mascot('happy', 80)}<div><p>코인 30개로 스티커를 하나 뽑을 수 있어요!</p><button class="go" id="gacha" ${S.coins < 30 || S.stickers.length >= STICK.length ? 'disabled' : ''}>🎁 뽑기 (🪙30)</button></div></div>
      <div class="sgrid">${STICK.map(s => `<span class="${S.stickers.includes(s) ? 'got' : ''}">${S.stickers.includes(s) ? s : '?'}</span>`).join('')}</div></section>`;
    document.getElementById('bk').onclick = home;
    document.getElementById('gacha').onclick = () => {
      const left = STICK.filter(s => !S.stickers.includes(s)); if (!left.length || S.coins < 30) return;
      const s = pick(left); S.coins -= 30; S.stickers.push(s); save(); sfx.win();
      const m = div(document.body, 'reveal', `<div><span>${s}</span><b>새 스티커!</b><button class="go">좋아요</button></div>`);
      m.querySelector('button').onclick = () => { m.remove(); stickers(); };
      confetti();
    };
  }

  function confetti() {
    const c = div(document.body, 'confetti');
    for (let i = 0; i < 40; i++) { const p = div(c, ''); p.style.left = Math.random() * 100 + '%'; p.style.background = pick(['#FF9F43', '#4C7DFF', '#22A06B', '#E5675A', '#FFD43B', '#9B6BFF']); p.style.animationDelay = Math.random() * .5 + 's'; p.style.transform = `rotate(${Math.random() * 360}deg)`; }
    setTimeout(() => c.remove(), 2600);
  }

  /* ════════ 몽이 선생님의 개념 강의 · 오답 복습 · 개념 노트 ════════ */
  const ansHTML = r => (r.fmt ? r.fmt(esc(r.show || r.ans)) : r.qh ? frHTML(r.show || r.ans) : esc(r.show || r.ans));
  const isGeneric = g => SUBJ.id !== 'math' && /-(card|ox|pair|quiz)$/.test(g.id);
  const lessonFor = g => LS[g.id] || null;
  const ukey = u => SUBJ.id + '|' + PG.unitGrade(S[GK]) + '|' + u.title;
  const curUnits = () => (PG.units ? PG.units(S[GK]) : []);
  const inl = s => frHTML(esc(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>');
  function md(src) {
    const lines = String(src).split('\n'); let title = '', html = '', ul = false;
    if (lines[0][0] === '#') title = lines.shift().slice(1);
    for (const l of lines) {
      const t = inl(l.replace(/^[=*>!]\s/, ''));
      if (/^\* /.test(l)) { if (!ul) { html += '<ul>'; ul = true; } html += `<li>${t}</li>`; continue; }
      if (ul) { html += '</ul>'; ul = false; }
      html += /^= /.test(l) ? `<div class="f">${t}</div>` : /^> /.test(l) ? `<div class="ex">${t}</div>` : /^! /.test(l) ? `<div class="warn">⚠️ ${t}</div>` : `<p>${t}</p>`;
    }
    if (ul) html += '</ul>';
    return { title, html, speech: [title].concat(lines.map(l => l.replace(/^[=*>!]\s/, ''))) };
  }
  /* 칠판 글을 읽기 좋게 */
  const spoken = t => String(t).replace(/\*\*|==/g, '').replace(/<[^>]+>/g, '').replace(/ = /g, ' 는 ').replace(/→/g, ', ').replace(/⟺/g, ', 즉 ').replace(/²/g, ' 제곱').replace(/³/g, ' 세제곱').replace(/√/g, '루트 ').replace(/°/g, '도').replace(/π/g, '파이').replace(/≠/g, ' 같지 않다 ').replace(/≤/g, ' 이하 ').replace(/≥/g, ' 이상 ').replace(/ < /g, ' 작다 ').replace(/ > /g, ' 크다 ').replace(/✔|✘|⚠️|…/g, ' ');
  function speakLines(lines, cb) {
    if (!S.voice || !window.speechSynthesis) { if (cb) setTimeout(cb, Math.max(3500, lines.join(' ').length * 85)); return; }
    try {
      speechSynthesis.cancel();
      const parts = lines.map(spoken).map(x => x.trim()).filter(Boolean);
      parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p.replace(/(\d+)\/(\d+)/g, '$2분의 $1').replace(/[\u{1F000}-\u{1FAFF}☀-➿️]/gu, '').replace(/×/g, '곱하기').replace(/÷/g, '나누기').replace(/−/g, '빼기').replace(/\+/g, '더하기')); u.lang = 'ko-KR'; u.rate = 1.02; if (i === parts.length - 1 && cb) u.onend = cb; speechSynthesis.speak(u); });
      if (!parts.length && cb) cb();
    } catch (e) { cb && cb(); }
  }
  const cho = s => String(s).replace(/[가-힣]/g, c => 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((c.charCodeAt(0) - 0xAC00) / 588)]);

  /* 홈: 오늘의 강의 */
  function lecBox() {
    let items = [], done = 0, total = 0;
    if (SUBJ.id === 'math') {
      const gl = GAMES.filter(g => inGrade(g) && LS[g.id]); total = gl.length; done = gl.filter(g => S.lect[g.id]).length;
      items = gl.filter(g => !S.lect[g.id]).concat(gl.filter(g => S.lect[g.id])).slice(0, 3).map(g => [g.icon, g.t, 'g:' + g.id, S.lect[g.id]]);
    } else {
      const us = curUnits(), sp = GAMES.filter(g => inGrade(g) && LS[g.id]);
      total = us.length + sp.length; done = us.filter(u => S.ulect[ukey(u)]).length + sp.filter(g => S.lect[g.id]).length;
      const ul = us.map((u, i) => ['📘', u.title, 'u:' + i, S.ulect[ukey(u)]]), gl = sp.map(g => [g.icon, g.t + ' 강의', 'g:' + g.id, S.lect[g.id]]);
      items = ul.concat(gl).sort((a, b) => !!a[3] - !!b[3]).slice(0, 3);
    }
    if (!total) return '';
    return `<section class="lecbox">${mascot('teach', 74)}<div class="lb"><b>📺 몽이 선생님의 오늘의 강의</b><small>${gn(S[GK])} · 강의 ${done}/${total}개 수강 · 칠판 강의 → 잠깐 퀴즈 → 암기 주문 → 연습</small>
      <div class="lecs">${items.map(([ic, t, k, d]) => `<button data-lec="${k}" class="${d ? 'done' : ''}"><i>${ic}</i><span>${esc(t)}</span>${d ? '<em>✔ 복습</em>' : '<em>▶ 듣기</em>'}</button>`).join('')}</div></div></section>`;
  }
  /* 홈: 오답 복습 */
  const myRv = () => S.rv.filter(x => x.sid === SUBJ.id);
  function rvBox() {
    const all = myRv(), due = all.filter(x => x.due <= dayNo());
    if (!all.length) return '';
    return `<section class="rvbox"><i>🧠</i><div><b>${due.length ? `오늘 복습할 카드 ${due.length}개` : '오늘 복습 끝! 👍'}</b><small>틀린 문제는 1·2·4·7·15일 뒤에 다시 나와요 · 오답 노트 ${all.length}개 · 졸업 ${S.grad}개</small></div>
      ${due.length ? '<button class="go" id="rvGo">복습</button>' : ''}<button class="ghost" id="rvList">노트</button></section>`;
  }
  /* 홈: 단원 강의 목록 (과목 놀이터) */
  function unitSection() {
    const us = curUnits(); if (!us.length) return '';
    return `<h2 style="--c:#9B6BFF">📺 단원 강의 <small class="h2s">${gn(PG.unitGrade(S[GK]))} 교과서 · 단원을 골라 강의 듣고 연습해요</small></h2>
      <div class="ulist">${us.map((u, i) => `<button class="unit ${S.ulect[ukey(u)] ? 'done' : ''}" data-u="${i}"><b>${esc(u.title)}</b><small>핵심 용어 ${u.terms.length}개${u.qs.length ? ` · 문제 ${u.qs.length}개` : ''}</small>${S.ulect[ukey(u)] ? '<em>✔ 수강</em>' : ''}</button>`).join('')}</div>`;
  }

  /* 게임 카드를 누르면: 강의 듣기 / 바로 놀기 */
  function detail(G) {
    stopSpeech();
    const LX = lessonFor(G), gen = isGeneric(G), m = div(document.body, 'sheet2');
    const lectured = LX && S.lect[G.id];
    m.innerHTML = `<div><button class="x cl">✕</button><div class="dt"><i>${G.icon}</i><div><b>${G.t}</b><small>${G.d} · Lv.${lvOf(G)} · <span class="st">${'★'.repeat(S.best[G.id] || 0)}<em>${'★'.repeat(3 - (S.best[G.id] || 0))}</em></span></small></div></div>
      ${LX ? `<button class="lecgo ${lectured ? 'done' : ''}" id="dl">${mascot('teach', 54)}<span><b>📺 개념 강의 듣기</b><small>${lectured ? '✔ 수강 완료 · 다시 들으며 복습해요' : `오늘의 목표: ${esc(LX.goal)}`}</small></span></button>
        <div class="keyline">📌 ${esc(LX.key)}</div>` : gen ? `<button class="lecgo" id="du">${mascot('teach', 54)}<span><b>📺 단원 강의 고르기</b><small>단원을 골라 강의를 듣고, 그 단원만 집중 연습해요</small></span></button>` : ''}
      <div class="row"><button class="go big" id="dp">🎮 ${LX && !lectured ? '강의 없이 바로 놀기' : '놀이 시작 (5문제)'}</button></div></div>`;
    const close = () => m.remove();
    m.onclick = e => { if (e.target === m) close(); };
    m.querySelector('.cl').onclick = close;
    m.querySelector('#dp').onclick = () => { close(); play([{ g: G, n: 5 }], false); };
    const dl = m.querySelector('#dl'); if (dl) dl.onclick = () => { close(); lecture(G); };
    const du = m.querySelector('#du'); if (du) du.onclick = () => { close(); const h = app.querySelector('.ulist'); h ? h.scrollIntoView({ behavior: 'smooth', block: 'center' }) : 0; };
  }

  /* 강의 화면 — steps: intro · slide · quiz · demo · tip · key */
  function lecture(G) {
    const LX = lessonFor(G); if (!LX) return play([{ g: G, n: 5 }], false);
    const steps = [{ k: 'intro', title: G.t, goal: LX.goal, icon: G.icon }];
    const QZ = LX.quiz.map(x => ({ q: x[0], a: x[1], w: x.slice(2, -1), why: x[x.length - 1] }));
    LX.s.forEach((x, i) => { steps.push(Object.assign({ k: 'slide' }, md(x))); if (i === 1 && QZ[0]) steps.push({ k: 'quiz', q: QZ[0] }); });
    QZ.slice(1).forEach(q => steps.push({ k: 'quiz', q }));
    if (LX.s.length < 2 && QZ[0]) steps.push({ k: 'quiz', q: QZ[0] });
    steps.push({ k: 'demo' }, { k: 'tip', tip: LX.tip }, { k: 'key', key: LX.key });
    runLecture(steps, {
      title: G.t, icon: G.icon, G,
      finish: () => { const first = !S.lect[G.id]; S.lect[G.id] = today(); if (first) S.coins += 5; save(); return first; },
      practice: () => play([{ g: G, n: 3 }], false)
    });
  }
  function unitLecture(i) {
    const us = curUnits(), u = us[i]; if (!u) return;
    const pool = us.flatMap(x => x.terms), T = u.terms.slice(0, 8);
    const steps = [{ k: 'intro', title: u.title, goal: `핵심 용어 ${T.length}개를 배우고${u.qs.length ? `, 교과서 문제 ${Math.min(2, u.qs.length)}개로 확인해요` : ', 초성 퀴즈로 확인해요'}`, icon: '📘' }];
    for (let j = 0; j < T.length; j += 2) {
      const pair = T.slice(j, j + 2);
      steps.push({ k: 'slide', title: `핵심 용어 ${j + 1}${pair.length > 1 ? '–' + (j + 2) : ''}`, html: pair.map(([t, d]) => `<div class="term"><b>${esc(t)}</b><p>${esc(d)}</p><small>🔑 초성 힌트: ${esc(cho(t))}</small></div>`).join(''), speech: pair.flatMap(([t, d]) => [t + '.', d]) });
      if (j % 4 === 2 || j + 2 >= T.length) {
        const [t, d] = pair[pair.length - 1], wr = shuf(pool.filter(x => x[0] !== t).map(x => x[0])).filter((x, k, a) => a.indexOf(x) === k).slice(0, 2);
        if (wr.length >= 1) steps.push({ k: 'quiz', q: { q: `"${d}" — 이 설명에 맞는 용어는? (초성 ${cho(t)})`, a: t, w: wr, why: '초성만 보고 떠올리는 연습이 기억을 단단하게 해요!' } });
      }
    }
    u.qs.slice(0, 2).forEach(q => { if (q.w.length) steps.push({ k: 'quiz', q: { q: q.q, a: q.a, w: q.w.slice(0, 2), why: q.why || '' } }); });
    const chant = T.slice(0, 6).map(x => x[0].replace(/\(.*?\)/g, '').trim().slice(0, 2)).join(' · ');
    steps.push({ k: 'tip', tip: `${chant} — 용어 앞 글자만 따서 외쳐 봐!` });
    steps.push({ k: 'key', key: `${u.title} 핵심 정리`, list: T });
    runLecture(steps, {
      title: u.title, icon: '📘',
      finish: () => { const k = ukey(u), first = !S.ulect[k]; S.ulect[k] = today(); if (first) S.coins += 5; save(); return first; },
      practice: () => {
        PG.focus = u;
        const q = ['card', 'ox', 'pair'].map(id => byId[SUBJ.id + '-' + id]).filter(Boolean).map(g => ({ g, n: g.id.endsWith('pair') ? 1 : 2 }));
        if (u.qs.length && byId[SUBJ.id + '-quiz']) q.push({ g: byId[SUBJ.id + '-quiz'], n: Math.min(2, u.qs.length) });
        play(q, false);
      }
    });
  }
  function runLecture(steps, o) {
    let i = 0, qOK = 0, qN = 0, timer;
    const go = n => { clearTimeout(timer); stopSpeech(); i = clamp(n, 0, steps.length - 1); draw(); };
    function draw() {
      const st = steps[i], last = i === steps.length - 1;
      app.innerHTML = `<div class="playtop"><button class="x" id="lq">✕</button><div class="prog">${steps.map((_, j) => `<i class="${j < i ? 'done' : j === i ? 'now' : ''}"></i>`).join('')}</div><button class="x ${S.auto ? 'on' : ''}" id="auto" title="자동 강의">${S.auto ? '⏸' : '▶'}</button></div>
        <div class="gname"><i>${o.icon}</i> ${esc(o.title)} <small>몽이 선생님의 강의</small></div>
        <div class="board" id="bd"></div>
        <div class="teach">${mascot(st.k === 'quiz' ? 'think' : st.k === 'key' ? 'cheer' : 'teach', 64)}<div class="lnav"><button class="ghost" id="pv" ${i ? '' : 'disabled'}>◀ 이전</button><button class="ghost" id="rp">🔈 듣기</button><button class="go" id="nx">${last ? '🎮 연습하러 가기' : st.k === 'intro' ? '강의 시작 ▶' : '다음 ▶'}</button></div></div>`;
      const bd = document.getElementById('bd'), nx = document.getElementById('nx');
      document.getElementById('lq').onclick = () => { clearTimeout(timer); home(); };
      document.getElementById('pv').onclick = () => go(i - 1);
      document.getElementById('auto').onclick = () => { S.auto = !S.auto; save(); draw(); };
      let lines = [];
      const auto = () => { if (S.auto && (st.k === 'slide' || st.k === 'intro')) timer = setTimeout(() => go(i + 1), 900); };
      if (st.k === 'intro') {
        bd.className = 'board intro'; bd.innerHTML = `<div class="big">${st.icon}</div><h2>${esc(st.title)}</h2><p>🎯 오늘의 목표: <mark>${esc(st.goal)}</mark></p><div class="flow"><span>📺 칠판 강의</span><span>⚡ 잠깐 퀴즈</span><span>🔮 암기 주문</span><span>📌 핵심 정리</span><span>🎮 연습</span></div><p class="sm">▶ 버튼을 누르면 몽이가 다음 장으로 넘기며 자동으로 강의해요.</p>`;
        lines = [`안녕! 몽이 선생님이에요. 오늘은 ${st.title}을 배워 볼 거예요.`, `목표는, ${st.goal}.`];
      } else if (st.k === 'slide') {
        bd.className = 'board'; bd.innerHTML = `<h2>${inl(st.title)}</h2>${st.html}`; lines = st.speech;
      } else if (st.k === 'quiz') {
        const { q, a, w, why } = st.q, opts = shuf([a].concat(w.filter(x => x && x !== a)));
        bd.className = 'board quiz'; bd.innerHTML = `<h2>⚡ 잠깐 퀴즈!</h2><p class="qq">${inl(q)}</p><div class="picks long"></div><div class="why"></div>`;
        const pk = bd.querySelector('.picks'), wy = bd.querySelector('.why'); let answered = false;
        nx.disabled = true;
        opts.forEach(op => { const b = btn(pk, 'tile', inl(op)); b.onclick = () => {
          if (answered) return; answered = true; qN++;
          const ok = op === a; if (ok) qOK++;
          b.classList.add(ok ? 'yes' : 'no'); pk.querySelectorAll('.tile').forEach((t, k) => { if (opts[k] === a) t.classList.add('yes'); });
          ok ? sfx.ok() : sfx.bad();
          wy.innerHTML = `${ok ? '⭕ 정답!' : `❌ 정답은 <b>${inl(a)}</b>`} ${why ? '— ' + inl(why) : ''}`; wy.className = 'why show ' + (ok ? 'ok' : 'bad');
          speakLines([ok ? '정답이에요!' : '아쉬워요. 정답은 ' + a, why]); nx.disabled = false;
        }; });
        lines = [q];
      } else if (st.k === 'demo') {
        bd.className = 'board demo';
        const G = o.G, r = G ? G.make(lvOf(G), S[GK]) : null;
        if (!r) { go(i + 1); return; }
        bd.innerHTML = `<h2>👀 몽이가 먼저 풀어 볼게요</h2><p class="qq">${r.qh ? frHTML(r.q) : esc(r.q)}</p><div class="dvis"></div><button class="ghost" id="rev">🤔 생각해 봤어요 → 정답 공개</button><div class="why"></div>`;
        if (r.vis) { const v = div(bd.querySelector('.dvis'), 'vis'); r.vis(v); }
        else if (r.opts) bd.querySelector('.dvis').innerHTML = `<div class="dopts">${r.opts.map(x => `<span>${r.fmt ? r.fmt(x) : r.qh ? frHTML(esc(x)) : esc(x)}</span>`).join('')}</div>`;
        bd.querySelector('#rev').onclick = () => { const w = bd.querySelector('.why'); w.innerHTML = `✅ 정답: <b>${ansHTML(r)}</b><br><small>📌 ${esc((lessonFor(G) || {}).key || '')}</small>`; w.className = 'why show ok'; sfx.ok(); speakLines(['정답은 ' + String(r.show || r.ans)]); };
        lines = ['이제 진짜 문제로 연습해 볼까요? 몽이가 먼저 풀어 볼게요. 먼저 생각해 보고, 정답 공개를 눌러요.'];
      } else if (st.k === 'tip') {
        bd.className = 'board chant'; let n = 0;
        bd.innerHTML = `<h2>🔮 암기 주문</h2><div class="spell-txt">${inl(st.tip)}</div><p>소리 내어 <b>세 번</b> 따라 말해요! 말할 때마다 버튼을 눌러요.</p><button class="go big" id="ch">🗣 따라 말하기 <span class="dots"><i></i><i></i><i></i></span></button>`;
        const ch = bd.querySelector('#ch');
        ch.onclick = () => { n++; ch.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k < n)); sfx.coin(); speakLines([st.tip]); if (n >= 3) { ch.disabled = true; sfx.win(); nx.disabled = false; bd.querySelector('.spell-txt').classList.add('glow'); } };
        nx.disabled = true; lines = ['암기 주문이에요. 세 번 따라 말해 봐요.', st.tip];
      } else if (st.k === 'key') {
        const first = o.finish();
        bd.className = 'board keyb';
        bd.innerHTML = `<h2>📌 핵심 정리</h2><div class="note">${st.list ? `<b>${esc(st.key)}</b><ul>${st.list.map(([t, d]) => `<li><b>${esc(t)}</b> — ${esc(d)}</li>`).join('')}</ul>` : `<b>${inl(st.key)}</b>`}</div>
          <p>🎓 강의 수강 완료! ${first ? '<b>+5 코인</b> ' : ''}${qN ? `잠깐 퀴즈 ${qOK}/${qN} 정답.` : ''} 개념 노트에 저장했어요.</p><p class="sm">이제 연습 문제로 손에 익혀요. 모르면 놀이 중에 💡 버튼으로 이 정리를 다시 볼 수 있어요.</p>`;
        if (first) sfx.coin(); confetti();
        lines = ['핵심 정리!', st.list ? st.key : st.key, '수고했어요. 이제 연습하러 가 볼까요?'];
      }
      document.getElementById('rp').onclick = () => speakLines(lines);
      nx.onclick = () => { if (last) { clearTimeout(timer); stopSpeech(); o.practice(); } else go(i + 1); };
      speakLines(lines, auto);
      window.scrollTo(0, 0);
    }
    draw();
  }

  /* 틀린 문제 기록 → 간격 반복 복습 */
  function logWrong(G, r, $q, $st) {
    try {
      const v = $st.querySelector('.vis'), it = { id: G.id, sid: SUBJ.id, t: G.t, icon: G.icon, q: $q.innerHTML, vis: v ? v.innerHTML : '', a: ansHTML(r), box: 0, due: dayNo() };
      if (r.ui) it.m = 'flash';
      else if (r.mode === 'pick') { it.m = 'pick'; it.o = r.opts.map(x => (r.fmt ? r.fmt(x) : r.qh ? frHTML(esc(x)) : esc(x))); it.ai = r.opts.findIndex(x => String(x) === String(r.ans)); if (it.ai < 0) it.m = 'flash'; }
      else { it.m = 'pad'; it.n = Number(r.ans); it.unit = r.unit || ''; it.dec = !!r.dec; it.neg = !!r.neg; }
      S.rv = S.rv.filter(x => !(x.id === it.id && x.q === it.q && x.vis === it.vis));
      S.rv.unshift(it); S.rv = S.rv.slice(0, 200); save();
    } catch (e) {}
  }
  const GAPS = [1, 2, 4, 7, 15];
  function review() {
    stopSpeech();
    const due = shuf(myRv().filter(x => x.due <= dayNo())).slice(0, 10); if (!due.length) return home();
    let k = 0, ok = 0, grad = 0;
    app.innerHTML = `<div class="playtop"><button class="x" id="quit">✕</button><div class="prog">${due.map(() => '<i></i>').join('')}</div><span class="chip">🧠 복습</span></div>
      <div class="gname" id="gname"></div><div class="ask">${mascot('think', 64)}<div class="bubble" id="q"></div></div><div class="stage" id="stage"></div><div class="toast" id="toast"></div>`;
    document.getElementById('quit').onclick = home;
    const $q = document.getElementById('q'), $st = document.getElementById('stage'), $t = document.getElementById('toast'), $g = document.getElementById('gname');
    const tst = (h, c, ms) => { $t.className = 'toast show ' + c; $t.innerHTML = h; clearTimeout($t._t); $t._t = setTimeout(() => ($t.className = 'toast'), ms || 1400); };
    function one() {
      if (k >= due.length) return fin();
      const it = due[k], LX = LS[it.id];
      app.querySelectorAll('.prog i').forEach((e, j) => e.className = j < k ? 'done' : j === k ? 'now' : '');
      $g.innerHTML = `<i>${it.icon}</i> ${esc(it.t)} <small>상자 ${it.box + 1}/5</small>`;
      $q.innerHTML = it.q; $st.innerHTML = it.vis ? `<div class="vis">${it.vis}</div>` : ''; $st.className = 'stage';
      const A = div($st, 'ans'); let lock = false;
      const res = good => {
        if (lock) return; lock = true;
        if (good) { ok++; it.box++; S.coins++; sfx.ok(); if (it.box >= 5) { grad++; S.grad++; S.rv = S.rv.filter(x => x !== it); tst('🎓 졸업! 이제 완전히 기억해요', 'ok', 1500); } else { it.due = dayNo() + GAPS[it.box - 1]; tst(`정답! ${GAPS[it.box - 1]}일 뒤에 다시 만나요`, 'ok'); } }
        else { sfx.bad(); it.box = 0; it.due = dayNo() + 1; tst('정답은 <b>' + it.a + '</b>' + (LX ? `<small class="kl">📌 ${esc(LX.key)}</small>` : ''), 'bad', 3000); }
        save(); k++; setTimeout(one, good ? 1100 : 3100);
      };
      if (it.m === 'pick') { const g = div(A, 'picks' + (it.o.some(x => x.length > 14) ? ' long' : '')); it.o.forEach((h, j) => { const b = btn(g, 'tile', h); b.onclick = () => { b.classList.add(j === it.ai ? 'yes' : 'no'); res(j === it.ai); }; }); }
      else if (it.m === 'pad') pad(A, { ans: it.n, unit: it.unit, dec: it.dec, neg: it.neg }, g => res(g));
      else { const r = div(A, 'row'); const sh = btn(r, 'go', '정답 보기'); sh.onclick = () => { r.innerHTML = `<div class="why show ok" style="width:100%">✅ ${it.a}</div>`; const r2 = div(A, 'row'); btn(r2, 'go', '⭕ 맞혔어요').onclick = () => res(true); btn(r2, 'ghost', '❌ 틀렸어요').onclick = () => res(false); }; }
    }
    function fin() {
      save(); sfx.win();
      app.innerHTML = `<section class="result">${mascot('cheer', 120)}<h1>복습 완료!</h1><p class="earn">${ok}/${due.length} 정답 · 🪙 +${ok}</p><p>${grad ? `🎓 ${grad}개 카드가 졸업했어요! ` : ''}틀린 카드는 내일, 맞힌 카드는 점점 더 긴 간격으로 다시 나와요.</p><div class="row"><button class="go" id="hm">홈으로</button></div></section>`;
      document.getElementById('hm').onclick = home; confetti();
    }
    one();
  }
  function wrongNote() {
    stopSpeech();
    const L = myRv();
    app.innerHTML = `<header class="top"><button class="back" id="bk">← 홈</button><span class="sp"></span><span class="chip">🧠 오답 노트 ${L.length}</span></header>
      <section class="hello">${mascot('teach', 80)}<div><h1>오답 노트</h1><p>틀렸던 문제와 정답이에요. 눈으로 한 번 훑고, 복습 카드로 다시 풀어요. 5번 연속 맞히면 졸업!</p></div></section>
      <div class="wn">${L.map(x => `<div class="wi"><small>${x.icon} ${esc(x.t)} · 상자 ${x.box + 1}/5 · ${x.due <= dayNo() ? '오늘 복습' : `${x.due - dayNo()}일 뒤`}</small><div class="wq">${x.q}</div>${x.vis ? `<div class="vis sm">${x.vis}</div>` : ''}<div class="wa">✅ ${x.a}</div></div>`).join('') || '<p>아직 틀린 문제가 없어요!</p>'}</div>`;
    document.getElementById('bk').onclick = home; window.scrollTo(0, 0);
  }
  /* 개념 노트: 들은 강의의 핵심 정리 모음 */
  function notes() {
    stopSpeech();
    const gl = GAMES.filter(g => LS[g.id] && g.g[0] <= S[GK]).sort((a, b) => b.g[0] - a.g[0]);
    const us = curUnits();
    app.innerHTML = `<header class="top"><button class="back" id="bk">← 홈</button><span class="sp"></span><span class="chip">📒 개념 노트</span></header>
      <section class="hello">${mascot('teach', 80)}<div><h1>개념 노트</h1><p>강의에서 배운 핵심 한 줄과 암기 주문이 모여요. 시험 전에 이 노트만 쭉 읽어도 정리 끝!</p></div></section>
      ${us.length ? `<h2 style="--c:#9B6BFF">📘 ${gn(PG.unitGrade(S[GK]))} 단원 핵심</h2><div class="nlist">${us.map((u, i) => `<div class="nt ${S.ulect[ukey(u)] ? 'done' : ''}"><b>${esc(u.title)}</b>${u.terms.slice(0, 8).map(([t, d]) => `<p><b>${esc(t)}</b> — ${esc(d)}</p>`).join('')}<button class="ghost" data-u="${i}">${S.ulect[ukey(u)] ? '✔ 다시 듣기' : '▶ 강의 듣기'}</button></div>`).join('')}</div>` : ''}
      ${gl.length ? `<h2 style="--c:#FF9F43">📌 게임별 핵심 한 줄</h2><div class="nlist">${gl.map(g => `<div class="nt ${S.lect[g.id] ? 'done' : ''}"><b>${g.icon} ${g.t} <small>${gn(g.g[0])}</small></b><p>📌 ${inl(LS[g.id].key)}</p><p class="tp">🔮 ${inl(LS[g.id].tip)}</p><button class="ghost" data-g="${g.id}">${S.lect[g.id] ? '✔ 다시 듣기' : '▶ 강의 듣기'}</button></div>`).join('')}</div>` : ''}`;
    document.getElementById('bk').onclick = home;
    app.querySelectorAll('[data-u]').forEach(b => b.onclick = () => unitLecture(+b.dataset.u));
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => lecture(byId[b.dataset.g]));
    window.scrollTo(0, 0);
  }

  home();
  window.__PLAY = { S, play, byId, lecture, unitLecture, review, notes, detail };
})();
