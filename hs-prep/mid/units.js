/* 중학 다시 보기 — 수학 / 과학 / 사회·국어·영어 */
(function () {
  const { qs, board, bins, quick, div, esc, svg, text, clamp, shuffle } = window.SK;
  const P1 = '중학 수학', P2 = '중학 과학', P3 = '중학 사회·국어·영어';
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const sg = v => v < 0 ? `(${v})` : String(v);

  window.MID1 = [
    /* ───────── 정수 수직선 ───────── */
    { id: 'md-1', part: P1, t: '정수의 덧셈과 뺄셈', lead: '수직선 위를 걸으며 음수의 덧셈·뺄셈을 몸으로 익혀요.',
      tool: { t: '수직선 산책', d: '수직선에서 화살표로 정수의 덧셈·뺄셈을 보고, 빼기를 "반대 수 더하기"로 바꾸기', icon: 'line', field: '수와 연산' },
      words: [['정수', '양의 정수, 0, 음의 정수를 통틀어 이르는 말'], ['절댓값', '수직선에서 0까지의 거리 (|−3| = 3)'], ['수직선', '수를 직선 위의 점으로 나타낸 것'], ['반대 수', '부호만 다른 수 (3과 −3)']],
      video: [
        { say: '0보다 큰 수는 **양수**, 0보다 작은 수는 **음수**예요. 수직선에서 오른쪽으로 갈수록 크고, 왼쪽으로 갈수록 작아요. 영하 3도는 **−3**이에요.',
          run: S => { S.clear(); S.title('t', '수직선'); S.line('l', 100, 300, 860, 300, { color: 'w', w: 3, arrow: 1 }); for (let i = -5; i <= 5; i++) { S.line('k' + i, 480 + i * 70, 290, 480 + i * 70, 310, { color: 'w', w: 2 }); S.txt('n' + i, String(i), 480 + i * 70, 345, { size: 22, color: i < 0 ? 'b' : i > 0 ? 'r' : 'w' }); } S.txt('a', '← 작아요   커요 →', 480, 230, { size: 26, color: 'y' }); } },
        { say: '**더하기 양수**는 오른쪽으로, **더하기 음수**는 왼쪽으로 걸어요. (+2) + (−5)는 2에서 왼쪽으로 5칸, 그래서 **−3**이에요.',
          run: S => { S.clear(); S.title('t', '(+2) + (−5) = −3'); S.line('l', 100, 320, 860, 320, { color: 'w', w: 3 }); for (let i = -5; i <= 5; i++) S.txt('n' + i, String(i), 480 + i * 70, 360, { size: 20 }); S.path('a1', 'M480 300 Q550 240 620 300', { color: 'r', w: 4, arrow: 1 }); S.path('a2', 'M620 290 Q445 160 270 290', { color: 'b', w: 4, arrow: 1 }); } },
        { say: '빼기는 **반대 수를 더하기**로 바꾸면 쉬워요. 3 − (−2) = 3 + (+2) = **5**. 음수를 빼면 오히려 커져요!',
          run: S => { S.clear(); S.title('t', '빼기 = 반대 수 더하기'); S.txt('a', '3 − (−2)', 480, 230, { size: 50, color: 'y' }); S.txt('b', '= 3 + (+2) = 5', 480, 330, { size: 50, color: 'g' }); } }
      ],
      lab: { intro: '처음 수 a와 움직일 수 b, 연산을 고르세요. 수직선 위 화살표로 결과를 확인해요. 빼기는 **반대 수 더하기**로 바뀌어 보여요.',
        mount(A) {
          let a = 2, b = -5, op = '+', seen = {};
          A.slider('처음 수 a', -8, 8, 1, a, v => { a = v; draw(); });
          A.slider('움직일 수 b', -8, 8, 1, b, v => { b = v; draw(); });
          A.choice('연산', [['+', '더하기 +'], ['-', '빼기 −']], op, v => { op = v; draw(); });
          const s = svg(A, 520, 240), g = A.svgEl('g', {}, s);
          function draw() {
            g.innerHTML = '';
            const X = v => 260 + v * 15, step = op === '+' ? b : -b, r = a + step;
            A.svgEl('line', { x1: 10, y1: 160, x2: 510, y2: 160, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            for (let i = -16; i <= 16; i++) { A.svgEl('line', { x1: X(i), y1: 154, x2: X(i), y2: 166, stroke: 'var(--ink)', 'stroke-width': i % 5 ? 1 : 2 }, g); if (i % 2 === 0) text(A, g, X(i), 186, String(i), { size: 11, fill: i < 0 ? '#3B82F6' : i > 0 ? '#E5462F' : 'var(--ink)' }); }
            A.svgEl('circle', { cx: X(a), cy: 160, r: 7, fill: 'var(--ink)' }, g);
            if (step) {
              const y = 120, col = step > 0 ? '#E5462F' : '#3B82F6';
              A.svgEl('path', { d: `M${X(a)} 150 Q${(X(a) + X(r)) / 2} ${y - Math.abs(step) * 3} ${X(r)} 150`, fill: 'none', stroke: col, 'stroke-width': 4 }, g);
              A.svgEl('path', { d: `M${X(r)} 152 l${step > 0 ? -10 : 10} -10 l0 12z`, fill: col }, g);
            }
            A.svgEl('circle', { cx: X(r), cy: 160, r: 9, fill: '#FFC61A', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            text(A, g, 260, 40, op === '+' ? `${sg(a)} + ${sg(b)} = ${r}` : `${sg(a)} − ${sg(b)} = ${sg(a)} + ${sg(-b)} = ${r}`, { size: 22, bold: true });
            text(A, g, 260, 222, `|${r}| = ${Math.abs(r)} (0까지의 거리)`, { size: 13, fill: 'var(--muted)' });
            if (op === '+' && a > 0 && b < 0 && r < 0) seen.cross = true;
            if (op === '-' && b < 0) seen.subNeg = true;
            if (r === 0 && a !== 0) seen.zero = true;
            A.read(A.M(step > 0 ? `오른쪽으로 ${step}칸 → **${r}**` : step < 0 ? `왼쪽으로 ${-step}칸 → **${r}**` : '움직이지 않아요'));
            A.setBar(A.M('+양수 → 오른쪽 · +음수 → 왼쪽 · 빼기 = 반대 수 더하기'));
            A.check(Object.assign({}, seen));
          }
          A.missions([
            { t: '양수에 음수를 더해 결과가 음수가 되게 하세요.', ok: s => s.cross },
            { t: '음수를 빼 보세요. 결과가 커지나요?', ok: s => s.subNeg },
            { t: '0이 아닌 수에서 시작해 결과를 0으로 만드세요.', ok: s => s.zero }
          ]);
          draw();
        } },
      gen: [
        R => { const a = R.nz(-9, 9), b = R.nz(-9, 9); return R.mc(String(a + b), [], '부호가 같으면 더하고, 다르면 절댓값의 차에 큰 쪽 부호예요.', `${sg(a)} + ${sg(b)} = ?`); },
        R => { const a = R.nz(-9, 9), b = R.nz(-9, 9); return R.mc(String(a - b), [String(a + b)], `빼기는 반대 수 더하기: ${sg(a)} + ${sg(-b)}`, `${sg(a)} − ${sg(b)} = ?`); },
        R => { const a = R.nz(-12, 12); return R.mc(String(Math.abs(a)), [String(-Math.abs(a))], '절댓값은 0까지의 거리예요.', `|${a}|의 값은?`); },
        R => { const a = R.int(2, 9), b = R.int(2, 9); return R.mc(String(a * b), [String(-a * b)], '음수 × 음수 = 양수', `(−${a}) × (−${b}) = ?`); },
        R => { const a = R.int(1, 9); return R.mc(`−${a + 1}`, [`−${a - 1 || 0}`, String(a), '0'], '수직선에서 왼쪽에 있을수록 작아요.', `−${a + 1}, −${a - 1 || 0}, ${a}, 0 중 가장 작은 수는?`); }
      ],
      summary: ['정수: 양의 정수 · 0 · 음의 정수, 수직선 오른쪽일수록 큼', '+양수는 오른쪽, +음수는 왼쪽으로 이동', '빼기 = 반대 수 더하기: a − (−b) = a + b'] },

    /* ───────── 저울 방정식 ───────── */
    { id: 'md-2', part: P1, t: '일차방정식 풀기', lead: '양팔 저울의 균형을 지키며 x 상자의 무게를 알아내요.',
      tool: { t: '방정식 저울', d: '양쪽에서 같은 것을 빼고 같은 수로 나누며 저울의 균형으로 일차방정식 풀기', icon: 'balance', field: '문자와 식' },
      words: [['방정식', 'x 값에 따라 참·거짓이 달라지는 등식'], ['해(근)', '방정식을 참이 되게 하는 x의 값'], ['등식의 성질', '양변에 같은 수를 더하거나 빼거나 곱하거나 (0이 아닌 수로) 나누어도 등식은 성립'], ['이항', '한 변의 항을 부호를 바꿔 다른 변으로 옮기는 것'], ['일차방정식', '정리했을 때 (x에 대한 일차식) = 0 꼴이 되는 방정식']],
      video: [
        { say: '등호 =는 **양팔 저울**과 같아요. 2x + 3 = 11은 "x 상자 두 개와 추 3개"가 "추 11개"와 무게가 같다는 뜻이에요.',
          run: S => { S.clear(); S.title('t', '등식 = 저울'); S.line('b', 220, 260, 740, 260, { color: 'w', w: 5 }); S.path('st', 'M480 260 L440 420 L520 420Z', { color: 'w', fill: 'w', fo: .2 }); S.txt('l', '🟦🟦 ●●●', 300, 230, { size: 34 }); S.txt('r', '●●●●●●●●●●●', 650, 230, { size: 24 }); S.txt('e', '2x + 3 = 11', 480, 470, { size: 34, color: 'y' }); } },
        { say: '양쪽에서 **같은 것을 빼도** 균형은 그대로예요. 양쪽에서 추 3개를 빼면 2x = 8. 양쪽을 **같은 수로 나눠도** 균형은 그대로라서 x = 4!',
          run: S => { S.clear(); S.title('t', '등식의 성질'); S.txt('a', '2x + 3 = 11', 480, 180, { size: 40 }); S.txt('b', '↓ 양쪽 − 3', 480, 240, { size: 24, color: 'y' }); S.txt('c', '2x = 8', 480, 300, { size: 40 }); S.txt('d', '↓ 양쪽 ÷ 2', 480, 360, { size: 24, color: 'y' }); S.txt('e', 'x = 4', 480, 420, { size: 44, color: 'g' }); } },
        { say: '양쪽에서 3을 빼는 걸 짧게 하면, +3이 **부호를 바꿔** 반대쪽으로 가요. 이것을 **이항**이라고 해요. 2x = 11 − 3.',
          run: S => { S.clear(); S.title('t', '이항'); S.txt('a', '2x + 3 = 11', 480, 230, { size: 44 }); S.path('ar', 'M560 200 Q640 130 720 200', { color: 'y', w: 3, arrow: 1 }); S.txt('b', '2x = 11 − 3', 480, 350, { size: 44, color: 'g' }); } }
      ],
      lab: { intro: '저울의 균형을 지키며 한쪽에 **x 하나만** 남기세요. 아래 슬라이더로 한 번에 다룰 수 k를 정하고 버튼을 누르세요.',
        mount(A) {
          let L, Rr, k = 1, steps = 0, solved = 0, best = 99, sol;
          A.slider('한 번에 다룰 수 k', 1, 9, 1, k, v => { k = v; });
          A.button('양쪽에서 추 k개 빼기', () => op('n'), true);
          A.button('양쪽에서 x 상자 k개 빼기', () => op('x'));
          A.button('양쪽을 k로 나누기', () => op('d'));
          A.button('새 문제', () => newEq());
          const B = board(A);
          const eqc = div(B, 'gk-card big');
          const sv = A.svgEl('svg', { viewBox: '0 0 520 260', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const fb = div(B, 'gk-card');
          function newEq() {
            do { sol = ri(1, 6); const a = ri(2, 4), c = ri(0, a - 1), b = ri(0, 8); L = { x: a, n: b }; Rr = { x: c, n: (a - c) * sol + b }; } while (Rr.n > 22 || (L.n === 0 && Rr.x === 0));
            if (Math.random() < .5) [L, Rr] = [Rr, L];
            steps = 0; fb.innerHTML = '균형을 지키며 정리해 보세요.'; draw();
          }
          const term = s => [s.x ? (s.x === 1 ? 'x' : s.x + 'x') : '', s.n ? String(s.n) : ''].filter(Boolean).join(' + ') || '0';
          function op(t) {
            if (isDone()) return;
            if (t === 'n') { if (L.n < k || Rr.n < k) return bad(`양쪽 모두에 추가 ${k}개 이상 있어야 해요.`); L.n -= k; Rr.n -= k; }
            if (t === 'x') { if (L.x < k || Rr.x < k) return bad(`양쪽 모두에 x 상자가 ${k}개 이상 있어야 해요.`); L.x -= k; Rr.x -= k; }
            if (t === 'd') { if (k === 1 || [L.x, L.n, Rr.x, Rr.n].some(v => v % k)) return bad(`모든 것이 ${k}로 똑같이 나누어져야 해요.`); L.x /= k; L.n /= k; Rr.x /= k; Rr.n /= k; }
            steps++; A.sfx('tick');
            if (isDone()) { solved++; best = Math.min(best, steps); A.sfx('win'); fb.innerHTML = `🎉 x = ${sol}! ${steps}단계 만에 풀었어요. 처음 식에 넣어 확인해 보세요.`; }
            else fb.innerHTML = `${steps}단계 — 계속 정리해 보세요.`;
            draw();
          }
          function bad(m) { A.sfx('bad'); fb.innerHTML = '⚠ ' + m; }
          function isDone() { return (L.x === 1 && L.n === 0 && Rr.x === 0) || (Rr.x === 1 && Rr.n === 0 && L.x === 0); }
          function pan(cx, s) {
            A.svgEl('path', { d: `M${cx - 100} 140 Q${cx} 190 ${cx + 100} 140Z`, fill: 'var(--sunk)', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            const items = []; for (let i = 0; i < s.x; i++) items.push('x'); for (let i = 0; i < s.n; i++) items.push('n');
            const per = 8;
            items.forEach((t, i) => { const col = i % per, row = Math.floor(i / per), x = cx - 84 + col * 22, y = 120 - row * 22; if (t === 'x') { A.svgEl('rect', { x: x - 2, y: y - 6, width: 22, height: 22, rx: 3, fill: '#3B82F6' }, g); text(A, g, x + 9, y + 10, 'x', { size: 12, fill: '#fff', bold: true }); } else A.svgEl('circle', { cx: x + 9, cy: y + 6, r: 8, fill: '#F2B731', stroke: '#B07E12' }, g); });
          }
          function draw() {
            g.innerHTML = '';
            A.svgEl('rect', { x: 120, y: 138, width: 280, height: 6, fill: 'var(--ink)' }, g);
            A.svgEl('path', { d: 'M260 144 L230 240 L290 240Z', fill: 'var(--muted)' }, g);
            pan(130, L); pan(390, Rr);
            eqc.innerHTML = `<span style="font-size:28px;font-weight:800">${term(L)} = ${term(Rr)}</span>`;
            A.read(A.M(`푼 문제 **${solved}** · 최소 단계 ${best < 99 ? best : '-'}`));
            A.setBar(A.M('양쪽에 **같은 것**을 빼거나 **같은 수로 나눠도** 균형(등식)은 그대로'));
            A.check({ solved, best });
          }
          A.missions([
            { t: '방정식 하나를 풀어 x를 구하세요.', ok: s => s.solved >= 1 },
            { t: '3단계 이하로 풀어 보세요 (k를 잘 고르면!).', ok: s => s.best <= 3 },
            { t: '방정식 세 개를 푸세요.', ok: s => s.solved >= 3 }
          ]);
          newEq();
        } },
      gen: [
        R => { const x = R.int(-6, 9), a = R.int(2, 6), b = R.nz(-9, 9); return R.mc(String(x), [], `${a}x = ${a * x - b + b} → 이항 후 ${a}로 나눠요.`, `${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${a * x + b}의 해는?`); },
        R => { const x = R.int(1, 8), a = R.int(3, 6), c = R.int(1, a - 1), b = R.int(1, 9); const d = (a - c) * x + b; return R.mc(String(x), [], `x항은 왼쪽, 수는 오른쪽으로 이항: ${a - c}x = ${d - b}`, `${a}x + ${b} = ${c}x + ${d}의 해는?`); },
        R => { const k = R.int(2, 6); return R.mc('양변을 같은 수로 나누어도 등식은 성립한다', ['양변에 다른 수를 더해도 등식은 성립한다', '한 변에만 곱해도 등식은 성립한다', '양변을 0으로 나누어도 된다'], '등식의 성질이에요.', `${k}x = ${k * 3}에서 x = 3을 얻을 때 쓴 성질은?`); },
        R => { const b = R.int(2, 9), c = R.int(10, 20); return R.mc(`3x = ${c} − ${b}`, [`3x = ${c} + ${b}`, `3x + ${b} = ${c}`, `3 = ${c} − ${b}x`], '+b가 이항되면 −b가 돼요.', `3x + ${b} = ${c}에서 ${b}를 이항한 식은?`); },
        R => { const x = R.int(2, 9), n = R.int(2, 5); return R.mc(String(x), [], `${n}(x − 1) = ${n * (x - 1)} → x − 1 = ${x - 1}`, `${n}(x − 1) = ${n * (x - 1)}의 해는?`); }
      ],
      summary: ['등식의 성질: 양변에 같은 수를 더하고, 빼고, 곱하고, (0이 아닌 수로) 나누어도 성립', '이항: 항을 부호를 바꿔 다른 변으로 옮김', '풀이: x항은 한쪽, 수는 다른 쪽 → ax = b → x = b/a'] },

    /* ───────── 일차함수 ───────── */
    { id: 'md-3', part: P1, t: '일차함수와 그래프', lead: '기울기 a와 y절편 b를 바꿔 직선이 두 점을 지나게 해요.',
      tool: { t: '직선 과녁', d: 'y = ax + b의 기울기와 y절편을 조절해 과녁 두 점을 지나는 직선 만들기', icon: 'graph', field: '함수' },
      words: [['함수', 'x 값 하나에 y 값이 하나씩 정해지는 관계'], ['일차함수', 'y = ax + b (a ≠ 0) 꼴의 함수'], ['기울기', 'x가 1 늘 때 y가 늘어나는 양, a'], ['y절편', '그래프가 y축과 만나는 점의 y좌표, b'], ['x절편', '그래프가 x축과 만나는 점의 x좌표']],
      video: [
        { say: 'y = 2x + 1에서 x에 0, 1, 2를 넣으면 y는 1, 3, 5예요. 점을 찍어 이으면 **직선**이 돼요. 이런 함수가 **일차함수**예요.',
          run: S => { S.clear(); S.title('t', 'y = 2x + 1'); S.axes('ax', { x: 480, y: 290, w: 360, h: 360, xr: [-3, 3], yr: [-3, 6] }); S.plot('p', 'ax', x => 2 * x + 1, { color: 'y' }); [0, 1, 2].forEach((x, i) => S.dot('d' + i, 'ax', x, 2 * x + 1, { color: 'g' })); } },
        { say: '**a**는 기울기예요. x가 1 늘 때 y가 a만큼 변해요. a > 0이면 **오른쪽 위로**, a < 0이면 **오른쪽 아래로** 향해요. 절댓값이 클수록 가팔라요.',
          run: S => { S.clear(); S.title('t', '기울기 a'); S.axes('ax', { x: 480, y: 290, w: 360, h: 360, xr: [-4, 4], yr: [-4, 4] }); S.plot('p1', 'ax', x => 2 * x, { color: 'r' }); S.plot('p2', 'ax', x => .5 * x, { color: 'y' }); S.plot('p3', 'ax', x => -x, { color: 'b' }); } },
        { say: '**b**는 y절편, 곧 직선이 y축과 만나는 높이예요. a가 같고 b만 다르면 직선은 **평행**하게 위아래로 움직여요.',
          run: S => { S.clear(); S.title('t', 'y절편 b'); S.axes('ax', { x: 480, y: 290, w: 360, h: 360, xr: [-4, 4], yr: [-4, 4] }); [-2, 0, 2].forEach((b, i) => S.plot('p' + i, 'ax', x => x + b, { color: ['b', 'w', 'g'][i] })); } }
      ],
      lab: { intro: '슬라이더로 a(기울기)와 b(y절편)를 바꿔 노란 **과녁 두 점**을 모두 지나는 직선을 만드세요. 맞히면 새 과녁이 나와요.',
        mount(A) {
          let a = 1, b = 0, P, hits = 0, down = false;
          A.slider('기울기 a', -3, 3, 0.5, a, v => { a = v; draw(); });
          A.slider('y절편 b', -5, 5, 1, b, v => { b = v; draw(); });
          A.button('새 과녁', () => { target(); draw(); });
          const s = svg(A, 400, 400), g = A.svgEl('g', {}, s);
          const S = 28, X = x => 200 + x * S, Y = y => 200 - y * S;
          function target() {
            let ta, tb, xs;
            do { ta = (ri(-6, 6) / 2) || 1; tb = ri(-4, 4); xs = shuffle([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).filter(x => Number.isInteger(ta * x + tb) && Math.abs(ta * x + tb) <= 6).slice(0, 2); } while (xs.length < 2 || (ta === a && tb === b));
            P = xs.map(x => [x, ta * x + tb]);
          }
          function draw() {
            g.innerHTML = '';
            for (let i = -7; i <= 7; i++) { A.svgEl('line', { x1: X(i), y1: 4, x2: X(i), y2: 396, stroke: 'var(--line)', 'stroke-width': i ? .6 : 2 }, g); A.svgEl('line', { x1: 4, y1: Y(i), x2: 396, y2: Y(i), stroke: 'var(--line)', 'stroke-width': i ? .6 : 2 }, g); if (i && i % 2 === 0) { text(A, g, X(i), 214, String(i), { size: 10, fill: 'var(--muted)' }); text(A, g, 190, Y(i) + 4, String(i), { size: 10, fill: 'var(--muted)', anchor: 'end' }); } }
            A.svgEl('line', { x1: X(-8), y1: Y(a * -8 + b), x2: X(8), y2: Y(a * 8 + b), stroke: '#3B82F6', 'stroke-width': 3 }, g);
            A.svgEl('circle', { cx: X(0), cy: Y(b), r: 5, fill: '#3B82F6' }, g);
            const on = P.map(([x, y]) => Math.abs(a * x + b - y) < 1e-9);
            P.forEach(([x, y], i) => { A.svgEl('circle', { cx: X(x), cy: Y(y), r: 9, fill: on[i] ? 'var(--ok)' : '#FFC61A', stroke: 'var(--ink)', 'stroke-width': 2 }, g); text(A, g, X(x) + 12, Y(y) - 10, `(${x}, ${y})`, { size: 12, bold: true, anchor: 'start' }); });
            text(A, g, 12, 22, `y = ${a === 1 ? '' : a === -1 ? '−' : a}x ${b < 0 ? '− ' + -b : '+ ' + b}`, { size: 16, bold: true, anchor: 'start', fill: '#3B82F6' });
            if (b === 0 && a < 0) down = true;
            if (on.every(Boolean)) { hits++; A.sfx('win'); setTimeout(() => { target(); draw(); }, 700); }
            A.read(A.M(`맞힌 과녁 **${hits}** · 기울기 ${a} → x가 1 늘 때 y가 ${a} 변해요`));
            A.setBar(A.M('y = ax + b · a: 기울기 · b: y절편'));
            A.check({ hits, down });
          }
          A.missions([
            { t: '과녁 두 점을 모두 지나는 직선을 만드세요.', ok: s => s.hits >= 1 },
            { t: '원점을 지나고 오른쪽 아래로 내려가는 직선을 만드세요.', ok: s => s.down },
            { t: '과녁을 세 번 맞히세요.', ok: s => s.hits >= 3 }
          ]);
          target(); draw();
        } },
      gen: [
        R => { const a = R.nz(-4, 4), b = R.int(-5, 5); return R.mc(String(a), [String(b)], 'y = ax + b에서 a가 기울기예요.', `y = ${a}x ${b < 0 ? '− ' + -b : '+ ' + b}의 기울기는?`); },
        R => { const a = R.nz(-4, 4), b = R.nz(-5, 5); return R.mc(String(b), [String(a)], 'x = 0일 때 y의 값이에요.', `y = ${a}x ${b < 0 ? '− ' + -b : '+ ' + b}의 y절편은?`); },
        R => { const a = R.nz(-3, 3), b = R.int(-4, 4), x = R.int(-3, 3); return R.mc(String(a * x + b), [], `x = ${x}를 넣어요.`, `y = ${a}x ${b < 0 ? '− ' + -b : '+ ' + b}에서 x = ${x}일 때 y는?`); },
        R => { const x1 = R.int(-3, 0), x2 = x1 + R.int(1, 3), a = R.nz(-3, 3), b = R.int(-3, 3); return R.mc(String(a), [String(-a)], '기울기 = (y의 증가량) ÷ (x의 증가량)', `두 점 (${x1}, ${a * x1 + b}), (${x2}, ${a * x2 + b})를 지나는 직선의 기울기는?`); },
        R => { const a = R.nz(-3, 3); return R.mc(a > 0 ? '오른쪽 위로 향한다' : '오른쪽 아래로 향한다', [a > 0 ? '오른쪽 아래로 향한다' : '오른쪽 위로 향한다', 'x축과 평행하다', 'y축과 평행하다'], '기울기의 부호를 보세요.', `y = ${a}x + 1의 그래프는?`); }
      ],
      summary: ['일차함수 y = ax + b의 그래프는 직선', '기울기 a = (y의 증가량)/(x의 증가량), a > 0 오른쪽 위 · a < 0 오른쪽 아래', 'y절편 b: y축과 만나는 점, a가 같으면 평행'] },

    /* ───────── 피타고라스 ───────── */
    { id: 'md-4', part: P1, t: '피타고라스 정리', lead: '직각삼각형의 세 변 위 정사각형 넓이 사이의 놀라운 관계.',
      tool: { t: '피타고라스 정사각형', d: '직각삼각형 두 변을 바꿔 세 변 위 정사각형 넓이를 비교하고 정수 빗변 찾기', icon: 'tri', field: '도형' },
      words: [['직각삼각형', '한 각이 90°인 삼각형'], ['빗변', '직각과 마주 보는 가장 긴 변'], ['피타고라스 정리', '직각삼각형에서 a² + b² = c² (c는 빗변)'], ['피타고라스 수', 'a² + b² = c²을 만족하는 자연수 (3, 4, 5)']],
      video: [
        { say: '직각삼각형의 세 변 위에 정사각형을 그려 봐요. 짧은 두 변 위 정사각형 넓이를 더하면 **빗변 위 정사각형 넓이**와 같아요!',
          run: S => { S.clear(); S.title('t', '세 정사각형'); S.path('tr', 'M380 360 L540 360 L380 240Z', { color: 'y', w: 4 }); S.rect('a', 380, 360, 160, 160, { color: 'r', fill: 'r', fo: .2 }); S.rect('b', 260, 240, 120, 120, { color: 'b', fill: 'b', fo: .2 }); S.path('c', 'M380 240 L540 360 L660 200 L500 80Z', { color: 'g', fill: 'g', fo: .2 }); S.txt('x', '9 + 16 = 25', 760, 420, { size: 28, color: 'y' }); } },
        { say: '식으로 쓰면 **a² + b² = c²**. 변이 3, 4인 직각삼각형의 빗변은 9 + 16 = 25 = 5²이니까 **5**예요.',
          run: S => { S.clear(); S.title('t', 'a² + b² = c²'); S.txt('a', '3² + 4² = 5²', 480, 250, { size: 60, color: 'y' }); S.txt('b', '9 + 16 = 25', 480, 360, { size: 44, color: 'g' }); } },
        { say: '(3, 4, 5)처럼 정리를 만족하는 자연수를 **피타고라스 수**라고 해요. (5, 12, 13), (6, 8, 10)도 있어요. 목수들은 3-4-5로 직각을 만들었대요.',
          run: S => { S.clear(); S.title('t', '피타고라스 수'); ['(3, 4, 5)', '(5, 12, 13)', '(6, 8, 10)', '(8, 15, 17)'].forEach((t, i) => S.txt('a' + i, t, 480, 180 + i * 80, { size: 38, color: i % 2 ? 'g' : 'y' })); } }
      ],
      lab: { intro: '직각을 낀 두 변 a, b를 바꿔 보세요. 세 정사각형의 넓이가 a² + b² = c²을 만족하는지 확인하고, **빗변이 자연수**가 되는 경우를 찾아보세요.',
        mount(A) {
          let a = 3, b = 4; const found = new Set();
          A.slider('밑변 a', 1, 12, 1, a, v => { a = v; draw(); });
          A.slider('높이 b', 1, 12, 1, b, v => { b = v; draw(); });
          const s = svg(A, 520, 420), g = A.svgEl('g', {}, s);
          function draw() {
            g.innerHTML = '';
            const c = Math.hypot(a, b);
            const U = { O: [0, 0], Pa: [a, 0], Pb: [0, -b] }, nn = [b, -a];
            const raw = [[0, 0], [a, 0], [a, a], [0, a], [0, -b], [-b, -b], [-b, 0], [b, -b - a], [a + b, -a]];
            const xs = raw.map(p => p[0]), ys = raw.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys);
            const k = Math.min(380 / (Math.max(...xs) - x0), 340 / (Math.max(...ys) - y0));
            const ox = 260 - k * (x0 + Math.max(...xs)) / 2, oy = 195 - k * (y0 + Math.max(...ys)) / 2;
            const m = ([x, y]) => [ox + x * k, oy + y * k];
            const O = m(U.O), Pa = m(U.Pa), Pb = m(U.Pb), n = [nn[0] * k, nn[1] * k];
            const poly = (pts, fill) => A.svgEl('path', { d: 'M' + pts.map(p => p.join(' ')).join('L') + 'Z', fill, 'fill-opacity': .35, stroke: fill, 'stroke-width': 2 }, g);
            poly([O, Pa, m([a, a]), m([0, a])], '#E5462F');
            poly([O, Pb, m([-b, -b]), m([-b, 0])], '#3B82F6');
            poly([Pa, Pb, [Pb[0] + n[0], Pb[1] + n[1]], [Pa[0] + n[0], Pa[1] + n[1]]], '#22A06B');
            A.svgEl('path', { d: `M${O.join(' ')}L${Pa.join(' ')}L${Pb.join(' ')}Z`, fill: '#FFC61A', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            A.svgEl('path', { d: `M${O[0] + 10} ${O[1]}V${O[1] - 10}H${O[0]}`, fill: 'none', stroke: 'var(--ink)' }, g);
            text(A, g, O[0] + a * k / 2, O[1] + a * k / 2 + 5, `a² = ${a * a}`, { size: 13, bold: true });
            text(A, g, O[0] - b * k / 2, O[1] - b * k / 2 + 5, `b² = ${b * b}`, { size: 13, bold: true });
            text(A, g, (Pa[0] + Pb[0] + n[0]) / 2, (Pa[1] + Pb[1] + n[1]) / 2 + 5, `c² = ${a * a + b * b}`, { size: 13, bold: true });
            const isInt = Number.isInteger(c);
            if (isInt) found.add([Math.min(a, b), Math.max(a, b)].join(','));
            text(A, g, 260, 410, `${a}² + ${b}² = ${a * a + b * b} = c²  →  c = ${isInt ? c : '√' + (a * a + b * b) + ' ≈ ' + c.toFixed(2)}`, { size: 16, bold: true, fill: isInt ? 'var(--ok)' : 'var(--ink)' });
            A.read(A.M(`빗변 c = **${isInt ? c : c.toFixed(2)}** ${isInt ? '— 자연수! 피타고라스 수예요.' : ''}`) + '<br>' + A.M(`찾은 피타고라스 수: ${[...found].map(x => `(${x},${Math.hypot(...x.split(',').map(Number))})`).join(' ') || '-'}`));
            A.setBar(A.M('직각삼각형: **a² + b² = c²** (c는 빗변)'));
            A.check({ n: found.size, ten: found.has('6,8'), big: [...found].some(x => x !== '3,4' && x !== '6,8' && x !== '9,12') });
          }
          A.missions([
            { t: '빗변이 자연수가 되는 직각삼각형을 찾으세요.', ok: s => s.n >= 1 },
            { t: '빗변이 10인 직각삼각형을 찾으세요.', ok: s => s.ten },
            { t: '(3, 4, 5)의 배수가 아닌 피타고라스 수를 찾으세요.', ok: s => s.big }
          ]);
          draw();
        } },
      gen: [
        R => { const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); return R.mc(String(c), [], `${a}² + ${b}² = ${c * c} = ${c}²`, `직각을 낀 두 변이 ${a}, ${b}인 직각삼각형의 빗변의 길이는?`); },
        R => { const [a, b, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); return R.mc(String(b), [], `${c}² − ${a}² = ${b * b}`, `빗변이 ${c}, 한 변이 ${a}인 직각삼각형의 나머지 한 변은?`); },
        R => R.mc('(5, 12, 13)', ['(4, 5, 6)', '(2, 3, 4)', '(5, 6, 7)'], '25 + 144 = 169', '피타고라스 수인 것은?'),
        R => { const a = R.int(1, 5), b = R.int(1, 5); return R.mc(`√${a * a + b * b}`, [`${a + b}`, `√${a + b}`, `${a * b}`], 'c² = a² + b²', `직각을 낀 두 변이 ${a}, ${b}일 때 빗변은?`); },
        R => R.mc('빗변', ['밑변', '높이', '중선'], '직각의 맞은편, 가장 긴 변이에요.', '직각삼각형에서 직각과 마주 보는 변은?')
      ],
      summary: ['직각삼각형: a² + b² = c² (c = 빗변, 가장 긴 변)', '세 변 위 정사각형 넓이: 작은 두 개의 합 = 큰 것', '피타고라스 수: (3,4,5), (5,12,13), (6,8,10), (8,15,17)'] }
  ];

  window.MID2 = [
    /* ───────── 빛의 반사 ───────── */
    { id: 'md-5', part: P2, t: '빛의 반사', lead: '거울을 돌려 레이저로 과녁을 맞혀요. 입사각 = 반사각!',
      tool: { t: '레이저 거울 퍼즐', d: '거울 각도를 돌려 레이저를 반사시켜 과녁을 맞히며 입사각과 반사각 비교하기', icon: 'laser', field: '빛과 파동' },
      words: [['반사', '빛이 물체 표면에 부딪혀 되돌아 나오는 현상'], ['법선', '거울 면에 수직인 선'], ['입사각', '들어오는 빛과 법선 사이의 각'], ['반사각', '반사된 빛과 법선 사이의 각'], ['반사 법칙', '입사각과 반사각의 크기는 항상 같다']],
      video: [
        { say: '빛은 곧게 나아가다가 거울을 만나면 **반사**돼요. 거울 면에 수직인 선을 **법선**이라고 해요.',
          run: S => { S.clear(); S.title('t', '반사'); S.line('m', 280, 400, 680, 400, { color: 'w', w: 6 }); S.line('n', 480, 400, 480, 160, { color: 'm', w: 2, dash: 1 }); S.line('i', 300, 200, 480, 400, { color: 'y', w: 4, arrow: 1 }); S.line('r', 480, 400, 660, 200, { color: 'y', w: 4, arrow: 1 }); S.txt('nl', '법선', 480, 140, { size: 22 }); } },
        { say: '들어오는 빛과 법선의 각이 **입사각**, 나가는 빛과 법선의 각이 **반사각**이에요. 두 각은 **항상 같아요**. 이것이 반사 법칙이에요.',
          run: S => { S.clear(); S.title('t', '입사각 = 반사각'); S.line('m', 280, 400, 680, 400, { color: 'w', w: 6 }); S.line('n', 480, 400, 480, 160, { color: 'm', w: 2, dash: 1 }); S.line('i', 300, 200, 480, 400, { color: 'y', w: 4 }); S.line('r', 480, 400, 660, 200, { color: 'y', w: 4 }); S.txt('a', '42°', 440, 320, { size: 24, color: 'g' }); S.txt('b', '42°', 520, 320, { size: 24, color: 'g' }); } },
        { say: '거울 표면이 매끄러우면 한 방향으로 **정반사**, 종이처럼 울퉁불퉁하면 여러 방향으로 **난반사**가 일어나요. 난반사 덕분에 어디서나 물체를 볼 수 있어요.',
          run: S => { S.clear(); S.title('t', '정반사 · 난반사'); S.txt('a', '🪞 정반사: 한 방향', 300, 280, { size: 30, color: 'y' }); S.txt('b', '📄 난반사: 여러 방향', 680, 280, { size: 30, color: 'g' }); } }
      ],
      lab: { intro: '거울 각도를 돌려 레이저가 🎯 과녁을 맞히게 하세요. 화면에 **입사각**과 **반사각**이 나와요. 단계를 바꾸면 과녁 위치가 달라져요.',
        mount(A) {
          const T = [[470, 50], [490, 300], [70, 60], [300, 20]];
          let th = 60, lv = 0; const hit = new Set();
          A.choice('단계', T.map((_, i) => [String(i), `${i + 1}단계`]), '0', v => { lv = +v; draw(); });
          A.slider('거울 각도 (°)', 0, 180, 1, th, v => { th = v; draw(); }, v => v + '°');
          const s = svg(A, 520, 340), g = A.svgEl('g', {}, s);
          const S0 = [40, 310], M = [260, 180];
          function draw() {
            g.innerHTML = '';
            A.svgEl('rect', { x: 0, y: 0, width: 520, height: 340, fill: '#10172E', rx: 12 }, g);
            let d = [M[0] - S0[0], M[1] - S0[1]]; const L = Math.hypot(...d); d = d.map(v => v / L);
            const t = th * Math.PI / 180, mv = [Math.cos(t), -Math.sin(t)]; let n = [-mv[1], mv[0]];
            if (n[0] * d[0] + n[1] * d[1] > 0) n = n.map(v => -v);
            const dn = d[0] * n[0] + d[1] * n[1], r = [d[0] - 2 * dn * n[0], d[1] - 2 * dn * n[1]];
            const inc = Math.round(Math.acos(Math.min(1, Math.abs(dn))) * 180 / Math.PI);
            A.svgEl('line', { x1: M[0] - mv[0] * 70, y1: M[1] - mv[1] * 70, x2: M[0] + mv[0] * 70, y2: M[1] + mv[1] * 70, stroke: '#CFE3FF', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
            A.svgEl('line', { x1: M[0], y1: M[1], x2: M[0] + n[0] * 90, y2: M[1] + n[1] * 90, stroke: '#8A93B8', 'stroke-dasharray': '5 5' }, g);
            text(A, g, M[0] + n[0] * 104, M[1] + n[1] * 104 + 4, '법선', { size: 11, fill: '#8A93B8' });
            A.svgEl('line', { x1: S0[0], y1: S0[1], x2: M[0], y2: M[1], stroke: '#FF4D4D', 'stroke-width': 3 }, g);
            const tg = T[lv];
            const vx = tg[0] - M[0], vy = tg[1] - M[1], along = vx * r[0] + vy * r[1], perp = Math.abs(vx * r[1] - vy * r[0]);
            const ok = along > 0 && perp < 16 && dn < 0;
            const far = 700, ex = M[0] + r[0] * (ok ? along : far), ey = M[1] + r[1] * (ok ? along : far);
            if (dn < 0) A.svgEl('line', { x1: M[0], y1: M[1], x2: ex, y2: ey, stroke: '#FF4D4D', 'stroke-width': 3 }, g);
            A.svgEl('rect', { x: S0[0] - 22, y: S0[1] - 8, width: 30, height: 16, rx: 3, fill: '#888' }, g);
            text(A, g, tg[0], tg[1] + 10, ok ? '💥' : '🎯', { size: 30 });
            text(A, g, 400, 326, dn < 0 ? `입사각 ${inc}° = 반사각 ${inc}°` : '거울 뒷면이에요', { size: 15, bold: true, fill: '#FFE89A' });
            if (ok) hit.add(lv);
            A.read(A.M(ok ? '🎯 명중!' : '거울을 돌려 보세요.') + ' ' + A.M(`맞힌 단계 **${hit.size} / ${T.length}**`));
            A.setBar(A.M('반사 법칙: **입사각 = 반사각** (법선 기준)'));
            A.check({ n: hit.size, h0: hit.has(0) });
          }
          A.missions([
            { t: '1단계 과녁을 맞히세요.', ok: s => s.h0 },
            { t: '두 단계를 맞히세요.', ok: s => s.n >= 2 },
            { t: '네 단계를 모두 맞히세요.', ok: s => s.n >= 4 }
          ]);
          draw();
        } },
      gen: qs([
        ['입사각이 30°이면 반사각은?', '30°', ['60°', '90°', '15°'], '입사각 = 반사각이에요.'],
        ['거울 면에 수직인 선을 무엇이라 하나요?', '법선', ['광선', '접선', '수선의 발'], '각은 법선 기준으로 재요.'],
        ['울퉁불퉁한 면에서 빛이 여러 방향으로 반사되는 것은?', '난반사', ['정반사', '굴절', '분산'], '그래서 어디서나 물체가 보여요.'],
        ['빛이 거울과 이루는 각이 60°이면 입사각은?', '30°', ['60°', '120°', '90°'], '법선과의 각은 90° − 60°예요.'],
        ['반사 법칙이 성립하는 경우는?', '정반사와 난반사 모두', ['정반사만', '난반사만', '거울이 평평할 때만'], '각 점에서 모두 성립해요.']
      ]),
      summary: ['반사: 빛이 표면에서 되돌아 나옴', '입사각 = 반사각 (법선 기준)', '정반사(매끄러운 면) · 난반사(거친 면, 어디서나 보임)'] },

    /* ───────── 분자 만들기 ───────── */
    { id: 'md-6', part: P2, t: '원소와 분자', lead: 'H, O, C, N 원자를 모아 물·이산화 탄소·메테인 분자를 만들어요.',
      tool: { t: '분자 조립 키트', d: '원자 카드를 모아 H₂O, CO₂, NH₃, CH₄ 같은 분자를 만들고 분자 모형과 화학식 보기', icon: 'atom', field: '물질의 구성' },
      words: [['원소', '더 이상 다른 물질로 나뉘지 않는 물질의 기본 성분'], ['원자', '물질을 이루는 기본 입자'], ['분자', '원자가 결합해 물질의 성질을 나타내는 가장 작은 입자'], ['원소 기호', '원소를 나타내는 기호 (H 수소, O 산소, C 탄소, N 질소)'], ['화학식', '원소 기호와 숫자로 물질을 나타낸 식 (H₂O)']],
      video: [
        { say: '모든 물질은 아주 작은 **원자**로 이루어져 있어요. 원자의 종류를 **원소**라 하고, 기호로 써요. **H** 수소, **O** 산소, **C** 탄소, **N** 질소!',
          run: S => { S.clear(); S.title('t', '원소 기호'); [['H', '수소', 'w'], ['O', '산소', 'r'], ['C', '탄소', 'm'], ['N', '질소', 'b']].forEach(([e, n, c], i) => { S.circ('c' + i, 180 + i * 200, 260, 55, { color: c, fill: c, fo: .3 }); S.txt('e' + i, e, 180 + i * 200, 278, { size: 50 }); S.txt('n' + i, n, 180 + i * 200, 360, { size: 24, color: 'y' }); }); } },
        { say: '원자들이 결합하면 **분자**가 돼요. 물 분자는 수소 원자 2개와 산소 원자 1개 — 그래서 화학식이 **H₂O**예요. 작은 숫자는 원자의 개수예요.',
          run: S => { S.clear(); S.title('t', '물 분자 H₂O'); S.circ('o', 480, 260, 60, { color: 'r', fill: 'r', fo: .6 }); S.circ('h1', 400, 330, 36, { color: 'w', fill: 'w', fo: .7 }); S.circ('h2', 560, 330, 36, { color: 'w', fill: 'w', fo: .7 }); S.txt('f', 'H₂O', 480, 450, { size: 50, color: 'y' }); } },
        { say: '이산화 탄소는 **CO₂**, 암모니아는 **NH₃**, 메테인은 **CH₄**예요. 같은 원자라도 어떻게 결합하느냐에 따라 전혀 다른 물질이 돼요.',
          run: S => { S.clear(); S.title('t', '여러 분자'); ['CO₂', 'NH₃', 'CH₄', 'O₂'].forEach((t, i) => S.txt('a' + i, t, 180 + i * 200, 290, { size: 54, color: i % 2 ? 'g' : 'y' })); } }
      ],
      lab: { intro: '원자 카드를 눌러 **조립판**에 모으고 **조립!**을 누르세요. 조립판의 원자를 누르면 빠져요. 목록의 분자를 모두 만들어 보세요.',
        mount(A) {
          const AT = { H: ['#FFFFFF', '수소', 14], O: ['#E5462F', '산소', 20], C: ['#333', '탄소', 20], N: ['#3B82F6', '질소', 19] };
          const MOL = [
            ['H₂O', '물', { H: 2, O: 1 }, [['O', 260, 120], ['H', 205, 165], ['H', 315, 165]], [[0, 1], [0, 2]]],
            ['CO₂', '이산화 탄소', { C: 1, O: 2 }, [['O', 180, 130], ['C', 260, 130], ['O', 340, 130]], [[0, 1, 2], [1, 2, 2]]],
            ['NH₃', '암모니아', { N: 1, H: 3 }, [['N', 260, 110], ['H', 200, 160], ['H', 260, 185], ['H', 320, 160]], [[0, 1], [0, 2], [0, 3]]],
            ['CH₄', '메테인', { C: 1, H: 4 }, [['C', 260, 130], ['H', 260, 65], ['H', 195, 165], ['H', 325, 165], ['H', 260, 195]], [[0, 1], [0, 2], [0, 3], [0, 4]]],
            ['O₂', '산소', { O: 2 }, [['O', 225, 130], ['O', 295, 130]], [[0, 1, 2]]],
            ['H₂', '수소', { H: 2 }, [['H', 235, 130], ['H', 285, 130]], [[0, 1]]]
          ];
          let tray = [], made = new Set();
          const B = board(A);
          const pal = div(B, 'gk-row'); pal.style.justifyContent = 'center';
          Object.keys(AT).forEach(k => { const b = div(pal, 'gk-chip', `<b style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:${AT[k][0]};color:${k === 'H' ? '#333' : '#fff'};border:2px solid #999">${k}</b> ${AT[k][1]}`); b.onclick = () => { if (tray.length < 6) { tray.push(k); A.sfx('tick'); draw(); } }; });
          const tr = div(B, 'gk-card big');
          const sv = A.svgEl('svg', { viewBox: '0 0 520 230', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const list = div(B, 'gk-pool');
          A.button('⚗ 조립!', () => {
            const cnt = {}; tray.forEach(k => (cnt[k] = (cnt[k] || 0) + 1));
            const m = MOL.find(x => Object.keys(x[2]).length === Object.keys(cnt).length && Object.keys(x[2]).every(k => x[2][k] === cnt[k]));
            if (m) { made.add(m[0]); A.sfx('win'); model(m); tray = []; }
            else { A.sfx('bad'); g.innerHTML = ''; text(A, g, 260, 120, '이 조합으로는 목록의 분자가 안 돼요 🤔', { size: 16, bold: true }); }
            draw(true);
          }, true);
          A.button('조립판 비우기', () => { tray = []; draw(); });
          function model(m) {
            g.innerHTML = '';
            m[4].forEach(([i, j, dbl]) => { const [, x1, y1] = m[3][i], [, x2, y2] = m[3][j]; if (dbl) { A.svgEl('line', { x1, y1: y1 - 5, x2, y2: y2 - 5, stroke: '#888', 'stroke-width': 5 }, g); A.svgEl('line', { x1, y1: y1 + 5, x2, y2: y2 + 5, stroke: '#888', 'stroke-width': 5 }, g); } else A.svgEl('line', { x1, y1, x2, y2, stroke: '#888', 'stroke-width': 6 }, g); });
            m[3].forEach(([k, x, y]) => { A.svgEl('circle', { cx: x, cy: y, r: AT[k][2] + 6, fill: AT[k][0], stroke: '#555', 'stroke-width': 2 }, g); text(A, g, x, y + 5, k, { size: 14, bold: true, fill: k === 'H' ? '#333' : '#fff' }); });
            text(A, g, 260, 222, `${m[0]} — ${m[1]}`, { size: 18, bold: true });
          }
          function draw(keep) {
            tr.innerHTML = '조립판 &nbsp; ';
            if (!tray.length) tr.innerHTML += '<span style="color:var(--muted)">원자를 넣어 주세요</span>';
            tray.forEach((k, i) => { const b = document.createElement('button'); b.className = 'gk-chip sm'; b.innerHTML = `<b style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:${AT[k][0]};color:${k === 'H' ? '#333' : '#fff'};border:2px solid #999">${k}</b>`; b.onclick = () => { tray.splice(i, 1); draw(); }; tr.appendChild(b); });
            if (!keep && !g.childNodes.length) text(A, g, 260, 120, '분자 모형이 여기에 나와요', { size: 14, fill: 'var(--muted)' });
            list.innerHTML = '<div class="gk-cap">만들 분자</div>';
            MOL.forEach(m => div(list, 'gk-chip sm' + (made.has(m[0]) ? ' ok' : ''), `${m[0]} ${m[1]}`));
            A.read(A.M(`만든 분자 **${made.size} / ${MOL.length}**`));
            A.setBar(A.M('화학식의 작은 숫자 = 그 원자의 개수 (H₂O: H 2개, O 1개)'));
            A.check({ n: made.size, water: made.has('H₂O') });
          }
          A.missions([
            { t: '물 분자(H₂O)를 만드세요.', ok: s => s.water },
            { t: '분자 세 가지를 만드세요.', ok: s => s.n >= 3 },
            { t: '분자 여섯 가지를 모두 만드세요.', ok: s => s.n >= 6 }
          ]);
          draw();
        } },
      gen: qs([
        ['물의 화학식은?', 'H₂O', ['HO₂', 'H₂O₂', 'OH'], '수소 2, 산소 1이에요.'],
        ['원소 기호 C가 나타내는 원소는?', '탄소', ['칼슘', '염소', '구리'], 'Carbon이에요.'],
        ['CO₂ 분자 하나에 들어 있는 원자의 총 개수는?', '3개', ['2개', '1개', '4개'], 'C 1개 + O 2개예요.'],
        ['물질의 성질을 나타내는 가장 작은 입자는?', '분자', ['원자', '원소', '전자'], '원자가 결합해 분자가 돼요.'],
        ['NH₃는 어떤 물질인가요?', '암모니아', ['메테인', '이산화 탄소', '물'], '질소 1, 수소 3이에요.']
      ]),
      summary: ['원소: 물질의 기본 성분, 원소 기호로 표시 (H, O, C, N)', '분자: 원자가 결합한, 성질을 지닌 가장 작은 입자', '화학식: H₂O · CO₂ · NH₃ · CH₄ · O₂ · H₂ (작은 숫자 = 원자 수)'] },

    /* ───────── 옴의 법칙 ───────── */
    { id: 'md-7', part: P2, t: '전압·전류·저항: 옴의 법칙', lead: '전압을 높이면? 저항을 키우면? 전류계 바늘로 확인해요.',
      tool: { t: '옴의 법칙 실험대', d: '전압과 저항을 바꿔 전류를 측정하고 V–I 그래프에 기록하기', icon: 'ohm', field: '전기와 자기' },
      words: [['전류(I)', '전하의 흐름, 단위 A(암페어)'], ['전압(V)', '전류를 흐르게 하는 능력, 단위 V(볼트)'], ['저항(R)', '전류의 흐름을 방해하는 정도, 단위 Ω(옴)'], ['옴의 법칙', 'V = I × R, 전류는 전압에 비례하고 저항에 반비례'], ['전류계', '회로에 직렬로 연결해 전류를 재는 기구']],
      video: [
        { say: '전기 회로를 **물길**로 생각해 봐요. 물을 높이 올리는 펌프가 **전압**, 흐르는 물의 양이 **전류**, 좁은 관이 **저항**이에요.',
          run: S => { S.clear(); S.title('t', '물길 비유'); S.txt('a', '⛰ 높이 = 전압 V', 480, 200, { size: 34, color: 'y' }); S.txt('b', '💧 흐르는 양 = 전류 I', 480, 290, { size: 34, color: 'b' }); S.txt('c', '🪨 좁은 관 = 저항 R', 480, 380, { size: 34, color: 'r' }); } },
        { say: '전압을 2배로 하면 전류도 2배, 저항을 2배로 하면 전류는 절반이 돼요. 식으로 쓰면 **V = I × R**, 곧 **I = V ÷ R**이에요.',
          run: S => { S.clear(); S.title('t', 'V = IR'); S.txt('a', 'V = I × R', 480, 240, { size: 70, color: 'y' }); S.txt('b', 'I = V ÷ R', 480, 360, { size: 50, color: 'g' }); } },
        { say: '저항이 일정할 때 전압과 전류의 그래프를 그리면 **원점을 지나는 직선**이 돼요. 기울기가 작을수록 저항이 커요.',
          run: S => { S.clear(); S.title('t', 'V–I 그래프'); S.axes('ax', { x: 480, y: 290, w: 400, h: 300, xr: [0, 6], yr: [0, 6] }); S.plot('p1', 'ax', x => x, { color: 'y', from: 0 }); S.plot('p2', 'ax', x => x / 2, { color: 'b', from: 0 }); S.txt('a', '저항 작음', 700, 180, { size: 20, color: 'y' }); S.txt('b', '저항 큼', 740, 330, { size: 20, color: 'b' }); } }
      ],
      lab: { intro: '전압과 저항을 정하면 전류계 바늘이 움직여요. **기록하기**로 측정값을 V–I 그래프에 찍어 보세요.',
        mount(A) {
          let V = 6, R = 10; const pts = []; let two = false, half = false;
          A.slider('전압 V (볼트)', 0, 12, 0.5, V, v => { V = v; draw(); }, v => v + ' V');
          A.slider('저항 R (옴)', 1, 20, 1, R, v => { R = v; draw(); }, v => v + ' Ω');
          A.button('📍 기록하기', () => { pts.push([V, V / R, R]); A.sfx('ok'); draw(); }, true);
          A.button('기록 지우기', () => { pts.length = 0; draw(); });
          const s = svg(A, 520, 300), g = A.svgEl('g', {}, s);
          function draw() {
            g.innerHTML = '';
            const I = V / R;
            // 전류계
            A.svgEl('path', { d: 'M40 170 A100 100 0 0 1 240 170', fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 3 }, g);
            for (let i = 0; i <= 6; i++) { const a = Math.PI - i / 6 * Math.PI; A.svgEl('line', { x1: 140 + 88 * Math.cos(a), y1: 170 - 88 * Math.sin(a), x2: 140 + 100 * Math.cos(a), y2: 170 - 100 * Math.sin(a), stroke: 'var(--ink)', 'stroke-width': 2 }, g); text(A, g, 140 + 74 * Math.cos(a), 174 - 74 * Math.sin(a), String(i * 2), { size: 11 }); }
            const na = Math.PI - clamp(I / 12, 0, 1) * Math.PI;
            A.svgEl('line', { x1: 140, y1: 170, x2: 140 + 90 * Math.cos(na), y2: 170 - 90 * Math.sin(na), stroke: '#E5462F', 'stroke-width': 3 }, g);
            text(A, g, 140, 200, `전류 I = ${I.toFixed(2)} A`, { size: 16, bold: true });
            text(A, g, 140, 226, `${V} V ÷ ${R} Ω`, { size: 13, fill: 'var(--muted)' });
            // 그래프
            const X = v => 290 + v * 17, Y = i => 260 - i * 18;
            A.svgEl('path', { d: 'M290 20V260H500', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            text(A, g, 500, 280, 'V', { size: 12 }); text(A, g, 282, 22, 'I', { size: 12, anchor: 'end' });
            for (let v = 0; v <= 12; v += 4) text(A, g, X(v), 276, String(v), { size: 10 });
            for (let i = 0; i <= 12; i += 4) text(A, g, 284, Y(i) + 4, String(i), { size: 10, anchor: 'end' });
            pts.forEach(([v, i, r]) => A.svgEl('circle', { cx: X(v), cy: Y(Math.min(i, 13)), r: 5, fill: `hsl(${r * 15},70%,50%)` }, g));
            A.svgEl('circle', { cx: X(V), cy: Y(Math.min(I, 13)), r: 7, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, g);
            if (Math.abs(I - 2) < 1e-9) two = true;
            if (Math.abs(I - 0.5) < 1e-9 && R === 20) half = true;
            const byR = {}; pts.forEach(([v, , r]) => ((byR[r] = byR[r] || new Set()).add(v)));
            const line3 = Object.values(byR).some(s => s.size >= 3);
            A.read(A.M(`I = V ÷ R = ${V} ÷ ${R} = **${I.toFixed(2)} A**`));
            A.setBar(A.M('**V = I × R** · 전류는 전압에 비례, 저항에 반비례'));
            A.check({ two, half, line3 });
          }
          A.missions([
            { t: '전류를 정확히 2 A로 만드세요.', ok: s => s.two },
            { t: '저항 20 Ω에서 전류 0.5 A를 만드세요.', ok: s => s.half },
            { t: '저항을 고정하고 전압 세 가지로 기록해 직선 그래프를 확인하세요.', ok: s => s.line3 }
          ]);
          draw();
        } },
      gen: [
        R => { const r = R.int(2, 10), i = R.int(1, 5); return R.mc(String(r * i), [], 'V = I × R', `저항 ${r} Ω에 ${i} A의 전류가 흐를 때 전압은 몇 V?`); },
        R => { const r = R.int(2, 6), i = R.int(1, 4); return R.mc(String(i), [], 'I = V ÷ R', `${r * i} V 전원에 ${r} Ω 저항을 연결하면 전류는 몇 A?`); },
        R => { const r = R.int(2, 6), i = R.int(2, 5); return R.mc(String(r), [], 'R = V ÷ I', `${r * i} V에서 ${i} A가 흐르는 저항은 몇 Ω?`); },
        R => R.mc('2배가 된다', ['절반이 된다', '변하지 않는다', '4배가 된다'], '전류는 전압에 비례해요.', '저항이 일정할 때 전압을 2배로 하면 전류는?'),
        R => R.mc('절반이 된다', ['2배가 된다', '변하지 않는다', '0이 된다'], '전류는 저항에 반비례해요.', '전압이 일정할 때 저항을 2배로 하면 전류는?')
      ],
      summary: ['전압 V(볼트) · 전류 I(암페어) · 저항 R(옴)', '옴의 법칙: V = I × R', 'R 일정 → V–I 그래프는 원점을 지나는 직선'] }
  ];

  window.MID3 = [
    /* ───────── 민주 정치 ───────── */
    { id: 'md-8', part: P3, t: '민주 정치: 선거와 권력 분립', lead: '선거의 4원칙과 국회·정부·법원의 역할을 나눠 봐요.',
      tool: { t: '민주주의 분류함', d: '사례를 선거의 4원칙으로, 하는 일을 입법·행정·사법부로 나누기', icon: 'vote', field: '사회' },
      words: [['보통 선거', '일정한 나이가 되면 누구에게나 선거권을 줌'], ['평등 선거', '한 사람이 한 표, 표의 가치가 같음'], ['직접 선거', '자신이 직접 투표함'], ['비밀 선거', '누구를 뽑았는지 다른 사람이 모르게 함'], ['권력 분립', '국가 권력을 입법·행정·사법으로 나누어 서로 견제하게 함']],
      video: [
        { say: '민주 국가에서는 **선거**로 대표를 뽑아요. 공정한 선거를 위해 **보통·평등·직접·비밀** 네 가지 원칙을 지켜요.',
          run: S => { S.clear(); S.title('t', '선거의 4원칙'); ['보통', '평등', '직접', '비밀'].forEach((n, i) => { S.rect('r' + i, 90 + i * 200, 220, 180, 120, { color: 'y', rx: 16 }); S.txt('n' + i, n, 180 + i * 200, 295, { size: 40, color: 'y' }); }); } },
        { say: '권력이 한곳에 몰리면 독재가 될 수 있어요. 그래서 법을 만드는 **국회(입법부)**, 법을 집행하는 **정부(행정부)**, 법에 따라 재판하는 **법원(사법부)**으로 나눠요.',
          run: S => { S.clear(); S.title('t', '삼권 분립'); [['🏛', '국회', '법을 만든다'], ['🏢', '정부', '법을 집행한다'], ['⚖', '법원', '재판한다']].forEach(([e, n, d], i) => { S.txt('e' + i, e, 200 + i * 280, 240, { size: 70 }); S.txt('n' + i, n, 200 + i * 280, 330, { size: 30, color: 'y' }); S.txt('d' + i, d, 200 + i * 280, 380, { size: 22 }); }); } },
        { say: '세 기관은 서로를 **견제**해요. 대통령은 법률안 거부권, 국회는 국정 감사, 법원은 위헌 법률 심판 제청을 할 수 있어요.',
          run: S => { S.clear(); S.title('t', '견제와 균형'); S.path('t', 'M480 150 L700 400 L260 400Z', { color: 'y', w: 3 }); S.txt('a', '국회', 480, 130, { size: 28 }); S.txt('b', '정부', 260, 440, { size: 28 }); S.txt('c', '법원', 700, 440, { size: 28 }); } }
      ],
      lab: { intro: '① 사례를 **선거의 4원칙**으로 나누세요. ② 하는 일을 **국회·정부·법원**으로 나누세요.',
        mount(A) {
          let b1 = false, b2 = false, miss = 0;
          const B = board(A);
          div(B, 'gk-cap', '① 선거의 4원칙');
          bins(A, B, { bins: [['보', '보통'], ['평', '평등'], ['직', '직접'], ['비', '비밀']], items: [['만 18세 이상이면 재산과 상관없이 투표할 수 있다', '보'], ['성별·학력에 따라 선거권을 제한하지 않는다', '보'], ['모든 사람이 똑같이 한 표씩 행사한다', '평'], ['선거구마다 인구 차이가 너무 크지 않게 한다', '평'], ['다른 사람이 대신 투표할 수 없다', '직'], ['유권자가 후보에게 직접 투표한다', '직'], ['기표소 안에서 혼자 투표한다', '비'], ['누구를 찍었는지 밝히지 않아도 된다', '비']], onChange: st => { b1 = st.ok; miss = st.miss; upd(); } });
          div(B, 'gk-cap', '② 삼권 분립');
          bins(A, B, { bins: [['입', '🏛 국회 (입법부)'], ['행', '🏢 정부 (행정부)'], ['사', '⚖ 법원 (사법부)']], items: [['법률을 만들고 고친다', '입'], ['예산안을 심의·확정한다', '입'], ['국정 감사를 한다', '입'], ['법을 집행하고 정책을 실행한다', '행'], ['대통령이 법률안 거부권을 행사한다', '행'], ['외국과 조약을 맺는다', '행'], ['재판을 한다', '사'], ['위헌 법률 심판을 제청한다', '사'], ['명령·규칙의 위헌·위법 여부를 심사한다', '사']], onChange: st => { b2 = st.ok; upd(); } });
          function upd() { A.read(A.M(`선거 원칙 ${b1 ? '✅' : '…'} · 삼권 분립 ${b2 ? '✅' : '…'}`)); A.setBar(A.M('보통·평등·직접·비밀 선거 · 입법(국회)·행정(정부)·사법(법원)')); A.check({ b1, b2, clean: b1 && miss <= 1 }); }
          A.missions([
            { t: '선거 원칙 사례 여덟 개를 모두 나누세요.', ok: s => s.b1 },
            { t: '세 기관이 하는 일 아홉 개를 모두 나누세요.', ok: s => s.b2 },
            { t: '선거 원칙을 한 번 이하로 틀리고 완성하세요.', ok: s => s.clean }
          ]);
          upd();
        } },
      gen: qs([
        ['한 사람이 한 표씩, 표의 가치가 같아야 한다는 원칙은?', '평등 선거', ['보통 선거', '직접 선거', '비밀 선거'], '1인 1표예요.'],
        ['투표 내용을 다른 사람이 알 수 없게 하는 원칙은?', '비밀 선거', ['직접 선거', '평등 선거', '보통 선거'], '기표소에서 혼자 투표해요.'],
        ['법률을 만드는 기관은?', '국회', ['정부', '법원', '헌법 재판소'], '입법부예요.'],
        ['권력 분립의 목적은?', '권력 남용을 막고 국민의 자유와 권리를 보장하기 위해', ['국가 권력을 한 사람에게 모으려고', '선거를 없애려고', '재판을 빨리 하려고'], '서로 견제하게 해요.'],
        ['대통령의 법률안 거부권은 무엇을 견제하나요?', '국회', ['법원', '정부', '국민'], '행정부가 입법부를 견제해요.']
      ]),
      summary: ['선거의 4원칙: 보통 · 평등 · 직접 · 비밀', '삼권 분립: 입법(국회) · 행정(정부) · 사법(법원)', '견제와 균형으로 권력 남용 방지'] },

    /* ───────── 품사 ───────── */
    { id: 'md-9', part: P3, t: '품사의 종류', lead: '낱말을 9품사로 나눠 문장의 재료를 알아봐요.',
      tool: { t: '9품사 분류함', d: '낱말 카드를 명사·대명사·수사·동사·형용사·관형사·부사·조사·감탄사로 나누기', icon: 'tags', field: '국어' },
      words: [['체언', '문장의 주체가 되는 말: 명사·대명사·수사'], ['용언', '서술하는 말, 활용함: 동사·형용사'], ['수식언', '꾸며 주는 말: 관형사·부사'], ['관계언', '관계를 나타내는 말: 조사'], ['독립언', '홀로 쓰이는 말: 감탄사']],
      video: [
        { say: '낱말을 성질에 따라 나눈 것이 **품사**예요. 우리말은 **9품사**예요. 이름을 나타내는 **명사**, 대신 가리키는 **대명사**, 수를 나타내는 **수사**는 **체언**이에요.',
          run: S => { S.clear(); S.title('t', '체언'); [['명사', '사과, 학교'], ['대명사', '나, 이것'], ['수사', '하나, 첫째']].forEach(([n, e], i) => { S.txt('n' + i, n, 200 + i * 280, 250, { size: 36, color: 'y' }); S.txt('e' + i, e, 200 + i * 280, 320, { size: 24 }); }); } },
        { say: '움직임을 나타내는 **동사**(먹다, 뛰다)와 성질·상태를 나타내는 **형용사**(예쁘다, 크다)는 모양이 바뀌는 **용언**이에요. "먹다 → 먹고, 먹어서"처럼 **활용**해요.',
          run: S => { S.clear(); S.title('t', '용언'); S.txt('a', '동사: 먹다, 뛰다, 읽다', 480, 230, { size: 34, color: 'y' }); S.txt('b', '형용사: 예쁘다, 크다, 춥다', 480, 320, { size: 34, color: 'g' }); } },
        { say: '꾸며 주는 **관형사**(새, 헌, 이)와 **부사**(매우, 빨리), 관계를 나타내는 **조사**(이/가, 을/를), 홀로 쓰는 **감탄사**(아, 어머)도 있어요.',
          run: S => { S.clear(); S.title('t', '나머지 품사'); [['관형사', '새 책'], ['부사', '매우 빨리'], ['조사', '나는, 책을'], ['감탄사', '아! 어머!']].forEach(([n, e], i) => { S.txt('n' + i, n, 150 + i * 220, 250, { size: 30, color: 'y' }); S.txt('e' + i, e, 150 + i * 220, 320, { size: 24 }); }); } }
      ],
      lab: { intro: '낱말 카드를 알맞은 **품사** 상자에 넣으세요. 틀리면 상자가 흔들려요.',
        mount(A) {
          let st = { ok: false, miss: 0, placed: 0 };
          const B = board(A);
          bins(A, B, { bins: [['명', '명사'], ['대', '대명사'], ['수', '수사'], ['동', '동사'], ['형', '형용사'], ['관', '관형사'], ['부', '부사'], ['조', '조사'], ['감', '감탄사']], items: [['학교', '명'], ['사랑', '명'], ['나', '대'], ['여기', '대'], ['하나', '수'], ['첫째', '수'], ['달리다', '동'], ['읽다', '동'], ['푸르다', '형'], ['춥다', '형'], ['새 (새 옷)', '관'], ['모든', '관'], ['매우', '부'], ['빨리', '부'], ['을/를', '조'], ['에서', '조'], ['아', '감'], ['어머나', '감']], onChange: s => { st = s; upd(); } });
          function upd() { A.read(A.M(`넣은 카드 **${st.placed} / 18** · 틀린 횟수 ${st.miss}`)); A.setBar(A.M('체언(명·대·수) · 용언(동·형) · 수식언(관·부) · 관계언(조) · 독립언(감)')); A.check({ placed: st.placed, ok: st.ok, clean: st.ok && st.miss <= 3 }); }
          A.missions([
            { t: '카드 아홉 장을 바르게 넣으세요.', ok: s => s.placed >= 9 },
            { t: '열여덟 장을 모두 나누세요.', ok: s => s.ok },
            { t: '세 번 이하로 틀리고 완성하세요.', ok: s => s.clean }
          ]);
          upd();
        } },
      gen: qs([
        ['"매우 예쁘다"에서 "매우"의 품사는?', '부사', ['관형사', '형용사', '명사'], '용언을 꾸며요.'],
        ['"새 신발"에서 "새"의 품사는?', '관형사', ['부사', '형용사', '명사'], '체언을 꾸미고 활용하지 않아요.'],
        ['동사와 형용사를 함께 이르는 말은?', '용언', ['체언', '수식언', '관계언'], '활용하는 서술어예요.'],
        ['다음 중 형용사는?', '춥다', ['달리다', '먹다', '읽다'], '상태를 나타내요.'],
        ['"나는 책을 읽었다"에서 조사가 아닌 것은?', '읽었다', ['는', '을', '모두 조사'], '"읽었다"는 동사예요.']
      ]),
      summary: ['9품사: 명사·대명사·수사 / 동사·형용사 / 관형사·부사 / 조사 / 감탄사', '체언·용언·수식언·관계언·독립언', '동사(움직임)·형용사(상태)는 활용함, 관형사는 체언을 · 부사는 용언을 꾸밈'] },

    /* ───────── 영어 동사 ───────── */
    { id: 'md-10', part: P3, t: '영어 동사: be동사와 일반동사', lead: '주어에 맞는 동사 고르기 — am/is/are, plays/play, do/does.',
      tool: { t: '동사 고르기 스피드전', d: '주어와 시제에 맞는 be동사·일반동사·조동사를 빠르게 골라 연속 정답 쌓기', icon: 'verb', field: '영어' },
      words: [['be동사', 'am, is, are (과거 was, were) — "~이다, ~에 있다"'], ['일반동사', 'play, go처럼 동작·상태를 나타내는 동사'], ['3인칭 단수', 'I, you가 아닌 한 사람·한 개 (he, she, it, Tom)'], ['현재진행형', 'be동사 + 동사ing, "~하고 있다"'], ['조동사 do/does', '일반동사의 의문문·부정문을 만들 때 씀']],
      video: [
        { say: 'be동사는 주어에 따라 달라져요. **I am**, **you are**, **he/she/it is**, 여럿이면 **are**. 과거는 **was / were**예요.',
          run: S => { S.clear(); S.title('t', 'be동사'); [['I', 'am'], ['You / We / They', 'are'], ['He / She / It', 'is']].forEach(([a, b], i) => { S.txt('a' + i, a, 380, 200 + i * 90, { size: 34 }); S.txt('b' + i, b, 680, 200 + i * 90, { size: 40, color: 'y' }); }); } },
        { say: '주어가 **3인칭 단수**이고 현재일 때, 일반동사 끝에 **-s / -es**를 붙여요. She play**s**, He watch**es**, Tom ha**s**.',
          run: S => { S.clear(); S.title('t', '3인칭 단수 -s'); S.txt('a', 'I play → She plays', 480, 220, { size: 40, color: 'y' }); S.txt('b', 'You watch → He watches', 480, 310, { size: 40, color: 'g' }); S.txt('c', 'They have → It has', 480, 400, { size: 40, color: 'b' }); } },
        { say: '일반동사의 의문문·부정문에는 **do / does**를 써요. 3인칭 단수면 **does**, 그리고 동사는 **원형**! Does she **like** milk? He doesn\'t **play**.',
          run: S => { S.clear(); S.title('t', 'do / does'); S.txt('a', 'Do you like it?', 480, 230, { size: 40, color: 'y' }); S.txt('b', 'Does she like it?', 480, 320, { size: 40, color: 'g' }); S.txt('c', "He doesn't play.", 480, 410, { size: 40, color: 'b' }); } }
      ],
      lab: { intro: '주어와 때를 보고 빈칸에 알맞은 동사를 고르세요. **연속 정답** 기록에 도전해요!',
        mount(A) {
          const B = board(A);
          quick(A, B, { items: [
            ['She ___ soccer every day.', 'plays', 'play', '3인칭 단수 현재 → 동사 + s'],
            ['They ___ students.', 'are', 'is', '주어가 여럿이면 are'],
            ['I ___ very hungry now.', 'am', 'is', 'I는 am'],
            ['My brother ___ TV now.', 'is watching', 'watching', '현재진행형은 be동사 + ing'],
            ['He ___ like milk.', "doesn't", "don't", '3인칭 단수 부정은 doesn’t'],
            ['___ you like pizza?', 'Do', 'Does', 'you는 Do'],
            ['___ she have a cat?', 'Does', 'Do', '3인칭 단수 의문문은 Does'],
            ['Tom and Jane ___ friends.', 'are', 'is', 'A and B는 복수'],
            ['The dog ___ very fast.', 'runs', 'run', 'The dog = it → runs'],
            ['We ___ to school by bus.', 'go', 'goes', 'We는 복수 → 원형'],
            ['She ___ her homework yesterday.', 'did', 'does', 'yesterday → 과거 did'],
            ['There ___ two apples on the table.', 'are', 'is', 'two apples는 복수'],
            ['He ___ happy last week.', 'was', 'were', '3인칭 단수 과거 be동사는 was'],
            ['They ___ at home yesterday.', 'were', 'was', '복수 과거 be동사는 were'],
            ['My mom ___ English.', 'teaches', 'teach', '-ch로 끝나면 -es'],
            ['Does he ___ a bike?', 'have', 'has', 'does 뒤에는 동사원형']
          ], onChange: s => { A.read(A.M(`맞힌 문제 **${s.right} / ${s.n}** · 연속 **${s.streak}** (최고 ${s.best})`)); A.check(s); } });
          A.setBar(A.M('I am · you/복수 are · 3인칭 단수 is, 동사+s, does'));
          A.missions([
            { t: '다섯 문제를 맞히세요.', ok: s => s.right >= 5 },
            { t: '연속 여섯 문제를 맞히세요.', ok: s => s.best >= 6 },
            { t: '열두 문제를 맞히세요.', ok: s => s.right >= 12 }
          ]);
        } },
      gen: qs([
        ['빈칸에 알맞은 것은? "He ___ a student."', 'is', ['am', 'are', 'be'], '3인칭 단수 → is'],
        ['빈칸에 알맞은 것은? "She ___ to music every night."', 'listens', ['listen', 'listening', 'is listen'], '3인칭 단수 현재 → -s'],
        ['빈칸에 알맞은 것은? "___ your father work here?"', 'Does', ['Do', 'Is', 'Are'], '3인칭 단수 일반동사 의문문'],
        ['빈칸에 알맞은 것은? "They ___ playing games now."', 'are', ['is', 'am', 'do'], '현재진행형: are + -ing'],
        ['빈칸에 알맞은 것은? "I ___ tired yesterday."', 'was', ['were', 'am', 'is'], 'I의 과거 be동사는 was']
      ]),
      summary: ['be동사: I am · you/복수 are · 3인칭 단수 is (과거 was/were)', '3인칭 단수 현재: 동사 + s/es (plays, watches, has)', '의문·부정: do/does + 동사원형 · 진행형: be + -ing'] }
  ];
})();
