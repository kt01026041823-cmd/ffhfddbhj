/* 공통수학1 (2022 개정) — 다항식 · 방정식과 부등식 · 경우의 수 · 행렬 */
(function () {
  const { poly, frac, num, gcd } = Course;
  const P1 = 'Ⅰ. 다항식', P2 = 'Ⅱ. 방정식과 부등식', P3 = 'Ⅲ. 경우의 수', P4 = 'Ⅳ. 행렬';
  const sq = n => n * n;
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
  const nPr = (n, r) => fact(n) / fact(n - r);
  const nCr = (n, r) => nPr(n, r) / fact(r);
  const lin = (a, b, v) => poly([a, b], v || 'x');            /* ax + b */
  const bin = (b, v) => '(' + poly([1, b], v || 'x') + ')';    /* (x + b) */

  const U = [];

  /* ───────── 1. 다항식의 연산 ───────── */
  U.push({
    id: 'm1-1', part: P1, t: '다항식의 연산과 곱셈 공식', lead: '넓이 그림으로 보면 전개가 한눈에 보여요.',
    video: [
      { say: '다항식은 $x^2+3x+2$처럼 문자와 수의 곱인 항들을 더한 식이에요. 보통 차수가 높은 항부터 차례로 써요. 이것을 내림차순이라고 해요.',
        run: S => { S.title('t', '다항식의 정리'); S.tex('e', '2 + 3x + x^2', 480, 220, { size: 44 }); S.line('a', 480, 262, 480, 320, { color: 'm', arrow: true }); S.tex('f', 'x^2 + 3x + 2', 480, 370, { size: 44, color: 'y' }); S.txt('n', '내림차순: 차수가 높은 항부터', 480, 450, { cls: 'small' }); } },
      { say: '덧셈과 뺄셈은 동류항, 곧 문자와 차수가 같은 항끼리 계수를 계산해요.',
        run: S => { S.clear(); S.title('t', '동류항끼리 계산'); S.tex('a', '(2x^2+3x-1)+(x^2-5x+4)', 480, 190, { size: 36 }); S.tex('b', '= (2+1)x^2 + (3-5)x + (-1+4)', 480, 280, { size: 34, color: 'b' }); S.tex('c', '= 3x^2 - 2x + 3', 480, 370, { size: 40, color: 'y' }); } },
      { say: '이제 곱셈이에요. $(x+2)(x+3)$을 가로가 $x+2$, 세로가 $x+3$인 직사각형의 넓이로 생각해 봐요.',
        run: S => { S.clear(); S.title('t', '곱셈은 넓이'); S.rect('r', 300, 140, 300, 270, { color: 'w' }); S.tex('w', 'x+2', 450, 120, { size: 28, color: 'b' }); S.tex('h', 'x+3', 260, 275, { size: 28, color: 'r' }); } },
      { say: '직사각형을 네 조각으로 나누면 넓이는 $x^2$, $3x$, $2x$, $6$이에요. 모두 더하면 $x^2+5x+6$이 돼요.',
        run: S => {
          S.del('r'); S.del('w'); S.del('h');
          S.rect('a', 300, 140, 180, 160, { fill: 'b' }); S.rect('b', 480, 140, 120, 160, { fill: 'g' }); S.rect('c', 300, 300, 180, 110, { fill: 'g' }); S.rect('d', 480, 300, 120, 110, { fill: 'y' });
          S.tex('la', 'x^2', 390, 220, { size: 30 }); S.tex('lb', '2x', 540, 220, { size: 28 }); S.tex('lc', '3x', 390, 355, { size: 28 }); S.tex('ld', '6', 540, 355, { size: 28 });
          S.tex('x1', 'x', 390, 120, { size: 24, color: 'b' }); S.tex('x2', '2', 540, 120, { size: 24, color: 'b' }); S.tex('y1', 'x', 278, 220, { size: 24, color: 'r' }); S.tex('y2', '3', 278, 355, { size: 24, color: 'r' });
          S.tex('res', '(x+2)(x+3) = x^2 + 5x + 6', 480, 470, { size: 36, color: 'y' });
        } },
      { say: '이렇게 자주 쓰는 곱셈 결과를 곱셈 공식이라고 해요. 완전제곱식 $(a+b)^2=a^2+2ab+b^2$과 합차 공식 $(a+b)(a-b)=a^2-b^2$은 꼭 기억해요.',
        run: S => { S.clear(); S.title('t', '곱셈 공식'); S.tex('a', '(a+b)^2 = a^2 + 2ab + b^2', 480, 180, { size: 36 }); S.tex('b', '(a-b)^2 = a^2 - 2ab + b^2', 480, 250, { size: 36 }); S.tex('c', '(a+b)(a-b) = a^2 - b^2', 480, 320, { size: 36, color: 'y' }); S.tex('d', '(x+a)(x+b) = x^2 + (a+b)x + ab', 480, 390, { size: 36, color: 'b' }); } },
      { say: '세제곱 공식도 있어요. $(a+b)^3=a^3+3a^2b+3ab^2+b^3$이에요. 계수 1, 3, 3, 1의 규칙을 기억해 두면 편해요.',
        run: S => { S.clear(); S.title('t', '세제곱 공식'); S.tex('a', '(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3', 480, 220, { size: 36 }); S.tex('b', '(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3', 480, 300, { size: 36 }); S.txt('c', '계수: 1, 3, 3, 1', 480, 390, { color: 'y' }); } }
    ],
    lab: {
      intro: '슬라이더로 $a$, $b$와 $x$의 길이를 바꿔 보세요. 직사각형 넓이가 네 조각의 합과 같다는 것을 확인할 수 있어요.',
      mount(A) {
        let a = 2, b = 3, x = 5;
        const svg = A.svgEl('svg', { viewBox: '0 0 560 480', width: 560, height: 480 }, A.stage);
        const draw = () => {
          const u = 36, W = (x + a) * u, H = (x + b) * u, ox = 280 - W / 2 + 20, oy = 250 - H / 2 + 10;
          const cell = (X, Y, w, h, f, t) => `<rect x="${X}" y="${Y}" width="${w}" height="${h}" fill="${f}" fill-opacity=".35" stroke="${f}" stroke-width="2"/><text x="${X + w / 2}" y="${Y + h / 2 + 7}" text-anchor="middle" class="lab-big">${t}</text>`;
          svg.innerHTML = cell(ox, oy, x * u, x * u, '#2E86DE', 'x²') + cell(ox + x * u, oy, a * u, x * u, '#1EA672', a + 'x') + cell(ox, oy + x * u, x * u, b * u, '#1EA672', b + 'x') + cell(ox + x * u, oy + x * u, a * u, b * u, '#E8A20C', a * b)
            + `<text x="${ox + x * u / 2}" y="${oy - 10}" text-anchor="middle" class="lab-tick" font-size="16">x</text><text x="${ox + x * u + a * u / 2}" y="${oy - 10}" text-anchor="middle" class="lab-tick" font-size="16">${a}</text>`
            + `<text x="${ox - 12}" y="${oy + x * u / 2}" text-anchor="end" class="lab-tick" font-size="16">x</text><text x="${ox - 12}" y="${oy + x * u + b * u / 2 + 5}" text-anchor="end" class="lab-tick" font-size="16">${b}</text>`;
          const ex = poly([1, a + b, a * b]);
          A.setBar(A.M(`$(x+${a})(x+${b}) = ${ex}$`));
          A.read(A.M(`$x=${x}$ 일 때: 넓이 $${x + a}\\times${x + b} = ${(x + a) * (x + b)}$, 조각의 합 $${x * x}+${(a + b) * x}+${a * b} = ${(x + a) * (x + b)}$`));
          A.check({ a, b, x });
        };
        A.slider('$a$', 1, 6, 1, a, v => { a = v; draw(); });
        A.slider('$b$', 1, 6, 1, b, v => { b = v; draw(); });
        A.slider('$x$의 길이', 2, 7, 1, x, v => { x = v; draw(); });
        A.missions([
          { t: '전개식이 $x^2+7x+12$가 되게 만들어 보세요.', ok: s => s.a + s.b === 7 && s.a * s.b === 12 },
          { t: '완전제곱식 $(x+a)^2$이 되게 만들어 보세요. (정사각형이 돼요!)', ok: s => s.a === s.b },
          { t: '상수항이 $6$이고 $x$의 계수가 $7$이 되게 만들어 보세요.', ok: s => s.a * s.b === 6 && s.a + s.b === 7 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.nz(-6, 6), b = R.nz(-6, 6); return R.mc(`$${poly([1, a + b, a * b])}$`, [`$${poly([1, a - b, -a * b])}$`, `$${poly([1, a * b, a + b])}$`, `$${poly([1, -(a + b), a * b])}$`, `$${poly([1, a + b, -a * b])}$`], `$x^2+(a+b)x+ab$ 꼴이에요. $a+b=${a + b}$, $ab=${a * b}$.`, `$${bin(a)}${bin(b)}$를 전개하면?`); },
      R => { const a = R.int(1, 5), b = R.nz(-7, 7); return R.mc(`$${poly([a * a, 2 * a * b, b * b])}$`, [`$${poly([a * a, a * b, b * b])}$`, `$${poly([a * a, 0, b * b])}$`, `$${poly([a * a, -2 * a * b, b * b])}$`, `$${poly([a * a, 2 * a * b, -b * b])}$`], '$(A+B)^2=A^2+2AB+B^2$이에요.', `$(${lin(a, b)})^2$을 전개하면?`); },
      R => { const a = R.int(1, 5), b = R.int(1, 7); return R.mc(`$${poly([a * a, 0, -b * b])}$`, [`$${poly([a * a, 0, b * b])}$`, `$${poly([a * a, -2 * a * b, -b * b])}$`, `$${poly([a * a, 2 * a * b, -b * b])}$`], '합차 공식 $(A+B)(A-B)=A^2-B^2$이에요.', `$(${lin(a, b)})(${lin(a, -b)})$를 전개하면?`); },
      R => { const p = [R.nz(-5, 5), R.int(-6, 6), R.int(-6, 6)], q = [R.nz(-5, 5), R.int(-6, 6), R.int(-6, 6)]; const s = p.map((v, i) => v - q[i]); if (!s[0]) return null; return R.mc(`$${poly(s)}$`, [`$${poly(p.map((v, i) => v + q[i]))}$`, `$${poly([s[0], -s[1], s[2]])}$`, `$${poly([s[0], s[1], -s[2]])}$`], '괄호 앞의 $-$는 모든 항의 부호를 바꿔요.', `$A=${poly(p)}$, $B=${poly(q)}$일 때 $A-B$는?`); },
      R => { const s = R.int(2, 7), p = R.int(1, 6); return R.mc(`${s * s - 2 * p}`, [`${s * s + 2 * p}`, `${s * s - p}`, `${s * s}`], `$a^2+b^2=(a+b)^2-2ab=${s * s}-${2 * p}$`, `$a+b=${s}$, $ab=${p}$일 때 $a^2+b^2$의 값은?`); }
    ],
    summary: ['동류항끼리 계수를 더하고 빼요. 정리는 내림차순으로.', '$(a\\pm b)^2=a^2\\pm2ab+b^2$, $(a+b)(a-b)=a^2-b^2$', '$(x+a)(x+b)=x^2+(a+b)x+ab$', '$(a\\pm b)^3=a^3\\pm3a^2b+3ab^2\\pm b^3$', '변형: $a^2+b^2=(a+b)^2-2ab$']
  });

  /* ───────── 2. 나눗셈과 조립제법 ───────── */
  U.push({
    id: 'm1-2', part: P1, t: '다항식의 나눗셈과 조립제법', lead: '일차식으로 나눌 때는 조립제법이 가장 빨라요.',
    video: [
      { say: '수의 나눗셈에서 $17 = 5\\times3+2$처럼, 다항식도 $A = BQ + R$로 나타낼 수 있어요. $Q$는 몫, $R$은 나머지예요.',
        run: S => { S.title('t', '나눗셈의 기본'); S.tex('a', '17 = 5 \\times 3 + 2', 480, 190, { size: 40 }); S.tex('b', 'A = B\\,Q + R', 480, 290, { size: 48, color: 'y' }); S.txt('c', '나머지 $R$의 차수 < 나누는 식 $B$의 차수', 480, 390, { cls: 'small' }); } },
      { say: '$x^3-2x^2+3x-4$를 $x-2$로 나누어 봐요. 조립제법은 계수만 써서 계산해요. 왼쪽에는 $x-2=0$이 되는 값 $2$를 써요.',
        run: S => { S.clear(); S.title('t', '조립제법'); S.tex('q', '(x^3-2x^2+3x-4)\\div(x-2)', 480, 130, { size: 32 }); S.tex('k', '2', 250, 230, { size: 36, color: 'y' }); S.line('v', 290, 200, 290, 340, { color: 'w', w: 2 }); ['1', '-2', '3', '-4'].forEach((c, i) => S.tex('c' + i, c, 350 + i * 110, 230, { size: 34 })); S.line('h', 290, 300, 760, 300, { color: 'w', w: 2 }); } },
      { say: '첫 계수 $1$을 그대로 내려요. $1$에 $2$를 곱해 다음 칸 $-2$ 아래에 쓰고 더하면 $0$이에요.',
        run: S => { S.tex('r0', '1', 350, 340, { size: 34, color: 'b' }); S.tex('m1', '2', 460, 270, { size: 28, color: 'r' }); S.tex('r1', '0', 460, 340, { size: 34, color: 'b' }); } },
      { say: '같은 방법으로 $0\\times2=0$, $3+0=3$, 또 $3\\times2=6$, $-4+6=2$예요.',
        run: S => { S.tex('m2', '0', 570, 270, { size: 28, color: 'r' }); S.tex('r2', '3', 570, 340, { size: 34, color: 'b' }); S.tex('m3', '6', 680, 270, { size: 28, color: 'r' }); S.tex('r3', '2', 680, 340, { size: 34, color: 'y' }); S.rect('box', 650, 312, 60, 56, { color: 'y', fo: 0 }); } },
      { say: '마지막 수 $2$가 나머지이고, 앞의 $1, 0, 3$이 몫의 계수예요. 몫은 $x^2+3$, 나머지는 $2$예요.',
        run: S => { S.tex('ans', 'x^3-2x^2+3x-4 = (x-2)(x^2+3) + 2', 480, 440, { size: 32, color: 'y' }); S.txt('q2', '몫 $x^2+3$ · 나머지 $2$', 480, 495, { cls: 'small' }); } }
    ],
    lab: {
      intro: '나누는 식 $x-k$의 $k$를 바꿔 보세요. 조립제법 표가 바로 계산돼요. 나머지가 $0$이 되면 $x-k$는 **인수**예요.',
      mount(A) {
        let k = 0; const cs = [1, -6, 11, -6]; const found = new Set();
        const box = document.createElement('div'); box.style.cssText = 'font-size:22px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:22px 26px;min-width:min(520px,100%)';
        A.stage.appendChild(box);
        const draw = () => {
          const mids = [''], rows = [cs[0]];
          for (let i = 1; i < cs.length; i++) { mids.push(rows[i - 1] * k); rows.push(cs[i] + rows[i - 1] * k); }
          const r = rows[rows.length - 1];
          if (r === 0) found.add(k);
          const cell = (v, c) => `<td style="padding:6px 16px;text-align:center;${c || ''}">${v === '' ? '' : A.M('$' + v + '$')}</td>`;
          box.innerHTML = `<div style="margin-bottom:10px">${A.M(`$(${poly(cs)})\\div(${poly([1, -k])})$`)}</div><table style="border-collapse:collapse"><tr>${cell(k, 'color:var(--accent);font-weight:700;border-right:2px solid var(--ink)')}${cs.map(c => cell(c)).join('')}</tr>
            <tr>${cell('', 'border-right:2px solid var(--ink)')}${mids.map(v => cell(v, 'color:var(--bad)')).join('')}</tr>
            <tr style="border-top:2px solid var(--ink)">${cell('', 'border-right:2px solid var(--ink)')}${rows.map((v, i) => cell(v, i === rows.length - 1 ? 'background:' + (r ? 'var(--bad-soft)' : 'var(--ok-soft)') + ';font-weight:700' : 'color:var(--accent)')).join('')}</tr></table>`;
          A.setBar(A.M(`몫 $${poly(rows.slice(0, -1))}$ · 나머지 $${r}$` + (r === 0 ? ' → $x' + (k < 0 ? '+' + -k : k ? '-' + k : '') + '$는 인수!' : '')));
          A.read(A.M(`찾은 인수: ${found.size ? [...found].sort().map(v => '$' + poly([1, -v]) + '$').join(', ') : '아직 없음'}`));
          A.check({ r, n: found.size, k });
        };
        A.slider('$k$ (나누는 식 $x-k$)', -4, 4, 1, k, v => { k = v; draw(); });
        A.missions([
          { t: '나머지가 $0$이 되는 $k$를 하나 찾아보세요.', ok: s => s.n >= 1 },
          { t: '인수를 세 개 모두 찾아 $x^3-6x^2+11x-6$을 인수분해해 보세요.', ok: s => s.n >= 3 },
          { t: '나머지가 $-24$가 되는 $k$를 찾아보세요.', ok: s => s.r === -24 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const k = R.nz(-3, 3), c = [1, R.int(-4, 4), R.int(-5, 5), R.int(-6, 6)]; let r = 0; c.forEach(v => (r = r * k + v)); return R.mc(`${r}`, [`${r + k}`, `${-r}`, `${c[3]}`, `${r - 2}`], '조립제법으로 계산하거나, 나머지정리로 $f(k)$를 구해요.', `$${poly(c)}$를 $${poly([1, -k])}$로 나눈 나머지는?`); },
      R => { const k = R.nz(-3, 3), q = [1, R.int(-4, 4), R.int(-4, 4)], r = R.int(-5, 5); const A = [q[0], q[1] - k * q[0], q[2] - k * q[1], -k * q[2] + r]; return R.mc(`$${poly(q)}$`, [`$${poly([1, q[1] + 1, q[2]])}$`, `$${poly([1, -q[1], q[2]])}$`, `$${poly([1, q[1], q[2] + k])}$`], '조립제법의 마지막 줄에서 나머지를 뺀 앞부분이 몫의 계수예요.', `$${poly(A)}$를 $${poly([1, -k])}$로 나눈 몫은?`); },
      R => { const d = R.int(2, 3); return R.mc(`${d - 1}차 이하`, [`${d}차`, `${d + 1}차`, '항상 상수'], '나머지의 차수는 나누는 식의 차수보다 낮아요.', `어떤 다항식을 ${d}차식으로 나눈 나머지의 차수는?`); }
    ],
    summary: ['$A=BQ+R$ (나머지 $R$의 차수 < $B$의 차수)', '조립제법: $x-k$로 나눌 때 $k$를 왼쪽에, 계수만 써서 "내리고 · 곱하고 · 더하기"', '마지막 수가 나머지, 나머지 수들이 몫의 계수', '$ax-b$로 나눌 때는 $x-\\frac{b}{a}$로 나눈 몫을 $a$로 나눠요.']
  });

  /* ───────── 3. 항등식과 나머지정리 ───────── */
  U.push({
    id: 'm1-3', part: P1, t: '항등식과 나머지정리', lead: '언제나 참인 등식, 그리고 나눗셈 없이 나머지 구하기.',
    video: [
      { say: '$x$에 어떤 값을 넣어도 항상 성립하는 등식을 항등식이라고 해요. 예를 들어 $(x+1)^2=x^2+2x+1$은 항등식이에요.',
        run: S => { S.title('t', '항등식'); S.tex('a', '(x+1)^2 = x^2+2x+1', 480, 190, { size: 40, color: 'y' }); S.txt('b', '$x=0$: $1=1$ ✓   $x=1$: $4=4$ ✓   $x=-3$: $4=4$ ✓', 480, 290); S.txt('c', '모든 $x$에 대하여 성립', 480, 380, { cls: 'small' }); } },
      { say: '그래프로 보면 항등식의 양변은 완전히 겹치는 같은 그래프예요. 반면 방정식은 특정한 $x$에서만 만나요.',
        run: S => { S.clear(); S.title('t', '그래프로 보면', 480, 50); S.axes('g', { x: 480, y: 300, w: 380, h: 380, xr: [-4, 3], yr: [-1, 6] }); S.plot('p1', 'g', x => (x + 1) ** 2, { color: 'y', w: 8 }); S.plot('p2', 'g', x => x * x + 2 * x + 1, { color: 'b', w: 3, dash: '8 8' }); S.txt('l', '두 그래프가 완전히 겹쳐요', 790, 140, { cls: 'small' }); } },
      { say: '$ax^2+bx+c=a\'x^2+b\'x+c\'$이 항등식이면 같은 차수의 계수가 모두 같아요. 이것으로 모르는 계수를 구할 수 있어요. 이 방법을 계수비교법이라고 해요.',
        voice: '두 이차식이 항등식이면 같은 차수의 계수가 모두 같아요. 이것으로 모르는 계수를 구할 수 있어요. 이 방법을 계수비교법이라고 해요.',
        run: S => { S.clear(); S.title('t', '계수비교법'); S.tex('a', 'x^2 + ax + 6 = (x+2)(x+b)', 480, 170, { size: 36 }); S.tex('b', '= x^2 + (2+b)x + 2b', 480, 240, { size: 36, color: 'b' }); S.tex('c', '2b = 6 \\Rightarrow b=3,\\quad a = 2+b = 5', 480, 330, { size: 36, color: 'y' }); S.txt('d', '값을 넣는 수치대입법도 있어요', 480, 420, { cls: 'small' }); } },
      { say: '나머지정리: 다항식 $f(x)$를 $x-a$로 나눈 나머지는 $f(a)$예요. $f(x)=(x-a)Q(x)+R$에 $x=a$를 넣으면 $f(a)=R$이 되기 때문이에요.',
        run: S => { S.clear(); S.title('t', '나머지정리'); S.tex('a', 'f(x) = (x-a)\\,Q(x) + R', 480, 180, { size: 40 }); S.line('ar', 480, 220, 480, 270, { color: 'm', arrow: true }); S.txt('x', '$x=a$를 대입', 600, 245, { cls: 'small' }); S.tex('b', 'f(a) = 0\\cdot Q(a) + R = R', 480, 320, { size: 40, color: 'y' }); } },
      { say: '예를 들어 $f(x)=x^3-2x+5$를 $x-2$로 나눈 나머지는 $f(2)=8-4+5=9$예요. 나눗셈을 하지 않아도 돼요!',
        run: S => { S.clear(); S.title('t', '나눗셈 없이 나머지 구하기'); S.tex('a', 'f(x)=x^3-2x+5,\\quad x-2', 480, 180, { size: 36 }); S.tex('b', 'f(2) = 8 - 4 + 5 = 9', 480, 280, { size: 44, color: 'y' }); S.txt('c', '나머지는 9', 480, 370); } },
      { say: '특히 $f(a)=0$이면 나머지가 $0$이므로 $f(x)$는 $x-a$로 나누어떨어져요. 이것을 인수정리라고 해요. 인수분해할 때 아주 유용해요.',
        run: S => { S.clear(); S.title('t', '인수정리'); S.tex('a', 'f(a)=0 \\;\\Leftrightarrow\\; f(x)\\text{는 } (x-a)\\text{로 나누어떨어진다}', 480, 220, { size: 32, color: 'y' }); S.tex('b', 'f(x)=x^3-6x^2+11x-6,\\; f(1)=0', 480, 320, { size: 32 }); S.tex('c', '\\Rightarrow (x-1)\\text{은 인수}', 480, 390, { size: 32, color: 'g' }); } }
    ],
    lab: {
      intro: '왼쪽 식과 오른쪽 식의 그래프가 **완전히 겹치면** 항등식이에요. $a$, $b$를 바꿔 항등식을 만들어 보세요.',
      mount(A) {
        let a = 1, b = 1, xs = 1;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 540, h: 500, xr: [-6, 4], yr: [-3, 12] });
        const f = x => (x + 1) * (x + a), g = x => x * x + b * x + 2;
        const pf = A.svgEl('path', { fill: 'none', stroke: '#E8603C', 'stroke-width': 6, 'stroke-opacity': .7 }, p.g);
        const pg = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3, 'stroke-dasharray': '9 6' }, p.g);
        const dt = A.svgEl('circle', { r: 7, fill: '#F2A20C' }, p.g);
        const draw = () => {
          pf.setAttribute('d', p.path(f)); pg.setAttribute('d', p.path(g));
          dt.setAttribute('cx', p.X(xs)); dt.setAttribute('cy', p.Y(Math.max(-3, Math.min(12, f(xs)))));
          const same = a === 2 && b === 3;
          A.setBar(A.M(`<span style="color:#E8603C">$(x+1)(x+${a < 0 ? '(' + a + ')' : a})$</span> ${same ? '$\\equiv$' : 'vs'} <span style="color:#2E86DE">$${poly([1, b, 2])}$</span>`));
          A.read(A.M(`$x=${xs}$ 대입: 왼쪽 $${num(f(xs))}$, 오른쪽 $${num(g(xs))}$ ${f(xs) === g(xs) ? '→ 같아요' : '→ 달라요'}`) + (same ? '<br><b>' + A.M('모든 $x$에서 같아요 → 항등식!') + '</b>' : ''));
          A.check({ a, b, xs, eqAt: f(xs) === g(xs), same });
        };
        A.slider('$a$', -3, 5, 1, a, v => { a = v; draw(); });
        A.slider('$b$', -3, 6, 1, b, v => { b = v; draw(); });
        A.slider('대입해 볼 $x$', -5, 3, 1, xs, v => { xs = v; draw(); });
        A.missions([
          { t: '항등식이 아니지만, 고른 $x$에서는 양변의 값이 같아지게 해 보세요.', ok: s => s.eqAt && !s.same },
          { t: '두 그래프를 완전히 겹쳐 항등식을 만들어 보세요.', ok: s => s.same },
          { t: '항등식 상태에서 $x$를 바꿔 대입해 보세요. 언제나 같나요?', ok: s => s.same && s.xs !== 1 }
        ]);
        A.read('');
        draw();
      }
    },
    gen: [
      R => { const a = R.nz(-3, 3), c = [1, R.int(-4, 4), R.int(-5, 5), R.int(-6, 6)]; let r = 0; c.forEach(v => (r = r * a + v)); return R.mc(`${r}`, [`${r + 1}`, `${-r}`, `${c[3]}`, `${r - a}`], `나머지정리: $f(${a})$를 계산해요.`, `$f(x)=${poly(c)}$를 $${poly([1, -a])}$로 나눈 나머지는?`); },
      R => { const p = R.nz(-4, 4), q = R.nz(-4, 4); return R.mc(`$a=${p + q},\\ b=${p * q}$`, [`$a=${p * q},\\ b=${p + q}$`, `$a=${-(p + q)},\\ b=${p * q}$`, `$a=${p + q},\\ b=${-p * q}$`], '전개해서 같은 차수의 계수를 비교해요.', `$${bin(p)}${bin(q)} = x^2+ax+b$가 $x$에 대한 항등식일 때 $a$, $b$는?`); },
      R => { const a = R.nz(-3, 3), c1 = R.int(-4, 4), c0 = R.int(-6, 6); const k = -(a ** 3 + c1 * a * a + c0 * a); return R.mc(`${k}`, [`${-k}`, `${k + a}`, `${k - 1}`], `인수정리: $f(${a})=0$이 되어야 해요.`, `$${poly([1, c1, c0, 0])}+k$가 $${poly([1, -a])}$로 나누어떨어질 때 상수 $k$의 값은?`); }
    ],
    summary: ['항등식: 모든 $x$에 대하여 성립하는 등식 (양변 그래프가 같음)', '계수비교법: 같은 차수의 계수끼리 같다 / 수치대입법: 편한 값을 대입', '나머지정리: $f(x)$를 $x-a$로 나눈 나머지 $=f(a)$', '$ax+b$로 나눈 나머지 $=f\\left(-\\frac{b}{a}\\right)$', '인수정리: $f(a)=0 \\Leftrightarrow (x-a)$는 $f(x)$의 인수']
  });

  /* ───────── 4. 인수분해 ───────── */
  U.push({
    id: 'm1-4', part: P1, t: '인수분해', lead: '전개의 거꾸로! 곱의 꼴로 바꾸기.',
    video: [
      { say: '인수분해는 다항식을 두 개 이상의 다항식의 곱으로 나타내는 거예요. 전개를 거꾸로 하는 셈이에요.',
        run: S => { S.title('t', '인수분해 = 전개의 반대'); S.tex('a', '(x+2)(x+3)', 300, 260, { size: 40 }); S.tex('b', 'x^2+5x+6', 680, 260, { size: 40, color: 'y' }); S.path('f', 'M400 220 Q490 160 580 220', { color: 'b', arrow: true }); S.path('g', 'M580 300 Q490 360 400 300', { color: 'r', arrow: true }); S.txt('l1', '전개', 490, 150, { color: 'b' }); S.txt('l2', '인수분해', 490, 370, { color: 'r' }); } },
      { say: '$x^2+bx+c$ 꼴은 곱해서 $c$, 더해서 $b$가 되는 두 수를 찾아요. $x^2+5x+6$은 곱이 $6$, 합이 $5$인 $2$와 $3$을 찾으면 돼요.',
        run: S => { S.clear(); S.title('t', '곱해서 c, 더해서 b'); S.tex('a', 'x^2 + 5x + 6', 480, 150, { size: 40 }); [['1, 6', '7'], ['2, 3', '5'], ['-1, -6', '-7'], ['-2, -3', '-5']].forEach(([p, s], i) => { S.txt('p' + i, `곱이 6: $${p}$ → 합 $${s}$`, 480, 230 + i * 50, { color: s === '5' ? 'y' : 'm' }); }); S.tex('r', '= (x+2)(x+3)', 480, 460, { size: 40, color: 'y' }); } },
      { say: '자주 쓰는 공식이 있어요. $a^2-b^2=(a+b)(a-b)$, $a^2\\pm2ab+b^2=(a\\pm b)^2$, 그리고 $a^3+b^3=(a+b)(a^2-ab+b^2)$예요.',
        run: S => { S.clear(); S.title('t', '인수분해 공식'); S.tex('a', 'a^2-b^2=(a+b)(a-b)', 480, 170, { size: 36 }); S.tex('b', 'a^2\\pm2ab+b^2=(a\\pm b)^2', 480, 240, { size: 36 }); S.tex('c', 'a^3+b^3=(a+b)(a^2-ab+b^2)', 480, 310, { size: 36, color: 'b' }); S.tex('d', 'a^3-b^3=(a-b)(a^2+ab+b^2)', 480, 380, { size: 36, color: 'b' }); } },
      { say: '복잡한 식은 공통부분을 한 문자로 바꿔요. $(x^2+x)^2-8(x^2+x)+12$에서 $x^2+x=t$로 두면 $t^2-8t+12=(t-2)(t-6)$이에요.',
        run: S => { S.clear(); S.title('t', '치환하기'); S.tex('a', '(x^2+x)^2-8(x^2+x)+12', 480, 160, { size: 34 }); S.txt('b', '$x^2+x = t$ 로 놓으면', 480, 230, { cls: 'small' }); S.tex('c', 't^2-8t+12=(t-2)(t-6)', 480, 300, { size: 36, color: 'b' }); S.tex('d', '=(x^2+x-2)(x^2+x-6)=(x+2)(x-1)(x+3)(x-2)', 480, 380, { size: 28, color: 'y' }); } },
      { say: '삼차 이상의 식은 인수정리를 써요. $f(x)=x^3-6x^2+11x-6$에서 $f(1)=0$이니까 $x-1$로 나누고, 몫을 다시 인수분해해요.',
        run: S => { S.clear(); S.title('t', '인수정리 + 조립제법'); S.tex('a', 'f(x)=x^3-6x^2+11x-6', 480, 160, { size: 34 }); S.tex('b', 'f(1)=1-6+11-6=0', 480, 230, { size: 34, color: 'g' }); S.tex('c', '= (x-1)(x^2-5x+6)', 480, 310, { size: 36 }); S.tex('d', '= (x-1)(x-2)(x-3)', 480, 390, { size: 40, color: 'y' }); S.txt('e', '±(상수항의 약수)/(최고차항 계수의 약수)를 대입해 봐요', 480, 470, { cls: 'small' }); } }
    ],
    lab: {
      intro: '$x^2+bx+c$에서 **곱해서 $c$, 더해서 $b$**인 두 정수를 찾는 기계예요. 그래프의 $x$절편도 함께 보세요.',
      mount(A) {
        let b = 5, c = 6;
        const wrap = document.createElement('div'); wrap.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;width:100%;max-width:900px;align-items:center';
        const list = document.createElement('div'); list.style.cssText = 'display:grid;gap:6px;font-size:16px;max-height:440px;overflow:auto';
        const svg = A.svgEl('svg', {}, null); wrap.appendChild(list); wrap.appendChild(svg); A.stage.appendChild(wrap);
        const p = A.plane(svg, { w: 380, h: 420, xr: [-8, 8], yr: [-12, 12], step: 1, label: 2 });
        const cur = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3 }, p.g);
        const dots = A.svgEl('g', {}, p.g);
        const draw = () => {
          const pairs = [];
          for (let m = -Math.abs(c) || -12; m <= (Math.abs(c) || 12); m++) { if (m === 0 && c !== 0) continue; if (c === 0 ? true : c % m === 0) { const n = c === 0 ? 0 : c / m; if (c === 0 && m !== 0) continue; if (m <= n) pairs.push([m, n]); } }
          if (c === 0) pairs.splice(0, pairs.length, [0, b]);
          const hit = pairs.find(([m, n]) => m + n === b);
          list.innerHTML = `<div style="font-weight:700">곱이 ${c}인 정수 쌍</div>` + pairs.map(([m, n]) => `<div style="padding:6px 10px;border-radius:10px;${m + n === b ? 'background:var(--ok-soft);font-weight:700' : 'background:var(--sunk)'}">${A.M(`$${m},\\ ${n}$`)} → 합 ${m + n}${m + n === b ? ' ✓' : ''}</div>`).join('');
          cur.setAttribute('d', p.path(x => x * x + b * x + c));
          dots.innerHTML = '';
          const D = b * b - 4 * c;
          if (D >= 0) [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2].forEach(r => A.svgEl('circle', { cx: p.X(r), cy: p.Y(0), r: 6, fill: '#E8603C' }, dots));
          const fac = hit ? (hit[0] === hit[1] ? `(${poly([1, hit[0]])})^2` : `(${poly([1, hit[0]])})(${poly([1, hit[1]])})`) : null;
          A.setBar(A.M(`$${poly([1, b, c])}$ ` + (fac ? `$= ${fac}$` : '→ 정수 범위에서 인수분해되지 않아요')));
          A.check({ b, c, hit, sq: hit && hit[0] === hit[1] });
        };
        A.slider('$b$ ($x$의 계수)', -8, 8, 1, b, v => { b = v; draw(); });
        A.slider('$c$ (상수항)', -12, 12, 1, c, v => { c = v; draw(); });
        A.missions([
          { t: '$c$가 음수이면서 인수분해되는 식을 만들어 보세요.', ok: s => s.c < 0 && s.hit },
          { t: '완전제곱식 $(x+m)^2$을 만들어 보세요. 그래프가 $x$축에 닿기만 해요.', ok: s => s.sq && s.c !== 0 },
          { t: '정수 범위에서 인수분해되지 **않는** 식을 만들어 보세요.', ok: s => !s.hit }
        ]);
        draw();
      }
    },
    gen: [
      R => { const p = R.nz(-6, 6), q = R.nz(-6, 6); if (p === q) return null; return R.mc(`$${bin(p)}${bin(q)}$`, [`$${bin(-p)}${bin(-q)}$`, `$${bin(p)}${bin(-q)}$`, `$${bin(p + q)}${bin(1)}$`], `곱해서 ${p * q}, 더해서 ${p + q}인 두 수는 ${p}, ${q}예요.`, `$${poly([1, p + q, p * q])}$을 인수분해하면?`); },
      R => { const a = R.int(1, 4), b = R.int(1, 7); if (a === b) return null; return R.mc(`$(${lin(a, b)})(${lin(a, -b)})$`, [`$(${lin(a, -b)})^2$`, `$(${lin(a, b)})^2$`, `$(${lin(1, b)})(${lin(a * a, -b)})$`], '$A^2-B^2=(A+B)(A-B)$', `$${poly([a * a, 0, -b * b])}$을 인수분해하면?`); },
      R => { const b = R.int(1, 4); return R.mc(`$(x+${b})(x^2-${b}x+${b * b})$`.replace('-1x', '-x'), [`$(x+${b})^3$`, `$(x-${b})(x^2+${b}x+${b * b})$`.replace('+1x', '+x'), `$(x+${b})(x^2+${b * b})$`], '$a^3+b^3=(a+b)(a^2-ab+b^2)$', `$x^3+${b ** 3}$을 인수분해하면?`); },
      R => { const r = R.shuffle([-3, -2, -1, 1, 2, 3]).slice(0, 3).sort((a, b) => a - b); const c = [1, -(r[0] + r[1] + r[2]), r[0] * r[1] + r[1] * r[2] + r[0] * r[2], -r[0] * r[1] * r[2]]; return R.mc(`$${r.map(v => bin(-v)).join('')}$`, [`$${r.map(v => bin(v)).join('')}$`, `$${bin(-r[0])}${bin(-r[1])}${bin(r[2])}$`, `$${bin(r[0])}${bin(-r[1])}${bin(-r[2])}$`], `인수정리로 $f(${r[0]})=0$ 같은 값을 찾고 조립제법으로 나눠요.`, `$${poly(c)}$를 인수분해하면?`); }
    ],
    summary: ['$x^2+(a+b)x+ab=(x+a)(x+b)$ — 곱해서 상수항, 더해서 일차항 계수', '$a^2-b^2=(a+b)(a-b)$, $a^2\\pm2ab+b^2=(a\\pm b)^2$', '$a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)$', '공통부분은 치환($t$), 삼차 이상은 인수정리 + 조립제법']
  });

  /* ───────── 5. 복소수 ───────── */
  U.push({
    id: 'm1-5', part: P2, t: '복소수와 그 연산', lead: '제곱해서 $-1$이 되는 수 $i$를 만나요.',
    video: [
      { say: '실수는 제곱하면 항상 $0$ 이상이에요. 그래서 $x^2=-1$은 실수 범위에서 해가 없어요. 그래서 새로운 수 $i$를 약속해요. $i^2=-1$이에요.',
        run: S => { S.title('t', '허수단위 i'); S.tex('a', 'x^2 = -1 \\;?', 480, 180, { size: 44 }); S.tex('b', 'i^2 = -1,\\quad i = \\sqrt{-1}', 480, 290, { size: 48, color: 'y' }); S.txt('c', 'i 는 imaginary(상상의)의 첫 글자', 480, 390, { cls: 'small' }); } },
      { say: '$a+bi$ 꼴의 수를 복소수라고 해요. $a$는 실수부분, $b$는 허수부분이에요. $b=0$이면 실수, $b\\ne0$이면 허수예요.',
        run: S => { S.clear(); S.title('t', '복소수'); S.tex('a', 'a + b\\,i', 480, 190, { size: 60 }); S.line('l1', 430, 230, 360, 300, { color: 'b', arrow: true }); S.line('l2', 540, 230, 610, 300, { color: 'r', arrow: true }); S.txt('x', '실수부분', 330, 330, { color: 'b' }); S.txt('y', '허수부분', 640, 330, { color: 'r' }); S.txt('z', '$b=0$ → 실수 · $b\\ne0$ → 허수 · $a=0, b\\ne0$ → 순허수', 480, 430, { cls: 'small' }); } },
      { say: '복소수의 사칙연산은 $i$를 문자처럼 계산하고, $i^2$이 나오면 $-1$로 바꿔요. $(2+3i)(1-i)=2-2i+3i-3i^2=5+i$예요.',
        run: S => { S.clear(); S.title('t', '사칙연산'); S.tex('a', '(2+3i)+(1-i) = 3+2i', 480, 160, { size: 36 }); S.tex('b', '(2+3i)(1-i) = 2-2i+3i-3i^2', 480, 250, { size: 36 }); S.tex('c', '= 2 + i + 3 = 5 + i', 480, 320, { size: 40, color: 'y' }); } },
      { say: '$a+bi$의 켤레복소수는 허수부분의 부호를 바꾼 $a-bi$예요. 둘을 곱하면 $a^2+b^2$, 실수가 돼요. 그래서 나눗셈은 분모의 켤레복소수를 위아래에 곱해요.',
        run: S => { S.clear(); S.title('t', '켤레복소수와 나눗셈'); S.tex('a', '\\overline{a+bi} = a-bi', 480, 150, { size: 38 }); S.tex('b', '(a+bi)(a-bi)=a^2+b^2', 480, 230, { size: 38, color: 'b' }); S.tex('c', '\\frac{1}{1+i}=\\frac{1-i}{(1+i)(1-i)}=\\frac{1-i}{2}', 480, 340, { size: 38, color: 'y' }); } },
      { say: '$i$의 거듭제곱은 $i, -1, -i, 1$이 네 번마다 되풀이돼요. 그래서 $i^{n}$은 $n$을 4로 나눈 나머지만 보면 돼요.',
        run: S => { S.clear(); S.title('t', 'i의 거듭제곱'); [['i^1', 'i'], ['i^2', '-1'], ['i^3', '-i'], ['i^4', '1']].forEach(([a, b], k) => { const ang = -Math.PI / 2 + k * Math.PI / 2, x = 480 + 150 * Math.cos(ang + Math.PI / 2), y = 290 + 150 * Math.sin(ang + Math.PI / 2); S.tex('p' + k, a + '=' + b, x, y, { size: 32, color: k === 3 ? 'y' : 'w' }); }); S.circ('c', 480, 290, 100, { color: 'm', w: 2 }); S.txt('m', '4번마다 반복', 480, 290, { cls: 'small' }); } },
      { say: '음수의 제곱근도 $i$로 나타내요. $a>0$일 때 $\\sqrt{-a}=\\sqrt{a}\\,i$예요. 예를 들어 $\\sqrt{-4}=2i$예요.',
        run: S => { S.clear(); S.title('t', '음수의 제곱근'); S.tex('a', '\\sqrt{-a} = \\sqrt{a}\\,i \\quad (a>0)', 480, 200, { size: 40, color: 'y' }); S.tex('b', '\\sqrt{-4}=2i,\\quad -4\\text{의 제곱근}=\\pm2i', 480, 300, { size: 36 }); S.txt('c', '주의: $\\sqrt{-2}\\sqrt{-3}=-\\sqrt{6}$', 480, 390, { color: 'r' }); } }
    ],
    lab: {
      intro: '복소수 $z=a+bi$를 점 $(a, b)$로 그린 그림(복소평면, 교과 밖 보너스)이에요. 점을 끌어 보세요. $i$를 곱하면 **90° 회전**해요.',
      mount(A) {
        let a = 2, b = 1;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-5, 5], yr: [-5, 5] });
        A.svgEl('text', { x: p.X(4.4), y: p.Y(0) - 8, class: 'lab-tick' }, p.g).textContent = '실수축';
        A.svgEl('text', { x: p.X(0) + 6, y: p.Y(4.6), class: 'lab-tick' }, p.g).textContent = '허수축';
        const mk = (c, t) => { const g = A.svgEl('g', {}, p.g); const ln = A.svgEl('line', { stroke: c, 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }, g); const ci = A.svgEl('circle', { r: 8, fill: c }, g); const tx = A.svgEl('text', { class: 'lab-tick', 'font-size': 15, fill: c }, g); tx.textContent = t; return { ln, ci, tx }; };
        const zc = mk('#E8A20C', ''), ic = mk('#1EA672', ''), cc = mk('#8E5BD6', '');
        const z = mk('#E8603C', ''); A.drag(z.ci, p, (x, y) => { a = x; b = y; draw(); }, { snap: 1 });
        const put = (m, x, y, t) => { m.ln.setAttribute('x1', p.X(0)); m.ln.setAttribute('y1', p.Y(0)); m.ln.setAttribute('x2', p.X(x)); m.ln.setAttribute('y2', p.Y(y)); m.ci.setAttribute('cx', p.X(x)); m.ci.setAttribute('cy', p.Y(y)); m.tx.setAttribute('x', p.X(x) + 10); m.tx.setAttribute('y', p.Y(y) - 10); m.tx.textContent = t; };
        const cs = (x, y) => (x || !y ? num(x) : '') + (y ? (y > 0 && x ? '+' : y < 0 ? '-' : '') + (Math.abs(y) === 1 ? '' : Math.abs(y)) + 'i' : '');
        const draw = () => {
          put(z, a, b, 'z = ' + cs(a, b)); put(ic, -b, a, 'iz = ' + cs(-b, a)); put(cc, a, -b, 'z̄ = ' + cs(a, -b)); put(zc, -a, -b, '−z');
          A.setBar(A.M(`$z=${cs(a, b) || 0}$ · $iz=${cs(-b, a) || 0}$ · $z\\bar z = ${a * a + b * b}$`));
          A.check({ a, b });
        };
        A.missions([
          { t: '켤레복소수가 자기 자신과 같아지게 해 보세요. (어떤 수일까요?)', ok: s => s.b === 0 && s.a !== 0 },
          { t: '순허수를 만들어 보세요.', ok: s => s.a === 0 && s.b !== 0 },
          { t: '$iz = 2$가 되는 $z$를 찾아보세요.', ok: s => -s.b === 2 && s.a === 0 },
          { t: '$z\\bar z = 25$가 되는 허수 $z$를 찾아보세요.', ok: s => s.a * s.a + s.b * s.b === 25 && s.b !== 0 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.int(-4, 4), b = R.nz(-4, 4), c = R.int(-4, 4), d = R.nz(-4, 4); const re = a * c - b * d, im = a * d + b * c; const cx = (x, y) => `${x}${y < 0 ? '-' : '+'}${Math.abs(y)}i`; return R.mc(`$${cx(re, im)}$`, [`$${cx(a * c + b * d, im)}$`, `$${cx(re, a * d - b * c)}$`, `$${cx(a * c, b * d)}$`], '$i^2=-1$로 바꿔 정리해요.', `$(${cx(a, b)})(${cx(c, d)})$을 계산하면?`); },
      R => { const n = R.int(5, 60); const v = ['1', 'i', '-1', '-i'][n % 4]; return R.mc(`$${v}$`, ['1', 'i', '-1', '-i'].filter(x => x !== v).map(x => `$${x}$`), `$${n}$을 4로 나눈 나머지가 ${n % 4}이므로 $i^{${n}}=i^{${n % 4}}$`, `$i^{${n}}$의 값은?`); },
      R => { const a = R.int(1, 5), b = R.nz(-5, 5); return R.mc(`${a * a + b * b}`, [`${a * a - b * b}`, `${2 * a}`, `${a * a + b * b + 1}`], '$(a+bi)(a-bi)=a^2+b^2$', `$z=${a}${b < 0 ? '-' : '+'}${Math.abs(b)}i$일 때 $z\\bar{z}$의 값은?`); },
      R => { const a = R.int(-5, 5), b = R.nz(-5, 5); return R.mc(`$x=${a},\\ y=${b}$`, [`$x=${b},\\ y=${a}$`, `$x=${-a},\\ y=${b}$`, `$x=${a},\\ y=${-b}$`], '복소수가 서로 같으면 실수부분끼리, 허수부분끼리 같아요.', `실수 $x, y$에 대하여 $(x+1)+(y-2)i = ${a + 1}${b - 2 < 0 ? '-' : '+'}${Math.abs(b - 2)}i$일 때 $x$, $y$는?`); }
    ],
    summary: ['$i^2=-1$, 복소수 $a+bi$ (실수부분 $a$, 허수부분 $b$)', '$a+bi=c+di \\Leftrightarrow a=c,\\ b=d$', '켤레복소수 $\\overline{a+bi}=a-bi$, $(a+bi)(a-bi)=a^2+b^2$', '나눗셈: 분모의 켤레복소수를 분모·분자에 곱해요', '$i^n$: $i,-1,-i,1$ 반복 · $\\sqrt{-a}=\\sqrt a\\,i\\ (a>0)$']
  });

  /* ───────── 6. 이차방정식 ───────── */
  U.push({
    id: 'm1-6', part: P2, t: '이차방정식의 판별식, 근과 계수', lead: '근을 직접 구하지 않아도 알 수 있는 것들.',
    video: [
      { say: '이차방정식 $ax^2+bx+c=0$의 근은 근의 공식으로 구해요. $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$예요.',
        run: S => { S.title('t', '근의 공식'); S.tex('a', 'ax^2+bx+c=0', 480, 170, { size: 40 }); S.tex('b', 'x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', 480, 300, { size: 52, color: 'y' }); } },
      { say: '루트 안의 $b^2-4ac$를 판별식 $D$라고 해요. $D$의 부호로 근의 종류를 알 수 있어요.',
        run: S => { S.clear(); S.title('t', '판별식 D'); S.tex('a', 'D = b^2-4ac', 480, 160, { size: 48, color: 'y' }); S.tex('b', 'D>0:\\ \\text{서로 다른 두 실근}', 480, 260, { size: 34, color: 'g' }); S.tex('c', 'D=0:\\ \\text{중근(같은 두 실근)}', 480, 330, { size: 34, color: 'b' }); S.tex('d', 'D<0:\\ \\text{서로 다른 두 허근}', 480, 400, { size: 34, color: 'r' }); } },
      { say: '그래프로 보면 $D>0$이면 포물선이 $x$축과 두 점에서 만나고, $D=0$이면 한 점에서 접하고, $D<0$이면 만나지 않아요.',
        run: S => { S.clear(); S.title('t', '그래프로 보는 D', 480, 50); [[-1.5, 'g', 'D>0'], [0, 'b', 'D=0'], [1.5, 'r', 'D<0']].forEach(([k, c, t], i) => { const key = 'g' + i; S.axes(key, { x: 170 + i * 310, y: 290, w: 260, h: 300, xr: [-3, 3], yr: [-2, 4], ticks: false }); S.plot('p' + i, key, x => x * x + k, { color: c }); S.tex('l' + i, t, 170 + i * 310, 480, { size: 30, color: c }); }); } },
      { say: '두 근을 $\\alpha$, $\\beta$라 하면 $\\alpha+\\beta=-\\frac{b}{a}$, $\\alpha\\beta=\\frac{c}{a}$예요. 이것을 근과 계수의 관계라고 해요.',
        run: S => { S.clear(); S.title('t', '근과 계수의 관계'); S.tex('a', '\\alpha+\\beta = -\\frac{b}{a}', 480, 200, { size: 48, color: 'y' }); S.tex('b', '\\alpha\\beta = \\frac{c}{a}', 480, 310, { size: 48, color: 'b' }); S.txt('c', '근을 직접 구하지 않아도 합과 곱을 알 수 있어요', 480, 410, { cls: 'small' }); } },
      { say: '예를 들어 $x^2-5x+3=0$의 두 근의 합은 $5$, 곱은 $3$이에요. $\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=25-6=19$예요.',
        run: S => { S.clear(); S.title('t', '활용'); S.tex('a', 'x^2-5x+3=0', 480, 150, { size: 40 }); S.tex('b', '\\alpha+\\beta=5,\\quad \\alpha\\beta=3', 480, 240, { size: 38, color: 'b' }); S.tex('c', '\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta=19', 480, 340, { size: 36, color: 'y' }); } },
      { say: '거꾸로 두 수 $\\alpha$, $\\beta$를 근으로 하는 이차방정식은 $x^2-(\\alpha+\\beta)x+\\alpha\\beta=0$이에요.',
        run: S => { S.clear(); S.title('t', '두 근으로 방정식 만들기'); S.tex('a', 'x^2-(\\alpha+\\beta)x+\\alpha\\beta=0', 480, 220, { size: 42, color: 'y' }); S.tex('b', '2,\\ 3 \\Rightarrow x^2-5x+6=0', 480, 330, { size: 38 }); } }
    ],
    lab: {
      intro: '$a$, $b$, $c$를 바꾸며 포물선 $y=ax^2+bx+c$와 판별식 $D$의 관계를 확인해요.',
      mount(A) {
        let a = 1, b = -2, c = -3;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-6, 6], yr: [-8, 8], label: 2 });
        const cv = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const dg = A.svgEl('g', {}, p.g);
        const draw = () => {
          cv.setAttribute('d', p.path(x => a * x * x + b * x + c));
          const D = b * b - 4 * a * c; dg.innerHTML = '';
          let roots = '';
          if (D >= 0) { const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a); [r1, r2].forEach(r => A.svgEl('circle', { cx: p.X(r), cy: p.Y(0), r: 7, fill: '#E8603C' }, dg)); roots = D === 0 ? `중근 $x=${num(r1)}$` : `두 실근 $x=${num(Math.min(r1, r2))},\\ ${num(Math.max(r1, r2))}$`; }
          else roots = '두 허근 (그래프가 $x$축과 만나지 않아요)';
          A.setBar(A.M(`$${poly([a, b, c])}=0$ · $D=b^2-4ac=${D}$`));
          A.read(A.M(`$D${D > 0 ? '>' : D < 0 ? '<' : '='}0$ → ${roots}`) + '<br>' + A.M(`근과 계수: $\\alpha+\\beta=${frac(-b, a)}$, $\\alpha\\beta=${frac(c, a)}$`));
          A.check({ a, b, c, D });
        };
        A.choice('$a$ (이차항의 계수)', [['-2', '$-2$'], ['-1', '$-1$'], ['1', '$1$'], ['2', '$2$']], '1', v => { a = +v; draw(); });
        A.slider('$b$', -6, 6, 1, b, v => { b = v; draw(); });
        A.slider('$c$', -8, 8, 1, c, v => { c = v; draw(); });
        A.missions([
          { t: '중근을 갖게 해 보세요. ($D=0$)', ok: s => s.D === 0 },
          { t: '허근을 갖게 해 보세요. ($D<0$)', ok: s => s.D < 0 },
          { t: '두 근의 합이 $4$, 곱이 $3$이 되게 해 보세요.', ok: s => -s.b / s.a === 4 && s.c / s.a === 3 },
          { t: '$a<0$이면서 서로 다른 두 실근을 갖게 해 보세요.', ok: s => s.a < 0 && s.D > 0 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.nz(-3, 3), b = R.int(-6, 6), c = R.int(-6, 6); const D = b * b - 4 * a * c; const ans = D > 0 ? '서로 다른 두 실근' : D === 0 ? '중근' : '서로 다른 두 허근'; return R.mc(ans, ['서로 다른 두 실근', '중근', '서로 다른 두 허근', '근이 없다'].filter(x => x !== ans), `$D=${b * b}-4\\cdot(${a})\\cdot(${c})=${D}$`, `$${poly([a, b, c])}=0$의 근을 판별하면?`); },
      R => { const a = R.pick([1, 1, 2, -1]), b = R.int(-8, 8), c = R.nz(-8, 8); return R.mc(`합 $${frac(-b, a)}$, 곱 $${frac(c, a)}$`, [`합 $${frac(b, a)}$, 곱 $${frac(c, a)}$`, `합 $${frac(-b, a)}$, 곱 $${frac(-c, a)}$`, `합 $${frac(c, a)}$, 곱 $${frac(-b, a)}$`], '$\\alpha+\\beta=-\\frac{b}{a}$, $\\alpha\\beta=\\frac{c}{a}$', `$${poly([a, b, c])}=0$의 두 근의 합과 곱은?`); },
      R => { const s = R.int(-6, 6), p = R.int(-6, 6); return R.mc(`${s * s - 2 * p}`, [`${s * s + 2 * p}`, `${s * s - p}`, `${s * s}`], '$\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta$', `$${poly([1, -s, p])}=0$의 두 근을 $\\alpha,\\beta$라 할 때 $\\alpha^2+\\beta^2$은?`); },
      R => { const b = R.int(-6, 6); const k = b * b / 4; if (!Number.isInteger(k)) return null; return R.mc(`${k}`, [`${-k}`, `${k + 1}`, `${b * b}`], `중근 조건 $D=${b * b}-4k=0$`, `$${poly([1, b, 0])}+k=0$이 중근을 가질 때 상수 $k$의 값은?`); }
    ],
    summary: ['근의 공식 $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$', '$D=b^2-4ac$: $D>0$ 두 실근, $D=0$ 중근, $D<0$ 두 허근', '$\\alpha+\\beta=-\\frac ba$, $\\alpha\\beta=\\frac ca$', '두 근이 $\\alpha,\\beta$인 방정식: $x^2-(\\alpha+\\beta)x+\\alpha\\beta=0$', '실계수 방정식에서 $p+qi$가 근이면 $p-qi$도 근']
  });

  /* ───────── 7. 이차방정식과 이차함수 ───────── */
  U.push({
    id: 'm1-7', part: P2, t: '이차방정식과 이차함수', lead: '포물선과 직선이 만나는 점, 그리고 최댓값·최솟값.',
    video: [
      { say: '이차함수 $y=ax^2+bx+c$의 그래프와 $x$축의 교점의 $x$좌표는 이차방정식 $ax^2+bx+c=0$의 실근이에요.',
        run: S => { S.title('t', '그래프와 x축', 480, 50); S.axes('g', { x: 480, y: 300, w: 440, h: 400, xr: [-3, 5], yr: [-5, 5] }); S.plot('p', 'g', x => x * x - 2 * x - 3, { color: 'b' }); S.dot('d1', 'g', -1, 0, { label: 'x=-1', dy: 24 }); S.dot('d2', 'g', 3, 0, { label: 'x=3', dy: 24 }); S.tex('e', 'x^2-2x-3=0', 790, 130, { size: 28, color: 'y' }); } },
      { say: '포물선 $y=ax^2+bx+c$와 직선 $y=mx+n$의 교점은 두 식을 같게 놓은 방정식 $ax^2+(b-m)x+c-n=0$을 풀면 돼요. 판별식으로 위치 관계를 알 수 있어요.',
        run: S => { S.clear(); S.title('t', '포물선과 직선', 480, 50); S.axes('g', { x: 380, y: 300, w: 400, h: 400, xr: [-4, 4], yr: [-2, 6] }); S.plot('p', 'g', x => x * x, { color: 'b' }); S.plot('l1', 'g', x => x + 2, { color: 'g' }); S.plot('l2', 'g', x => 2 * x - 1, { color: 'y' }); S.plot('l3', 'g', x => x - 2, { color: 'r' }); S.txt('a', '$D>0$ 두 점', 780, 200, { color: 'g' }); S.txt('b', '$D=0$ 접한다', 780, 270, { color: 'y' }); S.txt('c', '$D<0$ 안 만남', 780, 340, { color: 'r' }); } },
      { say: '이차함수는 꼭짓점에서 최댓값이나 최솟값을 가져요. $y=a(x-p)^2+q$ 꼴로 바꾸면 $a>0$일 때 최솟값 $q$, $a<0$일 때 최댓값 $q$예요.',
        run: S => { S.clear(); S.title('t', '최댓값과 최솟값'); S.tex('a', 'y=x^2-4x+5=(x-2)^2+1', 480, 140, { size: 34 }); S.axes('g', { x: 480, y: 330, w: 360, h: 300, xr: [-1, 5], yr: [-1, 6] }); S.plot('p', 'g', x => (x - 2) ** 2 + 1, { color: 'b' }); S.dot('v', 'g', 2, 1, { label: '최솟값 1', dy: 26 }); } },
      { say: '$x$의 범위가 정해져 있으면, 꼭짓점이 범위 안에 있는지 확인하고, 꼭짓점과 양 끝값의 함숫값을 비교해요.',
        run: S => { S.clear(); S.title('t', '범위가 있을 때'); S.tex('a', '0\\le x\\le 3,\\quad y=(x-2)^2+1', 480, 130, { size: 32 }); S.axes('g', { x: 480, y: 330, w: 360, h: 300, xr: [-1, 5], yr: [-1, 6] }); S.plot('p0', 'g', x => (x - 2) ** 2 + 1, { color: 'm', w: 2, dash: '6 6' }); S.plot('p', 'g', x => (x - 2) ** 2 + 1, { color: 'b', from: 0, to: 3 }); S.dot('a1', 'g', 0, 5, { label: '최댓값 5', color: 'r' }); S.dot('v', 'g', 2, 1, { label: '최솟값 1', dy: 26 }); S.dot('b1', 'g', 3, 2, { color: 'm' }); } }
    ],
    lab: {
      intro: '포물선 $y=x^2$과 직선 $y=mx+n$을 움직여 보세요. 교점의 개수와 판별식의 부호가 함께 바뀌어요.',
      mount(A) {
        let m = 1, n = 2;
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-5, 5], yr: [-3, 9] });
        A.svgEl('path', { d: p.path(x => x * x), fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const ln = A.svgEl('path', { fill: 'none', stroke: '#E8603C', 'stroke-width': 3 }, p.g);
        const dg = A.svgEl('g', {}, p.g);
        const draw = () => {
          ln.setAttribute('d', p.path(x => m * x + n));
          const D = m * m + 4 * n; dg.innerHTML = '';
          if (D >= 0) [(m - Math.sqrt(D)) / 2, (m + Math.sqrt(D)) / 2].forEach(x => A.svgEl('circle', { cx: p.X(x), cy: p.Y(x * x), r: 7, fill: '#F2A20C' }, dg));
          const k = D > 0 ? 2 : D === 0 ? 1 : 0;
          A.setBar(A.M(`$x^2=${poly([m, n])}$ → $${poly([1, -m, -n])}=0$, $D=${num(D)}$ → 교점 ${k}개`));
          A.check({ m, n, D, k });
        };
        A.slider('기울기 $m$', -4, 4, 0.5, m, v => { m = v; draw(); });
        A.slider('$y$절편 $n$', -4, 6, 0.25, n, v => { n = v; draw(); });
        A.missions([
          { t: '직선이 포물선에 **접하게** 해 보세요.', ok: s => s.D === 0 },
          { t: '직선이 포물선과 만나지 않게 해 보세요.', ok: s => s.k === 0 },
          { t: '기울기가 $2$인 접선을 찾아보세요.', ok: s => s.m === 2 && s.D === 0 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const p = R.int(-4, 4), q = R.int(-6, 6), a = R.pick([1, 2, -1, -2]); const c = [a, -2 * a * p, a * p * p + q]; return R.mc(`${a > 0 ? '최솟값' : '최댓값'} $${q}$`, [`${a > 0 ? '최댓값' : '최솟값'} $${q}$`, `${a > 0 ? '최솟값' : '최댓값'} $${p}$`, `${a > 0 ? '최솟값' : '최댓값'} $${-q}$`, `${a > 0 ? '최솟값' : '최댓값'} $${q + 1}$`, `${a > 0 ? '최댓값' : '최솟값'} $${p}$`], `$y=${a === 1 ? '' : a === -1 ? '-' : a}(x${p ? (p > 0 ? '-' : '+') + Math.abs(p) : ''})^2${q ? (q > 0 ? '+' : '') + q : ''}$로 바꿔요.`, `이차함수 $y=${poly(c)}$에 대한 설명으로 옳은 것은?`); },
      R => { const m = R.int(-4, 4), n = R.int(-4, 4); const D = m * m + 4 * n; const k = D > 0 ? '두 점에서 만난다' : D === 0 ? '한 점에서 접한다' : '만나지 않는다'; return R.mc(k, ['두 점에서 만난다', '한 점에서 접한다', '만나지 않는다'].filter(x => x !== k), `$x^2=${poly([m, n])}$에서 $D=${m * m}+${4 * n}=${D}$`.replace('+-', '-'), `포물선 $y=x^2$과 직선 $y=${poly([m, n])}$의 위치 관계는?`); },
      R => { const a = R.int(1, 3), b = R.int(a + 1, 6); const lo = Math.min(a * a, b * b), f = x => (x - a) ** 2; void lo; return R.mc(`최댓값 $${Math.max(f(0), f(b))}$, 최솟값 $0$`, [`최댓값 $${b * b}$, 최솟값 $${a * a}$`, `최댓값 $${Math.max(f(0), f(b))}$, 최솟값 $${Math.min(f(0), f(b))}$`, `최댓값 없음, 최솟값 $0$`], `꼭짓점 $x=${a}$가 범위 안에 있으므로 최솟값 $0$, 끝값 $f(0)=${f(0)}$, $f(${b})=${f(b)}$ 중 큰 값이 최댓값.`, `$0\\le x\\le ${b}$에서 $y=(x-${a})^2$의 최댓값과 최솟값은?`); }
    ],
    summary: ['$y=ax^2+bx+c$와 $x$축의 교점 ↔ $ax^2+bx+c=0$의 실근', '포물선과 직선: 연립한 이차방정식의 $D$로 위치 관계 판단 ($D>0$ 두 점, $D=0$ 접함, $D<0$ 안 만남)', '$y=a(x-p)^2+q$: $a>0$이면 최솟값 $q$, $a<0$이면 최댓값 $q$', '범위가 있으면 꼭짓점 포함 여부 확인 후 양 끝값과 비교']
  });

  /* ───────── 8. 여러 가지 방정식 ───────── */
  U.push({
    id: 'm1-8', part: P2, t: '여러 가지 방정식', lead: '삼차·사차방정식과 연립방정식.',
    video: [
      { say: '삼차방정식은 인수분해해서 풀어요. $x^3-2x^2-5x+6=0$에서 $x=1$을 넣으면 $0$이니까 $(x-1)$이 인수예요.',
        run: S => { S.title('t', '삼차방정식'); S.tex('a', 'x^3-2x^2-5x+6=0', 480, 150, { size: 38 }); S.tex('b', '(x-1)(x^2-x-6)=0', 480, 240, { size: 38, color: 'b' }); S.tex('c', '(x-1)(x+2)(x-3)=0', 480, 320, { size: 38 }); S.tex('d', 'x=1,\\ -2,\\ 3', 480, 410, { size: 44, color: 'y' }); } },
      { say: '그래프로 보면 삼차함수가 $x$축과 만나는 점이 실근이에요.',
        run: S => { S.clear(); S.title('t', '그래프로 보기', 480, 50); S.axes('g', { x: 480, y: 300, w: 460, h: 400, xr: [-4, 5], yr: [-10, 10], step: 2 }); S.plot('p', 'g', x => (x - 1) * (x + 2) * (x - 3), { color: 'b' }); [1, -2, 3].forEach((r, i) => S.dot('d' + i, 'g', r, 0, { label: 'x=' + r, dy: 24 })); } },
      { say: '사차방정식 $x^4-5x^2+4=0$처럼 $x^2$만 있는 식은 $x^2=t$로 치환해요. $t^2-5t+4=0$이니 $t=1, 4$, 곧 $x=\\pm1, \\pm2$예요.',
        run: S => { S.clear(); S.title('t', '복이차방정식'); S.tex('a', 'x^4-5x^2+4=0', 480, 150, { size: 38 }); S.txt('b', '$x^2=t$ 로 치환', 480, 220, { cls: 'small' }); S.tex('c', 't^2-5t+4=(t-1)(t-4)=0', 480, 290, { size: 36, color: 'b' }); S.tex('d', 'x=\\pm1,\\ \\pm2', 480, 390, { size: 44, color: 'y' }); } },
      { say: '연립이차방정식은 일차식을 한 문자에 대해 풀어서 이차식에 대입해요. $x+y=3$, $x^2+y^2=5$에서 $y=3-x$를 대입하면 $x=1$ 또는 $2$예요.',
        run: S => { S.clear(); S.title('t', '연립이차방정식'); S.tex('a', '\\begin{cases} x+y=3 \\\\ x^2+y^2=5 \\end{cases}', 480, 170, { size: 36 }); S.tex('b', 'x^2+(3-x)^2=5 \\Rightarrow x^2-3x+2=0', 480, 280, { size: 34, color: 'b' }); S.tex('c', '(x,y)=(1,2),\\ (2,1)', 480, 370, { size: 40, color: 'y' }); } },
      { say: '삼차방정식 $x^3=1$의 한 허근을 $\\omega$라 하면 $\\omega^3=1$, $\\omega^2+\\omega+1=0$이 성립해요. 자주 나오는 성질이에요.',
        run: S => { S.clear(); S.title('t', 'ω의 성질'); S.tex('a', 'x^3-1=(x-1)(x^2+x+1)=0', 480, 170, { size: 36 }); S.tex('b', '\\omega^3=1,\\quad \\omega^2+\\omega+1=0', 480, 280, { size: 40, color: 'y' }); S.tex('c', '\\omega+\\bar\\omega=-1,\\quad \\omega\\bar\\omega=1', 480, 370, { size: 36, color: 'b' }); } }
    ],
    lab: {
      intro: '세 근 $p$, $q$, $r$을 정하면 삼차방정식 $(x-p)(x-q)(x-r)=0$이 만들어져요. 그래프와 전개식을 함께 보세요.',
      mount(A) {
        let r = [-2, 1, 3];
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 520, h: 520, xr: [-5, 5], yr: [-16, 16], step: 1, label: 2 });
        const cv = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const dg = A.svgEl('g', {}, p.g);
        const draw = () => {
          const f = x => (x - r[0]) * (x - r[1]) * (x - r[2]);
          cv.setAttribute('d', p.path(f)); dg.innerHTML = '';
          r.forEach(v => A.svgEl('circle', { cx: p.X(v), cy: p.Y(0), r: 7, fill: '#E8603C' }, dg));
          const s1 = r[0] + r[1] + r[2], s2 = r[0] * r[1] + r[1] * r[2] + r[0] * r[2], s3 = r[0] * r[1] * r[2];
          A.setBar(A.M(`$${poly([1, -s1, s2, -s3])}=0$`));
          A.read(A.M(`세 근의 합 $${s1}$ · 두 개씩 곱의 합 $${s2}$ · 세 근의 곱 $${s3}$`));
          A.check({ r: r.slice(), s1, s3, uniq: new Set(r).size });
        };
        ['p', 'q', 'r'].forEach((n, i) => A.slider(`근 $${n}$`, -4, 4, 1, r[i], v => { r[i] = v; draw(); }));
        A.missions([
          { t: '중근을 만들어 보세요. 그래프가 $x$축에 닿았다가 돌아가요.', ok: s => s.uniq === 2 },
          { t: '세 근의 합이 $0$이 되게 해 보세요. 전개식에서 무엇이 사라지나요?', ok: s => s.s1 === 0 && s.uniq === 3 },
          { t: '삼중근을 만들어 보세요.', ok: s => s.uniq === 1 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const rs = R.shuffle([-3, -2, -1, 1, 2, 3]).slice(0, 3); const s1 = rs[0] + rs[1] + rs[2], s2 = rs[0] * rs[1] + rs[1] * rs[2] + rs[0] * rs[2], s3 = rs[0] * rs[1] * rs[2]; const srt = rs.slice().sort((a, b) => a - b); return R.mc(`$x=${srt.join(',\\ ')}$`, [`$x=${srt.map(v => -v).sort((a, b) => a - b).join(',\\ ')}$`, `$x=${[srt[0], srt[1], -srt[2]].join(',\\ ')}$`, `$x=${[-srt[0], srt[1], srt[2]].join(',\\ ')}$`], '인수정리로 근 하나를 찾고 조립제법으로 나눠요.', `$${poly([1, -s1, s2, -s3])}=0$의 해는?`); },
      R => { const a = R.int(1, 3), b = R.int(a + 1, 4); return R.mc(`$x=\\pm${a},\\ \\pm${b}$`, [`$x=${a},\\ ${b}$`, `$x=\\pm${a * a},\\ \\pm${b * b}$`, `$x=\\pm${a + b}$`], `$x^2=t$로 놓으면 $t=${a * a}, ${b * b}$`, `$x^4-${a * a + b * b}x^2+${a * a * b * b}=0$의 해는?`); },
      R => { const x = R.int(1, 4), y = R.int(1, 4); if (x === y) return null; return R.mc(`${x * x + y * y}`, [`${(x + y) ** 2}`, `${x * y}`, `${x * x + y * y + 2}`], '$x^2+y^2=(x+y)^2-2xy$', `$x+y=${x + y}$, $xy=${x * y}$일 때 $x^2+y^2$의 값은?`); },
      R => { const n = R.int(4, 30); const v = ['1', '\\omega', '\\omega^2'][n % 3]; return R.mc(`$${v}$`, ['1', '\\omega', '\\omega^2', '-1'].filter(x => x !== v).map(x => `$${x}$`), `$\\omega^3=1$이므로 지수를 3으로 나눈 나머지만 봐요.`, `$x^3=1$의 한 허근을 $\\omega$라 할 때 $\\omega^{${n}}$은?`); }
    ],
    summary: ['삼·사차방정식: 인수분해 (공식, 인수정리 + 조립제법, 치환)', '$x^4+ax^2+b=0$: $x^2=t$로 치환', '연립이차방정식: 일차식을 대입 / 이차식을 인수분해해 일차식 두 개로', '$x^3=1$의 허근 $\\omega$: $\\omega^3=1$, $\\omega^2+\\omega+1=0$']
  });

  /* ───────── 9. 여러 가지 부등식 ───────── */
  U.push({
    id: 'm1-9', part: P2, t: '여러 가지 부등식', lead: '연립일차부등식, 절댓값, 이차부등식.',
    video: [
      { say: '연립일차부등식은 각 부등식의 해를 수직선에 그리고 공통부분을 찾아요. $x>-1$이고 $x\\le3$이면 해는 $-1<x\\le3$이에요.',
        run: S => { S.title('t', '연립일차부등식'); S.line('nl', 120, 320, 840, 320, { color: 'm', arrow: true }); [-3, -2, -1, 0, 1, 2, 3, 4, 5].forEach((v, i) => S.label('k' + i, v, 160 + i * 80, 350)); S.circ('o1', 320, 320, 9, { color: 'b', w: 3 }); S.path('a1', 'M320 300 L320 260 L840 260', { color: 'b' }); S.circ('o2', 560, 320, 9, { fill: 'r' }); S.path('a2', 'M560 300 L560 230 L120 230', { color: 'r' }); S.rect('s', 320, 300, 240, 40, { fill: 'y', fo: 0.3, color: 'y' }); S.tex('r', '-1<x\\le 3', 480, 450, { size: 44, color: 'y' }); } },
      { say: '절댓값 부등식 $|x-a|<b$는 $a$에서 거리가 $b$보다 가까운 수예요. 그래서 $a-b<x<a+b$예요.',
        run: S => { S.clear(); S.title('t', '절댓값 = 거리'); S.tex('a', '|x-2|<3', 480, 150, { size: 44 }); S.line('nl', 120, 320, 840, 320, { color: 'm', arrow: true }); [-2, -1, 0, 1, 2, 3, 4, 5, 6].forEach((v, i) => S.label('k' + i, v, 160 + i * 80, 350)); S.circ('c', 480, 320, 8, { fill: 'y' }); S.path('l', 'M480 290 L240 290', { color: 'g', arrow: true }); S.path('r', 'M480 290 L720 290', { color: 'g', arrow: true }); S.txt('d', '거리 3', 600, 265, { color: 'g', size: 20 }); S.tex('s', '-1<x<5', 480, 440, { size: 40, color: 'y' }); } },
      { say: '이차부등식은 그래프로 풀어요. $x^2-x-6>0$은 포물선이 $x$축보다 위에 있는 부분이니까 $x<-2$ 또는 $x>3$이에요.',
        run: S => { S.clear(); S.title('t', '이차부등식', 480, 50); S.axes('g', { x: 480, y: 290, w: 440, h: 380, xr: [-5, 6], yr: [-8, 8], step: 1, ticks: false }); S.plot('p', 'g', x => x * x - x - 6, { color: 'b' }); S.plot('h1', 'g', x => x * x - x - 6, { color: 'y', from: -5, to: -2, w: 7 }); S.plot('h2', 'g', x => x * x - x - 6, { color: 'y', from: 3, to: 6, w: 7 }); S.dot('a', 'g', -2, 0, { label: '-2', dy: 24, color: 'r' }); S.dot('b', 'g', 3, 0, { label: '3', dy: 24, color: 'r' }); S.tex('s', 'x<-2\\ \\text{또는}\\ x>3', 480, 500, { size: 34, color: 'y' }); } },
      { say: '정리하면 $\\alpha<\\beta$일 때 $(x-\\alpha)(x-\\beta)>0$의 해는 $x<\\alpha$ 또는 $x>\\beta$, $(x-\\alpha)(x-\\beta)<0$의 해는 $\\alpha<x<\\beta$예요.',
        run: S => { S.clear(); S.title('t', '정리'); S.tex('a', '(x-\\alpha)(x-\\beta)>0 \\Rightarrow x<\\alpha\\ \\text{또는}\\ x>\\beta', 480, 200, { size: 32, color: 'g' }); S.tex('b', '(x-\\alpha)(x-\\beta)<0 \\Rightarrow \\alpha<x<\\beta', 480, 290, { size: 32, color: 'b' }); S.txt('c', '(단, $\\alpha<\\beta$) · 바깥은 크다, 사이는 작다', 480, 380, { cls: 'small' }); } },
      { say: '판별식이 $0$ 이하면 특별해요. 예를 들어 $x^2+1>0$은 모든 실수가 해이고, $x^2+1<0$은 해가 없어요.',
        run: S => { S.clear(); S.title('t', '해가 모든 실수 / 없음', 480, 50); S.axes('g', { x: 480, y: 300, w: 400, h: 380, xr: [-3, 3], yr: [-2, 6], ticks: false }); S.plot('p', 'g', x => x * x + 1, { color: 'b' }); S.txt('a', '$x^2+1>0$ → 모든 실수', 800, 200, { color: 'g' }); S.txt('b', '$x^2+1<0$ → 해 없음', 800, 270, { color: 'r' }); } }
    ],
    lab: {
      intro: '$x^2+bx+c$와 부등호를 골라 보세요. 해가 되는 $x$의 범위가 $x$축 위에 칠해져요.',
      mount(A) {
        let b = -1, c = -6, op = '>';
        const svg = A.svgEl('svg', {}, A.stage);
        const p = A.plane(svg, { w: 540, h: 500, xr: [-7, 7], yr: [-10, 10], label: 2 });
        const cv = A.svgEl('path', { fill: 'none', stroke: '#2E86DE', 'stroke-width': 3.5 }, p.g);
        const sh = A.svgEl('g', {}, p.g);
        const draw = () => {
          const f = x => x * x + b * x + c; cv.setAttribute('d', p.path(f));
          sh.innerHTML = '';
          const D = b * b - 4 * c, ok = x => (op === '>' ? f(x) > 1e-9 : op === '<' ? f(x) < -1e-9 : op === '>=' ? f(x) >= -1e-9 : f(x) <= 1e-9);
          let txt;
          const r1 = (-b - Math.sqrt(Math.max(D, 0))) / 2, r2 = (-b + Math.sqrt(Math.max(D, 0))) / 2;
          const N = 560; let seg = null;
          const segs = [];
          for (let i = 0; i <= N; i++) { const x = -7 + 14 * i / N; if (ok(x)) { if (!seg) seg = [x, x]; seg[1] = x; } else if (seg) { segs.push(seg); seg = null; } }
          if (seg) segs.push(seg);
          segs.forEach(s => A.svgEl('line', { x1: p.X(s[0]), y1: p.Y(0), x2: p.X(s[1]), y2: p.Y(0), stroke: '#E8A20C', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-opacity': .85 }, sh));
          if (D === 0 && (op === '>=' || op === '<=')) A.svgEl('circle', { cx: p.X(r1), cy: p.Y(0), r: 7, fill: '#E8A20C' }, sh);
          const sym = { '>': '>', '<': '<', '>=': '\\ge', '<=': '\\le' }[op];
          const R2 = v => num(v);
          if (D > 0) txt = op === '>' ? `x<${R2(r1)}\\ \\text{또는}\\ x>${R2(r2)}` : op === '>=' ? `x\\le${R2(r1)}\\ \\text{또는}\\ x\\ge${R2(r2)}` : op === '<' ? `${R2(r1)}<x<${R2(r2)}` : `${R2(r1)}\\le x\\le${R2(r2)}`;
          else if (D === 0) txt = op === '>' ? `x\\ne${R2(r1)}\\text{인 모든 실수}` : op === '>=' ? '\\text{모든 실수}' : op === '<' ? '\\text{해 없음}' : `x=${R2(r1)}`;
          else txt = op === '>' || op === '>=' ? '\\text{모든 실수}' : '\\text{해 없음}';
          A.setBar(A.M(`$${poly([1, b, c])} ${sym} 0$ → $${txt}$`));
          A.check({ b, c, op, D, txt });
        };
        A.choice('부등호', [['>', '$>0$'], ['>=', '$\\ge0$'], ['<', '$<0$'], ['<=', '$\\le0$']], op, v => { op = v; draw(); });
        A.slider('$b$', -6, 6, 1, b, v => { b = v; draw(); });
        A.slider('$c$', -9, 9, 1, c, v => { c = v; draw(); });
        A.missions([
          { t: '해가 **모든 실수**가 되게 해 보세요.', ok: s => s.txt === '\\text{모든 실수}' },
          { t: '해가 **없게** 해 보세요.', ok: s => s.txt === '\\text{해 없음}' },
          { t: '해가 오직 한 개의 수가 되게 해 보세요.', ok: s => /^x=/.test(s.txt) },
          { t: '해가 $-2<x<3$이 되게 해 보세요.', ok: s => s.op === '<' && s.b === -1 && s.c === -6 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.int(-4, 2), b = R.int(a + 1, 6); return R.mc(`$${a}<x<${b}$`, [`$x<${a}$ 또는 $x>${b}$`, `$${-b}<x<${-a}$`, `$${a}\\le x\\le ${b}$`], '사이는 작다: $(x-\\alpha)(x-\\beta)<0 \\Rightarrow \\alpha<x<\\beta$', `$${poly([1, -(a + b), a * b])}<0$의 해는?`); },
      R => { const a = R.int(-4, 2), b = R.int(a + 1, 6); return R.mc(`$x\\le${a}$ 또는 $x\\ge${b}$`, [`$${a}\\le x\\le ${b}$`, `$x<${a}$ 또는 $x>${b}$`, `$x\\le${-b}$ 또는 $x\\ge${-a}$`], '바깥은 크다, 등호 포함', `$${poly([1, -(a + b), a * b])}\\ge0$의 해는?`); },
      R => { const a = R.int(-3, 3), b = R.int(1, 5); return R.mc(`$${a - b}<x<${a + b}$`, [`$x<${a - b}$ 또는 $x>${a + b}$`, `$${-b}<x<${b}$`, `$${a - b}\\le x\\le${a + b}$`], `$|x-a|<b \\Leftrightarrow a-b<x<a+b$`, `$|${poly([1, -a])}|<${b}$의 해는?`); },
      R => { const lo = R.int(-3, 1), hi = R.int(lo + 1, 5); return R.mc(`$${lo}<x\\le${hi}$`, [`$${lo}\\le x<${hi}$`, `$x>${lo}$`, `$x\\le${hi}$`], '두 부등식의 공통부분이에요.', `연립부등식 $\\begin{cases}x+${-lo + 2}>2\\\\ 2x\\le ${2 * hi}\\end{cases}$의 해는?`.replace('+-', '-')); },
      R => { const k = R.int(1, 5); return R.mc(`$${-2 * k}<b<${2 * k}$`, [`$b<${-2 * k}$ 또는 $b>${2 * k}$`, `$-${k}<b<${k}$`, `$${-2 * k}\\le b\\le${2 * k}$`], `모든 실수 $x$에서 성립하려면 $D=b^2-${4 * k * k}<0$`, `모든 실수 $x$에 대하여 $x^2+bx+${k * k}>0$이 성립할 $b$의 범위는?`); }
    ],
    summary: ['연립부등식: 각 해를 수직선에 그려 공통부분', '$|x-a|<b \\Leftrightarrow a-b<x<a+b$, $|x-a|>b \\Leftrightarrow x<a-b$ 또는 $x>a+b$', '$\\alpha<\\beta$: $(x-\\alpha)(x-\\beta)>0 \\Rightarrow x<\\alpha$ 또는 $x>\\beta$ / $<0 \\Rightarrow \\alpha<x<\\beta$', '$D<0$, $a>0$: $ax^2+bx+c>0$은 모든 실수, $<0$은 해 없음']
  });

  /* ───────── 10. 합의 법칙과 곱의 법칙 ───────── */
  U.push({
    id: 'm1-10', part: P3, t: '합의 법칙과 곱의 법칙', lead: '"또는"은 더하고, "그리고 동시에"는 곱해요.',
    video: [
      { say: '두 사건 $A$, $B$가 동시에 일어나지 않을 때, $A$ 또는 $B$가 일어나는 경우의 수는 $m+n$이에요. 이것이 합의 법칙이에요.',
        run: S => { S.title('t', '합의 법칙'); S.txt('a', '버스 3가지  또는  지하철 2가지', 480, 170); for (let i = 0; i < 3; i++) S.rect('b' + i, 220 + i * 90, 240, 70, 50, { fill: 'b' }); for (let i = 0; i < 2; i++) S.rect('s' + i, 560 + i * 90, 240, 70, 50, { fill: 'g' }); S.tex('c', '3 + 2 = 5', 480, 390, { size: 48, color: 'y' }); } },
      { say: '사건 $A$가 $m$가지, 그 각각에 대해 $B$가 $n$가지로 일어나면, 둘이 잇따라 일어나는 경우는 $m\\times n$이에요. 이것이 곱의 법칙이에요.',
        run: S => {
          S.clear(); S.title('t', '곱의 법칙 — 나뭇가지 그림');
          const tops = ['티셔츠', '셔츠', '후드'], bots = ['청바지', '반바지'];
          tops.forEach((t, i) => { const y = 160 + i * 130; S.line('l' + i, 150, 290, 330, y, { color: 'm', w: 2 }); S.txt('t' + i, t, 380, y, { color: 'b', size: 22 }); bots.forEach((b, j) => { const y2 = y - 30 + j * 60; S.line('m' + i + j, 430, y, 590, y2, { color: 'm', w: 2 }); S.txt('b' + i + j, b, 650, y2, { color: 'g', size: 20 }); }); });
          S.tex('r', '3\\times2=6', 850, 290, { size: 40, color: 'y' });
        } },
      { say: '약수의 개수도 곱의 법칙이에요. $72=2^3\\times3^2$의 약수는 $2$의 지수 $0$~$3$의 4가지, $3$의 지수 $0$~$2$의 3가지를 골라 곱하니까 $4\\times3=12$개예요.',
        run: S => { S.clear(); S.title('t', '약수의 개수'); S.tex('a', '72 = 2^3 \\times 3^2', 480, 160, { size: 44 }); S.tex('b', '2^0,2^1,2^2,2^3 \\;(4\\text{가지})', 480, 250, { size: 32, color: 'b' }); S.tex('c', '3^0,3^1,3^2 \\;(3\\text{가지})', 480, 310, { size: 32, color: 'g' }); S.tex('d', '(3+1)(2+1)=12', 480, 410, { size: 44, color: 'y' }); } },
      { say: '"또는"이면 합, "동시에 · 잇따라"면 곱! 문제를 읽을 때 이 두 낱말을 먼저 찾아보세요.',
        run: S => { S.clear(); S.title('t', '구별하는 방법'); S.txt('a', '"또는", 동시에 일어나지 않음 → 더하기 $m+n$', 480, 220, { color: 'b' }); S.txt('b', '"그리고", 잇따라 · 동시에 → 곱하기 $m\\times n$', 480, 310, { color: 'g' }); } }
    ],
    lab: {
      intro: '옷 고르기로 곱의 법칙을 확인해요. 상의, 하의, 신발의 가짓수를 바꾸면 나뭇가지 그림이 바뀌어요.',
      mount(A) {
        let t = 3, b = 2, s = 1;
        const svg = A.svgEl('svg', { viewBox: '0 0 600 480', width: 600, height: 480 }, A.stage);
        const draw = () => {
          let h = '';
          const leaves = t * b * s, y0 = 20, yh = 440;
          let k = 0;
          for (let i = 0; i < t; i++) {
            const yi = y0 + (yh * (i + 0.5)) / t;
            h += `<line x1="40" y1="240" x2="170" y2="${yi}" stroke="var(--faint)"/><circle cx="170" cy="${yi}" r="11" fill="#2E86DE"/>`;
            for (let j = 0; j < b; j++) {
              const yj = y0 + (yh * (i * b + j + 0.5)) / (t * b);
              h += `<line x1="170" y1="${yi}" x2="330" y2="${yj}" stroke="var(--faint)"/><circle cx="330" cy="${yj}" r="9" fill="#1EA672"/>`;
              for (let m = 0; m < s; m++) { const ym = y0 + (yh * (k + 0.5)) / leaves; k++; if (s > 1) h += `<line x1="330" y1="${yj}" x2="480" y2="${ym}" stroke="var(--faint)"/><circle cx="480" cy="${ym}" r="6" fill="#E8603C"/>`; }
            }
          }
          h += `<circle cx="40" cy="240" r="8" fill="var(--ink)"/><text x="170" y="474" text-anchor="middle" class="lab-tick">상의</text><text x="330" y="474" text-anchor="middle" class="lab-tick">하의</text>${s > 1 ? '<text x="480" y="474" text-anchor="middle" class="lab-tick">신발</text>' : ''}`;
          svg.innerHTML = h;
          A.setBar(A.M(`옷차림의 가짓수 $= ${t}\\times${b}${s > 1 ? '\\times' + s : ''} = ${leaves}$`));
          A.check({ t, b, s, n: leaves });
        };
        A.slider('상의', 1, 5, 1, t, v => { t = v; draw(); });
        A.slider('하의', 1, 4, 1, b, v => { b = v; draw(); });
        A.slider('신발', 1, 3, 1, s, v => { s = v; draw(); });
        A.missions([
          { t: '옷차림이 정확히 $12$가지가 되게 해 보세요.', ok: x => x.n === 12 },
          { t: '신발까지 고르면서 $24$가지가 되게 해 보세요.', ok: x => x.n === 24 && x.s > 1 },
          { t: '서로 다른 방법으로 $12$가지를 한 번 더 만들어 보세요.', ok: (() => { const seen = new Set(); return x => { if (x.n === 12) seen.add([x.t, x.b, x.s].join()); return seen.size >= 2; }; })() }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = R.int(2, 5), b = R.int(2, 5); return R.mc(`${a + b}`, [`${a * b}`, `${a + b + 1}`, `${a * b - 1}`], '동시에 탈 수 없으니 "또는" → 합의 법칙', `서울에서 부산까지 기차는 ${a}가지, 비행기는 ${b}가지 방법이 있다. 기차 또는 비행기로 가는 방법의 수는?`); },
      R => { const a = R.int(2, 5), b = R.int(2, 5); return R.mc(`${a * b}`, [`${a + b}`, `${a * b + a}`, `${a ** b}`], '잇따라 고르니 곱의 법칙', `빵 ${a}종류, 음료 ${b}종류 중에서 빵과 음료를 하나씩 고르는 방법의 수는?`); },
      R => { const p = R.int(1, 4), q = R.int(1, 3); const n = 2 ** p * 3 ** q; return R.mc(`${(p + 1) * (q + 1)}`, [`${p * q}`, `${p + q + 1}`, `${(p + 1) * q}`], `$${n}=2^{${p}}\\times3^{${q}}$ → $(${p}+1)(${q}+1)$`, `${n}의 양의 약수의 개수는?`); },
      R => { const a = R.int(2, 4), b = R.int(2, 4), c = R.int(2, 4); return R.mc(`${a * b * c}`, [`${a + b + c}`, `${a * b + c}`, `${a * b * c + 1}`], '$(a+b)(c+d)$를 전개하면 항은 $2\\times2$개처럼, 각 괄호에서 하나씩 골라 곱해요.', `$(a_1+\\cdots+a_{${a}})(b_1+\\cdots+b_{${b}})(c_1+\\cdots+c_{${c}})$를 전개했을 때 항의 개수는?`); }
    ],
    summary: ['합의 법칙: 동시에 일어나지 않는 $A$ 또는 $B$ → $m+n$', '곱의 법칙: 잇따라(동시에) 일어나는 $A$와 $B$ → $m\\times n$', '나뭇가지 그림(수형도)으로 빠짐없이, 겹치지 않게 세기', '$N=p^aq^b$의 양의 약수의 개수 $=(a+1)(b+1)$']
  });

  /* ───────── 11. 순열과 조합 ───────── */
  U.push({
    id: 'm1-11', part: P3, t: '순열과 조합', lead: '줄 세우기(순서 O)와 뽑기(순서 X).',
    video: [
      { say: '서로 다른 $n$개에서 $r$개를 골라 **순서대로 한 줄로** 세우는 것을 순열이라 하고 ${}_{n}P_{r}$로 써요. ${}_{5}P_{3}=5\\times4\\times3=60$이에요.',
        voice: '서로 다른 n개에서 r개를 골라 순서대로 한 줄로 세우는 것을 순열이라 하고 n P r로 써요. 5 P 3은 5 곱하기 4 곱하기 3, 60이에요.',
        run: S => { S.title('t', '순열 ₙPᵣ'); ['A', 'B', 'C', 'D', 'E'].forEach((c, i) => S.circ('c' + i, 260 + i * 110, 170, 32, { fill: ['b', 'g', 'y', 'r', 'p'][i] })); ['A', 'B', 'C', 'D', 'E'].forEach((c, i) => S.label('cl' + i, c, 260 + i * 110, 178, { big: true, color: '#0F2A2E' })); ['첫째', '둘째', '셋째'].forEach((t, i) => { S.rect('s' + i, 300 + i * 130, 280, 100, 70, { color: 'w', fo: 0 }); S.label('sl' + i, t, 350 + i * 130, 375); S.tex('n' + i, String(5 - i), 350 + i * 130, 315, { size: 36, color: 'y' }); }); S.tex('r', '{}_5P_3 = 5\\times4\\times3 = 60', 480, 450, { size: 40, color: 'y' }); } },
      { say: '$n$개를 모두 줄 세우는 경우는 $n!=n\\times(n-1)\\times\\cdots\\times1$이에요. 그리고 ${}_{n}P_{r}=\\frac{n!}{(n-r)!}$로도 써요. $0!=1$로 약속해요.',
        voice: 'n개를 모두 줄 세우는 경우는 n 팩토리얼, n 곱하기 n 빼기 1 곱하기 ... 1이에요. n P r은 n 팩토리얼을 n 빼기 r 팩토리얼로 나눈 것과 같아요. 0 팩토리얼은 1로 약속해요.',
        run: S => { S.clear(); S.title('t', '계승 n!'); S.tex('a', 'n! = n(n-1)(n-2)\\cdots2\\cdot1', 480, 170, { size: 38 }); S.tex('b', '{}_nP_r = \\frac{n!}{(n-r)!},\\quad 0!=1', 480, 280, { size: 40, color: 'y' }); S.tex('c', '4! = 24,\\quad 5! = 120', 480, 390, { size: 36, color: 'b' }); } },
      { say: '조합은 **순서 없이** $r$개를 뽑는 것이에요. ${}_{n}C_{r}$로 써요. 순열에서는 ABC와 BAC를 다르게 세지만, 조합에서는 같은 하나예요.',
        voice: '조합은 순서 없이 r개를 뽑는 것이에요. n C r로 써요. 순열에서는 A B C와 B A C를 다르게 세지만, 조합에서는 같은 하나예요.',
        run: S => { S.clear(); S.title('t', '조합 ₙCᵣ — 순서는 상관없어요'); ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((w, i) => S.txt('w' + i, w, 200 + (i % 3) * 130, 190 + Math.floor(i / 3) * 60, { color: 'b' })); S.path('br', 'M600 170 Q640 220 600 270', { color: 'm' }); S.txt('one', '{A, B, C} 한 가지', 780, 220, { color: 'y' }); S.tex('f', '{}_nC_r = \\frac{{}_nP_r}{r!} = \\frac{n!}{r!(n-r)!}', 480, 400, { size: 40, color: 'y' }); } },
      { say: '같은 3개를 줄 세우는 방법이 $3!=6$가지씩 겹치니까, ${}_{5}C_{3}=\\frac{60}{6}=10$이에요. 또 ${}_{n}C_{r}={}_{n}C_{n-r}$도 성립해요. 3개를 뽑는 것은 2개를 남기는 것과 같거든요.',
        voice: '같은 3개를 줄 세우는 방법이 3 팩토리얼, 6가지씩 겹치니까, 5 C 3은 60 나누기 6, 10이에요. 또 n C r은 n C n 빼기 r과 같아요. 3개를 뽑는 것은 2개를 남기는 것과 같거든요.',
        run: S => { S.clear(); S.title('t', '순열 ÷ r!'); S.tex('a', '{}_5C_3 = \\frac{{}_5P_3}{3!} = \\frac{60}{6} = 10', 480, 200, { size: 42, color: 'y' }); S.tex('b', '{}_nC_r = {}_nC_{n-r}', 480, 320, { size: 42, color: 'b' }); S.tex('c', '{}_5C_3 = {}_5C_2 = 10', 480, 400, { size: 34 }); } },
      { say: '"반장, 부반장 뽑기"처럼 자리가 다르면 순열, "대표 2명 뽑기"처럼 자리가 같으면 조합이에요.',
        run: S => { S.clear(); S.title('t', '순열? 조합?'); S.txt('a', '반장 1명, 부반장 1명 → 순서 O → ${}_nP_2$', 480, 220, { color: 'b' }); S.txt('b', '대표 2명 → 순서 X → ${}_nC_2$', 480, 310, { color: 'g' }); } }
    ],
    lab: {
      intro: '$n$명 중에서 $r$명을 고를 때, 줄 세우기(순열)와 뽑기(조합)를 모두 펼쳐 보여 줘요. 같은 색 묶음이 하나의 조합이에요.',
      mount(A) {
        let n = 4, r = 2;
        const box = document.createElement('div'); box.style.cssText = 'width:100%;max-width:880px;max-height:100%;overflow:auto;display:grid;gap:8px;align-content:start';
        A.stage.appendChild(box);
        const NAMES = 'ABCDEF'.split('');
        const COLS = ['#2E86DE', '#1EA672', '#E8603C', '#8E5BD6', '#E0458A', '#16A0B5', '#C9A227', '#5B6CE0', '#D9534F', '#3BB273', '#7D5BA6', '#E67E22', '#2C8C99', '#B04A7A', '#6A8D2F', '#9A6B3A', '#4C7FD1', '#C2185B', '#00897B', '#F4511E'];
        const combos = (arr, k) => (k === 0 ? [[]] : arr.flatMap((v, i) => combos(arr.slice(i + 1), k - 1).map(c => [v, ...c])));
        const perms = arr => (arr.length <= 1 ? [arr] : arr.flatMap((v, i) => perms(arr.filter((_, j) => j !== i)).map(p => [v, ...p])));
        const draw = () => {
          const cs = combos(NAMES.slice(0, n), r);
          const P = nPr(n, r), Cc = nCr(n, r);
          box.innerHTML = cs.map((c, i) => `<div style="display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:6px 8px;border-radius:10px;background:var(--sunk);border-left:5px solid ${COLS[i % COLS.length]}">${perms(c).map(p => `<span style="font:600 14px var(--f-body);padding:2px 7px;border-radius:6px;background:var(--surface);border:1px solid var(--line)">${p.join('')}</span>`).join('')}<span style="margin-left:auto;font-size:13px;color:var(--muted)">조합 {${c.join(',')}}</span></div>`).join('');
          A.setBar(A.M(`순열 $${'{}_{' + n + '}P_{' + r + '}'} = ${P}$ · 조합 $${'{}_{' + n + '}C_{' + r + '}'} = ${Cc}$ · $${P} = ${Cc}\\times${r}!$`));
          A.check({ n, r, P, C: Cc });
        };
        A.slider('전체 $n$명', 2, 6, 1, n, v => { n = v; if (r > n) { r = n; rs.set(r); } draw(); });
        const rs = A.slider('고르는 $r$명', 1, 6, 1, r, v => { r = Math.min(v, n); rs.set(r); draw(); });
        A.missions([
          { t: '순열의 수가 $60$이 되게 해 보세요.', ok: s => s.P === 60 },
          { t: '조합의 수가 $10$이 되는 경우를 찾아보세요.', ok: s => s.C === 10 },
          { t: '순열의 수와 조합의 수가 같아지게 해 보세요. 왜 같을까요?', ok: s => s.P === s.C && s.n > 1 },
          { t: '${}_6C_2$와 같은 값이 되는 다른 조합 ${}_6C_r$을 찾아보세요.', ok: s => s.n === 6 && s.r === 4 }
        ]);
        draw();
      }
    },
    gen: [
      R => { const n = R.int(4, 8), r = R.int(2, 3); return R.mc(`${nPr(n, r)}`, [`${nCr(n, r)}`, `${n ** r}`, `${nPr(n, r) / n}`], `순서가 있으니 순열 $${'{}_{' + n + '}P_{' + r + '}'}$`, `${n}명의 학생 중에서 회장, 부회장${r === 3 ? ', 총무' : ''}를 한 명씩 뽑는 방법의 수는?`); },
      R => { const n = R.int(4, 9), r = R.int(2, 3); return R.mc(`${nCr(n, r)}`, [`${nPr(n, r)}`, `${n * r}`, `${nCr(n, r) + n}`], `순서가 없으니 조합 $${'{}_{' + n + '}C_{' + r + '}'}$`, `${n}명 중에서 대표 ${r}명을 뽑는 방법의 수는?`); },
      R => { const n = R.int(3, 6); return R.mc(`${fact(n)}`, [`${fact(n - 1)}`, `${n * n}`, `${fact(n) / 2}`], `$${n}!$`, `${n}명이 한 줄로 서는 방법의 수는?`); },
      R => { const n = R.int(5, 9), r = R.int(1, 3); return R.mc(`$${'{}_{' + n + '}C_{' + (n - r) + '}'}$`, [`$${'{}_{' + n + '}C_{' + (r + 1) + '}'}$`, `$${'{}_{' + n + '}P_{' + r + '}'}$`, `$${'{}_{' + (n - r) + '}C_{' + r + '}'}$`], '${}_nC_r={}_nC_{n-r}$', `${'$' + '{}_{' + n + '}C_{' + r + '}$'}와 값이 같은 것은?`); },
      R => { const n = R.int(4, 6); return R.mc(`${2 * fact(n - 1)}`, [`${fact(n)}`, `${fact(n - 1)}`, `${fact(n - 2) * 2}`], `두 사람을 한 묶음으로 보면 $${n - 1}!$, 묶음 안에서 자리 바꾸기 $2!$`, `${n}명이 한 줄로 설 때, 특정한 두 사람이 이웃하는 방법의 수는?`); }
    ],
    summary: ['순열 ${}_nP_r=\\frac{n!}{(n-r)!}$ — 순서 O (줄 세우기, 자리가 다름)', '조합 ${}_nC_r=\\frac{n!}{r!(n-r)!}$ — 순서 X (뽑기)', '${}_nP_r={}_nC_r\\times r!$, $0!=1$', '${}_nC_r={}_nC_{n-r}$', '이웃하면 묶어서 한 덩어리로, 묶음 안 순서도 곱하기']
  });

  /* ───────── 12. 행렬 ───────── */
  U.push({
    id: 'm1-12', part: P4, t: '행렬과 그 연산', lead: '수를 직사각형으로 배열해 한꺼번에 계산해요.',
    video: [
      { say: '여러 개의 수를 직사각형 모양으로 배열하고 괄호로 묶은 것을 행렬이라고 해요. 가로줄을 행, 세로줄을 열이라고 해요.',
        run: S => { S.title('t', '행렬'); S.tex('a', 'A=\\begin{pmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{pmatrix}', 480, 230, { size: 52 }); S.rect('row', 400, 170, 230, 50, { color: 'b', fo: 0 }); S.txt('rl', '제1행', 700, 195, { color: 'b', size: 22 }); S.rect('col', 536, 160, 60, 130, { color: 'r', fo: 0 }); S.txt('cl', '제3열', 566, 330, { color: 'r', size: 22 }); S.txt('m', '행 2개, 열 3개 → $2\\times3$ 행렬', 480, 420, { cls: 'small' }); } },
      { say: '$i$행 $j$열의 수를 $(i, j)$ 성분이라 하고 $a_{ij}$로 써요. 위 행렬에서 $a_{23}=6$이에요. 행과 열의 개수가 같은 행렬은 정사각행렬이에요.',
        run: S => { S.clear(); S.title('t', '성분'); S.tex('a', '\\begin{pmatrix} a_{11} & a_{12} \\\\ a_{21} & a_{22} \\end{pmatrix}', 480, 220, { size: 48 }); S.txt('b', '$a_{ij}$: $i$행 $j$열의 성분', 480, 340, { color: 'y' }); S.txt('c', '정사각행렬: 행의 수 = 열의 수', 480, 410, { cls: 'small' }); } },
      { say: '같은 꼴의 두 행렬은 같은 위치의 성분끼리 더하고 빼요. 실수배는 모든 성분에 그 수를 곱해요.',
        run: S => { S.clear(); S.title('t', '덧셈 · 뺄셈 · 실수배'); S.tex('a', '\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}=\\begin{pmatrix}6&8\\\\10&12\\end{pmatrix}', 480, 200, { size: 36 }); S.tex('b', '3\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}=\\begin{pmatrix}3&6\\\\9&12\\end{pmatrix}', 480, 350, { size: 36, color: 'y' }); } },
      { say: '곱셈 $AB$는 $A$의 행과 $B$의 열을 짝지어 각각 곱해서 더해요. $(1, 1)$ 성분은 $A$의 1행과 $B$의 1열로 $1\\times5+2\\times7=19$예요.',
        run: S => { S.clear(); S.title('t', '행렬의 곱셈'); S.tex('a', '\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}', 360, 220, { size: 40 }); S.rect('r', 205, 175, 110, 44, { color: 'b', fo: 0 }); S.rect('c', 352, 168, 44, 104, { color: 'r', fo: 0 }); S.tex('e', '1\\times5+2\\times7=19', 720, 200, { size: 32, color: 'y' }); S.tex('f', '=\\begin{pmatrix}19&22\\\\43&50\\end{pmatrix}', 480, 380, { size: 40, color: 'y' }); } },
      { say: '주의! 행렬의 곱셈은 순서를 바꾸면 일반적으로 결과가 달라요. 곧 $AB\\ne BA$일 수 있어요. 또 $AB$를 하려면 $A$의 열의 수와 $B$의 행의 수가 같아야 해요.',
        run: S => { S.clear(); S.title('t', '곱셈의 주의점'); S.tex('a', 'AB \\ne BA\\ \\text{(일반적으로)}', 480, 200, { size: 44, color: 'r' }); S.tex('b', '(m\\times \\mathbf{k})(\\mathbf{k}\\times n) = (m\\times n)', 480, 310, { size: 40, color: 'y' }); S.txt('c', '가운데 수가 같아야 곱할 수 있어요', 480, 400, { cls: 'small' }); } }
    ],
    lab: {
      intro: '$A$, $B$의 성분을 $+$, $-$로 바꿔 보세요. 결과 행렬의 칸에 마우스를 올리거나 누르면 어떤 행과 열을 곱했는지 보여 줘요.',
      mount(A) {
        const Am = [[1, 2], [3, 4]], Bm = [[0, 1], [1, 0]];
        let focus = [0, 0];
        const box = document.createElement('div'); box.style.cssText = 'display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:center;font-size:20px';
        A.stage.appendChild(box);
        const mul = (X, Y) => [[0, 1].map(j => X[0][0] * Y[0][j] + X[0][1] * Y[1][j]), [0, 1].map(j => X[1][0] * Y[0][j] + X[1][1] * Y[1][j])];
        const mat = (M, name, hlRow, hlCol, edit, res) => `<div style="text-align:center"><div style="font:700 18px var(--f-disp);margin-bottom:6px">${name}</div><div style="display:grid;grid-template-columns:repeat(2,auto);gap:6px;padding:8px 12px;border-left:3px solid var(--ink);border-right:3px solid var(--ink);border-radius:14px">${M.map((row, i) => row.map((v, j) => {
          const hl = (hlRow === i) || (hlCol === j) || (res && focus[0] === i && focus[1] === j);
          return `<div data-m="${name}" data-i="${i}" data-j="${j}" style="min-width:${edit ? 92 : 64}px;padding:6px 4px;border-radius:10px;text-align:center;background:${hl ? (res ? 'var(--gold)' : hlRow === i ? 'rgba(46,134,222,.25)' : 'rgba(232,96,60,.25)') : 'var(--sunk)'};${res ? 'cursor:pointer;' : ''}font-weight:700">${edit ? `<button data-d="-1" style="border:0;background:none;width:26px">−</button>${v}<button data-d="1" style="border:0;background:none;width:26px">+</button>` : v}</div>`;
        }).join('')).join('')}</div></div>`;
        const draw = () => {
          const C = mul(Am, Bm), D = mul(Bm, Am);
          box.innerHTML = mat(Am, 'A', focus[0], null, true) + '<div style="font-size:28px">×</div>' + mat(Bm, 'B', null, focus[1], true) + '<div style="font-size:28px">=</div>' + mat(C, 'AB', null, null, false, true);
          const [i, j] = focus;
          A.setBar(A.M(`$(AB)_{${i + 1}${j + 1}} = ${Am[i][0]}\\times${Bm[0][j]} + ${Am[i][1]}\\times${Bm[1][j]} = ${C[i][j]}$`.replace(/\+ -/g, '- ').replace(/\\times-(\d)/g, '\\times(-$1)')));
          A.read(A.M(`$BA = \\begin{pmatrix}${D[0][0]}&${D[0][1]}\\\\${D[1][0]}&${D[1][1]}\\end{pmatrix}$ → ${JSON.stringify(C) === JSON.stringify(D) ? '$AB=BA$' : '$AB\\ne BA$'}`));
          box.querySelectorAll('[data-d]').forEach(btn => (btn.onclick = e => { e.stopPropagation(); const c = btn.parentElement; const M = c.dataset.m === 'A' ? Am : Bm; M[c.dataset.i][c.dataset.j] = Math.max(-5, Math.min(5, M[c.dataset.i][c.dataset.j] + +btn.dataset.d)); draw(); }));
          box.querySelectorAll('[data-m="AB"]').forEach(c => (c.onclick = c.onmouseenter = () => { if (focus[0] === +c.dataset.i && focus[1] === +c.dataset.j) return; focus = [+c.dataset.i, +c.dataset.j]; draw(); }));
          const isZ = M => M.every(r => r.every(v => v === 0));
          A.check({ C, D, A: Am, B: Bm, comm: JSON.stringify(C) === JSON.stringify(D), zero: isZ(C) && !isZ(Am) && !isZ(Bm), same: JSON.stringify(C) === JSON.stringify(Am), clicked: focus.join() });
        };
        A.missions([
          { t: '결과 행렬의 $(2, 1)$ 성분을 눌러 계산 과정을 확인해 보세요.', ok: s => s.clicked === '1,0' },
          { t: '$AB = A$가 되도록 $B$를 바꿔 보세요. (이런 $B$를 무엇이라 할까요?)', ok: s => s.same },
          { t: '$AB = BA$가 되게 만들어 보세요.', ok: s => s.comm },
          { t: '$A\\ne O$, $B\\ne O$인데 $AB = O$(영행렬)가 되게 해 보세요.', ok: s => s.zero }
        ]);
        draw();
      }
    },
    gen: [
      R => { const a = [[R.int(-3, 4), R.int(-3, 4)], [R.int(-3, 4), R.int(-3, 4)]], b = [[R.int(-3, 4), R.int(-3, 4)], [R.int(-3, 4), R.int(-3, 4)]]; const v = a[0][0] * b[0][1] + a[0][1] * b[1][1]; const m = M => `\\begin{pmatrix}${M[0][0]}&${M[0][1]}\\\\${M[1][0]}&${M[1][1]}\\end{pmatrix}`; return R.mc(`${v}`, [`${a[0][0] * b[0][1] + a[1][0] * b[1][1]}`, `${a[0][1] * b[0][1]}`, `${v + 1}`, `${a[0][0] * b[0][0] + a[0][1] * b[1][0]}`], '1행과 2열을 짝지어 곱해서 더해요.', `$A=${m(a)}$, $B=${m(b)}$일 때 $AB$의 $(1,2)$ 성분은?`); },
      R => { const m = R.int(2, 4), k = R.int(2, 4), n = R.int(1, 4); return R.mc(`$${m}\\times${n}$`, [`$${k}\\times${k}$`, `$${n}\\times${m}$`, `$${m}\\times${k}$`, `$${k}\\times${n}$`, `$${m + 1}\\times${n}$`, `$${m}\\times${n + 1}$`], '$(m\\times k)(k\\times n)=(m\\times n)$', `$${m}\\times${k}$ 행렬 $A$와 $${k}\\times${n}$ 행렬 $B$에 대하여 $AB$는 몇 행 몇 열의 행렬일까요?`); },
      R => { const a = R.int(-4, 4), b = R.int(-4, 4), c = R.int(-4, 4), d = R.int(-4, 4), k = R.int(2, 4); return R.mc(`$\\begin{pmatrix}${k * a}&${k * b}\\\\${k * c}&${k * d}\\end{pmatrix}$`, [`$\\begin{pmatrix}${k * a}&${b}\\\\${c}&${d}\\end{pmatrix}$`, `$\\begin{pmatrix}${a + k}&${b + k}\\\\${c + k}&${d + k}\\end{pmatrix}$`, `$\\begin{pmatrix}${k * a}&${k * b}\\\\${c}&${d}\\end{pmatrix}$`], '실수배는 모든 성분에 곱해요.', `$${k}\\begin{pmatrix}${a}&${b}\\\\${c}&${d}\\end{pmatrix}$는?`); },
      R => R.mc('$AB\\ne BA$일 수 있다', ['항상 $AB=BA$이다', '$AB$와 $BA$의 꼴이 항상 다르다', '$A$, $B$가 정사각행렬이면 $AB=BA$이다'], '행렬의 곱셈은 교환법칙이 일반적으로 성립하지 않아요.', '두 이차정사각행렬 $A$, $B$에 대하여 옳은 것은?')
    ],
    summary: ['행렬: 수를 직사각형으로 배열, $m\\times n$ 행렬 (행 $m$개, 열 $n$개)', '$a_{ij}$: $i$행 $j$열 성분 / 같은 꼴끼리 성분별 덧셈·뺄셈, 실수배는 모든 성분에', '곱셈: $A$의 행 · $B$의 열을 짝지어 곱해 더함, $(m\\times k)(k\\times n)=(m\\times n)$', '일반적으로 $AB\\ne BA$ · $AB=O$라도 $A=O$ 또는 $B=O$라고 할 수 없음']
  });

  window.MATH1 = U;
})();
