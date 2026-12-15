/* 놀이터 — 화면과 진행 (수학 및 과목별 놀이터 공용) */
(function () {
  const { div, btn, shuf, frHTML } = PG.util;
  const GAMES = PG.games, byId = Object.fromEntries(GAMES.map(g => [g.id, g]));
  const KEY = 'hs-prep-play';
  const SUBJ = PG.subject || { id: 'math', title: '수학 놀이터', hello: '안녕! 나는 몽이야. 오늘도 같이 수학 놀이 해 볼까?', grades: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] };
  const GK = SUBJ.id === 'math' ? 'grade' : 'grade_' + SUBJ.id;
  document.title = SUBJ.title + ' · 고등 준비 교실';
  const S = Object.assign({ grade: 1, coins: 0, best: {}, lv: {}, stickers: [], days: [], mission: {}, sound: true, voice: true, solved: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })());
  if (!SUBJ.grades.includes(S[GK])) S[GK] = SUBJ.grades.find(g => g >= (S.grade || 1)) || SUBJ.grades[SUBJ.grades.length - 1];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const app = document.getElementById('app');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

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
    const mouth = { happy: 'M42 62 Q50 72 58 62', cheer: 'M40 60 Q50 76 60 60 Z', oops: 'M43 66 Q50 60 57 66', think: 'M44 65 H56' }[mood || 'happy'];
    const eyes = mood === 'cheer' ? '<path d="M33 46 q5 -6 10 0 M57 46 q5 -6 10 0" stroke="#2B2F45" stroke-width="3.5" fill="none" stroke-linecap="round"/>' : '<circle cx="38" cy="47" r="5" fill="#2B2F45"/><circle cx="62" cy="47" r="5" fill="#2B2F45"/><circle cx="39.5" cy="45.5" r="1.6" fill="#fff"/><circle cx="63.5" cy="45.5" r="1.6" fill="#fff"/>';
    return `<svg class="mascot ${mood || ''}" width="${size || 72}" height="${size || 72}" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 14 C50 6 58 2 64 6 C58 8 54 12 52 16" fill="#3DBE7A"/>
      <ellipse cx="50" cy="56" rx="38" ry="35" fill="#FFB547"/><ellipse cx="50" cy="66" rx="24" ry="18" fill="#FFD48A"/>
      <circle cx="26" cy="58" r="6" fill="#FF8A80" opacity=".55"/><circle cx="74" cy="58" r="6" fill="#FF8A80" opacity=".55"/>
      ${eyes}<path d="${mouth}" stroke="#2B2F45" stroke-width="3.5" fill="${mood === 'cheer' ? '#E5675A' : 'none'}" stroke-linecap="round"/></svg>`;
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
    stopSpeech();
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
      <section class="week"><b>🔥 연속 ${streak}일</b><div>${week.map(([n, on, t]) => `<span class="${on ? 'on' : ''} ${t ? 't' : ''}"><i>${on ? '✔' : ''}</i>${n}</span>`).join('')}</div></section>
      ${PG.topics.map(([tp, col]) => {
        const list = GAMES.filter(g => g.topic === tp && g.g[0] <= S[GK]).sort((a, b) => inGrade(b) - inGrade(a) || b.g[0] - a.g[0]);
        if (!list.length) return '';
        return `<h2 style="--c:${col}">${tp}</h2><div class="cards">${list.map(g => `<button class="card" data-id="${g.id}" style="--c:${col}"><i>${g.icon}</i><b>${g.t}</b><small>${g.d}</small><span class="meta"><span class="st">${'★'.repeat(S.best[g.id] || 0)}<em>${'★'.repeat(3 - (S.best[g.id] || 0))}</em></span><span>${inGrade(g) ? '' : '복습 · '}Lv.${lvOf(g)}</span></span></button>`).join('')}</div>`;
      }).join('')}
      <nav class="dock"><button class="on">🏠<small>홈</small></button><button id="toStk">🎁<small>스티커</small></button><button id="snd">${S.sound ? '🔊' : '🔇'}<small>소리</small></button><button id="vc">${S.voice ? '🗣' : '🤐'}<small>읽어 주기</small></button></nav>`;
    app.querySelectorAll('.grades button').forEach(b => b.onclick = () => { S[GK] = +b.dataset.g; save(); sfx.tap(); home(); });
    app.querySelectorAll('.card').forEach(b => b.onclick = () => play([{ g: byId[b.dataset.id], n: 5 }], false));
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
    app.innerHTML = `<div class="playtop"><button class="x" id="quit">✕</button><div class="prog">${Array.from({ length: total }, () => '<i></i>').join('')}</div><span class="chip" id="cn">🪙 ${S.coins}</span></div>
      <div class="gname" id="gname"></div>
      <div class="ask">${mascot('happy', 64)}<div class="bubble" id="q"></div><button class="spk" id="spk" title="다시 듣기">🔈</button></div>
      <div class="stage" id="stage"></div><div class="toast" id="toast"></div>`;
    document.getElementById('quit').onclick = () => { timers.forEach(clearTimeout); home(); };
    const $q = document.getElementById('q'), $st = document.getElementById('stage'), $toast = document.getElementById('toast'), $gn = document.getElementById('gname');
    const moodTo = m => { const old = app.querySelector('.ask .mascot'); if (old) old.outerHTML = mascot(m, 64); };
    const toast = (t, cls) => { $toast.className = 'toast show ' + (cls || ''); $toast.innerHTML = t; clearTimeout($toast._t); $toast._t = setTimeout(() => ($toast.className = 'toast'), 1400); };

    function round() {
      if (qi >= queue.length) return finish();
      const G = queue[qi].g, lv = lvOf(G), r = G.make(lv, S[GK]);
      let tries = 0, lock = false;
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
          tries++; res[qi].miss++; sfx.bad(); moodTo('oops'); $st.classList.remove('shake'); void $st.offsetWidth; $st.classList.add('shake');
          if (tries >= 2) { lock = true; toast('정답은 <b>' + (r.fmt ? r.fmt(esc(r.show || r.ans)) : r.qh ? frHTML(r.show || r.ans) : esc(r.show || r.ans)) + '</b>', 'bad'); later(next, 2200); }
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

  home();
  window.__PLAY = { S, play, byId };
})();
