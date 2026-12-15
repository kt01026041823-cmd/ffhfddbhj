/* 수학 놀이터 — 중학교 미니게임 (중1=7, 중2=8, 중3=9) */
(function () {
  const { div, btn, S, box, T, ri, pick1, shuf, mc, red, gcd } = PG.util;
  const add = (id, t, topic, icon, g, make, d) => PG.games.push({ id, t, topic, icon, g, make, d });
  PG.topics.push(['문자와 식', '#0F9D8A'], ['함수', '#2F5D9E'], ['확률과 통계', '#C2185B']);

  /* 표기 도우미 */
  const m = n => (n < 0 ? '−' + (-n) : String(n));              // −3
  const p = n => (n < 0 ? `(${m(n)})` : String(n));             // (−3)
  const SUP = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || (c === '-' ? '⁻' : c)).join('');
  const nz = (a, b) => { let v; do v = ri(a, b); while (!v); return v; };
  const term = (c, v, first) => {                              // 계수 c, 문자 v → "+ 3x", "− x", "2x"
    if (!c) return '';
    const a = Math.abs(c), body = (a === 1 && v ? '' : a) + v;
    return first ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body;
  };
  const lin = (...pairs) => { let s = '', f = true; pairs.forEach(([c, v]) => { if (c) { s += term(c, v, f); f = false; } }); return s || '0'; };
  const card = (el, html, sub) => div(el, 'eqcard', html + (sub ? `<small>${sub}</small>` : ''));
  const fracS = (n, d) => { if (!n) return '0'; const [a, b] = red(Math.abs(n), Math.abs(d)), s = n * d < 0 ? '−' : ''; return b === 1 ? s + a : `${s}${a}/${b}`; };
  const fmtF = s => String(s).replace(/(√?\d+)\/(√?\d+)/g, '<span class="fr"><b>$1</b><i>$2</i></span>');

  /* 좌표평면 */
  function plane(el, R, mw) {
    const W = 340, u = (W - 40) / (2 * R), s = box(el, W, W, mw || 360), X = x => 20 + (x + R) * u, Y = y => 20 + (R - y) * u;
    for (let i = -R; i <= R; i++) {
      S('line', { x1: X(i), y1: Y(-R), x2: X(i), y2: Y(R), stroke: i ? '#E4E7F2' : '#2B2F45', 'stroke-width': i ? 1 : 2 }, s);
      S('line', { x1: X(-R), y1: Y(i), x2: X(R), y2: Y(i), stroke: i ? '#E4E7F2' : '#2B2F45', 'stroke-width': i ? 1 : 2 }, s);
      if (i && (R <= 6 || i % 2 === 0)) { T(s, X(i), Y(0) + 15, m(i), { size: 11, fill: '#777' }); T(s, X(0) - 5, Y(i) + 4, m(i), { size: 11, fill: '#777', a: 'end' }); }
    }
    T(s, X(0) - 6, Y(0) + 15, 'O', { size: 11, fill: '#777', a: 'end' }); T(s, X(R) - 2, Y(0) - 6, 'x', { size: 13, a: 'end' }); T(s, X(0) + 8, Y(R) + 10, 'y', { size: 13, a: 'start' });
    const cid = 'c' + Math.random().toString(36).slice(2);
    const cp = S('clipPath', { id: cid }, s); S('rect', { x: X(-R), y: Y(R), width: 2 * R * u, height: 2 * R * u }, cp);
    const curve = (f, col) => { let d = ''; for (let x = -R; x <= R + 1e-9; x += R / 60) d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Math.max(-3 * R, Math.min(3 * R, f(x)))).toFixed(1); S('path', { d, fill: 'none', stroke: col || '#4C7DFF', 'stroke-width': 4, 'clip-path': `url(#${cid})`, 'stroke-linecap': 'round' }, s); };
    const dot = (x, y, col, lab) => { S('circle', { cx: X(x), cy: Y(y), r: 7, fill: col || '#E5484D' }, s); if (lab) T(s, X(x) + 10, Y(y) - 10, lab, { size: 15, bold: true, a: 'start', fill: col || '#E5484D' }); };
    return { s, X, Y, u, curve, dot };
  }
  /* 각 호 그리기 (화면 위쪽이 +) */
  const P = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy - r * Math.sin(deg * Math.PI / 180)];
  function arc(s, cx, cy, r, a1, a2, col, lab) {
    const [x1, y1] = P(cx, cy, r, a1), [x2, y2] = P(cx, cy, r, a2);
    S('path', { d: `M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2} ${y2}Z`, fill: col, opacity: .28 }, s);
    S('path', { d: `M${x1} ${y1}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2} ${y2}`, fill: 'none', stroke: col, 'stroke-width': 3 }, s);
    if (lab) { const [lx, ly] = P(cx, cy, r + 20, (a1 + a2) / 2); T(s, lx, ly + 6, lab, { size: 16, bold: true, fill: col }); }
  }

  PG.mid = { m, p, SUP, nz, lin, card, fracS, fmtF, plane, P, arc };

  /* ═════════ 중1 ═════════ */
  add('integer', '정수 수직선', '수와 연산', '➖', [7, 7], lv => {
    if (lv === 1) {
      const v = nz(-8, 8);
      return { q: '점 A가 나타내는 수는 무엇일까요? (− 버튼으로 음수)', ans: v, neg: true, mode: 'pad', show: m(v), vis: el => nline(el, [[v, 'A', '#E5484D']]) };
    }
    if (lv === 2) {
      const a = ri(-7, 7); let b; do b = nz(-7, 7); while (Math.abs(a + b) > 10);
      return { q: `${m(a)} + ${p(b)} = ?`, ans: a + b, neg: true, mode: 'pad', show: m(a + b), vis: el => nline(el, [[a, '', '#4C7DFF'], [a + b, '?', '#E5484D']], [a, a + b]) };
    }
    if (lv === 3) {
      const a = ri(-9, 9), b = nz(-9, 9);
      return { q: `${m(a)} − ${p(b)} = ?`, ans: a - b, neg: true, mode: 'pad', show: `${m(a - b)}  (빼기는 부호를 바꿔 더하기: ${m(a)} + ${p(-b)})` };
    }
    if (lv === 4) {
      const a = nz(-9, 9), b = nz(-9, 9);
      return { q: `${p(a)} × ${p(b)} = ?`, ans: a * b, neg: true, mode: 'pad', show: `${m(a * b)}  (부호가 ${a * b > 0 ? '같으면 +' : '다르면 −'})` };
    }
    const b = nz(-6, 6), q = nz(-8, 8), a = b * q, c = nz(-5, 5);
    return { q: `${p(a)} ÷ ${p(b)} + ${p(c)} = ?`, ans: q + c, neg: true, mode: 'pad', show: `${m(q + c)}  (${m(q)} + ${p(c)})` };
  }, '음수가 있는 덧셈·뺄셈·곱셈·나눗셈');
  function nline(el, pts, jump) {
    const s = box(el, 460, 110, 520), X = v => 30 + (v + 10) * 20;
    S('line', { x1: 15, y1: 60, x2: 445, y2: 60, stroke: '#2B2F45', 'stroke-width': 3 }, s);
    for (let v = -10; v <= 10; v++) { S('line', { x1: X(v), y1: 52, x2: X(v), y2: 68, stroke: '#2B2F45', 'stroke-width': v ? 2 : 3 }, s); if (v % 2 === 0 || !v) T(s, X(v), 88, m(v), { size: 12, fill: v ? '#777' : '#2B2F45', bold: !v }); }
    if (jump) { const [a, b] = jump; S('path', { d: `M${X(a)} 52Q${(X(a) + X(b)) / 2} ${12} ${X(b)} 52`, fill: 'none', stroke: '#FF9F43', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, s); }
    pts.forEach(([v, lab, col]) => { S('circle', { cx: X(v), cy: 60, r: 8, fill: col }, s); if (lab) T(s, X(v), 40, lab, { size: 18, bold: true, fill: col }); });
  }

  const fmtFac = f => Object.keys(f).filter(k => f[k]).map(k => k + (f[k] > 1 ? SUP(f[k]) : '')).join(' × ');
  add('prime', '소인수분해', '수와 연산', '🧩', [7, 7], lv => {
    if (lv <= 2) {
      let f, n;
      do { f = { 2: ri(0, 3), 3: ri(0, 2), 5: ri(0, lv), 7: lv === 2 ? ri(0, 1) : 0 }; n = Object.keys(f).reduce((a, k) => a * Math.pow(+k, f[k]), 1); } while (n < 12 || n > (lv === 1 ? 120 : 400) || Object.values(f).filter(Boolean).length < 2);
      const ans = fmtFac(f), wr = [];
      Object.keys(f).forEach(k => { if (f[k]) { wr.push(fmtFac({ ...f, [k]: f[k] + 1 })); if (f[k] > 1) wr.push(fmtFac({ ...f, [k]: f[k] - 1 })); } });
      if (f[2] >= 2) wr.push(fmtFac({ ...f, 2: f[2] - 2 }).replace(/^/, '4 × ').replace(/ × $/, ''));
      return { q: `${n}을(를) 소인수분해 하면?`, ans, mode: 'pick', opts: mc(ans, shuf(wr)), vis: el => card(el, `<b>${n}</b>`, '소수들의 곱으로 나타내요') };
    }
    if (lv <= 4) {
      const g = pick1([2, 3, 4, 5, 6, 8, 9, 12]); let a, b;
      do { a = ri(2, 9); b = ri(2, 9); } while (a === b || gcd(a, b) !== 1);
      const A = g * a, B = g * b, ans = lv === 3 ? g : g * a * b;
      return { q: `${A}와(과) ${B}의 ${lv === 3 ? '최대공약수' : '최소공배수'}는?`, ans, mode: 'pad', show: `${ans}` };
    }
    let f, n; do { f = { 2: ri(0, 4), 3: ri(0, 2), 5: ri(0, 2) }; n = 2 ** f[2] * 3 ** f[3] * 5 ** f[5]; } while (n < 12 || n > 400);
    const cnt = (f[2] + 1) * (f[3] + 1) * (f[5] + 1);
    return { q: `${n} = ${fmtFac(f)} 의 약수는 모두 몇 개일까요?`, ans: cnt, unit: '개', mode: 'pad', show: `${cnt}개 (지수+1 끼리 곱하기)` };
  }, '소수의 곱, 최대공약수·최소공배수');

  add('linear1', '일차방정식 저울', '문자와 식', '⚖️', [7, 7], lv => {
    const x = lv <= 2 ? ri(1, 12) : nz(-9, 9); let eq, show;
    if (lv === 1) { const b = ri(1, 15); eq = `x + ${b} = ${x + b}`; show = `양변에서 ${b} 빼기`; }
    else if (lv === 2) { const a = ri(2, 9); eq = `${a}x = ${a * x}`; show = `양변을 ${a}로 나누기`; }
    else if (lv === 3) { const a = nz(-6, 6), b = nz(-9, 9); eq = `${lin([a, 'x'], [b, ''])} = ${m(a * x + b)}`; show = '이항 → 나누기'; }
    else if (lv === 4) { let a, c; do { a = nz(-6, 6); c = nz(-6, 6); } while (a === c); const b = nz(-9, 9), d = (a - c) * x + b; eq = `${lin([a, 'x'], [b, ''])} = ${lin([c, 'x'], [d, ''])}`; show = 'x는 왼쪽, 수는 오른쪽으로'; }
    else { const a = nz(-4, 4), b = nz(-6, 6), c = nz(-3, 3); eq = `${a === 1 ? '' : a === -1 ? '−' : a}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) = ${lin([c, 'x'], [a * (x + b) - c * x, ''])}`; show = '괄호 풀기 → 이항'; }
    return {
      q: '방정식의 해 x는?', ans: x, neg: true, mode: 'pad', show: `x = ${m(x)}  (${show})`,
      vis(el) {
        const s = box(el, 360, 120, 420);
        S('path', { d: 'M180 112L160 112L180 40L200 112Z', fill: '#C9CFE3' }, s);
        S('rect', { x: 20, y: 34, width: 320, height: 8, rx: 4, fill: '#8A93B0' }, s);
        const [L, R] = eq.split(' = ');
        [[L, 92], [R, 268]].forEach(([t, cx]) => { S('rect', { x: cx - 72, y: 2, width: 144, height: 32, rx: 10, fill: '#E6F6F3', stroke: '#0F9D8A', 'stroke-width': 2 }, s); T(s, cx, 25, t, { size: 18, bold: true }); });
        T(s, 180, 26, '=', { size: 26, bold: true, fill: '#0F9D8A' });
      }
    };
  }, '저울처럼 양변에 똑같이 해서 x 구하기');

  const QUAD = (x, y) => (x > 0 ? (y > 0 ? '제1사분면' : '제4사분면') : y > 0 ? '제2사분면' : '제3사분면');
  add('coord', '좌표 찾기', '함수', '📍', [7, 7], lv => {
    const x = nz(-5, 5), y = nz(-5, 5);
    if (lv <= 2) {
      return {
        q: `점 (${m(x)}, ${m(y)})을 좌표평면에 콕 찍어요`, show: `(${m(x)}, ${m(y)})`,
        ui(el, done, kit) {
          const pl = plane(el, 6, 380);
          for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) {
            const c = S('circle', { cx: pl.X(i), cy: pl.Y(j), r: pl.u / 2, fill: 'transparent', style: 'cursor:pointer', 'data-x': i, 'data-y': j }, pl.s);
            c.addEventListener('click', () => { kit.sfx('tap'); const ok = i === x && j === y; pl.dot(i, j, ok ? '#22A06B' : '#E5484D', `(${m(i)}, ${m(j)})`); done(ok); });
          }
        }
      };
    }
    if (lv === 3) return { q: '점 A는 어느 사분면 위에 있을까요?', ans: QUAD(x, y), mode: 'pick', opts: ['제1사분면', '제2사분면', '제3사분면', '제4사분면'], vis: el => { plane(el, 6, 300).dot(x, y, '#E5484D', 'A'); } };
    if (lv === 4) {
      const ax = pick1(['x축', 'y축', '원점']), [sx, sy] = ax === 'x축' ? [x, -y] : ax === 'y축' ? [-x, y] : [-x, -y], f = (a, b) => `(${m(a)}, ${m(b)})`;
      return { q: `점 ${f(x, y)}과 ${ax}에 대하여 대칭인 점은?`, ans: f(sx, sy), mode: 'pick', opts: mc(f(sx, sy), [f(x, -y), f(-x, y), f(-x, -y), f(y, x)]) };
    }
    const a = pick1([-3, -2, -1, 1, 2, 3, 0.5, -0.5]), t = a === 0.5 || a === -0.5 ? pick1([2, 4]) : 1;
    const nm = v => (Math.abs(v) === 0.5 ? (v < 0 ? '−' : '') + '1/2' : m(v));
    return { q: '그래프가 나타내는 식은 y = ax 일 때, a는?', qh: false, ans: nm(a), mode: 'pick', opts: mc(nm(a), [-a, 2 * a, a / 2, a === 1 ? 2 : 1].filter(v => v !== a && [-3, -2, -1, 1, 2, 3, 0.5, -0.5].includes(v)).map(nm)), fmt: fmtF, vis: el => { const pl = plane(el, 6, 300); pl.curve(x => a * x); pl.dot(t, a * t, '#E5484D', `(${t}, ${m(a * t)})`); } };
  }, '순서쌍과 사분면, 정비례 그래프');

  add('angles7', '맞꼭지각·동위각·엇각', '도형', '✂️', [7, 7], lv => {
    const th = pick1([35, 40, 50, 55, 60, 65, 70, 75, 110, 115, 120, 125, 130, 140]);
    const reg = k => [[0, th], [th, 180], [180, 180 + th], [180 + th, 360]][k], size = k => (k % 2 ? 180 - th : th);
    if (lv === 1) {
      const i = ri(0, 3), j = (i + pick1([1, 2, 3])) % 4;
      return {
        q: '두 직선이 만났어요. ? 의 크기는 몇 도일까요?', ans: size(j), unit: '°', mode: 'pad', show: `${size(j)}° (${(i + j) % 2 ? '이웃한 두 각의 합 180°' : '맞꼭지각은 같아요'})`,
        vis(el) { const s = box(el, 320, 200, 360), cx = 160, cy = 100; [[0, 180], [th, th + 180]].forEach(([a, b]) => { const [x1, y1] = P(cx, cy, 150, a), [x2, y2] = P(cx, cy, 150, b); S('line', { x1, y1, x2, y2, stroke: '#2B2F45', 'stroke-width': 4 }, s); }); arc(s, cx, cy, 32, ...reg(i), '#4C7DFF', size(i) + '°'); arc(s, cx, cy, 32, ...reg(j), '#E5484D', '?'); }
      };
    }
    if (lv <= 3) {
      const i = ri(0, 3), j = lv === 2 ? i : pick1([i ^ 2, (i + 1) % 4, (i + 3) % 4]);
      return {
        q: '두 직선 l, m은 평행해요(l ∥ m). ? 의 크기는?', ans: size(j), unit: '°', mode: 'pad', show: `${size(j)}° (${(i + j) % 2 ? '이웃한 각과 합이 180°' : '동위각·엇각은 크기가 같아요'})`,
        vis(el) {
          const s = box(el, 360, 220, 380), y1 = 60, y2 = 160, dx = 100 / Math.tan(th * Math.PI / 180), c1 = [180 + dx / 2, y1], c2 = [180 - dx / 2, y2];
          [y1, y2].forEach((y, k) => { S('line', { x1: 10, y1: y, x2: 350, y2: y, stroke: '#2B2F45', 'stroke-width': 4 }, s); T(s, 345, y - 8, k ? 'm' : 'l', { size: 15, bold: true, a: 'end' }); });
          const [ax, ay] = P(c1[0], c1[1], 70, th), [bx, by] = P(c2[0], c2[1], 70, th + 180);
          S('line', { x1: ax, y1: ay, x2: bx, y2: by, stroke: '#2B2F45', 'stroke-width': 4 }, s);
          arc(s, c1[0], c1[1], 24, ...reg(i), '#4C7DFF', size(i) + '°'); arc(s, c2[0], c2[1], 24, ...reg(j), '#E5484D', '?');
        }
      };
    }
    let A, B; do { A = ri(5, 16) * 5; B = ri(5, 16) * 5; } while (A + B >= 160);
    const ext = lv === 5, Cv = 180 - A - B, ans = ext ? 180 - B : Cv;
    return {
      q: ext ? '삼각형의 외각 ? 는 몇 도일까요?' : '삼각형의 나머지 한 각 ? 는 몇 도일까요?', ans, unit: '°', mode: 'pad', show: ext ? `${ans}° (외각 = 이웃하지 않은 두 내각의 합 ${A}° + ${Cv}°)` : `${ans}° (180° − ${A}° − ${B}°)`,
      vis(el) {
        const s = box(el, 360, 210, 380), tA = Math.tan(A * Math.PI / 180), tB = Math.tan(B * Math.PI / 180);
        let w = 230; const hOf = w => w * tA * tB / (tA + tB); if (hOf(w) > 160) w *= 160 / hOf(w);
        const ax = 40, ay = 190, bx = ax + w, cx = ax + w * tB / (tA + tB), cy = ay - hOf(w);
        S('path', { d: `M${ax} ${ay}L${bx} ${ay}L${cx} ${cy}Z`, fill: '#F3F5FF', stroke: '#2B2F45', 'stroke-width': 4, 'stroke-linejoin': 'round' }, s);
        if (ext) S('line', { x1: bx, y1: ay, x2: Math.min(350, bx + 90), y2: ay, stroke: '#2B2F45', 'stroke-width': 4 }, s);
        arc(s, ax, ay, 28, 0, A, '#4C7DFF', A + '°');
        if (ext) { arc(s, cx, cy, 22, 180 + A, 360 - B, '#4C7DFF', Cv + '°'); arc(s, bx, ay, 26, 0, 180 - B, '#E5484D', '?'); }
        else { arc(s, bx, ay, 28, 180 - B, 180, '#4C7DFF', B + '°'); arc(s, cx, cy, 22, 180 + A, 360 - B, '#E5484D', '?'); }
      }
    };
  }, '평행선의 각, 삼각형의 내각과 외각');

  add('polygon', '다각형의 각', '도형', '⬟', [7, 7], lv => {
    let n, q, ans, show, unit = '°';
    if (lv === 1) { n = ri(3, 10); ans = 180 * (n - 2); q = `${n}각형의 내각의 크기의 합은?`; show = `${ans}° = 180° × (${n} − 2)`; }
    else if (lv === 2) { n = pick1([3, 4, 5, 6, 8, 9, 10, 12]); ans = 180 * (n - 2) / n; q = `정${n}각형의 한 내각의 크기는?`; show = `${ans}° = 180° × ${n - 2} ÷ ${n}`; }
    else if (lv === 3) { n = pick1([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]); ans = 360 / n; q = `정${n}각형의 한 외각의 크기는?`; show = `${ans}° = 360° ÷ ${n} (외각의 합은 항상 360°)`; }
    else if (lv === 4) { n = ri(4, 12); ans = n * (n - 3) / 2; q = `${n}각형의 대각선은 모두 몇 개일까요?`; unit = '개'; show = `${ans}개 = ${n} × ${n - 3} ÷ 2`; }
    else { n = pick1([5, 6, 8, 9, 10, 12, 15, 18, 20]); const ia = 180 * (n - 2) / n; ans = n; q = `한 내각의 크기가 ${ia}°인 정다각형은 정몇각형일까요?`; unit = '각형'; show = `정${n}각형 (외각 ${180 - ia}° → 360 ÷ ${180 - ia})`; }
    return {
      q, ans, unit, mode: 'pad', show,
      vis: lv === 5 ? null : el => {
        const s = box(el, 220, 200, 240), pts = Array.from({ length: n }, (_, i) => P(110, 102, 88, 90 + i * 360 / n));
        if (lv === 4) for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) S('line', { x1: pts[i][0], y1: pts[i][1], x2: pts[j][0], y2: pts[j][1], stroke: '#9B6BFF', 'stroke-width': 1.5, opacity: .7 }, s);
        S('polygon', { points: pts.map(q => q.join(',')).join(' '), fill: lv === 4 ? 'none' : '#E7F6EE', stroke: '#22A06B', 'stroke-width': 4, 'stroke-linejoin': 'round' }, s);
        if (lv === 1) for (let i = 1; i < n - 1; i++) S('line', { x1: pts[0][0], y1: pts[0][1], x2: pts[i][0], y2: pts[i][1], stroke: '#22A06B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, s);
      }
    };
  }, '내각의 합, 한 내각·외각, 대각선');

  /* ═════════ 중2 ═════════ */
  add('expo', '지수법칙', '문자와 식', '🔋', [8, 8], lv => {
    const v = pick1(['a', 'x', 'y']), a = ri(2, 7), b = ri(2, 6);
    if (lv === 1) return { q: `${v}${SUP(a)} × ${v}${SUP(b)} = ${v}ⁿ 일 때, n의 값은?`, ans: a + b, mode: 'pad', show: `${a + b} (곱하면 지수끼리 더해요)` };
    if (lv === 2) return { q: `(${v}${SUP(a)})${SUP(b)} = ${v}ⁿ 일 때, n의 값은?`, ans: a * b, mode: 'pad', show: `${a * b} (거듭제곱의 거듭제곱은 지수끼리 곱해요)` };
    if (lv === 3) { const c = a + b; return { q: `${v}${SUP(c)} ÷ ${v}${SUP(b)} = ${v}ⁿ 일 때, n의 값은?`, ans: a, mode: 'pad', show: `${a} (나누면 지수끼리 빼요)` }; }
    if (lv === 4) { const x = ri(1, 4), y = ri(1, 3), base = pick1([2, 3]); const val = base ** (x + y); if (val > 1000) return { q: `2${SUP(2)} × 2${SUP(3)} = ?`, ans: 32, mode: 'pad', show: '32 (= 2⁵)' }; return { q: `${base}${SUP(x)} × ${base}${SUP(y)} = ?`, ans: val, mode: 'pad', show: `${val} (= ${base}${SUP(x + y)})` }; }
    const k = ri(2, 4), e = ri(2, 4), c = ri(1, 3);
    return { q: `(${v}${SUP(k)}y${c > 1 ? SUP(c) : ''})${SUP(e)} = ${v}ⁿy${SUP(c * e)} 일 때, n의 값은?`, ans: k * e, mode: 'pad', show: `${k * e} (괄호 안 각각에 지수를 곱해요)` };
  }, '지수끼리 더하고, 곱하고, 빼기');

  add('system', '연립방정식', '문자와 식', '🔗', [8, 8], lv => {
    const x = lv <= 2 ? ri(1, 8) : nz(-6, 7), y = lv <= 2 ? ri(1, 8) : nz(-6, 7);
    let e1, e2;
    if (lv <= 2) { e1 = [1, 1]; e2 = [1, -1]; }
    else { do { e1 = [nz(lv === 3 ? 1 : -4, 4), nz(lv === 3 ? 1 : -4, 4)]; e2 = [nz(-4, 4), lv === 3 ? pick1([1, -1]) : nz(-4, 4)]; } while (e1[0] * e2[1] - e1[1] * e2[0] === 0); }
    const ask = lv === 1 ? 'x' : lv === 2 ? 'y' : pick1(['x', 'y']), ans = ask === 'x' ? x : y;
    const L = e => `${lin([e[0], 'x'], [e[1], 'y'])} = ${m(e[0] * x + e[1] * y)}`;
    return {
      q: `연립방정식을 풀어 ${ask}의 값을 구해요`, ans, neg: true, mode: 'pad', show: `${ask} = ${m(ans)}  (x = ${m(x)}, y = ${m(y)})`,
      vis: el => card(el, `<span class="brace"><span>${L(e1)}</span><span>${L(e2)}</span></span>`, lv <= 2 ? '두 식을 더하면 y가 사라져요!' : '가감법 또는 대입법')
    };
  }, '두 식을 더하거나 빼서 한 문자 없애기');

  const lineS = (a, b, sl) => `y = ${sl ? (a < 0 ? '−' : '') + sl : a === 1 ? '' : a === -1 ? '−' : m(a)}x${b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : ''}`;
  add('slope', '일차함수 그래프', '함수', '📈', [8, 8], lv => {
    let a = nz(-3, 3), b = ri(-4, 4);
    if (lv === 3) { b = a * nz(-2, 2); }
    if (lv === 5) { const [n, d] = pick1([[1, 2], [1, 3], [2, 3], [3, 2]]); a = (Math.random() < .5 ? -1 : 1) * n / d; b = ri(-3, 3); }
    const vis = el => { const pl = plane(el, 6, 300); pl.curve(x => a * x + b); pl.dot(0, b, '#E5484D'); };
    if (lv === 1) return { q: '그래프의 y절편은?', ans: b, neg: true, mode: 'pad', show: `${m(b)} (y축과 만나는 점의 y좌표)`, vis };
    if (lv === 2) return { q: '그래프의 기울기는?', ans: a, neg: true, mode: 'pad', show: `${m(a)} (x가 1 늘 때 y의 변화량)`, vis };
    if (lv === 3) return { q: '그래프의 x절편은?', ans: -b / a, neg: true, mode: 'pad', show: `${m(-b / a)} (x축과 만나는 점의 x좌표)`, vis };
    const sl = lv === 5 ? fracS(Math.abs(a) * 6, 6).replace('−', '') : null, mk = (A, B) => lineS(A, B, sl && Math.abs(A) === Math.abs(a) ? sl : null);
    const ans = mk(a, b);
    return { q: '그래프가 나타내는 일차함수의 식은?', ans, mode: 'pick', opts: mc(ans, shuf([mk(-a, b), mk(a, -b || 2), mk(-a, -b || -2), lv === 4 ? mk(a + (a > 0 ? 1 : -1), b) : mk(a, b + 1)])), fmt: fmtF, vis };
  }, '기울기와 절편 읽기, 식 찾기');

  add('inequal', '일차부등식', '문자와 식', '🚦', [8, 8], lv => {
    const k = nz(-6, 6), sg = pick1(['<', '>', '≤', '≥']), flip = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, eqT = { '<': '≤', '>': '≥', '≤': '<', '≥': '>' };
    let L, R, ansSg = sg;
    if (lv === 1) { const b = nz(-9, 9); L = lin([1, 'x'], [b, '']); R = m(k + b); }
    else if (lv === 2) { const a = ri(2, 6); L = `${a}x`; R = m(a * k); }
    else if (lv === 3) { const a = -ri(2, 6), b = nz(-8, 8); L = lin([a, 'x'], [b, '']); R = m(a * k + b); ansSg = flip[sg]; }
    else { let a, c; do { a = nz(-5, 5); c = nz(-5, 5); } while (a === c); const b = nz(-8, 8), d = (a - c) * k + b; L = lin([a, 'x'], [b, '']); R = lin([c, 'x'], [d, '']); if (a - c < 0) ansSg = flip[sg]; }
    const ans = `x ${ansSg} ${m(k)}`;
    if (lv === 5 && (ansSg === '<' || ansSg === '≤')) {
      const big = ansSg === '<' ? k - 1 : k;
      return { q: `부등식 ${L} ${sg} ${R} 를 만족하는 가장 큰 정수 x는?`, ans: big, neg: true, mode: 'pad', show: `${m(big)} (해: ${ans})` };
    }
    return { q: `부등식 ${L} ${sg} ${R} 의 해는?`, ans, mode: 'pick', opts: mc(ans, shuf([`x ${flip[ansSg]} ${m(k)}`, `x ${eqT[ansSg]} ${m(k)}`, `x ${ansSg} ${m(-k)}`, `x ${ansSg} ${m(k + 1)}`])), show: ans + (ansSg !== sg ? ' (음수로 나누면 부등호 방향이 바뀌어요!)' : '') };
  }, '부등식 풀기, 음수로 나누면 방향이 반대');

  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  function rightTri(el, a, b, labs, angleAt) {
    const s = box(el, 340, 220, 360), k = Math.min(240 / b, 170 / a), Ax = 50, Ay = 200, Bx = Ax + b * k, Cy = Ay - a * k;
    S('path', { d: `M${Ax} ${Ay}L${Bx} ${Ay}L${Ax} ${Cy}Z`, fill: '#F3F5FF', stroke: '#2B2F45', 'stroke-width': 4, 'stroke-linejoin': 'round' }, s);
    S('path', { d: `M${Ax + 16} ${Ay}V${Ay - 16}H${Ax}`, fill: 'none', stroke: '#2B2F45', 'stroke-width': 2 }, s);
    T(s, Ax - 10, (Ay + Cy) / 2 + 5, labs[0], { size: 17, bold: true, a: 'end', fill: labs[0] === '?' ? '#E5484D' : '#2B2F45' });
    T(s, (Ax + Bx) / 2, Ay + 18, labs[1], { size: 17, bold: true, fill: labs[1] === '?' ? '#E5484D' : '#2B2F45' });
    T(s, (Ax + Bx) / 2 + 14, (Ay + Cy) / 2 - 6, labs[2], { size: 17, bold: true, a: 'start', fill: labs[2] === '?' ? '#E5484D' : '#2B2F45' });
    if (angleAt) { const t = Math.atan2(a, b) * 180 / Math.PI; arc(s, Bx, Ay, 30, 180 - t, 180, '#FF9F43'); T(s, Bx + 8, Ay - 4, angleAt, { size: 16, bold: true, a: 'start', fill: '#FF9F43' }); }
    return s;
  }
  add('pyth', '피타고라스 정리', '도형', '📐', [8, 8], lv => {
    const k = lv <= 2 ? pick1([1, 1, 2, 3]) : pick1([1, 2]), [a, b, c] = pick1(lv === 1 ? TRI.slice(0, 2) : TRI.slice(0, lv <= 3 ? 4 : 6)).map(v => v * k);
    if (lv <= 2) return { q: '빗변의 길이 ? 는?', ans: c, mode: 'pad', show: `${c} (${a}² + ${b}² = ${c}²)`, vis: el => rightTri(el, a, b, [a, b, '?']) };
    if (lv <= 4) { const sw = Math.random() < .5; return { q: '? 의 길이는?', ans: sw ? b : a, mode: 'pad', show: `${sw ? b : a} (${c}² − ${sw ? a : b}² = ${sw ? b * b : a * a})`, vis: el => rightTri(el, a, b, sw ? [a, '?', c] : ['?', b, c]) }; }
    const good = [a, b, c].join(', '), bad = TRI.slice(0, 4).map(([x, y, z]) => [x, y + 1, z].join(', ')).concat(['4, 5, 6', '6, 7, 9', '5, 9, 11']);
    return { q: '세 변의 길이가 다음과 같을 때 직각삼각형인 것은?', ans: good, mode: 'pick', opts: mc(good, shuf(bad)), show: `${good} (${a}² + ${b}² = ${c}²)` };
  }, 'a² + b² = c²로 변의 길이 구하기');

  const DIE = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
  const sumWays = s => 6 - Math.abs(s - 7);
  add('prob', '경우의 수와 확률', '확률과 통계', '🎲', [8, 8], lv => {
    if (lv === 1) {
      const [t, f] = pick1([['짝수', v => v % 2 === 0], ['홀수', v => v % 2], ['3의 배수', v => v % 3 === 0], ['4 이상의 수', v => v >= 4], ['소수', v => [2, 3, 5].includes(v)], ['6의 약수', v => 6 % v === 0]]), n = [1, 2, 3, 4, 5, 6].filter(f).length;
      return { q: `주사위 한 개를 던질 때 ${t}의 눈이 나오는 경우의 수는?`, ans: n, unit: '가지', mode: 'pad', vis: el => card(el, DIE.join(' ')) };
    }
    if (lv === 2) { const s = ri(3, 11); return { q: `주사위 두 개를 던질 때 눈의 합이 ${s}인 경우의 수는?`, ans: sumWays(s), unit: '가지', mode: 'pad', show: `${sumWays(s)}가지`, vis: el => card(el, '⚂ + ⚃ = ?') }; }
    if (lv === 3) {
      const n = ri(3, 6);
      if (Math.random() < .5) { const f = [1, 1, 2, 6, 24, 120, 720][n]; return { q: `${n}명을 한 줄로 세우는 경우의 수는?`, ans: f, unit: '가지', mode: 'pad', show: `${f}가지 (${Array.from({ length: n }, (_, i) => n - i).join(' × ')})` }; }
      return { q: `${n}명 중 대표 2명을 뽑는 경우의 수는?`, ans: n * (n - 1) / 2, unit: '가지', mode: 'pad', show: `${n * (n - 1) / 2}가지 (${n} × ${n - 1} ÷ 2)` };
    }
    let num, den, q;
    if (lv === 4) {
      if (Math.random() < .5) { const r = ri(1, 6), b = ri(1, 6); num = r; den = r + b; q = `빨간 공 ${r}개, 파란 공 ${b}개가 든 주머니에서 공 하나를 꺼낼 때 빨간 공일 확률은?`; }
      else { const n = ri(2, 3), h = ri(0, n); num = [[1, 2, 1], [1, 3, 3, 1]][n - 2][h]; den = 2 ** n; q = `동전 ${n}개를 던질 때 앞면이 ${h}개 나올 확률은?`; }
    } else { const s = ri(2, 12); num = sumWays(s); den = 36; q = `주사위 두 개를 던질 때 눈의 합이 ${s}일 확률은?`; }
    const ans = fracS(num, den), wr = [fracS(num + 1, den), fracS(Math.max(1, num - 1), den), fracS(num, den + 6), fracS(den - num || 1, den), `${num}/${den === 36 ? 6 : den + 1}`].filter(w => w !== ans);
    return { q, ans, mode: 'pick', opts: mc(ans, [...new Set(wr)]), fmt: fmtF, show: `${ans} (${num}/${den})` };
  }, '경우의 수 세기와 확률(분수)');

  /* ═════════ 중3 ═════════ */
  const rt = (c, r) => (r === 1 ? String(c) : (c === 1 ? '' : c === -1 ? '−' : m(c)) + '√' + r);
  add('sqrt', '제곱근 계산', '수와 연산', '√', [9, 9], lv => {
    if (lv === 1) { const k = ri(2, 15); return { q: `√${k * k} = ?`, ans: k, mode: 'pad', show: `${k} (${k}² = ${k * k})` }; }
    if (lv === 2) { const r = pick1([2, 3, 5, 6, 7]), a = ri(1, 4), b = ri(1, 4); return { q: `√${a * a * r} × √${b * b * r} = ?`, ans: a * b * r, mode: 'pad', show: `${a * b * r} (√${a * a * b * b * r * r})` }; }
    const r = pick1([2, 3, 5, 6, 7]);
    if (lv === 3) { const c = ri(2, 6), n = c * c * r, ans = rt(c, r); return { q: `√${n} 를 a√b 꼴로 나타내면?`, ans, mode: 'pick', opts: mc(ans, [rt(c * c, r), rt(c + 1, r), rt(c - 1, r), rt(c, r * 2)]), show: `${ans} (√${n} = √(${c * c}×${r}))` }; }
    if (lv === 4) { const a = ri(1, 7), b = nz(-6, 6), c = a + b; const ans = c ? rt(c, r) : '0'; return { q: `${rt(a, r)} ${b < 0 ? '−' : '+'} ${rt(Math.abs(b), r)} = ?`, ans, mode: 'pick', opts: mc(ans, [rt(a - b || 9, r), rt(c || 1, r * 2), rt(c + 1 || 2, r), String(a + b + r)]), show: `${ans} (√${r} 끼리 계수를 더해요)` }; }
    const k = ri(1, 5), a = k * r, ans = rt(k, r);
    return { q: `${a}/√${r} 의 분모를 유리화하면?`, ans, mode: 'pick', opts: mc(ans, [rt(a, r), String(a), rt(k + 1, r), `√${a}`]), show: `${ans} (분모·분자에 √${r}를 곱해요)` };
  }, '√ 꺼내기, 곱하기, 덧셈, 유리화');

  const poly = (a, b, c) => lin([a, 'x²'], [b, 'x'], [c, '']);
  PG.mid.poly = poly;
  const fac = (a, p) => `(${a === 1 ? '' : a}x ${p < 0 ? '−' : '+'} ${Math.abs(p)})`;
  const facS = (a, p, b, q) => (a === b && p === q ? fac(a, p) + '²' : fac(a, p) + fac(b, q));
  const expand = (a, p, b, q) => [a * b, a * q + b * p, p * q].join();
  add('factor', '인수분해', '문자와 식', '🧱', [9, 9], lv => {
    let a = 1, pp, qq, b = 1;
    if (lv === 1) { pp = ri(1, 6); qq = ri(1, 6); }
    else if (lv === 2) { pp = ri(1, 7); qq = -ri(1, 7); if (Math.random() < .5) [pp, qq] = [-pp, -qq]; }
    else if (lv === 3) { pp = qq = nz(-7, 7); }
    else if (lv === 4) { pp = ri(1, 9); qq = -pp; }
    else { a = pick1([2, 3]); do pp = nz(-5, 5); while (gcd(a, pp) > 1); qq = nz(-5, 5); }
    const key = expand(a, pp, b, qq), [A, B, C] = key.split(',').map(Number), ans = facS(a, pp, b, qq);
    const cand = [[a, -pp, b, -qq], [a, pp, b, -qq], [a, -pp, b, qq], [a, qq, b, pp], [a, pp + 1, b, qq - 1], [a, pp * 2, b, qq], [a, pp, b, pp], [a, qq, b, qq]]
      .filter(([x, y, z, w]) => y && w && expand(x, y, z, w) !== key), seen = new Set([key]), wr = [];
    shuf(cand).forEach(c => { const e = expand(...c); if (!seen.has(e)) { seen.add(e); wr.push(facS(...c)); } });
    return { q: '다음 식을 인수분해 하면?', ans, mode: 'pick', opts: mc(ans, wr), show: ans, vis: el => card(el, poly(A, B, C)) };
  }, '곱해서 상수항, 더해서 x의 계수');

  const roots = (p, q) => (p === q ? `x = ${m(p)} (중근)` : `x = ${m(Math.min(p, q))} 또는 x = ${m(Math.max(p, q))}`);
  add('quad', '이차방정식', '문자와 식', '🎯', [9, 9], lv => {
    if (lv === 5) {
      const b = nz(-6, 6), D = pick1([-1, 0, 1]), c = D === 0 && b % 2 === 0 ? b * b / 4 : D > 0 ? ri(-6, Math.floor(b * b / 4) - 1) : Math.floor(b * b / 4) + ri(1, 5);
      const disc = b * b - 4 * c, ans = disc > 0 ? '2개' : disc === 0 ? '1개 (중근)' : '0개 (없음)';
      return { q: `이차방정식 ${poly(1, b, c)} = 0 의 서로 다른 근의 개수는?`, ans, mode: 'pick', opts: ['2개', '1개 (중근)', '0개 (없음)'], show: `${ans} (판별식 b² − 4ac = ${m(disc)})` };
    }
    let p = nz(-7, 7), q = nz(-7, 7), eq;
    if (lv === 1) eq = `${fac(1, -p)}${fac(1, -q)} = 0`;
    else if (lv === 2) { q = -p; eq = `${poly(1, 0, -p * p)} = 0`; }
    else if (lv === 3) eq = `${poly(1, -(p + q), p * q)} = 0`;
    else { const k = pick1([2, 3]); eq = `${poly(k, -k * (p + q), k * p * q)} = 0`; }
    const ans = roots(p, q);
    const wr = [roots(-p, -q), roots(p, -q), roots(-p, q), roots(p + 1, q), roots(p, q - 1)].filter(w => w !== ans);
    return { q: '이차방정식의 해는?', ans, mode: 'pick', opts: mc(ans, [...new Set(wr)]), vis: el => card(el, eq, lv === 2 ? '제곱근을 이용' : lv >= 3 ? '인수분해 해 봐요' : 'AB = 0 이면 A = 0 또는 B = 0') };
  }, '인수분해와 제곱근으로 해 구하기');

  const parS = (a, p, q) => `y = ${a === 1 ? '' : a === -1 ? '−' : m(a)}${p ? `(x ${p > 0 ? '−' : '+'} ${Math.abs(p)})²` : 'x²'}${q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : ''}`;
  add('parab', '이차함수 그래프', '함수', '⛲', [9, 9], lv => {
    const a = pick1(lv <= 2 ? [1, -1] : [1, -1, 2, -2]), p = ri(-3, 3), q = ri(-3, 3), vis = el => { const pl = plane(el, 6, 300); pl.curve(x => a * (x - p) ** 2 + q, '#2F5D9E'); pl.dot(p, q, '#E5484D'); };
    const V = (x, y) => `(${m(x)}, ${m(y)})`;
    if (lv === 1) return { q: '포물선의 꼭짓점의 좌표는?', ans: V(p, q), mode: 'pick', opts: mc(V(p, q), shuf([V(-p, q), V(p, -q), V(q, p), V(-p, -q), V(p + 1, q), V(p, q + 1), V(p - 1, q - 1)].filter(o => o !== V(p, q)))), vis };
    if (lv === 2) return { q: '포물선의 축의 방정식은?', ans: `x = ${m(p)}`, mode: 'pick', opts: mc(`x = ${m(p)}`, [`x = ${m(-p || 1)}`, `y = ${m(p)}`, `x = ${m(q === p ? p + 2 : q)}`, `x = ${m(p + 1)}`]), vis };
    if (lv === 3) { const yi = a * p * p + q; return { q: `${parS(a, p, q)} 의 그래프가 y축과 만나는 점의 y좌표는?`, ans: yi, neg: true, mode: 'pad', show: `${m(yi)} (x = 0 대입)` }; }
    if (lv === 4) { const ans = parS(a, p, q); return { q: '그래프가 나타내는 이차함수의 식은?', ans, mode: 'pick', opts: mc(ans, shuf([parS(-a, p, q), parS(a, -p || 1, q), parS(a, p, -q || 2), parS(a, q === p ? p + 1 : q, p)])), vis }; }
    const b = -2 * p, c = p * p + q, ans = V(p, q);
    return { q: `y = ${poly(1, b, c).replace(/x²/, 'x²')} 의 꼭짓점의 좌표는?`, ans, mode: 'pick', opts: mc(ans, [V(-p, q), V(p, c), V(b, c), V(p, -q), V(p + 1, q), V(p, q - 1)].filter(o => o !== ans)), show: `${ans} (${parS(1, p, q)})` };
  }, '꼭짓점·축·식, y = a(x − p)² + q');

  add('trig', '삼각비', '도형', '🗼', [9, 9], lv => {
    if (lv <= 3) {
      const [a, b, c] = pick1(TRI.slice(0, lv === 1 ? 1 : 3)), f = lv === 1 ? 'sin' : lv === 2 ? pick1(['sin', 'cos']) : pick1(['sin', 'cos', 'tan']);
      const val = { sin: [a, c], cos: [b, c], tan: [a, b] }, ans = `${val[f][0]}/${val[f][1]}`;
      const opts = mc(ans, [`${a}/${c}`, `${b}/${c}`, `${a}/${b}`, `${b}/${a}`, `${c}/${a}`].filter(o => o !== ans));
      return { q: `∠B의 ${f} B의 값은?`, ans, mode: 'pick', opts, fmt: fmtF, show: `${ans} (${f === 'sin' ? '높이/빗변' : f === 'cos' ? '밑변/빗변' : '높이/밑변'})`, vis: el => rightTri(el, a, b, [a, b, c], 'B') };
    }
    if (lv === 4) {
      const tbl = { 'sin 30°': '1/2', 'sin 45°': '√2/2', 'sin 60°': '√3/2', 'cos 30°': '√3/2', 'cos 45°': '√2/2', 'cos 60°': '1/2', 'tan 30°': '√3/3', 'tan 45°': '1', 'tan 60°': '√3' };
      const k = pick1(Object.keys(tbl)), ans = tbl[k];
      return { q: `${k} 의 값은?`, ans, mode: 'pick', opts: mc(ans, shuf(['1/2', '√2/2', '√3/2', '√3/3', '1', '√3'])), fmt: fmtF };
    }
    const h = ri(2, 10) * 2, t = pick1([[30, '높이', h / 2, '빗변 × sin 30° = 빗변 ÷ 2'], [60, '밑변', h / 2, '빗변 × cos 60° = 빗변 ÷ 2']]);
    return { q: `빗변이 ${h}인 직각삼각형에서 한 예각이 ${t[0]}°일 때, ${t[0] === 30 ? '그 각의 맞은편 변(높이)' : '그 각에 이웃한 밑변'}의 길이는?`, ans: t[2], mode: 'pad', show: `${t[2]} (${t[3]})` };
  }, 'sin·cos·tan과 특수각');

  add('stats', '대푯값과 산포도', '확률과 통계', '📉', [9, 9], lv => {
    let data, ans, q, show, dec = false;
    if (lv === 1) { const mo = ri(1, 9); data = [mo, mo, mo]; while (data.length < 7) { const v = ri(1, 9); if (v !== mo && data.filter(x => x === v).length < 2) data.push(v); } ans = mo; q = '자료의 최빈값은?'; show = `${mo} (가장 많이 나온 값)`; }
    else if (lv <= 3) {
      const n = lv === 2 ? pick1([5, 7]) : pick1([4, 6]); data = Array.from({ length: n }, () => ri(1, 30)); const s = data.slice().sort((x, y) => x - y);
      ans = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; dec = !Number.isInteger(ans); q = '자료의 중앙값은?'; show = `${ans} (크기순: ${s.join(', ')})`;
    } else {
      const n = pick1([4, 5]), mean = ri(6, 12); let dev;
      do { dev = Array.from({ length: n - 1 }, () => ri(-4, 4)); dev.push(-dev.reduce((x, y) => x + y, 0)); } while (Math.abs(dev[n - 1]) > 5 || dev.reduce((x, y) => x + y * y, 0) % n || dev.every(d => !d));
      data = dev.map(d => mean + d); const v = dev.reduce((x, y) => x + y * y, 0) / n;
      if (lv === 4) { ans = mean; q = '자료의 평균은?'; show = `${mean}`; }
      else { ans = v; q = '자료의 분산은? (편차² 의 평균)'; show = `${v} (평균 ${mean}, 편차 ${dev.map(m).join(', ')})`; }
    }
    return { q, ans, dec, mode: 'pad', show, vis: el => { const d = div(el, 'nums data'); shuf(data).forEach(v => div(d, 'num', v)); } };
  }, '최빈값·중앙값·평균·분산');
})();
