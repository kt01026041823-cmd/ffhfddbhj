/* 수학 놀이터 — 고2(대수·미적분Ⅰ, 학년 11) · 고3(확률과 통계·미적분Ⅱ·기하, 학년 12) */
(function () {
  const { ri, pick1, shuf, mc } = PG.util;
  const { m, p, SUP, nz, lin, card, fracS, fmtF, poly } = PG.mid;
  const add = (id, t, topic, icon, g, make, d) => PG.games.push({ id, t, topic, icon, g, make, d });
  PG.topics.push(['대수', '#5E35B1'], ['미적분', '#00838F'], ['기하', '#AD1457']);
  const G2 = [11, 11], G3 = [12, 12];
  const SUB = n => String(n).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c] || c).join('');
  const lg = (b, n) => `log${SUB(b)} ${n}`;
  const C_ = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return Math.round(v); };
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const V = (x, y) => `(${m(x)}, ${m(y)})`;
  const pm = (x, y) => `(±${x}, ${m(y)})`;
  const cubic = (a, b, c, d) => lin([a, 'x³'], [b, 'x²'], [c, 'x'], [d, '']);
  const lim = t => `lim<sub>${t}</sub>`;

  /* ═════════ 고2 · 대수 ═════════ */
  add('explog', '지수와 로그', '대수', '🪜', G2, lv => {
    if (lv === 1) { const b = pick1([2, 3, 5]), k = ri(2, b === 2 ? 7 : b === 3 ? 4 : 3); return { q: `${b}ˣ = ${b ** k} 일 때, x의 값은?`, ans: k, mode: 'pad', show: `${k} (${b ** k} = ${b}${SUP(k)})` }; }
    if (lv === 2) { const b = pick1([2, 3, 10]), k = ri(b === 10 ? 1 : 2, b === 2 ? 7 : b === 3 ? 4 : 4); return { q: `${lg(b, b ** k)} 의 값은?`, ans: k, mode: 'pad', show: `${k} (${b}${SUP(k)} = ${b ** k})` }; }
    if (lv === 3) {
      const b = pick1([6, 10, 12, 15]), k = b === 10 ? ri(1, 3) : ri(1, 2), N = b ** k, divs = []; for (let d = 2; d < N; d++) if (N % d === 0 && d !== b && N / d !== b) divs.push(d);
      const M = pick1(divs);
      return { q: `${lg(b, M)} + ${lg(b, N / M)} 의 값은?`, ans: k, mode: 'pad', show: `${k} (${lg(b, M * (N / M))} = ${lg(b, N)})` };
    }
    if (lv === 4) {
      const r = pick1([2, 3]), qd = pick1([2, 3]), pn = ri(1, 4), N = r ** qd, ans = r ** pn;
      if (ans > 100) return { q: '다음 값을 구해요', ans: 4, mode: 'pad', show: '4', vis: el => card(el, '8<sup>2/3</sup>') };
      return { q: '다음 값을 구해요', ans, mode: 'pad', show: `${ans} ((${r}${SUP(qd)})^(${pn}/${qd}) = ${r}${SUP(pn)})`, vis: el => card(el, `${N}<sup>${pn}/${qd}</sup>`, '지수가 분수예요') };
    }
    const a = pick1([2, 3]), b = pick1([3, 5, 7].filter(x => x !== a)), k = ri(2, a === 2 ? 5 : 3);
    return { q: `${lg(a, b)} × ${lg(b, a ** k)} 의 값은?`, ans: k, mode: 'pad', show: `${k} (밑 변환: ${lg(a, a ** k)})` };
  }, '지수법칙과 로그의 성질');

  const TV = { sin: ['0', '1/2', '√2/2', '√3/2', '1'], cos: ['1', '√3/2', '√2/2', '1/2', '0'], tan: ['0', '√3/3', '1', '√3', null] };
  const neg = s => (s === '0' ? '0' : '−' + s);
  function exact(f, deg) {
    const q = Math.floor(deg / 90) % 4, r = deg % 90, ref = q % 2 === 0 ? r : 90 - r, idx = [0, 30, 45, 60, 90].indexOf(ref);
    let v = TV[f][idx]; if (v === null) return null;
    const sign = f === 'sin' ? (q < 2 ? 1 : -1) : f === 'cos' ? (q === 0 || q === 3 ? 1 : -1) : (q % 2 === 0 ? 1 : -1);
    if (r === 0 && q % 2 === 1) { v = f === 'sin' ? '1' : f === 'cos' ? '0' : null; if (v === null) return null; }
    return sign < 0 ? neg(v) : v;
  }
  const radS = deg => { const [n, d] = [deg / 15, 12], g = (a, b) => (b ? g(b, a % b) : a), k = g(n, d), N = n / k, D = d / k; return `${N === 1 ? '' : N}π${D === 1 ? '' : '/' + D}`; };
  add('trigfn', '삼각함수', '대수', '🎡', G2, lv => {
    const angs = [30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
    if (lv === 1) { const d = pick1(angs); return { q: `${radS(d)} (라디안)은 몇 도일까요?`, ans: d, unit: '°', mode: 'pad', show: `${d}° (π = 180°)` }; }
    if (lv <= 3) {
      let f, d, v; do { f = pick1(['sin', 'cos', 'tan']); d = pick1(angs.filter(a => a > 90 || lv === 2)); v = exact(f, d); } while (v === null);
      const pool = ['0', '1/2', '−1/2', '√2/2', '−√2/2', '√3/2', '−√3/2', '1', '−1', '√3', '−√3', '√3/3', '−√3/3'];
      const near = [v.startsWith('−') ? v.slice(1) : neg(v), ...shuf(pool)].filter(o => o !== v);
      return { q: `${f} ${lv === 2 ? d + '°' : radS(d)} 의 값은?`, ans: v, mode: 'pick', opts: mc(v, [...new Set(near)]), fmt: fmtF, show: `${v} (사분면에 따라 부호가 정해져요)` };
    }
    if (lv === 4) {
      const f = pick1(['sin', 'cos', 'tan']), b = pick1([2, 3, 4, 6]), per = f === 'tan' ? `π/${b}` : { 2: 'π', 3: '2π/3', 4: 'π/2', 6: 'π/3' }[b];
      const opts = mc(per, shuf(['π', '2π', 'π/2', 'π/3', 'π/4', 'π/6', '2π/3', `${b}π`]).filter(o => o !== per));
      return { q: `y = ${f} ${b}x 의 주기는?`, ans: per, mode: 'pick', opts, fmt: fmtF, show: `${per} (${f === 'tan' ? 'π' : '2π'} ÷ ${b})` };
    }
    const a = nz(-4, 4), c = ri(-3, 3), b = ri(1, 3), f = pick1(['sin', 'cos']), mx = Math.random() < .5, ans = mx ? Math.abs(a) + c : -Math.abs(a) + c;
    return { q: `y = ${a === 1 ? '' : a === -1 ? '−' : m(a)}${f} ${b === 1 ? '' : b}x${c ? (c < 0 ? ' − ' : ' + ') + Math.abs(c) : ''} 의 ${mx ? '최댓값' : '최솟값'}은?`, ans, neg: true, mode: 'pad', show: `${m(ans)} (${mx ? '|a| + c' : '−|a| + c'})` };
  }, '라디안, 특수각, 주기와 최대·최소');

  add('seq', '등차·등비수열', '대수', '🔢', G2, lv => {
    if (lv === 1 || lv === 3) {
      const a = ri(-5, 9), d = nz(-4, 5), n = ri(5, lv === 1 ? 12 : 10), an = a + (n - 1) * d, sn = n * (2 * a + (n - 1) * d) / 2;
      const seqS = [0, 1, 2, 3].map(i => m(a + i * d)).join(', ') + ', …';
      return lv === 1 ? { q: `등차수열 ${seqS} 의 제${n}항은?`, ans: an, neg: true, mode: 'pad', show: `${m(an)} (a + (n − 1)d = ${m(a)} + ${n - 1} × ${p(d)})` }
        : { q: `등차수열 ${seqS} 의 첫째항부터 제${n}항까지의 합은?`, ans: sn, neg: true, mode: 'pad', show: `${m(sn)} (n(2a + (n − 1)d) ÷ 2)` };
    }
    if (lv === 2 || lv === 4) {
      const a = pick1([1, 2, 3, -1]), r = pick1([2, 3, -2]), n = ri(4, r === 3 ? 6 : 7), an = a * r ** (n - 1), sn = a * (r ** n - 1) / (r - 1);
      const seqS = [0, 1, 2, 3].map(i => m(a * r ** i)).join(', ') + ', …';
      return lv === 2 ? { q: `등비수열 ${seqS} 의 제${n}항은?`, ans: an, neg: true, mode: 'pad', show: `${m(an)} (a × r^(n−1) = ${m(a)} × ${p(r)}${SUP(n - 1)})` }
        : { q: `등비수열 ${seqS} 의 첫째항부터 제${n}항까지의 합은?`, ans: sn, neg: true, mode: 'pad', show: `${m(sn)} (a(rⁿ − 1) ÷ (r − 1))` };
    }
    const n = ri(4, 10);
    if (Math.random() < .5) { const a = nz(-3, 4), b = ri(-5, 5), s = a * n * (n + 1) / 2 + b * n; return { q: '다음 합을 구해요', ans: s, neg: true, mode: 'pad', show: `${m(s)} (${m(a)} × ${n}·${n + 1}/2 + ${p(b)} × ${n})`, vis: el => card(el, `∑<sub>k=1</sub><sup>${n}</sup> (${lin([a, 'k'], [b, ''])})`, 'Σk = n(n+1)/2') }; }
    const s = n * (n + 1) * (2 * n + 1) / 6;
    return { q: '다음 합을 구해요', ans: s, mode: 'pad', show: `${s} (n(n+1)(2n+1)/6)`, vis: el => card(el, `∑<sub>k=1</sub><sup>${n}</sup> k²`, 'Σk² = n(n+1)(2n+1)/6') };
  }, '일반항, 합, Σ 계산');

  /* ═════════ 고2 · 미적분Ⅰ ═════════ */
  add('limit', '함수의 극한', '미적분', '🎯', G2, lv => {
    const a = nz(-4, 4);
    if (lv === 1) { const b = ri(-5, 5), c = ri(-5, 5), v = a * a + b * a + c; return { q: '극한값을 구해요', ans: v, neg: true, mode: 'pad', show: `${m(v)} (그냥 대입!)`, vis: el => card(el, `${lim('x→' + m(a))} (${poly(1, b, c)})`) }; }
    if (lv === 2 || lv === 5) {
      const b = nz(-5, 5), num = poly(1, -(a + b), a * b), den = lin([1, 'x'], [-a, '']), ans = a - b;
      if (lv === 5) return { q: '함수 f(x)가 x = ' + m(a) + ' 에서 연속일 때, k의 값은?', ans, neg: true, mode: 'pad', show: `${m(ans)} (k = lim f(x))`, vis: el => card(el, `f(x) = (${num}) ÷ (${den})  (x ≠ ${m(a)})<br>f(${m(a)}) = k`, '연속 ⇔ 극한값 = 함숫값') };
      return { q: '극한값을 구해요', ans, neg: true, mode: 'pad', show: `${m(ans)} (분자를 인수분해: (x ${a < 0 ? '+' : '−'} ${Math.abs(a)})(x ${b < 0 ? '+' : '−'} ${Math.abs(b)}))`, vis: el => card(el, `${lim('x→' + m(a))} <span class="frac2"><b>${num}</b><i>${den}</i></span>`, '0/0 꼴 → 약분해요') };
    }
    const pN = nz(-6, 6), qD = ri(1, 5), dn = lv === 3 ? 2 : pick1([1, 2, 3]);
    const ans = dn < 2 ? '0' : dn > 2 ? (pN > 0 ? '∞' : '−∞') : fracS(pN, qD);
    const topS = dn === 1 ? lin([pN, 'x'], [ri(-5, 5), '']) : dn === 2 ? poly(pN, ri(-5, 5), ri(-5, 5)) : lin([pN, 'x³'], [ri(1, 4), 'x']), botS = poly(qD, ri(-4, 4), ri(1, 6));
    return { q: '극한값을 구해요', ans, mode: 'pick', opts: mc(ans, [...new Set(['0', '∞', '−∞', fracS(pN, qD), fracS(qD, pN), fracS(-pN, qD)])].filter(o => o !== ans)), fmt: fmtF, show: `${ans} (최고차항끼리 비교)`, vis: el => card(el, `${lim('x→∞')} <span class="frac2"><b>${topS}</b><i>${botS}</i></span>`) };
  }, '대입, 약분, 최고차항 비교, 연속');

  add('deriv', '미분', '미적분', '📉', G2, lv => {
    if (lv <= 3) {
      const a = lv === 1 ? 0 : nz(-2, 3), b = nz(-4, 4), c = ri(-6, 6), d = ri(-5, 5), k = ri(-3, 3), fv = a * k ** 3 + b * k * k + c * k + d, dv = 3 * a * k * k + 2 * b * k + c;
      const vis = el => card(el, `f(x) = ${cubic(a, b, c, d)}`);
      if (lv < 3) return { q: `f'(${m(k)}) 의 값은?`, ans: dv, neg: true, mode: 'pad', show: `${m(dv)} (f'(x) = ${lin([3 * a, 'x²'], [2 * b, 'x'], [c, ''])})`, vis };
      const yi = fv - dv * k;
      return { q: `곡선 y = f(x) 위의 점 (${m(k)}, ${m(fv)}) 에서의 접선의 y절편은?`, ans: yi, neg: true, mode: 'pad', show: `${m(yi)} (접선: y = ${m(dv)}(x − ${p(k)}) + ${p(fv)})`, vis };
    }
    let p1, q1; do { p1 = ri(-3, 3); q1 = ri(-3, 4); } while (p1 >= q1 || (p1 + q1) % 2);
    const B = -3 * (p1 + q1) / 2, Cc = 3 * p1 * q1, D = ri(-4, 4), f = x => x ** 3 + B * x * x + Cc * x + D;
    const vis = el => card(el, `f(x) = ${cubic(1, B, Cc, D)}`, `f'(x) = 3(x ${p1 < 0 ? '+' : '−'} ${Math.abs(p1)})(x ${q1 < 0 ? '+' : '−'} ${Math.abs(q1)})`.replace('(x − 0)', 'x').replace('(x + 0)', 'x'));
    if (lv === 4) return { q: 'f(x)가 극대가 되는 x의 값은?', ans: p1, neg: true, mode: 'pad', show: `${m(p1)} (f'의 부호가 + → − 로 바뀌는 곳)`, vis };
    return { q: 'f(x)의 극솟값은?', ans: f(q1), neg: true, mode: 'pad', show: `${m(f(q1))} (x = ${m(q1)} 에서 극소)`, vis };
  }, '미분계수, 접선, 극대·극소');

  add('integ', '적분', '미적분', '🧱', G2, lv => {
    if (lv === 4) {
      const a = nz(-3, 3), b = nz(-4, 4), ans = `${lin([a, 'x³'], [b, 'x²'])} + C`;
      return { q: `∫ (${lin([3 * a, 'x²'], [2 * b, 'x'])}) dx = ?`, ans, mode: 'pick', opts: mc(ans, [`${lin([3 * a, 'x³'], [2 * b, 'x²'])} + C`, `${lin([a, 'x³'], [2 * b, 'x²'])} + C`, `${lin([6 * a, 'x'], [2 * b, ''])} + C`, `${lin([a, 'x³'], [b, 'x²'])}`]), show: `${ans} (차수를 1 올리고 그 수로 나눠요)` };
    }
    if (lv === 5) {
      if (Math.random() < .5) { const k = pick1([3, 6]), ans = k ** 3 / 6; return { q: `곡선 y = x² 과 직선 y = ${k}x 로 둘러싸인 부분의 넓이는?`, ans, dec: true, mode: 'pad', show: `${ans} (∫₀^${k} (${k}x − x²) dx = ${k}³ ÷ 6)` }; }
      const a = 3; return { q: `곡선 y = x² 과 직선 y = ${a * a} 로 둘러싸인 부분의 넓이는?`, ans: 36, mode: 'pad', show: '36 (∫₋₃³ (9 − x²) dx)' };
    }
    let a = ri(-2, 1), b = a + ri(1, 3), F, integrand;
    if (lv === 1) { const A = pick1([2, 4, 6]), B = ri(-3, 4); a = 0; b = ri(1, 4); F = x => A / 2 * x * x + B * x; integrand = lin([A, 'x'], [B, '']); }
    else if (lv === 2) { F = x => x ** 3; integrand = '3x²'; }
    else { const P = nz(-3, 3), Q = ri(-4, 4); F = x => x ** 3 + P * x * x + Q * x; integrand = lin([3, 'x²'], [2 * P, 'x'], [Q, '']); }
    const ans = F(b) - F(a);
    return { q: '정적분의 값을 구해요', ans, neg: true, mode: 'pad', show: `${m(ans)} (F(${m(b)}) − F(${m(a)}))`, vis: el => card(el, `∫<sub>${m(a)}</sub><sup>${m(b)}</sup> (${integrand}) dx`, '부정적분 F를 구해 위끝 − 아래끝') };
  }, '부정적분, 정적분, 넓이');

  /* ═════════ 고3 · 확률과 통계 ═════════ */
  add('binom', '중복순열·이항정리', '확률과 통계', '🎰', G3, lv => {
    const n = ri(2, 5), r = ri(2, 4);
    if (lv === 1) return { q: `서로 다른 ${n}개에서 중복을 허락하여 ${r}개를 택해 일렬로 나열하는 경우의 수는?`, ans: n ** r, unit: '가지', mode: 'pad', show: `${n ** r}가지 (${n}Π${r} = ${n}${SUP(r)})` };
    if (lv === 2) { const v = C_(n + r - 1, r); return { q: `${n}H${r} 의 값은?`, ans: v, mode: 'pad', show: `${v} (${n}H${r} = ${n + r - 1}C${r})` }; }
    if (lv === 3) { const N = ri(4, 8), k = ri(1, N - 1); return { q: `(x + 1)${SUP(N)} 의 전개식에서 x${SUP(k)} 의 계수는?`, ans: C_(N, k), mode: 'pad', show: `${C_(N, k)} (${N}C${k})` }; }
    if (lv === 4) { const N = ri(3, 6), k = ri(1, N - 1), v = C_(N, k) * 2 ** (N - k); return { q: `(x + 2)${SUP(N)} 의 전개식에서 x${SUP(k)} 의 계수는?`, ans: v, mode: 'pad', show: `${v} (${N}C${k} × 2${SUP(N - k)})` }; }
    const k = ri(3, 6); return { q: `${k}명이 원탁에 둘러앉는 경우의 수는?`, ans: fact(k - 1), unit: '가지', mode: 'pad', show: `${fact(k - 1)}가지 ((${k} − 1)!)` };
  }, '중복순열, 중복조합, 이항계수, 원순열');

  add('condp', '조건부확률', '확률과 통계', '🔍', G3, lv => {
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 9), T = a + b + c + d;
    const tbl = el => card(el, `<table class="tb"><tr><th></th><th>안경 O</th><th>안경 X</th></tr><tr><th>남</th><td>${a}</td><td>${b}</td></tr><tr><th>여</th><td>${c}</td><td>${d}</td></tr></table>`, `전체 ${T}명 중 한 명을 뽑아요`);
    let num, den, q;
    if (lv === 1) { num = a + c; den = T; q = '뽑은 학생이 안경을 쓴 학생일 확률은?'; }
    else if (lv === 2) { num = c; den = T; q = '뽑은 학생이 안경을 쓴 여학생일 확률은?'; }
    else if (lv === 3) { num = a; den = a + b; q = '뽑은 학생이 남학생일 때, 안경을 쓴 학생일 확률은?'; }
    else if (lv === 4) { num = c; den = a + c; q = '뽑은 학생이 안경을 쓴 학생일 때, 여학생일 확률은?'; }
    else { num = a + b + c; den = T; q = '뽑은 학생이 남학생이거나 안경을 쓴 학생일 확률은?'; }
    const ans = fracS(num, den), wr = [fracS(num, T), fracS(num, a + b), fracS(num, a + c), fracS(num + 1, den), fracS(den - num, den), fracS(a, T)].filter(o => o !== ans);
    return { q, ans, mode: 'pick', opts: mc(ans, [...new Set(wr)]), fmt: fmtF, show: `${ans} (${num}/${den})`, vis: tbl };
  }, '표에서 P(A), P(A∩B), P(B|A) 구하기');

  add('rvar', '확률분포', '확률과 통계', '📊', G3, lv => {
    if (lv === 1) {
      let c; do c = [ri(1, 4), ri(1, 4), ri(1, 4), ri(1, 4)]; while (c.reduce((x, y) => x + y, 0) !== 10);
      const E = c.reduce((s, v, i) => s + (i + 1) * v, 0) / 10;
      return { q: '확률변수 X의 평균 E(X)는?', ans: E, dec: true, mode: 'pad', show: `${E} (Σ x·P(X = x))`, vis: el => card(el, `<table class="tb"><tr><th>X</th>${c.map((_, i) => `<td>${i + 1}</td>`).join('')}</tr><tr><th>P</th>${c.map(v => `<td>${fmtF(`${v}/10`)}</td>`).join('')}</tr></table>`) };
    }
    const E = ri(-3, 6), Vr = ri(1, 9), a = nz(-3, 3), b = ri(-5, 5);
    if (lv === 2) return { q: `E(X) = ${m(E)} 일 때, E(${lin([a, 'X'], [b, ''])}) 는?`, ans: a * E + b, neg: true, mode: 'pad', show: `${m(a * E + b)} (aE(X) + b)` };
    if (lv === 3) return { q: `V(X) = ${Vr} 일 때, V(${lin([a, 'X'], [b, ''])}) 는?`, ans: a * a * Vr, mode: 'pad', show: `${a * a * Vr} (a²V(X), b는 영향 없음)` };
    const [pn, pd] = pick1([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), n = pd * ri(2, 10), Eb = n * pn / pd, Vb = Eb * (pd - pn) / pd;
    if (lv === 4) return { q: `확률변수 X가 이항분포 B(${n}, ${pn}/${pd}) 를 따를 때, E(X)는?`, qh: true, ans: Eb, mode: 'pad', show: `${Eb} (np)` };
    return { q: `확률변수 X가 이항분포 B(${n}, ${pn}/${pd}) 를 따를 때, V(X)는?`, qh: true, ans: Vb, dec: true, mode: 'pad', show: `${+Vb.toFixed(4)} (np(1 − p))` };
  }, '평균·분산과 이항분포');

  /* ═════════ 고3 · 미적분Ⅱ ═════════ */
  add('calc2', '미적분Ⅱ', '미적분', '♾️', G3, lv => {
    if (lv === 1) { const a = ri(1, 6), b = ri(1, 6), ans = fracS(a, b); return { q: '극한값을 구해요', ans, mode: 'pick', opts: mc(ans, [fracS(b, a), String(a * b), '0', '1', fracS(a + 1, b)].filter(o => o !== ans)), fmt: fmtF, show: `${ans} (sin x / x → 1)`, vis: el => card(el, `${lim('x→0')} <span class="frac2"><b>sin ${a === 1 ? '' : a}x</b><i>${b === 1 ? '' : b}x</i></span>`) }; }
    if (lv === 2) {
      const a = ri(1, 6), [rn, rd] = pick1([[1, 2], [1, 3], [2, 3], [-1, 2], [1, 4], [-1, 3]]), ans = fracS(a * rd, rd - rn);
      return { q: `첫째항이 ${a}, 공비가 ${fracS(rn, rd)} 인 등비급수의 합은?`, qh: true, ans, mode: 'pick', opts: mc(ans, [fracS(a * rd, rd + rn), fracS(a * rn, rd), String(a * 2), fracS(a, rd - rn)].filter(o => o !== ans)), fmt: fmtF, show: `${ans} (a ÷ (1 − r))` };
    }
    if (lv === 3) { const a = nz(-4, 5), k = ri(1, 5); return Math.random() < .5 ? { q: `f(x) = e^(${a === 1 ? '' : a === -1 ? '−' : m(a)}x) 일 때, f'(0) 의 값은?`, ans: a, neg: true, mode: 'pad', show: `${m(a)} ((e^(ax))' = ae^(ax))` } : { q: `f(x) = ${k} ln x 일 때, f'(${k}) 의 값은?`, ans: 1, mode: 'pad', show: `1 ((ln x)' = 1/x)` }; }
    if (lv === 4) {
      const bank = [['(sin x)′', 'cos x', ['−cos x', 'sin x', '−sin x']], ['(cos x)′', '−sin x', ['sin x', 'cos x', '−cos x']], ['(eˣ)′', 'eˣ', ['xeˣ⁻¹', 'ln x', '1/x']], ['(ln x)′', '1/x', ['eˣ', 'x ln x', 'ln x']], ['(x eˣ)′', '(x + 1)eˣ', ['xeˣ', 'eˣ', '(x − 1)eˣ']], ['(tan x)′', 'sec² x', ['cot x', 'sec x', 'csc² x']], ['(sin 2x)′', '2cos 2x', ['cos 2x', '−2cos 2x', '2sin 2x']], ['(e²ˣ)′', '2e²ˣ', ['e²ˣ', '2xe²ˣ', 'e²ˣ/2']]];
      const [qq, ans, wr] = pick1(bank); return { q: `${qq} = ?`, ans, mode: 'pick', opts: mc(ans, wr), fmt: fmtF };
    }
    const [qq, ans, why] = pick1([['∫₀^π sin x dx', 2, '[−cos x]₀^π = 1 + 1'], ['∫₁^e (1/x) dx', 1, '[ln x]₁^e = 1 − 0'], ['∫₀^(ln 3) eˣ dx', 2, 'e^(ln 3) − e⁰ = 3 − 1'], ['∫₀^(π/2) cos x dx', 1, '[sin x]₀^(π/2) = 1'], ['∫₀^(ln 5) eˣ dx', 4, '5 − 1'], ['∫₁^(e²) (1/x) dx', 2, 'ln e² − ln 1 = 2']]);
    return { q: `${qq} 의 값은?`, ans, mode: 'pad', show: `${ans} (${why})` };
  }, '삼각·지수·로그 함수의 극한, 미분, 적분과 급수');

  /* ═════════ 고3 · 기하 ═════════ */
  const TR = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]];
  add('vector', '벡터', '기하', '➡️', G3, lv => {
    const a = [nz(-5, 5), nz(-5, 5)], b = [nz(-5, 5), nz(-5, 5)], A = `a⃗ = ${V(...a)}`, B = `b⃗ = ${V(...b)}`;
    if (lv === 1) { const ans = V(a[0] + b[0], a[1] + b[1]); return { q: `${A}, ${B} 일 때, a⃗ + b⃗ 는?`, ans, mode: 'pick', opts: mc(ans, shuf([V(a[0] - b[0], a[1] - b[1]), V(a[0] + b[1], a[1] + b[0]), V(a[0] * b[0], a[1] * b[1]), V(a[0] + b[0] + 1, a[1] + b[1])]).filter(o => o !== ans)), show: `${ans} (성분끼리 더해요)` }; }
    if (lv === 2) { const [x, y, r] = pick1(TR), sx = pick1([1, -1]), sy = pick1([1, -1]); return { q: `벡터 ${V(sx * x, sy * y)} 의 크기는?`, ans: r, mode: 'pad', show: `${r} (√(${x}² + ${y}²))` }; }
    if (lv === 3) { const dt = a[0] * b[0] + a[1] * b[1]; return { q: `${A}, ${B} 일 때, 내적 a⃗ · b⃗ 는?`, ans: dt, neg: true, mode: 'pad', show: `${m(dt)} (${m(a[0])}·${p(b[0])} + ${m(a[1])}·${p(b[1])})` }; }
    if (lv === 4) { const ans = V(2 * a[0] - 3 * b[0], 2 * a[1] - 3 * b[1]); return { q: `${A}, ${B} 일 때, 2a⃗ − 3b⃗ 는?`, ans, mode: 'pick', opts: mc(ans, shuf([V(2 * a[0] + 3 * b[0], 2 * a[1] + 3 * b[1]), V(3 * a[0] - 2 * b[0], 3 * a[1] - 2 * b[1]), V(2 * a[0] - b[0], 2 * a[1] - b[1]), V(2 * a[0] - 3 * b[0] + 1, 2 * a[1] - 3 * b[1])]).filter(o => o !== ans)) }; }
    const k = nz(-6, 6), u = nz(-3, 3), w = nz(-3, 3); // (k, u)·(w', v) = 0
    const bx = u * w, by = -k * w; // (k,u)·(bx,by) = k·u·w − u·k·w = 0
    return { q: `a⃗ = (k, ${m(u)}), b⃗ = ${V(bx, by)} 가 서로 수직일 때, k의 값은?`, ans: k, neg: true, mode: 'pad', show: `${m(k)} (수직 ⇔ 내적 = 0)` };
  }, '성분 계산, 크기, 내적, 수직');

  add('conic', '이차곡선', '기하', '🪐', G3, lv => {
    if (lv <= 2) {
      const pp = nz(-4, 4), eq = `y² = ${m(4 * pp)}x`;
      if (lv === 1) { const ans = V(pp, 0); return { q: `포물선 ${eq} 의 초점의 좌표는?`, ans, mode: 'pick', opts: mc(ans, [V(-pp, 0), V(0, pp), V(4 * pp, 0), V(pp * 2, 0)]), show: `${ans} (y² = 4px 의 초점 (p, 0))` }; }
      const ans = `x = ${m(-pp)}`; return { q: `포물선 y² = ${m(4 * pp)}x 의 준선의 방정식은?`, ans, mode: 'pick', opts: mc(ans, [`x = ${m(pp)}`, `y = ${m(-pp)}`, `x = ${m(-4 * pp)}`, `y = ${m(pp)}`]), show: `${ans} (준선 x = −p)` };
    }
    const [x, y, r] = pick1([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10]]);
    if (lv === 3) { const ans = pm(y, 0); return { q: `타원 x²/${r * r} + y²/${x * x} = 1 의 초점의 좌표는?`, qh: true, ans, mode: 'pick', opts: mc(ans, [pm(r, 0), pm(x, 0), `(0, ±${y})`, pm(r + x, 0)]), show: `${ans} (c² = a² − b² = ${r * r} − ${x * x})` }; }
    if (lv === 4) { const ans = pm(r, 0); return { q: `쌍곡선 x²/${x * x} − y²/${y * y} = 1 의 초점의 좌표는?`, qh: true, ans, mode: 'pick', opts: mc(ans, [pm(Math.abs(x - y) || 1, 0), pm(x + y, 0), `(0, ±${r})`, pm(r * r, 0)]), show: `${ans} (c² = a² + b² = ${x * x} + ${y * y})` }; }
    const ans = `y = ±${fracS(y, x)}x`;
    return { q: `쌍곡선 x²/${x * x} − y²/${y * y} = 1 의 점근선의 방정식은?`, qh: true, ans, mode: 'pick', opts: mc(ans, [`y = ±${fracS(x, y)}x`, `y = ±${fracS(y * y, x * x)}x`, `y = ±${fracS(r, x)}x`, `y = ${fracS(y, x)}x`]), fmt: fmtF, show: `${ans} (y = ±(b/a)x)` };
  }, '포물선·타원·쌍곡선의 초점과 점근선');
})();
