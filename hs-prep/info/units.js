/* 정보 — 자료와 정보 / 알고리즘과 프로그래밍 */
(function () {
  const { qs, board, div, esc, svg, text, clamp, shuffle } = window.SK;
  const P1 = 'Ⅰ. 자료와 정보', P2 = 'Ⅱ. 문제 해결과 프로그래밍';
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  window.INF1 = [
    /* ───────── 1. 2진수 카드 ───────── */
    { id: 'in-1', part: P1, t: '2진수와 비트', lead: '컴퓨터는 0과 1만 알아요. 점 카드 다섯 장으로 0~31을 만들어요.',
      tool: { t: '2진수 점 카드', d: '16·8·4·2·1 점 카드를 뒤집어 목표 숫자를 만들고 2진수로 읽기', icon: 'bits', field: '자료의 표현' },
      words: [['비트(bit)', '0 또는 1 하나를 나타내는 가장 작은 정보 단위'], ['바이트(byte)', '8비트를 묶은 단위'], ['2진법', '0과 1 두 숫자로 수를 나타내는 방법, 자리값이 2배씩 커짐'], ['디지털', '정보를 0과 1 같은 끊어진 값으로 나타내는 방식'], ['자리값', '숫자가 놓인 위치가 나타내는 크기 (1, 2, 4, 8, 16 …)']],
      video: [
        { say: '컴퓨터 안에는 전기가 흐르면 **1**, 흐르지 않으면 **0**인 아주 작은 스위치가 수없이 많아요. 0이나 1 하나를 **비트**라고 해요.',
          run: S => { S.clear(); S.title('t', '비트 = 0 또는 1'); S.txt('a', '💡', 330, 280, { size: 90 }); S.txt('b', '1', 330, 400, { size: 50, color: 'y' }); S.txt('c', '🌑', 630, 280, { size: 90 }); S.txt('d', '0', 630, 400, { size: 50, color: 'm' }); } },
        { say: '2진법에서는 자리값이 오른쪽부터 **1, 2, 4, 8, 16**으로 두 배씩 커져요. 점 카드에 이 수만큼 점을 그려 두면 이해하기 쉬워요.',
          run: S => { S.clear(); S.title('t', '자리값이 2배씩'); [16, 8, 4, 2, 1].forEach((v, i) => { S.rect('r' + i, 110 + i * 150, 200, 120, 150, { color: 'y', rx: 12 }); S.txt('v' + i, String(v), 170 + i * 150, 290, { size: 44, color: 'y' }); }); } },
        { say: '13을 만들어 볼까요? 8 + 4 + 1 = 13이에요. 쓰는 카드는 **1**, 뒤집는 카드는 **0**으로 쓰면 **01101**이 돼요.',
          run: S => { S.clear(); S.title('t', '13 = 01101₍₂₎'); [16, 8, 4, 2, 1].forEach((v, i) => { const on = [0, 1, 1, 0, 1][i]; S.rect('r' + i, 110 + i * 150, 180, 120, 150, { color: on ? 'y' : 'm', fill: on ? 'y' : undefined, fo: .2, rx: 12 }); S.txt('v' + i, on ? String(v) : '', 170 + i * 150, 270, { size: 40, color: 'y' }); S.txt('b' + i, String(on), 170 + i * 150, 390, { size: 44, color: on ? 'y' : 'm' }); }); S.txt('s', '8 + 4 + 1 = 13', 480, 460, { size: 28, color: 'g' }); } },
        { say: '비트 5개로는 0부터 31까지 **32가지**, 8비트 곧 **1바이트**로는 256가지를 나타낼 수 있어요. n비트면 2의 n제곱 가지예요.',
          run: S => { S.clear(); S.title('t', 'n비트 → 2ⁿ가지'); S.txt('a', '5비트 → 2⁵ = 32가지', 480, 230, { size: 34, color: 'y' }); S.txt('b', '8비트 = 1바이트 → 256가지', 480, 320, { size: 34, color: 'g' }); } }
      ],
      lab: { intro: '카드를 눌러 **앞(1)/뒤(0)**를 바꾸세요. 보이는 점을 모두 더하면 그 수가 돼요. **목표 숫자**를 만들면 다음 문제가 나와요.',
        mount(A) {
          const V = [16, 8, 4, 2, 1], on = [0, 0, 0, 0, 0];
          let target = 13, solved = 0, streak = 0, made31 = false, made13 = false;
          const B = board(A);
          const goal = div(B, 'gk-card big'), row = div(B, 'gk-row'), out = div(B, 'gk-card');
          row.style.justifyContent = 'center';
          const cards = V.map((v, i) => {
            const c = div(row, 'gk-bit');
            c.onclick = () => { on[i] ^= 1; A.sfx('tick'); draw(); };
            return c;
          });
          A.button('새 목표', () => { target = ri(1, 31); draw(); });
          A.button('모두 뒤집기', () => { on.fill(0); draw(); });
          function dots(n) { let s = ''; for (let k = 0; k < n; k++) s += '<i></i>'; return `<div class="gk-dots n${n}">${s}</div>`; }
          function draw() {
            const val = on.reduce((a, b, i) => a + b * V[i], 0);
            cards.forEach((c, i) => { c.className = 'gk-bit' + (on[i] ? ' on' : ''); c.innerHTML = on[i] ? dots(V[i]) + `<span>${V[i]}</span>` : '<span class="back">?</span>'; });
            const bin = on.join('');
            goal.innerHTML = `목표 <b>${target}</b> &nbsp;·&nbsp; 지금 <b>${val}</b>`;
            out.innerHTML = `2진수 <b style="font-size:26px;letter-spacing:6px">${bin}</b><sub>(2)</sub> = ${on.map((b, i) => b ? V[i] : null).filter(x => x).join(' + ') || '0'} = <b>${val}</b>`;
            if (val === 31) made31 = true;
            if (val === 13) made13 = true;
            if (val === target) { solved++; A.sfx('ok'); goal.classList.add('ok'); setTimeout(() => goal.classList.remove('ok'), 600); let t; do t = ri(1, 31); while (t === target); target = t; goal.innerHTML = `정답! 다음 목표 <b>${target}</b>`; }
            A.read(A.M(`맞힌 목표 **${solved}**개`));
            A.setBar(A.M('자리값 16 · 8 · 4 · 2 · 1 — 앞면은 1, 뒷면은 0'));
            A.check({ solved, made31, made13 });
          }
          A.missions([
            { t: '13을 만들어 2진수로 읽어 보세요.', ok: s => s.made13 },
            { t: '카드 다섯 장으로 만들 수 있는 가장 큰 수를 만드세요.', ok: s => s.made31 },
            { t: '목표 숫자를 다섯 개 맞히세요.', ok: s => s.solved >= 5 }
          ]);
          draw();
        } },
      gen: qs([
        ['10진수 13을 2진수로 나타내면?', '1101', ['1011', '1110', '1001'], '8 + 4 + 1 = 13이에요.'],
        ['2진수 10110을 10진수로 나타내면?', '22', ['20', '26', '11'], '16 + 4 + 2 = 22예요.'],
        ['1바이트는 몇 비트인가요?', '8비트', ['2비트', '4비트', '16비트'], '8비트 = 1바이트예요.'],
        ['비트 5개로 나타낼 수 있는 서로 다른 값의 개수는?', '32가지', ['5가지', '10가지', '25가지'], '2⁵ = 32예요.'],
        ['컴퓨터가 2진법을 쓰는 까닭으로 알맞은 것은?', '전기 신호의 켜짐·꺼짐 두 상태로 나타내기 쉬워서', ['10진법보다 숫자가 짧아서', '사람이 읽기 쉬워서', '소리를 낼 수 있어서'], '두 상태만 구분하면 돼요.'],
        ['2진수에서 오른쪽부터 넷째 자리의 자리값은?', '8', ['4', '16', '3'], '1, 2, 4, 8 …이에요.']
      ]),
      summary: ['비트: 0 또는 1, 8비트 = 1바이트', '2진법 자리값: 1, 2, 4, 8, 16 … (2배씩)', 'n비트로 2ⁿ가지 표현 (5비트 32가지, 8비트 256가지)'] },

    /* ───────── 2. RGB와 픽셀 ───────── */
    { id: 'in-2', part: P1, t: '색과 이미지의 디지털 표현', lead: '빛의 삼원색 R·G·B를 섞어 화면의 모든 색을 만들어요.',
      tool: { t: 'RGB 색 섞기 실험실', d: '빨강·초록·파랑 값을 섞어 목표 색을 맞히고, 픽셀 수로 이미지 용량 계산하기', icon: 'rgb', field: '자료의 표현' },
      words: [['픽셀(화소)', '디지털 이미지를 이루는 가장 작은 점'], ['RGB', '빛의 삼원색 빨강(R)·초록(G)·파랑(B)을 섞어 색을 나타내는 방식'], ['해상도', '이미지를 이루는 픽셀의 수 (가로 × 세로)'], ['색상 깊이', '픽셀 하나의 색을 나타내는 비트 수 (트루컬러 24비트)'], ['16진수 색 코드', '#RRGGBB 형태로 색을 적는 방법']],
      video: [
        { say: '화면을 아주 크게 확대하면 작은 네모 점들이 보여요. 이것이 **픽셀**이에요. 이미지는 픽셀이 모인 거예요.',
          run: S => { S.clear(); S.title('t', '픽셀'); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { const c = (x - 2.5) ** 2 + (y - 2.5) ** 2 < 6 ? 'y' : 'b'; S.rect('p' + x + y, 300 + x * 60, 130 + y * 55, 56, 51, { color: c, fill: c, fo: .7 }); } } },
        { say: '픽셀 하나에는 빨강(R), 초록(G), 파랑(B) 빛이 있어요. 각각 **0~255**의 세기로 섞어요. 셋 다 255면 흰색, 셋 다 0이면 검은색이에요.',
          run: S => { S.clear(); S.title('t', '빛의 삼원색'); S.circ('r', 400, 250, 110, { color: 'r', fill: 'r', fo: .5 }); S.circ('g', 560, 250, 110, { color: 'g', fill: 'g', fo: .5 }); S.circ('b', 480, 380, 110, { color: 'b', fill: 'b', fo: .5 }); S.txt('w', '흰색', 480, 300, { size: 24 }); } },
        { say: 'R·G·B가 각각 8비트이므로 픽셀 하나는 **24비트 = 3바이트**예요. 가로 100, 세로 100 픽셀 이미지는 100 × 100 × 3 = **30,000바이트**가 필요해요.',
          run: S => { S.clear(); S.title('t', '이미지 용량'); S.txt('a', '가로 × 세로 × 3바이트', 480, 230, { size: 34, color: 'y' }); S.txt('b', '100 × 100 × 3 = 30 000 B', 480, 320, { size: 32, color: 'g' }); } }
      ],
      lab: { intro: '슬라이더로 R·G·B를 섞어 **목표 색**에 가깝게 만드세요. 아래에서는 해상도를 바꿔 **이미지 용량**이 어떻게 변하는지 보세요.',
        mount(A) {
          const T = [['노랑', [255, 220, 0]], ['보라', [140, 40, 200]], ['주황', [255, 130, 20]], ['하늘', [90, 190, 255]], ['분홍', [255, 120, 180]], ['청록', [0, 160, 150]]];
          let rgb = [128, 128, 128], ti = 0, hits = new Set(), W = 100, H = 100, pureYellow = false, gray = false;
          const sl = ['R (빨강)', 'G (초록)', 'B (파랑)'].map((n, i) => A.slider(n, 0, 255, 1, rgb[i], v => { rgb[i] = v; draw(); }));
          A.button('다음 목표 색', () => { ti = (ti + 1) % T.length; draw(); });
          A.slider('이미지 가로 (픽셀)', 10, 1920, 10, W, v => { W = v; draw(); });
          A.slider('이미지 세로 (픽셀)', 10, 1080, 10, H, v => { H = v; draw(); });
          const B = board(A);
          const sw = div(B, 'gk-row'), info = div(B, 'gk-card'), px = div(B, 'gk-card');
          const hex = c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
          function draw() {
            const [n, t] = T[ti];
            const d = Math.sqrt(t.reduce((a, v, i) => a + (v - rgb[i]) ** 2, 0));
            const sc = Math.max(0, Math.round(100 - d / 2.2));
            if (d <= 40) { if (!hits.has(ti)) A.sfx('ok'); hits.add(ti); }
            if (rgb[0] === 255 && rgb[1] === 255 && rgb[2] === 0) pureYellow = true;
            if (rgb[0] === rgb[1] && rgb[1] === rgb[2] && rgb[0] > 30 && rgb[0] < 225) gray = true;
            sw.innerHTML = `<div class="gk-sw" style="background:rgb(${t})"><span>목표: ${n}</span></div><div class="gk-sw" style="background:rgb(${rgb})"><span>내 색 ${hex(rgb)}</span></div>`;
            info.innerHTML = `닮은 정도 <b>${sc}%</b> ${d <= 40 ? '✅ 성공!' : ''}<br>R ${rgb[0]} · G ${rgb[1]} · B ${rgb[2]} &nbsp;→&nbsp; 2진수 R <code>${rgb[0].toString(2).padStart(8, '0')}</code>`;
            const bytes = W * H * 3;
            const kb = bytes / 1024, mb = kb / 1024;
            px.innerHTML = `이미지 ${W} × ${H} = <b>${(W * H).toLocaleString()}</b> 픽셀 × 3바이트 = <b>${bytes.toLocaleString()} B</b> ≈ <b>${mb >= 1 ? mb.toFixed(2) + ' MB' : kb.toFixed(1) + ' KB'}</b>`;
            A.read(A.M(`맞힌 목표 색 **${hits.size} / ${T.length}**`));
            A.setBar(A.M('픽셀 하나 = R·G·B 각 8비트 = **24비트(3바이트)**'));
            A.check({ hits: hits.size, pureYellow, gray, fhd: W === 1920 && H === 1080 });
          }
          A.missions([
            { t: 'R 255, G 255, B 0으로 노란색을 만들어 보세요.', ok: s => s.pureYellow },
            { t: 'R = G = B로 회색을 만들어 보세요 (검정·흰색 말고).', ok: s => s.gray },
            { t: '목표 색 세 가지를 맞히세요.', ok: s => s.hits >= 3 },
            { t: '풀 HD(1920 × 1080) 이미지 용량을 확인하세요.', ok: s => s.fhd }
          ]);
          draw();
        } },
      gen: qs([
        ['디지털 이미지를 이루는 가장 작은 점은?', '픽셀', ['비트', '바이트', '벡터'], '화소라고도 해요.'],
        ['RGB가 모두 255이면 어떤 색인가요?', '흰색', ['검은색', '회색', '빨간색'], '빛을 모두 섞으면 흰색이에요.'],
        ['R 255, G 0, B 0은 어떤 색인가요?', '빨간색', ['초록색', '파란색', '노란색'], '빨강만 켜졌어요.'],
        ['트루컬러에서 픽셀 하나에 쓰는 비트 수는?', '24비트', ['8비트', '16비트', '32바이트'], 'R·G·B 각 8비트예요.'],
        ['가로 10, 세로 10 픽셀의 트루컬러 이미지 용량은?', '300바이트', ['100바이트', '30바이트', '3000바이트'], '10 × 10 × 3 = 300이에요.'],
        ['빨강과 초록 빛을 같은 세기로 섞으면?', '노란색', ['보라색', '청록색', '검은색'], '빛의 혼합이에요.']
      ]),
      summary: ['이미지 = 픽셀(화소)의 모임', 'RGB 각 0~255(8비트), 모두 255 흰색 · 모두 0 검은색', '용량 = 가로 × 세로 × 3바이트 (24비트 트루컬러)'] },

    /* ───────── 3. 카이사르 암호 ───────── */
    { id: 'in-6', part: P1, t: '암호화와 정보 보호', lead: '글자를 몇 칸씩 밀어 비밀 메시지를 만들고, 열쇠를 찾아 풀어요.',
      tool: { t: '카이사르 암호 바퀴', d: '열쇠(이동 칸 수)로 글자를 밀어 암호를 만들고, 모든 열쇠를 시도해 비밀 메시지 풀기', icon: 'lock', field: '정보 보호' },
      words: [['평문', '암호화하기 전의 원래 메시지'], ['암호문', '평문을 알아볼 수 없게 바꾼 메시지'], ['암호화', '평문을 암호문으로 바꾸는 과정'], ['복호화', '암호문을 평문으로 되돌리는 과정'], ['키(열쇠)', '암호화·복호화에 쓰는 비밀 값'], ['무차별 대입', '가능한 모든 키를 차례로 시도하는 공격']],
      video: [
        { say: '로마의 카이사르는 편지를 보낼 때 알파벳을 **3칸씩 밀어** 썼다고 해요. A는 D가 되고, B는 E가 돼요. 이것이 **카이사르 암호**예요.',
          run: S => { S.clear(); S.title('t', '카이사르 암호'); 'ABCDEFG'.split('').forEach((c, i) => { S.txt('p' + i, c, 200 + i * 90, 220, { size: 40, color: 'w' }); S.line('a' + i, 200 + i * 90, 240, 200 + i * 90, 300, { color: 'y', w: 2, arrow: 1 }); S.txt('c' + i, 'DEFGHIJ'[i], 200 + i * 90, 350, { size: 40, color: 'y' }); }); S.txt('k', '키 = 3', 480, 440, { size: 30, color: 'g' }); } },
        { say: '원래 글을 **평문**, 바꾼 글을 **암호문**, 밀어 주는 칸 수를 **키**라고 해요. 받은 사람은 키만큼 거꾸로 밀어 **복호화**해요.',
          run: S => { S.clear(); S.title('t', '평문 → 암호문'); S.txt('a', 'HELLO', 220, 290, { size: 48 }); S.line('ar', 340, 280, 600, 280, { color: 'y', w: 3, arrow: 1 }); S.txt('k', '키 3', 470, 250, { size: 24, color: 'y' }); S.txt('b', 'KHOOR', 740, 290, { size: 48, color: 'y' }); } },
        { say: '그런데 영어 알파벳은 26개라 키도 25가지뿐이에요. 하나씩 다 해 보면 금방 풀려요. 이것을 **무차별 대입 공격**이라 해요. 그래서 오늘날에는 훨씬 복잡한 암호와 긴 비밀번호를 써요.',
          run: S => { S.clear(); S.title('t', '무차별 대입'); for (let k = 1; k <= 6; k++) S.txt('k' + k, `키 ${k}: ${'KHOOR'.split('').map(c => String.fromCharCode((c.charCodeAt(0) - 65 - k + 26) % 26 + 65)).join('')}`, 480, 140 + k * 50, { size: 28, color: k === 3 ? 'g' : 'w' }); } }
      ],
      lab: { intro: '모드를 고르고 **키** 슬라이더를 움직여 보세요. **해독 모드**에서는 비밀 메시지가 뜻이 통하는 영어가 될 때까지 키를 바꿔 보세요.',
        mount(A) {
          const SEC = [['I LOVE CODING', 7], ['MEET AT THE LIBRARY', 11], ['KEEP YOUR PASSWORD SAFE', 19]];
          const sh = (s, k) => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 260) % 26 + 65));
          let mode = 'enc', key = 3, plain = 'HELLO', si = 0, solved = new Set(), tries = new Set(), hello = false;
          A.choice('모드', [['enc', '🔒 암호 만들기'], ['dec', '🔓 비밀 메시지 해독']], mode, v => { mode = v; draw(); });
          const ks = A.slider('키 (밀 칸 수)', 0, 25, 1, key, v => { key = v; if (mode === 'dec') tries.add(v); draw(); });
          A.button('다음 비밀 메시지', () => { si = (si + 1) % SEC.length; key = 0; ks.set(0); tries.clear(); draw(); });
          const B = board(A);
          const inp = document.createElement('input'); inp.className = 'gk-input'; inp.value = plain; inp.maxLength = 40; inp.placeholder = '영어 평문을 입력';
          inp.addEventListener('input', () => { plain = inp.value.toUpperCase().replace(/[^A-Z ]/g, ''); draw(); });
          const inWrap = div(B, 'gk-card'); inWrap.appendChild(inp);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 150', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const out = div(B, 'gk-card big');
          function draw() {
            inWrap.style.display = mode === 'enc' ? '' : 'none';
            g.innerHTML = '';
            for (let i = 0; i < 26; i++) {
              const x = 14 + i * 19.0;
              text(A, g, x, 40, String.fromCharCode(65 + i), { size: 14, bold: true });
              text(A, g, x, 110, String.fromCharCode(65 + (i + key) % 26), { size: 14, bold: true, fill: 'var(--t4)' });
              A.svgEl('line', { x1: x, y1: 48, x2: x, y2: 94, stroke: 'var(--line)' }, g);
            }
            text(A, g, 260, 18, mode === 'enc' ? '평문 글자' : '암호문 → 위로 읽기', { size: 12, fill: 'var(--muted)' });
            text(A, g, 260, 140, `아래 줄 = ${key}칸 민 알파벳`, { size: 12, fill: 'var(--t4)' });
            if (mode === 'enc') {
              const c = sh(plain, key);
              if (plain.trim() === 'HELLO' && key === 3 && c === 'KHOOR') hello = true;
              out.innerHTML = `평문 <b>${esc(plain) || '…'}</b><br>암호문 <b style="color:var(--t4);letter-spacing:2px">${esc(c) || '…'}</b>`;
            } else {
              const [p, k] = SEC[si], c = sh(p, k), d = sh(c, -key);
              if (d === p) { if (!solved.has(si)) A.sfx('win'); solved.add(si); }
              out.innerHTML = `비밀 메시지 ${si + 1}: <b style="color:var(--t4);letter-spacing:2px">${c}</b><br>키 ${key}로 풀면 → <b>${d}</b> ${d === p ? '✅' : ''}<br><small>시도한 키 ${tries.size}개 / 25</small>`;
            }
            A.read(A.M(`해독한 비밀 메시지 **${solved.size} / ${SEC.length}**`));
            A.setBar(A.M('암호화: 키만큼 **앞으로** · 복호화: 키만큼 **뒤로** · 키가 25가지뿐이라 무차별 대입에 약해요'));
            A.check({ hello, solved: solved.size });
          }
          A.missions([
            { t: 'HELLO를 키 3으로 암호화해 KHOOR를 만드세요.', ok: s => s.hello },
            { t: '비밀 메시지 하나를 해독하세요.', ok: s => s.solved >= 1 },
            { t: '비밀 메시지 세 개를 모두 해독하세요.', ok: s => s.solved >= 3 }
          ]);
          draw();
        } },
      gen: qs([
        ['암호화하기 전의 원래 메시지는?', '평문', ['암호문', '키', '해시'], '누구나 읽을 수 있는 글이에요.'],
        ['카이사르 암호에서 키 3으로 A를 암호화하면?', 'D', ['C', 'B', 'X'], 'A → B → C → D예요.'],
        ['암호문 KHOOR를 키 3으로 복호화하면?', 'HELLO', ['NKRRU', 'WORLD', 'HAPPY'], '3칸씩 거꾸로 밀어요.'],
        ['가능한 모든 키를 차례로 시도하는 공격은?', '무차별 대입 공격', ['피싱', '스니핑', '랜섬웨어'], '키가 적으면 쉽게 뚫려요.'],
        ['카이사르 암호가 오늘날 안전하지 않은 까닭은?', '가능한 키가 25가지뿐이라서', ['글자가 너무 많아서', '숫자를 쓸 수 없어서', '키가 없어서'], '금방 다 시도할 수 있어요.'],
        ['안전한 비밀번호로 가장 알맞은 것은?', '영문·숫자·기호를 섞은 긴 비밀번호', ['생일 6자리', '1234', '내 이름'], '경우의 수가 많을수록 안전해요.']
      ]),
      summary: ['평문 → (암호화, 키) → 암호문 → (복호화) → 평문', '카이사르 암호: 알파벳을 키만큼 밀기, 키는 25가지', '무차별 대입 공격 → 길고 복잡한 키·비밀번호가 안전'] }
  ];

  window.INF2 = [
    /* ───────── 4. 정렬 ───────── */
    { id: 'in-3', part: P2, t: '정렬 알고리즘', lead: '막대를 키 순서로 세워요. 방법에 따라 비교 횟수가 달라요.',
      tool: { t: '정렬 시각화', d: '선택·버블·삽입 정렬을 한 단계씩 실행하며 비교·교환 횟수 비교, 직접 손으로 정렬하기', icon: 'sort', field: '알고리즘' },
      words: [['알고리즘', '문제를 해결하는 명확한 절차'], ['정렬', '자료를 일정한 순서대로 나열하는 것'], ['선택 정렬', '남은 것 중 가장 작은 값을 골라 앞으로 보내기를 반복'], ['버블 정렬', '이웃한 두 값을 비교해 큰 값을 뒤로 보내기를 반복'], ['삽입 정렬', '값을 하나씩 꺼내 이미 정렬된 부분의 알맞은 자리에 끼워 넣기']],
      video: [
        { say: '**알고리즘**은 문제를 푸는 순서예요. 키가 다른 친구들을 작은 순서대로 세우는 것도 알고리즘이 필요해요. 이것을 **정렬**이라고 해요.',
          run: S => { S.clear(); S.title('t', '정렬'); [5, 2, 8, 3, 6, 1].forEach((v, i) => S.rect('r' + i, 220 + i * 90, 420 - v * 30, 70, v * 30, { color: 'y', fill: 'y', fo: .5, rx: 6 })); } },
        { say: '**선택 정렬**은 남은 것 중 가장 작은 값을 찾아 맨 앞과 바꾸는 일을 반복해요. **버블 정렬**은 이웃끼리 비교해서 큰 값을 뒤로 보내요. 거품이 떠오르듯이요.',
          run: S => { S.clear(); S.title('t', '선택 정렬 · 버블 정렬'); [5, 2, 8, 3].forEach((v, i) => S.rect('a' + i, 120 + i * 70, 300 - v * 22, 54, v * 22, { color: i === 1 ? 'g' : 'y', fill: i === 1 ? 'g' : 'y', fo: .5, rx: 5 })); S.txt('l1', '가장 작은 값 찾기', 230, 360, { size: 20, color: 'g' }); [5, 2, 8, 3].forEach((v, i) => S.rect('b' + i, 560 + i * 70, 300 - v * 22, 54, v * 22, { color: i < 2 ? 'r' : 'y', fill: i < 2 ? 'r' : 'y', fo: .5, rx: 5 })); S.txt('l2', '이웃끼리 비교', 670, 360, { size: 20, color: 'r' }); } },
        { say: '**삽입 정렬**은 카드를 한 장씩 집어 이미 정렬된 카드 사이 알맞은 곳에 끼워 넣는 방식이에요. 거의 정렬된 자료에서는 아주 빨라요.',
          run: S => { S.clear(); S.title('t', '삽입 정렬'); [1, 3, 5, 8].forEach((v, i) => S.rect('a' + i, 200 + i * 90, 380 - v * 25, 70, v * 25, { color: 'g', fill: 'g', fo: .4, rx: 6 })); S.rect('n', 650, 380 - 4 * 25, 70, 100, { color: 'y', fill: 'y', fo: .7, rx: 6 }); S.path('ar', 'M685 260 C640 180 420 180 380 250', { color: 'y', w: 3, arrow: 1 }); } },
        { say: '같은 자료라도 알고리즘마다 **비교 횟수**가 달라요. 자료가 많아질수록 이 차이가 엄청 커져서 좋은 알고리즘을 고르는 것이 중요해요.',
          run: S => { S.clear(); S.title('t', '효율 비교'); S.txt('a', '자료 n개 → 비교 약 n²/2번 (세 정렬 모두 최악일 때)', 480, 250, { size: 26, color: 'y' }); S.txt('b', 'n = 1000 → 약 50만 번!', 480, 330, { size: 30, color: 'r' }); } }
      ],
      lab: { intro: '알고리즘을 고르고 **한 단계** 또는 **자동 실행**을 눌러 보세요. 노란 막대는 비교 중, 초록은 제자리를 찾은 막대예요. **손으로 정렬**에서는 막대 두 개를 눌러 바꿔요.',
        mount(A) {
          let base = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]), arr, algo = 'sel', it, cur = { hi: [], done: new Set() }, cmp = 0, swp = 0, timer = 0, sel = -1, finished = {}, hand = false, handMoves = 0;
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 300', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const stat = div(B, 'gk-card');
          A.choice('알고리즘', [['sel', '선택 정렬'], ['bub', '버블 정렬'], ['ins', '삽입 정렬'], ['hand', '✋ 손으로']], algo, v => { algo = v; reset(); });
          A.button('한 단계', () => step(), true);
          A.button('자동 실행', () => { clearInterval(timer); timer = setInterval(() => { if (!step()) clearInterval(timer); }, 260); });
          A.button('새로 섞기', () => { base = shuffle(base); reset(); });
          function* selGen(a) { const n = a.length; for (let i = 0; i < n - 1; i++) { let m = i; for (let j = i + 1; j < n; j++) { cmp++; yield { hi: [m, j], fix: i }; if (a[j] < a[m]) m = j; } if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; swp++; } yield { hi: [i], fixed: i }; } yield { fixed: n - 1 }; }
          function* bubGen(a) { const n = a.length; for (let i = 0; i < n - 1; i++) { let any = false; for (let j = 0; j < n - 1 - i; j++) { cmp++; yield { hi: [j, j + 1] }; if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swp++; any = true; yield { hi: [j, j + 1] }; } } yield { fixed: n - 1 - i }; if (!any) { for (let k = 0; k < n - 1 - i; k++) yield { fixed: k }; return; } } yield { fixed: 0 }; }
          function* insGen(a) { const n = a.length; for (let i = 1; i < n; i++) { let j = i; while (j > 0) { cmp++; yield { hi: [j - 1, j] }; if (a[j - 1] > a[j]) { [a[j - 1], a[j]] = [a[j], a[j - 1]]; swp++; j--; yield { hi: [j] }; } else break; } } for (let k = 0; k < n; k++) yield { fixed: k }; }
          function reset() {
            clearInterval(timer); arr = base.slice(); cmp = 0; swp = 0; sel = -1; handMoves = 0; cur = { hi: [], done: new Set() };
            hand = algo === 'hand';
            it = hand ? null : ({ sel: selGen, bub: bubGen, ins: insGen })[algo](arr);
            draw();
          }
          function step() {
            if (!it) return false;
            const r = it.next();
            if (r.done) { cur.hi = []; arr.forEach((_, i) => cur.done.add(i)); finished[algo] = { cmp, swp }; A.sfx('win'); it = null; draw(); return false; }
            cur.hi = r.value.hi || []; if (r.value.fixed != null) cur.done.add(r.value.fixed);
            A.sfx('tick'); draw(); return true;
          }
          function draw() {
            g.innerHTML = '';
            const sorted = arr.every((v, i) => !i || arr[i - 1] <= v);
            arr.forEach((v, i) => {
              const x = 20 + i * 49, h = v * 24, on = cur.hi.includes(i), dn = cur.done.has(i) || (hand && sorted);
              const r = A.svgEl('rect', { x, y: 270 - h, width: 40, height: h, rx: 6, fill: sel === i ? 'var(--t4)' : on ? 'var(--t1)' : dn ? 'var(--ok)' : 'var(--t2)', style: hand ? 'cursor:pointer' : '' }, g);
              text(A, g, x + 20, 290, String(v), { size: 14, bold: true });
              if (hand) r.addEventListener('click', () => { if (sel < 0) sel = i; else { if (sel !== i) { [arr[sel], arr[i]] = [arr[i], arr[sel]]; handMoves++; A.sfx('tick'); } sel = -1; } if (arr.every((v, k) => !k || arr[k - 1] <= v) && !finished.hand) { finished.hand = { cmp: 0, swp: handMoves }; A.sfx('win'); } draw(); });
            });
            const rows = [['sel', '선택'], ['bub', '버블'], ['ins', '삽입']].map(([k, n]) => finished[k] ? `${n}: 비교 <b>${finished[k].cmp}</b> · 교환 <b>${finished[k].swp}</b>` : `${n}: —`).join('<br>');
            stat.innerHTML = hand ? `손으로 바꾼 횟수 <b>${handMoves}</b> ${sorted ? '✅ 정렬 완료!' : ''}` : `지금 비교 <b>${cmp}</b>번 · 교환 <b>${swp}</b>번<br><small>${rows}</small>`;
            A.read(A.M(hand ? '막대 두 개를 차례로 누르면 자리가 바뀌어요. 적은 횟수로 정렬해 보세요.' : ({ sel: '**선택 정렬**: 가장 작은 값을 찾아 앞으로', bub: '**버블 정렬**: 이웃끼리 비교해 큰 값을 뒤로', ins: '**삽입 정렬**: 앞의 정렬된 부분에 끼워 넣기' })[algo]));
            A.setBar(A.M('같은 자료라도 알고리즘마다 **비교 횟수**가 달라요'));
            A.check({ fin: Object.keys(finished).filter(k => k !== 'hand').length, hand: finished.hand, handGood: finished.hand && finished.hand.swp <= 9 });
          }
          A.missions([
            { t: '정렬 알고리즘 하나를 끝까지 실행하세요.', ok: s => s.fin >= 1 },
            { t: '같은 자료로 세 알고리즘을 모두 실행해 비교 횟수를 비교하세요.', ok: s => s.fin >= 3 },
            { t: '손으로 9번 이하 교환해 정렬해 보세요 (선택 정렬처럼!).', ok: s => s.handGood }
          ]);
          reset();
          return { destroy() { clearInterval(timer); } };
        } },
      gen: qs([
        ['문제를 해결하는 명확하고 유한한 절차는?', '알고리즘', ['프로그램 언어', '자료', '하드웨어'], '순서가 분명해야 해요.'],
        ['이웃한 두 값을 비교해 큰 값을 뒤로 보내는 정렬은?', '버블 정렬', ['선택 정렬', '삽입 정렬', '이진 탐색'], '거품처럼 떠올라요.'],
        ['남은 값 중 가장 작은 값을 골라 앞으로 보내는 정렬은?', '선택 정렬', ['버블 정렬', '삽입 정렬', '순차 탐색'], '최솟값을 선택해요.'],
        ['[3, 1, 2]를 선택 정렬할 때 첫 교환 뒤의 결과는?', '[1, 3, 2]', ['[1, 2, 3]', '[3, 2, 1]', '[2, 1, 3]'], '가장 작은 1과 맨 앞 3을 바꿔요.'],
        ['거의 정렬된 자료에서 특히 빠른 정렬은?', '삽입 정렬', ['선택 정렬', '모든 정렬이 같다', '무작위 정렬'], '끼워 넣을 일이 거의 없어요.'],
        ['알고리즘의 효율을 비교할 때 주로 세는 것은?', '비교·교환 횟수', ['코드의 줄 수', '변수 이름 길이', '화면 색깔'], '연산 횟수로 비교해요.']
      ]),
      summary: ['알고리즘: 문제 해결의 명확한 절차', '선택(최솟값 골라 앞으로) · 버블(이웃 비교, 큰 값 뒤로) · 삽입(정렬된 부분에 끼우기)', '효율 = 비교·교환 횟수, 자료가 많을수록 차이가 커짐'] },

    /* ───────── 5. 이진 탐색 ───────── */
    { id: 'in-4', part: P2, t: '탐색 알고리즘: 순차 탐색과 이진 탐색', lead: '1~100 중 숨은 수를 7번 안에 찾을 수 있을까요?',
      tool: { t: '업다운 이진 탐색', d: '숨은 수를 업·다운 힌트로 찾으며 가운데를 고르는 이진 탐색 익히기', icon: 'search', field: '알고리즘' },
      words: [['탐색', '여러 자료 중 원하는 값을 찾는 것'], ['순차 탐색', '처음부터 하나씩 차례로 확인하는 방법'], ['이진 탐색', '정렬된 자료에서 가운데 값과 비교해 범위를 절반씩 줄이는 방법'], ['로그', '2를 몇 번 곱해야 n이 되는지 (log₂100 ≈ 7)']],
      video: [
        { say: '1부터 100 중 친구가 생각한 수를 맞혀요. 1, 2, 3… 하나씩 물으면 최악의 경우 **100번**이나 물어야 해요. 이것이 **순차 탐색**이에요.',
          run: S => { S.clear(); S.title('t', '순차 탐색'); for (let i = 0; i < 10; i++) S.rect('r' + i, 120 + i * 74, 250, 64, 64, { color: i < 4 ? 'm' : 'y', rx: 8 }); S.txt('a', '1 → 2 → 3 → … 최악 100번', 480, 400, { size: 30, color: 'y' }); } },
        { say: '**이진 탐색**은 가운데인 50을 물어요. "더 커요!" 하면 1~50은 버리고 51~100만 남죠. 한 번에 **절반씩** 줄어들어요.',
          run: S => { S.clear(); S.title('t', '이진 탐색'); S.rect('a', 120, 200, 360, 70, { color: 'm', fill: 'm', fo: .2, rx: 8 }); S.rect('b', 480, 200, 360, 70, { color: 'g', rx: 8 }); S.txt('c', '50', 480, 180, { size: 30, color: 'y' }); S.txt('d', '버림', 300, 245, { size: 24, color: 'm' }); S.txt('e', '여기만!', 660, 245, { size: 24, color: 'g' }); } },
        { say: '100 → 50 → 25 → 13 → 7 → 4 → 2 → 1. 그래서 이진 탐색은 **최대 7번**이면 찾아요. 단, 자료가 **정렬되어 있어야** 쓸 수 있어요.',
          run: S => { S.clear(); S.title('t', '최대 7번'); [100, 50, 25, 13, 7, 4, 2, 1].forEach((v, i) => { S.rect('r' + i, 80 + i * 105, 360 - v * 2.2, 80, v * 2.2, { color: 'y', fill: 'y', fo: .4, rx: 6 }); S.txt('v' + i, String(v), 120 + i * 105, 400, { size: 22 }); }); } }
      ],
      lab: { intro: '컴퓨터가 1~100 중 수 하나를 숨겼어요. 판에서 수를 눌러 물어보세요. **업·다운** 힌트에 따라 지워진 칸은 후보에서 빠져요. 항상 **가운데**를 고르면 7번 안에 찾아요.',
        mount(A) {
          let secret, lo, hi, tries, wins = 0, best = 99, perfect = false, allMid;
          const B = board(A);
          const msg = div(B, 'gk-card big'), grid = div(B, 'gk-grid100');
          A.button('새 게임', () => newGame(), true);
          A.button('가운데 힌트', () => { const m = Math.floor((lo + hi) / 2); msg.innerHTML = `남은 범위 ${lo}~${hi}의 가운데는 <b>${m}</b>`; });
          function newGame() { secret = ri(1, 100); lo = 1; hi = 100; tries = 0; allMid = true; msg.innerHTML = '숨은 수를 찾아보세요! (1~100)'; draw(); }
          function guess(n) {
            if (n < lo || n > hi || lo > hi) return;
            const mids = [Math.floor((lo + hi) / 2), Math.ceil((lo + hi) / 2)];
            if (!mids.includes(n)) allMid = false;
            tries++;
            if (n === secret) {
              wins++; best = Math.min(best, tries); if (allMid) perfect = true; A.sfx('win');
              msg.innerHTML = `🎉 <b>${secret}</b> 정답! ${tries}번 만에 찾았어요.${allMid ? ' 매번 가운데를 골랐어요 — 이진 탐색!' : ''}`;
              lo = hi + 1;
            } else if (n < secret) { lo = n + 1; A.sfx('tick'); msg.innerHTML = `${n}보다 <b>⬆ 커요 (업)</b> · ${tries}번째`; }
            else { hi = n - 1; A.sfx('tick'); msg.innerHTML = `${n}보다 <b>⬇ 작아요 (다운)</b> · ${tries}번째`; }
            draw();
          }
          function draw() {
            grid.innerHTML = '';
            for (let n = 1; n <= 100; n++) {
              const c = div(grid, 'cell' + (n < lo || n > hi ? ' off' : '') + (lo > hi && n === secret ? ' win' : ''), String(n));
              c.onclick = () => guess(n);
            }
            A.read(A.M(`남은 후보 **${Math.max(0, hi - lo + 1)}**개 · 물어본 횟수 **${tries}** · 이긴 게임 **${wins}** (최소 ${best === 99 ? '-' : best}번)`));
            A.setBar(A.M('이진 탐색: 가운데와 비교 → 범위 **절반** · 100개도 최대 **7번**'));
            A.check({ wins, best, perfect });
          }
          A.missions([
            { t: '숨은 수를 찾으세요.', ok: s => s.wins >= 1 },
            { t: '7번 이하로 찾으세요.', ok: s => s.best <= 7 },
            { t: '매번 남은 범위의 가운데만 골라서 찾으세요.', ok: s => s.perfect }
          ]);
          newGame();
        } },
      gen: qs([
        ['처음부터 하나씩 차례로 확인하는 탐색은?', '순차 탐색', ['이진 탐색', '선택 정렬', '버블 정렬'], '정렬되지 않아도 쓸 수 있어요.'],
        ['이진 탐색을 쓰려면 자료가 어떤 상태여야 하나요?', '정렬되어 있어야 한다', ['무작위여야 한다', '짝수 개여야 한다', '모두 달라야 한다'], '크고 작음으로 절반을 버려요.'],
        ['1~100에서 이진 탐색으로 찾을 때 최대 비교 횟수는?', '7번', ['10번', '50번', '100번'], '2⁷ = 128 ≥ 100이에요.'],
        ['1~100에서 순차 탐색의 최악 비교 횟수는?', '100번', ['7번', '50번', '10번'], '맨 끝에 있을 수 있어요.'],
        ['범위 1~64에서 첫 질문 32에 "더 커요"라는 답을 들으면 남은 범위는?', '33~64', ['1~31', '1~32', '32~64'], '32 이하는 모두 버려요.'],
        ['자료가 2배로 늘면 이진 탐색의 최대 비교 횟수는?', '1번 늘어난다', ['2배가 된다', '변하지 않는다', '4배가 된다'], '한 번 더 절반으로 나누면 돼요.']
      ]),
      summary: ['순차 탐색: 처음부터 차례로, 최악 n번', '이진 탐색: 정렬된 자료에서 가운데와 비교해 절반씩, 최대 약 log₂n번', '1~100 → 최대 7번'] },

    /* ───────── 6. 로봇 코딩 ───────── */
    { id: 'in-5', part: P2, t: '순차·반복 구조와 프로그래밍', lead: '명령 블록을 순서대로 쌓아 로봇을 목적지까지 보내요.',
      tool: { t: '로봇 블록 코딩', d: '앞으로·돌기·반복 블록으로 프로그램을 만들어 로봇을 미로의 별까지 보내기', icon: 'bot', field: '프로그래밍' },
      words: [['프로그램', '컴퓨터가 처리할 명령을 순서대로 적은 것'], ['순차 구조', '명령을 위에서 아래로 차례대로 실행하는 구조'], ['반복 구조', '같은 명령을 여러 번 되풀이하는 구조'], ['선택 구조', '조건에 따라 실행할 명령을 고르는 구조'], ['디버깅', '프로그램의 오류(버그)를 찾아 고치는 일']],
      video: [
        { say: '컴퓨터는 시킨 대로만 움직여요. 명령을 순서대로 적은 것을 **프로그램**이라고 하고, 위에서부터 차례대로 실행하는 것을 **순차 구조**라고 해요.',
          run: S => { S.clear(); S.title('t', '순차 구조'); ['앞으로', '앞으로', '오른쪽 돌기', '앞으로'].forEach((c, i) => { S.rect('r' + i, 320, 140 + i * 75, 320, 60, { color: 'b', fill: 'b', fo: .3, rx: 12 }); S.txt('c' + i, c, 480, 180 + i * 75, { size: 24 }); }); } },
        { say: '"앞으로"를 여러 번 쓰는 대신 **"3번 반복: 앞으로"**처럼 쓰면 짧고 읽기 쉬워요. 이것이 **반복 구조**예요.',
          run: S => { S.clear(); S.title('t', '반복 구조'); S.rect('a', 300, 160, 360, 220, { color: 'y', rx: 16 }); S.txt('b', '3번 반복', 480, 200, { size: 28, color: 'y' }); S.rect('c', 340, 240, 280, 60, { color: 'b', fill: 'b', fo: .3, rx: 12 }); S.txt('d', '앞으로', 480, 280, { size: 24 }); } },
        { say: '로봇이 벽에 부딪히면 프로그램에 **버그**가 있다는 뜻이에요. 어느 명령에서 틀렸는지 찾아 고치는 것을 **디버깅**이라고 해요.',
          run: S => { S.clear(); S.title('t', '디버깅'); S.txt('a', '🤖💥🧱', 480, 280, { size: 80 }); S.txt('b', '틀린 줄을 찾아 고치기', 480, 400, { size: 30, color: 'y' }); } }
      ],
      lab: { intro: '블록을 눌러 프로그램에 추가하고 **실행**을 눌러요. 프로그램 블록을 누르면 지워져요. 단계가 올라갈수록 **블록 수 제한**이 생겨요. **반복** 블록을 써 보세요!',
        mount(A) {
          const LV = [
            { map: ['......', '.R..*.', '......', '......', '......', '......'], max: 9, d: 1 },
            { map: ['......', '.R....', '.#....', '.#..*.', '.####.', '......'], max: 4, d: 1 },
            { map: ['R.....', '#####.', '......', '.#####', '......', '*.....'], max: 9, d: 1 }
          ];
          const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
          let lv = 0, prog = [], pos, dir, state = '', timer = 0, cleared = new Set(), usedLoop = false;
          A.choice('단계', LV.map((l, i) => [String(i), `${i + 1}단계`]), '0', v => { lv = +v; prog = []; resetBot(); });
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 300 300', width: '100%', style: 'max-width:320px;margin:0 auto;display:block' }, B), g = A.svgEl('g', {}, sv);
          const pal = div(B, 'gk-pool'), pr = div(B, 'gk-pool'), info = div(B, 'gk-card');
          const BLK = [['F', '⬆ 앞으로'], ['L', '↺ 왼쪽 돌기'], ['R', '↻ 오른쪽 돌기'], ['F2', '🔁 2번 반복: 앞으로'], ['F3', '🔁 3번 반복: 앞으로'], ['F4', '🔁 4번 반복: 앞으로']];
          BLK.forEach(([k, t]) => { const c = div(pal, 'gk-chip sm', t); c.onclick = () => { if (state === 'run') return; prog.push(k); A.sfx('tick'); resetBot(); }; });
          A.button('▶ 실행', () => run(), true);
          A.button('지우기', () => { prog = []; resetBot(); });
          function start() { const m = LV[lv].map; for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if (m[y][x] === 'R') return [x, y]; }
          function cell(x, y) { const m = LV[lv].map; return x < 0 || y < 0 || x > 5 || y > 5 ? '#' : m[y][x]; }
          function resetBot() { clearInterval(timer); pos = start(); dir = LV[lv].d; state = ''; draw(); }
          function expand() { const out = []; prog.forEach(k => { if (k[0] === 'F' && k.length > 1) for (let i = 0; i < +k[1]; i++) out.push('F'); else out.push(k); }); return out; }
          function run() {
            if (!prog.length || state === 'run') return;
            pos = start(); dir = LV[lv].d; state = 'run';
            const steps = expand(); let i = 0;
            timer = setInterval(() => {
              if (i >= steps.length) { clearInterval(timer); state = cell(pos[0], pos[1]) === '*' ? 'win' : 'miss'; finish(); return; }
              const s = steps[i++];
              if (s === 'L') dir = (dir + 3) % 4; else if (s === 'R') dir = (dir + 1) % 4;
              else { const nx = pos[0] + DIR[dir][0], ny = pos[1] + DIR[dir][1]; if (cell(nx, ny) === '#') { clearInterval(timer); state = 'crash'; finish(); return; } pos = [nx, ny]; }
              A.sfx('tick'); draw();
            }, 280);
          }
          function finish() {
            if (state === 'win') {
              if (prog.length <= LV[lv].max) { cleared.add(lv); if (prog.some(k => k.length > 1)) usedLoop = true; A.sfx('win'); }
              else A.sfx('bad');
            } else A.sfx('bad');
            draw();
          }
          function draw() {
            g.innerHTML = '';
            for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) {
              const c = cell(x, y);
              A.svgEl('rect', { x: x * 50 + 1, y: y * 50 + 1, width: 48, height: 48, rx: 6, fill: c === '#' ? 'var(--ink)' : 'var(--surface)', stroke: 'var(--line)' }, g);
              if (c === '*') text(A, g, x * 50 + 25, y * 50 + 34, '⭐', { size: 26 });
            }
            const [x, y] = pos, cx = x * 50 + 25, cy = y * 50 + 25;
            const grp = A.svgEl('g', { transform: `translate(${cx} ${cy}) rotate(${dir * 90})` }, g);
            A.svgEl('circle', { r: 17, fill: state === 'crash' ? 'var(--t3)' : 'var(--t2)' }, grp);
            A.svgEl('path', { d: 'M0 -14 L8 0 L-8 0Z', fill: '#fff' }, grp);
            pr.innerHTML = prog.length ? '' : '<span style="color:var(--muted)">블록을 눌러 프로그램을 만드세요</span>';
            prog.forEach((k, i) => { const c = div(pr, 'gk-chip sm', `${i + 1}. ${BLK.find(b => b[0] === k)[1]}`); c.onclick = () => { if (state === 'run') return; prog.splice(i, 1); resetBot(); }; });
            const lim = LV[lv].max;
            info.innerHTML = `블록 <b>${prog.length}</b> / 최대 ${lim} &nbsp;·&nbsp; ` + ({ '': '준비', run: '실행 중…', win: prog.length <= lim ? '⭐ 도착! 성공!' : '도착했지만 블록이 너무 많아요. 반복 블록으로 줄여 보세요.', miss: '별에 닿지 못했어요. 디버깅해 보세요!', crash: '💥 벽에 부딪혔어요! 어느 블록이 틀렸을까요?' })[state];
            A.read(A.M(`깬 단계 **${cleared.size} / 3**`));
            A.setBar(A.M('**순차**: 위에서부터 차례로 · **반복**: 같은 명령을 여러 번'));
            A.check({ c: cleared, usedLoop });
          }
          A.missions([
            { t: '1단계: 로봇을 별까지 보내세요.', ok: s => s.c.has(0) },
            { t: '반복 블록을 써서 한 단계를 깨세요.', ok: s => s.usedLoop },
            { t: '2단계와 3단계도 블록 제한 안에서 깨세요.', ok: s => s.c.has(1) && s.c.has(2) }
          ]);
          resetBot();
          return { destroy() { clearInterval(timer); } };
        } },
      gen: qs([
        ['명령을 위에서 아래로 차례대로 실행하는 구조는?', '순차 구조', ['반복 구조', '선택 구조', '자료 구조'], '순서대로 실행해요.'],
        ['같은 명령을 여러 번 되풀이하는 구조는?', '반복 구조', ['순차 구조', '선택 구조', '입력 구조'], '반복문(for, while)이 있어요.'],
        ['조건에 따라 실행할 명령을 고르는 구조는?', '선택 구조', ['순차 구조', '반복 구조', '정렬 구조'], 'if 문이에요.'],
        ['프로그램의 오류를 찾아 고치는 일은?', '디버깅', ['코딩', '컴파일', '모델링'], '버그(벌레)를 잡아요.'],
        ['"앞으로"를 5번 쓰는 대신 쓰면 좋은 구조는?', '반복 구조', ['선택 구조', '순차 구조만', '변수 삭제'], '짧고 읽기 쉬워져요.'],
        ['로봇이 북쪽을 보고 있을 때 "오른쪽 돌기"를 두 번 하면 보는 방향은?', '남쪽', ['동쪽', '서쪽', '북쪽'], '90°씩 두 번 = 180°예요.']
      ]),
      summary: ['프로그램: 명령을 순서대로 적은 것', '순차(차례로) · 반복(되풀이) · 선택(조건에 따라) 구조', '디버깅: 오류를 찾아 고치기'] }
  ];
})();
