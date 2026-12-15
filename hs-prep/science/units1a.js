/* 통합과학1 (1) — Ⅰ 과학의 기초 · Ⅱ 물질과 규칙성 · Ⅲ 시스템과 상호작용(지구) */
(function () {
  const P1 = 'Ⅰ. 과학의 기초', P2 = 'Ⅱ. 물질과 규칙성', P3 = 'Ⅲ. 시스템과 상호작용';
  const { qs, svg, text, clamp } = window.SK;

  /* 주기율표 1~20번 */
  const EL = [
    ['H', '수소', 1, 1], ['He', '헬륨', 1, 18], ['Li', '리튬', 2, 1], ['Be', '베릴륨', 2, 2], ['B', '붕소', 2, 13], ['C', '탄소', 2, 14], ['N', '질소', 2, 15], ['O', '산소', 2, 16], ['F', '플루오린', 2, 17], ['Ne', '네온', 2, 18],
    ['Na', '나트륨', 3, 1], ['Mg', '마그네슘', 3, 2], ['Al', '알루미늄', 3, 13], ['Si', '규소', 3, 14], ['P', '인', 3, 15], ['S', '황', 3, 16], ['Cl', '염소', 3, 17], ['Ar', '아르곤', 3, 18], ['K', '칼륨', 4, 1], ['Ca', '칼슘', 4, 2]
  ];
  const shells = z => { const s = []; let r = z; [2, 8, 8, 2].forEach(c => { if (r > 0) { s.push(Math.min(c, r)); r -= c; } }); return s; };
  const valence = z => { const g = EL[z - 1][3]; return g === 18 ? 0 : g > 12 ? g - 10 : g; };
  const metal = z => [3, 4, 11, 12, 13, 19, 20].includes(z) ? '금속' : '비금속';
  window.SCI_EL = { EL, shells, valence };

  window.SCI1A = [
    /* ───────── 1. 기본량과 규모 ───────── */
    { id: 's1-1', part: P1, t: '기본량과 단위, 자연의 규모', lead: '자연을 재는 약속과 원자부터 은하까지의 크기.',
      tool: { t: '자연의 크기 사다리', d: '10의 거듭제곱으로 원자에서 은하까지 크기 비교', icon: 'scale', field: '측정과 규모' },
      words: [['기본량', '다른 양으로 나타낼 수 없는 7가지 물리량 (길이·질량·시간·전류·온도·물질량·광도)'], ['유도량', '기본량을 조합해 만든 양 (속력, 힘, 밀도 등)'], ['국제단위계(SI)', '세계가 함께 쓰는 단위 약속 (m, kg, s, A, K, mol, cd)'], ['유효숫자', '측정값에서 믿을 수 있는 숫자 + 어림한 숫자 한 자리'], ['디지털 정보', '아날로그 신호를 0과 1로 바꾼 정보']],
      video: [
        { say: '과학에서는 자연을 정확하게 재기 위해 **기본량** 7가지를 정했어요. 길이, 질량, 시간, 전류, 온도, 물질량, 광도예요.',
          run: S => { S.clear(); S.title('t', '자연을 재는 약속 — 기본량'); [['길이', 'm'], ['질량', 'kg'], ['시간', 's'], ['전류', 'A'], ['온도', 'K'], ['물질량', 'mol'], ['광도', 'cd']].forEach(([a, b], i) => { const x = 130 + (i % 4) * 230, y = 200 + Math.floor(i / 4) * 130; S.rect('r' + i, x - 90, y - 45, 180, 90, { color: 'b', rx: 14 }); S.txt('a' + i, a, x, y - 14, { size: 24 }); S.txt('b' + i, b, x, y + 22, { color: 'y', size: 28 }); }); } },
        { say: '기본량을 조합하면 **유도량**이 돼요. 속력은 길이를 시간으로 나눈 것, 힘은 질량과 가속도를 곱한 것이에요.',
          run: S => { S.clear(); S.title('t', '유도량 = 기본량의 조합'); S.tex('a', '\\text{속력} = \\frac{\\text{길이}}{\\text{시간}} \\quad [\\mathrm{m/s}]', 480, 210, { size: 38, color: 'y' }); S.tex('b', '\\text{힘} = \\text{질량}\\times\\text{가속도} \\quad [\\mathrm{N = kg\\cdot m/s^2}]', 480, 320, { size: 34, color: 'b' }); S.tex('c', '\\text{밀도} = \\frac{\\text{질량}}{\\text{부피}} \\quad [\\mathrm{kg/m^3}]', 480, 420, { size: 34, color: 'g' }); } },
        { say: '자연의 크기는 아주 넓어요. 원자는 약 $10^{-10}$ 미터, 사람은 약 1미터, 지구 지름은 약 $10^{7}$ 미터, 우리 은하는 약 $10^{21}$ 미터예요. 그래서 10의 거듭제곱으로 나타내요.',
          run: S => { S.clear(); S.title('t', '원자에서 은하까지'); S.line('ax', 60, 300, 900, 300, { color: 'w', arrow: true }); [['원자', -10], ['세포', -5], ['사람', 0], ['지구', 7], ['태양계', 13], ['은하', 21]].forEach(([n, e], i) => { const x = 80 + ((e + 10) / 31) * 800; S.line('k' + i, x, 288, x, 312, { color: 'y' }); S.tex('e' + i, '10^{' + e + '}', x, 345, { size: 24, color: 'y' }); S.txt('n' + i, n, x, 250, { size: 22 }); }); S.txt('m', '단위: m (미터)', 480, 430, { cls: 'small' }); } },
        { say: '측정할 때는 가장 작은 눈금의 $\\frac{1}{10}$까지 어림해서 읽어요. 이렇게 읽은 믿을 수 있는 숫자와 어림한 한 자리를 **유효숫자**라고 해요.',
          run: S => { S.clear(); S.title('t', '측정과 어림'); S.rect('bar', 200, 220, 432, 40, { fill: 'b', fo: .35, color: 'b' }); S.line('rl', 180, 290, 800, 290, { color: 'w' }); for (let i = 0; i <= 6; i++) { S.line('tk' + i, 200 + i * 100, 290, 200 + i * 100, 320, { color: 'w' }); S.label('tl' + i, i + ' cm', 200 + i * 100, 345, {}); } for (let i = 0; i < 60; i++) if (i % 10) S.line('mk' + i, 200 + i * 10, 290, 200 + i * 10, 305, { color: 'm', w: 1.5 }); S.line('arr', 632, 200, 632, 285, { color: 'r', arrow: true }); S.tex('v', '4.3\\underline{2}\\ \\text{cm}', 480, 420, { size: 40, color: 'y' }); S.txt('n', '밑줄 친 2는 어림한 숫자', 480, 470, { cls: 'small' }); } },
        { say: '오늘날에는 측정한 자료를 **디지털 정보**로 바꿔 저장하고 보내요. 연속적인 아날로그 신호를 일정한 간격으로 잘라 0과 1의 수로 바꾸는 거예요.',
          run: S => { S.clear(); S.title('t', '아날로그 → 디지털'); S.path('w', 'M80 300 C160 160 240 160 320 300 S480 440 560 300', { color: 'b' }); let d = 'M600 300'; [0, 1, 1, 1, 0, 0, 0, 1].forEach((b, i) => { d += ` V${b ? 220 : 340} H${600 + (i + 1) * 36}`; }); S.path('d', d, { color: 'y' }); S.line('ar', 575, 300, 595, 300, { color: 'w', arrow: true }); S.txt('b', '0 1 1 1 0 0 0 1', 745, 400, { color: 'y' }); S.txt('a', '연속적인 신호', 320, 420, { cls: 'small' }); } }
      ],
      lab: { intro: '슬라이더로 크기를 $10^{n}$ 미터 단위로 바꿔 보세요. 그 크기쯤 되는 대상과 알맞은 단위 접두어가 나타나요.',
        mount(A) {
          const s = svg(A, 640, 400), E = (t, a, p) => A.svgEl(t, a, p || s);
          const OB = [[-10, '⚛️', '원자'], [-9, '🧬', 'DNA 폭'], [-7, '🦠', '바이러스'], [-5, '🔬', '세포'], [-3, '🐜', '개미'], [0, '🧍', '사람'], [3, '🏙️', '도시 구역'], [4, '🏔️', '산 높이'], [7, '🌍', '지구 지름'], [9, '☀️', '태양 지름'], [11, '🪐', '지구–태양 거리'], [13, '🌌', '태양계'], [16, '✨', '1광년'], [21, '🌀', '우리 은하'], [26, '🔭', '관측 가능한 우주']];
          const PRE = { '-9': '나노(n) $10^{-9}$', '-6': '마이크로(μ) $10^{-6}$', '-3': '밀리(m) $10^{-3}$', '-2': '센티(c) $10^{-2}$', '0': '기본 단위', '3': '킬로(k) $10^{3}$', '6': '메가(M) $10^{6}$', '9': '기가(G) $10^{9}$' };
          const X = e => 40 + ((e + 10) / 36) * 560;
          E('line', { x1: 30, y1: 300, x2: 610, y2: 300, class: 'lab-axis' });
          for (let e = -10; e <= 26; e += 2) { E('line', { x1: X(e), y1: 294, x2: X(e), y2: 306, class: 'lab-axis' }); text(A, s, X(e), 324, e, { size: 11, fill: 'var(--muted)' }); }
          OB.forEach(([e, ic]) => text(A, s, X(e), 286, ic, { size: 15 }));
          const mk = E('circle', { r: 9, fill: 'var(--t3)', cy: 300 });
          const big = text(A, s, 320, 150, '', { size: 96 }), nm = text(A, s, 320, 220, '', { size: 24, bold: true }), ex = text(A, s, 320, 60, '', { size: 22, bold: true, fill: 'var(--t2)' });
          let n = 0; const seen = new Set();
          A.slider('크기 $10^{n}$ m 의 지수 $n$', -10, 26, 1, n, v => { n = v; draw(); });
          function draw() {
            const o = OB.reduce((a, b) => (Math.abs(b[0] - n) < Math.abs(a[0] - n) ? b : a));
            mk.setAttribute('cx', X(n)); big.textContent = o[1]; nm.textContent = (o[0] === n ? '' : '≈ ') + o[2]; ex.textContent = `10^${n} m`;
            if (o[0] === n) seen.add(o[2]);
            const pre = PRE[String(n)];
            A.read(A.M(`$10^{${n}}$ m` + (n >= 0 && n <= 6 ? ` $= ${Math.pow(10, n).toLocaleString('ko-KR')}$ m` : '')) + '<br>' + A.M(pre ? '단위 접두어: ' + pre : `가장 가까운 대상: **${o[2]}** ($10^{${o[0]}}$ m)`));
            A.setBar(A.M(`사람(1 m)보다 $10^{${n}}$배 ` + (n >= 0 ? '큰 크기' : '작은 크기 (곧 $\\frac{1}{10^{' + -n + '}}$배)')));
            A.check({ n, seen });
          }
          A.missions([
            { t: '세포의 크기를 찾아보세요.', ok: s => s.seen.has('세포') },
            { t: '지구의 지름을 찾아보세요.', ok: s => s.seen.has('지구 지름') },
            { t: '원자 크기에서 은하 크기까지 모두 가 보세요.', ok: s => s.seen.has('원자') && s.seen.has('우리 은하') },
            { t: '‘킬로(k)’ 단위가 되는 크기를 찾아보세요.', ok: s => s.n === 3 }
          ]);
          draw();
        } },
      gen: [
        R => { const k = R.int(2, 9); return R.mc(`${k * 1000} m`, [`${k * 100} m`, `${k * 10} m`, `${k * 10000} m`], '킬로(k)는 $10^3$ 이므로 1 km = 1000 m 예요.', `${k} km 는 몇 m일까요?`); },
        R => { const k = R.int(2, 9); return R.mc(`${k * 10} mm`, [`${k * 100} mm`, `${k} mm`, `${k * 1000} mm`], '1 cm = 10 mm 예요.', `${k} cm 는 몇 mm일까요?`); },
        ...qs([
          ['다음 중 **기본량**이 아닌 것은?', '속력', ['길이', '시간', '질량'], '속력은 길이 ÷ 시간으로 만든 유도량이에요.'],
          ['국제단위계(SI)에서 온도의 기본 단위는?', 'K (켈빈)', ['℃ (섭씨도)', '℉ (화씨도)', 'J (줄)'], '온도의 SI 기본 단위는 켈빈(K)이에요.'],
          ['지구 지름(약 12 700 km)의 크기는 대략 몇 m일까요?', '$10^{7}$ m', ['$10^{4}$ m', '$10^{10}$ m', '$10^{13}$ m'], '12 700 km ≈ $1.3\\times10^{7}$ m 예요.'],
          ['최소 눈금이 1 mm인 자로 잰 값으로 알맞게 읽은 것은?', '4.32 cm', ['4.3 cm', '4.3215 cm', '4 cm'], '최소 눈금(0.1 cm)의 1/10인 0.01 cm 자리까지 어림해 읽어요.'],
          ['아날로그 신호를 디지털 정보로 바꿀 때 쓰는 수는?', '0과 1', ['1부터 9까지', '음수와 양수', '분수'], '디지털 정보는 0과 1(이진수)로 나타내요.']
        ])
      ],
      summary: ['기본량 7가지: 길이(m)·질량(kg)·시간(s)·전류(A)·온도(K)·물질량(mol)·광도(cd)', '유도량: 기본량의 조합 — 속력(m/s), 힘(N=kg·m/s²), 밀도(kg/m³)', '자연의 규모: 원자 $10^{-10}$ m ~ 사람 $10^{0}$ m ~ 지구 $10^{7}$ m ~ 은하 $10^{21}$ m', '측정: 최소 눈금의 1/10까지 어림 → 유효숫자', '디지털 정보: 아날로그 신호를 0과 1로 바꿔 저장·전송'] },

    /* ───────── 2. 우주 초기 원소와 스펙트럼 ───────── */
    { id: 's1-2', part: P2, t: '우주 초기의 원소와 스펙트럼', lead: '빅뱅 우주에서 생긴 수소·헬륨, 그리고 별빛으로 원소 찾기.',
      tool: { t: '별빛 스펙트럼 분석기', d: '원소의 선 스펙트럼을 겹쳐 별의 구성 원소 찾기', icon: 'spectrum', field: '우주와 원소' },
      words: [['빅뱅 우주론', '약 138억 년 전 한 점에서 팽창하며 식어 온 우주'], ['우주 배경 복사', '원자가 만들어진 약 38만 년 무렵 퍼져 나온 빛, 지금은 약 2.7 K'], ['선 스펙트럼', '원소마다 특정 파장에만 나타나는 밝은 선 (원소의 지문)'], ['흡수 스펙트럼', '연속 스펙트럼에 어두운 선이 나타난 것'], ['수소:헬륨 질량비', '우주 초기 약 3 : 1']],
      video: [
        { say: '약 138억 년 전, 우주는 아주 뜨겁고 작은 한 점에서 팽창을 시작했어요. 이것을 **빅뱅 우주론**이라고 해요. 팽창하면서 우주의 온도는 점점 내려갔어요.',
          run: S => { S.clear(); S.title('t', '빅뱅 — 팽창하며 식는 우주'); S.circ('p', 160, 300, 8, { fill: 'y' }); [60, 120, 190].forEach((r, i) => S.circ('c' + i, 160 + i * 230, 300, r * 0.55 + 20, { color: ['y', 'r', 'b'][i] })); S.txt('a', '뜨겁고 작다', 160, 430, { cls: 'small' }); S.txt('b', '팽창 · 냉각 →', 480, 430, { cls: 'small' }); S.txt('c', '지금 약 2.7 K', 780, 430, { cls: 'small' }); } },
        { say: '온도가 내려가며 쿼크가 모여 **양성자와 중성자**가 되고, 몇 분 뒤에는 **헬륨 원자핵**이 만들어졌어요. 약 38만 년 뒤에는 원자핵이 전자와 결합해 **원자**가 되었고, 이때 퍼진 빛이 **우주 배경 복사**예요.',
          run: S => { S.clear(); S.title('t', '원자가 만들어지기까지'); const st = [['쿼크', 'w'], ['양성자·중성자', 'b'], ['헬륨 원자핵', 'g'], ['원자 (H, He)', 'y']]; st.forEach(([n, c], i) => { S.rect('r' + i, 40 + i * 230, 220, 190, 80, { color: c, rx: 14 }); S.txt('n' + i, n, 135 + i * 230, 260, { color: c, size: 22 }); if (i) S.line('a' + i, i * 230 + 10, 260, i * 230 + 38, 260, { color: 'm', arrow: true }); }); S.txt('t2', '약 38만 년 → 빛이 자유롭게 퍼짐 = 우주 배경 복사', 480, 390, { color: 'y', size: 22 }); } },
        { say: '그래서 우주 초기에 만들어진 원소는 대부분 수소와 헬륨이에요. 질량비로 수소와 헬륨은 약 **3 대 1**이에요. 이 값은 실제 관측과 잘 맞아서 빅뱅 우주론의 증거가 돼요.',
          run: S => { S.clear(); S.title('t', '수소 : 헬륨 = 3 : 1 (질량비)'); S.rect('h', 180, 220, 450, 90, { fill: 'b', fo: .6 }); S.rect('he', 630, 220, 150, 90, { fill: 'y', fo: .7 }); S.txt('a', '수소 약 75 %', 405, 265, { size: 26 }); S.txt('b', '헬륨 25 %', 705, 265, { size: 20, color: '#1B1A12' }); S.txt('c', '빅뱅 우주론의 증거: 우주 배경 복사 · 수소와 헬륨의 질량비', 480, 400, { cls: 'small' }); } },
        { say: '빛을 프리즘으로 나누면 **스펙트럼**이 보여요. 무지개처럼 이어지면 연속 스펙트럼, 뜨거운 기체가 내는 밝은 선은 방출 스펙트럼, 차가운 기체를 지나며 어두운 선이 생기면 흡수 스펙트럼이에요.',
          run: S => { S.clear(); S.title('t', '스펙트럼 세 가지'); const g = 'linear-gradient'; void g; const cols = ['#7B3FE4', '#3E6BFF', '#18B3D9', '#36C25B', '#F2D43A', '#F28A2E', '#E8443A']; [0, 1, 2].forEach(r => { const y = 160 + r * 110; cols.forEach((c, i) => S.rect('s' + r + i, 300 + i * 70, y, 70, 60, { fill: r === 1 ? '#0B1A1C' : c, fo: r === 1 ? 1 : .85, color: r === 1 ? '#0B1A1C' : c, rx: 0, w: 0.5 })); }); [[390, '#3E6BFF'], [520, '#36C25B'], [690, '#E8443A']].forEach(([x, c], i) => { S.line('em' + i, x, 270, x, 330, { color: c, w: 7 }); S.line('ab' + i, x, 380, x, 440, { color: '#0B1A1C', w: 7 }); }); S.txt('a', '연속', 220, 190, { size: 22 }); S.txt('b', '방출', 220, 300, { size: 22 }); S.txt('c', '흡수', 220, 410, { size: 22 }); } },
        { say: '원소마다 선이 나타나는 위치가 정해져 있어서, 선 스펙트럼은 **원소의 지문**과 같아요. 별빛의 흡수선 위치를 원소의 방출선과 비교하면 별을 이루는 원소를 알 수 있어요.',
          run: S => { S.clear(); S.title('t', '선 스펙트럼 = 원소의 지문'); S.txt('h', '수소', 170, 200, { color: 'b' }); S.txt('st', '별빛', 170, 330, { color: 'y' }); S.rect('b1', 260, 170, 560, 60, { fill: '#0B1A1C', fo: 1, color: 'm', rx: 6 }); S.rect('b2', 260, 300, 560, 60, { fill: 'y', fo: .25, color: 'm', rx: 6 }); [410, 434, 486, 656].forEach((w, i) => { const x = 260 + ((w - 400) / 300) * 560; S.line('h' + i, x, 172, x, 228, { color: 'b', w: 5 }); S.line('s' + i, x, 302, x, 358, { color: '#0B1A1C', w: 5 }); S.line('d' + i, x, 232, x, 298, { color: 'm', w: 1, dash: '4 5' }); }); S.txt('c', '위치가 같다 → 별에 수소가 있다!', 540, 430, { color: 'y' }); } }
      ],
      lab: { intro: '별을 고르고, 원소 버튼을 눌러 그 원소의 방출선을 겹쳐 보세요. 별빛의 **어두운 흡수선과 위치가 모두 맞는** 원소가 그 별에 들어 있어요.',
        mount(A) {
          const LINES = { H: [410, 434, 486, 656], He: [447, 471, 492, 502, 588, 668], Na: [589], Li: [610, 671], Hg: [405, 436, 546, 579] };
          const NAME = { H: '수소', He: '헬륨', Na: '나트륨', Li: '리튬', Hg: '수은' };
          const STARS = { A: ['H', 'He'], B: ['H', 'Na'], C: ['He', 'Li'] };
          const s = svg(A, 640, 360), E = (t, a, p) => A.svgEl(t, a, p || s);
          const X = w => 30 + ((w - 400) / 300) * 580;
          const defs = E('defs', {}); defs.innerHTML = '<linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#7B3FE4"/><stop offset=".2" stop-color="#3E6BFF"/><stop offset=".35" stop-color="#18B3D9"/><stop offset=".5" stop-color="#36C25B"/><stop offset=".65" stop-color="#F2D43A"/><stop offset=".8" stop-color="#F28A2E"/><stop offset="1" stop-color="#E8443A"/></linearGradient>';
          text(A, s, 320, 40, '', { size: 18, bold: true }).id = 'stt';
          E('rect', { x: 30, y: 60, width: 580, height: 80, rx: 8, fill: 'url(#rb)' });
          const abs = E('g', {});
          E('rect', { x: 30, y: 200, width: 580, height: 80, rx: 8, fill: '#0B1A1C' });
          const emi = E('g', {});
          for (let w = 400; w <= 700; w += 50) { E('line', { x1: X(w), y1: 290, x2: X(w), y2: 298, class: 'lab-axis' }); text(A, s, X(w), 316, w + ' nm', { size: 11, fill: 'var(--muted)' }); }
          text(A, s, 320, 186, '켠 원소의 방출 스펙트럼', { size: 14, fill: 'var(--muted)' });
          let star = 'A'; const on = new Set(); const found = {};
          A.choice('별 고르기', [['A', '별 A'], ['B', '별 B'], ['C', '별 C']], 'A', v => { star = v; draw(); });
          const btn = {};
          Object.keys(LINES).forEach(k => { btn[k] = A.button(NAME[k] + ' ' + k, () => { on.has(k) ? on.delete(k) : on.add(k); btn[k].className = 'btn sm' + (on.has(k) ? ' pri' : ''); draw(); }); });
          function draw() {
            s.querySelector('#stt').textContent = `별 ${star}의 흡수 스펙트럼`;
            abs.innerHTML = ''; STARS[star].forEach(k => LINES[k].forEach(w => E('line', { x1: X(w), y1: 62, x2: X(w), y2: 138, stroke: '#0B1A1C', 'stroke-width': 4 }, abs)));
            emi.innerHTML = '';
            const pal = { H: '#7CC8FF', He: '#FFD35A', Na: '#FF9D45', Li: '#FF6B8A', Hg: '#8EE08B' };
            on.forEach(k => LINES[k].forEach(w => E('line', { x1: X(w), y1: 202, x2: X(w), y2: 278, stroke: pal[k], 'stroke-width': 4 }, emi)));
            const lines = new Set(STARS[star].flatMap(k => LINES[k]));
            const match = [...on].filter(k => LINES[k].every(w => lines.has(w)));
            const exact = on.size === STARS[star].length && match.length === on.size;
            if (exact) found[star] = 1;
            A.read(on.size ? A.M(match.length ? `흡수선과 모두 맞는 원소: **${match.map(k => NAME[k]).join(', ')}**` : '켠 원소 중 흡수선과 모두 맞는 것이 없어요') + (exact ? '<br>' + A.M(`별 ${star}의 구성 원소를 모두 찾았어요!`) : '') : A.M('원소 버튼을 눌러 방출선을 켜 보세요.'));
            A.setBar(A.M(`별 ${star}의 흡수선 개수: **${lines.size}개**`));
            A.check({ found: Object.keys(found).length, star, exact });
          }
          A.missions([
            { t: '별 A를 이루는 원소를 모두 찾아보세요. (맞는 원소만 켜기)', ok: s => s.exact && s.star === 'A' },
            { t: '별 B를 이루는 원소를 모두 찾아보세요.', ok: s => s.exact && s.star === 'B' },
            { t: '별 C까지 세 별을 모두 분석해 보세요.', ok: s => s.found >= 3 }
          ]);
          draw();
        } },
      gen: qs([
        ['빅뱅 우주론에서 우주의 크기와 온도는 시간이 지나며 어떻게 변했나요?', '크기는 커지고 온도는 낮아졌다', ['크기는 작아지고 온도는 높아졌다', '크기와 온도가 모두 커졌다', '변하지 않았다'], '우주는 팽창하면서 식었어요.'],
        ['우주 초기 수소와 헬륨의 질량비는 약 얼마인가요?', '3 : 1', ['1 : 1', '1 : 3', '10 : 1'], '수소 약 75 %, 헬륨 약 25 %예요.'],
        ['원자가 처음 만들어진 시기에 퍼져 나와 지금 관측되는 빛은?', '우주 배경 복사', ['태양풍', '감마선 폭발', '오로라'], '약 38만 년 무렵 빛이 자유롭게 퍼졌고, 지금 약 2.7 K의 복사로 관측돼요.'],
        ['차가운 기체를 지난 별빛에서 나타나는 스펙트럼은?', '흡수 스펙트럼', ['연속 스펙트럼', '방출 스펙트럼', '자외선 스펙트럼'], '기체가 특정 파장의 빛을 흡수해 어두운 선이 생겨요.'],
        ['별의 흡수선 위치가 수소의 방출선 위치와 같다면?', '별에 수소가 있다', ['별에 수소가 없다', '별이 매우 차갑다', '별이 멀어지고 있다'], '선 스펙트럼의 위치는 원소마다 정해져 있어요.'],
        ['빅뱅 우주론의 증거로 알맞은 것끼리 고른 것은?', '우주 배경 복사, 수소와 헬륨의 질량비', ['지구의 자전, 달의 위상', '판의 이동, 지진', '계절 변화, 밀물과 썰물'], '두 관측 결과가 빅뱅 이론의 예상과 잘 맞아요.']
      ]),
      summary: ['빅뱅 우주론: 약 138억 년 전 한 점에서 팽창 → 온도 낮아짐', '쿼크 → 양성자·중성자 → 헬륨 원자핵(빅뱅 몇 분 뒤) → 원자(약 38만 년 뒤)', '우주 배경 복사: 원자 형성 무렵 퍼진 빛, 지금 약 2.7 K', '우주 초기 원소: 수소 : 헬륨 ≈ 3 : 1 (질량비)', '스펙트럼: 연속 · 방출(밝은 선) · 흡수(어두운 선) — 선의 위치로 원소를 알아냄'] },

    /* ───────── 3. 원소의 주기성 ───────── */
    { id: 's1-3', part: P2, t: '원소의 주기성과 주기율표', lead: '전자 배치가 비슷하면 성질도 비슷해요.',
      tool: { t: '주기율표와 전자 배치', d: '원소를 눌러 전자 껍질·원자가 전자·주기와 족 확인', icon: 'table', field: '원소와 결합' },
      words: [['주기', '주기율표의 가로줄 = 전자 껍질 수'], ['족', '주기율표의 세로줄 = 원자가 전자 수가 같은 원소 모임'], ['원자가 전자', '가장 바깥 껍질의 전자, 화학 반응에 참여 (18족은 0)'], ['알칼리 금속', '1족 금속(Li, Na, K) — 물과 격렬히 반응'], ['할로젠', '17족(F, Cl) — 전자 1개를 얻어 음이온이 되기 쉬움'], ['비활성 기체', '18족 — 매우 안정해서 반응하지 않음']],
      video: [
        { say: '원자는 가운데 **원자핵**과 그 주위의 **전자**로 되어 있어요. 원자핵에는 양성자와 중성자가 있고, 양성자 수가 곧 **원자 번호**예요.',
          run: S => { S.clear(); S.title('t', '원자의 구조'); S.circ('n', 480, 290, 34, { fill: 'r', fo: .8 }); S.txt('nl', '원자핵', 480, 290, { size: 18, color: '#1B1A12' }); [90, 150].forEach((r, i) => S.circ('o' + i, 480, 290, r, { color: 'm', w: 2 })); [[570, 290], [390, 290], [480, 140], [330, 290], [630, 290], [480, 440]].forEach(([x, y], i) => S.circ('e' + i, x, y, 9, { fill: 'b' })); S.txt('a', '양성자 수 = 원자 번호', 790, 230, { color: 'y', size: 22 }); S.txt('b', '전자 (−)', 790, 300, { color: 'b', size: 22 }); } },
        { say: '전자는 껍질에 차례로 채워져요. 첫째 껍질에 2개, 둘째 껍질에 8개, 셋째 껍질에 8개까지예요. 예를 들어 나트륨은 11개의 전자가 2, 8, 1로 배치돼요.',
          run: S => { S.clear(); S.title('t', '전자 배치 — 나트륨(Na) 2, 8, 1'); S.circ('n', 480, 300, 26, { fill: 'r', fo: .8 }); S.txt('nl', '+11', 480, 300, { size: 16, color: '#1B1A12' }); const sh = [2, 8, 1]; sh.forEach((c, i) => { const r = 70 + i * 55; S.circ('o' + i, 480, 300, r, { color: 'm', w: 2 }); for (let k = 0; k < c; k++) { const a = (k / c) * Math.PI * 2 - Math.PI / 2; S.circ(`e${i}_${k}`, 480 + r * Math.cos(a), 300 + r * Math.sin(a), 8, { fill: i === 2 ? 'y' : 'b' }); } }); S.txt('v', '원자가 전자 1개', 790, 300, { color: 'y' }); } },
        { say: '가장 바깥 껍질의 전자를 **원자가 전자**라고 해요. 원자가 전자 수가 같으면 화학적 성질이 비슷해요. 그래서 주기율표에서 같은 세로줄, 곧 같은 **족**에 놓여요.',
          run: S => { S.clear(); S.title('t', '같은 족 = 원자가 전자 수가 같다'); [['Li', [2, 1]], ['Na', [2, 8, 1]], ['K', [2, 8, 8, 1]]].forEach(([n, sh], i) => { const x = 200 + i * 280; S.txt('n' + i, n, x, 160, { color: 'y', size: 30 }); S.txt('s' + i, sh.join(', '), x, 220, { size: 24 }); S.rect('r' + i, x - 40, 250, 80, 60, { color: 'y', rx: 12 }); S.txt('v' + i, '1', x, 280, { color: 'y', size: 30 }); }); S.txt('c', '원자가 전자 1개 → 1족 (알칼리 금속)', 480, 400, { color: 'b' }); } },
        { say: '주기율표의 가로줄은 **주기**로, 전자 껍질의 수와 같아요. 세로줄은 **족**이에요. 1족은 알칼리 금속, 17족은 할로젠, 18족은 비활성 기체예요.',
          run: S => { S.clear(); S.title('t', '주기율표 읽기'); const cells = [[1, 1], [1, 18], [2, 1], [2, 2], [2, 13], [2, 14], [2, 15], [2, 16], [2, 17], [2, 18], [3, 1], [3, 2], [3, 13], [3, 14], [3, 15], [3, 16], [3, 17], [3, 18], [4, 1], [4, 2]]; cells.forEach(([p, g], i) => { const c = g === 1 ? 'r' : g === 17 ? 'g' : g === 18 ? 'p' : 'm'; S.rect('c' + i, 110 + (g - 1) * 42, 130 + (p - 1) * 62, 38, 56, { color: c, fill: c, fo: .25, rx: 6 }); S.label('l' + i, window.SCI_EL.EL[i][0], 129 + (g - 1) * 42, 165 + (p - 1) * 62, { big: true }); }); S.txt('a', '1족 알칼리 금속', 230, 430, { color: 'r', size: 20 }); S.txt('b', '17족 할로젠', 520, 430, { color: 'g', size: 20 }); S.txt('c', '18족 비활성 기체', 780, 430, { color: 'p', size: 20 }); } },
        { say: '알칼리 금속은 전자 1개를 잃기 쉬워 물과 격렬하게 반응하고, 할로젠은 전자 1개를 얻기 쉬워요. 비활성 기체는 바깥 껍질이 꽉 차 있어 거의 반응하지 않아요.',
          run: S => { S.clear(); S.title('t', '족마다 비슷한 성질'); S.txt('a', '1족: 전자 1개를 잃기 쉬움 → 양이온', 480, 200, { color: 'r' }); S.txt('b', '17족: 전자 1개를 얻기 쉬움 → 음이온', 480, 290, { color: 'g' }); S.txt('c', '18족: 바깥 껍질이 가득 → 안정, 반응 안 함', 480, 380, { color: 'p' }); } }
      ],
      lab: { intro: '주기율표의 원소를 눌러 보세요. 오른쪽에 전자 껍질 그림과 원자가 전자, 주기와 족이 나타나요.',
        mount(A) {
          const s = svg(A, 660, 430), E = (t, a, p) => A.svgEl(t, a, p || s);
          const cells = E('g', {}), atom = E('g', {});
          let pick = 11; const clicked = new Set();
          const COLOR = g => (g === 1 ? 'var(--t3)' : g === 2 ? 'var(--gold)' : g === 17 ? 'var(--ok)' : g === 18 ? 'var(--t1)' : 'var(--t2)');
          EL.forEach(([sym, nm, p, g], i) => {
            const x = 12 + (g - 1) * 35.5, y = 14 + (p - 1) * 44;
            const gr = E('g', { style: 'cursor:pointer' }, cells);
            E('rect', { x, y, width: 33, height: 40, rx: 6, fill: COLOR(g), 'fill-opacity': .18, stroke: COLOR(g), 'stroke-width': 1.5, 'data-z': i + 1 }, gr);
            text(A, gr, x + 16.5, y + 13, i + 1, { size: 9, fill: 'var(--muted)' });
            text(A, gr, x + 16.5, y + 31, sym, { size: 14, bold: true });
            gr.onclick = () => { pick = i + 1; clicked.add(pick); draw(); };
          });
          text(A, s, 330, 200, '원소를 눌러요 ↑', { size: 12, fill: 'var(--muted)' });
          function draw() {
            $$rect();
            atom.innerHTML = '';
            const z = pick, sh = shells(z), cx = 330, cy = 320;
            E('circle', { cx, cy, r: 18, fill: 'var(--bad)', 'fill-opacity': .85 }, atom);
            text(A, atom, cx, cy + 5, '+' + z, { size: 12, bold: true, fill: '#fff' });
            sh.forEach((c, i) => {
              const r = 38 + i * 26;
              E('circle', { cx, cy, r, fill: 'none', stroke: 'var(--faint)', 'stroke-width': 1.5 }, atom);
              for (let k = 0; k < c; k++) { const a = (k / c) * Math.PI * 2 - Math.PI / 2; E('circle', { cx: cx + r * Math.cos(a), cy: cy + r * Math.sin(a), r: 6, fill: i === sh.length - 1 ? 'var(--t3)' : 'var(--t2)' }, atom); }
            });
            const [sym, nm, p, g] = EL[z - 1];
            text(A, atom, 80, 290, sym, { size: 44, bold: true, fill: COLOR(g) });
            text(A, atom, 80, 322, nm, { size: 16, bold: true });
            text(A, atom, 570, 290, `${p}주기 ${g}족`, { size: 18, bold: true });
            text(A, atom, 570, 318, metal(z), { size: 15, fill: 'var(--muted)' });
            const v = valence(z);
            A.read(A.M(`**${nm}(${sym})** · 원자 번호 ${z} · 전자 배치 **${sh.join(', ')}**`) + '<br>' + A.M(`원자가 전자 **${v}개** · 전자 껍질 ${sh.length}개 → ${p}주기`));
            A.setBar(A.M(g === 1 && z > 1 ? '1족 알칼리 금속: 전자 1개를 잃고 $+1$ 이온이 되기 쉬워요' : g === 17 ? '17족 할로젠: 전자 1개를 얻어 $-1$ 이온이 되기 쉬워요' : g === 18 ? '18족 비활성 기체: 바깥 껍질이 꽉 차서 안정해요' : '주황 점이 원자가 전자예요'));
            A.check({ z, clicked });
          }
          function $$rect() { cells.querySelectorAll('rect').forEach(r => r.setAttribute('stroke-width', +r.dataset.z === pick ? 4 : 1.5)); }
          A.missions([
            { t: '원자가 전자가 7개인 3주기 원소를 찾아보세요.', ok: s => s.z === 17 },
            { t: '전자 껍질이 2개인 비활성 기체를 찾아보세요.', ok: s => s.z === 10 },
            { t: '알칼리 금속(1족 금속) 3가지를 모두 눌러 보세요.', ok: s => [3, 11, 19].every(z => s.clicked.has(z)) },
            { t: '전자 배치가 2, 8, 2인 원소를 찾아보세요.', ok: s => s.z === 12 }
          ]);
          draw();
        } },
      gen: [
        R => { const z = R.int(3, 20), sh = shells(z).join(', '); const w = [shells(z + 1).join(', '), shells(Math.max(1, z - 1)).join(', '), shells(z).slice().reverse().join(', ')]; return R.mc(sh, w, `전자는 2, 8, 8개 순서로 채워져요.`, `${EL[z - 1][1]}(${EL[z - 1][0]}, 원자 번호 ${z})의 전자 배치는?`); },
        R => { const z = R.int(3, 20); return R.mc(String(valence(z)), [String((valence(z) + 1) % 9), String(shells(z).length), String(valence(z) + 2)], `가장 바깥 껍질의 전자 수(18족은 0)예요. 전자 배치 ${shells(z).join(', ')}`, `${EL[z - 1][1]}(${EL[z - 1][0]})의 원자가 전자 수는?`); },
        R => { const z = R.int(3, 20); return R.mc(EL[z - 1][2] + '주기', [(EL[z - 1][2] % 4 + 1) + '주기', (EL[z - 1][2] + 1) + '주기'].filter(x => x !== EL[z - 1][2] + '주기').concat(['5주기']), '주기 = 전자 껍질 수예요.', `${EL[z - 1][1]}(${EL[z - 1][0]})는 몇 주기 원소일까요?`); },
        ...qs([
          ['물과 격렬하게 반응하는 1족 금속 원소의 무리는?', '알칼리 금속', ['할로젠', '비활성 기체', '전이 금속'], 'Li, Na, K 등이 알칼리 금속이에요.'],
          ['주기율표에서 같은 족 원소들이 같은 것은?', '원자가 전자 수', ['전자 껍질 수', '원자 번호', '질량'], '같은 족은 원자가 전자 수가 같아 성질이 비슷해요.'],
          ['거의 반응하지 않는 18족 원소의 무리는?', '비활성 기체', ['할로젠', '알칼리 금속', '알칼리 토금속'], '바깥 껍질이 꽉 차서 안정해요.']
        ])
      ],
      summary: ['원자 = 원자핵(양성자 + 중성자) + 전자, 원자 번호 = 양성자 수', '전자 배치: 첫째 껍질 2개 → 둘째 8개 → 셋째 8개', '원자가 전자: 가장 바깥 껍질 전자 (18족은 0) → 화학적 성질 결정', '주기 = 전자 껍질 수 (가로), 족 = 원자가 전자 수가 같은 무리 (세로)', '1족 알칼리 금속(전자 잃기 쉬움), 17족 할로젠(전자 얻기 쉬움), 18족 비활성 기체(안정)'] },

    /* ───────── 4. 화학 결합 ───────── */
    { id: 's1-4', part: P2, t: '이온 결합과 공유 결합', lead: '원자들은 비활성 기체처럼 안정해지려고 결합해요.',
      tool: { t: '이온 화합물 만들기', d: '양이온과 음이온 개수를 맞춰 전하의 합이 0인 화학식 만들기', icon: 'bond', field: '원소와 결합' },
      words: [['옥텟 규칙', '바깥 껍질에 전자 8개(He는 2개)를 채워 안정해지려는 경향'], ['양이온', '전자를 잃어 (+) 전하를 띤 입자 (예: Na⁺)'], ['음이온', '전자를 얻어 (−) 전하를 띤 입자 (예: Cl⁻)'], ['이온 결합', '양이온과 음이온 사이의 정전기적 인력 (금속 + 비금속)'], ['공유 결합', '비금속 원자끼리 전자쌍을 함께 나눠 갖는 결합']],
      video: [
        { say: '비활성 기체는 가장 바깥 껍질이 전자로 꽉 차 있어서 안정해요. 다른 원자들도 전자를 잃거나 얻거나 나눠 가져서 비활성 기체와 같은 전자 배치가 되려고 해요. 이것을 **옥텟 규칙**이라고 해요.',
          run: S => { S.clear(); S.title('t', '안정해지고 싶은 원자 — 옥텟 규칙'); S.txt('a', 'Ne: 2, 8 (꽉 참) → 안정', 480, 190, { color: 'p' }); S.txt('b', 'Na: 2, 8, 1 → 1개를 잃으면 2, 8', 480, 280, { color: 'r' }); S.txt('c', 'Cl: 2, 8, 7 → 1개를 얻으면 2, 8, 8', 480, 370, { color: 'g' }); } },
        { say: '나트륨은 전자 1개를 잃어 **양이온** $\\mathrm{Na^+}$이 되고, 염소는 그 전자를 얻어 **음이온** $\\mathrm{Cl^-}$이 돼요.',
          run: S => { S.clear(); S.title('t', '이온이 되는 과정'); S.circ('na', 280, 280, 70, { color: 'r' }); S.txt('nl', 'Na', 280, 280, { color: 'r', size: 34 }); S.circ('cl', 680, 280, 90, { color: 'g' }); S.txt('cl2', 'Cl', 680, 280, { color: 'g', size: 34 }); S.circ('e', 370, 230, 10, { fill: 'y' }); S.path('m', 'M380 225 Q480 150 590 220', { color: 'y', arrow: true }); S.tex('a', '\\mathrm{Na \\to Na^+ + e^-}', 280, 420, { size: 30, color: 'r' }); S.tex('b', '\\mathrm{Cl + e^- \\to Cl^-}', 680, 420, { size: 30, color: 'g' }); } },
        { say: '양이온과 음이온은 서로 끌어당겨요. 이 정전기적 인력으로 생긴 결합이 **이온 결합**이에요. 화합물 전체는 양전하와 음전하의 합이 0이 되게 결합해요. 마그네슘 이온과 염화 이온이면 $\\mathrm{MgCl_2}$가 돼요.',
          run: S => { S.clear(); S.title('t', '이온 결합 — 전하의 합 = 0'); S.circ('m', 480, 270, 50, { fill: 'r', fo: .5 }); S.tex('ml', '\\mathrm{Mg^{2+}}', 480, 270, { size: 28 }); S.circ('c1', 330, 270, 45, { fill: 'g', fo: .5 }); S.tex('c1l', '\\mathrm{Cl^-}', 330, 270, { size: 26 }); S.circ('c2', 630, 270, 45, { fill: 'g', fo: .5 }); S.tex('c2l', '\\mathrm{Cl^-}', 630, 270, { size: 26 }); S.tex('f', '(+2) + 2\\times(-1) = 0 \\ \\Rightarrow\\ \\mathrm{MgCl_2}', 480, 410, { size: 34, color: 'y' }); } },
        { say: '비금속 원자끼리는 전자를 주고받는 대신 **전자쌍을 함께 나눠** 가져요. 이것이 **공유 결합**이에요. 물 분자 $\\mathrm{H_2O}$에서 산소는 수소 2개와 전자쌍을 하나씩 공유해요.',
          run: S => { S.clear(); S.title('t', '공유 결합 — 전자쌍 나누기'); S.circ('o', 480, 260, 70, { color: 'r' }); S.txt('ol', 'O', 480, 260, { color: 'r', size: 34 }); S.circ('h1', 350, 360, 45, { color: 'b' }); S.txt('h1l', 'H', 350, 360, { color: 'b', size: 28 }); S.circ('h2', 610, 360, 45, { color: 'b' }); S.txt('h2l', 'H', 610, 360, { color: 'b', size: 28 }); [[405, 310], [418, 322], [555, 310], [542, 322]].forEach(([x, y], i) => S.circ('e' + i, x, y, 7, { fill: 'y' })); S.txt('c', '겹친 곳의 전자 2개 = 공유 전자쌍', 480, 460, { cls: 'small' }); } },
        { say: '이온 결합 물질은 고체에서는 전기가 안 통하지만 물에 녹이면 이온이 움직여 전기가 통해요. 설탕 같은 공유 결합 물질은 물에 녹아도 이온이 없어서 전기가 통하지 않아요.',
          run: S => { S.clear(); S.title('t', '물에 녹였을 때 전기가 통할까?'); S.rect('a', 140, 180, 280, 200, { color: 'b', rx: 16 }); S.rect('b', 540, 180, 280, 200, { color: 'b', rx: 16 }); S.txt('al', '소금물 (NaCl)', 280, 150); S.txt('bl', '설탕물', 680, 150); S.txt('ay', '💡 통한다', 280, 280, { color: 'y' }); S.txt('by', '✕ 안 통한다', 680, 280, { color: 'm' }); S.txt('c', '이온이 움직일 수 있어야 전류가 흘러요', 480, 440, { cls: 'small' }); } }
      ],
      lab: { intro: '양이온과 음이온을 고르고 개수를 바꿔 보세요. 전하의 합이 **0**이 될 때 이온 화합물이 완성돼요.',
        mount(A) {
          const CAT = { Na: ['Na', 1, '나트륨'], K: ['K', 1, '칼륨'], Mg: ['Mg', 2, '마그네슘'], Ca: ['Ca', 2, '칼슘'], Al: ['Al', 3, '알루미늄'] };
          const AN = { Cl: ['Cl', 1, '염화'], F: ['F', 1, '플루오린화'], O: ['O', 2, '산화'], S: ['S', 2, '황화'] };
          const s = svg(A, 620, 380), g = A.svgEl('g', {}, s);
          let c = 'Na', a = 'Cl', nc = 1, na = 1; const made = new Set();
          A.choice('양이온', Object.keys(CAT).map(k => [k, `$\\mathrm{${k}^{${CAT[k][1] > 1 ? CAT[k][1] : ''}+}}$`]), c, v => { c = v; draw(); });
          A.choice('음이온', Object.keys(AN).map(k => [k, `$\\mathrm{${k}^{${AN[k][1] > 1 ? AN[k][1] : ''}-}}$`]), a, v => { a = v; draw(); });
          A.slider('양이온 개수', 1, 4, 1, nc, v => { nc = v; draw(); });
          A.slider('음이온 개수', 1, 4, 1, na, v => { na = v; draw(); });
          function ion(x, y, r, col, lab) { A.svgEl('circle', { cx: x, cy: y, r, fill: col, 'fill-opacity': .25, stroke: col, 'stroke-width': 2.5 }, g); text(A, g, x, y + 6, lab, { size: 16, bold: true }); }
          function draw() {
            g.innerHTML = '';
            const qc = CAT[c][1], qa = AN[a][1], tot = nc * qc - na * qa;
            for (let i = 0; i < nc; i++) ion(90 + i * 70, 120, 30, 'var(--t3)', c + (qc > 1 ? qc : '') + '+');
            for (let i = 0; i < na; i++) ion(90 + i * 80, 250, 36, 'var(--ok)', a + (qa > 1 ? qa : '') + '−');
            text(A, g, 470, 120, `(+${qc}) × ${nc} = +${nc * qc}`, { size: 18, bold: true, fill: 'var(--t3)' });
            text(A, g, 470, 250, `(−${qa}) × ${na} = −${na * qa}`, { size: 18, bold: true, fill: 'var(--ok)' });
            text(A, g, 310, 345, tot === 0 ? '전하의 합 = 0 ✓' : `전하의 합 = ${tot > 0 ? '+' : ''}${tot}`, { size: 22, bold: true, fill: tot === 0 ? 'var(--ok)' : 'var(--bad)' });
            const G = (x, y) => { while (y) [x, y] = [y, x % y]; return x; };
            const simp = G(nc, na) === 1;
            const f = `\\mathrm{${c}${nc > 1 ? '_' + nc : ''}${a}${na > 1 ? '_' + na : ''}}`;
            if (tot === 0 && simp) made.add(c + a);
            A.read(tot === 0 ? A.M(simp ? `완성! **$${f}$** (${AN[a][2]} ${CAT[c][2]})` : `전하는 맞지만 가장 간단한 정수비로 줄여 보세요`) : A.M(tot > 0 ? '양전하가 더 많아요. 음이온을 늘리거나 양이온을 줄여요.' : '음전하가 더 많아요. 양이온을 늘리거나 음이온을 줄여요.'));
            A.setBar(A.M(`양이온 : 음이온 = ${nc} : ${na}`));
            A.check({ made, tot });
          }
          A.missions([
            { t: '염화 나트륨 $\\mathrm{NaCl}$을 만들어 보세요.', ok: s => s.made.has('NaCl') },
            { t: '염화 마그네슘 $\\mathrm{MgCl_2}$를 만들어 보세요.', ok: s => s.made.has('MgCl') },
            { t: '산화 알루미늄 $\\mathrm{Al_2O_3}$를 만들어 보세요.', ok: s => s.made.has('AlO') },
            { t: '서로 다른 이온 화합물을 5가지 만들어 보세요.', ok: s => s.made.size >= 5 }
          ]);
          draw();
        } },
      gen: [
        R => {
          const C = [['Na', 1], ['K', 1], ['Mg', 2], ['Ca', 2], ['Al', 3]], N = [['Cl', 1], ['O', 2], ['F', 1], ['S', 2]];
          const [c, qc] = R.pick(C), [a, qa] = R.pick(N);
          const G = (x, y) => { while (y) [x, y] = [y, x % y]; return x; }, l = qc * qa / G(qc, qa), nc = l / qc, na = l / qa;
          const f = (x, y) => `$\\mathrm{${c}${x > 1 ? '_' + x : ''}${a}${y > 1 ? '_' + y : ''}}$`;
          return R.mc(f(nc, na), [f(na, nc), f(1, 1), f(nc + 1, na), f(nc, na + 1)], `$(+${qc})\\times${nc} + (-${qa})\\times${na} = 0$`, `$\\mathrm{${c}^{${qc > 1 ? qc : ''}+}}$과 $\\mathrm{${a}^{${qa > 1 ? qa : ''}-}}$이 만드는 화합물의 화학식은?`);
        },
        ...qs([
          ['나트륨 원자가 전자 1개를 잃으면?', '$\\mathrm{Na^+}$ 양이온이 된다', ['$\\mathrm{Na^-}$ 음이온이 된다', '비활성 기체가 된다', '원자 번호가 바뀐다'], '전자를 잃으면 (+) 전하를 띠어요.'],
          ['다음 중 공유 결합 물질은?', '물 ($\\mathrm{H_2O}$)', ['염화 나트륨 ($\\mathrm{NaCl}$)', '산화 칼슘 ($\\mathrm{CaO}$)', '염화 마그네슘 ($\\mathrm{MgCl_2}$)'], '비금속(H, O)끼리 전자쌍을 공유해요.'],
          ['고체 상태에서는 전기가 안 통하지만 수용액에서는 통하는 물질은?', '염화 나트륨', ['설탕', '에탄올', '포도당'], '물에 녹으면 이온이 움직일 수 있어요.'],
          ['이온 결합이 잘 생기는 원소의 조합은?', '금속 + 비금속', ['비금속 + 비금속', '금속 + 금속', '비활성 기체 + 비금속'], '금속은 전자를 잃고 비금속은 전자를 얻어요.']
        ])
      ],
      summary: ['옥텟 규칙: 비활성 기체처럼 바깥 껍질 전자 8개(He는 2개)로 안정해지려 함', '금속 원자 → 전자 잃음 → 양이온 / 비금속 원자 → 전자 얻음 → 음이온', '이온 결합: 양이온 + 음이온의 정전기적 인력, 전하의 합 0 (예: $\\mathrm{NaCl}$, $\\mathrm{MgCl_2}$)', '공유 결합: 비금속끼리 전자쌍 공유 (예: $\\mathrm{H_2O}$, $\\mathrm{CO_2}$)', '이온 결합 물질: 수용액·액체에서 전기 통함 / 공유 결합 물질(설탕): 통하지 않음'] },

    /* ───────── 5. 지구시스템과 판구조론 ───────── */
    { id: 's1-5', part: P3, t: '지구시스템과 판 구조론', lead: '움직이는 판의 경계에서 지진과 화산이 생겨요.',
      tool: { t: '판의 경계 시뮬레이터', d: '판을 벌리고 모으고 미끄러뜨려 해령·해구·습곡 산맥 만들기', icon: 'plate', field: '지구시스템' },
      words: [['지구시스템', '지권·수권·기권·생물권·외권이 서로 영향을 주고받는 체계'], ['판', '지각과 맨틀 윗부분으로 된 단단한 암석권 조각'], ['발산형 경계', '판이 멀어지는 곳 — 해령, 열곡대'], ['수렴형 경계', '판이 모이는 곳 — 해구, 습곡 산맥, 화산'], ['보존형 경계', '판이 어긋나는 곳 — 변환 단층, 화산 없음']],
      video: [
        { say: '지구는 **지권, 수권, 기권, 생물권, 외권**이 서로 물질과 에너지를 주고받는 하나의 시스템이에요. 예를 들어 화산이 분출하면 기권에 화산재가 퍼지고 기후가 바뀌어요.',
          run: S => { S.clear(); S.title('t', '지구시스템의 구성 요소'); [['지권', 'r', 200, 200], ['수권', 'b', 480, 160], ['기권', 'w', 760, 200], ['생물권', 'g', 300, 380], ['외권', 'p', 660, 380]].forEach(([n, c, x, y], i) => { S.circ('c' + i, x, y, 62, { color: c, fill: c, fo: .15 }); S.txt('n' + i, n, x, y, { color: c }); }); S.txt('m', '⇄ 물질과 에너지를 주고받아요', 480, 280, { cls: 'small' }); } },
        { say: '지구의 겉은 여러 개의 단단한 **판**으로 나뉘어 있고, 판은 맨틀 대류 등에 의해 1년에 몇 cm씩 움직여요. 판과 판이 만나는 **경계**에서 지진과 화산이 많이 일어나요.',
          run: S => { S.clear(); S.title('t', '판과 맨틀 대류'); S.rect('l1', 80, 180, 380, 50, { fill: 'm', fo: .5 }); S.rect('l2', 500, 180, 380, 50, { fill: 'm', fo: .5 }); S.path('c1', 'M460 420 C300 420 200 380 200 320 S320 250 460 260', { color: 'r', arrow: true }); S.path('c2', 'M500 420 C660 420 760 380 760 320 S640 250 500 260', { color: 'r', arrow: true }); S.line('a1', 300, 160, 200, 160, { color: 'y', arrow: true }); S.line('a2', 660, 160, 760, 160, { color: 'y', arrow: true }); S.txt('m', '맨틀', 480, 360, { color: 'r' }); } },
        { say: '판이 서로 멀어지는 **발산형 경계**에서는 맨틀 물질이 올라와 새 해양 지각이 생겨요. 바다에서는 **해령**, 대륙에서는 **열곡대**가 만들어져요.',
          run: S => { S.clear(); S.title('t', '발산형 경계 — 해령'); S.rect('w', 60, 150, 840, 80, { fill: 'b', fo: .25, color: 'b' }); S.path('r', 'M60 300 L380 290 L440 250 L480 230 L520 250 L580 290 L900 300', { color: 'w' }); S.line('a1', 380, 340, 220, 340, { color: 'y', arrow: true }); S.line('a2', 580, 340, 740, 340, { color: 'y', arrow: true }); S.path('m', 'M480 460 L480 260', { color: 'r', arrow: true }); S.txt('l', '해령 (새 지각 생성)', 480, 200, { color: 'y' }); } },
        { say: '판이 모이는 **수렴형 경계**에서 무거운 해양판이 대륙판 아래로 들어가면 깊은 **해구**와 화산이 생기고, 대륙판끼리 부딪치면 히말라야 같은 **습곡 산맥**이 만들어져요.',
          run: S => { S.clear(); S.title('t', '수렴형 경계 — 해구와 산맥'); S.path('o', 'M60 260 L420 270 L520 420', { color: 'b', w: 6 }); S.path('c', 'M440 260 L600 200 L700 230 L900 230', { color: 'r', w: 6 }); S.path('v', 'M590 200 L620 140 L650 210', { color: 'y' }); S.txt('a', '해구', 430, 320, { color: 'b' }); S.txt('b', '화산', 620, 120, { color: 'y' }); S.line('ar', 220, 230, 330, 233, { color: 'w', arrow: true }); S.txt('c', '대륙 + 대륙 충돌 → 습곡 산맥 (히말라야)', 480, 470, { cls: 'small' }); } },
        { say: '판이 서로 어긋나며 미끄러지는 **보존형 경계**에는 **변환 단층**이 생겨요. 지각이 생기거나 사라지지 않아서 화산은 거의 없지만 지진은 자주 일어나요.',
          run: S => { S.clear(); S.title('t', '보존형 경계 — 변환 단층'); S.rect('a', 200, 160, 280, 260, { fill: 'm', fo: .35 }); S.rect('b', 480, 160, 280, 260, { fill: 'm', fo: .2 }); S.line('f', 480, 140, 480, 440, { color: 'r', w: 5 }); S.line('u', 340, 380, 340, 200, { color: 'y', arrow: true }); S.line('d', 620, 200, 620, 380, { color: 'y', arrow: true }); S.txt('c', '지진 ○ · 화산 ✕', 480, 470, { color: 'y' }); } }
      ],
      lab: { intro: '경계의 종류를 고르고 시간을 흐르게 해 보세요. 판이 움직이면서 경계에 어떤 지형이 생기는지 단면으로 보여 줘요.',
        mount(A) {
          const s = svg(A, 640, 380), g = A.svgEl('g', {}, s);
          let kind = 'div', t = 0; const done = new Set();
          A.choice('경계', [['div', '발산형'], ['sub', '수렴형 (해양–대륙)'], ['col', '수렴형 (대륙–대륙)'], ['tra', '보존형']], kind, v => { kind = v; draw(); });
          A.slider('흐른 시간 (백만 년)', 0, 10, 1, t, v => { t = v; draw(); });
          const P = (d, f, st) => A.svgEl('path', Object.assign({ d, fill: f || 'none', stroke: st || 'none', 'stroke-width': 2 }), g);
          function quake(n, x0, w, y0, h) { for (let i = 0; i < n; i++) A.svgEl('circle', { cx: x0 + ((i * 37) % w), cy: y0 + ((i * 53) % h), r: 4, fill: 'var(--bad)' }, g); }
          function draw() {
            g.innerHTML = '';
            const k = t / 10;
            P('M0 120 H640 V0 H0z', 'var(--t2-soft)');
            let feat = '', quakes = 0, volc = false;
            if (kind === 'div') {
              const w = 20 + k * 120;
              P(`M0 ${190} L${320 - w} ${190} L320 ${150 - k * 20} L${320 + w} 190 L640 190 V280 H0z`, '#8E9AAF');
              P(`M${320 - w} 190 L320 ${150 - k * 20} L${320 + w} 190 V280 H${320 - w}z`, '#5A6B85');
              P('M320 380 L320 220', 'none', 'var(--bad)');
              A.svgEl('path', { d: 'M300 230 L320 205 L340 230', fill: 'none', stroke: 'var(--bad)', 'stroke-width': 3 }, g);
              feat = t ? '해령 — 마그마가 올라와 새 해양 지각이 생겨요' : ''; quakes = t ? 4 : 0; quake(quakes, 300, 40, 200, 40); volc = t > 0;
            } else if (kind === 'sub') {
              P(`M0 170 L${260} 185 L${300 + k * 40} ${240 + k * 90} L${250 + k * 40} ${250 + k * 90} L220 210 L0 210z`, '#5A6B85');
              P(`M300 140 L${420} ${140 - k * 60} L${460} 130 L640 120 V250 L300 250z`, '#B88A5A');
              P(`M285 175 L300 ${200 + k * 20} L315 175`, 'var(--t2-soft)');
              if (t > 2) { P(`M405 ${140 - k * 60} L425 ${100 - k * 70} L445 ${140 - k * 60}z`, 'var(--bad)'); volc = true; }
              feat = t ? '해구와 화산 — 해양판이 대륙판 아래로 섭입해요' : ''; quakes = Math.round(k * 10); quake(quakes, 270, 150, 190, 120);
            } else if (kind === 'col') {
              const h = k * 130;
              P(`M0 150 L${250 + k * 20} 150 L320 ${150 - h} L${390 - k * 20} 150 L640 150 V270 H0z`, '#B88A5A');
              P(`M250 150 Q320 ${150 - h * .7} 390 150`, 'none', '#7A5532');
              feat = t ? '습곡 산맥 — 대륙끼리 부딪쳐 높이 솟아요 (예: 히말라야)' : ''; quakes = Math.round(k * 8); quake(quakes, 260, 120, 150, 90);
            } else {
              P('M0 150 H640 V270 H0z', '#8E9AAF');
              A.svgEl('line', { x1: 320, y1: 140, x2: 320, y2: 280, stroke: 'var(--bad)', 'stroke-width': 4 }, g);
              const off = k * 120;
              text(A, g, 160, 220 - off / 2, '▲ 판 A', { size: 16, bold: true }); text(A, g, 480, 220 + off / 2, '▼ 판 B', { size: 16, bold: true });
              feat = t ? '변환 단층 — 판이 어긋나며 지진이 자주 일어나요' : ''; quakes = t ? 6 : 0; quake(quakes, 305, 30, 160, 110);
            }
            text(A, g, 320, 350, feat || '시간을 흘려 보세요 →', { size: 16, bold: true, fill: 'var(--ink)' });
            if (t >= 5) done.add(kind);
            A.read(A.M(`지진 ${quakes ? '**많음**' : '없음'} · 화산 ${volc ? '**있음**' : '거의 없음'}`) + '<br>' + A.M({ div: '판이 **멀어져요** → 지각 생성', sub: '판이 **모여요** → 지각 소멸', col: '판이 **모여요** → 대륙이 두꺼워짐', tra: '판이 **어긋나요** → 생성·소멸 없음' }[kind]));
            A.setBar(A.M(`${t}백만 년 동안 1년에 약 5 cm씩 → 약 ${t * 50} km 이동`));
            A.check({ done, kind, t, volc });
          }
          A.missions([
            { t: '발산형 경계에서 해령이 생기게 해 보세요. (500만 년 이상)', ok: s => s.done.has('div') },
            { t: '해구와 화산이 생기는 경계를 만들어 보세요.', ok: s => s.done.has('sub') },
            { t: '히말라야 같은 습곡 산맥을 만들어 보세요.', ok: s => s.done.has('col') },
            { t: '화산은 없고 지진만 있는 경계를 찾아보세요.', ok: s => s.done.has('tra') }
          ]);
          draw();
        } },
      gen: qs([
        ['해령이 만들어지는 판의 경계는?', '발산형 경계', ['수렴형 경계', '보존형 경계', '판의 한가운데'], '판이 멀어지며 맨틀 물질이 올라와요.'],
        ['히말라야산맥이 만들어진 까닭은?', '대륙판과 대륙판이 충돌했다', ['해양판이 갈라졌다', '판이 어긋나 미끄러졌다', '운석이 충돌했다'], '인도 대륙이 유라시아 대륙과 부딪쳤어요.'],
        ['화산 활동이 거의 없고 지진만 자주 일어나는 경계는?', '보존형 경계', ['발산형 경계', '해양–대륙 수렴형 경계', '해령'], '지각의 생성·소멸이 없는 변환 단층이에요.'],
        ['해구가 만들어지는 곳은?', '해양판이 다른 판 아래로 섭입하는 곳', ['판이 서로 멀어지는 곳', '판이 어긋나는 곳', '대륙의 한가운데'], '밀도가 큰 해양판이 아래로 들어가요.'],
        ['화산재가 퍼져 햇빛을 가리는 것은 어떤 상호작용인가요?', '지권 → 기권', ['수권 → 생물권', '외권 → 수권', '생물권 → 지권'], '화산(지권)이 대기(기권)에 영향을 줘요.'],
        ['지구시스템의 구성 요소가 아닌 것은?', '전자권', ['지권', '수권', '생물권'], '지권·수권·기권·생물권·외권이에요.']
      ]),
      summary: ['지구시스템: 지권·수권·기권·생물권·외권이 물질과 에너지를 주고받음', '판: 지각 + 맨틀 윗부분(암석권), 맨틀 대류 등으로 1년에 수 cm 이동', '발산형 경계: 판이 멀어짐 → 해령·열곡대, 새 지각 생성', '수렴형 경계: 섭입(해구·화산) 또는 충돌(습곡 산맥)', '보존형 경계: 변환 단층, 지진 ○ 화산 ✕'] }
  ];
})();
