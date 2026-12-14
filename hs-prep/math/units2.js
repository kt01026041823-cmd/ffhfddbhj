/* 공통수학2 (2022 개정) — 도형의 방정식 · 집합과 명제 · 함수와 그래프 */
(function () {
  const { poly, frac, num } = Course;
  const P1 = 'Ⅰ. 도형의 방정식', P2 = 'Ⅱ. 집합과 명제', P3 = 'Ⅲ. 함수와 그래프';
  const pt = (x, y) => `(${num(x)},\\ ${num(y)})`;
  const sqrtStr = n => { let o = 1, i = n; for (let k = 2; k * k <= i; k++) while (i % (k * k) === 0) { i /= k * k; o *= k; } return i === 1 ? '' + o : (o === 1 ? '' : o) + '\\sqrt{' + i + '}'; };
  const lineStr = (m, n) => 'y=' + poly([m, n]);
  const U = [];

  /* ───────── 1. 평면좌표 ───────── */
  U.push({
    id: 'm2-1', part: P1, t: '두 점 사이의 거리와 선분의 내분점', lead: '피타고라스 정리로 거리를, 비율로 나누는 점을 구해요.',
    video: [
      { say: '두 점 $A(x_1, y_1)$, $B(x_2, y_2)$ 사이의 거리는 가로 차이와 세로 차이로 직각삼각형을 만들어 피타고라스 정리로 구해요.',
        run: S => { S.title('t', '두 점 사이의 거리', 480, 50); const g = S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-1, 7], yr: [-1, 7] }); S.dot('a', 'g', 1, 1, { label: 'A(1, 1)', dy: 24 }); S.dot('b', 'g', 5, 4, { label: 'B(5, 4)' }); S.seg('ab', 'g', [1, 1], [5, 4], { color: 'y', w: 4 }); S.seg('h', 'g', [1, 1], [5, 1], { color: 'b', dash: '8 6' }); S.seg('v', 'g', [5, 1], [5, 4], { color: 'r', dash: '8 6' }); S.label('hl', '4', g.X(3), g.Y(1) + 26, { color: 'b', big: true }); S.label('vl', '3', g.X(5) + 22, g.Y(2.5), { color: 'r', big: true }); S.tex('f', '\\overline{AB}=\\sqrt{4^2+3^2}=5', 780, 150, { size: 30, color: 'y' }); } },
      { say: '그래서 공식은 $\\overline{AB}=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$이에요.',
        run: S => { S.clear(); S.title('t', '거리 공식'); S.tex('a', '\\overline{AB}=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}', 480, 240, { size: 44, color: 'y' }); S.txt('b', '원점과의 거리: $\\overline{OA}=\\sqrt{x_1^2+y_1^2}$', 480, 360, { cls: 'small' }); } },
      { say: '선분 $AB$ 위의 점 $P$가 $\\overline{AP}:\\overline{PB}=m:n$이면 $P$는 선분 $AB$를 $m:n$으로 내분한다고 해요.',
        run: S => { S.clear(); S.title('t', '내분점'); S.line('l', 180, 300, 780, 300, { color: 'w', w: 4 }); S.circ('a', 180, 300, 9, { fill: 'b' }); S.circ('b', 780, 300, 9, { fill: 'b' }); S.circ('p', 540, 300, 10, { fill: 'y' }); S.label('al', 'A', 180, 345, { big: true }); S.label('bl', 'B', 780, 345, { big: true }); S.label('pl', 'P', 540, 345, { big: true, color: 'y' }); S.path('m', 'M180 280 Q360 200 540 280', { color: 'g' }); S.path('n', 'M540 280 Q660 220 780 280', { color: 'r' }); S.label('ml', 'm', 360, 225, { big: true, color: 'g' }); S.label('nl', 'n', 660, 235, { big: true, color: 'r' }); } },
      { say: '내분점의 좌표는 $P\\left(\\frac{mx_2+nx_1}{m+n}, \\frac{my_2+ny_1}{m+n}\\right)$이에요. 가까운 점에 먼 쪽 비를 곱한다고 기억해요. $m=n$이면 중점 $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$이에요.',
        voice: '내분점의 좌표는 m 엑스 2 더하기 n 엑스 1을 m 더하기 n으로 나눈 값, 와이도 같은 방법이에요. 가까운 점에 먼 쪽 비를 곱한다고 기억해요. m과 n이 같으면 중점이에요.',
        run: S => { S.tex('f', 'P\\left(\\frac{mx_2+nx_1}{m+n},\\ \\frac{my_2+ny_1}{m+n}\\right)', 480, 430, { size: 36, color: 'y' }); S.txt('g', '중점: $\\left(\\frac{x_1+x_2}{2},\\ \\frac{y_1+y_2}{2}\\right)$', 480, 500, { cls: 'small' }); } },
      { say: '삼각형 $ABC$의 무게중심은 세 꼭짓점 좌표의 평균이에요. $G\\left(\\frac{x_1+x_2+x_3}{3}, \\frac{y_1+y_2+y_3}{3}\\right)$이에요.',
        run: S => { S.clear(); S.title('t', '무게중심', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-1, 7], yr: [-1, 7] }); S.path('tri', `M${S.graphs.g.X(0)} ${S.graphs.g.Y(0)} L${S.graphs.g.X(6)} ${S.graphs.g.Y(0)} L${S.graphs.g.X(3)} ${S.graphs.g.Y(6)} Z`, { color: 'b' }); S.dot('gc', 'g', 3, 2, { label: 'G(3, 2)' }); S.tex('f', 'G\\left(\\frac{0+6+3}{3},\\frac{0+0+6}{3}\\right)', 780, 150, { size: 26, color: 'y' }); } }
    ],
    lab: {
      intro: '점 $A$, $B$를 끌어 보세요. 거리와, $m:n$으로 내분하는 점 $P$가 바로 계산돼요.',
      mount(A) {
        let a = [-3, -2], b = [3, 4], m = 1, n = 1;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-6, 6], yr: [-6, 6] });
        const ln = A.svgEl('line', { stroke: '#2E86DE', 'stroke-width': 3 }, p.g);
        const tri = A.svgEl('path', { fill: 'none', stroke: '#8C9AA2', 'stroke-dasharray': '6 5', 'stroke-width': 2 }, p.g);
        const P = A.svgEl('circle', { r: 8, fill: '#F2A20C' }, p.g);
        const Pt = A.svgEl('text', { class: 'lab-tick', 'font-size': 15 }, p.g);
        const ca = A.svgEl('circle', { r: 10, fill: '#E8603C' }, p.g), cb = A.svgEl('circle', { r: 10, fill: '#1EA672' }, p.g);
        const ta = A.svgEl('text', { class: 'lab-tick', 'font-size': 15 }, p.g), tb = A.svgEl('text', { class: 'lab-tick', 'font-size': 15 }, p.g);
        A.drag(ca, p, (x, y) => { a = [x, y]; draw(); }, { snap: 1 }); A.drag(cb, p, (x, y) => { b = [x, y]; draw(); }, { snap: 1 });
        const draw = () => {
          const px = (m * b[0] + n * a[0]) / (m + n), py = (m * b[1] + n * a[1]) / (m + n);
          ln.setAttribute('x1', p.X(a[0])); ln.setAttribute('y1', p.Y(a[1])); ln.setAttribute('x2', p.X(b[0])); ln.setAttribute('y2', p.Y(b[1]));
          tri.setAttribute('d', `M${p.X(a[0])} ${p.Y(a[1])} L${p.X(b[0])} ${p.Y(a[1])} L${p.X(b[0])} ${p.Y(b[1])}`);
          ca.setAttribute('cx', p.X(a[0])); ca.setAttribute('cy', p.Y(a[1])); cb.setAttribute('cx', p.X(b[0])); cb.setAttribute('cy', p.Y(b[1]));
          ta.setAttribute('x', p.X(a[0]) + 12); ta.setAttribute('y', p.Y(a[1]) + 20); ta.textContent = `A(${a})`; tb.setAttribute('x', p.X(b[0]) + 12); tb.setAttribute('y', p.Y(b[1]) - 10); tb.textContent = `B(${b})`;
          P.setAttribute('cx', p.X(px)); P.setAttribute('cy', p.Y(py)); Pt.setAttribute('x', p.X(px) + 12); Pt.setAttribute('y', p.Y(py) - 10); Pt.textContent = 'P';
          const dx = b[0] - a[0], dy = b[1] - a[1], d2 = dx * dx + dy * dy;
          A.setBar(A.M(`$\\overline{AB}=\\sqrt{${dx * dx}+${dy * dy}}=${sqrtStr(d2)}$ · $P${pt(px, py)}$`));
          A.check({ d2, px, py, m, n, a, b });
        };
        A.slider('$m$', 1, 5, 1, m, v => { m = v; draw(); });
        A.slider('$n$', 1, 5, 1, n, v => { n = v; draw(); });
        A.missions([
          { t: '$\\overline{AB}=5$가 되게 해 보세요. (가로 3, 세로 4!)', ok: s => s.d2 === 25 },
          { t: '$A$, $B$의 중점이 원점이 되게 해 보세요.', ok: s => s.m === s.n && s.px === 0 && s.py === 0 && s.d2 > 0 },
          { t: '$m:n=2:1$로 내분하는 점이 $(1, 2)$가 되게 해 보세요.', ok: s => s.m === 2 && s.n === 1 && Math.abs(s.px - 1) < 1e-9 && Math.abs(s.py - 2) < 1e-9 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const t = R.pick([[3, 4], [6, 8], [5, 12], [1, 1], [1, 2], [2, 3]]); const x1 = R.int(-4, 3), y1 = R.int(-4, 3); const sx = R.pick([1, -1]), sy = R.pick([1, -1]); const x2 = x1 + sx * t[0], y2 = y1 + sy * t[1]; const d2 = t[0] ** 2 + t[1] ** 2; return R.mc(`$${sqrtStr(d2)}$`, [`$${sqrtStr(d2 + 2)}$`, `$${t[0] + t[1]}$`, `$${sqrtStr(Math.abs(t[0] ** 2 - t[1] ** 2) || 3)}$`], `$\\sqrt{${t[0]}^2+${t[1]}^2}=${sqrtStr(d2)}$`, `두 점 $A${pt(x1, y1)}$, $B${pt(x2, y2)}$ 사이의 거리는?`); },
      R => { const m = R.int(1, 3), n = R.int(1, 3); const x1 = R.int(-5, 5), x2 = x1 + (m + n) * R.nz(-2, 2), y1 = R.int(-5, 5), y2 = y1 + (m + n) * R.nz(-2, 2); const px = (m * x2 + n * x1) / (m + n), py = (m * y2 + n * y1) / (m + n), qx = (n * x2 + m * x1) / (m + n), qy = (n * y2 + m * y1) / (m + n); if (m === n) return null; return R.mc(`$${pt(px, py)}$`, [`$${pt(qx, qy)}$`, `$${pt((x1 + x2) / 2, (y1 + y2) / 2)}$`, `$${pt(px, qy)}$`], '가까운 점에 먼 쪽 비를 곱해요: $\\frac{mx_2+nx_1}{m+n}$', `두 점 $A${pt(x1, y1)}$, $B${pt(x2, y2)}$를 이은 선분 $AB$를 $${m}:${n}$으로 내분하는 점은?`); },
      R => { const xs = [R.int(-4, 4), R.int(-4, 4)], ys = [R.int(-4, 4), R.int(-4, 4)]; const gx = R.int(-3, 3), gy = R.int(-3, 3); const x3 = 3 * gx - xs[0] - xs[1], y3 = 3 * gy - ys[0] - ys[1]; return R.mc(`$${pt(gx, gy)}$`, [`$${pt((xs[0] + xs[1] + x3) / 2, gy)}$`, `$${pt(gy, gx)}$`, `$${pt(gx + 1, gy)}$`, `$${pt(gx, gy - 1)}$`, `$${pt(3 * gx, 3 * gy)}$`], '세 꼭짓점 좌표의 평균이에요.', `세 점 $${pt(xs[0], ys[0])}$, $${pt(xs[1], ys[1])}$, $${pt(x3, y3)}$을 꼭짓점으로 하는 삼각형의 무게중심은?`); }
    ],
    summary: ['$\\overline{AB}=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$', '$m:n$ 내분점 $\\left(\\frac{mx_2+nx_1}{m+n},\\ \\frac{my_2+ny_1}{m+n}\\right)$', '중점 $\\left(\\frac{x_1+x_2}{2},\\ \\frac{y_1+y_2}{2}\\right)$', '무게중심 $\\left(\\frac{x_1+x_2+x_3}{3},\\ \\frac{y_1+y_2+y_3}{3}\\right)$']
  });

  /* ───────── 2. 직선의 방정식 ───────── */
  U.push({
    id: 'm2-2', part: P1, t: '직선의 방정식', lead: '기울기와 한 점, 평행과 수직, 점과 직선 사이의 거리.',
    video: [
      { say: '기울기가 $m$이고 점 $(x_1, y_1)$을 지나는 직선은 $y-y_1=m(x-x_1)$이에요. 기울기는 $x$가 1만큼 늘 때 $y$가 늘어나는 양이에요.',
        run: S => { S.title('t', '기울기와 한 점', 480, 50); const g = S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-3, 5], yr: [-3, 5] }); S.plot('l', 'g', x => 2 * (x - 1) + 1, { color: 'b' }); S.dot('p', 'g', 1, 1, { label: '(1, 1)' }); S.seg('h', 'g', [1, 1], [2, 1], { color: 'g', dash: '6 5' }); S.seg('v', 'g', [2, 1], [2, 3], { color: 'r', dash: '6 5' }); S.label('hl', '1', g.X(1.5), g.Y(1) + 22, { color: 'g', big: true }); S.label('vl', '2', g.X(2) + 18, g.Y(2), { color: 'r', big: true }); S.tex('f', 'y-1=2(x-1)', 790, 150, { size: 30, color: 'y' }); } },
      { say: '두 점을 지나는 직선은 기울기를 먼저 구해요. 기울기는 $\\frac{y_2-y_1}{x_2-x_1}$이에요.',
        run: S => { S.clear(); S.title('t', '두 점을 지나는 직선'); S.tex('a', 'm=\\frac{y_2-y_1}{x_2-x_1}', 480, 200, { size: 48, color: 'y' }); S.tex('b', 'y-y_1=\\frac{y_2-y_1}{x_2-x_1}(x-x_1)', 480, 320, { size: 38 }); } },
      { say: '두 직선 $y=mx+n$, $y=m\'x+n\'$이 평행하면 기울기가 같고 $y$절편이 달라요. 수직이면 기울기의 곱이 $-1$이에요.',
        voice: '두 직선이 평행하면 기울기가 같고 와이 절편이 달라요. 수직이면 기울기의 곱이 마이너스 1이에요.',
        run: S => { S.clear(); S.title('t', '평행과 수직', 480, 50); S.axes('g1', { x: 250, y: 290, w: 320, h: 320, xr: [-4, 4], yr: [-4, 4], ticks: false }); S.plot('a1', 'g1', x => x + 1, { color: 'b' }); S.plot('a2', 'g1', x => x - 2, { color: 'g' }); S.txt('l1', '평행: $m=m\'$, $n\\ne n\'$', 250, 490, { color: 'b' }); S.axes('g2', { x: 710, y: 290, w: 320, h: 320, xr: [-4, 4], yr: [-4, 4], ticks: false }); S.plot('b1', 'g2', x => 2 * x, { color: 'y' }); S.plot('b2', 'g2', x => -x / 2, { color: 'r' }); S.txt('l2', '수직: $mm\'=-1$', 710, 490, { color: 'y' }); } },
      { say: '점 $(x_1, y_1)$과 직선 $ax+by+c=0$ 사이의 거리는 $\\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$이에요. 점에서 직선에 내린 수선의 길이예요.',
        voice: '점과 직선 에이 엑스 더하기 비 와이 더하기 씨는 0 사이의 거리는, 절댓값 에이 엑스1 더하기 비 와이1 더하기 씨를 루트 에이 제곱 더하기 비 제곱으로 나눈 값이에요. 점에서 직선에 내린 수선의 길이예요.',
        run: S => { S.clear(); S.title('t', '점과 직선 사이의 거리', 480, 50); S.axes('g', { x: 330, y: 300, w: 380, h: 380, xr: [-2, 5], yr: [-2, 5] }); S.plot('l', 'g', x => (-3 * x + 12) / 4, { color: 'b' }); S.dot('p', 'g', 4, 4, { label: '(4, 4)' }); S.seg('d', 'g', [4, 4], [4 - 3 * 16 / 25, 4 - 4 * 16 / 25], { color: 'y', w: 4, dash: '6 5' }); S.tex('f', 'd=\\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}', 740, 170, { size: 32, color: 'y' }); S.tex('e', '3x+4y-12=0 \\Rightarrow d=\\frac{16}{5}', 740, 290, { size: 26 }); } }
    ],
    lab: {
      intro: '두 직선의 기울기와 $y$절편을 바꿔 보세요. 평행·수직·일치·한 점에서 만남을 알려 줘요. 노란 점을 끌면 점과 직선 1 사이의 거리도 보여요.',
      mount(A) {
        let m1 = 1, n1 = 1, m2 = -1, n2 = 3, q = [3, -2];
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-6, 6], yr: [-6, 6] });
        const l1 = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g), l2 = A.svgEl('path', { fill: 'none', stroke: '#E8603C', 'stroke-width': 3.5 }, p.g);
        const per = A.svgEl('line', { stroke: '#F2A20C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, p.g);
        const X = A.svgEl('circle', { r: 7, fill: '#8E5BD6' }, p.g);
        const Q = A.svgEl('circle', { r: 10, fill: '#F2A20C' }, p.g);
        A.drag(Q, p, (x, y) => { q = [x, y]; draw(); }, { snap: 1 });
        const draw = () => {
          l1.setAttribute('d', p.path(x => m1 * x + n1)); l2.setAttribute('d', p.path(x => m2 * x + n2));
          let rel;
          if (m1 === m2) rel = n1 === n2 ? '일치' : '평행';
          else rel = Math.abs(m1 * m2 + 1) < 1e-9 ? '수직' : '한 점에서 만남';
          if (m1 !== m2) { const x = (n2 - n1) / (m1 - m2); X.setAttribute('cx', p.X(x)); X.setAttribute('cy', p.Y(m1 * x + n1)); X.style.display = ''; } else X.style.display = 'none';
          const d = Math.abs(m1 * q[0] - q[1] + n1) / Math.sqrt(m1 * m1 + 1);
          const fx = q[0] - m1 * (m1 * q[0] - q[1] + n1) / (m1 * m1 + 1), fy = q[1] + (m1 * q[0] - q[1] + n1) / (m1 * m1 + 1);
          per.setAttribute('x1', p.X(q[0])); per.setAttribute('y1', p.Y(q[1])); per.setAttribute('x2', p.X(fx)); per.setAttribute('y2', p.Y(fy));
          Q.setAttribute('cx', p.X(q[0])); Q.setAttribute('cy', p.Y(q[1]));
          A.setBar('<span style="color:#2E86DE">' + A.M(`$${lineStr(m1, n1)}$`) + '</span> · <span style="color:#E8603C">' + A.M(`$${lineStr(m2, n2)}$`) + '</span>' + A.M(` → **${rel}**` + (rel === '한 점에서 만남' || rel === '수직' ? ` · 교점 $${pt((n2 - n1) / (m1 - m2), m1 * (n2 - n1) / (m1 - m2) + n1)}$` : '')));
          A.read(A.M(`점 $${pt(q[0], q[1])}$과 파란 직선 사이의 거리 $= ${num(d)}$`));
          A.check({ rel, d, q });
        };
        A.slider('$m_1$ (파랑)', -3, 3, 0.5, m1, v => { m1 = v; draw(); });
        A.slider('$n_1$ (파랑)', -4, 4, 1, n1, v => { n1 = v; draw(); });
        A.slider('$m_2$ (빨강)', -3, 3, 0.5, m2, v => { m2 = v; draw(); });
        A.slider('$n_2$ (빨강)', -4, 4, 1, n2, v => { n2 = v; draw(); });
        A.missions([
          { t: '두 직선을 **평행**하게 해 보세요.', ok: s => s.rel === '평행' },
          { t: '기울기가 $-1$이 아닌 다른 값으로 **수직**을 만들어 보세요.', ok: s => s.rel === '수직' && m1 !== 1 && m1 !== -1 },
          { t: '두 직선을 **일치**시켜 보세요.', ok: s => s.rel === '일치' },
          { t: '노란 점을 파란 직선 위에 올려 거리를 $0$으로 만들어 보세요.', ok: s => s.d < 1e-9 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const m = R.nz(-3, 3), x1 = R.int(-3, 3), y1 = R.int(-3, 3); const n = y1 - m * x1; return R.mc(`$${lineStr(m, n)}$`, [`$${lineStr(m, y1 + m * x1)}$`, `$${lineStr(-m, n)}$`, `$${lineStr(m, n + 1)}$`], `$y-(${y1})=${m}(x-(${x1}))$을 정리해요.`, `기울기가 $${m}$이고 점 $${pt(x1, y1)}$을 지나는 직선의 방정식은?`); },
      R => { const m = R.pick([1, 2, 3, -1, -2, -3, 0.5, -0.5]), n = R.int(-4, 4), x1 = R.int(-3, 3), y1 = R.int(-3, 3); const pm = -1 / m; const nn = y1 - pm * x1; const fm = v => (Number.isInteger(v) ? v : frac(Math.round(v * 2), 2)); const ls = (a, b) => `y=${fm(a) === '1' ? '' : fm(a) === '-1' ? '-' : fm(a)}x${b ? (b > 0 ? '+' : '') + num(b) : ''}`; return R.mc(`$${ls(pm, nn)}$`, [`$${ls(m, y1 - m * x1)}$`, `$${ls(-pm, y1 + pm * x1)}$`, `$${ls(pm, nn + 2)}$`], `수직이면 기울기의 곱이 $-1$ → 기울기 $${fm(pm)}$`, `직선 $${ls(m, n)}$에 수직이고 점 $${pt(x1, y1)}$을 지나는 직선은?`); },
      R => { const t = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [12, 5, 13]]); const x1 = R.int(-3, 3), y1 = R.int(-3, 3), k = R.int(1, 3); const c = -(t[0] * x1 + t[1] * y1) + k * t[2]; return R.mc(`${k}`, [`${k + 1}`, `${Math.abs(c)}`, `$\\frac{${k}}{${t[2]}}$`], `$\\frac{|${t[0]}\\cdot${x1}+${t[1]}\\cdot${y1}${c < 0 ? '' : '+'}${c}|}{\\sqrt{${t[0]}^2+${t[1]}^2}}=\\frac{${k * t[2]}}{${t[2]}}$`, `점 $${pt(x1, y1)}$과 직선 $${poly([t[0], 0]).replace('x', 'x')}+${t[1]}y${c < 0 ? '' : '+'}${c}=0$ 사이의 거리는?`); }
    ],
    summary: ['$y-y_1=m(x-x_1)$, 두 점: $m=\\frac{y_2-y_1}{x_2-x_1}$', '평행: $m=m\'$, $n\\ne n\'$ / 일치: $m=m\'$, $n=n\'$', '수직: $mm\'=-1$ (일반형 $aa\'+bb\'=0$)', '점과 직선 사이의 거리 $\\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}$']
  });

  /* ───────── 3. 원의 방정식 ───────── */
  U.push({
    id: 'm2-3', part: P1, t: '원의 방정식', lead: '중심과 반지름, 그리고 원과 직선의 위치 관계.',
    video: [
      { say: '원은 한 점(중심)에서 거리가 일정한(반지름) 점들의 모임이에요. 중심이 $(a, b)$, 반지름이 $r$인 원 위의 점 $(x, y)$는 $(x-a)^2+(y-b)^2=r^2$을 만족해요.',
        run: S => { S.title('t', '원의 방정식', 480, 50); const g = S.axes('g', { x: 360, y: 300, w: 400, h: 400, xr: [-2, 6], yr: [-2, 6] }); S.circ('c', g.X(2), g.Y(2), (g.w / 8) * 2.5, { color: 'b' }); S.dot('o', 'g', 2, 2, { label: '(a, b)' }); S.seg('r', 'g', [2, 2], [4, 3.5], { color: 'y', w: 3 }); S.dot('p', 'g', 4, 3.5, { label: '(x, y)', color: 'g' }); S.tex('f', '(x-a)^2+(y-b)^2=r^2', 760, 150, { size: 30, color: 'y' }); } },
      { say: '$x^2+y^2+Ax+By+C=0$ 꼴이 나오면 완전제곱식으로 바꿔 중심과 반지름을 찾아요.',
        run: S => { S.clear(); S.title('t', '일반형 → 표준형'); S.tex('a', 'x^2+y^2-4x+6y-3=0', 480, 170, { size: 38 }); S.tex('b', '(x^2-4x+4)+(y^2+6y+9)=3+4+9', 480, 260, { size: 32, color: 'b' }); S.tex('c', '(x-2)^2+(y+3)^2=16', 480, 340, { size: 40, color: 'y' }); S.txt('d', '중심 $(2,-3)$, 반지름 $4$', 480, 420); } },
      { say: '원과 직선의 위치 관계는 원의 중심에서 직선까지의 거리 $d$와 반지름 $r$을 비교해요. $d<r$이면 두 점, $d=r$이면 접하고, $d>r$이면 만나지 않아요.',
        run: S => { S.clear(); S.title('t', '원과 직선 — d와 r 비교', 480, 50); [[0.5, 'g', 'd<r 두 점'], [1, 'y', 'd=r 접함'], [1.5, 'r', 'd>r 안 만남']].forEach(([d, c, t], i) => { const cx = 170 + i * 310; S.circ('c' + i, cx, 280, 90, { color: 'b' }); S.line('l' + i, cx - 140, 280 - d * 90, cx + 140, 280 - d * 90, { color: c }); S.line('dd' + i, cx, 280, cx, 280 - d * 90, { color: 'w', dash: '5 5', w: 2 }); S.txt('tt' + i, t, cx, 440, { color: c, size: 22 }); }); } },
      { say: '판별식으로도 알 수 있어요. 직선을 원의 방정식에 대입한 이차방정식에서 $D>0$이면 두 점, $D=0$이면 접하고, $D<0$이면 만나지 않아요.',
        run: S => { S.clear(); S.title('t', '판별식으로'); S.txt('a', '$y=mx+n$을 원의 방정식에 대입 → $x$에 대한 이차방정식', 480, 200); S.tex('b', 'D>0 \\Leftrightarrow d<r,\\quad D=0 \\Leftrightarrow d=r,\\quad D<0 \\Leftrightarrow d>r', 480, 300, { size: 28, color: 'y' }); } },
      { say: '원 $x^2+y^2=r^2$ 위의 점 $(x_1, y_1)$에서의 접선의 방정식은 $x_1x+y_1y=r^2$이에요.',
        run: S => { S.clear(); S.title('t', '접선의 방정식', 480, 50); const g = S.axes('g', { x: 360, y: 300, w: 380, h: 380, xr: [-6, 6], yr: [-6, 6], ticks: false }); S.circ('c', g.X(0), g.Y(0), (g.w / 12) * 5, { color: 'b' }); S.dot('p', 'g', 3, 4, { label: '(3, 4)' }); S.plot('t1', 'g', x => (25 - 3 * x) / 4, { color: 'y' }); S.tex('f', 'x_1x+y_1y=r^2', 770, 150, { size: 32, color: 'y' }); S.tex('e', '3x+4y=25', 770, 230, { size: 30 }); } }
    ],
    lab: {
      intro: '원의 중심(빨간 점)을 끌고 반지름을 바꿔 보세요. 직선 $y=mx+n$과의 위치 관계를 $d$와 $r$로 보여 줘요.',
      mount(A) {
        let c = [1, 1], r = 2, m = 0.5, n = -1;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-6, 6], yr: [-6, 6] });
        const ci = A.svgEl('circle', { fill: 'rgba(46,134,222,.12)', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const ln = A.svgEl('path', { fill: 'none', stroke: '#E8603C', 'stroke-width': 3 }, p.g);
        const dl = A.svgEl('line', { stroke: '#F2A20C', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, p.g);
        const dg = A.svgEl('g', {}, p.g);
        const C = A.svgEl('circle', { r: 10, fill: '#E8603C' }, p.g);
        A.drag(C, p, (x, y) => { c = [x, y]; draw(); }, { snap: 1 });
        const draw = () => {
          const u = p.X(1) - p.X(0);
          ci.setAttribute('cx', p.X(c[0])); ci.setAttribute('cy', p.Y(c[1])); ci.setAttribute('r', r * u);
          C.setAttribute('cx', p.X(c[0])); C.setAttribute('cy', p.Y(c[1]));
          ln.setAttribute('d', p.path(x => m * x + n));
          const k = (m * c[0] - c[1] + n) / (m * m + 1), d = Math.abs(m * c[0] - c[1] + n) / Math.sqrt(m * m + 1);
          const fx = c[0] - m * k, fy = c[1] + k;
          dl.setAttribute('x1', p.X(c[0])); dl.setAttribute('y1', p.Y(c[1])); dl.setAttribute('x2', p.X(fx)); dl.setAttribute('y2', p.Y(fy));
          dg.innerHTML = '';
          const tol = 1e-9;
          if (d <= r + tol) { const h = Math.sqrt(Math.max(0, r * r - d * d)) / Math.sqrt(1 + m * m); [-1, 1].forEach(s => A.svgEl('circle', { cx: p.X(fx + s * h), cy: p.Y(fy + s * h * m), r: 6, fill: '#1EA672' }, dg)); }
          const rel = Math.abs(d - r) < 1e-6 ? '접한다' : d < r ? '두 점에서 만난다' : '만나지 않는다';
          const C2 = c[0] * c[0] + c[1] * c[1] - r * r;
          A.setBar(A.M(`$(x${c[0] ? (c[0] > 0 ? '-' : '+') + Math.abs(c[0]) : ''})^2+(y${c[1] ? (c[1] > 0 ? '-' : '+') + Math.abs(c[1]) : ''})^2=${num(r * r)}$`));
          A.read(A.M(`$d=${num(d)}$, $r=${num(r)}$ → **${rel}**`));
          A.check({ rel, c, r, C2 });
        };
        A.slider('반지름 $r$', 0.5, 5, 0.5, r, v => { r = v; draw(); });
        A.slider('직선 기울기 $m$', -2, 2, 0.25, m, v => { m = v; draw(); });
        A.slider('직선 $y$절편 $n$', -5, 5, 0.5, n, v => { n = v; draw(); });
        A.missions([
          { t: '원과 직선이 **접하게** 해 보세요. (기울기 $0$으로 해 보면 쉬워요)', ok: s => s.rel === '접한다' },
          { t: '원과 직선이 만나지 않게 해 보세요.', ok: s => s.rel === '만나지 않는다' },
          { t: '원점을 지나는 원을 만들어 보세요.', ok: s => Math.abs(s.C2) < 1e-9 },
          { t: '$x$축과 $y$축에 동시에 접하는 원을 만들어 보세요.', ok: s => Math.abs(Math.abs(s.c[0]) - s.r) < 1e-9 && Math.abs(Math.abs(s.c[1]) - s.r) < 1e-9 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.int(-4, 4), b = R.int(-4, 4), r = R.int(1, 5); const A2 = -2 * a, B = -2 * b, Cc = a * a + b * b - r * r; const t = (v, s) => (v ? (v > 0 ? '+' : '-') + (Math.abs(v) === 1 ? '' : Math.abs(v)) + s : ''); return R.mc(`중심 $${pt(a, b)}$, 반지름 $${r}$`, [`중심 $${pt(-a, -b)}$, 반지름 $${r}$`, `중심 $${pt(a, b)}$, 반지름 $${r * r}$`, `중심 $${pt(b, a)}$, 반지름 $${r}$`, `중심 $${pt(a, b)}$, 반지름 $${r + 1}$`, `중심 $${pt(-a, -b)}$, 반지름 $${r * r}$`], '완전제곱식으로 바꿔요.', `원 $x^2+y^2${t(A2, 'x')}${t(B, 'y')}${Cc ? (Cc > 0 ? '+' : '') + Cc : ''}=0$의 중심과 반지름은?`); },
      R => { const r = R.int(2, 5), k = R.int(0, 7); const rel = k < r ? '두 점에서 만난다' : k === r ? '접한다' : '만나지 않는다'; return R.mc(rel, ['두 점에서 만난다', '접한다', '만나지 않는다'].filter(x => x !== rel), `중심 $(0,0)$과 직선 $y=${k}$ 사이의 거리 $${k}$와 반지름 $${r}$을 비교해요.`, `원 $x^2+y^2=${r * r}$과 직선 $y=${k}$의 위치 관계는?`); },
      R => { const t = R.pick([[3, 4], [4, 3], [-3, 4], [3, -4], [0, 5], [5, 0], [-4, -3]]); return R.mc(`$${t[0] ? (t[0] === 1 ? '' : t[0] === -1 ? '-' : t[0]) + 'x' : ''}${t[1] ? (t[1] > 0 && t[0] ? '+' : t[1] < 0 ? '-' : '') + (Math.abs(t[1]) === 1 ? '' : Math.abs(t[1])) + 'y' : ''}=25$`, [`$${t[1]}x${t[0] < 0 ? '' : '+'}${t[0]}y=25$`, `$${t[0]}x${t[1] < 0 ? '' : '+'}${t[1]}y=5$`, `$${t[0]}x${-t[1] < 0 ? '' : '+'}${-t[1]}y=25$`], '$x_1x+y_1y=r^2$', `원 $x^2+y^2=25$ 위의 점 $${pt(t[0], t[1])}$에서의 접선의 방정식은?`); }
    ],
    summary: ['$(x-a)^2+(y-b)^2=r^2$ — 중심 $(a,b)$, 반지름 $r$', '$x^2+y^2+Ax+By+C=0$은 완전제곱식으로 바꿔 해석', '원과 직선: $d<r$ 두 점 · $d=r$ 접함 · $d>r$ 안 만남 (판별식과 같은 결과)', '$x^2+y^2=r^2$ 위의 점 $(x_1,y_1)$에서의 접선: $x_1x+y_1y=r^2$']
  });

  /* ───────── 4. 도형의 이동 ───────── */
  U.push({
    id: 'm2-4', part: P1, t: '도형의 이동', lead: '평행이동과 대칭이동, 점과 식이 어떻게 바뀔까?',
    video: [
      { say: '점 $(x, y)$를 $x$축 방향으로 $a$만큼, $y$축 방향으로 $b$만큼 평행이동하면 $(x+a, y+b)$가 돼요.',
        run: S => { S.title('t', '점의 평행이동', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-1, 7], yr: [-1, 7] }); S.dot('p', 'g', 1, 2, { label: '(1, 2)' }); S.seg('ar', 'g', [1, 2], [4, 5], { color: 'b', arrow: true }); S.dot('q', 'g', 4, 5, { label: '(4, 5)', color: 'g' }); S.txt('f', '$a=3$, $b=3$ 만큼', 790, 150, { color: 'b' }); } },
      { say: '도형의 방정식 $f(x, y)=0$을 평행이동할 때는 반대로 $x$ 대신 $x-a$, $y$ 대신 $y-b$를 넣어요. $y=x^2$을 $(2, 1)$만큼 옮기면 $y-1=(x-2)^2$이에요.',
        run: S => { S.clear(); S.title('t', '도형의 평행이동', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-3, 5], yr: [-1, 7] }); S.plot('a', 'g', x => x * x, { color: 'b' }); S.plot('b', 'g', x => (x - 2) ** 2 + 1, { color: 'y' }); S.tex('f', 'f(x,y)=0 \\to f(x-a,\\,y-b)=0', 770, 150, { size: 24, color: 'y' }); S.tex('e', 'y-1=(x-2)^2', 770, 230, { size: 28 }); S.txt('w', '주의: 식에서는 빼요!', 770, 310, { color: 'r', size: 22 }); } },
      { say: '대칭이동은 네 가지를 기억해요. $x$축 대칭은 $y$의 부호, $y$축 대칭은 $x$의 부호, 원점 대칭은 둘 다, 직선 $y=x$ 대칭은 $x$와 $y$를 바꿔요.',
        run: S => { S.clear(); S.title('t', '대칭이동', 480, 50); const g = S.axes('g', { x: 330, y: 300, w: 400, h: 400, xr: [-5, 5], yr: [-5, 5], ticks: false }); S.plot('yx', 'g', x => x, { color: 'm', dash: '6 6', w: 2 }); S.dot('p', 'g', 3, 1, { label: '(3, 1)' }); S.dot('a', 'g', 3, -1, { label: 'x축', color: 'b' }); S.dot('b', 'g', -3, 1, { label: 'y축', color: 'g', anchor: 'end', dx: -12 }); S.dot('c', 'g', -3, -1, { label: '원점', color: 'r', anchor: 'end', dx: -12 }); S.dot('d', 'g', 1, 3, { label: 'y=x', color: 'p' }); S.txt('t1', '$x$축: $(x,-y)$', 760, 160, { color: 'b' }); S.txt('t2', '$y$축: $(-x,y)$', 760, 230, { color: 'g' }); S.txt('t3', '원점: $(-x,-y)$', 760, 300, { color: 'r' }); S.txt('t4', '$y=x$: $(y,x)$', 760, 370, { color: 'p' }); } },
      { say: '도형의 식도 같은 방법이에요. 예를 들어 $y=2x+1$을 직선 $y=x$에 대하여 대칭이동하면 $x=2y+1$, 곧 $y=\\frac{1}{2}x-\\frac{1}{2}$이에요.',
        run: S => { S.clear(); S.title('t', '식의 대칭이동'); S.tex('a', 'y=2x+1', 480, 180, { size: 40 }); S.txt('b', '$y=x$ 대칭: $x$와 $y$를 바꾸기', 480, 260, { cls: 'small' }); S.tex('c', 'x=2y+1 \\Rightarrow y=\\frac12x-\\frac12', 480, 340, { size: 40, color: 'y' }); } }
    ],
    lab: {
      intro: '파란 삼각형을 옮겨 보세요. 평행이동 양과 대칭 방법을 고르면 주황 삼각형(옮긴 도형)이 나타나요.',
      mount(A) {
        const T = [[1, 1], [4, 1], [2, 3]];
        let a = 0, b = 0, mode = 'none';
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-6, 6], yr: [-6, 6] });
        const yx = A.svgEl('path', { d: p.path(x => x), fill: 'none', stroke: '#8C9AA2', 'stroke-dasharray': '5 5', 'stroke-width': 1.5 }, p.g);
        const t0 = A.svgEl('path', { fill: 'rgba(46,134,222,.25)', stroke: '#2E86DE', 'stroke-width': 3 }, p.g);
        const t1 = A.svgEl('path', { fill: 'rgba(232,140,30,.3)', stroke: '#E8861E', 'stroke-width': 3 }, p.g);
        const lb = A.svgEl('g', {}, p.g);
        void yx;
        const f = ([x, y]) => { let q = [x + a, y + b]; if (mode === 'x') q = [q[0], -q[1]]; if (mode === 'y') q = [-q[0], q[1]]; if (mode === 'o') q = [-q[0], -q[1]]; if (mode === 'yx') q = [q[1], q[0]]; return q; };
        const d = pts => 'M' + pts.map(([x, y]) => p.X(x) + ' ' + p.Y(y)).join(' L') + ' Z';
        const draw = () => {
          const I = T.map(f);
          t0.setAttribute('d', d(T)); t1.setAttribute('d', d(I));
          lb.innerHTML = '';
          ['A', 'B', 'C'].forEach((n, i) => { A.svgEl('text', { x: p.X(T[i][0]) + 6, y: p.Y(T[i][1]) - 6, class: 'lab-tick', 'font-size': 14 }, lb).textContent = n; A.svgEl('text', { x: p.X(I[i][0]) + 6, y: p.Y(I[i][1]) - 6, class: 'lab-tick', 'font-size': 14, fill: '#E8861E' }, lb).textContent = n + "'"; });
          A.setBar(A.M(`$A(1,1)\\to A'${pt(...I[0])}$ · $B(4,1)\\to B'${pt(...I[1])}$ · $C(2,3)\\to C'${pt(...I[2])}$`));
          A.check({ I, a, b, mode });
        };
        A.slider('$x$축 방향 $a$', -5, 5, 1, a, v => { a = v; draw(); });
        A.slider('$y$축 방향 $b$', -5, 5, 1, b, v => { b = v; draw(); });
        A.choice('그다음 대칭이동', [['none', '없음'], ['x', '$x$축'], ['y', '$y$축'], ['o', '원점'], ['yx', '$y=x$']], mode, v => { mode = v; draw(); });
        A.missions([
          { t: "평행이동만으로 $A'$이 원점에 오게 해 보세요.", ok: s => s.mode === 'none' && s.I[0][0] === 0 && s.I[0][1] === 0 },
          { t: "평행이동 없이 대칭이동해서 $B'(1, 4)$를 만들어 보세요.", ok: s => s.a === 0 && s.b === 0 && s.I[1][0] === 1 && s.I[1][1] === 4 },
          { t: "삼각형 전체가 제3사분면에 들어가게 옮겨 보세요.", ok: s => s.I.every(([x, y]) => x < 0 && y < 0) }
        ]);
        draw();
      }
    },
    gen: [
      R => { const x = R.int(-5, 5), y = R.int(-5, 5), a = R.nz(-4, 4), b = R.nz(-4, 4); return R.mc(`$${pt(x + a, y + b)}$`, [`$${pt(x - a, y - b)}$`, `$${pt(x + b, y + a)}$`, `$${pt(x + a, y - b)}$`], '점은 더해요: $(x+a,\\ y+b)$', `점 $${pt(x, y)}$를 $x$축 방향으로 $${a}$만큼, $y$축 방향으로 $${b}$만큼 평행이동한 점은?`); },
      R => { const x = R.nz(-5, 5), y = R.nz(-5, 5); const k = R.pick([['x축', [x, -y]], ['y축', [-x, y]], ['원점', [-x, -y]], ['직선 $y=x$', [y, x]]]); const all = [[x, -y], [-x, y], [-x, -y], [y, x], [-y, -x]]; return R.mc(`$${pt(...k[1])}$`, all.filter(v => v.join() !== k[1].join()).map(v => `$${pt(...v)}$`), '$x$축: $y$부호, $y$축: $x$부호, 원점: 둘 다, $y=x$: 자리 바꿈', `점 $${pt(x, y)}$를 ${k[0]}에 대하여 대칭이동한 점은?`); },
      R => { const a = R.nz(-3, 3), b = R.nz(-3, 3); const e = (s, v) => (v > 0 ? `(${s}-${v})` : `(${s}+${-v})`); return R.mc(`$y${b > 0 ? '-' + b : '+' + -b}=${e('x', a)}^2$`, [`$y${b > 0 ? '+' + b : '-' + -b}=${e('x', -a)}^2$`, `$y${b > 0 ? '-' + b : '+' + -b}=${e('x', -a)}^2$`, `$y=${e('x', a)}^2${b > 0 ? '-' + b : '+' + -b}$`], '식에서는 $x$ 대신 $x-a$, $y$ 대신 $y-b$를 넣어요.', `포물선 $y=x^2$을 $x$축 방향으로 $${a}$만큼, $y$축 방향으로 $${b}$만큼 평행이동한 식은?`); }
    ],
    summary: ['점의 평행이동: $(x,y)\\to(x+a,\\ y+b)$', '도형 $f(x,y)=0$의 평행이동: $f(x-a,\\ y-b)=0$ (식에서는 빼기!)', '대칭: $x$축 $(x,-y)$ · $y$축 $(-x,y)$ · 원점 $(-x,-y)$ · $y=x$ $(y,x)$', '도형의 식도 같은 규칙으로 $x$, $y$를 바꿔 넣어요']
  });

  /* ───────── 5. 집합 ───────── */
  const VENN = { U: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], A: [2, 4, 6, 8, 10], B: [3, 6, 9] };
  U.push({
    id: 'm2-5', part: P2, t: '집합과 집합의 연산', lead: '벤 다이어그램으로 합집합·교집합·차집합·여집합을 칠해요.',
    video: [
      { say: '집합은 기준이 분명해서 대상을 정확히 가를 수 있는 것들의 모임이에요. 집합을 이루는 하나하나를 원소라고 하고, $a\\in A$로 써요.',
        run: S => { S.title('t', '집합과 원소'); S.tex('a', 'A=\\{1,\\ 2,\\ 3,\\ 6\\}', 480, 180, { size: 44 }); S.txt('b', '6의 약수의 모임', 480, 250, { cls: 'small' }); S.tex('c', '2\\in A,\\quad 5\\notin A', 480, 330, { size: 40, color: 'y' }); S.txt('d', '"큰 수의 모임"은 기준이 애매해서 집합이 아니에요', 480, 420, { cls: 'small' }); } },
      { say: '$A$의 모든 원소가 $B$에 속하면 $A$는 $B$의 부분집합이에요. $A\\subset B$로 써요. 원소가 $n$개인 집합의 부분집합은 $2^n$개예요.',
        run: S => { S.clear(); S.title('t', '부분집합'); S.circ('B', 480, 280, 170, { color: 'b' }); S.circ('A', 430, 300, 80, { color: 'y' }); S.label('bl', 'B', 610, 170, { big: true, color: 'b' }); S.label('al', 'A', 430, 308, { big: true, color: 'y' }); S.tex('f', 'A\\subset B', 800, 260, { size: 40, color: 'y' }); S.txt('n', '부분집합의 개수 $2^n$', 800, 340, { cls: 'small' }); } },
      { say: '$A\\cup B$는 $A$ 또는 $B$에 속하는 원소, $A\\cap B$는 $A$와 $B$에 모두 속하는 원소의 집합이에요.',
        run: S => { S.clear(); S.title('t', '합집합과 교집합'); S.circ('a1', 220, 280, 100, { fill: 'b', fo: 0.35, color: 'b' }); S.circ('b1', 330, 280, 100, { fill: 'b', fo: 0.35, color: 'b' }); S.tex('l1', 'A\\cup B', 275, 440, { size: 36, color: 'b' }); S.path('cap', 'M685 200 A100 100 0 0 1 685 360 A100 100 0 0 1 685 200 Z', { fill: 'y', fo: 0.6, color: 'y' }); S.circ('a2', 630, 280, 100, { color: 'w', w: 2 }); S.circ('b2', 740, 280, 100, { color: 'w', w: 2 }); S.tex('l2', 'A\\cap B', 685, 440, { size: 36, color: 'y' }); } },
      { say: '$A-B$는 $A$에는 속하지만 $B$에는 속하지 않는 원소의 집합이에요. 전체집합 $U$에서 $A$에 속하지 않는 원소의 집합은 여집합 $A^C$예요.',
        run: S => { S.clear(); S.title('t', '차집합과 여집합'); S.path('d', 'M220 180 A100 100 0 1 0 220 380 A100 100 0 0 1 220 180 Z', { fill: 'g', fo: 0.5, color: 'g' }); S.circ('a1', 220, 280, 100, { color: 'w', w: 2 }); S.circ('b1', 330, 280, 100, { color: 'w', w: 2 }); S.label('d1', '', 0, 0); S.tex('l1', 'A-B', 250, 440, { size: 36, color: 'g' }); S.rect('u', 560, 160, 300, 240, { fill: 'r', fo: 0.35, color: 'r' }); S.circ('ac', 710, 280, 80, { fill: '#0F2A2E', fo: 1, color: 'w', w: 2 }); S.label('al', 'A', 710, 288, { big: true }); S.tex('l2', 'A^C = U-A', 710, 440, { size: 36, color: 'r' }); } },
      { say: '원소의 개수는 $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$예요. 겹치는 부분을 두 번 세었으니 한 번 빼는 거예요.',
        run: S => { S.clear(); S.title('t', '원소의 개수'); S.tex('a', 'n(A\\cup B)=n(A)+n(B)-n(A\\cap B)', 480, 230, { size: 38, color: 'y' }); S.txt('b', '겹친 부분은 한 번만!', 480, 330, { cls: 'small' }); } }
    ],
    lab: {
      intro: '전체집합 $U=\\{1,\\cdots,10\\}$, $A$=짝수, $B$=3의 배수예요. 벤 다이어그램의 **영역을 눌러 칠해** 미션의 집합을 만들어 보세요.',
      mount(A) {
        const shade = { a: false, ab: false, b: false, o: false }; /* A만, A∩B, B만, 바깥 */
        const W = 560, H = 380;
        const svg = A.svgEl('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H }, A.stage);
        const ca = [220, 190], cb = [340, 190], r = 120;
        svg.innerHTML = `<defs><clipPath id="ca"><circle cx="${ca[0]}" cy="${ca[1]}" r="${r}"/></clipPath><clipPath id="cb"><circle cx="${cb[0]}" cy="${cb[1]}" r="${r}"/></clipPath><mask id="na"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${ca[0]}" cy="${ca[1]}" r="${r}" fill="#000"/></mask><mask id="nb"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${cb[0]}" cy="${cb[1]}" r="${r}" fill="#000"/></mask><mask id="nab"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${ca[0]}" cy="${ca[1]}" r="${r}" fill="#000"/><circle cx="${cb[0]}" cy="${cb[1]}" r="${r}" fill="#000"/></mask></defs>
          <rect data-r="o" x="10" y="10" width="${W - 20}" height="${H - 20}" rx="14" mask="url(#nab)" style="cursor:pointer"/>
          <circle data-r="a" cx="${ca[0]}" cy="${ca[1]}" r="${r}" mask="url(#nb)" style="cursor:pointer"/>
          <circle data-r="b" cx="${cb[0]}" cy="${cb[1]}" r="${r}" mask="url(#na)" style="cursor:pointer"/>
          <circle data-r="ab" cx="${cb[0]}" cy="${cb[1]}" r="${r}" clip-path="url(#ca)" style="cursor:pointer"/>
          <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="14" fill="none" stroke="var(--ink)" stroke-width="2"/>
          <circle cx="${ca[0]}" cy="${ca[1]}" r="${r}" fill="none" stroke="#2E86DE" stroke-width="3"/><circle cx="${cb[0]}" cy="${cb[1]}" r="${r}" fill="none" stroke="#E8603C" stroke-width="3"/>
          <text x="30" y="40" class="lab-big">U</text><text x="${ca[0] - 90}" y="${ca[1] - 95}" class="lab-big" fill="#2E86DE">A</text><text x="${cb[0] + 80}" y="${cb[1] - 95}" class="lab-big" fill="#E8603C">B</text>
          <g id="nums" style="pointer-events:none"></g>`;
        const pos = { a: [[160, 140], [200, 250], [150, 200], [215, 170]], ab: [[280, 190]], b: [[380, 150], [400, 230]], o: [[60, 330], [500, 330], [500, 60], [280, 345]] };
        const region = v => (VENN.A.includes(v) ? (VENN.B.includes(v) ? 'ab' : 'a') : VENN.B.includes(v) ? 'b' : 'o');
        const cnt = { a: 0, ab: 0, b: 0, o: 0 };
        const g = svg.querySelector('#nums');
        VENN.U.forEach(v => { const rg = region(v); const [x, y] = pos[rg][cnt[rg]++]; A.svgEl('text', { x, y, 'text-anchor': 'middle', class: 'lab-big', 'font-size': 20 }, g).textContent = v; });
        const els = {}; svg.querySelectorAll('[data-r]').forEach(e => { els[e.dataset.r] = e; e.addEventListener('click', () => { shade[e.dataset.r] = !shade[e.dataset.r]; draw(); }); });
        const draw = () => {
          Object.keys(els).forEach(k => els[k].setAttribute('fill', shade[k] ? 'rgba(242,162,12,.55)' : 'rgba(0,0,0,0)'));
          const set = VENN.U.filter(v => shade[region(v)]);
          A.setBar(A.M(`칠한 집합: $\\{${set.join(',\\ ') || '\\ '}\\}$ · 원소 ${set.length}개`));
          A.check({ key: ['a', 'ab', 'b', 'o'].filter(k => shade[k]).join('') });
        };
        A.read(A.M('$A=\\{2,4,6,8,10\\}$, $B=\\{3,6,9\\}$'));
        A.missions([
          { t: '$A\\cap B$를 칠해 보세요.', ok: s => s.key === 'ab' },
          { t: '$A\\cup B$를 칠해 보세요.', ok: s => s.key === 'aabb' },
          { t: '$A-B$를 칠해 보세요.', ok: s => s.key === 'a' },
          { t: '$(A\\cup B)^C$를 칠해 보세요.', ok: s => s.key === 'o' },
          { t: '$A^C\\cap B$를 칠해 보세요.', ok: s => s.key === 'b' }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.int(5, 15), b = R.int(5, 15), c = R.int(1, Math.min(a, b) - 1); return R.mc(`${a + b - c}`, [`${a + b}`, `${a + b - 2 * c}`, `${a + b + c}`], '$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$', `$n(A)=${a}$, $n(B)=${b}$, $n(A\\cap B)=${c}$일 때 $n(A\\cup B)$는?`); },
      R => { const n = R.int(2, 6); return R.mc(`${2 ** n}`, [`${2 * n}`, `${n * n}`, `${2 ** n - 1}`], '원소가 $n$개이면 부분집합은 $2^n$개', `원소가 ${n}개인 집합의 부분집합의 개수는?`); },
      R => { const A2 = R.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort(), B2 = R.shuffle([2, 3, 4, 5, 6, 7]).slice(0, 3).sort(); const I = A2.filter(v => B2.includes(v)), D = A2.filter(v => !B2.includes(v)), Un = [...new Set([...A2, ...B2])].sort(); const s = a => `$\\{${a.join(',')}\\}$`.replace('\\{\\}', '\\varnothing').replace('$\\{\\}$', '$\\varnothing$'); const op = R.pick([['A\\cap B', I], ['A-B', D], ['A\\cup B', Un]]); const cands = [I, D, Un, B2.filter(v => !A2.includes(v))].filter(x => x.join() !== op[1].join()).map(s); return R.mc(s(op[1]), cands, '벤 다이어그램을 그려 확인해요.', `$A=\\{${A2.join(',')}\\}$, $B=\\{${B2.join(',')}\\}$일 때 $${op[0]}$은?`); },
      R => R.mc('$A^C\\cup B^C$', ['$A^C\\cap B^C$', '$A\\cup B$', '$A-B$'], '드모르간 법칙: $(A\\cap B)^C=A^C\\cup B^C$', '$(A\\cap B)^C$와 같은 집합은?')
    ],
    summary: ['$a\\in A$ (원소), $A\\subset B$ (부분집합), 원소 $n$개 → 부분집합 $2^n$개', '$A\\cup B$ 또는, $A\\cap B$ 그리고, $A-B=A\\cap B^C$, $A^C=U-A$', '드모르간: $(A\\cup B)^C=A^C\\cap B^C$, $(A\\cap B)^C=A^C\\cup B^C$', '$n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$']
  });

  /* ───────── 6. 명제 ───────── */
  U.push({
    id: 'm2-6', part: P2, t: '명제와 조건', lead: '참·거짓, 진리집합, 필요조건과 충분조건.',
    video: [
      { say: '참인지 거짓인지 분명하게 판별할 수 있는 문장이나 식을 명제라고 해요. $x$의 값에 따라 참·거짓이 바뀌는 것은 조건이에요.',
        run: S => { S.title('t', '명제와 조건'); S.txt('a', '"2는 짝수이다" → 참인 명제', 480, 180, { color: 'g' }); S.txt('b', '"$3>5$" → 거짓인 명제', 480, 250, { color: 'r' }); S.txt('c', '"$x>3$" → $x$에 따라 달라지는 조건', 480, 320, { color: 'b' }); S.txt('d', '"수학은 재미있다" → 명제가 아님', 480, 390, { cls: 'small' }); } },
      { say: '조건 $p$를 참이 되게 하는 원소의 집합을 진리집합 $P$라고 해요. 명제 $p\\to q$가 참인 것은 $P\\subset Q$인 것과 같아요.',
        voice: '조건 p를 참이 되게 하는 원소의 집합을 진리집합 P라고 해요. 명제 p이면 q가 참인 것은 P가 Q의 부분집합인 것과 같아요.',
        run: S => { S.clear(); S.title('t', '진리집합으로 판단'); S.circ('Q', 480, 280, 160, { color: 'b' }); S.circ('P', 440, 300, 70, { color: 'y' }); S.label('ql', 'Q', 600, 165, { big: true, color: 'b' }); S.label('pl', 'P', 440, 308, { big: true, color: 'y' }); S.tex('f', 'p\\to q\\ \\text{참} \\Leftrightarrow P\\subset Q', 480, 490, { size: 34, color: 'y' }); } },
      { say: '$p\\to q$가 참일 때 $p$는 $q$이기 위한 충분조건, $q$는 $p$이기 위한 필요조건이에요. 작은 집합이 충분, 큰 집합이 필요예요.',
        voice: 'p이면 q가 참일 때 p는 q이기 위한 충분조건, q는 p이기 위한 필요조건이에요. 작은 집합이 충분, 큰 집합이 필요예요.',
        run: S => { S.clear(); S.title('t', '충분조건 · 필요조건'); S.txt('a', '$p$: $x=2$  →  $q$: $x^2=4$', 480, 170); S.tex('b', 'P=\\{2\\}\\subset Q=\\{-2,\\,2\\}', 480, 250, { size: 36 }); S.txt('c', '$p$는 충분조건 (작은 집합)', 480, 330, { color: 'y' }); S.txt('d', '$q$는 필요조건 (큰 집합)', 480, 390, { color: 'b' }); S.txt('e', '$P=Q$이면 필요충분조건', 480, 460, { color: 'g' }); } },
      { say: '명제 $p\\to q$에 대하여 $\\sim q\\to\\sim p$를 대우라고 해요. 명제와 대우는 참·거짓이 항상 같아요. 그래서 대우를 증명해도 돼요.',
        voice: '명제 p이면 q에 대하여, q가 아니면 p가 아니다를 대우라고 해요. 명제와 대우는 참 거짓이 항상 같아요. 그래서 대우를 증명해도 돼요.',
        run: S => { S.clear(); S.title('t', '역과 대우'); S.tex('a', 'p\\to q', 480, 160, { size: 40 }); S.tex('b', '\\text{역: } q\\to p', 300, 290, { size: 34, color: 'b' }); S.tex('c', '\\text{대우: } \\sim q\\to\\sim p', 660, 290, { size: 34, color: 'y' }); S.txt('d', '명제와 대우는 참·거짓이 같아요! (역은 아닐 수도)', 480, 410, { color: 'y' }); } },
      { say: '"모든 $x$에 대하여"는 하나라도 아니면 거짓이고, "어떤 $x$에 대하여"는 하나만 있어도 참이에요. 부정하면 "모든"과 "어떤"이 서로 바뀌어요.',
        run: S => { S.clear(); S.title('t', '모든 · 어떤'); S.txt('a', '"모든 실수 $x$에 대하여 $x^2\\ge0$" → 참', 480, 200, { color: 'g' }); S.txt('b', '"어떤 실수 $x$에 대하여 $x^2<0$" → 거짓', 480, 270, { color: 'r' }); S.txt('c', '부정: "모든 … $p$" ↔ "어떤 … $\\sim p$"', 480, 360, { color: 'y' }); } }
    ],
    lab: {
      intro: '두 조건 $p: a\\le x\\le b$, $q: c\\le x\\le d$의 진리집합을 수직선에 그려요. 구간을 바꿔 가며 필요·충분 관계를 만들어 보세요.',
      mount(A) {
        let a = -1, b = 2, c = -3, d = 4;
        const svg = A.svgEl('svg', { viewBox: '0 0 600 260', width: 600, height: 260 }, A.stage);
        const X = v => 40 + (v + 6) * 520 / 12;
        const draw = () => {
          let h = `<line x1="20" y1="180" x2="590" y2="180" stroke="var(--lab-axis)" stroke-width="2"/>`;
          for (let i = -6; i <= 6; i++) h += `<line x1="${X(i)}" y1="174" x2="${X(i)}" y2="186" stroke="var(--lab-axis)"/><text x="${X(i)}" y="208" text-anchor="middle" class="lab-tick">${i}</text>`;
          const bar = (lo, hi, y, c2, t) => lo <= hi ? `<rect x="${X(lo)}" y="${y}" width="${X(hi) - X(lo)}" height="26" rx="13" fill="${c2}" fill-opacity=".5" stroke="${c2}" stroke-width="2"/><text x="${X(lo) - 10}" y="${y + 19}" text-anchor="end" class="lab-big" fill="${c2}">${t}</text>` : `<text x="300" y="${y + 19}" text-anchor="middle" class="lab-tick">${t} = ∅</text>`;
          h += bar(a, b, 60, '#E8A20C', 'P') + bar(c, d, 110, '#2E86DE', 'Q');
          svg.innerHTML = h;
          const PsubQ = a > b || (c <= a && b <= d), QsubP = c > d || (a <= c && d <= b);
          const rel = PsubQ && QsubP ? '$p$는 $q$이기 위한 **필요충분조건**' : PsubQ ? '$p$는 $q$이기 위한 **충분조건** ($p\\to q$ 참)' : QsubP ? '$p$는 $q$이기 위한 **필요조건** ($q\\to p$ 참)' : '$p\\to q$, $q\\to p$ 모두 거짓';
          A.setBar(A.M(`$p: ${a}\\le x\\le ${b}$, $q: ${c}\\le x\\le ${d}$ → ${rel}`));
          A.check({ PsubQ, QsubP, ok: a <= b && c <= d });
        };
        A.slider('$a$', -6, 6, 1, a, v => { a = v; draw(); }); A.slider('$b$', -6, 6, 1, b, v => { b = v; draw(); });
        A.slider('$c$', -6, 6, 1, c, v => { c = v; draw(); }); A.slider('$d$', -6, 6, 1, d, v => { d = v; draw(); });
        A.missions([
          { t: '$p$가 $q$이기 위한 **필요조건**(충분조건은 아님)이 되게 해 보세요.', ok: s => s.ok && s.QsubP && !s.PsubQ },
          { t: '$p$와 $q$가 서로 **필요충분조건**이 되게 해 보세요.', ok: s => s.ok && s.PsubQ && s.QsubP },
          { t: '$p\\to q$도 $q\\to p$도 거짓이 되게 해 보세요.', ok: s => s.ok && !s.PsubQ && !s.QsubP }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.int(1, 4); return R.mc('충분조건', ['필요조건', '필요충분조건', '아무 조건도 아님'], `$P=\\{${a}\\}\\subset Q=\\{-${a},\\ ${a}\\}$ → 작은 쪽이 충분`, `$p: x=${a}$, $q: x^2=${a * a}$일 때, $p$는 $q$이기 위한 무엇일까요?`); },
      R => { const a = R.int(1, 4), b = R.int(a + 1, 7); return R.mc('필요조건', ['충분조건', '필요충분조건', '아무 조건도 아님'], `$P=\\{x\\mid x>${a}\\}\\supset Q=\\{x\\mid x>${b}\\}$ → 큰 쪽이 필요`, `$p: x>${a}$, $q: x>${b}$일 때, $p$는 $q$이기 위한 무엇일까요?`); },
      R => R.mc('$\\sim q\\to\\sim p$', ['$q\\to p$', '$\\sim p\\to\\sim q$', '$p\\to\\sim q$'], '대우는 가정과 결론을 바꾸고 둘 다 부정해요. 명제와 참·거짓이 같아요.', '명제 $p\\to q$와 참·거짓이 항상 같은 것은?'),
      R => R.mc('어떤 실수 $x$에 대하여 $x^2+1\\le0$이다.', ['모든 실수 $x$에 대하여 $x^2+1\\le0$이다.', '어떤 실수 $x$에 대하여 $x^2+1>0$이다.', '모든 실수 $x$에 대하여 $x^2+1<0$이다.'], '"모든"의 부정은 "어떤", 결론도 부정', '"모든 실수 $x$에 대하여 $x^2+1>0$이다."의 부정은?')
    ],
    summary: ['명제: 참·거짓이 분명한 문장 / 조건: $x$에 따라 달라짐 / 진리집합 $P$', '$p\\to q$ 참 $\\Leftrightarrow P\\subset Q$', '$p\\to q$ 참이면 $p$는 충분조건(작은 집합), $q$는 필요조건(큰 집합), $P=Q$이면 필요충분조건', '명제와 대우($\\sim q\\to\\sim p$)는 참·거짓이 같음', '"모든"의 부정은 "어떤", "어떤"의 부정은 "모든"']
  });

  /* ───────── 7. 함수 ───────── */
  U.push({
    id: 'm2-7', part: P3, t: '함수, 합성함수, 역함수', lead: '대응 규칙을 이어 붙이고, 거꾸로 되돌려요.',
    video: [
      { say: '집합 $X$의 각 원소에 $Y$의 원소가 **오직 하나씩** 대응할 때 이 대응을 함수라고 해요. $X$는 정의역, $Y$는 공역, 실제로 대응된 값의 집합은 치역이에요.',
        run: S => { S.title('t', '함수'); S.rect('x', 200, 140, 160, 300, { color: 'b', rx: 80, fo: 0 }); S.rect('y', 600, 140, 160, 300, { color: 'g', rx: 80, fo: 0 }); [1, 2, 3].forEach((v, i) => S.label('xv' + i, v, 280, 210 + i * 80, { big: true })); ['a', 'b', 'c', 'd'].forEach((v, i) => S.label('yv' + i, v, 680, 200 + i * 65, { big: true })); [[0, 1], [1, 0], [2, 1]].forEach(([i, j], k) => S.line('ar' + k, 300, 204 + i * 80, 660, 194 + j * 65, { color: 'y', arrow: true })); S.label('X', 'X (정의역)', 280, 470, { big: true, color: 'b' }); S.label('Y', 'Y (공역)', 680, 470, { big: true, color: 'g' }); S.txt('r', '치역 $\\{a, b\\}$', 480, 510, { cls: 'small' }); } },
      { say: '서로 다른 원소에 서로 다른 값이 대응하면 일대일함수, 여기에 치역과 공역이 같으면 일대일대응이에요.',
        run: S => { S.clear(); S.title('t', '일대일대응'); S.rect('x', 200, 150, 160, 260, { color: 'b', rx: 80, fo: 0 }); S.rect('y', 600, 150, 160, 260, { color: 'g', rx: 80, fo: 0 }); [1, 2, 3].forEach((v, i) => S.label('xv' + i, v, 280, 215 + i * 75, { big: true })); ['a', 'b', 'c'].forEach((v, i) => S.label('yv' + i, v, 680, 215 + i * 75, { big: true })); [[0, 2], [1, 0], [2, 1]].forEach(([i, j], k) => S.line('ar' + k, 300, 209 + i * 75, 660, 209 + j * 75, { color: 'y', arrow: true })); S.txt('r', '빠짐없이, 겹치지 않게 짝 → 일대일대응', 480, 470, { color: 'y' }); } },
      { say: '합성함수 $(g\\circ f)(x)=g(f(x))$는 $f$를 먼저, 그다음 $g$를 적용해요. 일반적으로 $g\\circ f\\ne f\\circ g$예요.',
        voice: '합성함수 g 합성 f 엑스는 g 괄호 f 엑스예요. f를 먼저, 그다음 g를 적용해요. 일반적으로 g 합성 f와 f 합성 g는 달라요.',
        run: S => { S.clear(); S.title('t', '합성함수'); S.rect('m1', 140, 220, 160, 100, { fill: 'b', rx: 18 }); S.label('f', 'f', 220, 280, { big: true }); S.rect('m2', 520, 220, 160, 100, { fill: 'g', rx: 18 }); S.label('g', 'g', 600, 280, { big: true }); S.tex('x', 'x', 80, 270, { size: 36 }); S.line('a1', 100, 270, 135, 270, { color: 'w', arrow: true }); S.line('a2', 305, 270, 515, 270, { color: 'w', arrow: true }); S.tex('fx', 'f(x)', 410, 240, { size: 28, color: 'b' }); S.line('a3', 685, 270, 760, 270, { color: 'w', arrow: true }); S.tex('gfx', 'g(f(x))', 840, 270, { size: 32, color: 'y' }); S.tex('e', '(g\\circ f)(x)=g(f(x))', 480, 420, { size: 38, color: 'y' }); } },
      { say: '일대일대응 $f$에 대하여 $y=f(x)$를 $x=f^{-1}(y)$로 거꾸로 되돌리는 함수가 역함수예요. 구할 때는 $x$와 $y$를 바꾸고 $y$에 대해 풀어요.',
        voice: '일대일대응 f에 대하여 거꾸로 되돌리는 함수가 역함수예요. 구할 때는 엑스와 와이를 바꾸고 와이에 대해 풀어요.',
        run: S => { S.clear(); S.title('t', '역함수 구하기'); S.tex('a', 'y=2x+4', 480, 160, { size: 40 }); S.txt('b', '$x$와 $y$를 바꾸면', 480, 230, { cls: 'small' }); S.tex('c', 'x=2y+4 \\Rightarrow y=\\frac12x-2', 480, 300, { size: 38, color: 'b' }); S.tex('d', 'f^{-1}(x)=\\frac12x-2', 480, 390, { size: 40, color: 'y' }); } },
      { say: '함수와 역함수의 그래프는 직선 $y=x$에 대하여 대칭이에요.',
        run: S => { S.clear(); S.title('t', 'y=x 대칭', 480, 50); S.axes('g', { x: 480, y: 300, w: 420, h: 420, xr: [-6, 6], yr: [-6, 6], ticks: false }); S.plot('yx', 'g', x => x, { color: 'm', dash: '6 6', w: 2 }); S.plot('f', 'g', x => 2 * x + 4, { color: 'b' }); S.plot('fi', 'g', x => x / 2 - 2, { color: 'y' }); S.txt('l1', '$y=f(x)$', 300, 120, { color: 'b' }); S.txt('l2', '$y=f^{-1}(x)$', 790, 330, { color: 'y' }); } }
    ],
    lab: {
      intro: '$X=\\{1,2,3\\}$에서 $Y=\\{a,b,c\\}$로 가는 함수 $f$를 직접 만들어요. 각 $x$에 대응할 값을 골라 보세요.',
      mount(A) {
        const f = { 1: 'a', 2: 'a', 3: 'b' };
        const svg = A.svgEl('svg', { viewBox: '0 0 520 360', width: 520, height: 360 }, A.stage);
        const draw = () => {
          const ys = ['a', 'b', 'c'];
          let h = `<rect x="60" y="30" width="130" height="300" rx="65" fill="none" stroke="#2E86DE" stroke-width="3"/><rect x="330" y="30" width="130" height="300" rx="65" fill="none" stroke="#1EA672" stroke-width="3"/><text x="125" y="356" text-anchor="middle" class="lab-big" fill="#2E86DE">X</text><text x="395" y="356" text-anchor="middle" class="lab-big" fill="#1EA672">Y</text><defs><marker id="m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#E8A20C"/></marker></defs>`;
          [1, 2, 3].forEach((x, i) => { const y1 = 90 + i * 90, j = ys.indexOf(f[x]), y2 = 90 + j * 90; h += `<line x1="145" y1="${y1}" x2="370" y2="${y2}" stroke="#E8A20C" stroke-width="3" marker-end="url(#m)"/><text x="115" y="${y1 + 8}" text-anchor="middle" class="lab-big">${x}</text>`; });
          ys.forEach((y, j) => (h += `<text x="400" y="${98 + j * 90}" text-anchor="middle" class="lab-big">${y}</text>`));
          svg.innerHTML = h;
          const vals = [f[1], f[2], f[3]], range = new Set(vals);
          const kind = range.size === 3 ? '일대일대응 (역함수가 있어요)' : range.size === 1 ? '상수함수' : '함수 (일대일대응은 아님)';
          A.setBar(A.M(`치역 $\\{${[...range].sort().join(',')}\\}$ · **${kind}**`));
          const inv = range.size === 3 ? ys.map(y => [1, 2, 3].find(x => f[x] === y)) : null;
          A.read(inv ? A.M(`역함수: $f^{-1}(a)=${inv[0]}$, $f^{-1}(b)=${inv[1]}$, $f^{-1}(c)=${inv[2]}$`) : '일대일대응이 아니면 역함수가 없어요.');
          A.check({ n: range.size, vals: vals.join('') });
        };
        [1, 2, 3].forEach(x => A.choice(`$f(${x})$`, [['a', '$a$'], ['b', '$b$'], ['c', '$c$']], f[x], v => { f[x] = v; draw(); }));
        A.missions([
          { t: '상수함수를 만들어 보세요.', ok: s => s.n === 1 },
          { t: '일대일대응을 만들어 보세요.', ok: s => s.n === 3 },
          { t: '$f(1)=c$, $f^{-1}(a)=3$인 일대일대응을 만들어 보세요.', ok: s => s.vals === 'cba' }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.nz(-3, 3), b = R.int(-4, 4), c = R.nz(-3, 3), d = R.int(-4, 4), x = R.int(-2, 2); const fx = a * x + b, gfx = c * fx + d, gx = c * x + d, fgx = a * gx + b; return R.mc(`${gfx}`, [`${fgx}`, `${fx}`, `${gfx + 1}`], `$f(${x})=${fx}$, $g(${fx})=${gfx}$`, `$f(x)=${poly([a, b])}$, $g(x)=${poly([c, d])}$일 때 $(g\\circ f)(${x})$의 값은?`); },
      R => { const a = R.pick([2, 3, -2, 1, -1, 4]), b = R.int(-6, 6); return R.mc(`$f^{-1}(x)=${a === 1 ? poly([1, -b]) : a === -1 ? poly([-1, b]) : '\\frac{1}{' + a + '}x' + (b ? (-b / a > 0 ? '+' : '-') + frac(Math.abs(b), Math.abs(a)) : '')}$`.replace('\\frac{1}{-', '-\\frac{1}{'), [`$f^{-1}(x)=${poly([a, -b])}$`, `$f^{-1}(x)=${poly([-a, b])}$`, `$f^{-1}(x)=${poly([b, a])}$`], '$x$와 $y$를 바꾸고 $y$에 대해 풀어요.', `$f(x)=${poly([a, b])}$의 역함수는?`); },
      R => { const a = R.pick([2, 3, 4, -2, -3]), b = R.int(-5, 5), k = R.int(-6, 6); const x = (k - b) / a; if (!Number.isInteger(x)) return null; return R.mc(`${x}`, [`${a * k + b}`, `${-x}`, `${x + 1}`], `$f^{-1}(${k})=t \\Leftrightarrow f(t)=${k}$`, `$f(x)=${poly([a, b])}$일 때 $f^{-1}(${k})$의 값은?`); },
      R => R.mc('직선 $y=x$', ['$x$축', '$y$축', '원점'], '역함수는 $x$와 $y$를 바꾼 것이니까요.', '함수 $y=f(x)$의 그래프와 역함수 $y=f^{-1}(x)$의 그래프는 무엇에 대하여 대칭일까요?')
    ],
    summary: ['함수: $X$의 각 원소에 $Y$의 원소가 오직 하나 대응 / 정의역·공역·치역', '일대일함수: $x_1\\ne x_2 \\Rightarrow f(x_1)\\ne f(x_2)$, 일대일대응: 일대일 + 치역 = 공역', '$(g\\circ f)(x)=g(f(x))$, 일반적으로 $g\\circ f\\ne f\\circ g$', '역함수: 일대일대응일 때만, $x$와 $y$를 바꿔 $y$에 대해 풀기', '$y=f(x)$와 $y=f^{-1}(x)$는 $y=x$에 대하여 대칭']
  });

  /* ───────── 8. 유리함수 ───────── */
  U.push({
    id: 'm2-8', part: P3, t: '유리함수', lead: '쌍곡선과 점근선.',
    video: [
      { say: '분수 꼴의 식을 유리식이라 하고, $y=\\frac{k}{x}$처럼 $y$가 $x$의 유리식인 함수를 유리함수라고 해요. 분모가 $0$이 되는 $x$는 정의역에서 빠져요.',
        run: S => { S.title('t', '유리함수 y = k/x', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-6, 6], yr: [-6, 6] }); S.plot('p', 'g', x => 2 / x, { color: 'b' }); S.tex('f', 'y=\\frac{2}{x}', 790, 160, { size: 40, color: 'y' }); S.txt('a', '$x\\ne0$', 790, 250, { cls: 'small' }); } },
      { say: '$y=\\frac{k}{x}$의 그래프는 $x$축과 $y$축에 한없이 가까워져요. 이런 직선을 점근선이라고 해요. $k>0$이면 1, 3사분면, $k<0$이면 2, 4사분면에 그려져요.',
        run: S => { S.clear(); S.title('t', '점근선과 k의 부호', 480, 50); S.axes('g1', { x: 250, y: 290, w: 320, h: 320, xr: [-5, 5], yr: [-5, 5], ticks: false }); S.plot('a', 'g1', x => 2 / x, { color: 'b' }); S.txt('l1', '$k>0$: 1, 3사분면', 250, 490, { color: 'b' }); S.axes('g2', { x: 710, y: 290, w: 320, h: 320, xr: [-5, 5], yr: [-5, 5], ticks: false }); S.plot('b', 'g2', x => -2 / x, { color: 'r' }); S.txt('l2', '$k<0$: 2, 4사분면', 710, 490, { color: 'r' }); } },
      { say: '$y=\\frac{k}{x-p}+q$는 $y=\\frac{k}{x}$를 $x$축 방향으로 $p$, $y$축 방향으로 $q$만큼 평행이동한 그래프예요. 점근선은 $x=p$, $y=q$예요.',
        run: S => { S.clear(); S.title('t', '평행이동', 480, 50); const g = S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-4, 8], yr: [-4, 8] }); S.plot('p0', 'g', x => 2 / x, { color: 'm', w: 2, dash: '6 6' }); S.line('v', g.X(2), g.Y(-4), g.X(2), g.Y(8), { color: 'r', dash: '6 6', w: 2 }); S.line('h', g.X(-4), g.Y(1), g.X(8), g.Y(1), { color: 'r', dash: '6 6', w: 2 }); S.plot('p', 'g', x => 2 / (x - 2) + 1, { color: 'y' }); S.tex('f', 'y=\\frac{2}{x-2}+1', 790, 150, { size: 32, color: 'y' }); S.txt('a', '점근선 $x=2$, $y=1$', 790, 240, { color: 'r' }); } },
      { say: '$y=\\frac{ax+b}{cx+d}$ 꼴은 나눗셈으로 $y=\\frac{k}{x-p}+q$ 꼴로 바꿔요. 예를 들어 $\\frac{x+1}{x-1}=\\frac{2}{x-1}+1$이에요.',
        run: S => { S.clear(); S.title('t', '표준형으로 바꾸기'); S.tex('a', 'y=\\frac{x+1}{x-1}=\\frac{(x-1)+2}{x-1}', 480, 200, { size: 40 }); S.tex('b', '=\\frac{2}{x-1}+1', 480, 300, { size: 44, color: 'y' }); S.txt('c', '점근선 $x=1$, $y=1$', 480, 400, { color: 'b' }); } }
    ],
    lab: {
      intro: '$y=\\frac{k}{x-p}+q$의 $k$, $p$, $q$를 바꿔 보세요. 빨간 점선이 점근선이에요.',
      mount(A) {
        let k = 2, pp = 0, q = 0;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-7, 7], yr: [-7, 7] });
        const v = A.svgEl('line', { stroke: '#E8603C', 'stroke-dasharray': '7 6', 'stroke-width': 2 }, p.g), h = A.svgEl('line', { stroke: '#E8603C', 'stroke-dasharray': '7 6', 'stroke-width': 2 }, p.g);
        const c1 = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g), c2 = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const draw = () => {
          const f = x => k / (x - pp) + q;
          c1.setAttribute('d', p.path(f, -7, pp - 0.01)); c2.setAttribute('d', p.path(f, pp + 0.01, 7));
          v.setAttribute('x1', p.X(pp)); v.setAttribute('x2', p.X(pp)); v.setAttribute('y1', p.Y(-7)); v.setAttribute('y2', p.Y(7));
          h.setAttribute('x1', p.X(-7)); h.setAttribute('x2', p.X(7)); h.setAttribute('y1', p.Y(q)); h.setAttribute('y2', p.Y(q));
          const den = pp ? `x${pp > 0 ? '-' : '+'}${Math.abs(pp)}` : 'x';
          A.setBar(A.M(`$y=\\frac{${k}}{${den}}${q ? (q > 0 ? '+' : '') + q : ''}$ · 점근선 $x=${pp}$, $y=${q}$ · 정의역 $x\\ne${pp}$, 치역 $y\\ne${q}$`));
          A.check({ k, pp, q, origin: Math.abs(k / (0 - pp) + q) < 1e-9 && pp !== 0 });
        };
        A.slider('$k$', -6, 6, 1, k, val => { k = val || 1; draw(); }, val => val || '1');
        A.slider('$p$', -4, 4, 1, pp, val => { pp = val; draw(); });
        A.slider('$q$', -4, 4, 1, q, val => { q = val; draw(); });
        A.missions([
          { t: '점근선이 $x=2$, $y=1$이 되게 해 보세요.', ok: s => s.pp === 2 && s.q === 1 },
          { t: '그래프가 2, 4사분면 쪽으로 그려지게($k<0$) 해 보세요.', ok: s => s.k < 0 },
          { t: '그래프가 원점을 지나게 해 보세요.', ok: s => s.origin }
        ]);
        draw();
      }
    },
    gen: [
      R => { const k = R.nz(-5, 5), pp = R.nz(-4, 4), q = R.int(-4, 4); return R.mc(`$x=${pp},\\ y=${q}$`, [`$x=${-pp},\\ y=${q}$`, `$x=${q},\\ y=${pp}$`, `$x=${pp},\\ y=${k}$`, `$x=${pp},\\ y=${q + 1}$`, `$x=${-pp},\\ y=${-q}$`], '$y=\\frac{k}{x-p}+q$의 점근선은 $x=p$, $y=q$', `$y=\\frac{${k}}{x${pp > 0 ? '-' : '+'}${Math.abs(pp)}}${q ? (q > 0 ? '+' : '') + q : ''}$의 점근선은?`); },
      R => { const pp = R.nz(-4, 4), k = R.nz(-4, 4); const a = 1, b = k - pp; return R.mc(`$x=${pp},\\ y=1$`, [`$x=${-pp},\\ y=1$`, `$x=${pp},\\ y=${k}$`, `$x=1,\\ y=${pp}$`, `$x=${pp},\\ y=-1$`, `$x=${pp},\\ y=0$`], `$\\frac{x${b >= 0 ? '+' : ''}${b}}{x${-pp >= 0 ? '+' : ''}${-pp}}=\\frac{${k}}{x${-pp >= 0 ? '+' : ''}${-pp}}+1$`, `$y=\\frac{x${b >= 0 ? '+' : ''}${b}}{x${-pp >= 0 ? '+' : ''}${-pp}}$의 점근선은?`.replace(/\+0\}/g, '}')); void a; },
      R => { const k = R.nz(-5, 5); const ans = k > 0 ? '제1, 3사분면' : '제2, 4사분면'; return R.mc(ans, ['제1, 3사분면', '제2, 4사분면', '제1, 2사분면', '제3, 4사분면'].filter(x => x !== ans), '$k>0$이면 1, 3사분면, $k<0$이면 2, 4사분면', `$y=\\frac{${k}}{x}$의 그래프가 지나는 사분면은?`); }
    ],
    summary: ['$y=\\frac kx$: 점근선 $x=0$, $y=0$ / $k>0$ 1·3사분면, $k<0$ 2·4사분면', '$y=\\frac{k}{x-p}+q$: $y=\\frac kx$를 $(p,q)$만큼 평행이동, 점근선 $x=p$, $y=q$', '정의역 $x\\ne p$, 치역 $y\\ne q$', '$y=\\frac{ax+b}{cx+d}$는 나눗셈으로 표준형으로']
  });

  /* ───────── 9. 무리함수 ───────── */
  U.push({
    id: 'm2-9', part: P3, t: '무리함수', lead: '근호 안이 $0$ 이상인 곳에서만 그려지는 그래프.',
    video: [
      { say: '$y=\\sqrt{x}$처럼 $y$가 $x$에 대한 무리식인 함수를 무리함수라고 해요. 근호 안이 $0$ 이상이어야 하니까 정의역은 $x\\ge0$이에요.',
        run: S => { S.title('t', '무리함수 y = √x', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-2, 9], yr: [-2, 9] }); S.plot('p', 'g', x => Math.sqrt(x), { color: 'b', from: 0 }); [0, 1, 4, 9].forEach((v, i) => v <= 8 && S.dot('d' + i, 'g', v, Math.sqrt(v), { label: `(${v}, ${Math.sqrt(v)})`, r: 6 })); S.txt('a', '정의역 $x\\ge0$, 치역 $y\\ge0$', 790, 160, { color: 'y' }); } },
      { say: '$y=\\sqrt{ax}$의 그래프는 $a>0$이면 오른쪽, $a<0$이면 왼쪽으로 뻗어요. 앞에 $-$가 붙은 $y=-\\sqrt{ax}$는 $x$축에 대하여 대칭이에요.',
        run: S => { S.clear(); S.title('t', '네 방향', 480, 50); const g = S.axes('g', { x: 480, y: 300, w: 440, h: 420, xr: [-6, 6], yr: [-4, 4] }); S.plot('a', 'g', x => Math.sqrt(x), { color: 'b', from: 0 }); S.plot('b', 'g', x => Math.sqrt(-x), { color: 'g', to: 0 }); S.plot('c', 'g', x => -Math.sqrt(x), { color: 'r', from: 0 }); S.plot('d', 'g', x => -Math.sqrt(-x), { color: 'y', to: 0 }); S.label('la', 'y=√x', g.X(4.6), g.Y(2.5), { color: 'b', big: true }); S.label('lb', 'y=√(−x)', g.X(-4.6), g.Y(2.5), { color: 'g', big: true }); S.label('lc', 'y=−√x', g.X(4.6), g.Y(-2.5), { color: 'r', big: true }); S.label('ld', 'y=−√(−x)', g.X(-4.6), g.Y(-2.5), { color: 'y', big: true }); } },
      { say: '$y=\\sqrt{a(x-p)}+q$는 $y=\\sqrt{ax}$를 $(p, q)$만큼 평행이동한 그래프예요. 시작점이 $(p, q)$가 돼요.',
        run: S => { S.clear(); S.title('t', '평행이동 — 시작점 (p, q)', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-3, 8], yr: [-3, 8] }); S.plot('p0', 'g', x => Math.sqrt(x), { color: 'm', w: 2, dash: '6 6', from: 0 }); S.plot('p', 'g', x => Math.sqrt(x - 2) + 1, { color: 'y', from: 2 }); S.dot('s', 'g', 2, 1, { label: '(2, 1)' }); S.tex('f', 'y=\\sqrt{x-2}+1', 790, 160, { size: 32, color: 'y' }); S.txt('a', '정의역 $x\\ge2$, 치역 $y\\ge1$', 790, 250, { cls: 'small' }); } },
      { say: '$y=\\sqrt{ax+b}+c$ 꼴은 $y=\\sqrt{a\\left(x+\\frac{b}{a}\\right)}+c$로 묶어서 시작점을 찾아요. 예를 들어 $y=\\sqrt{2x-4}+3=\\sqrt{2(x-2)}+3$의 시작점은 $(2, 3)$이에요.',
        run: S => { S.clear(); S.title('t', '묶어서 시작점 찾기'); S.tex('a', 'y=\\sqrt{2x-4}+3', 480, 200, { size: 40 }); S.tex('b', '=\\sqrt{2(x-2)}+3', 480, 290, { size: 40, color: 'b' }); S.txt('c', '시작점 $(2, 3)$ · 정의역 $x\\ge2$ · 치역 $y\\ge3$', 480, 390, { color: 'y' }); } }
    ],
    lab: {
      intro: '$y=s\\sqrt{a(x-p)}+q$에서 부호 $s$, $a$, $p$, $q$를 바꿔 보세요. 노란 점이 그래프의 시작점이에요.',
      mount(A) {
        let s = 1, a = 1, pp = 0, q = 0;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-7, 7], yr: [-7, 7] });
        const cv = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const st = A.svgEl('circle', { r: 8, fill: '#F2A20C' }, p.g);
        const draw = () => {
          const f = x => s * Math.sqrt(a * (x - pp)) + q;
          cv.setAttribute('d', a > 0 ? p.path(f, pp, 7) : p.path(f, -7, pp));
          st.setAttribute('cx', p.X(pp)); st.setAttribute('cy', p.Y(q));
          const inner = pp ? `${a === 1 ? '' : a === -1 ? '-' : a}(x${pp > 0 ? '-' : '+'}${Math.abs(pp)})` : `${a === 1 ? '' : a === -1 ? '-' : a}x`;
          const dom = a > 0 ? `x\\ge${pp}` : `x\\le${pp}`, rng = s > 0 ? `y\\ge${q}` : `y\\le${q}`;
          A.setBar(A.M(`$y=${s < 0 ? '-' : ''}\\sqrt{${inner}}${q ? (q > 0 ? '+' : '') + q : ''}$ · 정의역 $${dom}$ · 치역 $${rng}$`));
          A.check({ s, a, pp, q, dom, rng });
        };
        A.choice('앞의 부호 $s$', [['1', '$+$'], ['-1', '$-$']], '1', v => { s = +v; draw(); });
        A.choice('$a$', [['-2', '$-2$'], ['-1', '$-1$'], ['1', '$1$'], ['2', '$2$']], '1', v => { a = +v; draw(); });
        A.slider('$p$', -5, 5, 1, pp, v => { pp = v; draw(); });
        A.slider('$q$', -5, 5, 1, q, v => { q = v; draw(); });
        A.missions([
          { t: '정의역이 $x\\ge2$가 되게 해 보세요.', ok: x => x.dom === 'x\\ge2' },
          { t: '치역이 $y\\le0$이 되게 해 보세요.', ok: x => x.rng === 'y\\le0' },
          { t: '시작점이 $(-1, 2)$이고 왼쪽 위로 뻗는 그래프를 만들어 보세요.', ok: x => x.pp === -1 && x.q === 2 && x.a < 0 && x.s > 0 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const pp = R.int(-4, 4), q = R.int(-4, 4), a = R.pick([1, 2, 3]); const inner = poly([a, -a * pp]); return R.mc(`정의역 $x\\ge${pp}$, 치역 $y\\ge${q}$`, [`정의역 $x\\ge${-pp}$, 치역 $y\\ge${q}$`, `정의역 $x\\ge${pp}$, 치역 $y\\le${q}$`, `정의역 $x\\le${pp}$, 치역 $y\\ge${q}$`], `$\\sqrt{${a === 1 ? '' : a}(x${pp > 0 ? '-' + pp : pp < 0 ? '+' + -pp : ''})}$로 묶으면 시작점 $(${pp},${q})$`, `$y=\\sqrt{${inner}}${q ? (q > 0 ? '+' : '') + q : ''}$의 정의역과 치역은?`); },
      R => { const pp = R.int(-4, 4), q = R.int(-4, 4); return R.mc(`$${pt(pp, q)}$`, [`$${pt(-pp, q)}$`, `$${pt(q, pp)}$`, `$${pt(pp, -q)}$`], '$y=\\sqrt{a(x-p)}+q$의 시작점은 $(p,q)$', `$y=-\\sqrt{x${pp > 0 ? '-' + pp : pp < 0 ? '+' + -pp : ''}}${q ? (q > 0 ? '+' : '') + q : ''}$의 그래프가 시작하는 점은?`); },
      R => R.mc('$x$축', ['$y$축', '원점', '직선 $y=x$'], '$y$의 부호만 바뀌었어요.', '$y=\\sqrt{x}$와 $y=-\\sqrt{x}$의 그래프는 무엇에 대하여 대칭일까요?')
    ],
    summary: ['$y=\\sqrt{ax}$: $a>0$이면 $x\\ge0$, $a<0$이면 $x\\le0$', '$y=-\\sqrt{ax}$는 $y=\\sqrt{ax}$를 $x$축 대칭', '$y=\\sqrt{a(x-p)}+q$: 시작점 $(p,q)$, 평행이동', '$y=\\sqrt{ax+b}+c$는 $a$로 묶어 시작점 찾기']
  });

  window.MATH2 = U;
})();
