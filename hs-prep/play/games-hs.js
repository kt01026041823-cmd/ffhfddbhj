/* 수학 놀이터 — 고1 공통수학 미니게임 (내부 학년 10) */
(function () {
  const { S, ri, pick1, shuf, mc } = PG.util;
  const { m, p, SUP, nz, lin, card, fracS, fmtF, plane, poly } = PG.mid;
  const add = (id, t, topic, icon, g, make, d) => PG.games.push({ id, t, topic, icon, g, make, d });
  PG.topics.push(['집합과 명제', '#6D4C41']);
  const G = [10, 10];

  /* 표기 도우미 */
  const cpx = (a, b) => { if (!b) return m(a); const bi = (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'i'; return a ? `${m(a)} ${b < 0 ? '−' : '+'} ${bi}` : (b < 0 ? '−' : '') + bi; };
  const cubic = (a3, a2, a1, a0) => lin([a3, 'x³'], [a2, 'x²'], [a1, 'x'], [a0, '']);
  const xm = a => (a ? `x ${a < 0 ? '+' : '−'} ${Math.abs(a)}` : 'x');           // x − a
  const rtS = n => { let c = 1, r = n; for (let k = 2; k * k <= r; k++) while (r % (k * k) === 0) { r /= k * k; c *= k; } return r === 1 ? String(c) : (c === 1 ? '' : c) + '√' + r; };
  const V = (x, y) => `(${m(x)}, ${m(y)})`;
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const P_ = (n, r) => fact(n) / fact(n - r), C_ = (n, r) => P_(n, r) / fact(r);
  const mat = M => `<span class="mat">${M.map(r => r.map(v => `<i>${m(v)}</i>`).join('')).join('')}</span>`;

  /* ───── 다항식 · 나머지정리 ───── */
  add('remainder', '나머지정리', '문자와 식', '➗', G, lv => {
    const a = lv === 3 || lv === 5 ? -ri(1, 3) : ri(1, 3);
    if (lv <= 3) {
      const c = lv === 1 ? [0, 1, nz(-5, 5), ri(-6, 6)] : [1, ri(-4, 4), ri(-5, 5), ri(-6, 6)], f = x => c[0] * x ** 3 + c[1] * x * x + c[2] * x + c[3];
      return { q: `f(x)를 ${xm(a)} 로 나눈 나머지는?`, ans: f(a), neg: true, mode: 'pad', show: `${m(f(a))} (나머지정리: f(${m(a)}) 를 계산)`, vis: el => card(el, `f(x) = ${cubic(...c)}`, `${xm(a)} = 0 이 되는 x = ${m(a)} 를 대입!`) };
    }
    const k = nz(-5, 5), c1 = ri(-4, 4), d = -(a ** 3 + k * a * a + c1 * a);
    return { q: `f(x)가 ${xm(a)} 로 나누어떨어질 때, 상수 k의 값은?`, ans: k, neg: true, mode: 'pad', show: `${m(k)} (f(${m(a)}) = 0)`, vis: el => card(el, `f(x) = x³ + kx²${c1 ? lin([1, ''], [c1, 'x']).slice(1) : ''}${d ? (d < 0 ? ' − ' : ' + ') + Math.abs(d) : ''}`, '나누어떨어진다 ⇔ 나머지 = 0') };
  }, 'f(a)를 대입해 나머지 구하기, 인수정리');

  /* ───── 복소수 ───── */
  add('complex', '복소수 계산', '수와 연산', '🌀', G, lv => {
    if (lv === 1) {
      const n = ri(2, 40), r = ['1', 'i', '−1', '−i'][n % 4];
      return { q: `i${SUP(n)} 의 값은? (i² = −1)`, ans: r, mode: 'pick', opts: ['1', 'i', '−1', '−i'], show: `${r} (${n} ÷ 4의 나머지 ${n % 4})` };
    }
    const a = nz(-5, 5), b = nz(-5, 5), c = nz(-4, 4), d = nz(-4, 4);
    if (lv === 2) {
      const sub = Math.random() < .5, x = sub ? a - c : a + c, y = sub ? b - d : b + d, ans = cpx(x, y);
      return { q: `(${cpx(a, b)}) ${sub ? '−' : '+'} (${cpx(c, d)}) = ?`, ans, mode: 'pick', opts: mc(ans, shuf([cpx(x, -y), cpx(-x, y), cpx(x + 1, y), cpx(y, x), cpx(sub ? a + c : a - c, y)]).filter(o => o !== ans)), show: `${ans} (실수부끼리, 허수부끼리)` };
    }
    if (lv === 3) {
      const x = a * c - b * d, y = a * d + b * c, ans = cpx(x, y);
      return { q: `(${cpx(a, b)})(${cpx(c, d)}) = ?`, ans, mode: 'pick', opts: mc(ans, shuf([cpx(a * c + b * d, y), cpx(x, a * d - b * c), cpx(a * c, b * d), cpx(-x, y)]).filter(o => o !== ans)), show: `${ans} (i² = −1 로 바꿔요)` };
    }
    if (lv === 4) return { q: `(${cpx(a, b)})(${cpx(a, -b)}) = ?`, ans: a * a + b * b, neg: true, mode: 'pad', show: `${a * a + b * b} (켤레복소수의 곱 = a² + b²)` };
    const e = nz(-3, 3), f = nz(-3, 3), w = [pick1([1, 2]), pick1([1, -1, 2])], nr = e * w[0] - f * w[1], ni = e * w[1] + f * w[0], ans = cpx(e, f);
    return { q: `(${cpx(nr, ni)}) ÷ (${cpx(w[0], w[1])}) = ?`, ans, mode: 'pick', opts: mc(ans, shuf([cpx(-e, f), cpx(e, -f), cpx(f, e), cpx(e + 1, f)]).filter(o => o !== ans)), show: `${ans} (분모의 켤레 ${cpx(w[0], -w[1])} 을 위아래에 곱해요)` };
  }, 'i² = −1, 복소수의 사칙연산');

  /* ───── 근과 계수의 관계 ───── */
  add('vieta', '근과 계수의 관계', '문자와 식', '👯', G, lv => {
    const r1 = nz(-6, 6), r2 = nz(-6, 6), s = r1 + r2, t = r1 * r2;
    if (lv === 5) {
      const ans = `${poly(1, -s, t)} = 0`;
      return { q: `두 근이 ${m(r1)}, ${m(r2)} 인 이차방정식은? (x² 의 계수는 1)`, ans, mode: 'pick', opts: mc(ans, shuf([`${poly(1, s, t)} = 0`, `${poly(1, -s, -t)} = 0`, `${poly(1, s, -t)} = 0`, `${poly(1, -t, s)} = 0`]).filter(o => o !== ans)), show: `${ans} (x² − (두 근의 합)x + (두 근의 곱))` };
    }
    const eq = `${poly(1, -s, t)} = 0`, vis = el => card(el, eq, '두 근을 α, β 라고 해요');
    if (lv === 1) return { q: '두 근의 합 α + β 는?', ans: s, neg: true, mode: 'pad', show: `${m(s)} (= −b/a)`, vis };
    if (lv === 2) return { q: '두 근의 곱 αβ 는?', ans: t, neg: true, mode: 'pad', show: `${m(t)} (= c/a)`, vis };
    if (lv === 3) return { q: 'α² + β² 의 값은?', ans: s * s - 2 * t, mode: 'pad', show: `${s * s - 2 * t} = (α+β)² − 2αβ`, vis };
    const ans = fracS(s, t);
    return { q: '1/α + 1/β 의 값은?', ans, mode: 'pick', opts: mc(ans, shuf([fracS(t, s || 1), fracS(-s, t), fracS(s + 1, t), fracS(s, t + (t > 0 ? 1 : -1)), fracS(s + 2, t), String(s), String(t)]).filter(o => o !== ans)), fmt: fmtF, show: `${ans} = (α+β)/αβ`, vis };
  }, '두 근의 합 −b/a, 곱 c/a');

  /* ───── 이차부등식 ───── */
  add('quadineq', '이차부등식', '문자와 식', '🌗', G, lv => {
    if (lv === 5) {
      const a = nz(-4, 4), kind = pick1(['>', '≥', '<', '≤', 'neg>', 'neg<']);
      if (kind.startsWith('neg')) { const c = a * a + ri(1, 5), ans = kind === 'neg>' ? '모든 실수' : '해가 없다'; return { q: `부등식 ${poly(1, 2 * a, c)} ${kind.slice(3)} 0 의 해는?`, ans, mode: 'pick', opts: ['모든 실수', '해가 없다', `x = ${m(-a)}`, `x ≠ ${m(-a)} 인 모든 실수`], show: `${ans} (판별식 < 0, 그래프가 x축 위에만 있어요)` }; }
      const ans = { '>': `x ≠ ${m(-a)} 인 모든 실수`, '≥': '모든 실수', '<': '해가 없다', '≤': `x = ${m(-a)}` }[kind];
      return { q: `부등식 ${poly(1, 2 * a, a * a)} ${kind} 0 의 해는?`, ans, mode: 'pick', opts: ['모든 실수', '해가 없다', `x = ${m(-a)}`, `x ≠ ${m(-a)} 인 모든 실수`], show: `${ans} ((x ${a > 0 ? '+' : '−'} ${Math.abs(a)})² ${kind} 0)` };
    }
    let r1 = ri(-6, 5), r2; do r2 = ri(-5, 6); while (r2 <= r1);
    const sg = pick1(['<', '>', '≤', '≥']), neg = lv === 4, lt = (sg === '<' || sg === '≤') !== neg, eq = sg === '≤' || sg === '≥';
    const inside = `${m(r1)} ${eq ? '≤' : '<'} x ${eq ? '≤' : '<'} ${m(r2)}`, outside = `x ${eq ? '≤' : '<'} ${m(r1)} 또는 x ${eq ? '≥' : '>'} ${m(r2)}`;
    const ans = lt ? inside : outside, L = lv === 1 ? [r1, r2].map(r => (r ? `(${xm(r)})` : 'x')).sort((u, v) => (u === 'x' ? -1 : v === 'x' ? 1 : 0)).join('') : neg ? poly(-1, r1 + r2, -r1 * r2) : poly(1, -(r1 + r2), r1 * r2);
    const alt = (a, b) => [`${m(a)} ${eq ? '≤' : '<'} x ${eq ? '≤' : '<'} ${m(b)}`, `x ${eq ? '≤' : '<'} ${m(a)} 또는 x ${eq ? '≥' : '>'} ${m(b)}`];
    const wr = [lt ? outside : inside, ...alt(-r2, -r1), `${m(r1)} ${eq ? '<' : '≤'} x ${eq ? '<' : '≤'} ${m(r2)}`].filter(o => o !== ans);
    return { q: `부등식 ${L} ${sg} 0 의 해는?`, ans, mode: 'pick', opts: mc(ans, [...new Set(wr)]), show: ans + (neg ? ' (양변에 −1을 곱하면 부등호 방향이 바뀌어요)' : ''),
      vis: el => { const pl = plane(el, 7, 280), sgn = neg ? -1 : 1; pl.curve(x => sgn * (x - r1) * (x - r2) / 3, '#2F5D9E'); pl.dot(r1, 0, '#E5484D'); pl.dot(r2, 0, '#E5484D'); } };
  }, '그래프가 x축보다 위·아래인 범위 찾기');

  /* ───── 이차함수 최대·최소 ───── */
  add('maxmin', '이차함수 최대·최소', '함수', '⛰️', G, lv => {
    const a = lv === 2 ? -1 : lv === 3 ? 1 : pick1([1, -1]), pp = ri(-3, 3), q = ri(-4, 4), f = x => a * (x - pp) ** 2 + q;
    const form = `y = ${poly(a, -2 * a * pp, a * pp * pp + q)}`;
    if (lv <= 3) {
      const word = a > 0 ? '최솟값' : '최댓값';
      return { q: `${form} 의 ${word}은?`, ans: q, neg: true, mode: 'pad', show: `${m(q)} (y = ${a < 0 ? '−' : ''}(x ${pp < 0 ? '+' : '−'} ${Math.abs(pp)})² ${q < 0 ? '−' : '+'} ${Math.abs(q)} 의 꼭짓점)`, vis: lv === 1 ? el => { const pl = plane(el, 7, 280); pl.curve(f, '#2F5D9E'); pl.dot(pp, q); } : null };
    }
    let lo, hi; if (lv === 4) { lo = pp - ri(1, 2); hi = pp + ri(1, 3); } else { lo = pp + ri(1, 2); hi = lo + ri(1, 2); if (Math.random() < .5) { hi = pp - ri(1, 2); lo = hi - ri(1, 2); } }
    const vals = [f(lo), f(hi), lo <= pp && pp <= hi ? f(pp) : null].filter(v => v !== null), want = pick1(['최댓값', '최솟값']), ans = want === '최댓값' ? Math.max(...vals) : Math.min(...vals);
    return { q: `${m(lo)} ≤ x ≤ ${m(hi)} 에서 ${form} 의 ${want}은?`, ans, neg: true, mode: 'pad', show: `${m(ans)} (꼭짓점 x = ${m(pp)}와 양 끝 x = ${m(lo)}, ${m(hi)}의 값을 비교)`,
      vis: el => { const pl = plane(el, 7, 280); pl.curve(f, '#C9CFE3'); [lo, hi].forEach(x => S('line', { x1: pl.X(x), y1: pl.Y(7), x2: pl.X(x), y2: pl.Y(-7), stroke: '#FF9F43', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, pl.s)); let d = ''; for (let x = lo; x <= hi + 1e-9; x += .05) d += (d ? 'L' : 'M') + pl.X(x) + ' ' + pl.Y(Math.max(-14, Math.min(14, f(x)))); S('path', { d, fill: 'none', stroke: '#2F5D9E', 'stroke-width': 5 }, pl.s); } };
  }, '꼭짓점과 범위의 양 끝 비교하기');

  /* ───── 순열과 조합 ───── */
  add('perm', '순열과 조합', '확률과 통계', '🎟️', G, lv => {
    const n = ri(4, 8), r = ri(2, 3);
    if (lv === 1) return { q: `${n}P${r} 의 값은?`, ans: P_(n, r), mode: 'pad', show: `${P_(n, r)} (${Array.from({ length: r }, (_, i) => n - i).join(' × ')})` };
    if (lv === 2) return { q: `${n}C${r} 의 값은?`, ans: C_(n, r), mode: 'pad', show: `${C_(n, r)} (${n}P${r} ÷ ${r}!)` };
    if (lv === 3) {
      if (Math.random() < .5) return { q: `학생 ${n}명 중 회장 1명, 부회장 1명을 뽑는 경우의 수는?`, ans: n * (n - 1), unit: '가지', mode: 'pad', show: `${n * (n - 1)}가지 (순서가 있어요 → ${n}P2)` };
      return { q: `학생 ${n}명 중 대표 3명을 뽑는 경우의 수는?`, ans: C_(n, 3), unit: '가지', mode: 'pad', show: `${C_(n, 3)}가지 (순서가 없어요 → ${n}C3)` };
    }
    if (lv === 4) { const k = ri(4, 6), ans = fact(k - 1) * 2; return { q: `${k}명이 한 줄로 설 때, A와 B가 이웃하여 서는 경우의 수는?`, ans, unit: '가지', mode: 'pad', show: `${ans}가지 (A·B를 한 묶음 → ${k - 1}! × 2!)` }; }
    const N = ri(5, 10);
    return { q: `nC2 = ${C_(N, 2)} 일 때, 자연수 n의 값은?`, ans: N, mode: 'pad', show: `${N} (n(n − 1)/2 = ${C_(N, 2)})` };
  }, 'ₙPᵣ(순서 O)와 ₙCᵣ(순서 X)');

  /* ───── 행렬 ───── */
  add('matrix', '행렬 계산', '수와 연산', '▦', G, lv => {
    const R = () => [[ri(-3, 4), ri(-3, 4)], [ri(-3, 4), ri(-3, 4)]], A = R(), B = R(), i = ri(0, 1), j = ri(0, 1);
    let C, expr, how;
    if (lv === 1) { C = A.map((r, x) => r.map((v, y) => v + B[x][y])); expr = 'A + B'; how = '같은 자리끼리 더해요'; }
    else if (lv === 2) { const k = nz(-3, 3); C = A.map((r, x) => r.map((v, y) => k * v - B[x][y])); expr = `${k === 1 ? '' : k === -1 ? '−' : m(k)}A − B`; how = `A의 각 성분에 ${m(k)}를 곱하고 B를 빼요`; }
    else { const L = lv === 5 ? A : A, Rr = lv === 5 ? A : B; C = [0, 1].map(x => [0, 1].map(y => L[x][0] * Rr[0][y] + L[x][1] * Rr[1][y])); expr = lv === 5 ? 'A²' : 'AB'; how = `${i + 1}행과 ${j + 1}열을 짝지어 곱해 더해요`; }
    return { q: `행렬 ${expr} 의 (${i + 1}, ${j + 1}) 성분은?`, ans: C[i][j], neg: true, mode: 'pad', show: `${m(C[i][j])} (${how})`,
      vis: el => card(el, `A = ${mat(A)}${lv === 5 ? '' : `&nbsp;&nbsp; B = ${mat(B)}`}`, `(${i + 1}, ${j + 1}) 성분 = ${i + 1}행 ${j + 1}열`) };
  }, '덧셈·실수배·곱셈의 성분 구하기');

  /* ───── 도형의 방정식 ───── */
  const TRP = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];
  add('dist', '두 점 사이의 거리', '도형', '🛰️', G, lv => {
    if (lv === 1 || lv === 5) {
      let dx, dy, d; if (lv === 1) { [dx, dy, d] = pick1(TRP.slice(0, 4)); } else { dx = ri(1, 6); dy = ri(1, 6); }
      const sx = pick1([1, -1]), sy = pick1([1, -1]), x1 = ri(-3, 3) - (sx > 0 ? Math.min(dx, 3) : 0), y1 = ri(-3, 2);
      const x2 = x1 + sx * dx, y2 = y1 + sy * dy, A = V(x1, y1), B = V(x2, y2);
      if (lv === 1) return { q: `두 점 A${A}, B${B} 사이의 거리는?`, ans: d, mode: 'pad', show: `${d} (√(${dx}² + ${dy}²))` };
      const ans = rtS(dx * dx + dy * dy);
      return { q: `두 점 A${A}, B${B} 사이의 거리는?`, ans, mode: 'pick', opts: mc(ans, [rtS(dx * dx + dy * dy + 1), rtS((dx + dy) ** 2), String(dx + dy), rtS(Math.abs(dx * dx - dy * dy) || 2)].filter(o => o !== ans)), show: `${ans} (√(${dx}² + ${dy}²) = √${dx * dx + dy * dy})` };
    }
    if (lv === 4) {
      const gx = ri(-3, 3), gy = ri(-3, 3), ax = ri(-5, 5), ay = ri(-5, 5), bx = ri(-5, 5), by = ri(-5, 5), cx = 3 * gx - ax - bx, cy = 3 * gy - ay - by, ans = V(gx, gy);
      return { q: `세 점 ${V(ax, ay)}, ${V(bx, by)}, ${V(cx, cy)} 을 꼭짓점으로 하는 삼각형의 무게중심은?`, ans, mode: 'pick', opts: mc(ans, shuf([V(gy, gx), V(3 * gx, 3 * gy), V(gx + 1, gy), V(gx, gy - 1)]).filter(o => o !== ans)), show: `${ans} (세 좌표의 합 ÷ 3)` };
    }
    const k1 = lv === 2 ? 1 : ri(1, 3); let k2 = 1; if (lv === 3) do k2 = ri(1, 3); while (k2 === k1); let tx, ty; do { tx = ri(-2, 3); ty = ri(-2, 3); } while (!tx || !ty); const s = k1 + k2, ax = ri(-5, 3), ay = ri(-5, 3);
    const bx = ax + s * tx, by = ay + s * ty, mx = ax + k1 * tx, my = ay + k1 * ty, ans = V(mx, my);
    const q = lv === 2 ? `두 점 A${V(ax, ay)}, B${V(bx, by)} 의 중점은?` : `두 점 A${V(ax, ay)}, B${V(bx, by)} 를 잇는 선분 AB를 ${k1} : ${k2} 로 내분하는 점은?`;
    return { q, ans, mode: 'pick', opts: mc(ans, shuf([V(ax + k2 * tx, ay + k2 * ty), V(my, mx), V(mx + 1, my), V(bx - ax, by - ay), V(mx, my + 1)]).filter(o => o !== ans)), show: `${ans}${lv === 2 ? ' (두 좌표의 평균)' : ` ((${k1}·B + ${k2}·A) ÷ ${s})`}`,
      vis: el => { const R = Math.max(6, ...[ax, ay, bx, by].map(Math.abs)) + 1; const pl = plane(el, R, 280); S('line', { x1: pl.X(ax), y1: pl.Y(ay), x2: pl.X(bx), y2: pl.Y(by), stroke: '#2F5D9E', 'stroke-width': 3 }, pl.s); pl.dot(ax, ay, '#2F5D9E', 'A'); pl.dot(bx, by, '#2F5D9E', 'B'); } };
  }, '거리·중점·내분점·무게중심');

  add('lineq', '직선의 방정식', '도형', '🧭', G, lv => {
    if (lv === 1) { const a = nz(-3, 3), x0 = nz(-4, 4), y0 = ri(-5, 5), b = y0 - a * x0; return { q: `기울기가 ${m(a)}이고 점 ${V(x0, y0)} 을 지나는 직선의 y절편은?`, ans: b, neg: true, mode: 'pad', show: `${m(b)} (y − ${p(y0)} = ${m(a)}(x − ${p(x0)}))` }; }
    if (lv <= 3) {
      const a = nz(-3, 3), b = ri(-4, 4), x1 = ri(-4, 2), x2 = x1 + ri(1, 3), y1 = a * x1 + b, y2 = a * x2 + b;
      if (lv === 2) return { q: `두 점 ${V(x1, y1)}, ${V(x2, y2)} 를 지나는 직선의 기울기는?`, ans: a, neg: true, mode: 'pad', show: `${m(a)} ((${m(y2)} − ${p(y1)}) ÷ (${m(x2)} − ${p(x1)}))` };
      const L = (A, B) => `y = ${lin([A, 'x'], [B, ''])}`, ans = L(a, b);
      return { q: `두 점 ${V(x1, y1)}, ${V(x2, y2)} 를 지나는 직선의 방정식은?`, ans, mode: 'pick', opts: mc(ans, shuf([L(-a, b), L(a, -b || 3), L(a + 1, b), L(-a, -b || -3)]).filter(o => o !== ans)) };
    }
    if (lv === 4) {
      const a = pick1([-3, -2, 2, 3]), perp = Math.random() < .5, ans = perp ? fracS(-1, a) : m(a);
      return { q: `직선 y = ${lin([a, 'x'], [ri(1, 5), ''])} 에 ${perp ? '수직' : '평행'}인 직선의 기울기는?`, ans, mode: 'pick', opts: mc(ans, [fracS(-1, a), m(a), m(-a), fracS(1, a)].filter(o => o !== ans)), fmt: fmtF, show: `${ans} (${perp ? '수직: 기울기의 곱 = −1' : '평행: 기울기가 같아요'})` };
    }
    const [A, B, H] = pick1([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [3, -4, 5]]), x0 = ri(-3, 3), y0 = ri(-3, 3), d = ri(1, 4), C = d * H * pick1([1, -1]) - A * x0 - B * y0;
    return { q: `점 ${V(x0, y0)} 과 직선 ${lin([A, 'x'], [B, 'y'], [C, ''])} = 0 사이의 거리는?`, ans: d, mode: 'pad', show: `${d} (|${A}·${p(x0)} + ${B}·${p(y0)} + ${p(C)}| ÷ √(${A}² + ${B}²))` };
  }, '기울기, 두 점, 수직·평행, 점과 직선 사이 거리');

  add('circleq', '원의 방정식', '도형', '🔵', G, lv => {
    const a = ri(-3, 3), b = ri(-3, 3), r = ri(1, 4), C = V(a, b);
    const std = `(x ${a > 0 ? '−' : '+'} ${Math.abs(a)})² + (y ${b > 0 ? '−' : '+'} ${Math.abs(b)})² = ${r * r}`.replace(/\(x [+−] 0\)/, 'x').replace(/\(y [+−] 0\)/, 'y');
    const gen = `x² + y²${lin([1, ''], [-2 * a, 'x'], [-2 * b, 'y'], [a * a + b * b - r * r, '']).replace(/^1/, '')} = 0`.replace('x² + y² = 0', 'x² + y² = 0');
    const vis = el => { const pl = plane(el, 7, 280); S('circle', { cx: pl.X(a), cy: pl.Y(b), r: r * pl.u, fill: 'rgba(76,125,255,.12)', stroke: '#4C7DFF', 'stroke-width': 4 }, pl.s); pl.dot(a, b); };
    const cOpts = ans => mc(ans, shuf([V(-a, -b), V(b, a), V(-a, b), V(a, -b), V(a + 1, b), V(a, b + 1), V(a - 1, b - 1)]).filter(o => o !== ans));
    if (lv === 1) return { q: `원 ${std} 의 중심의 좌표는?`, ans: C, mode: 'pick', opts: cOpts(C), show: `${C} (부호에 주의!)`, vis };
    if (lv === 2) return { q: `원 ${std} 의 반지름의 길이는?`, ans: r, mode: 'pad', show: `${r} (√${r * r})`, vis };
    if (lv === 3) return { q: `원 ${gen} 의 중심의 좌표는?`, ans: C, mode: 'pick', opts: cOpts(C), show: `${C} (완전제곱식으로 바꿔요: ${std})` };
    if (lv === 4) return { q: `원 ${gen} 의 반지름의 길이는?`, ans: r, mode: 'pad', show: `${r} (${std})` };
    const k = b + pick1([0, 1, -1, r, -r, r + 1, -r - 1].map(v => (Math.abs(v) <= r + 1 ? v : 0))), dd = Math.abs(k - b), ans = dd < r ? '2개' : dd === r ? '1개 (접한다)' : '0개';
    return { q: `원 ${std} 와 직선 y = ${m(k)} 의 교점의 개수는?`, ans, mode: 'pick', opts: ['2개', '1개 (접한다)', '0개'], show: `${ans} (중심과 직선 사이 거리 ${dd}, 반지름 ${r})`, vis };
  }, '중심과 반지름, 원과 직선의 위치 관계');

  /* ───── 집합과 명제 ───── */
  const DIVS = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
  add('sets', '집합', '집합과 명제', '🧺', G, lv => {
    if (lv === 1) { const n = pick1([12, 18, 20, 24, 28, 30, 36]); return { q: `A = {x | x는 ${n}의 약수} 일 때, n(A) 는?`, ans: DIVS(n).length, mode: 'pad', show: `${DIVS(n).length} (${DIVS(n).join(', ')})` }; }
    if (lv === 2) { const n = ri(2, 6), el = Array.from({ length: n }, (_, i) => 'abcdef'[i]); return { q: `집합 {${el.join(', ')}} 의 부분집합의 개수는?`, ans: 2 ** n, unit: '개', mode: 'pad', show: `${2 ** n}개 (2^${n})` }; }
    if (lv === 3) {
      const nA = ri(8, 20), nB = ri(6, 18), nI = ri(2, Math.min(nA, nB) - 1), U = nA + nB - nI;
      return { q: `n(A) = ${nA}, n(B) = ${nB}, n(A ∩ B) = ${nI} 일 때, n(A ∪ B) 는?`, ans: U, mode: 'pad', show: `${U} (${nA} + ${nB} − ${nI})`,
        vis(el) { const s = PG.util.box(el, 300, 150, 340); S('circle', { cx: 115, cy: 75, r: 62, fill: 'rgba(76,125,255,.18)', stroke: '#4C7DFF', 'stroke-width': 3 }, s); S('circle', { cx: 185, cy: 75, r: 62, fill: 'rgba(229,103,90,.18)', stroke: '#E5675A', 'stroke-width': 3 }, s); PG.util.T(s, 80, 80, String(nA - nI), { size: 18, bold: true }); PG.util.T(s, 150, 80, String(nI), { size: 18, bold: true }); PG.util.T(s, 220, 80, String(nB - nI), { size: 18, bold: true }); PG.util.T(s, 70, 22, 'A', { size: 16, bold: true, fill: '#4C7DFF' }); PG.util.T(s, 230, 22, 'B', { size: 16, bold: true, fill: '#E5675A' }); } };
    }
    if (lv === 4) {
      const A = shuf([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 5).sort((x, y) => x - y); let B; do B = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5).sort((x, y) => x - y); while (B.filter(x => A.includes(x)).length !== 2 && B.filter(x => A.includes(x)).length !== 3); const op = pick1(['∩', '−']);
      const R = op === '∩' ? A.filter(x => B.includes(x)) : A.filter(x => !B.includes(x)), f = a => `{${a.join(', ') || ' '}}`.replace('{ }', '∅'), ans = f(R);
      const wr = [f(A.filter(x => B.includes(x))), f(A.filter(x => !B.includes(x))), f(B.filter(x => !A.includes(x))), f([...new Set([...A, ...B])].sort((x, y) => x - y)), f(A), f(B)].filter(o => o !== ans);
      return { q: `A = {${A.join(', ')}}, B = {${B.join(', ')}} 일 때, A ${op} B 는?`, ans, mode: 'pick', opts: mc(ans, [...new Set(wr)]) };
    }
    const bank = [['x = 2', 'x² = 4', '충분조건'], ['x² = 4', 'x = 2', '필요조건'], ['x > 3', 'x > 1', '충분조건'], ['x > 1', 'x > 3', '필요조건'], ['x는 4의 배수', 'x는 2의 배수', '충분조건'], ['x는 2의 배수', 'x는 4의 배수', '필요조건'], ['x + 1 = 3', 'x = 2', '필요충분조건'], ['|x| = 0', 'x = 0', '필요충분조건'], ['xy = 0', 'x = 0', '필요조건'], ['x = 0', 'xy = 0', '충분조건'], ['x와 y가 모두 짝수', 'x + y는 짝수', '충분조건'], ['정사각형', '직사각형', '충분조건']];
    const [pp, qq, ans] = pick1(bank);
    return { q: `p: ${pp},  q: ${qq} 일 때, p는 q이기 위한 무슨 조건일까요?`, ans, mode: 'pick', opts: ['충분조건', '필요조건', '필요충분조건'], show: `${ans} (${ans === '충분조건' ? 'p → q 만 참' : ans === '필요조건' ? 'q → p 만 참' : '양쪽 모두 참'})` };
  }, '원소의 개수, 부분집합, 필요·충분조건');

  /* ───── 함수 ───── */
  add('funcs', '합성함수·역함수', '함수', '⚙️', G, lv => {
    const a = nz(-3, 3), b = ri(-5, 5), c = nz(-3, 3), d = ri(-5, 5), f = x => a * x + b, g = x => c * x + d, k = ri(-3, 3);
    const F = `f(x) = ${lin([a, 'x'], [b, ''])}`, Gs = `g(x) = ${lin([c, 'x'], [d, ''])}`, vis = el => card(el, `${F}<br>${Gs}`);
    if (lv === 1) return { q: `(f ∘ g)(${m(k)}) 의 값은?`, ans: f(g(k)), neg: true, mode: 'pad', show: `${m(f(g(k)))} (g 먼저: g(${m(k)}) = ${m(g(k))}, 그다음 f)`, vis };
    if (lv === 2) return { q: `(g ∘ f)(${m(k)}) 의 값은?`, ans: g(f(k)), neg: true, mode: 'pad', show: `${m(g(f(k)))} (f 먼저: f(${m(k)}) = ${m(f(k))}, 그다음 g)`, vis };
    if (lv === 3) return { q: `(f ∘ f)(${m(k)}) 의 값은?`, ans: f(f(k)), neg: true, mode: 'pad', show: `${m(f(f(k)))}`, vis };
    const t = ri(-4, 4);
    if (lv === 4) return { q: `f⁻¹(${m(f(t))}) 의 값은?`, ans: t, neg: true, mode: 'pad', show: `${m(t)} (f(x) = ${m(f(t))} 이 되는 x)`, vis };
    const c5 = nz(-2, 2), d5 = a * t + b - c5 * k;
    return { q: `(f⁻¹ ∘ g)(${m(k)}) 의 값은?`, ans: t, neg: true, mode: 'pad', show: `${m(t)} (g(${m(k)}) = ${m(a * t + b)} → f(x) = ${m(a * t + b)} 인 x)`, vis: el => card(el, `${F}<br>g(x) = ${lin([c5, 'x'], [d5, ''])}`) };
  }, '안쪽부터 계산, f(x) = k 인 x 찾기');

})();
