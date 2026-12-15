/* 초등 다시 보기 — 수학 / 과학 / 사회·국어·영어 */
(function () {
  const { qs, board, bins, match, order, quick, div, esc, svg, text, clamp, shuffle } = window.SK;
  const P1 = '초등 수학', P2 = '초등 과학', P3 = '초등 사회·국어·영어';
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const gcd = (a, b) => b ? gcd(b, a % b) : a;

  window.ELM1 = [
    /* ───────── 곱셈 배열 ───────── */
    { id: 'el-1', part: P1, t: '곱셈과 구구단', lead: '사탕을 직사각형으로 늘어놓으면 곱셈이 보여요.',
      tool: { t: '사탕 배열판', d: '가로·세로 줄 수를 바꿔 사탕을 직사각형으로 놓으며 곱셈과 교환법칙 익히기', icon: 'dots', field: '수와 연산' },
      words: [['곱셈', '같은 수를 여러 번 더하는 것을 간단히 나타낸 계산'], ['구구단', '1부터 9까지 두 수의 곱을 정리한 표'], ['교환법칙', '곱하는 순서를 바꿔도 결과가 같음 (3×4 = 4×3)'], ['배열', '물건을 줄과 칸에 맞춰 가지런히 놓은 것']],
      video: [
        { say: '사탕이 한 줄에 4개씩 3줄 있으면 모두 몇 개일까요? 4 + 4 + 4 = 12. 이것을 짧게 **4 × 3 = 12**라고 써요. 곱셈은 **같은 수를 여러 번 더하기**예요.',
          run: S => { S.clear(); S.title('t', '같은 수 여러 번 더하기'); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) S.circ('d' + r + c, 340 + c * 80, 170 + r * 80, 24, { fill: 'y', color: 'y' }); S.txt('a', '4 + 4 + 4 = 4 × 3 = 12', 480, 460, { size: 34, color: 'g' }); } },
        { say: '같은 사탕 판을 옆으로 돌리면 한 줄에 3개씩 4줄이 돼요. 개수는 그대로 12개! 그래서 **4 × 3 = 3 × 4**예요. 곱하는 순서를 바꿔도 같아요.',
          run: S => { S.clear(); S.title('t', '돌려도 같아요'); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) S.circ('a' + r + c, 150 + c * 60, 200 + r * 60, 18, { fill: 'y', color: 'y' }); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) S.circ('b' + r + c, 620 + c * 60, 170 + r * 60, 18, { fill: 'b', color: 'b' }); S.txt('e', '4 × 3 = 3 × 4', 480, 470, { size: 34, color: 'g' }); } },
        { say: '구구단을 외워 두면 곱셈이 빨라져요. 헷갈리는 **7단, 8단**은 사탕 판으로 떠올려 보세요. 7 × 8 = 56!',
          run: S => { S.clear(); S.title('t', '구구단'); S.txt('a', '7 × 8 = 56', 480, 270, { size: 80, color: 'y' }); S.txt('b', '5 6 7 8 → 56 = 7 × 8', 480, 380, { size: 28 }); } }
      ],
      lab: { intro: '가로(한 줄에 몇 개)와 세로(몇 줄)를 바꿔 사탕을 늘어놓으세요. 사탕 **24개**를 직사각형으로 놓는 방법을 모두 찾아보세요!',
        mount(A) {
          let c = 4, r = 3; const found = new Set(); let made78 = false;
          A.slider('가로 (한 줄에 몇 개)', 1, 9, 1, c, v => { c = v; draw(); });
          A.slider('세로 (몇 줄)', 1, 9, 1, r, v => { r = v; draw(); });
          const s = svg(A, 520, 380), g = A.svgEl('g', {}, s);
          const CAND = ['#FF6B6B', '#FFC61A', '#4CC38A', '#5AA0E5', '#B07CE8'];
          function draw() {
            g.innerHTML = '';
            const cell = Math.min(46, 460 / 9);
            const ox = 260 - c * cell / 2, oy = 190 - r * cell / 2;
            for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) A.svgEl('circle', { cx: ox + x * cell + cell / 2, cy: oy + y * cell + cell / 2, r: cell * 0.36, fill: CAND[(x + y) % 5] }, g);
            for (let y = 0; y < r; y++) text(A, g, ox - 14, oy + y * cell + cell / 2 + 5, String(c * (y + 1)), { size: 12, fill: 'var(--muted)', anchor: 'end' });
            text(A, g, 260, 370, `${c} × ${r} = ${c * r}`, { size: 26, bold: true });
            if (c * r === 24) found.add(c + 'x' + r);
            if ((c === 7 && r === 8) || (c === 8 && r === 7)) made78 = true;
            A.read(A.M(`사탕 **${c * r}**개 = ${Array(r).fill(c).join(' + ')}`) + '<br>' + A.M(`24개 놓는 방법 찾음: **${found.size} / 4** ${[...found].join(', ')}`));
            A.setBar(A.M('곱셈 = 같은 수 여러 번 더하기 · 가로 × 세로 = 세로 × 가로'));
            A.check({ made78, n: found.size });
          }
          A.missions([
            { t: '7 × 8 사탕 판을 만들어 개수를 세어 보세요.', ok: s => s.made78 },
            { t: '사탕 24개를 직사각형으로 놓는 방법 두 가지를 찾으세요.', ok: s => s.n >= 2 },
            { t: '24개를 놓는 방법 네 가지를 모두 찾으세요 (한 줄 9개까지).', ok: s => s.n >= 4 }
          ]);
          draw();
        } },
      gen: [
        R => { const a = R.int(2, 9), b = R.int(2, 9); return R.mc(String(a * b), [], `${a}단: ${a} × ${b} = ${a * b}`, `${a} × ${b} = ?`); },
        R => { const a = R.int(2, 9), b = R.int(2, 9); return R.mc(`${b} × ${a}`, [`${a} + ${b}`, `${a} × ${a}`, `${b} × ${b}`], '곱하는 순서를 바꿔도 같아요.', `${a} × ${b}와 결과가 같은 것은?`); },
        R => { const a = R.int(3, 9), n = R.int(3, 5); return R.mc(`${a} × ${n}`, [`${a} + ${n}`, `${n} × ${n}`, `${a} × ${a}`], '같은 수를 여러 번 더하면 곱셈이에요.', `${Array(n).fill(a).join(' + ')}를 곱셈식으로 나타내면?`); },
        R => { const a = R.int(3, 9), b = R.int(3, 9); return R.mc(String(a * b), [], '가로 × 세로로 세어요.', `한 줄에 ${a}개씩 ${b}줄로 놓인 사탕은 모두 몇 개?`); },
        R => { const b = R.int(2, 9), a = R.int(2, 9); return R.mc(String(a), [], `${b} × ${a} = ${a * b}`, `${b} × □ = ${a * b}일 때 □는?`); }
      ],
      summary: ['곱셈: 같은 수를 여러 번 더하기 (4+4+4 = 4×3)', '교환법칙: a × b = b × a', '직사각형 배열: 가로 × 세로 = 전체 개수'] },

    /* ───────── 분수 피자 ───────── */
    { id: 'el-2', part: P1, t: '분수와 크기 비교', lead: '피자를 똑같이 나눠 먹으며 분수를 이해해요.',
      tool: { t: '분수 피자 가게', d: '피자 두 판을 나누고 색칠해 분수의 크기를 비교하고 크기가 같은 분수 찾기', icon: 'pizza', field: '수와 연산' },
      words: [['분수', '전체를 똑같이 나눈 것 중 몇 개인지 나타낸 수'], ['분모', '전체를 똑같이 나눈 수 (아래쪽 수)'], ['분자', '그중 차지하는 개수 (위쪽 수)'], ['크기가 같은 분수', '1/2 = 2/4 = 3/6처럼 크기가 같은 분수'], ['약분', '분모와 분자를 같은 수로 나눠 간단히 하는 것']],
      video: [
        { say: '피자 한 판을 **똑같이 4조각**으로 나누고 그중 3조각을 먹었어요. 이것을 **4분의 3**, 3/4이라고 써요. 아래 4는 **분모**, 위 3은 **분자**예요.',
          run: S => { S.clear(); S.title('t', '4분의 3'); for (let i = 0; i < 4; i++) { const a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = a0 + Math.PI / 2; S.path('p' + i, `M300 290 L${300 + 130 * Math.cos(a0)} ${290 + 130 * Math.sin(a0)} A130 130 0 0 1 ${300 + 130 * Math.cos(a1)} ${290 + 130 * Math.sin(a1)}Z`, { color: 'w', fill: i < 3 ? 'y' : undefined, fo: .6 }); } S.txt('f', '3', 640, 250, { size: 60, color: 'y' }); S.line('l', 600, 270, 680, 270, { color: 'w', w: 4 }); S.txt('d', '4', 640, 330, { size: 60 }); S.txt('a', '← 분자', 760, 250, { size: 22, color: 'y' }); S.txt('b', '← 분모', 760, 330, { size: 22 }); } },
        { say: '피자를 2조각으로 나눠 1조각 먹은 것과, 4조각으로 나눠 2조각 먹은 것은 양이 같아요. **1/2 = 2/4**. 이런 분수를 **크기가 같은 분수**라고 해요.',
          run: S => { S.clear(); S.title('t', '1/2 = 2/4'); S.path('a', 'M300 160 A130 130 0 0 1 300 420Z', { color: 'y', fill: 'y', fo: .6 }); S.circ('ac', 300, 290, 130, { color: 'w' }); S.path('b', 'M660 160 A130 130 0 0 1 660 420Z', { color: 'g', fill: 'g', fo: .6 }); S.circ('bc', 660, 290, 130, { color: 'w' }); S.line('bl', 530, 290, 790, 290, { color: 'w', w: 2 }); S.line('bv', 660, 160, 660, 420, { color: 'w', w: 2 }); } },
        { say: '분모가 같으면 분자가 큰 쪽이 커요. 분자가 같으면 **분모가 작을수록** 한 조각이 커서 더 커요. 1/3은 1/5보다 커요!',
          run: S => { S.clear(); S.title('t', '크기 비교'); S.txt('a', '3/7 < 5/7', 480, 230, { size: 50, color: 'y' }); S.txt('b', '1/3 > 1/5', 480, 350, { size: 50, color: 'g' }); } }
      ],
      lab: { intro: '왼쪽·오른쪽 피자의 **조각 수(분모)**와 **색칠한 조각(분자)**을 정하세요. 두 피자를 비교해 봐요.',
        mount(A) {
          let d1 = 4, n1 = 3, d2 = 8, n2 = 4, eq = false, made34 = false, tricky = false;
          const s1 = A.slider('왼쪽 피자 조각 수 (분모)', 2, 12, 1, d1, v => { d1 = v; if (n1 > d1) { n1 = d1; a1.set(n1); } draw(); });
          const a1 = A.slider('왼쪽 색칠 (분자)', 0, 12, 1, n1, v => { n1 = Math.min(v, d1); draw(); });
          A.slider('오른쪽 피자 조각 수 (분모)', 2, 12, 1, d2, v => { d2 = v; if (n2 > d2) { n2 = d2; a2.set(n2); } draw(); });
          const a2 = A.slider('오른쪽 색칠 (분자)', 0, 12, 1, n2, v => { n2 = Math.min(v, d2); draw(); });
          const s = svg(A, 520, 320), g = A.svgEl('g', {}, s);
          function pizza(cx, d, n, col) {
            A.svgEl('circle', { cx, cy: 140, r: 112, fill: '#F4D58D', stroke: '#C98A2A', 'stroke-width': 6 }, g);
            for (let i = 0; i < d; i++) {
              const a0 = -Math.PI / 2 + i * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d, R = 104;
              const p = `M${cx} 140 L${cx + R * Math.cos(a0)} ${140 + R * Math.sin(a0)} A${R} ${R} 0 ${d === 1 ? 1 : 0} 1 ${cx + R * Math.cos(a1)} ${140 + R * Math.sin(a1)}Z`;
              A.svgEl('path', { d: p, fill: i < n ? col : '#FBE8B5', stroke: '#fff', 'stroke-width': 2 }, g);
              if (i < n) A.svgEl('circle', { cx: cx + 60 * Math.cos((a0 + a1) / 2), cy: 140 + 60 * Math.sin((a0 + a1) / 2), r: Math.max(3, 9 - d / 2), fill: '#B83A2E' }, g);
            }
          }
          function draw() {
            g.innerHTML = '';
            pizza(130, d1, n1, '#E5675A'); pizza(390, d2, n2, '#E5675A');
            const v1 = n1 / d1, v2 = n2 / d2, cmp = Math.abs(v1 - v2) < 1e-9 ? '=' : v1 > v2 ? '>' : '<';
            text(A, g, 130, 290, `${n1}/${d1}`, { size: 30, bold: true }); text(A, g, 390, 290, `${n2}/${d2}`, { size: 30, bold: true });
            text(A, g, 260, 150, cmp, { size: 50, bold: true, fill: 'var(--brand)' });
            if (cmp === '=' && d1 !== d2 && n1 > 0) eq = true;
            if ((n1 === 3 && d1 === 4) || (n2 === 3 && d2 === 4)) made34 = true;
            if (cmp === '>' && n1 < n2) tricky = true;
            A.read(A.M(`왼쪽 **${n1}/${d1}** ${cmp} 오른쪽 **${n2}/${d2}**`) + '<br>' + A.M(cmp === '=' ? '크기가 같은 분수예요!' : `소수로 보면 ${v1.toFixed(2)} ${cmp} ${v2.toFixed(2)}`));
            A.setBar(A.M('분모 = 똑같이 나눈 수 · 분자 = 그중 몇 개 · 분모가 작을수록 한 조각이 커요'));
            A.check({ eq, made34, tricky });
          }
          A.missions([
            { t: '피자 하나를 3/4로 만드세요.', ok: s => s.made34 },
            { t: '분모가 다르지만 크기가 같은 두 분수를 만드세요.', ok: s => s.eq },
            { t: '왼쪽 분자가 더 작은데도 왼쪽이 더 크게 만들어 보세요.', ok: s => s.tricky }
          ]);
          draw();
        } },
      gen: [
        R => { const d = R.int(3, 9), n = R.int(1, d - 1); return R.mc(`${n}/${d}`, [`${d}/${n}`, `${d - n}/${d}`, `${n}/${d + 1}`], '분모는 나눈 수, 분자는 색칠한 수예요.', `피자를 똑같이 ${d}조각으로 나눠 ${n}조각을 먹었어요. 먹은 양은?`); },
        R => { const d = R.int(5, 9), a = R.int(1, d - 2), b = a + R.int(1, d - 1 - a); return R.mc(`${b}/${d}`, [`${a}/${d}`, '같다', '알 수 없다'], '분모가 같으면 분자가 큰 쪽이 커요.', `${a}/${d}와 ${b}/${d} 중 더 큰 것은?`); },
        R => { const a = R.int(2, 4), b = R.int(a + 1, 8); return R.mc(`1/${a}`, [`1/${b}`, '같다', '알 수 없다'], '분자가 같으면 분모가 작을수록 커요.', `1/${a}과 1/${b} 중 더 큰 것은?`); },
        R => { const k = R.int(2, 4), n = R.int(1, 2), d = n + R.int(1, 3); return R.mc(`${n * k}/${d * k}`, [`${n + k}/${d + k}`, `${n * k}/${d}`, `${n}/${d * k}`], '분모와 분자에 같은 수를 곱하면 크기가 같아요.', `${n}/${d}과 크기가 같은 분수는?`); },
        R => { const d = R.int(5, 12), a = R.int(1, Math.floor(d / 2)), b = R.int(1, d - a - 1); return R.mc(`${a + b}/${d}`, [`${a + b}/${2 * d}`, `${a * b}/${d}`, `${a + b + 1}/${d}`], '분모가 같으면 분자끼리 더해요.', `${a}/${d} + ${b}/${d} = ?`); }
      ],
      summary: ['분수 = 분자/분모 (똑같이 나눈 것 중 몇 개)', '분모가 같으면 분자가 큰 쪽이, 분자가 같으면 분모가 작은 쪽이 큼', '크기가 같은 분수: 분모·분자에 같은 수를 곱하거나 나눔 (1/2 = 2/4)'] },

    /* ───────── 넓이와 둘레 ───────── */
    { id: 'el-3', part: P1, t: '직사각형의 넓이와 둘레', lead: '울타리 길이가 같아도 넓이는 다를 수 있어요.',
      tool: { t: '농장 울타리', d: '직사각형 농장의 가로·세로를 바꿔 넓이와 둘레의 관계 탐구하기', icon: 'fence', field: '도형과 측정' },
      words: [['둘레', '도형의 가장자리를 한 바퀴 돈 길이'], ['넓이', '평면에서 도형이 차지하는 크기'], ['1 cm²', '한 변이 1 cm인 정사각형의 넓이'], ['직사각형의 넓이', '가로 × 세로'], ['직사각형의 둘레', '(가로 + 세로) × 2']],
      video: [
        { say: '직사각형의 **둘레**는 네 변의 길이를 모두 더한 거예요. 가로와 세로가 두 개씩 있으니 **(가로 + 세로) × 2**예요.',
          run: S => { S.clear(); S.title('t', '둘레'); S.rect('r', 280, 180, 400, 200, { color: 'y', w: 6 }); S.txt('a', '가로 8', 480, 170, { size: 26, color: 'y' }); S.txt('b', '세로 4', 720, 290, { size: 26, color: 'y' }); S.txt('c', '(8 + 4) × 2 = 24', 480, 450, { size: 32, color: 'g' }); } },
        { say: '**넓이**는 안쪽을 1 cm² 정사각형으로 빈틈없이 채운 개수예요. 한 줄에 8개씩 4줄이니 **가로 × 세로 = 32 cm²**예요.',
          run: S => { S.clear(); S.title('t', '넓이'); for (let y = 0; y < 4; y++) for (let x = 0; x < 8; x++) S.rect('c' + x + y, 280 + x * 50, 180 + y * 50, 48, 48, { color: 'g', fill: 'g', fo: .25 }); S.txt('c', '8 × 4 = 32 cm²', 480, 450, { size: 32, color: 'g' }); } },
        { say: '울타리(둘레)가 20 m로 같아도, 1 × 9 농장은 넓이 9, 5 × 5 농장은 넓이 25예요. 둘레가 같을 때는 **정사각형에 가까울수록** 넓어요.',
          run: S => { S.clear(); S.title('t', '둘레가 같아도'); S.rect('a', 120, 260, 360, 40, { color: 'r', fill: 'r', fo: .3 }); S.txt('a1', '9 × 1 = 9', 300, 340, { size: 26, color: 'r' }); S.rect('b', 600, 170, 200, 200, { color: 'g', fill: 'g', fo: .3 }); S.txt('b1', '5 × 5 = 25', 700, 410, { size: 26, color: 'g' }); } }
      ],
      lab: { intro: '가로와 세로를 바꿔 농장을 만드세요. 칸 하나는 1 m × 1 m예요. 둘레(울타리 길이)와 넓이를 비교해 보세요.',
        mount(A) {
          let w = 6, h = 4, s1 = false, s2 = false, s3 = false;
          A.slider('가로 (m)', 1, 12, 1, w, v => { w = v; draw(); });
          A.slider('세로 (m)', 1, 12, 1, h, v => { h = v; draw(); });
          const s = svg(A, 520, 400), g = A.svgEl('g', {}, s);
          function draw() {
            g.innerHTML = '';
            const c = 30, ox = 260 - w * c / 2, oy = 190 - h * c / 2;
            A.svgEl('rect', { x: 20, y: 10, width: 480, height: 360, fill: '#CDE8B5', rx: 10 }, g);
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) A.svgEl('rect', { x: ox + x * c, y: oy + y * c, width: c, height: c, fill: (x + y) % 2 ? '#8FCB6B' : '#A2D67F', stroke: '#6FAE4D', 'stroke-width': .5 }, g);
            A.svgEl('rect', { x: ox, y: oy, width: w * c, height: h * c, fill: 'none', stroke: '#8B5A2B', 'stroke-width': 5, 'stroke-dasharray': '10 4' }, g);
            text(A, g, 260, oy - 10, `가로 ${w} m`, { size: 14, bold: true }); text(A, g, ox + w * c + 10, 194, `세로 ${h} m`, { size: 14, bold: true, anchor: 'start' });
            const P = 2 * (w + h), S_ = w * h;
            text(A, g, 260, 392, `둘레 ${P} m · 넓이 ${S_} m²`, { size: 20, bold: true });
            if (S_ === 24) s1 = true;
            if (P === 20 && S_ === 25) s2 = true;
            if (S_ === 12 && P === 26) s3 = true;
            A.read(A.M(`둘레 = (${w} + ${h}) × 2 = **${P} m**`) + '<br>' + A.M(`넓이 = ${w} × ${h} = **${S_} m²**`));
            A.setBar(A.M('둘레 = (가로 + 세로) × 2 · 넓이 = 가로 × 세로'));
            A.check({ s1, s2, s3 });
          }
          A.missions([
            { t: '넓이가 24 m²인 농장을 만드세요.', ok: s => s.s1 },
            { t: '울타리가 20 m일 때 가장 넓은 농장을 만드세요.', ok: s => s.s2 },
            { t: '넓이가 12 m²이면서 울타리가 가장 긴 농장을 만드세요.', ok: s => s.s3 }
          ]);
          draw();
        } },
      gen: [
        R => { const w = R.int(3, 12), h = R.int(2, 9); return R.mc(String(w * h), [String(2 * (w + h))], '넓이 = 가로 × 세로', `가로 ${w} cm, 세로 ${h} cm인 직사각형의 넓이는 몇 cm²?`); },
        R => { const w = R.int(3, 12), h = R.int(2, 9); return R.mc(String(2 * (w + h)), [String(w * h), String(w + h)], '둘레 = (가로 + 세로) × 2', `가로 ${w} cm, 세로 ${h} cm인 직사각형의 둘레는 몇 cm?`); },
        R => { const a = R.int(2, 12); return R.mc(String(a * a), [String(4 * a)], '정사각형 넓이 = 한 변 × 한 변', `한 변이 ${a} cm인 정사각형의 넓이는 몇 cm²?`); },
        R => { const a = R.int(2, 15); return R.mc(String(4 * a), [String(a * a)], '정사각형 둘레 = 한 변 × 4', `한 변이 ${a} cm인 정사각형의 둘레는 몇 cm?`); },
        R => { const w = R.int(3, 9), h = R.int(2, 9); return R.mc(String(h), [], '넓이 ÷ 가로 = 세로', `넓이가 ${w * h} cm²이고 가로가 ${w} cm인 직사각형의 세로는?`); }
      ],
      summary: ['직사각형 둘레 = (가로 + 세로) × 2', '직사각형 넓이 = 가로 × 세로 (단위 cm², m²)', '둘레가 같으면 정사각형에 가까울수록 넓이가 큼'] }
  ];

  window.ELM2 = [
    /* ───────── 물의 상태 변화 ───────── */
    { id: 'el-5', part: P2, t: '물의 세 가지 상태', lead: '얼음, 물, 수증기 — 온도에 따라 알갱이가 달라져요.',
      tool: { t: '물 알갱이 온도계', d: '온도를 바꿔 얼음·물·수증기 알갱이의 움직임을 보고 상태 변화 이름 붙이기', icon: 'drop', field: '물질' },
      words: [['고체', '모양과 부피가 일정한 상태 (얼음)'], ['액체', '모양은 그릇에 따라 변하고 부피는 일정한 상태 (물)'], ['기체', '모양과 부피가 일정하지 않은 상태 (수증기)'], ['증발', '액체 표면에서 기체로 변하는 것'], ['응결', '기체가 액체로 변하는 것'], ['끓음', '액체 속까지 기체로 변하며 거품이 생기는 것 (물 100 °C)']],
      video: [
        { say: '물은 세 가지 모습이 있어요. 단단한 **얼음(고체)**, 흐르는 **물(액체)**, 눈에 안 보이는 **수증기(기체)**예요.',
          run: S => { S.clear(); S.title('t', '물의 세 가지 상태'); [['🧊', '고체'], ['💧', '액체'], ['♨', '기체']].forEach(([e, n], i) => { S.txt('e' + i, e, 220 + i * 260, 260, { size: 80 }); S.txt('n' + i, n, 220 + i * 260, 360, { size: 28, color: 'y' }); }); } },
        { say: '물을 아주 작은 알갱이로 생각해 봐요. 얼음에서는 알갱이가 **꼭 붙어 제자리에서 떨고**, 물에서는 **서로 미끄러지며 움직이고**, 수증기에서는 **멀리멀리 날아다녀요**.',
          run: S => { S.clear(); S.title('t', '알갱이 모습'); for (let i = 0; i < 9; i++) S.circ('a' + i, 170 + (i % 3) * 40, 230 + Math.floor(i / 3) * 40, 16, { fill: 'b', color: 'b' }); for (let i = 0; i < 9; i++) S.circ('b' + i, 430 + (i * 37) % 120, 300 - (i * 23) % 80, 16, { fill: 'b', color: 'b' }); for (let i = 0; i < 6; i++) S.circ('c' + i, 650 + (i * 71) % 220, 160 + (i * 97) % 240, 16, { fill: 'b', color: 'b' }); } },
        { say: '얼음이 녹으면 **융해**, 물이 얼면 **응고**, 물이 수증기가 되면 **증발**(끓으면 **끓음**), 수증기가 물방울이 되면 **응결**이에요. 차가운 컵 표면의 물방울이 응결이에요!',
          run: S => { S.clear(); S.title('t', '상태 변화'); S.txt('a', '고체 ⇄ 액체 ⇄ 기체', 480, 220, { size: 40, color: 'y' }); S.txt('b', '융해 →  ← 응고', 330, 300, { size: 24 }); S.txt('c', '증발 →  ← 응결', 640, 300, { size: 24 }); S.txt('d', '🥤💦 컵 표면 물방울 = 응결', 480, 400, { size: 28, color: 'g' }); } }
      ],
      lab: { intro: '온도 슬라이더를 움직여 알갱이가 어떻게 변하는지 보세요. 아래 생활 속 장면도 상태 변화 이름별로 나누세요.',
        mount(A) {
          let T = -10, raf = 0, seen = new Set(), binOk = false;
          A.slider('온도 (°C)', -20, 120, 1, T, v => { T = v; }, v => v + ' °C');
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 260', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          div(B, 'gk-cap', '생활 속 상태 변화 나누기');
          bins(A, B, { bins: [['융해', '🧊→💧 융해'], ['응고', '💧→🧊 응고'], ['증발', '💧→♨ 증발·끓음'], ['응결', '♨→💧 응결']], items: [['아이스크림이 녹는다', '융해'], ['고드름이 녹는다', '융해'], ['물을 냉동실에 넣으면 언다', '응고'], ['젖은 빨래가 마른다', '증발'], ['주전자 물이 끓는다', '증발'], ['차가운 컵 표면에 물방울이 맺힌다', '응결'], ['새벽 풀잎의 이슬', '응결'], ['추운 날 호수가 언다', '응고']], onChange: st => { binOk = st.ok; } });
          const P = Array.from({ length: 30 }, (_, i) => ({ gx: 200 + (i % 6) * 24, gy: 100 + Math.floor(i / 6) * 24, x: 0, y: 0, vx: 0, vy: 0 }));
          P.forEach(p => { p.x = p.gx; p.y = p.gy; });
          let lastState = '';
          function frame() {
            g.innerHTML = '';
            const st = T < 0 ? 's' : T < 100 ? 'l' : 'g';
            if (T === 0) seen.add('melt'); if (T >= 100) seen.add('boil');
            seen.add(st);
            A.svgEl('rect', { x: 150, y: 40, width: 220, height: 190, rx: 10, fill: st === 's' ? '#DDF1FF' : st === 'l' ? '#CFE6FF' : 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            P.forEach((p, i) => {
              if (st === 's') { p.x += (p.gx - p.x) * .3 + (Math.random() - .5) * 2.4; p.y += (p.gy - p.y) * .3 + (Math.random() - .5) * 2.4; }
              else {
                const sp = st === 'l' ? 1.2 + T / 60 : 4 + (T - 100) / 10;
                p.vx += (Math.random() - .5) * sp * .6; p.vy += (Math.random() - .5) * sp * .6 + (st === 'l' ? .35 : 0);
                const m = Math.hypot(p.vx, p.vy) || 1; if (m > sp) { p.vx *= sp / m; p.vy *= sp / m; }
                p.x += p.vx; p.y += p.vy;
                const top = st === 'l' ? 120 : 50;
                if (p.x < 162) { p.x = 162; p.vx = Math.abs(p.vx); } if (p.x > 358) { p.x = 358; p.vx = -Math.abs(p.vx); }
                if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); } if (p.y > 218) { p.y = 218; p.vy = -Math.abs(p.vy); }
              }
              A.svgEl('circle', { cx: p.x, cy: p.y, r: 9, fill: '#3B82F6', 'fill-opacity': .85 }, g);
            });
            if (st !== 's') A.svgEl('line', { x1: 152, y1: st === 'l' ? 110 : -10, x2: 368, y2: st === 'l' ? 110 : -10, stroke: '#3B82F6', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, g);
            text(A, g, 440, 110, `${T} °C`, { size: 30, bold: true, fill: T < 0 ? '#3B82F6' : T >= 100 ? '#E5462F' : 'var(--ink)' });
            text(A, g, 440, 150, st === 's' ? '🧊 얼음 (고체)' : st === 'l' ? '💧 물 (액체)' : '♨ 수증기 (기체)', { size: 17, bold: true });
            text(A, g, 75, 110, st === 's' ? '제자리에서' : st === 'l' ? '미끄러지며' : '멀리', { size: 13, fill: 'var(--muted)' }); text(A, g, 75, 130, st === 's' ? '떨어요' : st === 'l' ? '움직여요' : '날아다녀요', { size: 13, fill: 'var(--muted)' });
            if (st !== lastState) { lastState = st; upd(); }
            raf = requestAnimationFrame(frame);
          }
          function upd() {
            A.read(A.M(`본 상태: ${['s', 'l', 'g'].filter(x => seen.has(x)).map(x => ({ s: '고체', l: '액체', g: '기체' })[x]).join(', ') || '-'}`));
            A.setBar(A.M('0 °C에서 얼음이 녹고(융해) · 100 °C에서 물이 끓어요(끓음)'));
            A.check({ three: seen.has('s') && seen.has('l') && seen.has('g'), melt: seen.has('melt'), binOk });
          }
          const tick = setInterval(upd, 500);
          A.missions([
            { t: '얼음·물·수증기 세 상태를 모두 만들어 보세요.', ok: s => s.three },
            { t: '얼음이 녹기 시작하는 온도(0 °C)에 맞춰 보세요.', ok: s => s.melt },
            { t: '생활 속 장면 여덟 개를 상태 변화별로 나누세요.', ok: s => s.binOk }
          ]);
          raf = requestAnimationFrame(frame);
          return { destroy() { cancelAnimationFrame(raf); clearInterval(tick); } };
        } },
      gen: qs([
        ['모양과 부피가 일정한 물의 상태는?', '얼음 (고체)', ['물 (액체)', '수증기 (기체)', '모두'], '알갱이가 꼭 붙어 있어요.'],
        ['젖은 빨래가 마르는 현상은?', '증발', ['응결', '응고', '융해'], '물이 수증기가 되어 날아가요.'],
        ['차가운 컵 표면에 물방울이 맺히는 현상은?', '응결', ['증발', '끓음', '융해'], '공기 중 수증기가 물이 돼요.'],
        ['물이 끓는 온도는?', '100 °C', ['0 °C', '50 °C', '37 °C'], '1기압에서 100 °C예요.'],
        ['물이 얼어 얼음이 되면 부피는?', '늘어난다', ['줄어든다', '그대로다', '없어진다'], '그래서 겨울에 수도관이 터지기도 해요.']
      ]),
      summary: ['고체(얼음)·액체(물)·기체(수증기)', '융해 ⇄ 응고 · 증발(끓음) ⇄ 응결', '0 °C에서 얼음이 녹고, 100 °C에서 물이 끓음'] },

    /* ───────── 달의 모양 ───────── */
    { id: 'el-6', part: P2, t: '달의 모양 변화', lead: '달은 약 30일마다 초승달 → 보름달 → 그믐달로 바뀌어요.',
      tool: { t: '달 모양 관측소', d: '날짜를 넘기며 지구·달·태양의 위치와 지구에서 본 달의 모양 함께 보기', icon: 'moon', field: '지구와 우주' },
      words: [['초승달', '음력 2~3일쯤 오른쪽이 가늘게 빛나는 달'], ['상현달', '음력 7~8일쯤 오른쪽 반이 빛나는 달'], ['보름달', '음력 15일쯤 둥근 달'], ['하현달', '음력 22~23일쯤 왼쪽 반이 빛나는 달'], ['그믐달', '음력 27~28일쯤 왼쪽이 가늘게 빛나는 달']],
      video: [
        { say: '달은 스스로 빛을 내지 못해요. **햇빛을 받은 쪽**만 밝게 보여요. 달이 지구 둘레를 돌면서 우리가 보는 밝은 부분이 달라져요.',
          run: S => { S.clear(); S.title('t', '달은 햇빛을 반사해요'); S.txt('s', '☀', 820, 300, { size: 90 }); S.circ('e', 400, 300, 50, { fill: 'b', color: 'b' }); S.circ('m', 220, 300, 26, { color: 'w', fill: 'w', fo: .2 }); S.path('ml', 'M220 274 A26 26 0 0 1 220 326Z', { color: 'y', fill: 'y', fo: .9 }); S.txt('a', '지구', 400, 390, { size: 22 }); S.txt('b', '달', 220, 360, { size: 22 }); } },
        { say: '순서대로 **초승달 → 상현달 → 보름달 → 하현달 → 그믐달**이에요. 오른쪽부터 차오르고, 왼쪽만 남으며 기울어요.',
          run: S => { S.clear(); S.title('t', '달의 모양 순서'); ['초승달', '상현달', '보름달', '하현달', '그믐달'].forEach((n, i) => { S.txt('m' + i, ['🌒', '🌓', '🌕', '🌗', '🌘'][i], 140 + i * 170, 270, { size: 70 }); S.txt('n' + i, n, 140 + i * 170, 360, { size: 22, color: 'y' }); }); } },
        { say: '같은 모양의 달이 다시 보이기까지 **약 30일**이 걸려요. 그래서 옛날 사람들은 달을 보고 날짜를 셌어요. 이것이 **음력**이에요.',
          run: S => { S.clear(); S.title('t', '약 30일 주기'); S.txt('a', '🌑 → 🌒 → 🌓 → 🌔 → 🌕 → 🌖 → 🌗 → 🌘', 480, 280, { size: 44 }); S.txt('b', '약 29.5일', 480, 390, { size: 30, color: 'y' }); } }
      ],
      lab: { intro: '날짜(음력)를 넘기면 왼쪽은 우주에서 본 모습, 오른쪽은 **지구에서 본 달**이에요. 태양은 오른쪽에 있어요.',
        mount(A) {
          let day = 3; const seen = new Set();
          A.slider('음력 날짜', 1, 29, 1, day, v => { day = v; draw(); }, v => v + '일');
          const s = svg(A, 520, 320), g = A.svgEl('g', {}, s);
          const NAME = d => d <= 1 || d >= 29 ? '삭 (안 보여요)' : d <= 5 ? '초승달' : d <= 9 ? '상현달' : d <= 13 ? '차오르는 달' : d <= 17 ? '보름달' : d <= 20 ? '기우는 달' : d <= 24 ? '하현달' : '그믐달';
          function phase(cx, cy, r, d) {
            const p = (d - 1) / 29.5 * 2 * Math.PI, rx = Math.abs(r * Math.cos(p));
            A.svgEl('circle', { cx, cy, r, fill: '#2B3350' }, g);
            let path;
            if (p < Math.PI) path = `M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} A${rx} ${r} 0 0 ${p < Math.PI / 2 ? 0 : 1} ${cx} ${cy - r}Z`;
            else path = `M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} A${rx} ${r} 0 0 ${p < 1.5 * Math.PI ? 0 : 1} ${cx} ${cy - r}Z`;
            A.svgEl('path', { d: path, fill: '#FFE89A' }, g);
          }
          function draw() {
            g.innerHTML = '';
            A.svgEl('rect', { x: 0, y: 0, width: 520, height: 320, fill: '#0E1530', rx: 12 }, g);
            text(A, g, 290, 166, '☀ →', { size: 22, fill: '#FFD23F' });
            const ex = 150, ey = 160, R = 100, a = (day - 1) / 29.5 * 2 * Math.PI;
            A.svgEl('circle', { cx: ex, cy: ey, r: R, fill: 'none', stroke: '#3A4470', 'stroke-dasharray': '4 5' }, g);
            A.svgEl('circle', { cx: ex, cy: ey, r: 24, fill: '#3B82F6' }, g);
            const mx = ex + R * Math.cos(a), my = ey - R * Math.sin(a);
            A.svgEl('circle', { cx: mx, cy: my, r: 13, fill: '#2B3350' }, g);
            A.svgEl('path', { d: `M${mx} ${my - 13} A13 13 0 0 1 ${mx} ${my + 13}Z`, fill: '#FFE89A' }, g);
            text(A, g, ex, ey + 5, '지구', { size: 11, fill: '#fff', bold: true });
            phase(410, 140, 80, day);
            text(A, g, 410, 260, NAME(day), { size: 22, bold: true, fill: '#FFE89A' });
            text(A, g, 410, 290, `음력 ${day}일`, { size: 14, fill: '#B8C2E8' });
            const n = NAME(day); seen.add(n);
            A.read(A.M(`지금: **${n}** · 찾은 모양 ${['초승달', '상현달', '보름달', '하현달', '그믐달'].filter(x => seen.has(x)).length} / 5`));
            A.setBar(A.M('초승달 → 상현달 → 보름달 → 하현달 → 그믐달 (약 30일)'));
            A.check({ full: seen.has('보름달'), half: seen.has('상현달') && seen.has('하현달'), all: ['초승달', '상현달', '보름달', '하현달', '그믐달'].every(x => seen.has(x)) });
          }
          A.missions([
            { t: '보름달을 찾으세요.', ok: s => s.full },
            { t: '상현달과 하현달을 모두 찾으세요.', ok: s => s.half },
            { t: '다섯 가지 달 모양을 모두 찾으세요.', ok: s => s.all }
          ]);
          draw();
        } },
      gen: qs([
        ['음력 15일쯤 볼 수 있는 달은?', '보름달', ['초승달', '그믐달', '상현달'], '둥글게 다 보여요.'],
        ['오른쪽 반이 밝게 보이는 달은?', '상현달', ['하현달', '그믐달', '보름달'], '음력 7~8일쯤이에요.'],
        ['달이 밝게 보이는 까닭은?', '햇빛을 반사하기 때문', ['스스로 빛을 내서', '지구 빛을 받아서', '달에 불이 있어서'], '달은 스스로 빛나지 않아요.'],
        ['같은 모양의 달이 다시 보이기까지 걸리는 기간은?', '약 30일', ['약 7일', '약 1년', '약 1일'], '약 29.5일이에요.'],
        ['초승달 다음에 볼 수 있는 달은?', '상현달', ['그믐달', '하현달', '초승달'], '오른쪽부터 차올라요.']
      ]),
      summary: ['달은 햇빛을 반사해서 밝게 보임', '초승달 → 상현달(오른쪽 반) → 보름달 → 하현달(왼쪽 반) → 그믐달', '같은 모양이 다시 보이기까지 약 30일 (음력)'] },

    /* ───────── 전기 회로 ───────── */
    { id: 'el-7', part: P2, t: '전기 회로: 직렬과 병렬', lead: '전지와 전구를 어떻게 연결하느냐에 따라 밝기가 달라요.',
      tool: { t: '꼬마전구 회로판', d: '전지·전구를 직렬·병렬로 연결하고 스위치·전구 빼기로 밝기와 연결 방식 비교하기', icon: 'bulb', field: '물리' },
      words: [['전기 회로', '전기가 흐르는 길'], ['직렬연결', '전지나 전구를 한 줄로 이어 연결하는 방법'], ['병렬연결', '전지나 전구를 여러 갈래로 나누어 연결하는 방법'], ['스위치', '전기가 흐르는 길을 이었다 끊었다 하는 장치'], ['전자석', '전기가 흐를 때만 자석이 되는 것']],
      video: [
        { say: '전구에 불이 켜지려면 전지의 **+극에서 나온 전기가 전구를 거쳐 −극으로 돌아오는** 길이 끊김 없이 이어져야 해요. 이 길이 **전기 회로**예요.',
          run: S => { S.clear(); S.title('t', '전기 회로'); S.rect('w', 260, 170, 440, 240, { color: 'w', w: 4 }); S.rect('b', 230, 250, 60, 80, { color: 'y', fill: 'y', fo: .4 }); S.txt('bb', '전지', 200, 300, { size: 20 }); S.circ('l', 480, 170, 28, { color: 'y', fill: 'y', fo: .8 }); S.txt('lb', '💡', 480, 130, { size: 30 }); } },
        { say: '전지 두 개를 **직렬**로 이으면 전구가 **더 밝아져요**. **병렬**로 이으면 밝기는 하나일 때와 비슷하지만 **더 오래** 켜져요.',
          run: S => { S.clear(); S.title('t', '전지의 연결'); S.txt('a', '🔋🔋 직렬 → 💡 더 밝게', 480, 240, { size: 36, color: 'y' }); S.txt('b', '🔋 / 🔋 병렬 → 💡 더 오래', 480, 340, { size: 36, color: 'g' }); } },
        { say: '전구 두 개를 **직렬**로 이으면 어둡고, 하나를 빼면 **둘 다 꺼져요**. **병렬**로 이으면 각각 밝고, 하나를 빼도 **나머지는 켜져 있어요**. 우리 집 전등은 병렬이에요!',
          run: S => { S.clear(); S.title('t', '전구의 연결'); S.txt('a', '💡💡 직렬: 어둡고, 하나 빼면 모두 꺼짐', 480, 240, { size: 28, color: 'r' }); S.txt('b', '💡 / 💡 병렬: 밝고, 하나 빼도 켜짐', 480, 340, { size: 28, color: 'g' }); } }
      ],
      lab: { intro: '전지와 전구의 연결을 고르고 스위치를 켜 보세요. **전구 하나 빼기**로 직렬과 병렬의 차이를 확인하세요.',
        mount(A) {
          let cell = '1', bulb = '1', on = true, removed = false, seen = {};
          A.choice('전지', [['1', '🔋 1개'], ['s', '직렬 2개'], ['p', '병렬 2개']], cell, v => { cell = v; draw(); });
          A.choice('전구', [['1', '💡 1개'], ['s', '직렬 2개'], ['p', '병렬 2개']], bulb, v => { bulb = v; removed = false; draw(); });
          A.button('스위치 켜기/끄기', () => { on = !on; draw(); }, true);
          A.button('전구 하나 빼기/끼우기', () => { if (bulb !== '1') { removed = !removed; draw(); } });
          const s = svg(A, 520, 320), g = A.svgEl('g', {}, s);
          function bulbSvg(x, y, br, gone) {
            if (gone) { A.svgEl('circle', { cx: x, cy: y, r: 16, fill: 'none', stroke: 'var(--muted)', 'stroke-dasharray': '3 3' }, g); text(A, g, x, y + 4, '빠짐', { size: 10, fill: 'var(--muted)' }); return; }
            if (br > 0) A.svgEl('circle', { cx: x, cy: y, r: 16 + 30 * br, fill: '#FFE14D', 'fill-opacity': .25 + .3 * br }, g);
            A.svgEl('circle', { cx: x, cy: y, r: 16, fill: br > 0 ? `rgb(255,${200 + 30 * br},${60 + 40 * br})` : '#ddd', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
          }
          function draw() {
            g.innerHTML = '';
            const V = cell === 's' ? 3 : 1.5, life = cell === 'p' ? 2 : 1;
            const W = (x1, y1, x2, y2) => A.svgEl('line', { x1, y1, x2, y2, stroke: on ? '#C98A2A' : 'var(--muted)', 'stroke-width': 4 }, g);
            const closed = on && !(bulb === 's' && removed);
            const each = !closed ? 0 : bulb === 's' ? V / 2 : V;
            const br = clamp(each / 3, 0, 1);
            // 바깥 선
            W(80, 60, 440, 60); W(440, 60, 440, 260); W(80, 260, 440, 260); W(80, 60, 80, 120); W(80, 200, 80, 260);
            // 전지
            const bat = (y) => { A.svgEl('rect', { x: 62, y, width: 36, height: 54, rx: 5, fill: '#3B82F6' }, g); A.svgEl('rect', { x: 72, y: y - 6, width: 16, height: 6, fill: '#3B82F6' }, g); text(A, g, 80, y + 32, '+', { size: 18, fill: '#fff', bold: true }); };
            if (cell === '1') bat(132);
            else if (cell === 's') { bat(100); bat(166); }
            else { W(30, 120, 130, 120); W(30, 200, 130, 200); W(30, 120, 30, 200); W(130, 120, 130, 200); A.svgEl('rect', { x: 18, y: 132, width: 24, height: 54, rx: 4, fill: '#3B82F6' }, g); A.svgEl('rect', { x: 118, y: 132, width: 24, height: 54, rx: 4, fill: '#3B82F6' }, g); A.svgEl('rect', { x: 60, y: 118, width: 40, height: 84, fill: 'var(--surface)' }, g); }
            // 스위치
            A.svgEl('rect', { x: 230, y: 252, width: 60, height: 16, fill: 'var(--surface)' }, g);
            A.svgEl('line', { x1: 232, y1: 260, x2: on ? 288 : 280, y2: on ? 260 : 236, stroke: 'var(--ink)', 'stroke-width': 4 }, g);
            text(A, g, 260, 290, on ? '스위치 ON' : '스위치 OFF', { size: 12, bold: true });
            // 전구
            if (bulb === '1') bulbSvg(260, 60, closed ? br : 0);
            else if (bulb === 's') { bulbSvg(200, 60, closed ? br : 0, false); bulbSvg(320, 60, closed ? br : 0, removed); }
            else { W(200, 60, 200, 160); W(320, 60, 320, 160); W(200, 160, 320, 160); A.svgEl('rect', { x: 210, y: 50, width: 100, height: 20, fill: 'var(--surface)' }, g); bulbSvg(200, 110, on ? br : 0); bulbSvg(320, 110, on ? br : 0, removed); W(200, 60, 210, 60); }
            const lit = closed || (bulb === 'p' && on);
            text(A, g, 470, 150, ['', '🔅', '🔆'][lit ? (br > .8 ? 2 : 1) : 0] || '·', { size: 26 });
            if (lit && br >= 1 && bulb !== 's') seen.bright = true;
            if (bulb === 'p' && removed && on) seen.par = true;
            if (bulb === 's' && removed && on) seen.ser = true;
            if (cell === 'p' && lit) seen.long = true;
            A.read(A.M(`전구 하나에 걸리는 전압 약 **${each.toFixed(1)} V** · 밝기 ${'★'.repeat(Math.round(br * 3)) || '꺼짐'} · 전지 사용 시간 **${life}배**`));
            A.setBar(A.M('전지 직렬 → 밝게 · 전지 병렬 → 오래 · 전구 병렬 → 하나 빼도 켜짐'));
            A.check(Object.assign({}, seen));
          }
          A.missions([
            { t: '전구를 가장 밝게 켜 보세요 (전지 직렬).', ok: s => s.bright },
            { t: '전구 직렬에서 하나를 빼면 어떻게 되는지 보세요.', ok: s => s.ser },
            { t: '전구 하나를 빼도 나머지가 켜지는 연결을 찾으세요.', ok: s => s.par },
            { t: '전지를 오래 쓸 수 있는 연결로 불을 켜세요.', ok: s => s.long }
          ]);
          draw();
        } },
      gen: qs([
        ['전지 두 개를 직렬로 연결하면 전구는?', '더 밝아진다', ['더 어두워진다', '꺼진다', '변화가 없다'], '전압이 커져요.'],
        ['전구 두 개를 직렬로 연결하고 하나를 빼면?', '나머지 전구도 꺼진다', ['나머지 전구가 더 밝아진다', '변화가 없다', '전지가 터진다'], '길이 하나라 끊겨요.'],
        ['우리 집 전등이 하나 꺼져도 다른 전등이 켜져 있는 까닭은?', '병렬로 연결되어 있어서', ['직렬로 연결되어 있어서', '전지가 많아서', '스위치가 없어서'], '갈래 길이 따로 있어요.'],
        ['전지 두 개를 병렬로 연결하면?', '전구를 더 오래 켤 수 있다', ['전구가 훨씬 밝아진다', '전구가 꺼진다', '전지가 빨리 닳는다'], '밝기는 비슷, 시간은 길게!'],
        ['전기 회로에서 전기의 흐름을 끊었다 이었다 하는 것은?', '스위치', ['전구', '전지', '전선'], '켜고 끄는 장치예요.']
      ]),
      summary: ['전기 회로: +극 → 전구 → −극으로 끊김 없이 이어진 길', '전지 직렬 → 밝게, 전지 병렬 → 오래', '전구 직렬 → 어둡고 하나 빼면 모두 꺼짐 · 병렬 → 밝고 하나 빼도 켜짐'] }
  ];

  window.ELM3 = [
    /* ───────── 방위와 축척 ───────── */
    { id: 'el-8', part: P3, t: '지도 읽기: 방위와 축척', lead: '8방위와 축척을 보고 마을 지도에서 길을 찾아요.',
      tool: { t: '마을 지도 길 찾기', d: '8방위 버튼으로 움직이며 "북동쪽으로 200 m" 같은 길 안내를 따라 목적지 찾기', icon: 'compass', field: '사회' },
      words: [['방위', '동·서·남·북처럼 방향을 나타내는 것'], ['8방위', '동·서·남·북에 북동·북서·남동·남서를 더한 방위'], ['축척', '실제 거리를 지도에 줄인 정도 (1칸 = 100 m)'], ['기호', '지도에서 건물이나 장소를 간단히 나타낸 그림'], ['등고선', '높이가 같은 곳을 이은 선']],
      video: [
        { say: '지도는 보통 **위쪽이 북쪽**이에요. 오른쪽은 **동쪽**, 왼쪽은 **서쪽**, 아래는 **남쪽**이죠. 그 사이 방향은 북동, 남동, 남서, 북서 — 모두 **8방위**예요.',
          run: S => { S.clear(); S.title('t', '8방위'); S.circ('c', 480, 300, 140, { color: 'w' }); [['북', 0], ['북동', 45], ['동', 90], ['남동', 135], ['남', 180], ['남서', 225], ['서', 270], ['북서', 315]].forEach(([n, d], i) => { const a = (d - 90) * Math.PI / 180; S.line('l' + i, 480, 300, 480 + 130 * Math.cos(a), 300 + 130 * Math.sin(a), { color: i % 2 ? 'm' : 'y', w: 2 }); S.txt('n' + i, n, 480 + 175 * Math.cos(a), 308 + 165 * Math.sin(a), { size: 22, color: i % 2 ? 'w' : 'y' }); }); } },
        { say: '지도는 실제 땅을 줄여서 그려요. **축척**이 "1칸 = 100 m"라면 지도에서 3칸은 실제로 **300 m**예요.',
          run: S => { S.clear(); S.title('t', '축척'); for (let i = 0; i < 3; i++) S.rect('r' + i, 300 + i * 120, 260, 120, 40, { color: 'y', fill: i % 2 ? 'y' : undefined, fo: .5 }); S.txt('a', '0      100      200      300 m', 480, 340, { size: 22 }); S.txt('b', '지도 3칸 = 실제 300 m', 480, 420, { size: 30, color: 'g' }); } },
        { say: '지도에는 학교 🏫, 병원 🏥, 우체국 📮 같은 **기호**가 있어요. 방위와 축척, 기호를 알면 처음 가는 곳도 찾아갈 수 있어요!',
          run: S => { S.clear(); S.title('t', '지도 기호'); [['🏫', '학교'], ['🏥', '병원'], ['📮', '우체국'], ['🌳', '공원'], ['🚉', '역']].forEach(([e, n], i) => { S.txt('e' + i, e, 140 + i * 170, 270, { size: 60 }); S.txt('n' + i, n, 140 + i * 170, 350, { size: 22, color: 'y' }); }); } }
      ],
      lab: { intro: '말풍선의 길 안내를 따라 🧒를 움직이세요. 지도 위쪽이 **북쪽**, **1칸 = 100 m**예요. 도착했다고 생각하면 **여기예요!**를 누르세요.',
        mount(A) {
          const N = 8, PL = [['🏫', '학교'], ['🏥', '병원'], ['📮', '우체국'], ['🌳', '공원'], ['🚉', '역'], ['🏪', '편의점'], ['📚', '도서관'], ['⛪', '교회']];
          const D = { 북: [0, -1], 북동: [1, -1], 동: [1, 0], 남동: [1, 1], 남: [0, 1], 남서: [-1, 1], 서: [-1, 0], 북서: [-1, -1] };
          let places, me, task, ok = 0, diag = false, start;
          A.button('새 길 안내', () => newTask(), true);
          const B = board(A);
          const msg = div(B, 'gk-card big');
          const sv = A.svgEl('svg', { viewBox: '0 0 360 360', width: '100%', style: 'max-width:380px;display:block;margin:0 auto' }, B), g = A.svgEl('g', {}, sv);
          const pad = div(B, 'gk-row'); pad.style.justifyContent = 'center';
          const fb = div(B, 'gk-card');
          [['북서', '↖'], ['북', '↑'], ['북동', '↗'], ['서', '←'], ['', ''], ['동', '→'], ['남서', '↙'], ['남', '↓'], ['남동', '↘']].forEach(([k, a]) => {
            const b = div(pad, 'gk-chip', k ? `${a} ${k}` : '🧒'); b.style.width = '30%'; b.style.justifyContent = 'center';
            if (k) b.onclick = () => { const [dx, dy] = D[k]; const nx = me[0] + dx, ny = me[1] + dy; if (nx >= 0 && ny >= 0 && nx < N && ny < N) { me = [nx, ny]; A.sfx('tick'); draw(); } };
          });
          const here = div(B, 'gk-row'); here.style.justifyContent = 'center';
          const hb = div(here, 'gk-chip', '📍 여기예요!'); hb.style.fontSize = '18px';
          hb.onclick = () => {
            if (me[0] === task.t[0] && me[1] === task.t[1]) { ok++; if (task.diag) diag = true; A.sfx('win'); fb.innerHTML = `✅ 정답! ${task.name ? task.name + '에 도착했어요.' : ''}`; setTimeout(newTask, 1200); }
            else { A.sfx('bad'); fb.innerHTML = '❌ 아직 아니에요. 방위와 거리를 다시 확인해 보세요.'; }
            upd();
          };
          function newTask() {
            const cells = shuffle(Array.from({ length: N * N }, (_, i) => [i % N, Math.floor(i / N)]));
            places = PL.map((p, i) => ({ e: p[0], n: p[1], x: cells[i][0], y: cells[i][1] }));
            let tries = 0;
            do {
              const s0 = places[ri(0, 7)];
              const legs = [], ks = Object.keys(D);
              let x = s0.x, y = s0.y, good = true, d = false;
              for (let l = 0; l < 2; l++) {
                let k; do k = ks[ri(0, 7)]; while (legs.length && (legs[0][0] === k || (D[k][0] === -D[legs[0][0]][0] && D[k][1] === -D[legs[0][0]][1])));
                const n = ri(1, 3), [dx, dy] = D[k];
                x += dx * n; y += dy * n; if (x < 0 || y < 0 || x >= N || y >= N) { good = false; break; }
                if (k.length === 2) d = true; legs.push([k, n]);
              }
              if (good && (x !== s0.x || y !== s0.y)) { const hit = places.find(p => p.x === x && p.y === y); task = { s: s0, legs, t: [x, y], diag: d, name: hit ? hit.n : '' }; break; }
            } while (++tries < 200);
            me = [task.s.x, task.s.y];
            msg.innerHTML = `${task.s.e} <b>${task.s.n}</b>에서 출발 → ` + task.legs.map(([k, n]) => `<b>${k}쪽</b>으로 <b>${n * 100} m</b>`).join(' → ') + ' 가면?';
            fb.innerHTML = '방위 버튼으로 움직이세요.'; draw();
          }
          function draw() {
            g.innerHTML = '';
            const c = 40, o = 20;
            for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) A.svgEl('rect', { x: o + x * c, y: o + y * c, width: c, height: c, fill: (x + y) % 2 ? '#EEF5E6' : '#E4EFD8', stroke: '#C9D9B8' }, g);
            places.forEach(p => text(A, g, o + p.x * c + c / 2, o + p.y * c + 28, p.e, { size: 22 }));
            text(A, g, o + me[0] * c + c / 2, o + me[1] * c + 26, '🧒', { size: 24 });
            A.svgEl('rect', { x: o + me[0] * c + 1, y: o + me[1] * c + 1, width: c - 2, height: c - 2, fill: 'none', stroke: 'var(--t3)', 'stroke-width': 3, rx: 4 }, g);
            text(A, g, 340, 14, '북 ↑', { size: 12, bold: true, fill: 'var(--t3)' });
            A.svgEl('line', { x1: 20, y1: 350, x2: 60, y2: 350, stroke: 'var(--ink)', 'stroke-width': 3 }, g); text(A, g, 110, 354, '1칸 = 100 m', { size: 11 });
            upd();
          }
          function upd() { A.read(A.M(`찾아간 곳 **${ok}**`)); A.setBar(A.M('지도 위쪽 = 북 · 오른쪽 = 동 · 축척 1칸 = 100 m')); A.check({ ok, diag }); }
          A.missions([
            { t: '길 안내를 따라 목적지를 한 번 찾으세요.', ok: s => s.ok >= 1 },
            { t: '북동·남서처럼 대각선 방위가 있는 길을 찾으세요.', ok: s => s.diag },
            { t: '목적지를 네 번 찾으세요.', ok: s => s.ok >= 4 }
          ]);
          newTask();
        } },
      gen: qs([
        ['일반적인 지도에서 위쪽은 어느 방위인가요?', '북쪽', ['남쪽', '동쪽', '서쪽'], '방위표가 없으면 위쪽이 북쪽이에요.'],
        ['북쪽과 동쪽 사이의 방위는?', '북동', ['남동', '북서', '남서'], '8방위 중 하나예요.'],
        ['축척이 1 cm = 100 m인 지도에서 5 cm는 실제로 몇 m?', '500 m', ['50 m', '5 m', '5000 m'], '5 × 100 = 500이에요.'],
        ['지도에서 높이가 같은 곳을 이은 선은?', '등고선', ['경도선', '도로', '하천'], '산의 높이를 알 수 있어요.'],
        ['지도에 기호를 쓰는 까닭은?', '여러 정보를 간단하고 알아보기 쉽게 나타내려고', ['지도를 예쁘게 하려고', '글자를 쓸 수 없어서', '축척을 바꾸려고'], '약속된 그림이에요.']
      ]),
      summary: ['지도 위쪽 = 북, 8방위: 북·북동·동·남동·남·남서·서·북서', '축척: 실제 거리를 줄인 정도 (1칸 = 100 m)', '기호와 등고선으로 장소와 높이를 나타냄'] },

    /* ───────── 맞춤법 ───────── */
    { id: 'el-9', part: P3, t: '헷갈리는 맞춤법', lead: '되/돼, 안/않, 웬/왠… 자주 틀리는 맞춤법을 게임으로 잡아요.',
      tool: { t: '맞춤법 스피드 퀴즈', d: '문장의 빈칸에 알맞은 말을 골라 자주 틀리는 맞춤법을 연속으로 맞히기', icon: 'pencil', field: '국어' },
      words: [['되/돼', '"돼"는 "되어"의 준말 — "되어"로 바꿔 말이 되면 "돼"'], ['안/않', '"안"은 "아니"의 준말(문장 앞), "않"은 "아니하"의 준말(-지 않다)'], ['웬/왠', '"왠지"만 "왠", 나머지는 "웬일·웬만큼"'], ['며칠', '"몇일"이 아니라 "며칠"이 맞음'], ['-ㄹ게', '"할께"가 아니라 "할게"']],
      video: [
        { say: '**되**와 **돼**가 헷갈리면 "**되어**"를 넣어 보세요. "그러면 안 **되어**" — 말이 되죠? 그러면 **돼**예요. "선생님이 **되어**고 싶다"는 어색하니까 "**되**고 싶다"예요.',
          run: S => { S.clear(); S.title('t', '되 / 돼'); S.txt('a', '돼 = 되어', 480, 200, { size: 44, color: 'y' }); S.txt('b', '그러면 안 돼 (= 안 되어) ✓', 480, 300, { size: 30, color: 'g' }); S.txt('c', '선생님이 되고 싶다 ✓', 480, 380, { size: 30, color: 'g' }); } },
        { say: '**안**은 "아니"를 줄인 말로 서술어 **앞**에 써요. "**안** 먹었다". **않**은 "아니하"를 줄인 말로 "-지 **않**다"처럼 **뒤**에 써요. "먹지 **않**았다".',
          run: S => { S.clear(); S.title('t', '안 / 않'); S.txt('a', '안 먹었다 (아니 먹었다)', 480, 230, { size: 34, color: 'y' }); S.txt('b', '먹지 않았다 (먹지 아니하였다)', 480, 330, { size: 34, color: 'g' }); } },
        { say: '"**왠지**"만 "왠"이고, 나머지는 "**웬**일, **웬**만큼"처럼 "웬"이에요. "**며칠**", "할**게**", "**금세**", "**오랜만**"도 자주 틀려요!',
          run: S => { S.clear(); S.title('t', '자주 틀리는 말'); ['왠지 / 웬일', '며칠 (몇일 ✗)', '할게 (할께 ✗)', '금세 (금새 ✗)', '오랜만 (오랫만 ✗)'].forEach((t, i) => S.txt('a' + i, t, 480, 160 + i * 70, { size: 30, color: i % 2 ? 'g' : 'y' })); } }
      ],
      lab: { intro: '문장의 빈칸에 알맞은 말을 고르세요. 틀리면 이유가 나와요. **연속 정답** 기록에 도전!',
        mount(A) {
          let st = { n: 0, right: 0, best: 0 };
          const B = board(A);
          quick(A, B, { items: [
            ['그렇게 하면 안 ___.', '돼', '되', '"안 되어"로 바꿔도 말이 되니까 "돼"예요.'],
            ['나는 커서 의사가 ___고 싶다.', '되', '돼', '"되어고"는 어색하니까 "되"예요.'],
            ['숙제를 ___ 했다.', '안', '않', '서술어 앞에는 "안(아니)"이에요.'],
            ['밥을 먹지 ___았다.', '않', '안', '"-지 않다"는 "아니하다"의 준말이에요.'],
            ['___일로 여기까지 왔어?', '웬', '왠', '"왠지"만 "왠"이에요.'],
            ['___ 기분이 좋다.', '왠지', '웬지', '"왜인지"의 준말이라 "왠지"예요.'],
            ['오늘이 ___이지?', '며칠', '몇일', '"며칠"이 표준어예요.'],
            ['내일 꼭 연락___.', '할게', '할께', '"-ㄹ게"로 소리 나도 "게"로 적어요.'],
            ['비가 ___ 그쳤다.', '금세', '금새', '"금시에"의 준말이라 "금세"예요.'],
            ['정말 ___이다!', '오랜만', '오랫만', '"오래간만"의 준말이에요.'],
            ['내 ___은 우리 가족의 건강이다.', '바람', '바램', '"바라다"의 명사형은 "바람"이에요.'],
            ['감기가 빨리 ___으면 좋겠다.', '나', '낳', '병이 나을 때는 "낫다"예요.'],
            ['___ 일이 있어도 포기하지 마.', '어떤', '어떨', '"어떠한"의 준말 "어떤"이에요.'],
            ['이 문제를 ___ 풀어야 할까?', '어떻게', '어떡해', '"어떻게"는 방법, "어떡해"는 "어떻게 해"의 준말이에요.'],
            ['나 시험 망쳤어, ___!', '어떡해', '어떻게', '"어떻게 해"를 줄이면 "어떡해"예요.'],
            ['밥을 먹고 ___를 했다.', '설거지', '설겆이', '"설거지"가 표준어예요.']
          ], onChange: s => { st = s; A.read(A.M(`푼 문제 **${s.n}** · 맞힌 문제 **${s.right}** · 연속 **${s.streak}** (최고 ${s.best})`)); A.check(s); } });
          A.setBar(A.M('돼 = 되어 · 안 = 아니(앞) · 않 = 아니하(뒤) · 왠지만 "왠"'));
          A.missions([
            { t: '다섯 문제를 맞히세요.', ok: s => s.right >= 5 },
            { t: '연속 다섯 문제를 맞히세요.', ok: s => s.best >= 5 },
            { t: '열두 문제를 맞히세요.', ok: s => s.right >= 12 }
          ]);
        } },
      gen: qs([
        ['바르게 쓴 문장은?', '그러면 안 돼.', ['그러면 안 되.', '그러면 않 돼.', '그러면 않 되.'], '"안 되어" → "안 돼"예요.'],
        ['바르게 쓴 것은?', '며칠', ['몇일', '몇칠', '며일'], '"며칠"이 표준어예요.'],
        ['바르게 쓴 문장은?', '밥을 먹지 않았다.', ['밥을 먹지 안았다.', '밥을 않 먹었다.', '밥을 먹지 안 았다.'], '"-지 않다"예요.'],
        ['바르게 쓴 것은?', '웬일이야?', ['왠일이야?', '웬지 좋아.', '왠만하면'], '"왠지"만 "왠"이에요.'],
        ['바르게 쓴 문장은?', '내일 연락할게.', ['내일 연락할께.', '내일 연락 할께.', '내일 연락할꼐.'], '"-ㄹ게"로 써요.']
      ]),
      summary: ['돼 = 되어 (바꿔 봐서 자연스러우면 "돼")', '안 = 아니(서술어 앞) · 않 = 아니하(-지 않다)', '왠지·웬일 · 며칠 · 할게 · 금세 · 오랜만 · 바람 · 설거지'] },

    /* ───────── 영어 단어 ───────── */
    { id: 'el-10', part: P3, t: '영어 단어와 철자', lead: '그림과 단어를 짝짓고, 알파벳 카드로 단어를 완성해요.',
      tool: { t: '영어 단어 카드', d: '그림과 영어 단어를 짝짓고, 섞인 알파벳 카드를 순서대로 놓아 철자 완성하기', icon: 'abc', field: '영어' },
      words: [['alphabet', '영어를 쓰는 26개의 글자'], ['vowel 모음', 'a, e, i, o, u'], ['consonant 자음', '모음을 뺀 나머지 글자'], ['phonics 파닉스', '글자와 소리의 관계를 배우는 방법'], ['spell 철자', '단어를 이루는 알파벳의 순서']],
      video: [
        { say: '영어는 **26개의 알파벳**으로 써요. 그중 **a, e, i, o, u**를 **모음**이라 하고, 나머지는 **자음**이에요.',
          run: S => { S.clear(); S.title('t', '알파벳'); 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((c, i) => S.txt('c' + i, c, 100 + (i % 13) * 62, 230 + Math.floor(i / 13) * 100, { size: 40, color: 'AEIOU'.includes(c) ? 'y' : 'w' })); S.txt('v', '노란색 = 모음', 480, 450, { size: 26, color: 'y' }); } },
        { say: '글자에는 소리가 있어요. **c-a-t**를 이어 읽으면 **cat** /캣/, **d-o-g**는 **dog** /독/. 이렇게 글자 소리를 이어 읽는 것이 **파닉스**예요.',
          run: S => { S.clear(); S.title('t', '파닉스'); S.txt('a', 'c + a + t = cat 🐱', 480, 240, { size: 50, color: 'y' }); S.txt('b', 'd + o + g = dog 🐶', 480, 360, { size: 50, color: 'g' }); } },
        { say: '단어는 그림과 함께, 소리 내어 읽으며 외우면 오래 기억돼요. **apple** 🍎, **sun** ☀, **book** 📖!',
          run: S => { S.clear(); S.title('t', '그림과 함께'); [['🍎', 'apple'], ['☀', 'sun'], ['📖', 'book'], ['🐟', 'fish']].forEach(([e, w], i) => { S.txt('e' + i, e, 180 + i * 200, 260, { size: 70 }); S.txt('w' + i, w, 180 + i * 200, 360, { size: 32, color: 'y' }); }); } }
      ],
      lab: { intro: '① 그림과 단어를 짝지으세요. ② 섞인 알파벳 카드를 바른 순서로 놓아 단어를 완성하세요(카드 두 장을 눌러 자리 바꾸기). 🔊로 발음도 들어 보세요.',
        mount(A) {
          const W = [['🐱', 'CAT'], ['🐶', 'DOG'], ['🐟', 'FISH'], ['🐦', 'BIRD'], ['☀', 'SUN'], ['🦁', 'LION'], ['🥛', 'MILK'], ['🐻', 'BEAR']];
          let mOk = false, wi = 0, spelled = new Set(), ord = null, ready = false;
          const say = w => { try { const u = new SpeechSynthesisUtterance(w.toLowerCase()); u.lang = 'en-US'; u.rate = .8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} };
          const B = board(A);
          div(B, 'gk-cap', '① 그림과 단어 짝짓기');
          match(A, B, { pairs: W.map(([e, w]) => [e, w.toLowerCase()]), onChange: st => { mOk = st.ok; if (st.last && st.last.right) say(st.last.r); upd(); } });
          div(B, 'gk-cap', '② 철자 완성하기');
          const q = div(B, 'gk-card big'), wrap = div(B, '');
          A.button('🔊 듣기', () => say(W[wi][1]));
          A.button('다음 단어', () => { wi = (wi + 1) % W.length; load(); }, true);
          function load() {
            ready = false; wrap.innerHTML = '';
            const [e, w] = W[wi];
            q.innerHTML = `<span style="font-size:48px">${e}</span> &nbsp; 알파벳을 순서대로!`;
            ord = order(A, wrap, { items: w.split(''), onChange: st => { if (!ready) return; if (st.ok && !spelled.has(wi)) { spelled.add(wi); A.sfx('win'); say(w); } upd(); } });
            ready = true; upd();
          }
          function upd() { if (!ord) return; A.read(A.M(`완성한 단어 **${spelled.size} / ${W.length}**`)); A.setBar(A.M('모음 a e i o u · 글자 소리를 이어 읽으면 단어!')); A.check({ mOk, n: spelled.size }); }
          A.missions([
            { t: '그림과 단어 여덟 쌍을 모두 짝지으세요.', ok: s => s.mOk },
            { t: '단어 하나의 철자를 완성하세요.', ok: s => s.n >= 1 },
            { t: '단어 다섯 개의 철자를 완성하세요.', ok: s => s.n >= 5 }
          ]);
          load();
        } },
      gen: qs([
        ['🍎를 영어로 쓰면?', 'apple', ['apel', 'aple', 'appel'], 'a-p-p-l-e예요.'],
        ['영어의 모음이 아닌 것은?', 'b', ['a', 'e', 'o'], '모음은 a, e, i, o, u예요.'],
        ['"dog"의 뜻은?', '개', ['고양이', '새', '물고기'], '🐶 dog!'],
        ['알파벳은 모두 몇 글자인가요?', '26개', ['24개', '20개', '30개'], 'A부터 Z까지 26개예요.'],
        ['"물고기"를 영어로 쓰면?', 'fish', ['fich', 'fihs', 'phish'], 'f-i-s-h예요.']
      ]),
      summary: ['알파벳 26자 · 모음 a e i o u, 나머지는 자음', '파닉스: 글자 소리를 이어 읽기 (c-a-t → cat)', '그림 + 소리 + 철자를 함께 외우기'] }
  ];
})();
