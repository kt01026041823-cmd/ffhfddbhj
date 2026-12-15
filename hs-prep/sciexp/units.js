/* 과학탐구실험 — 탐구의 기초 / 탐구 활동 */
(function () {
  const { qs, board, bins, order, div, esc, svg, text, clamp, shuffle } = window.SK;
  const P1 = 'Ⅰ. 과학의 본성과 역사 속의 과학 탐구', P2 = 'Ⅱ. 생활 속의 과학 탐구';
  const rnd = (a, b) => a + Math.random() * (b - a);

  window.EXP1 = [
    /* ───────── 1. 변인 통제: 진자 ───────── */
    { id: 'ex-1', part: P1, t: '변인 통제와 진자 실험', lead: '진자가 한 번 왕복하는 시간은 무엇에 달려 있을까요? 한 번에 하나만 바꿔 봐요.',
      tool: { t: '진자 실험대', d: '길이·질량·진폭을 바꾸며 주기를 재고, 변인 통제로 원인을 찾기', icon: 'pend', field: '탐구 방법' },
      words: [['독립 변인', '실험에서 일부러 바꾸는 조건'], ['종속 변인', '독립 변인에 따라 달라지는 결과(측정하는 값)'], ['통제 변인', '결과에 영향을 주지 않도록 똑같이 유지하는 조건'], ['주기', '진자가 한 번 왕복하는 데 걸리는 시간'], ['가설', '탐구 문제에 대한 잠정적인 답']],
      video: [
        { say: '그네를 탈 때 줄이 길면 천천히, 짧으면 빨리 왔다 갔다 하는 것 같지 않나요? 진자가 한 번 왕복하는 시간을 **주기**라고 해요.',
          run: S => { S.clear(); S.title('t', '진자의 주기'); S.line('top', 300, 110, 660, 110, { color: 'm', w: 4 }); S.line('s1', 380, 110, 330, 380, { color: 'w', w: 2 }); S.circ('b1', 330, 380, 22, { fill: 'y', color: 'y' }); S.line('s2', 580, 110, 620, 250, { color: 'w', w: 2 }); S.circ('b2', 620, 250, 22, { fill: 'b', color: 'b' }); S.txt('a', '긴 줄 → 느리게?', 330, 450, { size: 22 }); S.txt('b', '짧은 줄 → 빠르게?', 620, 320, { size: 22 }); } },
        { say: '주기가 무엇에 달려 있는지 알려면 **한 번에 하나의 조건만** 바꿔야 해요. 일부러 바꾸는 조건을 **독립 변인**, 측정하는 결과를 **종속 변인**이라고 해요.',
          run: S => { S.clear(); S.title('t', '변인'); S.rect('r1', 120, 170, 220, 110, { color: 'y', rx: 14 }); S.txt('a', '독립 변인', 230, 215, { size: 26, color: 'y' }); S.txt('a2', '바꾸는 것: 길이', 230, 255, { size: 20 }); S.line('ar', 350, 225, 600, 225, { color: 'w', w: 3, arrow: 1 }); S.rect('r2', 610, 170, 220, 110, { color: 'g', rx: 14 }); S.txt('b', '종속 변인', 720, 215, { size: 26, color: 'g' }); S.txt('b2', '재는 것: 주기', 720, 255, { size: 20 }); } },
        { say: '나머지 조건, 예를 들어 추의 질량과 흔드는 각도는 똑같이 둬야 해요. 이것이 **통제 변인**이에요. 둘 이상을 한꺼번에 바꾸면 무엇 때문에 결과가 달라졌는지 알 수 없어요.',
          run: S => { S.clear(); S.title('t', '통제 변인'); S.rect('r', 250, 330, 460, 100, { color: 'r', rx: 14 }); S.txt('c', '통제 변인: 질량, 진폭 → 그대로!', 480, 390, { size: 26, color: 'r' }); S.txt('d', '한 번에 하나만 바꾸기', 480, 230, { size: 36, color: 'y' }); } },
        { say: '실험해 보면 주기는 **길이**에 따라 달라지고, 질량과 작은 진폭에는 거의 상관이 없어요. 길이가 4배가 되면 주기는 2배가 돼요.',
          run: S => { S.clear(); S.title('t', '결과'); S.axes('ax', { x: 480, y: 290, w: 460, h: 280, xr: [0, 4], yr: [0, 4] }); S.plot('pf', 'ax', x => 2 * Math.sqrt(x), { color: 'y', from: 0 }); S.txt('l', 'T ∝ √L', 700, 200, { size: 30, color: 'y' }); S.label('x', '길이 L (m)', 720, 450, {}); } }
      ],
      lab: { intro: '조건을 정하고 **10번 왕복 시간 재기**를 누르세요. 결과가 기록표에 쌓여요. **한 번에 하나만** 바꿔 비교해야 미션이 인정돼요.',
        mount(A) {
          let L = 1, m = 100, th = 10, raf = 0, t0 = performance.now(), T = 2.0;
          const trials = [];
          A.slider('줄의 길이 L (m)', 0.2, 2, 0.1, L, v => { L = v; draw(); }, v => v.toFixed(1));
          A.slider('추의 질량 (g)', 50, 500, 50, m, v => { m = v; draw(); });
          A.slider('진폭 (흔드는 각도, °)', 5, 30, 5, th, v => { th = v; draw(); }, v => v + '°');
          A.button('10번 왕복 시간 재기', () => {
            const r = th * Math.PI / 180;
            const Tt = 2 * Math.PI * Math.sqrt(L / 9.8) * (1 + r * r / 16);
            const t10 = Tt * 10 + rnd(-0.15, 0.15);
            trials.push({ L, m, th, t10, T: t10 / 10 }); A.sfx('ok'); table(); upd();
          }, true);
          A.button('기록 지우기', () => { trials.length = 0; table(); upd(); });
          const s = svg(A, 520, 420), g = A.svgEl('g', {}, s), tb = div(A.stage, 'gk-card');
          function period() { const r = th * Math.PI / 180; return 2 * Math.PI * Math.sqrt(L / 9.8) * (1 + r * r / 16); }
          function draw() { T = period(); t0 = performance.now(); upd(); }
          function frame(now) {
            g.innerHTML = '';
            A.svgEl('rect', { x: 140, y: 20, width: 240, height: 10, rx: 4, fill: 'var(--ink)' }, g);
            const a = th * Math.PI / 180 * Math.cos(2 * Math.PI * ((now - t0) / 1000) / T);
            const len = L * 170, x = 260 + len * Math.sin(a), y = 30 + len * Math.cos(a);
            A.svgEl('line', { x1: 260, y1: 30, x2: 260, y2: 30 + len, stroke: 'var(--line)', 'stroke-dasharray': '4 5' }, g);
            A.svgEl('line', { x1: 260, y1: 30, x2: x, y2: y, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            A.svgEl('circle', { cx: x, cy: y, r: 8 + m / 40, fill: 'var(--t3)' }, g);
            text(A, g, 260, 408, `주기 약 ${T.toFixed(2)} s`, { size: 16, bold: true });
            raf = requestAnimationFrame(frame);
          }
          function table() {
            tb.innerHTML = trials.length ? '<b>기록표</b><table class="gk-tab"><tr><th>#</th><th>길이</th><th>질량</th><th>진폭</th><th>10회</th><th>주기</th></tr>' +
              trials.slice(-6).map((r, i) => `<tr><td>${trials.length - Math.min(6, trials.length) + i + 1}</td><td>${r.L.toFixed(1)} m</td><td>${r.m} g</td><td>${r.th}°</td><td>${r.t10.toFixed(2)} s</td><td><b>${r.T.toFixed(2)} s</b></td></tr>`).join('') + '</table>'
              : '<b>기록표</b><br>아직 잰 값이 없어요.';
          }
          function pairs(only) {
            for (let i = 0; i < trials.length; i++) for (let j = i + 1; j < trials.length; j++) {
              const a = trials[i], b = trials[j];
              const d = { L: a.L !== b.L, m: a.m !== b.m, th: a.th !== b.th };
              if (d[only] && Object.keys(d).filter(k => d[k]).length === 1) return true;
            }
            return false;
          }
          function upd() {
            const last = trials[trials.length - 1];
            A.read(last ? A.M(`마지막 측정: 10회 **${last.t10.toFixed(2)} s** → 주기 **${last.T.toFixed(2)} s**`) + '<br>' + A.M('주기 = 10회 시간 ÷ 10 (여러 번 재서 나누면 오차가 줄어요)') : A.M('측정 버튼을 눌러 보세요.'));
            A.setBar(A.M('독립 변인 하나만 바꾸고, 나머지는 **통제 변인**으로 그대로!'));
            A.check({ mOnly: pairs('m'), LOnly: pairs('L'), two: last && Math.abs(last.T - 2) <= 0.05 });
          }
          A.missions([
            { t: '질량만 다르게 해서 두 번 재 보세요. 주기가 달라지나요?', ok: s => s.mOnly },
            { t: '길이만 다르게 해서 두 번 재 보세요.', ok: s => s.LOnly },
            { t: '주기가 2.00 ± 0.05 s인 진자를 만들어 보세요.', ok: s => s.two }
          ]);
          table(); draw(); raf = requestAnimationFrame(frame);
          return { destroy() { cancelAnimationFrame(raf); } };
        } },
      gen: qs([
        ['실험에서 일부러 바꾸는 조건은?', '독립 변인', ['종속 변인', '통제 변인', '가설'], '원인이라고 생각하는 조건을 바꿔요.'],
        ['진자의 길이에 따른 주기를 알아볼 때 통제 변인은?', '추의 질량', ['줄의 길이', '주기', '왕복 시간'], '길이 외의 조건은 같게 해요.'],
        ['진자 주기에 가장 큰 영향을 주는 것은?', '줄의 길이', ['추의 질량', '추의 색깔', '작은 진폭'], 'T ∝ √L이에요.'],
        ['10번 왕복 시간을 재서 10으로 나누는 까닭은?', '측정 오차를 줄이기 위해', ['계산을 쉽게 하려고', '진자가 빨라져서', '질량을 알기 위해'], '짧은 시간을 한 번 재면 오차가 커요.'],
        ['진자 길이를 4배로 늘리면 주기는?', '2배', ['4배', '1/2배', '변하지 않음'], '주기는 길이의 제곱근에 비례해요.'],
        ['두 조건을 한꺼번에 바꾸면 안 되는 까닭은?', '어떤 조건이 결과를 바꿨는지 알 수 없어서', ['실험이 오래 걸려서', '도구가 망가져서', '가설이 필요 없어져서'], '한 번에 하나만 바꿔야 해요.']
      ]),
      summary: ['독립 변인: 바꾸는 조건 · 종속 변인: 측정하는 결과 · 통제 변인: 같게 유지', '진자 주기는 길이에 달려 있고, 질량·작은 진폭과는 거의 무관 (T ∝ √L)', '여러 번 재서 평균 → 측정 오차를 줄임'] },

    /* ───────── 2. 측정과 오차 ───────── */
    { id: 'ex-2', part: P1, t: '측정과 오차, 평균', lead: '자의 눈금을 정확히 읽고, 튀는 값을 골라 평균을 내요.',
      tool: { t: '눈금 읽기 챌린지', d: '확대한 자의 눈금을 최소 눈금의 1/10까지 읽고, 튀는 측정값을 빼고 평균 내기', icon: 'ruler', field: '탐구 방법' },
      words: [['측정', '어떤 양을 기준과 비교해 수치로 나타내는 것'], ['최소 눈금', '측정 도구에 새겨진 가장 작은 눈금 간격'], ['오차', '측정값과 참값의 차이'], ['유효 숫자', '측정으로 얻은 믿을 수 있는 숫자 (어림한 마지막 자리 포함)'], ['평균', '여러 측정값을 더해 개수로 나눈 값']],
      video: [
        { say: '자로 길이를 잴 때는 눈높이를 눈금과 **수직**으로 맞춰야 해요. 비스듬히 보면 값이 달라지는데, 이런 걸 **시차**에 의한 오차라고 해요.',
          run: S => { S.clear(); S.title('t', '눈높이 맞추기'); S.rect('r', 200, 300, 560, 50, { color: 'y', rx: 6 }); for (let i = 0; i <= 10; i++) S.line('k' + i, 220 + i * 52, 300, 220 + i * 52, i % 5 ? 320 : 330, { color: 'y', w: 2 }); S.txt('eye', '👁', 480, 160, { size: 54 }); S.line('v', 480, 190, 480, 295, { color: 'g', w: 3, dash: 1, arrow: 1 }); S.txt('ok', '수직으로 ✓', 600, 220, { size: 24, color: 'g' }); } },
        { say: '최소 눈금이 1 mm인 자는 그 **1/10인 0.1 mm**까지 눈으로 어림해 읽어요. 예를 들어 7.3 cm와 7.4 cm 사이 가운데쯤이면 7.35 cm예요.',
          run: S => { S.clear(); S.title('t', '최소 눈금의 1/10까지'); S.rect('o', 140, 230, 470, 40, { color: 'b', fill: 'b', fo: .4, rx: 4 }); for (let i = 0; i <= 6; i++) S.line('k' + i, 140 + i * 110, 290, 140 + i * 110, 320, { color: 'w', w: 2 }); S.line('e', 610, 220, 610, 330, { color: 'r', w: 3 }); S.txt('a', '7.3', 580, 360, { size: 20 }); S.txt('b', '7.4', 690, 360, { size: 20 }); S.txt('c', '→ 7.35 cm', 480, 440, { size: 34, color: 'y' }); } },
        { say: '같은 것을 여러 번 재면 값이 조금씩 달라요. 이것이 **오차**예요. 실수로 크게 튄 값은 빼고 나머지의 **평균**을 내면 참값에 가까워져요.',
          run: S => { S.clear(); S.title('t', '여러 번 재서 평균'); ['7.34', '7.36', '7.35', '7.95', '7.37'].forEach((v, i) => { S.rect('r' + i, 140 + i * 140, 220, 110, 60, { color: i === 3 ? 'r' : 'g', rx: 10 }); S.txt('v' + i, v, 195 + i * 140, 260, { size: 26, color: i === 3 ? 'r' : 'w' }); }); S.txt('x', '튀는 값 ✗', 615, 320, { size: 20, color: 'r' }); S.txt('m', '평균 = (7.34+7.36+7.35+7.37)÷4 ≈ 7.36', 480, 410, { size: 26, color: 'y' }); } }
      ],
      lab: { intro: '① 확대한 자에서 물체 끝의 눈금을 **0.01 cm**까지 읽어 슬라이더로 답하세요. ② 아래 측정값 중 **튀는 값**을 눌러 빼고 평균을 확인하세요.',
        mount(A) {
          let L = 0, guess = 0, good = 0, round = 0, data = [], off = new Set(), outlier = -1, sl;
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 170', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const msg = div(B, 'gk-card'), chips = div(B, 'gk-pool'), res = div(B, 'gk-card');
          function newObj() {
            round++; L = Math.round(rnd(3.2, 12.8) * 100) / 100; if (Math.round(L * 10) === L * 10) L += 0.03;
            guess = Math.floor(L) + 0.5; sl && sl.set(guess.toFixed(2));
            data = shuffle([0, 1, 2, 3, 4].map(() => Math.round((L + rnd(-0.03, 0.03)) * 100) / 100));
            outlier = Math.floor(Math.random() * 5); data[outlier] = Math.round((L + (Math.random() < 0.5 ? -1 : 1) * rnd(0.4, 0.7)) * 100) / 100;
            off.clear(); msg.innerHTML = '눈금을 읽고 <b>확인</b>을 누르세요.'; drawRuler(); drawData();
          }
          function drawRuler() {
            g.innerHTML = '';
            const base = Math.floor(L) - 1, px = 150, X = v => 30 + (v - base) * px;
            A.svgEl('rect', { x: 10, y: 30, width: X(L) - 10, height: 34, rx: 6, fill: 'var(--t1)', 'fill-opacity': .55 }, g);
            A.svgEl('rect', { x: 10, y: 70, width: 500, height: 70, fill: 'var(--surface)', stroke: 'var(--line)', rx: 6 }, g);
            for (let i = 0; i <= 33; i++) { const v = base + i / 10, x = X(v); if (x > 505) break; const big = i % 10 === 0, mid = i % 5 === 0; A.svgEl('line', { x1: x, y1: 70, x2: x, y2: 70 + (big ? 34 : mid ? 24 : 15), stroke: 'var(--ink)', 'stroke-width': big ? 2 : 1 }, g); if (big) text(A, g, x, 128, String(Math.round(v)), { size: 16, bold: true }); }
            const gx = X(guess); A.svgEl('line', { x1: gx, y1: 18, x2: gx, y2: 150, stroke: 'var(--t4)', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g);
            text(A, g, gx, 165, guess.toFixed(2) + ' cm', { size: 13, fill: 'var(--t4)', bold: true });
            text(A, g, 510, 20, '단위: cm · 최소 눈금 1 mm', { size: 11, fill: 'var(--muted)', anchor: 'end' }); text(A, g, X(L) - 6, 52, '물체 끝 ▸', { size: 11, anchor: 'end', bold: true });
          }
          function drawData() {
            chips.innerHTML = '';
            data.forEach((v, i) => { const c = div(chips, 'gk-chip' + (off.has(i) ? ' bad' : ''), v.toFixed(2) + ' cm'); c.onclick = () => { off.has(i) ? off.delete(i) : off.add(i); drawData(); }; });
            const use = data.filter((_, i) => !off.has(i)), mean = use.reduce((a, b) => a + b, 0) / (use.length || 1);
            res.innerHTML = `다섯 학생의 측정값 — 튀는 값을 눌러 빼 보세요.<br>평균 (${use.length}개) = <b>${mean.toFixed(3)} cm</b>`;
            upd(mean);
          }
          function upd(mean) {
            if (mean == null) { const use = data.filter((_, i) => !off.has(i)); mean = use.reduce((a, b) => a + b, 0) / (use.length || 1); }
            A.read(A.M(`읽기 성공 **${good}**번 · 지금 물체 ${round}번`));
            A.setBar(A.M('최소 눈금의 **1/10**까지 어림 · 튀는 값은 빼고 **평균**'));
            A.check({ good, cut: off.size === 1 && off.has(outlier), err: Math.abs(mean - L), off: off.size });
          }
          sl = A.slider('내가 읽은 값 (cm)', 2, 14, 0.01, 7.5, v => { guess = v; drawRuler(); }, v => (+v).toFixed(2));
          A.button('확인', () => {
            const e = Math.abs(guess - L);
            if (e <= 0.03) { good++; A.sfx('ok'); msg.innerHTML = `<b>정확해요!</b> 참값에 가까운 값은 ${L.toFixed(2)} cm (차이 ${e.toFixed(2)} cm)`; }
            else { A.sfx('bad'); msg.innerHTML = `조금 달라요. 큰 눈금 → 작은 눈금 → 사이를 10등분해 어림해 보세요. (차이 ${e.toFixed(2)} cm)`; }
            upd();
          }, true);
          A.button('새 물체', newObj);
          A.missions([
            { t: '눈금을 0.03 cm 안으로 읽어 보세요.', ok: s => s.good >= 1 },
            { t: '세 번 정확하게 읽어 보세요 (새 물체로 바꿔 가며).', ok: s => s.good >= 3 },
            { t: '튀는 값 하나만 빼서 평균이 참값과 0.03 cm 안이 되게 하세요.', ok: s => s.cut && s.err <= 0.03 }
          ]);
          newObj();
        } },
      gen: qs([
        ['최소 눈금이 1 mm인 자로 길이를 잴 때 어디까지 읽나요?', '0.1 mm까지 어림해 읽는다', ['1 mm까지만 읽는다', '1 cm까지만 읽는다', '0.01 mm까지 읽는다'], '최소 눈금의 1/10까지 어림해요.'],
        ['측정값과 참값의 차이를 무엇이라 하나요?', '오차', ['평균', '유효 숫자', '변인'], '측정에는 항상 오차가 있어요.'],
        ['눈금을 비스듬히 읽어 생기는 오차는?', '시차에 의한 오차', ['우연 오차가 없음', '계산 오차', '단위 오차'], '눈높이를 수직으로 맞춰요.'],
        ['측정값 5.1, 5.2, 5.0, 7.9, 5.1 중 평균을 낼 때 빼는 것이 좋은 값은?', '7.9', ['5.0', '5.1', '5.2'], '다른 값과 크게 다른 튀는 값이에요.'],
        ['오차를 줄이는 방법으로 알맞은 것은?', '여러 번 측정해 평균을 낸다', ['한 번만 정확히 잰다', '어림하지 않는다', '단위를 바꾼다'], '우연한 오차가 서로 상쇄돼요.'],
        ['7.35 cm에서 어림한 숫자는?', '5', ['7', '3', '모두 확실하다'], '마지막 자리가 어림한 숫자예요.']
      ]),
      summary: ['눈금은 눈높이를 수직으로, 최소 눈금의 1/10까지 어림', '오차 = 측정값 − 참값, 항상 존재', '여러 번 재고 튀는 값은 빼서 평균 → 참값에 가까움'] },

    /* ───────── 3. 파스퇴르 ───────── */
    { id: 'ex-3', part: P1, t: '역사 속 탐구: 파스퇴르의 백조목 플라스크', lead: '미생물은 저절로 생길까, 공기를 타고 들어올까?',
      tool: { t: '백조목 플라스크', d: '목 모양이 다른 플라스크에서 고기즙을 끓이고 날짜를 넘기며 미생물 관찰하기', icon: 'flask', field: '과학사' },
      words: [['자연 발생설', '생물이 무생물에서 저절로 생긴다는 주장'], ['생물 속생설', '생물은 이미 있는 생물로부터만 생긴다는 주장'], ['대조 실험', '실험군과 대조군을 비교하는 실험'], ['가설', '문제에 대한 잠정적인 답'], ['멸균', '끓여서 미생물을 모두 없애는 것']],
      video: [
        { say: '옛날 사람들은 썩은 고기에서 구더기가, 고기즙에서 미생물이 **저절로** 생긴다고 믿었어요. 이것을 **자연 발생설**이라고 해요.',
          run: S => { S.clear(); S.title('t', '자연 발생설'); S.txt('a', '🥩', 300, 270, { size: 90 }); S.line('ar', 380, 250, 560, 250, { color: 'w', w: 3, arrow: 1 }); S.txt('b', '🦠?', 650, 270, { size: 80 }); S.txt('c', '저절로 생긴다?', 480, 400, { size: 30, color: 'y' }); } },
        { say: '파스퇴르는 목을 백조 목처럼 S자로 구부린 **백조목 플라스크**를 만들었어요. 공기는 통하지만, 먼지와 미생물은 구부러진 곳에 걸려 들어가지 못해요.',
          run: S => { S.clear(); S.title('t', '백조목 플라스크'); S.circ('f', 400, 340, 90, { color: 'b', fill: 'b', fo: .15 }); S.path('n', 'M430 260 C440 160 560 140 560 230 C560 290 640 290 660 200', { color: 'b', w: 14 }); S.txt('d', '먼지·미생물이 여기 걸려요', 650, 330, { size: 20, color: 'r' }); S.circ('dot', 560, 250, 8, { fill: 'r', color: 'r' }); } },
        { say: '고기즙을 끓여 멸균한 뒤 두었더니 백조목 플라스크는 오랫동안 맑았어요. 그런데 **목을 꺾자** 곧 미생물이 생겼어요. 미생물은 공기 속 미생물에서 온다는 **생물 속생설**이 증명됐어요.',
          run: S => { S.clear(); S.title('t', '결론'); S.circ('f1', 300, 300, 80, { color: 'b', fill: 'b', fo: .15 }); S.txt('a', '맑음 ✓', 300, 430, { size: 24, color: 'g' }); S.circ('f2', 660, 300, 80, { color: 'r', fill: 'r', fo: .3 }); S.txt('b', '목 꺾음 → 미생물!', 660, 430, { size: 24, color: 'r' }); } },
        { say: '이처럼 과학자는 **문제 인식 → 가설 설정 → 탐구 설계와 수행 → 자료 해석 → 결론 도출**의 과정을 거쳐요. 이것을 **연역적 탐구**라고 해요.',
          run: S => { S.clear(); S.title('t', '탐구 과정'); ['문제 인식', '가설 설정', '탐구 설계·수행', '자료 해석', '결론 도출'].forEach((s, i) => { S.rect('r' + i, 60 + i * 175, 240, 160, 70, { color: 'y', rx: 12 }); S.txt('s' + i, s, 140 + i * 175, 283, { size: 19 }); }); } }
      ],
      lab: { intro: '플라스크 목을 고르고 **끓이기**를 누른 뒤 날짜를 넘겨 보세요. 백조목은 **목 꺾기**도 할 수 있어요. 아래에서 탐구 과정 순서도 맞춰 보세요.',
        mount(A) {
          let neck = 'swan', boiled = false, broken = false, brokeDay = 0, day = 0, seen = {}, daySl;
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 300', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const dots = Array.from({ length: 90 }, () => [rnd(-1, 1), rnd(-1, 1)]).filter(([x, y]) => x * x + y * y < 0.8);
          let ord = null;
          A.choice('플라스크 목', [['straight', '곧은 목'], ['swan', '백조목']], neck, v => { neck = v; reset(); });
          daySl = A.slider('지난 날짜', 0, 30, 1, 0, v => { day = v; draw(); }, v => v + '일');
          A.button('끓이기 (멸균)', () => { boiled = true; day = 0; daySl.set(0); broken = false; draw(); }, true);
          A.button('목 꺾기', () => { if (neck === 'swan' && boiled) { broken = true; brokeDay = 0; day = 0; daySl.set(0); A.sfx('bad'); draw(); } });
          function microbes() {
            if (!boiled) return 70;
            const start = neck === 'straight' ? 1 : broken ? brokeDay + 1 : Infinity;
            return day <= start ? 0 : Math.min(90, Math.round(6 * Math.pow(day - start, 1.6)));
          }
          function reset() { boiled = false; broken = false; day = 0; daySl.set(0); draw(); }
          function draw() {
            g.innerHTML = '';
            const cx = 200, cy = 200, n = microbes();
            const cloud = Math.min(1, n / 60);
            const d = neck === 'straight' ? 'M200 150 V30' : broken ? 'M200 150 C198 70 250 50 290 70' : 'M200 150 C198 50 300 30 300 100 C300 150 390 150 410 60';
            A.svgEl('path', { d, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 24, 'stroke-linecap': 'butt' }, g);
            A.svgEl('path', { d, fill: 'none', stroke: 'var(--surface)', 'stroke-width': 17, 'stroke-linecap': 'square' }, g);
            A.svgEl('circle', { cx, cy, r: 80, fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 3 }, g);
            A.svgEl('circle', { cx, cy, r: 78, fill: `rgb(${230 - 40 * cloud},${200 - 30 * cloud},${120 - 40 * cloud})`, 'fill-opacity': .35 + .4 * cloud }, g);
            if (neck === 'swan' && !broken && boiled) { A.svgEl('circle', { cx: 330, cy: 134, r: 6, fill: 'var(--t3)' }, g); text(A, g, 350, 176, '먼지가 고였어요', { size: 12, fill: 'var(--t3)' }); }
            if (broken) text(A, g, 330, 66, '✂ 꺾음', { size: 14, bold: true, fill: 'var(--t3)' });
            dots.slice(0, n).forEach(([x, y]) => A.svgEl('circle', { cx: cx + x * 70, cy: cy + 10 + y * 60, r: 3.2, fill: '#3E8E41' }, g));
            text(A, g, cx, 296, !boiled ? '아직 끓이지 않음 (미생물이 이미 있어요)' : n ? `🦠 미생물 ${n}마리 이상 · 탁해짐` : '맑음', { size: 15, bold: true, fill: n ? 'var(--t3)' : 'var(--ok)' });
            text(A, g, 450, 270, (broken ? '꺾은 뒤 ' : '') + day + '일째', { size: 20, bold: true, anchor: 'middle' });
            if (boiled && day >= 5) {
              if (neck === 'straight' && n) seen.straight = true;
              if (neck === 'swan' && !broken && day >= 30 && !n) seen.swan = true;
              if (broken && n) seen.broken = true;
            }
            A.read(A.M(neck === 'straight' ? '곧은 목: 공기와 함께 **먼지·미생물이 바로** 들어가요.' : broken ? '목을 꺾으니 미생물이 들어가는 길이 열렸어요.' : '백조목: 공기는 통하지만 **미생물은 굽은 목에 걸려요**.'));
            A.setBar(A.M('공기만으로는 미생물이 생기지 않는다 → **생물 속생설**'));
            A.check(Object.assign({ ord: ord ? ord.get().ok : false }, seen));
          }
          div(B, 'gk-cap', '탐구 과정을 순서대로 놓아 보세요 (칩 두 개를 눌러 자리 바꾸기)');
          const steps = ['문제 인식: 미생물은 어디서 생길까?', '가설: 미생물은 공기 속 미생물에서 온다', '설계·수행: 곧은 목과 백조목 플라스크 비교', '자료 해석: 백조목만 맑게 유지됨', '결론: 생물은 생물에서 생긴다'];
          ord = order(A, B, { items: steps, col: true, num: true, onChange: () => draw() });
          A.missions([
            { t: '곧은 목 플라스크를 끓이고 며칠 지나 미생물이 생기는 것을 보세요.', ok: s => s.straight },
            { t: '백조목 플라스크를 끓이고 30일이 지나도 맑은 것을 확인하세요.', ok: s => s.swan },
            { t: '백조목의 목을 꺾고 며칠 지나 미생물이 생기는 것을 보세요.', ok: s => s.broken },
            { t: '탐구 과정 다섯 단계를 순서대로 맞추세요.', ok: s => s.ord }
          ]);
          draw();
        } },
      gen: qs([
        ['파스퇴르의 실험으로 부정된 주장은?', '자연 발생설', ['생물 속생설', '세포설', '진화론'], '미생물은 저절로 생기지 않았어요.'],
        ['백조목 플라스크의 고기즙이 오래 맑았던 까닭은?', '미생물이 굽은 목에 걸려 들어가지 못해서', ['공기가 통하지 않아서', '고기즙에 소금을 넣어서', '빛이 들어가지 않아서'], '공기는 통했어요.'],
        ['고기즙을 끓인 까닭은?', '이미 있던 미생물을 없애려고', ['맛을 내려고', '공기를 빼려고', '목을 구부리려고'], '멸균이에요.'],
        ['백조목의 목을 꺾자 일어난 일은?', '미생물이 들어와 번식했다', ['계속 맑았다', '고기즙이 증발했다', '플라스크가 깨졌다'], '미생물이 들어가는 길이 열렸어요.'],
        ['가설을 세운 뒤 실험으로 확인하는 탐구 방법은?', '연역적 탐구', ['귀납적 탐구', '관찰만 하는 탐구', '추측'], '가설 → 검증이에요.'],
        ['탐구 과정의 순서로 옳은 것은?', '문제 인식 → 가설 설정 → 탐구 수행 → 결론 도출', ['가설 설정 → 문제 인식 → 결론 도출 → 탐구 수행', '결론 도출 → 가설 설정 → 문제 인식 → 탐구 수행', '탐구 수행 → 결론 도출 → 문제 인식 → 가설 설정'], '문제에서 출발해요.']
      ]),
      summary: ['자연 발생설: 생물이 저절로 생김 ↔ 생물 속생설: 생물은 생물에서', '백조목 플라스크: 공기는 통하고 미생물은 걸림 → 맑음, 목을 꺾으면 미생물 번식', '연역적 탐구: 문제 인식 → 가설 → 설계·수행 → 해석 → 결론'] }
  ];

  window.EXP2 = [
    /* ───────── 4. 종이 헬리콥터 ───────── */
    { id: 'ex-4', part: P2, t: '종이 헬리콥터 낙하 실험', lead: '날개를 길게 하면 더 오래 날까요? 그래프로 규칙을 찾아요.',
      tool: { t: '종이 헬리콥터', d: '날개 길이와 클립 수를 바꿔 2 m 높이에서 떨어뜨리고 낙하 시간 그래프 그리기', icon: 'heli', field: '생활 속 탐구' },
      words: [['공기 저항', '물체가 공기 속을 움직일 때 받는 방해하는 힘'], ['종단 속도', '공기 저항과 중력이 같아져 일정해진 낙하 속도'], ['산점도', '두 변인의 값을 점으로 찍은 그래프'], ['경향', '자료에서 나타나는 전체적인 변화 방향'], ['반복 실험', '같은 조건에서 여러 번 하는 실험']],
      video: [
        { say: '종이 헬리콥터는 떨어지면서 날개가 돌아요. 날개가 공기를 밀면서 **공기 저항**을 받아 천천히 떨어져요.',
          run: S => { S.clear(); S.title('t', '종이 헬리콥터'); S.path('h', 'M480 300 L480 420 M470 300 L380 240 M490 300 L580 240', { color: 'y', w: 6 }); S.line('ar', 680, 200, 680, 420, { color: 'w', w: 3, arrow: 1 }); S.txt('g', '중력', 720, 320, { size: 22 }); S.line('ar2', 260, 420, 260, 220, { color: 'b', w: 3, arrow: 1 }); S.txt('r', '공기 저항', 260, 200, { size: 22, color: 'b' }); } },
        { say: '날개 길이를 **독립 변인**, 낙하 시간을 **종속 변인**으로 정해요. 높이, 종이 종류, 클립 수는 **통제 변인**이에요. 같은 조건으로 세 번씩 떨어뜨려 평균을 내요.',
          run: S => { S.clear(); S.title('t', '실험 설계'); S.txt('a', '독립: 날개 길이', 480, 200, { size: 28, color: 'y' }); S.txt('b', '종속: 낙하 시간', 480, 260, { size: 28, color: 'g' }); S.txt('c', '통제: 높이 2 m · 클립 수 · 종이', 480, 320, { size: 26, color: 'r' }); } },
        { say: '결과를 **산점도**로 그리면 날개가 길수록 낙하 시간이 길어지는 **경향**이 보여요. 클립을 더하면 무거워져서 더 빨리 떨어져요.',
          run: S => { S.clear(); S.title('t', '결과 그래프'); S.axes('ax', { x: 480, y: 290, w: 460, h: 280, xr: [0, 10], yr: [0, 3] }); [[3, 0.9], [4, 1.1], [5, 1.3], [6, 1.45], [7, 1.6], [8, 1.75], [9, 1.85]].forEach(([x, y], i) => S.dot('d' + i, 'ax', x, y, { color: 'y' })); S.txt('l', '날개 길이 →', 700, 460, { size: 20 }); } }
      ],
      lab: { intro: '날개 길이와 클립 수를 정하고 **떨어뜨리기**를 눌러요. 결과가 그래프에 점으로 찍혀요. 클립 수를 **똑같이** 두고 날개만 바꿔야 비교가 공정해요.',
        mount(A) {
          let w = 6, c = 1, raf = 0, drop = null, concl = '';
          const pts = [];
          A.slider('날개 길이 (cm)', 3, 10, 1, w, v => { w = v; draw(); });
          A.slider('클립 수', 0, 3, 1, c, v => { c = v; draw(); });
          A.button('떨어뜨리기', () => { if (drop) return; const t = ftime(w, c); drop = { t, start: performance.now(), w, c }; }, true);
          A.button('그래프 지우기', () => { pts.length = 0; draw(); });
          A.choice('결론: 날개가 길수록 낙하 시간은?', [['long', '길어진다'], ['short', '짧아진다'], ['same', '그대로']], '', v => { concl = v; upd(); });
          function ftime(w, c) { const m = 0.3 + 0.12 * w + 0.9 * c, ar = w * 5, v = 5.3 * Math.sqrt(m / ar); return 2 / v + rnd(-0.04, 0.04); }
          const s = svg(A, 520, 400), g = A.svgEl('g', {}, s);
          function heli(x, y, spin) {
            const k = Math.cos(spin);
            A.svgEl('rect', { x: x - 6, y, width: 12, height: 40, fill: 'var(--t1)' }, g);
            A.svgEl('path', { d: `M${x} ${y} L${x - w * 5 * k} ${y - 14} L${x - w * 5 * k} ${y - 4} Z M${x} ${y} L${x + w * 5 * k} ${y - 14} L${x + w * 5 * k} ${y - 4} Z`, fill: 'var(--t2)', stroke: 'var(--t2)', 'stroke-width': 3 }, g);
            for (let i = 0; i < c; i++) A.svgEl('rect', { x: x - 5, y: y + 30 + i * 4, width: 10, height: 4, fill: 'var(--muted)' }, g);
          }
          function frame(now) {
            g.innerHTML = '';
            A.svgEl('line', { x1: 20, y1: 370, x2: 200, y2: 370, stroke: 'var(--ink)', 'stroke-width': 3 }, g);
            text(A, g, 110, 392, '바닥 (2 m 아래)', { size: 12, fill: 'var(--muted)' });
            let y = 40, el = 0;
            if (drop) { el = (now - drop.start) / 1000; y = 40 + 290 * Math.min(1, el / drop.t); if (el >= drop.t) { pts.push({ w: drop.w, c: drop.c, t: drop.t }); A.sfx('ok'); drop = null; upd(); } }
            heli(110, y, el * 14);
            text(A, g, 110, 24, drop ? `${el.toFixed(2)} s` : '준비', { size: 16, bold: true });
            const X = v => 250 + (v - 2) * 30, Y = t => 360 - t * 120;
            A.svgEl('path', { d: `M250 50V360H500`, fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            for (let v = 3; v <= 10; v++) text(A, g, X(v), 378, String(v), { size: 11 });
            for (let t = 0.5; t <= 2.5; t += 0.5) { text(A, g, 238, Y(t) + 4, t.toFixed(1), { size: 11, anchor: 'end' }); A.svgEl('line', { x1: 250, y1: Y(t), x2: 500, y2: Y(t), stroke: 'var(--line)' }, g); }
            text(A, g, 375, 396, '날개 길이 (cm)', { size: 12 });
            text(A, g, 262, 44, '낙하 시간 (s)', { size: 12, anchor: 'start' });
            const col = ['var(--t2)', 'var(--t1)', 'var(--t3)', 'var(--t4)'];
            pts.forEach(p => A.svgEl('circle', { cx: X(p.w), cy: Y(p.t), r: 6, fill: col[p.c], 'fill-opacity': p.c === c ? 1 : .3 }, g));
            [0, 1, 2, 3].forEach(i => { A.svgEl('circle', { cx: 300 + i * 52, cy: 20, r: 5, fill: col[i] }, g); text(A, g, 324 + i * 52, 24, `클립${i}`, { size: 10 }); });
            raf = requestAnimationFrame(frame);
          }
          function fair() { const same = pts.filter(p => p.c === c); return new Set(same.map(p => p.w)).size >= 3; }
          function draw() { upd(); }
          function upd() {
            const last = pts[pts.length - 1];
            A.read(last ? A.M(`마지막: 날개 ${last.w} cm · 클립 ${last.c}개 → **${last.t.toFixed(2)} s**`) : A.M('떨어뜨리기를 눌러 보세요.'));
            A.setBar(A.M('날개가 길면 공기 저항 ↑ → 천천히 · 클립이 많으면 무거워서 빨리'));
            A.check({ fair: fair(), slow: pts.some(p => p.t >= 2), concl, n: pts.length });
          }
          A.missions([
            { t: '클립 수를 같게 두고 날개 길이 세 가지로 떨어뜨려 보세요.', ok: s => s.fair },
            { t: '낙하 시간이 2.0 s 이상인 헬리콥터를 만드세요.', ok: s => s.slow },
            { t: '그래프를 보고 결론을 골라 보세요.', ok: s => s.n >= 3 && s.concl === 'long' }
          ]);
          upd(); raf = requestAnimationFrame(frame);
          return { destroy() { cancelAnimationFrame(raf); } };
        } },
      gen: qs([
        ['종이 헬리콥터 실험에서 날개 길이에 따른 낙하 시간을 알아볼 때 종속 변인은?', '낙하 시간', ['날개 길이', '클립 수', '떨어뜨리는 높이'], '측정하는 값이에요.'],
        ['날개가 길어질수록 낙하 시간이 길어지는 까닭은?', '공기 저항이 커지기 때문', ['중력이 작아지기 때문', '질량이 0이 되기 때문', '높이가 높아지기 때문'], '넓은 날개가 공기를 더 많이 밀어요.'],
        ['클립을 더 끼우면 낙하 시간은?', '짧아진다', ['길어진다', '변하지 않는다', '0이 된다'], '무거워져 빨리 떨어져요.'],
        ['두 변인의 관계를 점으로 나타낸 그래프는?', '산점도', ['원그래프', '띠그래프', '그림그래프'], '각 측정이 점 하나예요.'],
        ['같은 조건에서 여러 번 실험하는 까닭은?', '결과의 신뢰도를 높이려고', ['변인을 늘리려고', '가설을 바꾸려고', '시간을 줄이려고'], '평균을 내면 오차가 줄어요.'],
        ['이 실험에서 통제 변인이 아닌 것은?', '날개 길이', ['떨어뜨리는 높이', '종이의 종류', '클립 수'], '날개 길이는 독립 변인이에요.']
      ]),
      summary: ['독립: 날개 길이 · 종속: 낙하 시간 · 통제: 높이·종이·클립 수', '날개가 길수록 공기 저항 ↑ → 낙하 시간 ↑', '여러 번 반복해 평균, 산점도로 경향 찾기'] },

    /* ───────── 5. 양배추 지시약 ───────── */
    { id: 'ex-5', part: P2, t: '자주색 양배추 지시약', lead: '부엌 재료로 산성과 염기성을 알아내요. 색이 무지개처럼 바뀌어요!',
      tool: { t: '양배추 지시약 실험실', d: '생활 속 용액에 양배추 지시약을 떨어뜨려 색을 보고, 산·염기로 나누고 중화시키기', icon: 'tube', field: '생활 속 탐구' },
      words: [['지시약', '용액의 산성·염기성에 따라 색이 변하는 물질'], ['안토사이아닌', '자주색 양배추에 들어 있는 색소, 지시약 역할'], ['pH', '산성·염기성의 정도 (7 중성, 작을수록 산성, 클수록 염기성)'], ['산성', 'pH 7보다 작음 · 신맛 · 양배추 지시약 붉은색'], ['염기성', 'pH 7보다 큼 · 미끈거림 · 양배추 지시약 초록~노란색'], ['중화 반응', '산과 염기가 만나 성질이 약해지는 반응']],
      video: [
        { say: '자주색 양배추를 잘게 썰어 뜨거운 물에 우려내면 보라색 물이 나와요. 이 안의 **안토사이아닌** 색소가 **지시약** 역할을 해요.',
          run: S => { S.clear(); S.title('t', '양배추 지시약 만들기'); S.txt('a', '🥬', 260, 280, { size: 90 }); S.line('ar', 340, 260, 560, 260, { color: 'w', w: 3, arrow: 1 }); S.rect('b', 600, 180, 140, 180, { color: 'p', fill: 'p', fo: .6, rx: 16 }); S.txt('c', '뜨거운 물에 우리기', 450, 400, { size: 24, color: 'y' }); } },
        { say: '산성 용액에서는 **붉은색**, 중성에서는 **보라색**, 염기성에서는 **푸른색 → 초록색 → 노란색**으로 변해요.',
          run: S => { S.clear(); S.title('t', 'pH에 따른 색'); ['#d1203a', '#e0508a', '#9a4ab0', '#6a4fb0', '#3f6fd0', '#2fa860', '#d9c530'].forEach((c, i) => { S.rect('r' + i, 110 + i * 110, 220, 90, 140, { color: c, fill: c, fo: .9, rx: 10 }); S.txt('p' + i, ['1', '3', '5', '7', '9', '11', '13'][i], 155 + i * 110, 390, { size: 22 }); }); S.txt('a', '← 산성', 220, 450, { size: 24, color: 'r' }); S.txt('b', '염기성 →', 760, 450, { size: 24, color: 'g' }); } },
        { say: '식초 같은 산성 용액에 베이킹소다 같은 염기성 용액을 조금씩 넣으면 색이 붉은색에서 보라색으로 돌아와요. 이것이 **중화 반응**이에요.',
          run: S => { S.clear(); S.title('t', '중화 반응'); S.rect('a', 200, 220, 140, 160, { color: '#d1203a', fill: '#d1203a', fo: .8, rx: 14 }); S.txt('pa', '+', 410, 310, { size: 50 }); S.rect('b', 470, 220, 140, 160, { color: '#2fa860', fill: '#2fa860', fo: .8, rx: 14 }); S.txt('e', '→', 670, 310, { size: 50 }); S.rect('c', 720, 220, 120, 160, { color: '#6a4fb0', fill: '#6a4fb0', fo: .8, rx: 14 }); } }
      ],
      lab: { intro: '시험관을 눌러 **지시약**을 떨어뜨리세요. 색을 보고 아래 상자에 **산성 / 중성 / 염기성**으로 나누세요. 마지막으로 중화 비커에서 보라색을 만들어 보세요.',
        mount(A) {
          const SOL = [['식초', 3, '산'], ['레몬즙', 2, '산'], ['탄산음료', 4, '산'], ['증류수', 7, '중'], ['설탕물', 7, '중'], ['비눗물', 10, '염'], ['베이킹소다 물', 9, '염'], ['하수구 세정제', 13, '염']];
          const col = p => p <= 2 ? '#d1203a' : p <= 4 ? '#e0508a' : p <= 6 ? '#9a4ab0' : p < 7.6 ? '#6a4fb0' : p <= 9.5 ? '#3f6fd0' : p <= 11.5 ? '#2fa860' : '#d9c530';
          const dropped = new Set();
          let acid = 6, base = 0, binSt = { ok: false }, neu = null;
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 220', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          function draw() {
            g.innerHTML = '';
            SOL.forEach(([n, p], i) => {
              const x = 34 + i * 64, d = dropped.has(i);
              const grp = A.svgEl('g', { style: 'cursor:pointer' }, g);
              A.svgEl('path', { d: `M${x - 18} 30 V140 a18 18 0 0 0 36 0 V30`, fill: d ? col(p) : 'rgba(200,220,240,.35)', 'fill-opacity': d ? .85 : 1, stroke: 'var(--ink)', 'stroke-width': 2 }, grp);
              A.svgEl('rect', { x: x - 18, y: 30, width: 36, height: 34, fill: 'var(--surface)' }, grp);
              n.split(' ').forEach((w, j) => text(A, grp, x, 186 + j * 14, w, { size: 12, bold: true }));
              if (d) text(A, grp, x, 22, 'pH ' + p, { size: 11, fill: 'var(--muted)' });
              grp.addEventListener('click', () => { if (!dropped.has(i)) { dropped.add(i); A.sfx('ok'); draw(); } });
            });
            upd();
          }
          div(B, 'gk-cap', '색을 보고 분류하기');
          bins(A, B, { bins: [['산', '🍋 산성'], ['중', '💧 중성'], ['염', '🧼 염기성']], items: SOL.map(([n, p, k]) => [n, k, `pH ${p} → ${k === '산' ? '붉은 계열' : k === '중' ? '보라색' : '푸른·초록·노란 계열'}`]), onChange: st => { binSt = st; upd(); } });
          neu = div(B, 'gk-card');
          A.slider('중화 비커: 식초 (방울)', 0, 10, 1, acid, v => { acid = v; upd(); });
          A.slider('중화 비커: 베이킹소다 물 (방울)', 0, 10, 1, base, v => { base = v; upd(); });
          function upd() {
            if (!neu) return;
            const ph = 7 + 5 * Math.tanh((base - acid) / 2.5);
            const c = col(ph);
            neu.innerHTML = `<div style="display:flex;align-items:center;gap:14px"><svg width="70" height="80" viewBox="0 0 70 80"><path d="M10 10 V64 a8 8 0 0 0 8 8 H52 a8 8 0 0 0 8-8 V10" fill="${c}" fill-opacity=".85" stroke="currentColor" stroke-width="3"/></svg><div><b>중화 비커</b> — 식초 ${acid}방울 + 베이킹소다 물 ${base}방울<br>pH 약 <b>${ph.toFixed(1)}</b> · ${ph < 6.4 ? '산성' : ph > 7.6 ? '염기성' : '중성에 가까움 (보라색)'}</div></div>`;
            A.read(A.M(`지시약 넣은 시험관 **${dropped.size}/8** · 분류 **${binSt.placed || 0}/8**`));
            A.setBar(A.M('붉은색 = 산성 · 보라색 = 중성 · 푸른·초록·노란색 = 염기성'));
            A.check({ all: dropped.size === 8, bins: binSt.ok, neu: acid >= 3 && base >= 1 && ph >= 6.4 && ph <= 7.6 });
          }
          A.missions([
            { t: '여덟 개 시험관 모두에 지시약을 떨어뜨리세요.', ok: s => s.all },
            { t: '여덟 용액을 산성·중성·염기성으로 모두 바르게 나누세요.', ok: s => s.bins },
            { t: '식초 3방울 이상이 든 비커에 베이킹소다 물을 넣어 보라색(중성)으로 만드세요.', ok: s => s.neu }
          ]);
          draw();
        } },
      gen: qs([
        ['자주색 양배추 지시약의 색을 내는 색소는?', '안토사이아닌', ['엽록소', '카로틴', '헤모글로빈'], '꽃과 과일의 붉은·보라색 색소예요.'],
        ['양배추 지시약이 붉은색이 되는 용액은?', '식초', ['비눗물', '하수구 세정제', '증류수'], '산성에서 붉은색이에요.'],
        ['양배추 지시약이 노란색이 되는 용액의 성질은?', '강한 염기성', ['강한 산성', '중성', '약한 산성'], 'pH가 매우 높아요.'],
        ['pH 7인 용액의 성질은?', '중성', ['산성', '염기성', '알 수 없음'], '7이 기준이에요.'],
        ['산성 용액에 염기성 용액을 넣으면 일어나는 반응은?', '중화 반응', ['연소 반응', '광합성', '증발'], '서로 성질이 약해져요.'],
        ['염기성 용액의 특징으로 알맞은 것은?', '단백질을 녹여 미끈거린다', ['신맛이 난다', '금속과 반응해 수소가 생긴다', '푸른 리트머스를 붉게 한다'], '비눗물이 미끈거리죠.']
      ]),
      summary: ['자주색 양배추의 안토사이아닌 = 천연 지시약', '산성 붉은색 → 중성 보라색 → 염기성 푸른·초록·노란색', '산 + 염기 → 중화 반응, 색이 보라색 쪽으로 돌아옴'] }
  ];
})();
