/* 수학 실험실 — 단원 밖 고등 심화 교구 (대수 · 미적분Ⅰ · 확률과 통계) */
window.MATH_EXTRA = [
  { id: 'x-trig', g: 'x', field: '대수', icon: 'trig', t: '단위원과 삼각함수', d: '각을 돌려 $\\sin$·$\\cos$ 값을 읽고 그래프 그리기',
    lab: { intro: '단위원 위의 점 $P$를 돌려 보세요. $P$의 $y$좌표가 $\\sin\\theta$, $x$좌표가 $\\cos\\theta$예요. 오른쪽에 $y=\\sin\\theta$ 그래프가 그려져요.',
      mount(A) {
        const svg = A.svgEl('svg', { viewBox: '0 0 760 320', width: 760, height: 320 }, A.stage);
        const cx = 150, cy = 160, r = 110, gx = 300, gw = 430, gy = 160;
        const E = (t, a, p) => A.svgEl(t, a, p || svg);
        E('line', { x1: 20, y1: cy, x2: 280, y2: cy, class: 'lab-axis' }); E('line', { x1: cx, y1: 30, x2: cx, y2: 290, class: 'lab-axis' });
        E('circle', { cx, cy, r, fill: 'none', stroke: 'var(--faint)', 'stroke-width': 2 });
        E('line', { x1: gx, y1: gy, x2: gx + gw, y2: gy, class: 'lab-axis' }); E('line', { x1: gx, y1: 40, x2: gx, y2: 280, class: 'lab-axis' });
        [90, 180, 270, 360].forEach(d => { E('line', { x1: gx + gw * d / 360, y1: 40, x2: gx + gw * d / 360, y2: 280, class: 'lab-grid' }); E('text', { x: gx + gw * d / 360, y: gy + 18, 'text-anchor': 'middle', class: 'lab-tick' }).textContent = d + '°'; });
        [1, -1].forEach(v => { E('line', { x1: gx, y1: gy - r * v, x2: gx + gw, y2: gy - r * v, class: 'lab-grid' }); E('text', { x: gx - 6, y: gy - r * v + 4, 'text-anchor': 'end', class: 'lab-tick' }).textContent = v; });
        const ghost = E('path', { fill: 'none', stroke: 'var(--t2)', 'stroke-width': 2, 'stroke-opacity': .25, d: Array.from({ length: 181 }, (_, i) => (i ? 'L' : 'M') + (gx + gw * i / 180) + ' ' + (gy - r * Math.sin(i * Math.PI / 90))).join('') });
        const trace = E('path', { fill: 'none', stroke: 'var(--t2)', 'stroke-width': 3 });
        const arc = E('path', { fill: 'none', stroke: 'var(--t3)', 'stroke-width': 3 });
        const rad = E('line', { stroke: 'var(--ink)', 'stroke-width': 2.5 });
        const sinL = E('line', { stroke: 'var(--t1)', 'stroke-width': 4 }), cosL = E('line', { stroke: 'var(--ok)', 'stroke-width': 4 });
        const link = E('line', { stroke: 'var(--t1)', 'stroke-width': 1.5, 'stroke-dasharray': '4 5' });
        const gdot = E('circle', { r: 6, fill: 'var(--t1)' });
        const P = E('circle', { r: 10, fill: 'var(--t3)' });
        const lab = E('text', { class: 'lab-big', 'font-size': 18 });
        let th = 30;
        const sl = A.slider('각 $\\theta$ (도)', 0, 360, 5, th, v => { th = v; draw(); });
        A.drag(P, { ix: x => x, iy: y => y, xr: [-1e4, 1e4], yr: [-1e4, 1e4] }, (x, y) => { let d = Math.round(Math.atan2(cy - y, x - cx) * 180 / Math.PI / 5) * 5; if (d < 0) d += 360; th = d; sl.set(d); draw(); }, { snap: 0 });
        function draw() {
          const t = th * Math.PI / 180, px = cx + r * Math.cos(t), py = cy - r * Math.sin(t);
          rad.setAttribute('x1', cx); rad.setAttribute('y1', cy); rad.setAttribute('x2', px); rad.setAttribute('y2', py);
          P.setAttribute('cx', px); P.setAttribute('cy', py);
          sinL.setAttribute('x1', px); sinL.setAttribute('x2', px); sinL.setAttribute('y1', cy); sinL.setAttribute('y2', py);
          cosL.setAttribute('x1', cx); cosL.setAttribute('x2', px); cosL.setAttribute('y1', cy); cosL.setAttribute('y2', cy);
          arc.setAttribute('d', th ? `M${cx + 28} ${cy} A28 28 0 ${th > 180 ? 1 : 0} 0 ${cx + 28 * Math.cos(t)} ${cy - 28 * Math.sin(t)}` : '');
          const g = gx + gw * th / 360;
          link.setAttribute('x1', px); link.setAttribute('y1', py); link.setAttribute('x2', g); link.setAttribute('y2', py);
          gdot.setAttribute('cx', g); gdot.setAttribute('cy', py);
          trace.setAttribute('d', Array.from({ length: Math.max(1, th) + 1 }, (_, i) => (i ? 'L' : 'M') + (gx + gw * i / 360) + ' ' + (gy - r * Math.sin(i * Math.PI / 180))).join(''));
          lab.setAttribute('x', 20); lab.setAttribute('y', 26); lab.textContent = `θ = ${th}°`;
          const s = A.num(Math.sin(t), 3), c = A.num(Math.cos(t), 3), q = th % 90 === 0 ? '축 위' : th < 90 ? '1사분면' : th < 180 ? '2사분면' : th < 270 ? '3사분면' : '4사분면';
          A.read(A.M(`$\\sin ${th}^\\circ \\approx ${s}$ · $\\cos ${th}^\\circ \\approx ${c}$` + (Math.abs(c) > 1e-9 ? ` · $\\tan ${th}^\\circ \\approx ${A.num(Math.tan(t), 3)}$` : '')) + '<br>' + A.M(`점 $P$는 **${q}** · $\\sin^2\\theta+\\cos^2\\theta = 1$`));
          A.setBar(A.M(`$P(\\cos\\theta,\\ \\sin\\theta) = (${c},\\ ${s})$`));
          A.check({ th, s, c });
        }
        A.missions([
          { t: '$\\sin\\theta = 1$ 이 되는 각을 찾아보세요.', ok: s => s.th === 90 },
          { t: '$\\cos\\theta = -1$ 이 되는 각을 찾아보세요.', ok: s => s.th === 180 },
          { t: '$\\sin\\theta<0$ 이고 $\\cos\\theta>0$ 인 각을 만들어 보세요.', ok: s => s.s < 0 && s.c > 0 },
          { t: '$\\sin\\theta=\\cos\\theta$ 인 각을 두 개 찾아보세요. (하나만 찾아도 돼요)', ok: s => s.th === 45 || s.th === 225 }
        ]);
        draw();
      } } },

  { id: 'x-explog', g: 'x', field: '대수', icon: 'exp', t: '지수함수와 로그함수', d: '밑 $a$를 바꾸며 $y=a^x$와 $y=\\log_a x$가 $y=x$에 대칭인 모습',
    lab: { intro: '밑 $a$를 바꿔 보세요. 파란 곡선 $y=a^x$와 주황 곡선 $y=\\log_a x$는 직선 $y=x$에 대하여 대칭이에요.',
      mount(A) {
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-4, 6], yr: [-4, 6] });
        const E = (t, a) => A.svgEl(t, a, p.g);
        E('path', { d: p.path(x => x), stroke: 'var(--faint)', 'stroke-width': 2, 'stroke-dasharray': '6 6', fill: 'none' });
        const f = E('path', { stroke: 'var(--t2)', 'stroke-width': 3.5, fill: 'none' }), g = E('path', { stroke: 'var(--t3)', 'stroke-width': 3.5, fill: 'none' });
        const d1 = E('circle', { r: 6, fill: 'var(--t2)' }), d2 = E('circle', { r: 6, fill: 'var(--t3)' });
        let a = 2;
        A.slider('밑 $a$', 0.2, 4, 0.1, a, v => { a = Math.abs(v - 1) < 0.05 ? 1.1 : v; draw(); }, v => (Math.abs(v - 1) < 0.05 ? '1.1' : (+v).toFixed(1)));
        function draw() {
          f.setAttribute('d', p.path(x => Math.pow(a, x)));
          g.setAttribute('d', p.path(x => (x > 0 ? Math.log(x) / Math.log(a) : NaN), 0.001, 6));
          d1.setAttribute('cx', p.X(0)); d1.setAttribute('cy', p.Y(1)); d2.setAttribute('cx', p.X(1)); d2.setAttribute('cy', p.Y(0));
          const inc = a > 1;
          A.read(A.M(`$a = ${A.num(a, 1)}$ → ${inc ? '**증가**' : '**감소**'}함수` ) + '<br>' + A.M(`$y=a^x$ 는 점 $(0,1)$, $y=\\log_a x$ 는 점 $(1,0)$을 지나요`));
          A.setBar(A.M(`$y=${A.num(a, 1)}^x \\ \\leftrightarrow\\ y=\\log_{${A.num(a, 1)}} x$ (역함수)`));
          A.check({ a });
        }
        A.missions([
          { t: '$a>1$ 일 때 두 그래프가 모두 증가하는지 보세요. ($a\\ge 2$로 만들기)', ok: s => s.a >= 2 },
          { t: '$0<a<1$ 로 바꿔 두 그래프가 감소하는 모습을 보세요.', ok: s => s.a < 1 },
          { t: '$a=3$ 으로 만들어 보세요.', ok: s => Math.abs(s.a - 3) < 0.05 }
        ]);
        draw();
      } } },

  { id: 'x-seq', g: 'x', field: '대수', icon: 'seq', t: '등차수열과 등비수열', d: '첫째항·공차·공비를 바꾸며 막대로 보는 수열과 합',
    lab: { intro: '등차수열은 같은 수를 **더하고**, 등비수열은 같은 수를 **곱해요**. 막대 높이가 각 항이에요.',
      mount(A) {
        const svg = A.svgEl('svg', { viewBox: '0 0 560 400', width: 560, height: 400 }, A.stage);
        const g = A.svgEl('g', {}, svg);
        let kind = 'a', a1 = 2, d = 3, r = 2, n = 8;
        A.choice('수열', [['a', '등차수열'], ['g', '등비수열']], 'a', v => { kind = v; draw(); });
        A.slider('첫째항 $a_1$', -5, 5, 1, a1, v => { a1 = v; draw(); });
        A.slider('공차 $d$ (등차)', -4, 4, 1, d, v => { d = v; draw(); });
        A.slider('공비 $r$ (등비)', -3, 3, 0.5, r, v => { r = v; draw(); });
        A.slider('항의 개수 $n$', 3, 10, 1, n, v => { n = v; draw(); });
        function draw() {
          const t = Array.from({ length: n }, (_, k) => (kind === 'a' ? a1 + k * d : a1 * Math.pow(r, k)));
          const mx = Math.max(1, ...t.map(Math.abs));
          const base = 200, h = 160, bw = 480 / n;
          g.innerHTML = '';
          A.svgEl('line', { x1: 30, y1: base, x2: 540, y2: base, class: 'lab-axis' }, g);
          t.forEach((v, k) => {
            const x = 40 + k * bw, bh = (v / mx) * h;
            A.svgEl('rect', { x: x + 4, y: v >= 0 ? base - bh : base, width: bw - 8, height: Math.abs(bh), rx: 4, fill: v >= 0 ? 'var(--t2)' : 'var(--bad)', 'fill-opacity': .8 }, g);
            A.svgEl('text', { x: x + bw / 2, y: v >= 0 ? base - bh - 6 : base - bh + 16, 'text-anchor': 'middle', class: 'lab-tick', 'font-weight': 700 }, g).textContent = A.num(v, 2);
            A.svgEl('text', { x: x + bw / 2, y: base + (v >= 0 ? 18 : -8), 'text-anchor': 'middle', class: 'lab-tick' }, g).textContent = 'a' + (k + 1);
          });
          const S = t.reduce((s, v) => s + v, 0);
          const gen = kind === 'a' ? `a_n = ${a1} ${d < 0 ? '-' : '+'} (n-1)\\times ${Math.abs(d)}` : `a_n = ${a1}\\times (${r})^{n-1}`;
          A.read(A.M(`$${gen}$`) + '<br>' + A.M(`$S_{${n}} = ${A.num(S, 2)}$` + (kind === 'a' ? ` · 공식 $\\frac{n(a_1+a_n)}{2} = \\frac{${n}(${a1}+${A.num(t[n - 1])})}{2}$` : '')));
          A.setBar(A.M(t.map(v => A.num(v, 2)).join(', ')));
          A.check({ kind, a1, d, r, n, t, S });
        }
        A.missions([
          { t: '등차수열로 $a_5 = 14$ 가 되게 만들어 보세요.', ok: s => s.kind === 'a' && s.n >= 5 && s.t[4] === 14 },
          { t: '등비수열에서 부호가 번갈아 바뀌게 만들어 보세요.', ok: s => s.kind === 'g' && s.r < 0 && s.a1 !== 0 },
          { t: '등비수열로 $a_4 = 24$ 를 만들어 보세요.', ok: s => s.kind === 'g' && s.n >= 4 && Math.abs(s.t[3] - 24) < 1e-9 }
        ]);
        draw();
      } } },

  { id: 'x-integral', g: 'x', field: '미적분', icon: 'integral', t: '정적분과 넓이 (구분구적법)', d: '직사각형 $n$개로 넓이를 어림하고 정적분과 비교',
    lab: { intro: '곡선 $y=x^2$ 아래 넓이($0\\le x\\le2$)를 직사각형으로 채워 보세요. $n$을 키울수록 정적분 값 $\\frac{8}{3}$에 가까워져요.',
      mount(A) {
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 460, xr: [-0.4, 2.6], yr: [-0.5, 4.5], step: 0.5, label: 2 });
        const rects = A.svgEl('g', {}, p.g);
        A.svgEl('path', { d: p.path(x => x * x, -0.3, 2.3), stroke: 'var(--t1)', 'stroke-width': 3.5, fill: 'none' }, p.g);
        let n = 4, mode = 'r';
        A.slider('직사각형 개수 $n$', 1, 60, 1, n, v => { n = v; draw(); });
        A.choice('높이를 잡는 곳', [['l', '왼쪽 끝'], ['m', '가운데'], ['r', '오른쪽 끝']], 'r', v => { mode = v; draw(); });
        function draw() {
          rects.innerHTML = ''; const w = 2 / n; let s = 0;
          for (let k = 0; k < n; k++) {
            const x = mode === 'l' ? k * w : mode === 'm' ? (k + 0.5) * w : (k + 1) * w, h = x * x; s += h * w;
            A.svgEl('rect', { x: p.X(k * w), y: p.Y(h), width: p.X(w) - p.X(0), height: p.Y(0) - p.Y(h), fill: 'var(--t2)', 'fill-opacity': .28, stroke: 'var(--t2)', 'stroke-width': n > 30 ? .5 : 1.5 }, rects);
          }
          const ex = 8 / 3, err = s - ex;
          A.read(A.M(`직사각형 넓이의 합 $\\approx ${A.num(s, 4)}$`) + '<br>' + A.M(`정적분 $\\int_0^2 x^2\\,dx = \\frac{8}{3} \\approx 2.6667$ · 차이 $${A.num(err, 4)}$`));
          A.setBar(A.M(`$\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^{n} f(x_k)\\,\\frac{2}{n} = \\frac{8}{3}$`));
          A.check({ n, mode, s, err });
        }
        A.missions([
          { t: '오른쪽 끝으로 잡으면 합이 실제 넓이보다 **큰지** 확인해 보세요. ($n\\ge4$)', ok: s => s.mode === 'r' && s.n >= 4 && s.err > 0 },
          { t: '왼쪽 끝으로 바꾸면 실제보다 작아져요.', ok: s => s.mode === 'l' && s.err < 0 },
          { t: '차이가 $0.05$보다 작아지게 $n$을 키워 보세요.', ok: s => Math.abs(s.err) < 0.05 }
        ]);
        draw();
      } } },

  { id: 'x-galton', g: 'x', field: '확률·통계', icon: 'galton', t: '갈톤 보드와 이항분포', d: '공을 떨어뜨려 이항분포가 종 모양이 되는 과정',
    lab: { intro: '공은 못을 만날 때마다 확률 $p$로 오른쪽, $1-p$로 왼쪽으로 가요. $n$층을 지나면 오른쪽으로 간 횟수 $X$는 이항분포 $B(n,p)$를 따라요.',
      mount(A) {
        const svg = A.svgEl('svg', { viewBox: '0 0 560 440', width: 560, height: 440 }, A.stage);
        const pegs = A.svgEl('g', {}, svg), bars = A.svgEl('g', {}, svg), curve = A.svgEl('path', { fill: 'none', stroke: 'var(--t3)', 'stroke-width': 2.5 }, svg), balls = A.svgEl('g', {}, svg);
        let n = 8, pr = 0.5, cnt = [], total = 0, timer = null;
        const reset = () => { cnt = Array(n + 1).fill(0); total = 0; balls.innerHTML = ''; draw(); };
        A.slider('층의 수 $n$', 4, 12, 1, n, v => { n = v; reset(); });
        A.slider('오른쪽으로 갈 확률 $p$', 0.1, 0.9, 0.1, pr, v => { pr = v; reset(); }, v => (+v).toFixed(1));
        A.button('공 1개', () => drop(1, true), true);
        A.button('공 100개', () => drop(100));
        A.button('비우기', reset);
        const comb = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return r; };
        const colX = k => 280 + (k - n / 2) * (440 / (n + 1));
        function drop(m, anim) {
          for (let i = 0; i < m; i++) { let k = 0; for (let j = 0; j < n; j++) if (Math.random() < pr) k++; cnt[k]++; total++; if (anim) animate(k); }
          draw();
        }
        function animate(k) {
          const b = A.svgEl('circle', { r: 6, fill: 'var(--t1)', cx: 280, cy: 20 }, balls);
          let j = 0, x = 280; const path = [];
          let kk = 0; const steps = Array.from({ length: n }, () => 0);
          for (let i = 0; i < k; i++) steps[i] = 1; for (let i = steps.length - 1; i > 0; i--) { const r = Math.floor(Math.random() * (i + 1)); [steps[i], steps[r]] = [steps[r], steps[i]]; }
          const step = () => { if (j >= n) { b.remove(); return; } x += (steps[j] ? 1 : -1) * (440 / (n + 1)) / 2; j++; b.setAttribute('cx', x); b.setAttribute('cy', 20 + j * (200 / n)); timer = setTimeout(step, 90); };
          step();
        }
        function draw() {
          pegs.innerHTML = '';
          for (let j = 0; j < n; j++) for (let i = 0; i <= j; i++) A.svgEl('circle', { cx: 280 + (i - j / 2) * (440 / (n + 1)), cy: 30 + j * (200 / n), r: 3.5, fill: 'var(--faint)' }, pegs);
          bars.innerHTML = '';
          const mx = Math.max(1, ...cnt), base = 420, H = 150;
          A.svgEl('line', { x1: 40, y1: base, x2: 520, y2: base, class: 'lab-axis' }, bars);
          cnt.forEach((c, k) => {
            const h = total ? (c / total) / Math.max(...cnt.map(v => v / Math.max(1, total)), 0.01) * H : 0;
            A.svgEl('rect', { x: colX(k) - 14, y: base - h, width: 28, height: h, rx: 3, fill: 'var(--t2)', 'fill-opacity': .7 }, bars);
            A.svgEl('text', { x: colX(k), y: base + 15, 'text-anchor': 'middle', class: 'lab-tick' }, bars).textContent = k;
          });
          const pk = cnt.map((_, k) => comb(n, k) * Math.pow(pr, k) * Math.pow(1 - pr, n - k)), pm = Math.max(...pk);
          const sc = total ? Math.max(...cnt.map(v => v / total), 0.01) : pm;
          curve.setAttribute('d', pk.map((v, k) => (k ? 'L' : 'M') + colX(k) + ' ' + (base - (v / sc) * H)).join(''));
          const mean = total ? cnt.reduce((s, c, k) => s + c * k, 0) / total : 0;
          A.read(A.M(`떨어뜨린 공 **${total}개** · 평균 $\\bar{X} \\approx ${A.num(mean, 2)}$`) + '<br>' + A.M(`이론 평균 $E(X)=np=${A.num(n * pr, 2)}$ · 분산 $V(X)=np(1-p)=${A.num(n * pr * (1 - pr), 2)}$`));
          A.setBar(A.M(`$P(X=k)={}_{${n}}C_k\\,(${pr})^k(${A.num(1 - pr, 1)})^{${n}-k}$ (주황 선)`));
          A.check({ total, pr, n, mean });
        }
        A.missions([
          { t: '공을 200개 이상 떨어뜨려 종 모양을 만들어 보세요.', ok: s => s.total >= 200 },
          { t: '$p=0.3$ 으로 바꾸고 공 100개 이상 — 산이 왼쪽으로 가요.', ok: s => Math.abs(s.pr - 0.3) < 0.01 && s.total >= 100 },
          { t: '평균이 이론값 $np$와 0.2 이내로 가까워지게 해 보세요. (공 300개 이상)', ok: s => s.total >= 300 && Math.abs(s.mean - s.n * s.pr) < 0.2 }
        ]);
        reset();
        return { destroy() { clearTimeout(timer); } };
      } } }
];
