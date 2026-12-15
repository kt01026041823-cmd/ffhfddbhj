/* 통합과학1 (2) — Ⅲ 시스템과 상호작용 (역학 시스템 · 생명 시스템) */
(function () {
  const P3 = 'Ⅲ. 시스템과 상호작용';
  const { qs, svg, text, clamp } = window.SK;

  /* 유전 암호 (mRNA 코돈 → 아미노산), 순서 UCAG */
  const B4 = 'UCAG', AA = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
  const AAN = { F: '페닐알라닌', L: '류신', S: '세린', Y: '타이로신', '*': '종결', C: '시스테인', W: '트립토판', P: '프롤린', H: '히스티딘', Q: '글루타민', R: '아르지닌', I: '아이소류신', M: '메싸이오닌(시작)', T: '트레오닌', N: '아스파라진', K: '라이신', V: '발린', A: '알라닌', D: '아스파트산', E: '글루탐산', G: '글리신' };
  const codon = c => AA[B4.indexOf(c[0]) * 16 + B4.indexOf(c[1]) * 4 + B4.indexOf(c[2])];
  const COMP = { A: 'T', T: 'A', G: 'C', C: 'G' }, TOR = { A: 'U', T: 'A', G: 'C', C: 'G' };

  window.SCI1B = [
    /* ───────── 6. 중력과 자유 낙하 ───────── */
    { id: 's1-6', part: P3, t: '중력과 물체의 운동', lead: '떨어지는 물체는 1초마다 9.8 m/s씩 빨라져요.',
      tool: { t: '자유 낙하 다중 섬광 사진', d: '시간과 중력 가속도를 바꾸며 떨어지는 공의 위치와 속력 보기', icon: 'fall', field: '힘과 운동' },
      words: [['중력', '질량을 가진 물체 사이에 서로 끌어당기는 힘'], ['무게', '지구가 물체를 당기는 중력의 크기, $W=mg$'], ['자유 낙하 운동', '공기 저항 없이 중력만 받아 떨어지는 운동'], ['중력 가속도', '지구 표면에서 약 $9.8\\ \\mathrm{m/s^2}$'], ['수평으로 던진 물체', '수평 방향은 등속, 연직 방향은 자유 낙하']],
      video: [
        { say: '질량을 가진 물체는 서로 끌어당겨요. 이 힘이 **중력**이에요. 지구가 물체를 당기는 중력의 크기를 **무게**라고 하고, 무게는 질량에 중력 가속도를 곱한 $W=mg$예요.',
          run: S => { S.clear(); S.title('t', '중력과 무게'); S.circ('e', 300, 330, 120, { fill: 'b', fo: .3, color: 'b' }); S.txt('el', '지구', 300, 330, { color: 'b' }); S.circ('a', 640, 180, 30, { fill: 'y' }); S.line('f', 630, 215, 420, 290, { color: 'r', arrow: true }); S.tex('w', 'W = mg', 720, 350, { size: 44, color: 'y' }); S.tex('g', 'g \\approx 9.8\\ \\mathrm{m/s^2}', 720, 420, { size: 30 }); } },
        { say: '공기 저항이 없으면 물체는 중력만 받아 떨어지는데, 이를 **자유 낙하**라고 해요. 자유 낙하하는 물체는 1초마다 속력이 $9.8\\ \\mathrm{m/s}$씩 빨라져요. 질량과 상관없이 똑같이 떨어져요.',
          run: S => { S.clear(); S.title('t', '자유 낙하 — 1초마다 9.8 m/s씩'); [0, 1, 2, 3].forEach(t => { const y = 130 + 4.9 * t * t * 9; S.circ('b' + t, 360, y, 14, { fill: 'y' }); S.label('l' + t, t + '초', 300, y + 5, {}); S.txt('v' + t, `${(9.8 * t).toFixed(1)} m/s`, 560, y, { color: 'b', size: 22 }); }); S.txt('n', '깃털과 쇠공도 진공에서는 함께 떨어져요', 480, 500, { cls: 'small' }); } },
        { say: '속력은 $v = gt$로 시간에 비례하고, 떨어진 거리는 $s = \\frac{1}{2}gt^2$로 시간의 제곱에 비례해요. 그래서 같은 시간 간격의 사진에서 공 사이 간격이 점점 넓어져요.',
          run: S => { S.clear(); S.title('t', '자유 낙하의 식'); S.tex('a', 'v = gt', 300, 220, { size: 48, color: 'y' }); S.tex('b', 's = \\tfrac{1}{2}gt^2', 300, 340, { size: 48, color: 'b' }); const g = S.axes('ax', { x: 700, y: 300, w: 300, h: 260, xr: [0, 4], yr: [0, 40], ticks: false }); S.plot('p', 'ax', x => 9.8 * x, { color: 'y' }); S.label('vl', 'v-t 그래프: 기울기 = g', 700, 460, {}); } },
        { say: '물체를 수평으로 던지면 수평 방향으로는 처음 속력 그대로 **등속** 운동을 하고, 연직 방향으로는 **자유 낙하**를 해요. 그래서 그냥 떨어뜨린 공과 바닥에 닿는 시간이 같아요.',
          run: S => { S.clear(); S.title('t', '수평으로 던진 물체'); for (let t = 0; t <= 4; t++) { const y = 120 + 4.9 * t * t * 4.5, x = 160 + t * 120; S.circ('a' + t, 160, y, 11, { fill: 'b' }); S.circ('b' + t, x, y, 11, { fill: 'y' }); S.line('h' + t, 160, y, x, y, { color: 'm', w: 1.5, dash: '4 6' }); } S.txt('a', '같은 높이 = 같은 시간', 720, 200, { color: 'y' }); S.txt('b', '수평: 등속, 연직: 자유 낙하', 720, 260, { cls: 'small' }); } },
        { say: '중력은 지구시스템에서도 중요한 역할을 해요. 달이 지구 주위를 도는 것, 비가 내리고 강물이 흐르는 것, 대기가 지구를 떠나지 않는 것도 모두 중력 때문이에요.',
          run: S => { S.clear(); S.title('t', '중력이 하는 일'); S.circ('e', 300, 300, 80, { fill: 'b', fo: .4 }); S.circ('o', 300, 300, 190, { color: 'm', w: 1.5, dash: '6 8' }); S.circ('m', 490, 300, 22, { fill: 'w' }); S.txt('a', '달의 공전', 300, 470, { cls: 'small' }); S.txt('b', '🌧️ 비 · 강물의 흐름', 720, 220, {}); S.txt('c', '🌬️ 대기 붙잡기', 720, 300, {}); S.txt('d', '🌊 밀물과 썰물', 720, 380, {}); } }
      ],
      lab: { intro: '시간을 늘리며 공이 떨어지는 모습을 0.5초 간격 사진처럼 보세요. 행성을 바꾸거나 **수평으로 던지는 속력**을 주면 운동이 어떻게 달라질까요?',
        mount(A) {
          const s = svg(A, 640, 460), g = A.svgEl('g', {}, s);
          const H = 45, top = 30, scale = 380 / H;
          let t = 1, gv = 9.8, v0 = 0;
          A.slider('시간 $t$ (초)', 0, 4, 0.1, t, v => { t = v; draw(); }, v => (+v).toFixed(1));
          A.choice('장소', [['9.8', '지구 $9.8$'], ['1.6', '달 $1.6$'], ['3.7', '화성 $3.7$']], '9.8', v => { gv = +v; draw(); });
          A.slider('수평으로 던진 속력 $v_0$ (m/s)', 0, 10, 1, v0, v => { v0 = v; draw(); });
          function draw() {
            g.innerHTML = '';
            A.svgEl('rect', { x: 20, y: top, width: 50, height: 380, fill: 'var(--sunk)', stroke: 'var(--line)' }, g);
            A.svgEl('line', { x1: 0, y1: top + 380, x2: 640, y2: top + 380, class: 'lab-axis' }, g);
            for (let m = 0; m <= H; m += 5) { A.svgEl('line', { x1: 70, y1: top + m * scale, x2: 78, y2: top + m * scale, class: 'lab-axis' }, g); text(A, g, 92, top + m * scale + 4, m + 'm', { size: 10, fill: 'var(--muted)' }); }
            const tl = Math.sqrt(2 * H / gv), te = Math.min(t, tl);
            for (let k = 0; k <= te + 1e-9; k += 0.5) { const y = 0.5 * gv * k * k, x = v0 * k; A.svgEl('circle', { cx: 120 + x * 12, cy: top + y * scale, r: 9, fill: 'var(--t2)', 'fill-opacity': .35 }, g); }
            const y = 0.5 * gv * te * te, x = v0 * te, v = gv * te;
            A.svgEl('circle', { cx: 120 + x * 12, cy: top + y * scale, r: 12, fill: 'var(--t3)' }, g);
            A.svgEl('line', { x1: 120 + x * 12, y1: top + y * scale, x2: 120 + x * 12, y2: top + y * scale + Math.min(60, v * 2), stroke: 'var(--bad)', 'stroke-width': 3, 'marker-end': '' }, g);
            const landed = t >= tl;
            text(A, g, 470, 60, landed ? `바닥 도착! (${tl.toFixed(2)}초)` : `t = ${te.toFixed(1)} 초`, { size: 18, bold: true, fill: landed ? 'var(--ok)' : 'var(--ink)' });
            A.read(A.M(`속력 $v = gt = ${gv}\\times${te.toFixed(1)} \\approx ${v.toFixed(1)}$ m/s`) + '<br>' + A.M(`낙하 거리 $s = \\frac{1}{2}gt^2 \\approx ${y.toFixed(1)}$ m` + (v0 ? ` · 수평 거리 $${v0}\\times${te.toFixed(1)} = ${x.toFixed(1)}$ m` : '')));
            A.setBar(A.M(`높이 ${H} m에서 바닥까지 걸리는 시간 $\\sqrt{2h/g} \\approx ${tl.toFixed(2)}$ 초`));
            A.check({ t, gv, v0, y, landed, tl });
          }
          A.missions([
            { t: '지구에서 2초 동안 떨어진 거리를 확인해 보세요. (약 19.6 m)', ok: s => s.gv === 9.8 && Math.abs(s.t - 2) < 0.05 && !s.v0 },
            { t: '달에서는 4초가 지나도 바닥에 닿지 않는 것을 확인해 보세요.', ok: s => s.gv === 1.6 && s.t >= 4 },
            { t: '수평으로 던져도 바닥 도착 시간이 같은지 확인해 보세요. (지구, $v_0\\ge5$, 바닥 도착)', ok: s => s.gv === 9.8 && s.v0 >= 5 && s.landed }
          ]);
          draw();
        } },
      gen: [
        R => { const t = R.int(1, 5); return R.mc(`${10 * t} m/s`, [`${5 * t} m/s`, `${5 * t * t} m/s`, `${10 * t + 10} m/s`], `$v = gt = 10\\times${t}$`, `자유 낙하하는 물체의 $${t}$초 뒤 속력은? (중력 가속도 $10\\ \\mathrm{m/s^2}$)`); },
        R => { const t = R.int(1, 4); return R.mc(`${5 * t * t} m`, [`${10 * t} m`, `${10 * t * t} m`, `${5 * t} m`], `$s = \\frac{1}{2}gt^2 = 5\\times${t}^2$`, `자유 낙하하는 물체가 $${t}$초 동안 떨어진 거리는? (중력 가속도 $10\\ \\mathrm{m/s^2}$)`); },
        R => { const v = R.int(2, 8), t = R.int(1, 3); return R.mc(`${v * t} m`, [`${v * t * 2} m`, `${5 * t * t} m`, `${v + t} m`], '수평 방향은 등속 운동이라 거리 = 속력 × 시간이에요.', `수평으로 $${v}$ m/s로 던진 공이 $${t}$초 뒤 바닥에 닿았어요. 수평으로 이동한 거리는?`); },
        R => { const m = R.int(2, 9); return R.mc(`${m * 10} N`, [`${m} N`, `${m * 100} N`, `${m * 5} N`], '$W = mg$', `질량 $${m}$ kg인 물체의 무게는? (중력 가속도 $10\\ \\mathrm{m/s^2}$)`); },
        ...qs([['공기 저항이 없을 때 쇠공과 깃털을 같은 높이에서 떨어뜨리면?', '동시에 떨어진다', ['쇠공이 먼저 떨어진다', '깃털이 먼저 떨어진다', '깃털은 떨어지지 않는다'], '자유 낙하의 가속도는 질량과 관계없이 $g$예요.']])
      ],
      summary: ['중력: 질량을 가진 물체끼리 끌어당기는 힘, 무게 $W = mg$', '자유 낙하: 중력만 받아 떨어짐, 가속도 $g \\approx 9.8\\ \\mathrm{m/s^2}$ (질량 무관)', '$v = gt$ (시간에 비례), $s = \\frac{1}{2}gt^2$ (시간의 제곱에 비례)', '수평으로 던진 물체: 수평 등속 + 연직 자유 낙하 → 낙하 시간은 같음', '중력의 역할: 달의 공전, 대기 유지, 물의 순환, 밀물과 썰물'] },

    /* ───────── 7. 운동량과 충격량 ───────── */
    { id: 's1-7', part: P3, t: '운동량과 충격량', lead: '충돌 시간을 길게 하면 받는 힘이 줄어요.',
      tool: { t: '달걀 떨어뜨리기 충돌 실험', d: '바닥을 바꿔 충돌 시간과 힘의 관계, 힘–시간 그래프 넓이 보기', icon: 'impulse', field: '힘과 운동' },
      words: [['운동량', '질량 × 속도, $p = mv$ (단위 kg·m/s)'], ['충격량', '힘 × 힘이 작용한 시간, $I = F\\Delta t$ (단위 N·s)'], ['충격량과 운동량', '충격량 = 운동량의 변화량, $F\\Delta t = \\Delta p$'], ['충돌 시간', '같은 충격량이면 시간이 길수록 힘이 작아짐 (에어백)']],
      video: [
        { say: '운동하는 물체의 운동 상태를 나타내는 양이 **운동량**이에요. 운동량은 질량과 속도의 곱 $p = mv$예요. 무겁고 빠를수록 운동량이 커서 멈추기 어려워요.',
          run: S => { S.clear(); S.title('t', '운동량 p = mv'); S.rect('a', 140, 200, 120, 70, { fill: 'b', fo: .5 }); S.line('av', 270, 235, 380, 235, { color: 'y', arrow: true }); S.txt('al', '자전거', 200, 300, { cls: 'small' }); S.rect('b', 520, 180, 220, 110, { fill: 'r', fo: .5 }); S.line('bv', 750, 235, 860, 235, { color: 'y', arrow: true }); S.txt('bl', '트럭 (같은 속도)', 630, 320, { cls: 'small' }); S.tex('f', 'p = mv \\quad [\\mathrm{kg\\cdot m/s}]', 480, 420, { size: 40, color: 'y' }); } },
        { say: '물체에 힘이 작용하면 운동량이 변해요. 힘과 힘이 작용한 시간의 곱을 **충격량**이라고 하고, 충격량은 운동량의 변화량과 같아요. $F\\Delta t = \\Delta p$예요.',
          run: S => { S.clear(); S.title('t', '충격량 = 운동량의 변화량'); S.tex('a', 'I = F\\,\\Delta t', 480, 200, { size: 50, color: 'y' }); S.tex('b', 'F\\,\\Delta t = \\Delta p = mv_{\\text{나중}} - mv_{\\text{처음}}', 480, 320, { size: 38, color: 'b' }); S.txt('c', '단위: N·s = kg·m/s', 480, 420, { cls: 'small' }); } },
        { say: '힘–시간 그래프에서 그래프 아래 **넓이**가 충격량이에요. 같은 넓이라도 시간이 짧으면 뾰족하고 큰 힘, 시간이 길면 낮고 작은 힘이 돼요.',
          run: S => { S.clear(); S.title('t', '힘–시간 그래프의 넓이 = 충격량'); S.line('x', 100, 420, 860, 420, { color: 'w', arrow: true }); S.line('y', 100, 420, 100, 120, { color: 'w', arrow: true }); S.path('a', 'M120 420 L170 150 L220 420 Z', { color: 'r', fill: 'r', fo: .3, draw: false }); S.path('b', 'M300 420 L520 330 L740 420 Z', { color: 'b', fill: 'b', fo: .3, draw: false }); S.txt('al', '짧은 시간 → 큰 힘', 230, 120, { color: 'r', size: 22 }); S.txt('bl', '긴 시간 → 작은 힘', 560, 290, { color: 'b', size: 22 }); S.label('t1', '시간', 860, 450, {}); S.label('f1', '힘', 80, 120, {}); } },
        { say: '그래서 충돌할 때 받는 힘을 줄이려면 **충돌 시간을 길게** 해요. 자동차 에어백, 푹신한 운동화 바닥, 높은 곳에서 뛰어내릴 때 무릎을 굽히는 것, 낙법 모두 같은 원리예요.',
          run: S => { S.clear(); S.title('t', '충돌 시간을 길게 → 힘 감소'); S.txt('a', '🚗 에어백', 240, 200, { size: 30 }); S.txt('b', '👟 푹신한 운동화', 700, 200, { size: 30 }); S.txt('c', '🤸 낙법 · 무릎 굽히기', 240, 320, { size: 30 }); S.txt('d', '🪖 헬멧 안쪽 스펀지', 700, 320, { size: 30 }); S.tex('f', 'F = \\frac{\\Delta p}{\\Delta t}\\ \\downarrow', 480, 430, { size: 40, color: 'y' }); } },
        { say: '반대로 공을 멀리 보내려면 공에 힘을 주는 시간을 길게 해서 충격량을 크게 해요. 야구 방망이나 골프채를 끝까지 휘두르는 이유예요.',
          run: S => { S.clear(); S.title('t', '충격량을 크게 → 공이 빨라진다'); S.path('bat', 'M200 380 Q360 240 520 200', { color: 'y', w: 10 }); S.circ('ball', 560, 200, 18, { fill: 'w' }); S.line('v', 590, 190, 820, 130, { color: 'r', arrow: true }); S.txt('a', '끝까지 휘두르기 → 힘을 주는 시간 ↑ → 충격량 ↑', 480, 440, { cls: 'small' }); } }
      ],
      lab: { intro: '달걀을 같은 속력으로 여러 바닥에 떨어뜨려 보세요. 충격량은 같아도 **충돌 시간**에 따라 달걀이 받는 힘이 달라져요. 힘이 25 N을 넘으면 달걀이 깨져요.',
        mount(A) {
          const SURF = { con: ['콘크리트', 0.004], wood: ['나무 바닥', 0.012], mat: ['방석', 0.06], air: ['에어백', 0.15] };
          const s = svg(A, 620, 420), g = A.svgEl('g', {}, s);
          let m = 0.06, v = 5, surf = 'con'; const tried = {};
          A.choice('바닥', Object.keys(SURF).map(k => [k, SURF[k][0]]), surf, k => { surf = k; draw(); });
          A.slider('떨어질 때 속력 $v$ (m/s)', 1, 10, 1, v, x => { v = x; draw(); });
          A.slider('달걀 질량 (g)', 40, 80, 10, 60, x => { m = x / 1000; draw(); });
          function draw() {
            g.innerHTML = '';
            const dt = SURF[surf][1], p = m * v, F = p / dt, broke = F > 25;
            tried[surf] = { F, p: +p.toFixed(3), broke };
            text(A, g, 160, 50, broke ? '💥' : '🥚', { size: 70 });
            text(A, g, 160, 100, broke ? '깨졌어요!' : '무사해요', { size: 17, bold: true, fill: broke ? 'var(--bad)' : 'var(--ok)' });
            A.svgEl('rect', { x: 60, y: 120, width: 200, height: 24, rx: 6, fill: { con: '#9AA3B2', wood: '#C49A6C', mat: '#E9A1C0', air: '#F4F1E6' }[surf], stroke: 'var(--line)' }, g);
            const X0 = 330, Y0 = 380, W = 260, Hh = 320, tmax = 0.3, Fmax = 60;
            A.svgEl('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, class: 'lab-axis' }, g); A.svgEl('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - Hh, class: 'lab-axis' }, g);
            text(A, g, X0 + W, Y0 + 18, '시간(s)', { size: 11, anchor: 'end', fill: 'var(--muted)' }); text(A, g, X0 - 6, Y0 - Hh - 6, '힘(N)', { size: 11, anchor: 'start', fill: 'var(--muted)' });
            const ly = Y0 - (25 / Fmax) * Hh; A.svgEl('line', { x1: X0, y1: ly, x2: X0 + W, y2: ly, stroke: 'var(--bad)', 'stroke-dasharray': '5 5' }, g); text(A, g, X0 + W, ly - 6, '깨지는 힘 25 N', { size: 11, anchor: 'end', fill: 'var(--bad)' });
            Object.keys(tried).forEach(k => {
              const d = SURF[k][1], f = Math.min(Fmax * 1.05, 2 * tried[k].F), x1 = X0 + (d * 2 / tmax) * W;
              A.svgEl('path', { d: `M${X0} ${Y0} L${X0 + (d / tmax) * W} ${Y0 - (f / Fmax) * Hh} L${x1} ${Y0}Z`, fill: k === surf ? 'var(--t2)' : 'var(--faint)', 'fill-opacity': k === surf ? .4 : .15, stroke: k === surf ? 'var(--t2)' : 'var(--faint)', 'stroke-width': 2 }, g);
            });
            A.read(A.M(`운동량 변화 $\\Delta p = mv = ${m}\\times${v} = ${p.toFixed(2)}$ N·s (= 그래프 넓이)`) + '<br>' + A.M(`충돌 시간 $\\Delta t = ${dt}$ s → 평균 힘 $F = \\frac{\\Delta p}{\\Delta t} \\approx **${F.toFixed(1)}** $ N`));
            A.setBar(A.M('같은 높이에서 떨어지면 충격량은 같고, 충돌 시간이 길수록 힘이 작아요'));
            A.check({ tried, surf, v, broke, F });
          }
          A.missions([
            { t: '속력 5 m/s로 콘크리트에 떨어뜨려 깨지는지 보세요.', ok: s => s.surf === 'con' && s.v === 5 && s.broke },
            { t: '같은 속력에서 달걀이 깨지지 않는 바닥을 찾아보세요.', ok: s => s.v === 5 && !s.broke },
            { t: '바닥 네 가지를 모두 시험해 그래프 넓이를 비교해 보세요.', ok: s => Object.keys(s.tried).length >= 4 },
            { t: '에어백에서 가장 빠른 속력 10 m/s로도 무사한지 확인해 보세요.', ok: s => s.surf === 'air' && s.v === 10 && !s.broke }
          ]);
          draw();
        } },
      gen: [
        R => { const m = R.int(2, 10), v = R.int(2, 9); return R.mc(`${m * v} kg·m/s`, [`${m + v} kg·m/s`, `${m * v * 2} kg·m/s`, `${m * v * v} kg·m/s`], `$p = mv = ${m}\\times${v}$`, `질량 $${m}$ kg인 물체가 $${v}$ m/s로 움직일 때 운동량의 크기는?`); },
        R => { const F = R.int(2, 9) * 10, t = R.pick([0.1, 0.2, 0.5]); return R.mc(`${+(F * t).toFixed(1)} N·s`, [`${F} N·s`, `${+(F / t).toFixed(1)} N·s`, `${+(F * t * 2).toFixed(1)} N·s`], `$I = F\\Delta t = ${F}\\times${t}$`, `$${F}$ N의 힘이 $${t}$ 초 동안 작용했을 때 충격량의 크기는?`); },
        R => { const p = R.int(2, 6) * 6, t = R.pick([0.1, 0.2, 0.3]); return R.mc(`${+(p / t).toFixed(0)} N`, [`${+(p * t).toFixed(1)} N`, `${p} N`, `${+(p / t / 2).toFixed(0)} N`], `$F = \\frac{\\Delta p}{\\Delta t} = \\frac{${p}}{${t}}$`, `운동량이 $${p}$ kg·m/s 만큼 변하는 데 $${t}$ 초가 걸렸어요. 평균 힘의 크기는?`); },
        ...qs([
          ['자동차 에어백이 사람을 보호하는 원리는?', '충돌 시간을 길게 해 받는 힘을 줄인다', ['충격량을 0으로 만든다', '운동량을 늘린다', '충돌 시간을 짧게 한다'], '충격량은 같아도 시간이 길면 힘이 작아요.'],
          ['힘–시간 그래프에서 그래프 아래 넓이가 뜻하는 것은?', '충격량', ['속력', '가속도', '일률'], '넓이 = 힘 × 시간 = 충격량이에요.']
        ])
      ],
      summary: ['운동량 $p = mv$ (kg·m/s): 질량과 속도의 곱', '충격량 $I = F\\Delta t$ (N·s) = 운동량의 변화량 $\\Delta p$', '힘–시간 그래프 아래 넓이 = 충격량', '충격량이 같을 때 충돌 시간 ↑ → 힘 ↓ (에어백, 낙법, 무릎 굽히기)', '힘을 주는 시간 ↑ → 충격량 ↑ → 공이 더 빨라짐 (끝까지 휘두르기)'] },

    /* ───────── 8. 세포막과 물질 이동 ───────── */
    { id: 's1-8', part: P3, t: '세포와 세포막을 통한 물질 이동', lead: '세포막은 필요한 물질만 골라서 통과시켜요.',
      tool: { t: '삼투 현상 관찰', d: '바깥 용액의 농도를 바꾸며 적혈구와 식물 세포의 변화 보기', icon: 'cell', field: '생명 시스템' },
      words: [['세포막', '인지질 2중층과 막단백질로 된 막, 선택적 투과성'], ['확산', '물질이 농도가 높은 곳에서 낮은 곳으로 퍼지는 현상'], ['삼투', '물이 세포막을 지나 저농도 용액에서 고농도 용액으로 이동하는 현상'], ['용혈', '저농도 용액에서 적혈구가 물을 흡수해 터지는 현상'], ['원형질 분리', '고농도 용액에서 식물 세포의 세포막이 세포벽에서 떨어지는 현상']],
      video: [
        { say: '생명체는 **세포 → 조직 → 기관 → 개체**로 이루어진 생명 시스템이에요. 세포 안에는 핵, 미토콘드리아, 리보솜 같은 세포 소기관이 있고, 식물 세포에는 엽록체와 세포벽도 있어요.',
          run: S => { S.clear(); S.title('t', '세포의 구조'); S.circ('c', 300, 300, 170, { color: 'g', fill: 'g', fo: .08 }); S.circ('n', 300, 280, 55, { fill: 'p', fo: .4, color: 'p' }); S.txt('nl', '핵', 300, 280, { size: 22 }); S.path('mi', 'M180 380 q30 -30 60 0 q-30 30 -60 0', { color: 'r' }); S.txt('ml', '미토콘드리아', 210, 430, { size: 16, color: 'r' }); S.txt('a', '세포 → 조직 → 기관 → 개체', 700, 220, { color: 'y' }); S.txt('b', '식물: 엽록체 · 세포벽 · 액포', 700, 320, { color: 'g', size: 22 }); } },
        { say: '세포를 둘러싼 **세포막**은 인지질이 두 겹으로 늘어선 **인지질 2중층**에 막단백질이 박혀 있는 구조예요. 세포막은 물질을 골라서 통과시키는 **선택적 투과성**이 있어요.',
          run: S => { S.clear(); S.title('t', '세포막 — 인지질 2중층'); for (let i = 0; i < 14; i++) { const x = 140 + i * 50; S.circ('h1' + i, x, 220, 14, { fill: 'b' }); S.line('t1' + i, x, 234, x, 280, { color: 'y', w: 2 }); S.circ('h2' + i, x, 360, 14, { fill: 'b' }); S.line('t2' + i, x, 346, x, 300, { color: 'y', w: 2 }); } S.rect('pr', 435, 200, 60, 180, { fill: 'p', fo: .5, rx: 24 }); S.txt('pl', '막단백질', 465, 430, { color: 'p', size: 20 }); S.txt('a', '머리: 물과 친함 · 꼬리: 물과 친하지 않음', 480, 480, { cls: 'small' }); } },
        { say: '**확산**은 물질이 농도가 높은 곳에서 낮은 곳으로 퍼지는 현상이에요. 폐포에서 산소가 혈액으로 들어가고 이산화 탄소가 나오는 것이 확산이에요.',
          run: S => { S.clear(); S.title('t', '확산 — 고농도 → 저농도'); S.line('m', 480, 150, 480, 430, { color: 'y', w: 4, dash: '10 8' }); for (let i = 0; i < 18; i++) S.circ('a' + i, 160 + (i * 73) % 280, 180 + (i * 47) % 230, 8, { fill: 'b' }); for (let i = 0; i < 4; i++) S.circ('b' + i, 580 + (i * 83) % 260, 200 + (i * 67) % 200, 8, { fill: 'b' }); S.line('ar', 400, 300, 560, 300, { color: 'r', arrow: true, w: 4 }); S.txt('l1', '고농도', 300, 470, {}); S.txt('l2', '저농도', 680, 470, {}); } },
        { say: '**삼투**는 세포막을 통해 **물**이 이동하는 현상이에요. 물은 용질의 농도가 낮은 쪽에서 높은 쪽으로 이동해요. 적혈구를 증류수에 넣으면 물이 들어가 터지고, 진한 소금물에 넣으면 물이 빠져 쭈그러들어요.',
          run: S => { S.clear(); S.title('t', '삼투 — 물이 이동한다'); [['저농도', 105, '부풀어 터짐'], ['등장액', 75, '그대로'], ['고농도', 50, '쭈그러듦']].forEach(([n, r, d], i) => { const x = 180 + i * 300; S.circ('c' + i, x, 290, r, { fill: 'r', fo: .4, color: 'r' }); S.txt('n' + i, n, x, 150, { color: 'y' }); S.txt('d' + i, d, x, 440, { cls: 'small' }); }); S.line('a1', 70, 290, 120, 290, { color: 'b', arrow: true }); S.line('a3', 760, 290, 830, 290, { color: 'b', arrow: true }); } },
        { say: '식물 세포는 단단한 세포벽이 있어서 저농도 용액에서도 터지지 않고 팽팽해져요. 고농도 용액에서는 물이 빠져 세포막이 세포벽에서 떨어지는 **원형질 분리**가 일어나요. 배추를 소금에 절이는 것이 이 원리예요.',
          run: S => { S.clear(); S.title('t', '식물 세포의 삼투'); S.rect('w1', 140, 180, 260, 220, { color: 'g', rx: 10 }); S.rect('m1', 150, 190, 240, 200, { fill: 'g', fo: .35, rx: 8 }); S.rect('w2', 560, 180, 260, 220, { color: 'g', rx: 10 }); S.rect('m2', 620, 230, 140, 120, { fill: 'g', fo: .35, rx: 30 }); S.txt('a', '저농도: 팽팽 (팽압)', 270, 450, {}); S.txt('b', '고농도: 원형질 분리', 690, 450, {}); } }
      ],
      lab: { intro: '바깥 소금물의 농도를 바꿔 보세요. 세포 안(약 0.9 %)과 비교해 물이 어느 쪽으로 이동하는지, 세포 모양이 어떻게 변하는지 보여 줘요.',
        mount(A) {
          const s = svg(A, 600, 400), g = A.svgEl('g', {}, s);
          let c = 0.9, cell = 'rbc', tick = 0; const seen = new Set();
          A.choice('세포', [['rbc', '적혈구 (동물)'], ['plant', '양파 표피 (식물)']], cell, v => { cell = v; draw(); });
          A.slider('바깥 소금물 농도 (%)', 0, 3, 0.1, c, v => { c = v; draw(); }, v => (+v).toFixed(1));
          const tm = setInterval(() => { tick++; if (Math.abs(c - 0.9) > 0.15) draw(); }, 700);
          function draw() {
            g.innerHTML = '';
            const d = c - 0.9, dir = Math.abs(d) < 0.15 ? 0 : d > 0 ? -1 : 1;
            A.svgEl('rect', { x: 20, y: 20, width: 560, height: 300, rx: 18, fill: 'var(--t2-soft)', 'fill-opacity': .5 + Math.min(.5, c / 6) }, g);
            const cx = 300, cy = 170;
            let state;
            if (cell === 'rbc') {
              const r = clamp(70 - d * 32, 36, 110), burst = c < 0.3;
              if (burst) { for (let i = 0; i < 9; i++) { const a = i * 0.7; A.svgEl('path', { d: `M${cx + 40 * Math.cos(a)} ${cy + 40 * Math.sin(a)} l${20 * Math.cos(a + 1)} ${20 * Math.sin(a + 1)}`, stroke: 'var(--bad)', 'stroke-width': 6, 'stroke-linecap': 'round' }, g); } state = '용혈 (터짐)'; }
              else { const wob = d > 0.15 ? 8 : 0, pts = []; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, rr = r + (i % 2 ? -wob : wob); pts.push(`${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a) * 0.9}`); } A.svgEl('polygon', { points: pts.join(' '), fill: 'var(--bad)', 'fill-opacity': .55, stroke: 'var(--bad)', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); state = dir === 0 ? '변화 없음' : dir > 0 ? '부풂' : '쭈그러듦'; }
            } else {
              A.svgEl('rect', { x: cx - 140, y: cy - 90, width: 280, height: 180, rx: 10, fill: 'none', stroke: 'var(--ok)', 'stroke-width': 6 }, g);
              const k = clamp(1 - Math.max(0, d) * 0.28, 0.42, 1);
              A.svgEl('rect', { x: cx - 132 * k, y: cy - 82 * k, width: 264 * k, height: 164 * k, rx: 10 + (1 - k) * 60, fill: 'var(--ok)', 'fill-opacity': .4, stroke: 'var(--ok)', 'stroke-width': 2 }, g);
              state = d > 0.15 ? '원형질 분리' : d < -0.15 ? '팽팽해짐 (터지지 않음)' : '변화 없음';
            }
            if (dir) for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2 + tick * 0.3, r1 = 150, r2 = 112; const [f, t2] = dir > 0 ? [r1, r2] : [r2, r1]; A.svgEl('line', { x1: cx + f * Math.cos(a), y1: cy + f * Math.sin(a) * .9, x2: cx + t2 * Math.cos(a), y2: cy + t2 * Math.sin(a) * .9, stroke: 'var(--t2)', 'stroke-width': 3, 'marker-end': 'url(#ah)' }, g); }
            text(A, g, 300, 360, state, { size: 20, bold: true });
            seen.add(cell + ':' + state);
            A.read(A.M(`바깥 ${c.toFixed(1)} % vs 세포 안 약 0.9 % → ` + (dir === 0 ? '**등장액**: 물의 이동이 균형' : dir > 0 ? '바깥이 **저농도** → 물이 세포 **안으로**' : '바깥이 **고농도** → 물이 세포 **밖으로**')));
            A.setBar(A.M('물은 용질 농도가 **낮은 쪽 → 높은 쪽**으로 이동해요 (삼투)'));
            A.check({ seen, c, cell });
          }
          const defs = A.svgEl('defs', {}, s); defs.innerHTML = '<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--t2)"/></marker>';
          A.missions([
            { t: '적혈구가 모양을 그대로 유지하는 농도(등장액)를 찾아보세요.', ok: s => s.seen.has('rbc:변화 없음') },
            { t: '적혈구가 터지는 용혈을 일으켜 보세요.', ok: s => s.seen.has('rbc:용혈 (터짐)') },
            { t: '양파 표피 세포에서 원형질 분리를 일으켜 보세요.', ok: s => s.seen.has('plant:원형질 분리') },
            { t: '식물 세포는 증류수(0 %)에서도 터지지 않는지 확인해 보세요.', ok: s => s.cell === 'plant' && s.c < 0.05 }
          ]);
          draw();
          return { destroy() { clearInterval(tm); } };
        } },
      gen: qs([
        ['세포막의 기본 구조는?', '인지질 2중층에 막단백질이 박혀 있다', ['셀룰로스로 된 두꺼운 벽', '단백질만으로 된 한 겹의 막', 'DNA로 된 그물'], '인지질 머리는 바깥, 꼬리는 안쪽을 향해요.'],
        ['폐포에서 산소가 혈액으로 들어가는 방식은?', '확산', ['삼투', '능동 수송', '원형질 분리'], '산소 농도가 높은 폐포에서 낮은 혈액으로 퍼져요.'],
        ['적혈구를 증류수에 넣으면 일어나는 일은?', '물이 들어가 부풀다가 터진다', ['물이 빠져 쭈그러든다', '아무 변화가 없다', '원형질 분리가 일어난다'], '바깥이 저농도라 물이 세포 안으로 들어가요.'],
        ['배추를 소금에 절이면 숨이 죽는 까닭은?', '삼투로 세포 속 물이 빠져나가서', ['소금이 세포벽을 녹여서', '확산으로 소금이 빠져나가서', '세포가 분열해서'], '고농도 소금물 쪽으로 물이 이동해요.'],
        ['삼투에서 물의 이동 방향은?', '용질 농도가 낮은 쪽 → 높은 쪽', ['용질 농도가 높은 쪽 → 낮은 쪽', '항상 세포 안 → 밖', '항상 세포 밖 → 안'], '물은 용질이 많은 쪽으로 이동해 농도 차를 줄여요.'],
        ['생명 시스템의 구성 단계를 바르게 나열한 것은?', '세포 → 조직 → 기관 → 개체', ['조직 → 세포 → 기관 → 개체', '세포 → 기관 → 조직 → 개체', '개체 → 기관 → 세포 → 조직'], '동물은 세포 → 조직 → 기관 → 기관계 → 개체예요.']
      ]),
      summary: ['생명 시스템: 세포 → 조직 → 기관 (→ 기관계) → 개체', '세포막: 인지질 2중층 + 막단백질, 선택적 투과성', '확산: 고농도 → 저농도로 물질이 퍼짐 (폐포의 기체 교환)', '삼투: 물이 저농도 용액 → 고농도 용액으로 이동', '동물 세포: 저농도에서 용혈, 고농도에서 쭈그러듦 / 식물 세포: 고농도에서 원형질 분리'] },

    /* ───────── 9. 물질대사와 효소 ───────── */
    { id: 's1-9', part: P3, t: '물질대사와 효소', lead: '효소는 활성화 에너지를 낮춰 반응을 빠르게 해요.',
      tool: { t: '효소 반응 실험대', d: '온도와 pH를 바꾸며 효소의 활성과 활성화 에너지 비교', icon: 'enzyme', field: '생명 시스템' },
      words: [['물질대사', '생명체 안에서 일어나는 모든 화학 반응'], ['동화 작용', '작은 물질로 큰 물질을 합성, 에너지 흡수 (광합성)'], ['이화 작용', '큰 물질을 작은 물질로 분해, 에너지 방출 (세포 호흡)'], ['효소', '생명체 안의 단백질 촉매, 활성화 에너지를 낮춤'], ['기질 특이성', '효소는 맞는 기질하고만 결합해 반응함']],
      video: [
        { say: '생명체 안에서 일어나는 모든 화학 반응을 **물질대사**라고 해요. 작은 물질로 큰 물질을 만드는 **동화 작용**은 에너지를 흡수하고, 큰 물질을 분해하는 **이화 작용**은 에너지를 내놓아요.',
          run: S => { S.clear(); S.title('t', '물질대사 = 동화 + 이화'); S.rect('a', 90, 170, 360, 230, { color: 'g', rx: 18 }); S.rect('b', 510, 170, 360, 230, { color: 'r', rx: 18 }); S.txt('al', '동화 작용', 270, 210, { color: 'g' }); S.txt('a2', '작은 물질 → 큰 물질', 270, 270, { size: 22 }); S.txt('a3', '에너지 흡수 · 광합성', 270, 330, { cls: 'small' }); S.txt('bl', '이화 작용', 690, 210, { color: 'r' }); S.txt('b2', '큰 물질 → 작은 물질', 690, 270, { size: 22 }); S.txt('b3', '에너지 방출 · 세포 호흡', 690, 330, { cls: 'small' }); } },
        { say: '물질대사는 체온 정도의 낮은 온도에서도 빠르게 일어나요. 그 비결은 **효소**예요. 효소는 반응이 일어나는 데 필요한 **활성화 에너지**를 낮춰 반응 속도를 높이는 생체 촉매예요.',
          run: S => { S.clear(); S.title('t', '효소는 활성화 에너지를 낮춘다'); S.line('x', 100, 430, 860, 430, { color: 'w', arrow: true }); S.line('y', 100, 430, 100, 120, { color: 'w', arrow: true }); S.path('a', 'M120 330 C300 330 330 140 480 140 S660 400 840 400', { color: 'r' }); S.path('b', 'M120 330 C300 330 340 260 480 260 S660 400 840 400', { color: 'g' }); S.txt('al', '효소 없음', 480, 110, { color: 'r', size: 22 }); S.txt('bl', '효소 있음', 480, 230, { color: 'g', size: 22 }); S.label('e', '에너지', 140, 120, {}); } },
        { say: '효소는 자기 모양에 꼭 맞는 기질하고만 결합해요. 자물쇠와 열쇠처럼요. 이것을 **기질 특이성**이라고 해요. 예를 들어 아밀레이스는 녹말만 분해하고 단백질은 분해하지 못해요.',
          run: S => { S.clear(); S.title('t', '기질 특이성 — 자물쇠와 열쇠'); S.path('e', 'M200 340 h160 v-60 h-40 l-30 40 l-30 -40 h-60 z', { color: 'p', fill: 'p', fo: .4, draw: false }); S.path('s', 'M250 220 l30 40 l30 -40 z', { color: 'y', fill: 'y', fo: .6, draw: false }); S.line('ar', 400, 300, 540, 300, { color: 'w', arrow: true }); S.path('p1', 'M600 240 l30 0 l-15 30 z', { color: 'y', fill: 'y', fo: .6, draw: false }); S.path('p2', 'M680 260 l30 0 l-15 30 z', { color: 'y', fill: 'y', fo: .6, draw: false }); S.txt('a', '효소', 280, 380, { color: 'p' }); S.txt('b', '생성물 (효소는 그대로 다시 쓰여요)', 680, 380, { cls: 'small' }); } },
        { say: '효소는 단백질이라서 온도와 pH의 영향을 받아요. 사람 몸속 효소는 체온 근처인 35~40 °C에서 가장 활발하고, 너무 뜨거우면 단백질 구조가 변해 기능을 잃어요. 위에서 일하는 펩신은 pH 2, 아밀레이스는 pH 7 근처에서 가장 잘 일해요.',
          run: S => { S.clear(); S.title('t', '온도와 pH의 영향'); S.line('x1', 80, 400, 430, 400, { color: 'w' }); S.path('c1', 'M90 390 C200 380 260 160 300 150 S350 380 400 395', { color: 'y' }); S.label('l1', '온도 (최적 약 37 °C)', 255, 440, {}); S.line('x2', 530, 400, 880, 400, { color: 'w' }); S.path('c2', 'M540 395 Q580 160 630 390', { color: 'r' }); S.path('c3', 'M700 395 Q760 160 820 390', { color: 'b' }); S.label('l2', '펩신 pH 2', 585, 170, { color: 'r' }); S.label('l3', '아밀레이스 pH 7', 760, 170, { color: 'b' }); } },
        { say: '효소는 생활에서도 많이 써요. 소화제, 효소 세제, 치즈와 된장 같은 발효 식품, 혈당을 재는 검사지에도 효소가 들어 있어요.',
          run: S => { S.clear(); S.title('t', '생활 속 효소'); S.txt('a', '💊 소화제', 260, 200, { size: 30 }); S.txt('b', '🧺 효소 세제', 700, 200, { size: 30 }); S.txt('c', '🧀 치즈 · 된장 · 김치', 260, 320, { size: 30 }); S.txt('d', '🩸 혈당 검사지', 700, 320, { size: 30 }); } }
      ],
      lab: { intro: '효소를 고르고 온도와 pH를 바꿔 보세요. 왼쪽 그래프는 반응의 에너지, 오른쪽 막대는 반응 속도예요. **효소 넣기**를 켜고 끄며 비교해 보세요.',
        mount(A) {
          const ENZ = { amy: ['아밀레이스', 7, '녹말 → 엿당'], pep: ['펩신', 2, '단백질 분해 (위)'], tryp: ['트립신', 8, '단백질 분해 (소장)'] };
          const s = svg(A, 620, 380), g = A.svgEl('g', {}, s);
          let enz = 'amy', T = 25, pH = 7, on = true; let best = {};
          A.choice('효소', Object.keys(ENZ).map(k => [k, ENZ[k][0]]), enz, v => { enz = v; draw(); });
          A.choice('효소 넣기', [['1', '넣음'], ['0', '안 넣음']], '1', v => { on = v === '1'; draw(); });
          A.slider('온도 (°C)', 0, 80, 5, T, v => { T = v; draw(); });
          A.slider('pH', 1, 12, 0.5, pH, v => { pH = v; draw(); });
          function rate() {
            if (!on) return 0.06;
            const ft = T <= 40 ? Math.max(0, 0.06 + 0.94 * Math.pow(T / 40, 1.6) * (T >= 35 ? 1 : 0.9 + 0.1 * T / 35)) : Math.max(0, 1 - (T - 40) / 20);
            const fp = Math.exp(-Math.pow(pH - ENZ[enz][1], 2) / 2.2);
            return Math.max(0.02, Math.min(1, ft) * fp);
          }
          function draw() {
            g.innerHTML = '';
            const X0 = 30, Y0 = 320;
            A.svgEl('line', { x1: X0, y1: Y0, x2: 330, y2: Y0, class: 'lab-axis' }, g); A.svgEl('line', { x1: X0, y1: Y0, x2: X0, y2: 40, class: 'lab-axis' }, g);
            text(A, g, 180, 345, '반응 진행', { size: 12, fill: 'var(--muted)' }); text(A, g, X0 + 4, 32, '에너지', { size: 12, anchor: 'start', fill: 'var(--muted)' });
            const top = on ? 170 : 70;
            A.svgEl('path', { d: `M40 230 C110 230 120 70 180 70 S250 280 320 280`, fill: 'none', stroke: 'var(--faint)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, g);
            A.svgEl('path', { d: `M40 230 C110 230 120 ${top} 180 ${top} S250 280 320 280`, fill: 'none', stroke: on ? 'var(--ok)' : 'var(--bad)', 'stroke-width': 4 }, g);
            A.svgEl('line', { x1: 180, y1: 230, x2: 180, y2: top + 4, stroke: 'var(--t3)', 'stroke-width': 3 }, g);
            text(A, g, 196, (230 + top) / 2, '활성화 에너지', { size: 12, anchor: 'start', bold: true, fill: 'var(--t3)' });
            const r = rate();
            A.svgEl('rect', { x: 420, y: 40, width: 120, height: 280, rx: 10, fill: 'var(--sunk)' }, g);
            A.svgEl('rect', { x: 420, y: 40 + 280 * (1 - r), width: 120, height: 280 * r, rx: 10, fill: 'var(--t2)' }, g);
            text(A, g, 480, 345, `반응 속도 ${Math.round(r * 100)}`, { size: 15, bold: true });
            const den = on && T >= 60;
            if (on && r > 0.9) best[enz] = 1;
            A.read(A.M(`**${ENZ[enz][0]}** (${ENZ[enz][2]}) · 최적 pH 약 ${ENZ[enz][1]}`) + '<br>' + A.M(!on ? '효소가 없으면 활성화 에너지가 높아 반응이 아주 느려요' : den ? '너무 뜨거워 효소 단백질의 구조가 변했어요 (**변성**)' : r > 0.9 ? '최적 조건! 효소가 가장 활발해요' : '조건을 최적에 가깝게 바꿔 보세요'));
            A.setBar(A.M(`온도 ${T} °C · pH ${pH}`));
            A.check({ r, enz, T, on, best, den });
          }
          A.missions([
            { t: '효소를 빼서 활성화 에너지가 높아지는 모습을 보세요.', ok: s => !s.on },
            { t: '아밀레이스가 가장 활발한 조건을 찾아보세요.', ok: s => s.best.amy },
            { t: '펩신이 가장 활발한 조건을 찾아보세요.', ok: s => s.best.pep },
            { t: '온도를 높여 효소가 변성되는 것을 확인해 보세요.', ok: s => s.den && s.r < 0.1 }
          ]);
          draw();
        } },
      gen: qs([
        ['광합성처럼 작은 물질로 큰 물질을 만드는 물질대사는?', '동화 작용', ['이화 작용', '확산', '삼투'], '동화 작용은 에너지를 흡수해요.'],
        ['세포 호흡처럼 큰 물질을 분해해 에너지를 내는 물질대사는?', '이화 작용', ['동화 작용', '광합성', '단백질 합성'], '이화 작용은 에너지를 방출해요.'],
        ['효소가 반응 속도를 빠르게 하는 까닭은?', '활성화 에너지를 낮추기 때문', ['반응열을 크게 하기 때문', '생성물의 양을 늘리기 때문', '반응물의 에너지를 높이기 때문'], '효소는 반응 경로의 에너지 언덕을 낮춰요.'],
        ['효소가 특정 기질하고만 결합하는 성질은?', '기질 특이성', ['선택적 투과성', '항상성', '변성'], '자물쇠와 열쇠처럼 모양이 맞아야 해요.'],
        ['위에서 단백질을 분해하는 펩신이 가장 잘 작용하는 pH는?', '약 2 (산성)', ['약 7 (중성)', '약 9 (염기성)', '약 12 (강한 염기성)'], '위액은 강한 산성이에요.'],
        ['효소를 80 °C로 가열하면 기능을 잃는 까닭은?', '단백질 구조가 변하기 때문 (변성)', ['물이 모두 증발해서', '기질이 늘어나서', '효소가 더 많아져서'], '효소의 주성분은 단백질이에요.'],
        ['효소에 대한 설명으로 옳은 것은?', '반응이 끝나도 변하지 않아 다시 쓰인다', ['반응에 쓰이면 사라진다', '모든 기질과 반응한다', '온도의 영향을 받지 않는다'], '효소는 촉매라서 재사용돼요.']
      ]),
      summary: ['물질대사: 생명체 안의 화학 반응 = 동화 작용(합성, 에너지 흡수) + 이화 작용(분해, 에너지 방출)', '효소: 단백질로 된 생체 촉매, 활성화 에너지를 낮춰 반응 속도 ↑', '기질 특이성: 효소는 맞는 기질하고만 결합 (자물쇠와 열쇠)', '최적 온도 약 35~40 °C, 지나치게 높으면 변성 / 최적 pH: 펩신 약 2, 아밀레이스 약 7', '효소는 반응 뒤에도 변하지 않아 재사용 — 소화제, 세제, 발효 식품에 활용'] },

    /* ───────── 10. 유전 정보와 단백질 합성 ───────── */
    { id: 's1-10', part: P3, t: '유전 정보와 단백질 합성', lead: 'DNA → RNA → 단백질, 유전 정보가 흐르는 길.',
      tool: { t: 'DNA 암호 해독기', d: 'DNA 염기를 바꾸며 전사·번역으로 만들어지는 아미노산 확인', icon: 'dna', field: '생명 시스템' },
      words: [['DNA', '이중 나선 구조의 유전 물질, 염기 A·T·G·C'], ['상보적 결합', 'A는 T(RNA에서는 U)와, G는 C와 짝지음'], ['유전자', '단백질 합성 정보를 가진 DNA의 특정 부분'], ['전사', 'DNA 정보를 RNA로 옮기는 과정 (핵 속)'], ['번역', 'mRNA의 코돈을 읽어 아미노산을 연결하는 과정 (리보솜)'], ['코돈', '아미노산 하나를 지정하는 mRNA 염기 3개']],
      video: [
        { say: '**DNA**는 두 가닥이 꼬인 **이중 나선** 구조예요. 각 가닥에는 A, T, G, C 네 종류의 염기가 있고, 두 가닥은 A와 T, G와 C끼리 **상보적**으로 짝지어요.',
          run: S => { S.clear(); S.title('t', 'DNA 이중 나선'); const p = 'ATGCGTACTA'; for (let i = 0; i < 10; i++) { const x = 140 + i * 70, b = p[i], c = COMP[b]; S.rect('a' + i, x - 25, 180, 50, 60, { fill: 'b', fo: .35, rx: 8 }); S.txt('al' + i, b, x, 210, { color: 'b' }); S.rect('b' + i, x - 25, 320, 50, 60, { fill: 'y', fo: .3, rx: 8 }); S.txt('bl' + i, c, x, 350, { color: 'y' }); S.line('l' + i, x, 245, x, 315, { color: 'm', w: 2, dash: '4 5' }); } S.txt('n', 'A–T, G–C 짝', 480, 450, { cls: 'small' }); } },
        { say: 'DNA에서 단백질을 만드는 정보가 담긴 부분을 **유전자**라고 해요. 유전 정보는 DNA에서 RNA로, RNA에서 단백질로 전달돼요. 이것을 **유전 정보의 흐름**, 또는 중심 원리라고 해요.',
          run: S => { S.clear(); S.title('t', '유전 정보의 흐름'); [['DNA', 'b'], ['RNA', 'y'], ['단백질', 'g']].forEach(([n, c], i) => { S.rect('r' + i, 90 + i * 290, 220, 200, 100, { color: c, rx: 20 }); S.txt('n' + i, n, 190 + i * 290, 270, { color: c, size: 32 }); }); S.line('a1', 300, 270, 370, 270, { color: 'w', arrow: true }); S.line('a2', 590, 270, 660, 270, { color: 'w', arrow: true }); S.txt('t1', '전사', 335, 230, { color: 'y', size: 22 }); S.txt('t2', '번역', 625, 230, { color: 'g', size: 22 }); } },
        { say: '**전사**는 핵 속에서 DNA 한 가닥을 틀로 RNA를 만드는 과정이에요. RNA에는 T 대신 **U**(유라실)가 들어가요. 그래서 DNA의 A에는 RNA의 U가 짝지어요.',
          run: S => { S.clear(); S.title('t', '전사 — DNA → mRNA'); const tp = 'TACGGTCAT'; for (let i = 0; i < 9; i++) { const x = 160 + i * 80; S.rect('d' + i, x - 28, 190, 56, 60, { fill: 'b', fo: .35, rx: 8 }); S.txt('dl' + i, tp[i], x, 220, { color: 'b' }); S.rect('r' + i, x - 28, 330, 56, 60, { fill: 'y', fo: .35, rx: 8 }); S.txt('rl' + i, TOR[tp[i]], x, 360, { color: 'y' }); } S.txt('a', 'DNA 주형 가닥', 480, 160, { cls: 'small' }); S.txt('b', 'mRNA (T 대신 U)', 480, 430, { cls: 'small' }); } },
        { say: '**번역**은 세포질의 리보솜에서 mRNA의 염기를 **3개씩** 읽어 아미노산을 연결하는 과정이에요. 염기 3개 묶음을 **코돈**이라고 해요. AUG는 메싸이오닌을 지정하는 시작 코돈이고, UAA, UAG, UGA는 종결 코돈이에요.',
          run: S => { S.clear(); S.title('t', '번역 — 코돈 3개씩 읽기'); ['AUG', 'CCA', 'GUA', 'UAA'].forEach((c, i) => { const x = 180 + i * 200; S.rect('c' + i, x - 70, 180, 140, 60, { fill: 'y', fo: .3, rx: 10 }); S.txt('cl' + i, c, x, 210, { color: 'y' }); const a = codon(c); S.circ('a' + i, x, 330, 46, { fill: a === '*' ? 'r' : 'g', fo: .4 }); S.txt('al' + i, a === '*' ? '종결' : AAN[a].replace('(시작)', ''), x, 330, { size: 17 }); if (i) S.line('p' + i, x - 155, 330, x - 46, 330, { color: 'g', w: 4 }); }); S.txt('n', '시작 코돈 AUG · 종결 코돈 UAA, UAG, UGA', 480, 450, { cls: 'small' }); } },
        { say: 'DNA의 염기 하나가 바뀌면 코돈이 바뀌고, 다른 아미노산이 들어가 단백질의 모양과 기능이 달라질 수 있어요. 낫 모양 적혈구 빈혈증이 그런 예예요. 하지만 코돈이 바뀌어도 같은 아미노산을 지정하면 단백질은 그대로예요.',
          run: S => { S.clear(); S.title('t', '염기 하나가 바뀌면?'); S.txt('a', 'GAG → 글루탐산 (정상)', 480, 190, { color: 'g' }); S.txt('b', 'GUG → 발린 (낫 모양 적혈구)', 480, 270, { color: 'r' }); S.txt('c', 'GAA → 글루탐산 (변화 없음)', 480, 350, { color: 'b' }); S.txt('n', 'mRNA 코돈 기준', 480, 440, { cls: 'small' }); } }
      ],
      lab: { intro: 'DNA **주형 가닥**의 염기를 눌러 A → T → G → C 순서로 바꿔 보세요. 전사된 mRNA와 번역된 아미노산이 바로 나타나요.',
        mount(A) {
          const s = svg(A, 640, 360), g = A.svgEl('g', {}, s);
          let dna = 'TACGGACTT'.split(''); const seen = new Set(); let changed = false;
          const ORDER = 'ATGC';
          function draw() {
            g.innerHTML = '';
            const rna = dna.map(b => TOR[b]), cods = [0, 1, 2].map(i => rna.slice(i * 3, i * 3 + 3).join('')), aas = cods.map(codon);
            text(A, g, 20, 52, 'DNA 주형', { size: 13, anchor: 'start', bold: true, fill: 'var(--t2)' });
            text(A, g, 20, 162, 'mRNA', { size: 13, anchor: 'start', bold: true, fill: 'var(--t3)' });
            text(A, g, 20, 272, '아미노산', { size: 13, anchor: 'start', bold: true, fill: 'var(--ok)' });
            dna.forEach((b, i) => {
              const x = 120 + i * 56 + Math.floor(i / 3) * 14;
              const gr = A.svgEl('g', { style: 'cursor:pointer' }, g);
              A.svgEl('rect', { x: x - 22, y: 25, width: 44, height: 44, rx: 8, fill: 'var(--t2)', 'fill-opacity': .2, stroke: 'var(--t2)', 'stroke-width': 2 }, gr);
              text(A, gr, x, 55, b, { size: 22, bold: true });
              gr.onclick = () => { dna[i] = ORDER[(ORDER.indexOf(b) + 1) % 4]; changed = true; draw(); };
              A.svgEl('line', { x1: x, y1: 72, x2: x, y2: 128, stroke: 'var(--faint)', 'stroke-dasharray': '3 4' }, g);
              A.svgEl('rect', { x: x - 22, y: 135, width: 44, height: 44, rx: 8, fill: 'var(--t3)', 'fill-opacity': .2, stroke: 'var(--t3)', 'stroke-width': 2 }, g);
              text(A, g, x, 165, rna[i], { size: 22, bold: true });
            });
            aas.forEach((a, k) => {
              const x = 120 + (k * 3 + 1) * 56 + k * 14;
              A.svgEl('rect', { x: x - 80, y: 192, width: 160, height: 26, rx: 6, fill: 'none', stroke: 'var(--line)' }, g);
              text(A, g, x, 210, '코돈 ' + cods[k], { size: 12, fill: 'var(--muted)' });
              A.svgEl('ellipse', { cx: x, cy: 266, rx: 78, ry: 26, fill: a === '*' ? 'var(--bad)' : 'var(--ok)', 'fill-opacity': .25, stroke: a === '*' ? 'var(--bad)' : 'var(--ok)', 'stroke-width': 2 }, g);
              text(A, g, x, 271, AAN[a], { size: 14, bold: true });
              seen.add(cods[k] + ':' + a);
            });
            text(A, g, 320, 330, '염기를 눌러 바꿔요', { size: 12, fill: 'var(--muted)' });
            A.read(A.M(`mRNA: **${cods.join(' ')}**`) + '<br>' + A.M(`아미노산: ${aas.map(a => AAN[a]).join(' – ')}`));
            A.setBar(A.M('DNA의 A → mRNA의 **U**, T → A, G → C, C → G'));
            A.check({ cods, aas, changed, seen });
          }
          A.missions([
            { t: '첫 코돈을 시작 코돈 AUG로 만들어 보세요.', ok: s => s.cods[0] === 'AUG' && s.changed },
            { t: '셋째 코돈을 종결 코돈으로 만들어 보세요.', ok: s => s.aas[2] === '*' },
            { t: '둘째 아미노산이 발린이 되게 만들어 보세요.', ok: s => s.aas[1] === 'V' },
            { t: '코돈은 다르지만 같은 아미노산을 지정하는 경우를 찾아보세요. (예: 류신 두 가지)', ok: s => { const m = {}; [...s.seen].forEach(x => { const [c, a] = x.split(':'); if (a !== '*') (m[a] = m[a] || new Set()).add(c); }); return Object.values(m).some(v => v.size >= 2); } }
          ]);
          draw();
        } },
      gen: [
        R => { const d = Array.from({ length: 3 }, () => R.pick('ATGC'.split(''))).join(''), r = d.split('').map(b => TOR[b]).join(''), w1 = d.split('').map(b => COMP[b]).join(''), w2 = d.replace(/T/g, 'U'); return R.mc(r, [w1, w2, r.split('').reverse().join('')], 'DNA 주형의 A → U, T → A, G → C, C → G 로 전사돼요.', `DNA 주형 가닥 ${d} 로부터 전사된 mRNA 염기 서열은?`); },
        R => { const n = R.int(2, 9) * 30; return R.mc(`${n / 3}개`, [`${n}개`, `${n / 2}개`, `${n * 3}개`], '코돈 1개 = 염기 3개 = 아미노산 1개예요.', `염기 ${n}개로 된 mRNA(종결 코돈 제외)가 지정하는 아미노산은 최대 몇 개일까요?`); },
        ...qs([
          ['DNA에서 A와 상보적으로 결합하는 염기는?', 'T', ['G', 'C', 'U'], 'DNA에서는 A–T, G–C 짝이에요.'],
          ['RNA에만 있고 DNA에는 없는 염기는?', 'U (유라실)', ['T (타이민)', 'A (아데닌)', 'G (구아닌)'], 'RNA에는 T 대신 U가 있어요.'],
          ['전사가 일어나는 장소와 결과로 옳은 것은?', '핵 — DNA로부터 mRNA 합성', ['리보솜 — 아미노산 연결', '세포막 — 물질 운반', '미토콘드리아 — 에너지 생성'], '번역은 리보솜에서 일어나요.'],
          ['아미노산 하나를 지정하는 mRNA 염기 3개의 묶음은?', '코돈', ['유전자', '염색체', '뉴클레오타이드'], '코돈은 3염기 조합이에요.'],
          ['유전 정보의 흐름을 바르게 나타낸 것은?', 'DNA → RNA → 단백질', ['단백질 → RNA → DNA', 'RNA → DNA → 단백질', 'DNA → 단백질 → RNA'], '전사 → 번역 순서예요.']
        ])
      ],
      summary: ['DNA: 이중 나선, 염기 A·T·G·C, 상보적 결합 A–T, G–C', '유전자: 단백질 정보를 가진 DNA의 일부', '전사(핵): DNA → mRNA, RNA에는 T 대신 U', '번역(리보솜): mRNA 코돈(염기 3개) → 아미노산 연결 → 단백질', '시작 코돈 AUG(메싸이오닌), 종결 코돈 UAA·UAG·UGA / 염기 하나 변화 → 단백질 기능 변화 가능'] }
  ];
})();
