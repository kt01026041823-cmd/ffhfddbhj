/* 수학 놀이터 — 미니게임 모음
   game = { id, t, topic, icon, g:[최소학년, 최대학년], make(lv) → round }
   round = { q, ans, mode:'pad'|'pick', opts, unit, dec, show, vis(el), ui(el, done, kit) } */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick1 = a => a[Math.floor(Math.random() * a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const div = (p, c, h) => { const e = document.createElement('div'); if (c) e.className = c; if (h != null) e.innerHTML = h; p && p.appendChild(e); return e; };
  const btn = (p, c, h) => { const e = document.createElement('button'); e.type = 'button'; e.className = c; e.innerHTML = h; p && p.appendChild(e); return e; };
  const S = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
  const box = (el, w, h, mw) => S('svg', { viewBox: `0 0 ${w} ${h}`, width: '100%', style: `max-width:${mw || w}px;display:block;margin:0 auto;touch-action:manipulation` }, el);
  const T = (p, x, y, s, o) => { o = o || {}; const t = S('text', { x, y, 'text-anchor': o.a || 'middle', 'font-size': o.size || 16, 'font-weight': o.bold ? 800 : 600, fill: o.fill || '#2B2F45', 'font-family': 'inherit' }, p); t.textContent = s; return t; };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const red = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const fr = (n, d) => d === 1 ? String(n) : `${n}/${d}`;
  const frHTML = s => String(s).replace(/(\d+)\/(\d+)/g, '<span class="fr"><b>$1</b><i>$2</i></span>');
  const mc = (ans, wrong, n) => { const set = [String(ans)]; wrong.map(String).forEach(w => { if (!set.includes(w) && set.length < (n || 4)) set.push(w); }); return shuf(set); };
  const near = (ans, spread, n) => { const w = []; let t = 0; while (w.length < (n || 3) && t++ < 50) { const v = ans + ri(-spread, spread); if (v !== ans && v >= 0 && !w.includes(v)) w.push(v); } return mc(ans, w); };
  const EM = ['🍎', '🍓', '🐟', '⭐', '🌼', '🍪', '🐤', '🎈', '🚗', '🍩', '🐞', '⚽'];
  const FRUIT = [['🍎', '사과'], ['🍌', '바나나'], ['🍇', '포도'], ['🍓', '딸기'], ['🍊', '귤'], ['🍑', '복숭아']];
  const confirm = (el, fn, label) => { const b = btn(el, 'go', label || '확인'); b.onclick = fn; return b; };

  const G = [];
  const add = (id, t, topic, icon, g, make, d) => G.push({ id, t, topic, icon, g, make, d });

  /* ───── 수와 연산 ───── */
  add('count', '몇 개일까?', '수와 연산', '🔢', [1, 1], lv => {
    const n = ri(lv < 2 ? 1 : 4, [5, 10, 15, 20, 30][lv - 1]), e = pick1(EM);
    return { q: `${e} 몇 개일까요?`, ans: n, mode: 'pad', vis: el => { const d = div(el, 'emo'); for (let i = 0; i < n; i++) { div(d, 'e' + (i % 5 === 4 ? ' g5' : ''), e); } } };
  }, '물건을 세어 숫자로 답해요');

  add('compare', '더 많은 쪽!', '수와 연산', '⚖️', [1, 2], lv => {
    let a, b; const mx = [6, 10, 50, 100, 1000][lv - 1];
    do { a = ri(1, mx); b = ri(1, mx); } while (a === b || (lv <= 2 && Math.abs(a - b) > 4 && Math.random() < .5));
    const small = lv >= 4 && Math.random() < .5, e = pick1(EM);
    return {
      q: small ? '더 작은 쪽을 골라요' : '더 많은(큰) 쪽을 골라요', show: `${small ? Math.min(a, b) : Math.max(a, b)}`,
      ui(el, done) {
        const r = div(el, 'two');
        [a, b].forEach(v => {
          const k = btn(r, 'side', lv <= 2 ? `<div class="emo sm">${Array(v).fill(`<span class="e">${e}</span>`).join('')}</div>` : `<b class="big">${v.toLocaleString()}</b>`);
          k.onclick = () => { const ok = small ? v < (v === a ? b : a) : v > (v === a ? b : a); if (!ok) k.classList.add('no'); else k.classList.add('yes'); done(ok); };
        });
      }
    };
  }, '두 쪽을 비교해 골라요');

  add('tenframe', '10칸 상자 덧셈', '수와 연산', '🟦', [1, 2], lv => {
    let a, b, sub = lv >= 4 && Math.random() < .5;
    if (lv === 1) { a = ri(1, 4); b = ri(1, 5 - a); } else if (lv === 2) { a = ri(2, 8); b = ri(1, 10 - a); } else { a = ri(5, 9); b = ri(11 - a, 9); }
    if (sub) { a = ri(11, 18); b = ri(a - 9, 9); }
    const ans = sub ? a - b : a + b;
    return {
      q: sub ? `${a} − ${b} = ?` : `${a} + ${b} = ?`, ans, mode: 'pad',
      vis(el) {
        const tot = Math.max(a + (sub ? 0 : b), 10), frames = Math.ceil(tot / 10), s = box(el, 250 * frames, 110, 520);
        for (let f = 0; f < frames; f++) for (let i = 0; i < 10; i++) {
          const x = f * 250 + 10 + (i % 5) * 46, y = 8 + Math.floor(i / 5) * 48, k = f * 10 + i;
          S('rect', { x, y, width: 44, height: 46, rx: 6, fill: '#fff', stroke: '#C9CFE3', 'stroke-width': 2 }, s);
          if (k < (sub ? a : a + b)) {
            S('circle', { cx: x + 22, cy: y + 23, r: 15, fill: !sub && k >= a ? '#FF9F43' : '#4C7DFF' }, s);
            if (sub && k >= a - b) { S('path', { d: `M${x + 9} ${y + 10}L${x + 35} ${y + 36}M${x + 35} ${y + 10}L${x + 9} ${y + 36}`, stroke: '#E5484D', 'stroke-width': 4, 'stroke-linecap': 'round' }, s); }
          }
        }
      }
    };
  }, '10칸 상자를 보고 더하고 빼요');

  add('balloon', '풍선 터뜨리기', '수와 연산', '🎈', [1, 2], lv => {
    const n = ri(3, [5, 8, 10, 15, 20][lv - 1]), k = ri(1, n - 1);
    return {
      q: `풍선 ${n}개 중 ${k}개를 터뜨리면 몇 개가 남을까요? 직접 터뜨려 봐요!`, show: `${n - k}개`,
      ui(el, done, kit) {
        const d = div(el, 'emo big'); let popped = 0; const cnt = div(el, 'hint', `터뜨린 풍선: 0개`);
        for (let i = 0; i < n; i++) { const b = btn(d, 'e bt', '🎈'); b.onclick = () => { if (b.dataset.p) return; b.dataset.p = 1; b.innerHTML = '💥'; kit.sfx('pop'); setTimeout(() => (b.innerHTML = '<span style="opacity:.15">🎈</span>'), 250); cnt.textContent = `터뜨린 풍선: ${++popped}개`; }; }
        kit.pad(el, { ans: n - k, unit: '개' }, done);
      }
    };
  }, '풍선을 터뜨리며 뺄셈을 해요');

  add('jump', '수직선 개구리', '수와 연산', '🐸', [1, 3], lv => {
    const step = [1, 1, 5, 10, 10][lv - 1], L = 20, max = step * L;
    let a, b, sub = lv >= 2 && Math.random() < .5;
    do { a = ri(0, L) * step; b = ri(1, lv === 1 ? 5 : 8) * step; } while (sub ? a - b < 0 : a + b > max);
    const t = sub ? a - b : a + b;
    return {
      q: `개구리가 ${a}에서 ${sub ? '왼쪽으로 ' + b : '오른쪽으로 ' + b}만큼 뛰면 어디에 도착할까요? 도착할 곳을 눌러요`, show: String(t),
      ui(el, done) {
        const s = box(el, 680, 150), X = v => 20 + v / step * 32;
        S('line', { x1: 10, y1: 100, x2: 670, y2: 100, stroke: '#2B2F45', 'stroke-width': 3 }, s);
        const frog = T(s, X(a), 76, '🐸', { size: 30 });
        for (let i = 0; i <= L; i++) {
          const v = i * step, g = S('g', { style: 'cursor:pointer' }, s);
          S('line', { x1: X(v), y1: 90, x2: X(v), y2: 110, stroke: '#2B2F45', 'stroke-width': i % 5 ? 2 : 3 }, g);
          if (step > 1 || i % 2 === 0 || L <= 10) T(g, X(v), 132, String(v), { size: step >= 10 ? 11 : 13 });
          S('rect', { x: X(v) - 15, y: 60, width: 30, height: 80, fill: 'transparent' }, g);
          g.addEventListener('click', () => { frog.setAttribute('x', X(v)); done(v === t); });
        }
        S('circle', { cx: X(a), cy: 100, r: 6, fill: '#4C7DFF' }, s);
      }
    };
  }, '수직선에서 뛰어 덧셈·뺄셈');

  add('times', '구구단 번개', '수와 연산', '⚡', [2, 4], lv => {
    const dans = [[2, 5], [2, 3, 4, 5], [2, 3, 4, 5, 6, 7, 8, 9], [6, 7, 8, 9], [6, 7, 8, 9]][lv - 1];
    const a = pick1(dans), b = ri(1, 9), miss = lv >= 4;
    return {
      q: miss ? `${a} × □ = ${a * b}` : `${a} × ${b} = ?`, ans: miss ? b : a * b, mode: 'pad',
      vis: lv <= 2 ? el => { const s = box(el, 9 * 30 + 10, a * 30 + 10, 300); for (let r = 0; r < a; r++) for (let c = 0; c < b; c++) S('circle', { cx: 20 + c * 30, cy: 20 + r * 30, r: 11, fill: '#FF9F43' }, s); } : null
    };
  }, '곱셈구구를 빠르게');

  add('mul', '세로셈 곱셈·나눗셈', '수와 연산', '✖️', [3, 4], lv => {
    let a, b, q, ans;
    if (lv === 1) { a = ri(1, 4) * 10 + ri(1, 2); b = ri(2, 3); }
    else if (lv === 2) { a = ri(12, 49); b = ri(3, 9); }
    else if (lv === 3) { a = ri(101, 399); b = ri(2, 6); }
    else if (lv === 4) { a = ri(12, 49); b = ri(12, 29); }
    if (lv === 5) { b = ri(3, 9); ans = ri(12, 99); a = ans * b; q = `${a} ÷ ${b} = ?`; }
    else { ans = a * b; q = `${a} × ${b} = ?`; }
    return { q, ans, mode: 'pad' };
  }, '두·세 자리 수의 곱셈과 나눗셈');

  add('share', '쿠키 나누기', '수와 연산', '🍪', [3, 4], lv => {
    const k = [2, ri(2, 3), ri(2, 4), ri(3, 5), ri(3, 6)][lv - 1];
    const q = ri(2, [4, 4, 5, 5, 6][lv - 1]), r = lv >= 3 ? ri(0, k - 1) : 0, N = k * q + r;
    return {
      q: `쿠키 ${N}개를 접시 ${k}개에 똑같이 나눠요. 접시를 눌러 쿠키를 놓아요${lv >= 3 ? ' (남는 쿠키는 그대로 둬요)' : ''}`, show: `한 접시에 ${q}개${r ? `, 남는 쿠키 ${r}개` : ''}`,
      ui(el, done, kit) {
        let pile = N; const plates = Array(k).fill(0);
        const top = div(el, 'pile'), row = div(el, 'plates');
        const draw = () => {
          top.innerHTML = `<span class="lab">남은 쿠키 ${pile}개</span>` + '🍪'.repeat(pile);
          row.innerHTML = '';
          plates.forEach((c, i) => { const p = btn(row, 'plate', `<div>${'🍪'.repeat(c) || '&nbsp;'}</div><small>${c}개</small>`); p.onclick = () => { if (pile > 0) { pile--; plates[i]++; kit.sfx('tap'); draw(); } }; });
        };
        draw();
        const ft = div(el, 'row');
        btn(ft, 'ghost', '처음부터').onclick = () => { pile = N; plates.fill(0); draw(); };
        confirm(ft, () => done(plates.every(c => c === q) && pile === r));
      }
    };
  }, '똑같이 나누며 나눗셈');

  add('pizza', '분수 피자', '수와 연산', '🍕', [3, 4], lv => {
    const d = [pick1([2, 3, 4]), ri(3, 6), ri(4, 8), ri(2, 4), ri(2, 6)][lv - 1], a = ri(1, d - 1), m = lv >= 4 ? ri(2, 3) : 1;
    return {
      q: `피자의 ${a}/${d}만큼 색칠해요${m > 1 ? ' (조각이 더 잘게 나뉘었어요!)' : ''}`, qh: true, show: `${a * m}조각`,
      ui(el, done) {
        const n = d * m, on = new Set(), s = box(el, 260, 260, 300), R = 115, C = 130;
        for (let i = 0; i < n; i++) {
          const a0 = i / n * 2 * Math.PI - Math.PI / 2, a1 = (i + 1) / n * 2 * Math.PI - Math.PI / 2;
          const p = S('path', { d: `M${C} ${C}L${C + R * Math.cos(a0)} ${C + R * Math.sin(a0)}A${R} ${R} 0 0 1 ${C + R * Math.cos(a1)} ${C + R * Math.sin(a1)}Z`, fill: '#FBE3A8', stroke: '#C98A2A', 'stroke-width': 3, style: 'cursor:pointer' }, s);
          p.addEventListener('click', () => { on.has(i) ? on.delete(i) : on.add(i); p.setAttribute('fill', on.has(i) ? '#E5675A' : '#FBE3A8'); });
        }
        confirm(el, () => done(on.size === a * m));
      }
    };
  }, '조각을 색칠해 분수 만들기');

  add('place', '큰 수 읽기', '수와 연산', '💰', [4, 5], lv => {
    if (lv <= 2) {
      const len = lv === 1 ? 4 : 6, digits = Array.from({ length: len }, (_, i) => i ? ri(0, 9) : ri(1, 9));
      const pos = ri(0, len - 2), dgt = digits[pos] || (digits[pos] = ri(1, 9)), N = Number(digits.join('')), val = dgt * 10 ** (len - 1 - pos);
      const e = len - 1 - pos, wr = [e - 1, e + 1, e + 2, e - 2].filter(x => x >= 0).map(x => (dgt * 10 ** x).toLocaleString());
      return { q: `${N.toLocaleString()}에서 숫자 ${dgt}가 나타내는 값은?`, ans: val.toLocaleString(), mode: 'pick', opts: mc(val.toLocaleString(), wr) };
    }
    const groups = lv === 3 ? 3 : 4, parts = Array.from({ length: groups }, (_, i) => i === 0 ? ri(1, 99) : (Math.random() < .25 ? 0 : ri(1, 9999)));
    const N = parts.reduce((s, p) => s * 10000 + p, 0);
    const ko = n => { const u = ['', '만', '억', '조']; const out = []; let i = 0; while (n > 0) { const g = n % 10000; if (g) out.unshift(g + u[i]); n = Math.floor(n / 10000); i++; } return out.join(' '); };
    const alt = [N * 10, Math.floor(N / 10), N + 10000 ** (groups - 2) * ri(1, 5)].filter(x => x !== N && Number.isSafeInteger(x));
    return { q: `"${ko(N)}"을(를) 숫자로 바르게 쓴 것은?`, ans: N.toLocaleString(), mode: 'pick', opts: mc(N.toLocaleString(), alt.map(x => x.toLocaleString())) };
  }, '만·억·조와 자릿값');

  add('decimal', '소수 수직선', '수와 연산', '📏', [4, 5], lv => {
    const base = lv <= 2 ? 0 : ri(0, 5), t = base + ri(1, 9) / 10, tt = Math.round(t * 10) / 10;
    return {
      q: `${tt}은(는) 어디일까요? 눌러 봐요`, show: String(tt),
      ui(el, done) {
        const s = box(el, 680, 140), X = i => 30 + i * 62;
        S('line', { x1: 20, y1: 80, x2: 660, y2: 80, stroke: '#2B2F45', 'stroke-width': 3 }, s);
        for (let i = 0; i <= 10; i++) {
          const v = Math.round((base + i / 10) * 10) / 10, g = S('g', { style: 'cursor:pointer' }, s);
          S('line', { x1: X(i), y1: i % 10 ? 70 : 60, x2: X(i), y2: i % 10 ? 90 : 100, stroke: '#2B2F45', 'stroke-width': i % 10 ? 2 : 3 }, g);
          if (i === 0 || i === 10 || (lv === 1 && i === 5)) T(g, X(i), 124, String(v), { size: 16, bold: true });
          S('rect', { x: X(i) - 25, y: 40, width: 50, height: 90, fill: 'transparent' }, g);
          g.addEventListener('click', () => { S('circle', { cx: X(i), cy: 80, r: 9, fill: v === tt ? '#22A06B' : '#E5484D' }, s); done(v === tt); });
        }
      }
    };
  }, '0.1 단위로 위치 찾기');

  add('divisors', '약수 사냥', '수와 연산', '🎯', [5, 6], lv => {
    const pool = [[6, 8, 10, 12], [12, 15, 16, 18, 20], [18, 20, 24, 28, 30], [24, 30, 32, 36], [36, 40, 42, 45, 48]][lv - 1], n = pick1(pool);
    const ds = []; for (let i = 1; i <= n; i++) if (n % i === 0) ds.push(i);
    return {
      q: `${n}의 약수를 모두 골라요`, show: ds.join(', '),
      ui(el, done) {
        const g = div(el, 'nums'), on = new Set();
        for (let i = 1; i <= n; i++) { const b = btn(g, 'num', i); b.onclick = () => { on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on'); }; }
        confirm(el, () => done(on.size === ds.length && ds.every(x => on.has(x))));
      }
    };
  }, '나누어떨어지는 수 찾기');

  add('order', '계산 순서 퍼즐', '수와 연산', '🧮', [5, 6], lv => {
    let q, ans; const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6), d = ri(1, 9);
    if (lv === 1) { q = `${a} + ${b} × ${c}`; ans = a + b * c; }
    else if (lv === 2) { q = `(${a} + ${b}) × ${c}`; ans = (a + b) * c; }
    else if (lv === 3) { const x = b * c + ri(1, 20); q = `${x} − ${b * c} ÷ ${c}`; ans = x - b; }
    else if (lv === 4) { const bb = a + ri(1, 5); q = `${d} × (${bb} − ${a}) + ${c}`; ans = d * (bb - a) + c; }
    else { q = `${a * c} ÷ ${c} + (${b} + ${d}) × 2`; ans = a + (b + d) * 2; }
    return { q: q + ' = ?', ans, mode: 'pad', show: `${ans} (괄호 → ×÷ → +− 순서)` };
  }, '괄호 → ×÷ → +− 순서');

  add('fracop', '분수 계산', '수와 연산', '🥧', [5, 6], lv => {
    const D = [2, 3, 4, 5, 6, 8]; let n1, d1, n2, d2, r, op;
    d1 = pick1(D); n1 = ri(1, d1 - 1); d2 = lv === 1 ? d1 : pick1(D.filter(x => x !== d1)); n2 = ri(1, d2 - 1);
    if (lv <= 2) { op = '+'; r = red(n1 * d2 + n2 * d1, d1 * d2); }
    else if (lv === 3) { if (n1 / d1 < n2 / d2) [n1, d1, n2, d2] = [n2, d2, n1, d1]; op = '−'; r = red(n1 * d2 - n2 * d1, d1 * d2); if (r[0] === 0) { n1 = d1 - 1; r = red(n1 * d2 - n2 * d1, d1 * d2); } }
    else if (lv === 4) { op = '×'; r = red(n1 * n2, d1 * d2); }
    else { op = '÷'; r = red(n1 * d2, d1 * n2); }
    const ans = fr(r[0], r[1]);
    const wr = [fr(...red(n1 + n2, d1 + d2)), fr(...red(r[0] + 1, r[1])), fr(...red(Math.max(1, r[0] - 1), r[1])), fr(...red(r[1], Math.max(1, r[0])))];
    return { q: `${n1}/${d1} ${op} ${n2}/${d2} = ?`, qh: true, ans, mode: 'pick', opts: mc(ans, wr), fmt: frHTML };
  }, '통분하고 약분하기');

  /* ───── 도형 ───── */
  const SH = [['원', 0], ['삼각형', 3], ['사각형', 4], ['오각형', 5], ['육각형', 6]];
  add('shapes', '도형 찾기', '도형', '🔺', [1, 2], lv => {
    const types = SH.slice(0, lv <= 2 ? 3 : lv === 3 ? 4 : 5), tgt = pick1(types), n = lv <= 2 ? 9 : 12;
    const list = shuf(Array.from({ length: n }, (_, i) => i < ri(2, 4) ? tgt : pick1(types.filter(t => t !== tgt))));
    return {
      q: `${tgt[0]}을(를) 모두 찾아 눌러요`, show: `${list.filter(x => x === tgt).length}개`,
      ui(el, done) {
        const g = div(el, 'shapes'), on = new Set(), COL = ['#4C7DFF', '#FF9F43', '#22A06B', '#E5675A', '#9B6BFF'];
        list.forEach((t, i) => {
          const b = btn(g, 'shp', ''), s = S('svg', { viewBox: '0 0 80 80', width: 70, height: 70 }, b), c = pick1(COL), rot = ri(0, 359), sc = ri(70, 100) / 100;
          if (!t[1]) S('circle', { cx: 40, cy: 40, r: 30 * sc, fill: c }, s);
          else if (t[1] === 4 && Math.random() < .5) S('rect', { x: 40 - 32 * sc, y: 40 - 20 * sc, width: 64 * sc, height: 40 * sc, fill: c, transform: `rotate(${rot} 40 40)` }, s);
          else S('polygon', { points: Array.from({ length: t[1] }, (_, k) => { const a = k / t[1] * 2 * Math.PI + rot * Math.PI / 180; return `${40 + 32 * sc * Math.cos(a)},${40 + 32 * sc * Math.sin(a)}`; }).join(' '), fill: c }, s);
          b.onclick = () => { on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on'); };
        });
        confirm(el, () => { const want = list.map((t, i) => t === tgt ? i : -1).filter(i => i >= 0); done(on.size === want.length && want.every(i => on.has(i))); });
      }
    };
  }, '모양을 보고 같은 도형 고르기');

  add('angle', '각도 어림', '도형', '📐', [4, 4], lv => {
    if (lv === 1) {
      const kind = pick1(['예각', '직각', '둔각']), deg = kind === '직각' ? 90 : kind === '예각' ? ri(2, 5) * 15 : ri(7, 11) * 15;
      return { q: '이 각은 어떤 각일까요?', ans: kind, mode: 'pick', opts: ['예각', '직각', '둔각'], vis: el => drawAngle(el, deg) };
    }
    const st = [45, 45, 30, 15, 15][lv - 1], deg = ri(1, Math.floor(165 / st)) * st;
    const opts = mc(deg + '°', [deg - st, deg + st, deg + 2 * st, deg - 2 * st].filter(x => x > 0 && x < 180).map(x => x + '°'));
    return { q: '각도는 약 몇 도일까요?', ans: deg + '°', mode: 'pick', opts, vis: el => drawAngle(el, deg) };
  }, '예각·직각·둔각과 각도 어림');
  function drawAngle(el, deg) {
    const s = box(el, 300, 200, 320), cx = 70, cy = 170, r = 190, a = deg * Math.PI / 180, rot = 0;
    S('line', { x1: cx, y1: cy, x2: cx + 210, y2: cy, stroke: '#2B2F45', 'stroke-width': 5, 'stroke-linecap': 'round' }, s);
    S('line', { x1: cx, y1: cy, x2: cx + Math.min(r, 160) * Math.cos(a), y2: cy - Math.min(r, 160) * Math.sin(a), stroke: '#2B2F45', 'stroke-width': 5, 'stroke-linecap': 'round' }, s);
    S('path', { d: `M${cx + 36} ${cy}A36 36 0 0 0 ${cx + 36 * Math.cos(a)} ${cy - 36 * Math.sin(a)}`, fill: 'none', stroke: '#FF9F43', 'stroke-width': 4 }, s);
    if (deg === 90) S('path', { d: `M${cx + 18} ${cy}V${cy - 18}H${cx}`, fill: 'none', stroke: '#FF9F43', 'stroke-width': 3 }, s);
    void rot;
  }

  add('area', '넓이 구하기', '도형', '🟩', [5, 6], lv => {
    const w = ri(2, 8), h = ri(2, 6), kind = ['rect', 'rect', 'tri', 'para', 'trap'][lv - 1], top = kind === 'trap' ? ri(1, w - 1) : 0;
    const ans = kind === 'rect' ? w * h : kind === 'tri' ? w * h / 2 : kind === 'para' ? w * h : (top + w) * h / 2;
    return {
      q: { rect: '직사각형의 넓이는?', tri: '삼각형의 넓이는? (밑변 × 높이 ÷ 2)', para: '평행사변형의 넓이는? (밑변 × 높이)', trap: '사다리꼴의 넓이는? ((윗변 + 아랫변) × 높이 ÷ 2)' }[kind], ans, dec: true, unit: 'cm²', mode: 'pad',
      vis(el) {
        const u = 34, W = 11 * u, H = 8 * u, s = box(el, W, H, 420), ox = u, oy = H - u;
        if (lv !== 2) for (let i = 0; i <= 10; i++) for (let j = 0; j <= 7; j++) S('rect', { x: i * u, y: j * u, width: u, height: u, fill: 'none', stroke: '#E4E7F2' }, s);
        const off = kind === 'para' ? 2 * u : kind === 'tri' ? ri(0, w) * u : 0;
        const pts = kind === 'rect' ? [[0, 0], [w, 0], [w, h], [0, h]].map(([x, y]) => [ox + x * u, oy - y * u])
          : kind === 'tri' ? [[ox, oy], [ox + w * u, oy], [ox + off, oy - h * u]]
            : kind === 'para' ? [[ox, oy], [ox + w * u, oy], [ox + w * u + off, oy - h * u], [ox + off, oy - h * u]]
              : [[ox, oy], [ox + w * u, oy], [ox + (w + top) / 2 * u, oy - h * u], [ox + (w - top) / 2 * u, oy - h * u]];
        S('polygon', { points: pts.map(p => p.join(',')).join(' '), fill: '#9BE3B6', 'fill-opacity': .7, stroke: '#22A06B', 'stroke-width': 3 }, s);
        T(s, ox + w * u / 2, oy + 22, `${w} cm`, { size: 15, bold: true });
        if (kind !== 'rect' && kind !== 'tri' || lv === 2 || kind === 'tri') {
          const hx = kind === 'trap' ? ox + (w - top) / 2 * u : kind === 'para' ? ox + off : kind === 'tri' ? ox + off : ox + w * u;
          if (kind !== 'rect') S('line', { x1: hx, y1: oy, x2: hx, y2: oy - h * u, stroke: '#E5484D', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, s);
          T(s, hx + (kind === 'rect' ? 30 : -6), oy - h * u / 2, `${h} cm`, { size: 15, bold: true, a: kind === 'rect' ? 'middle' : 'end', fill: '#E5484D' });
        }
        if (kind === 'trap') T(s, ox + w * u / 2, oy - h * u - 8, `${top} cm`, { size: 15, bold: true });
        if (lv === 1) T(s, W - 8, 20, '한 칸 = 1 cm²', { size: 12, a: 'end', fill: '#888' });
      }
    };
  }, '직사각형·삼각형·사다리꼴 넓이');

  add('circle', '원의 둘레와 넓이', '도형', '⭕', [6, 6], lv => {
    const r = ri(2, 10); let q, ans;
    if (lv === 1) { q = `반지름이 ${r} cm인 원의 지름은?`; ans = 2 * r; }
    else if (lv === 2 || lv === 5) { q = `지름이 ${2 * r} cm인 원의 원주는? (원주율 3.14)`; ans = +(2 * r * 3.14).toFixed(2); }
    else if (lv === 3) { q = `반지름이 ${r} cm인 원의 넓이는? (원주율 3.14)`; ans = +(r * r * 3.14).toFixed(2); }
    else { q = `지름이 ${2 * r} cm인 원의 넓이는? (원주율 3.14)`; ans = +(r * r * 3.14).toFixed(2); }
    return { q, ans, dec: true, unit: lv === 1 || lv === 2 || lv === 5 ? 'cm' : 'cm²', mode: 'pad', vis: el => { const s = box(el, 200, 200, 200); S('circle', { cx: 100, cy: 100, r: 80, fill: '#DCE6FF', stroke: '#4C7DFF', 'stroke-width': 4 }, s); S('line', { x1: 100, y1: 100, x2: 180, y2: 100, stroke: '#E5484D', 'stroke-width': 3 }, s); S('circle', { cx: 100, cy: 100, r: 4, fill: '#2B2F45' }, s); } };
  }, '원주율 3.14로 계산');

  /* ───── 측정 ───── */
  add('clock', '시계 맞추기', '측정', '⏰', [1, 3], lv => {
    const step = [60, 30, 15, 5, 5][lv - 1], h = ri(1, 12), m = ri(0, 60 / step - 1) * step;
    const label = `${h}시${m ? ' ' + m + '분' : ''}`;
    return {
      q: `시계를 ${label}${m ? "으로" : "로"} 맞춰요`, show: label,
      ui(el, done) {
        let ch = 12, cm = 0;
        const s = box(el, 240, 240, 260);
        S('circle', { cx: 120, cy: 120, r: 110, fill: '#fff', stroke: '#2B2F45', 'stroke-width': 6 }, s);
        for (let i = 1; i <= 12; i++) { const a = i / 12 * 2 * Math.PI; T(s, 120 + 86 * Math.sin(a), 127 - 86 * Math.cos(a), String(i), { size: 20, bold: true }); }
        for (let i = 0; i < 60; i++) { const a = i / 60 * 2 * Math.PI, r1 = i % 5 ? 102 : 98; S('line', { x1: 120 + r1 * Math.sin(a), y1: 120 - r1 * Math.cos(a), x2: 120 + 106 * Math.sin(a), y2: 120 - 106 * Math.cos(a), stroke: '#2B2F45', 'stroke-width': i % 5 ? 1 : 3 }, s); }
        const hh = S('line', { x1: 120, y1: 120, stroke: '#2B2F45', 'stroke-width': 9, 'stroke-linecap': 'round' }, s), mh = S('line', { x1: 120, y1: 120, stroke: '#E5675A', 'stroke-width': 5, 'stroke-linecap': 'round' }, s);
        S('circle', { cx: 120, cy: 120, r: 8, fill: '#2B2F45' }, s);
        const dig = div(el, 'hint');
        const draw = () => { const ha = ((ch % 12) + cm / 60) / 12 * 2 * Math.PI, ma = cm / 60 * 2 * Math.PI; hh.setAttribute('x2', 120 + 55 * Math.sin(ha)); hh.setAttribute('y2', 120 - 55 * Math.cos(ha)); mh.setAttribute('x2', 120 + 85 * Math.sin(ma)); mh.setAttribute('y2', 120 - 85 * Math.cos(ma)); dig.textContent = lv <= 2 ? `지금: ${ch}시${cm ? ' ' + cm + '분' : ''}` : ''; };
        const r = div(el, 'row');
        btn(r, 'ctl', '◀ 시').onclick = () => { ch = ch === 1 ? 12 : ch - 1; draw(); };
        btn(r, 'ctl', '시 ▶').onclick = () => { ch = ch === 12 ? 1 : ch + 1; draw(); };
        if (step < 60) { btn(r, 'ctl', `◀ ${step}분`).onclick = () => { cm = (cm - step + 60) % 60; draw(); }; btn(r, 'ctl', `${step}분 ▶`).onclick = () => { cm = (cm + step) % 60; draw(); }; }
        draw(); confirm(el, () => done(ch === h && cm === m));
      }
    };
  }, '시곗바늘을 움직여 시각 맞추기');

  add('money', '돈 내기', '측정', '🪙', [2, 3], lv => {
    const coins = lv <= 1 ? [10, 50, 100] : lv <= 3 ? [10, 50, 100, 500] : [10, 50, 100, 500, 1000];
    const target = ri(2, [10, 50, 100, 500, 900][lv - 1]) * 10;
    return {
      q: `${target.toLocaleString()}원을 만들어요`, show: `${target.toLocaleString()}원`,
      ui(el, done, kit) {
        const tray = []; const r = div(el, 'coins'), tr = div(el, 'tray'), sum = div(el, 'hint');
        const draw = () => { tr.innerHTML = ''; tray.forEach((c, i) => { const b = btn(tr, 'coin c' + c, c >= 1000 ? '1000' : c); b.onclick = () => { tray.splice(i, 1); draw(); }; }); if (!tray.length) tr.innerHTML = '<span class="ph">동전을 눌러 여기에 놓아요</span>'; sum.textContent = lv <= 2 ? `모두 ${tray.reduce((a, b) => a + b, 0).toLocaleString()}원` : '합계는 직접 세어 봐요!'; };
        coins.forEach(c => { const b = btn(r, 'coin c' + c, c >= 1000 ? '1000' : c); b.onclick = () => { if (tray.length < 20) { tray.push(c); kit.sfx('coin'); draw(); } }; });
        draw(); confirm(el, () => done(tray.reduce((a, b) => a + b, 0) === target));
      }
    };
  }, '동전으로 금액 만들기');

  add('ruler', '자로 재기', '측정', '📏', [2, 3], lv => {
    const st = lv >= 3 ? ri(1, 4) : 0, len = lv >= 4 ? ri(15, 80) / 10 : ri(2, lv === 1 ? 8 : 10), mm = lv >= 4;
    return {
      q: mm ? '막대의 길이는 몇 mm일까요?' : '막대의 길이는 몇 cm일까요?', ans: mm ? Math.round(len * 10) : len, unit: mm ? 'mm' : 'cm', mode: 'pad',
      vis(el) {
        const u = 52, s = box(el, 13 * u, 130, 620), ox = 20;
        S('rect', { x: ox + st * u, y: 14, width: len * u, height: 30, rx: 6, fill: '#FFB547', stroke: '#C98A2A', 'stroke-width': 2 }, s);
        S('rect', { x: 6, y: 56, width: 12 * u, height: 66, rx: 6, fill: '#FFF7D6', stroke: '#C9B26B', 'stroke-width': 2 }, s);
        for (let i = 0; i <= 110; i++) { const x = ox + i * u / 10, big = i % 10 === 0, mid = i % 5 === 0; S('line', { x1: x, y1: 56, x2: x, y2: 56 + (big ? 26 : mid ? 18 : 10), stroke: '#6B5A2A', 'stroke-width': big ? 2 : 1 }, s); if (big) T(s, x, 106, String(i / 10), { size: 15, bold: true, fill: '#6B5A2A' }); }
        S('line', { x1: ox + st * u, y1: 44, x2: ox + st * u, y2: 60, stroke: '#E5484D', 'stroke-dasharray': '3 3' }, s);
        S('line', { x1: ox + (st + len) * u, y1: 44, x2: ox + (st + len) * u, y2: 60, stroke: '#E5484D', 'stroke-dasharray': '3 3' }, s);
      }
    };
  }, '눈금을 읽어 길이 재기');

  /* ───── 규칙과 관계 ───── */
  add('pattern', '다음은 뭘까?', '규칙과 관계', '🔁', [1, 4], lv => {
    let seq, ans, opts;
    if (lv <= 2) {
      const pool = shuf(['🔴', '🔵', '🟡', '🟢', '⭐', '🌙']), unit = lv === 1 ? [pool[0], pool[1]] : pick1([[pool[0], pool[1], pool[2]], [pool[0], pool[0], pool[1]], [pool[0], pool[1], pool[1]]]);
      const n = unit.length * 2 + ri(1, unit.length); seq = Array.from({ length: n }, (_, i) => unit[i % unit.length]); ans = unit[n % unit.length]; opts = mc(ans, pool.slice(0, 4));
    } else {
      const a = ri(1, 20), k = ri(2, 9);
      if (lv === 3) seq = [0, 1, 2, 3, 4].map(i => a + k * i);
      else if (lv === 4) seq = Math.random() < .5 ? [0, 1, 2, 3, 4].map(i => a * 2 ** i) : [0, 1, 2, 3, 4].map(i => 100 + a - k * i);
      else seq = [0, 1, 2, 3, 4].map(i => a + i * (i + 1) / 2 * (k % 3 + 1));
      ans = seq.pop(); opts = near(ans, Math.max(3, Math.round(ans / 8)));
    }
    return { q: '규칙을 찾아 ? 에 올 것을 골라요', ans: String(ans), mode: 'pick', opts, vis: el => div(el, 'seq', seq.map(x => `<span>${x}</span>`).join('') + '<span class="q">?</span>') };
  }, '반복·증가 규칙 찾기');

  add('ratio', '비와 비례식', '규칙과 관계', '⚖️', [6, 6], lv => {
    const a = ri(1, 6), b = ri(2, 9), m = ri(2, 6);
    if (lv <= 2) return { q: `${a} : ${b} = ${a * m} : □`, ans: b * m, mode: 'pad' };
    if (lv === 3) return { q: `${a * m} : ${b * m} = □ : ${b}`, ans: a, mode: 'pad' };
    const tot = (a + b) * m;
    return { q: `${tot}개를 ${a} : ${b}로 나누면 앞쪽은 몇 개?`, ans: a * m, mode: 'pad', unit: '개' };
  }, '비례식과 비례배분');

  add('percent', '백분율', '규칙과 관계', '💯', [6, 6], lv => {
    if (lv === 1) { const k = ri(5, 95); return { q: '색칠한 부분은 전체의 몇 %일까요?', ans: k, unit: '%', mode: 'pad', vis: el => { const s = box(el, 210, 210, 220); for (let i = 0; i < 100; i++) S('rect', { x: 5 + (i % 10) * 20, y: 5 + Math.floor(i / 10) * 20, width: 19, height: 19, fill: i < k ? '#4C7DFF' : '#E9EDF7' }, s); } }; }
    if (lv === 2) { const tot = pick1([20, 25, 50]), y = ri(1, tot - 1); return { q: `${tot}명 중 ${y}명은 전체의 몇 %일까요?`, ans: y / tot * 100, dec: true, unit: '%', mode: 'pad' }; }
    if (lv === 3) { const n = ri(2, 20) * 100, p = pick1([10, 20, 25, 30, 50]); return { q: `${n}의 ${p}%는?`, ans: n * p / 100, mode: 'pad' }; }
    const price = ri(2, 30) * 1000, p = pick1([10, 20, 30, 40]); return { q: `${price.toLocaleString()}원짜리 물건을 ${p}% 할인하면 얼마일까요?`, ans: price * (100 - p) / 100, unit: '원', mode: 'pad' };
  }, '%로 나타내고 계산하기');

  /* ───── 자료와 가능성 ───── */
  add('graph', '그래프 읽기', '자료와 가능성', '📊', [2, 4], lv => {
    const sc = [1, 1, 2, 5, 10][lv - 1], cats = shuf(FRUIT).slice(0, 4), vals = cats.map(() => ri(1, 8) * sc);
    while (new Set(vals).size < 4) vals[ri(0, 3)] = ri(1, 8) * sc;
    const mx = Math.max(...vals), iMax = vals.indexOf(mx), i1 = ri(0, 3), i2 = (i1 + ri(1, 3)) % 4;
    const kinds = lv === 1 ? ['max'] : lv === 2 ? ['max', 'val'] : ['val', 'diff', 'sum'], k = pick1(kinds);
    const r = k === 'max' ? { q: '가장 많은 과일은?', ans: cats[iMax][1], mode: 'pick', opts: shuf(cats.map(c => c[1])) }
      : k === 'val' ? { q: `${cats[i1][1]}을(를) 좋아하는 학생은 몇 명?`, ans: vals[i1], mode: 'pad', unit: '명' }
        : k === 'diff' ? { q: `${cats[i1][1]}과(와) ${cats[i2][1]}의 차이는 몇 명?`, ans: Math.abs(vals[i1] - vals[i2]), mode: 'pad', unit: '명' }
          : { q: '조사한 학생은 모두 몇 명?', ans: vals.reduce((a, b) => a + b, 0), mode: 'pad', unit: '명' };
    r.vis = el => {
      const s = box(el, 420, 250, 460), top = 8 * sc, Y = v => 210 - v / top * 180;
      for (let v = 0; v <= top; v += sc) { S('line', { x1: 50, y1: Y(v), x2: 410, y2: Y(v), stroke: '#E4E7F2' }, s); if ((v / sc) % (sc >= 5 ? 2 : 1) === 0) T(s, 42, Y(v) + 5, String(v), { size: 12, a: 'end', fill: '#777' }); }
      cats.forEach((c, i) => { S('rect', { x: 70 + i * 86, y: Y(vals[i]), width: 52, height: 210 - Y(vals[i]), rx: 4, fill: ['#FF9F43', '#4C7DFF', '#22A06B', '#E5675A'][i] }, s); T(s, 96 + i * 86, 238, c[0] + ' ' + c[1], { size: 13 }); });
      T(s, 10, 18, '(명)', { size: 11, a: 'start', fill: '#777' });
    };
    return r;
  }, '막대그래프에서 읽어 내기');

  add('average', '평균 구하기', '자료와 가능성', '📈', [5, 6], lv => {
    const n = lv <= 2 ? 3 : lv <= 4 ? 4 : 5, avg = ri(3, lv <= 2 ? 8 : 20);
    let vals; do { vals = Array.from({ length: n - 1 }, () => avg + ri(-3, 3)); vals.push(avg * n - vals.reduce((a, b) => a + b, 0)); } while (vals.some(v => v < 1));
    const names = ['지우', '민호', '서연', '하준', '유나'];
    return {
      q: '책을 읽은 권수의 평균은 몇 권일까요?', ans: avg, unit: '권', mode: 'pad', show: `${avg}권 (합 ${avg * n} ÷ ${n})`,
      vis(el) { const s = box(el, 80 * n + 40, 200, 460), mx = Math.max(...vals); vals.forEach((v, i) => { S('rect', { x: 30 + i * 80, y: 170 - v / mx * 140, width: 50, height: v / mx * 140, rx: 4, fill: '#9B6BFF' }, s); T(s, 55 + i * 80, 162 - v / mx * 140, String(v), { size: 15, bold: true }); T(s, 55 + i * 80, 192, names[i], { size: 13 }); }); }
    };
  }, '합 ÷ 개수로 고르게 하기');

  window.PG = {
    games: G,
    topics: [['수와 연산', '#4C7DFF'], ['도형', '#22A06B'], ['측정', '#FF9F43'], ['규칙과 관계', '#9B6BFF'], ['자료와 가능성', '#E5675A']],
    util: { div, btn, S, box, T, ri, pick1, shuf, frHTML, mc, near, red, fr, gcd, confirm }
  };
})();
