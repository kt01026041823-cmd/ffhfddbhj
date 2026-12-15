/* 기술·가정 — 가정 생활 / 기술의 세계 */
(function () {
  const { qs, board, bins, match, div, esc, svg, text, clamp, shuffle } = window.SK;
  const P1 = 'Ⅰ. 건강하고 자립적인 생활', P2 = 'Ⅱ. 기술 시스템과 문제 해결';
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const won = v => Math.round(v).toLocaleString() + '만 원';

  window.TEC1 = [
    /* ───────── 1. 식단 ───────── */
    { id: 'tg-1', part: P1, t: '균형 잡힌 식단 짜기', lead: '식품 구성 자전거의 여섯 식품군을 골고루 담아 점심 한 끼를 차려요.',
      tool: { t: '점심 식판 만들기', d: '음식을 식판에 담아 식품군·열량을 확인하며 균형 잡힌 한 끼 차리기', icon: 'plate', field: '식생활' },
      words: [['식품 구성 자전거', '여섯 식품군과 물을 자전거 모양으로 나타내 골고루 먹도록 안내하는 그림'], ['식품군', '영양소가 비슷한 식품끼리 묶은 것 (곡류, 고기·생선·달걀·콩류, 채소류, 과일류, 우유·유제품류, 유지·당류)'], ['열량', '음식이 몸에서 내는 에너지의 양 (kcal)'], ['5대 영양소', '탄수화물, 단백질, 지방, 무기질, 비타민'], ['영양 섭취 기준', '건강을 위해 하루에 먹어야 할 영양소의 양']],
      video: [
        { say: '우리 몸에는 **탄수화물, 단백질, 지방, 무기질, 비타민** 다섯 가지 영양소가 필요해요. 한 가지 음식으로는 다 얻을 수 없어서 여러 식품을 골고루 먹어야 해요.',
          run: S => { S.clear(); S.title('t', '5대 영양소'); [['🍚', '탄수화물'], ['🥩', '단백질'], ['🧈', '지방'], ['🥛', '무기질'], ['🥕', '비타민']].forEach(([e, n], i) => { S.txt('e' + i, e, 140 + i * 170, 250, { size: 64 }); S.txt('n' + i, n, 140 + i * 170, 330, { size: 22, color: 'y' }); }); } },
        { say: '**식품 구성 자전거**를 보면 뒷바퀴에 곡류, 고기·생선·달걀·콩류, 채소류, 과일류, 우유·유제품류가 있고 유지·당류는 조금만 먹으라고 작게 그려져 있어요. 앞바퀴의 **물**도 잊지 마세요.',
          run: S => { S.clear(); S.title('t', '식품 구성 자전거'); S.circ('w1', 330, 320, 120, { color: 'y' }); S.circ('w2', 680, 340, 90, { color: 'b' }); S.txt('a', '곡류 · 고기 · 채소 · 과일 · 우유 · 유지', 330, 470, { size: 20, color: 'y' }); S.txt('b', '물 💧', 680, 350, { size: 30, color: 'b' }); S.line('f', 330, 320, 680, 340, { color: 'w', w: 4 }); } },
        { say: '고등학생 점심 한 끼는 대략 **700~900 kcal**가 알맞아요. 밥, 단백질 반찬, 채소 반찬 두 가지, 과일, 우유를 갖추면 균형 잡힌 식단이에요. 튀김이나 탄산음료는 줄여요.',
          run: S => { S.clear(); S.title('t', '한 끼 식판'); S.rect('p', 220, 160, 520, 300, { color: 'w', rx: 30 }); [['🍚', 320, 380], ['🍲', 620, 380], ['🐟', 300, 240], ['🥬', 480, 240], ['🥗', 660, 240]].forEach(([e, x, y], i) => S.txt('f' + i, e, x, y, { size: 56 })); S.txt('k', '약 800 kcal', 480, 500, { size: 28, color: 'g' }); } }
      ],
      lab: { intro: '음식 카드를 눌러 **식판에 담고**, 식판의 음식을 누르면 빼요. 여섯 식품군 중 다섯 가지 이상을 고루 담고, 열량은 **700~900 kcal**로 맞춰 보세요.',
        mount(A) {
          const G = { g: ['곡류', '#E8B04A'], m: ['고기·생선·달걀·콩류', '#E5675A'], v: ['채소류', '#3FAF64'], f: ['과일류', '#F08AB0'], d: ['우유·유제품류', '#5AA0E5'], o: ['유지·당류', '#A38660'] };
          const F = [['쌀밥', '🍚', 300, 'g'], ['잡곡밥', '🍙', 290, 'g'], ['식빵', '🍞', 200, 'g'], ['라면', '🍜', 500, 'g', 1], ['닭가슴살', '🍗', 150, 'm'], ['고등어구이', '🐟', 200, 'm'], ['두부조림', '🧊', 120, 'm'], ['달걀말이', '🍳', 140, 'm'], ['시금치나물', '🥬', 40, 'v'], ['배추김치', '🌶', 20, 'v'], ['샐러드', '🥗', 60, 'v'], ['사과', '🍎', 90, 'f'], ['귤', '🍊', 50, 'f'], ['우유', '🥛', 130, 'd'], ['요구르트', '🍶', 100, 'd'], ['감자튀김', '🍟', 320, 'o', 1], ['콜라', '🥤', 140, 'o', 1], ['도넛', '🍩', 300, 'o', 1]];
          let plate = [], best = { good: false };
          const B = board(A);
          div(B, 'gk-cap', '음식 고르기');
          const pool = div(B, 'gk-pool'), cap2 = div(B, 'gk-cap', '내 식판'), pl = div(B, 'gk-pool'), info = div(B, 'gk-card');
          F.forEach((f, i) => { const c = div(pool, 'gk-chip sm', `${f[1]} ${f[0]} <small>${f[2]}</small>`); c.onclick = () => { if (plate.length >= 8) return; plate.push(i); A.sfx('tick'); draw(); }; });
          A.button('식판 비우기', () => { plate = []; draw(); });
          function draw() {
            pl.innerHTML = plate.length ? '' : '<span style="color:var(--muted)">비어 있어요</span>';
            plate.forEach((i, k) => { const f = F[i]; const c = div(pl, 'gk-chip sm', `${f[1]} ${f[0]}`); c.style.borderColor = G[f[3]][1]; c.onclick = () => { plate.splice(k, 1); draw(); }; });
            const kcal = plate.reduce((a, i) => a + F[i][2], 0);
            const cnt = {}; plate.forEach(i => (cnt[F[i][3]] = (cnt[F[i][3]] || 0) + 1));
            const groups = ['g', 'm', 'v', 'f', 'd'].filter(k => cnt[k]).length;
            const junk = plate.filter(i => F[i][4]).length;
            const bar = Object.keys(G).map(k => `<div style="display:flex;align-items:center;gap:6px;margin:3px 0"><span style="width:130px;font-size:12px">${G[k][0]}</span><span style="height:12px;border-radius:6px;background:${G[k][1]};width:${(cnt[k] || 0) * 34}px"></span><b style="font-size:12px">${cnt[k] || 0}</b></div>`).join('');
            const kw = clamp(kcal / 1200, 0, 1) * 100;
            info.innerHTML = `<b>열량 ${kcal} kcal</b> <span style="color:var(--muted)">(목표 700~900)</span><div style="position:relative;height:14px;border-radius:7px;background:var(--sunk);margin:6px 0 10px"><div style="position:absolute;left:${700 / 12}%;width:${200 / 12}%;top:0;bottom:0;background:var(--ok-soft)"></div><div style="position:absolute;left:0;top:3px;height:8px;border-radius:4px;width:${kw}%;background:${kcal > 900 ? 'var(--bad)' : kcal >= 700 ? 'var(--ok)' : 'var(--gold)'}"></div></div>${bar}`;
            const good = kcal >= 700 && kcal <= 900 && groups >= 5 && junk === 0;
            if (good) best.good = true;
            A.read(A.M(`식품군 **${groups}/5** (유지·당류 제외) · 튀김·단 음식 **${junk}**개`) + '<br>' + A.M(good ? '✅ 균형 잡힌 한 끼예요!' : kcal > 900 ? '열량이 너무 많아요' : groups < 5 ? '빠진 식품군을 채워 보세요' : junk ? '유지·당류는 줄여요' : '열량이 조금 모자라요'));
            A.setBar(A.M('곡류 · 고기·생선·달걀·콩류 · 채소류 · 과일류 · 우유·유제품류를 **골고루**, 유지·당류는 **조금만**'));
            A.check({ kcal, groups, junk, good: best.good, fastfood: plate.some(i => F[i][0] === '라면') && plate.some(i => F[i][0] === '콜라') });
          }
          A.missions([
            { t: '라면과 콜라를 담아 열량과 식품군이 어떤지 보세요.', ok: s => s.fastfood },
            { t: '다섯 식품군(곡류·고기·채소·과일·우유)을 모두 담으세요.', ok: s => s.groups >= 5 },
            { t: '다섯 식품군 + 700~900 kcal + 유지·당류 없이 식판을 완성하세요.', ok: s => s.good }
          ]);
          draw();
        } },
      gen: qs([
        ['식품 구성 자전거에서 앞바퀴에 그려진 것은?', '물', ['곡류', '유지·당류', '과일류'], '물을 충분히 마시라는 뜻이에요.'],
        ['적게 먹도록 가장 작게 그려진 식품군은?', '유지·당류', ['채소류', '곡류', '우유·유제품류'], '기름과 설탕은 조금만.'],
        ['두부는 어느 식품군인가요?', '고기·생선·달걀·콩류', ['채소류', '곡류', '우유·유제품류'], '콩으로 만들어 단백질이 많아요.'],
        ['몸에 에너지를 주는 주된 영양소는?', '탄수화물', ['비타민', '무기질', '물'], '밥·빵·면에 많아요.'],
        ['균형 잡힌 식사에 대한 설명으로 옳은 것은?', '여러 식품군을 골고루 알맞은 양으로 먹는다', ['좋아하는 음식만 많이 먹는다', '고기만 먹으면 된다', '열량이 높을수록 좋다'], '골고루, 알맞게!'],
        ['칼슘이 많아 뼈 건강에 좋은 식품군은?', '우유·유제품류', ['유지·당류', '과일류', '곡류'], '우유, 치즈, 요구르트예요.']
      ]),
      summary: ['5대 영양소: 탄수화물·단백질·지방·무기질·비타민', '식품 구성 자전거: 여섯 식품군 골고루 + 물, 유지·당류는 적게', '고등학생 점심 한 끼 약 700~900 kcal'] },

    /* ───────── 2. 재무 설계 ───────── */
    { id: 'tg-2', part: P1, t: '용돈 관리와 저축 설계', lead: '필요와 욕구를 나누고, 저축이 복리로 어떻게 불어나는지 그래프로 봐요.',
      tool: { t: '복리 저축 계산기', d: '필요·욕구를 나누고 매달 저축액·이자율·기간을 바꿔 단리와 복리 비교하기', icon: 'piggy', field: '경제생활' },
      words: [['필요', '살아가는 데 꼭 있어야 하는 것'], ['욕구', '꼭 필요하지는 않지만 갖고 싶은 것'], ['예산', '수입과 지출을 미리 계획한 것'], ['단리', '원금에만 이자가 붙는 방식'], ['복리', '원금과 이자를 합친 금액에 다시 이자가 붙는 방식'], ['재무 설계', '목표를 정하고 돈을 모으고 쓰는 계획을 세우는 것']],
      video: [
        { say: '용돈을 쓰기 전에 먼저 **필요**한 것인지 **욕구**인지 생각해 봐요. 교통비나 학용품은 필요, 새 게임 아이템은 욕구예요. 필요를 먼저, 욕구는 남은 돈으로!',
          run: S => { S.clear(); S.title('t', '필요 vs 욕구'); S.rect('a', 140, 170, 300, 240, { color: 'g', rx: 18 }); S.txt('a1', '필요 ✓', 290, 220, { size: 30, color: 'g' }); S.txt('a2', '🚌 📒 🍱', 290, 320, { size: 48 }); S.rect('b', 520, 170, 300, 240, { color: 'r', rx: 18 }); S.txt('b1', '욕구 ?', 670, 220, { size: 30, color: 'r' }); S.txt('b2', '🎮 👟 🧋', 670, 320, { size: 48 }); } },
        { say: '저축하면 이자가 붙어요. **단리**는 원금에만 이자가 붙고, **복리**는 이자에도 다시 이자가 붙어요. 그래서 시간이 길수록 복리가 훨씬 커져요.',
          run: S => { S.clear(); S.title('t', '단리와 복리'); S.axes('ax', { x: 480, y: 290, w: 520, h: 300, xr: [0, 10], yr: [0, 10] }); S.plot('p1', 'ax', x => 2 + 0.4 * x, { color: 'b' }); S.plot('p2', 'ax', x => 2 * Math.pow(1.17, x), { color: 'y' }); S.txt('a', '복리', 720, 170, { size: 24, color: 'y' }); S.txt('b', '단리', 740, 330, { size: 24, color: 'b' }); } },
        { say: '**재무 설계**는 목표를 정하는 데서 시작해요. "3년 뒤 노트북 사기"처럼 목표와 기간을 정하고, 매달 얼마를 저축할지 계획하면 돼요. 일찍 시작할수록 유리해요!',
          run: S => { S.clear(); S.title('t', '재무 설계'); ['목표 정하기', '수입·지출 파악', '예산·저축 계획', '실천과 점검'].forEach((s, i) => { S.rect('r' + i, 80 + i * 210, 250, 180, 80, { color: 'y', rx: 14 }); S.txt('s' + i, s, 170 + i * 210, 298, { size: 20 }); }); } }
      ],
      lab: { intro: '먼저 위 카드를 **필요 / 욕구**로 나누세요. 그다음 슬라이더로 저축 계획을 세워 **복리(노란선)**와 **단리(파란선)**를 비교해 보세요.',
        mount(A) {
          let m = 5, yr = 3, rate = 3, binOk = false, sv = null, g = null;
          const B = board(A);
          bins(A, B, { bins: [['n', '✅ 필요'], ['w', '💭 욕구']], items: [['버스 교통비', 'n'], ['학교 준비물', 'n'], ['점심값', 'n'], ['참고서', 'n'], ['게임 아이템', 'w'], ['한정판 운동화', 'w'], ['버블티', 'w'], ['아이돌 굿즈', 'w']], onChange: st => { binOk = st.ok; draw(); } });
          A.slider('매달 저축 (만 원)', 1, 20, 1, m, v => { m = v; draw(); });
          A.slider('기간 (년)', 1, 10, 1, yr, v => { yr = v; draw(); });
          A.slider('연 이자율 (%)', 1, 8, 0.5, rate, v => { rate = v; draw(); }, v => v + '%');
          sv = A.svgEl('svg', { viewBox: '0 0 520 260', width: '100%' }, B); g = A.svgEl('g', {}, sv);
          const out = div(B, 'gk-card');
          function calc(n) { const r = rate / 100 / 12; let c = 0, s = 0; for (let k = 1; k <= n; k++) { c = c * (1 + r) + m; } for (let k = 1; k <= n; k++) s += m * (1 + r * (n - k)); return { c, s, p: m * n }; }
          function draw() {
            if (!g) return;
            g.innerHTML = '';
            const N = yr * 12, top = calc(120).c * 1.02 || 1, maxV = Math.max(calc(N).c, 1);
            const X = k => 50 + k / N * 450, Y = v => 220 - v / maxV * 190;
            A.svgEl('path', { d: 'M50 20V220H500', fill: 'none', stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            const line = (f, col) => { let d = ''; for (let k = 0; k <= N; k++) d += (k ? 'L' : 'M') + X(k).toFixed(1) + ' ' + Y(f(k)).toFixed(1); A.svgEl('path', { d, fill: 'none', stroke: col, 'stroke-width': 3 }, g); };
            line(k => calc(k).p, 'var(--muted)'); line(k => calc(k).s, 'var(--t2)'); line(k => calc(k).c, 'var(--t1)');
            for (let y = 1; y <= yr; y++) text(A, g, X(y * 12), 238, y + '년', { size: 11 });
            text(A, g, 46, 26, won(maxV), { size: 11, anchor: 'end' });
            [['원금', 'var(--muted)'], ['단리', 'var(--t2)'], ['복리', 'var(--t1)']].forEach(([n, c], i) => { A.svgEl('rect', { x: 70 + i * 70, y: 8, width: 14, height: 6, fill: c }, g); text(A, g, 100 + i * 70, 15, n, { size: 11, anchor: 'start' }); });
            const r = calc(N);
            out.innerHTML = `${yr}년 뒤 — 원금 <b>${won(r.p)}</b> · 단리 <b>${won(r.s)}</b> · 복리 <b>${won(r.c)}</b><br>복리 − 단리 = <b>${won(r.c - r.s)}</b>`;
            A.read(A.M(`복리로 모은 돈 **${won(r.c)}**`));
            A.setBar(A.M('복리: 이자에도 이자 → 기간이 길수록, 이자율이 높을수록 크게 불어나요'));
            A.check({ binOk, goal: r.c >= 500 && m <= 10, gap: r.c - r.s >= 50 });
          }
          A.missions([
            { t: '여덟 카드를 필요와 욕구로 모두 나누세요.', ok: s => s.binOk },
            { t: '매달 10만 원 이하로 저축해 500만 원 이상 모으세요.', ok: s => s.goal },
            { t: '복리가 단리보다 50만 원 이상 많아지게 만들어 보세요.', ok: s => s.gap }
          ]);
          draw();
        } },
      gen: qs([
        ['원금과 이자를 합친 금액에 다시 이자가 붙는 방식은?', '복리', ['단리', '할부', '세금'], '이자에도 이자가 붙어요.'],
        ['다음 중 "필요"에 가까운 지출은?', '등교 교통비', ['게임 아이템', '한정판 굿즈', '세 번째 운동화'], '꼭 있어야 하는 것이에요.'],
        ['원금 100만 원, 연 10% 단리로 2년 뒤 원리금은?', '120만 원', ['121만 원', '110만 원', '200만 원'], '이자 10만 원 × 2년이에요.'],
        ['원금 100만 원, 연 10% 복리로 2년 뒤 원리금은?', '121만 원', ['120만 원', '110만 원', '200만 원'], '100 → 110 → 121이에요.'],
        ['재무 설계의 첫 단계로 알맞은 것은?', '재무 목표 정하기', ['바로 소비하기', '카드 만들기', '대출받기'], '무엇을 위해 모을지부터!'],
        ['복리 효과를 크게 하는 방법은?', '일찍 시작해 오래 저축한다', ['자주 꺼내 쓴다', '짧게 저축한다', '이자율이 낮은 곳을 고른다'], '시간이 길수록 커져요.']
      ]),
      summary: ['필요(꼭 있어야 함) 먼저, 욕구는 예산 안에서', '단리: 원금에만 이자 · 복리: 원금 + 이자에 이자', '재무 설계: 목표 → 수입·지출 파악 → 예산·저축 계획 → 실천·점검'] },

    /* ───────── 3. 섬유 ───────── */
    { id: 'tg-3', part: P1, t: '옷감의 종류와 의복 관리', lead: '면·모·견·나일론… 옷감마다 성질이 달라 관리 방법도 달라요.',
      tool: { t: '섬유 탐정', d: '섬유를 천연(식물성·동물성)·합성으로 나누고 특징과 짝짓기, 세탁 방법 고르기', icon: 'shirt', field: '의생활' },
      words: [['천연 섬유', '식물이나 동물에서 얻는 섬유 (면, 마, 모, 견)'], ['합성 섬유', '석유 등에서 화학적으로 만든 섬유 (나일론, 폴리에스터, 아크릴)'], ['흡습성', '물기를 빨아들이는 성질'], ['세탁 기호', '옷의 관리 방법을 그림으로 표시한 것'], ['드라이클리닝', '물 대신 유기 용제로 세탁하는 방법']],
      video: [
        { say: '옷감을 이루는 실의 재료를 **섬유**라고 해요. 목화에서 얻는 **면**, 삼에서 얻는 **마**는 식물성, 양털인 **모**와 누에고치의 **견(실크)**은 동물성 천연 섬유예요.',
          run: S => { S.clear(); S.title('t', '천연 섬유'); [['🌱', '면·마', '식물성'], ['🐑', '모', '동물성'], ['🐛', '견(실크)', '동물성']].forEach(([e, n, k], i) => { S.txt('e' + i, e, 220 + i * 260, 250, { size: 70 }); S.txt('n' + i, n, 220 + i * 260, 340, { size: 26, color: 'y' }); S.txt('k' + i, k, 220 + i * 260, 380, { size: 20 }); }); } },
        { say: '**나일론, 폴리에스터, 아크릴**은 석유로 만든 **합성 섬유**예요. 질기고 구김이 잘 안 생기며 빨리 마르지만, 땀을 잘 흡수하지 못해요.',
          run: S => { S.clear(); S.title('t', '합성 섬유'); S.txt('a', '🛢 → 🧵', 480, 250, { size: 70 }); S.txt('b', '질기다 · 구김 적다 · 빨리 마른다', 480, 350, { size: 26, color: 'y' }); S.txt('c', '흡습성은 낮다', 480, 400, { size: 24, color: 'r' }); } },
        { say: '옷 안쪽의 **세탁 기호**를 꼭 확인해요. 모와 견은 물에 줄거나 상하기 쉬워서 **손세탁**이나 **드라이클리닝**을 하고, 면은 세탁기로 빨 수 있어요.',
          run: S => { S.clear(); S.title('t', '세탁 기호 확인'); S.rect('l', 330, 170, 300, 220, { color: 'w', rx: 12 }); S.txt('a', '🫧 30 °C', 480, 240, { size: 34 }); S.txt('b', '🖐 손세탁', 480, 300, { size: 30, color: 'y' }); S.txt('c', '⭕ 드라이', 480, 360, { size: 30, color: 'b' }); } }
      ],
      lab: { intro: '① 섬유 카드를 **식물성·동물성·합성**으로 나누세요. ② 섬유와 특징을 짝지으세요. ③ 옷마다 알맞은 **세탁 방법**을 골라 보세요.',
        mount(A) {
          let b1 = false, m1 = false, w = 0, done = new Set();
          const W = [['면 티셔츠', 'm'], ['울 스웨터', 'h'], ['실크 블라우스', 'd'], ['폴리에스터 체육복', 'm'], ['모직 코트', 'd']];
          const WN = { m: '🌀 세탁기', h: '🖐 손세탁(미지근한 물)', d: '⭕ 드라이클리닝' };
          let qi = 0;
          const B = board(A);
          div(B, 'gk-cap', '① 섬유 나누기');
          bins(A, B, { bins: [['p', '🌱 식물성 천연'], ['a', '🐑 동물성 천연'], ['s', '🛢 합성']], items: [['면', 'p'], ['마(린넨)', 'p'], ['모(울)', 'a'], ['견(실크)', 'a'], ['나일론', 's'], ['폴리에스터', 's'], ['아크릴', 's']], onChange: st => { b1 = st.ok; upd(); } });
          div(B, 'gk-cap', '② 섬유와 특징 짝짓기');
          match(A, B, { pairs: [['면', '흡습성이 좋고 구김이 잘 생김'], ['모', '보온성이 좋고 물에 줄어들기 쉬움'], ['견', '광택이 아름답고 부드러움'], ['나일론', '매우 질기고 가벼움'], ['폴리에스터', '구김이 적고 빨리 마름']], onChange: st => { m1 = st.ok; upd(); } });
          div(B, 'gk-cap', '③ 세탁 방법 고르기');
          const qz = div(B, 'gk-card');
          function quiz() {
            if (qi >= W.length) { qz.innerHTML = '세탁 퀴즈 끝! 🎉'; return; }
            const [n, k] = W[qi];
            qz.innerHTML = `<b>${n}</b>는 어떻게 빨까요?<div class="gk-row" style="margin-top:8px"></div>`;
            const row = qz.querySelector('.gk-row');
            Object.keys(WN).forEach(o => { const b = div(row, 'gk-chip sm', WN[o]); b.onclick = () => { if (o === k) { w++; done.add(qi); A.sfx('ok'); } else { A.sfx('bad'); } qi++; setTimeout(quiz, 250); upd(); }; });
          }
          function upd() { A.read(A.M(`세탁 퀴즈 **${w} / ${W.length}**`)); A.setBar(A.M('천연(면·마 / 모·견) · 합성(나일론·폴리에스터·아크릴) — **세탁 기호** 확인!')); A.check({ b1, m1, w }); }
          A.button('세탁 퀴즈 다시', () => { qi = 0; w = 0; quiz(); upd(); });
          A.missions([
            { t: '섬유 일곱 가지를 모두 바르게 나누세요.', ok: s => s.b1 },
            { t: '섬유와 특징 다섯 쌍을 모두 짝지으세요.', ok: s => s.m1 },
            { t: '세탁 방법을 네 개 이상 맞히세요.', ok: s => s.w >= 4 }
          ]);
          quiz(); upd();
        } },
      gen: qs([
        ['목화에서 얻는 식물성 천연 섬유는?', '면', ['모', '견', '나일론'], '흡습성이 좋아 속옷에 많이 써요.'],
        ['누에고치에서 얻는 섬유는?', '견(실크)', ['면', '마', '아크릴'], '광택이 아름다워요.'],
        ['석유를 원료로 만든 섬유는?', '폴리에스터', ['마', '모', '면'], '합성 섬유예요.'],
        ['물에 줄어들기 쉬워 드라이클리닝이나 손세탁이 알맞은 섬유는?', '모(울)', ['나일론', '폴리에스터', '면'], '양털은 물과 마찰에 줄어요.'],
        ['합성 섬유의 일반적인 특징은?', '질기고 구김이 적다', ['흡습성이 매우 좋다', '불에 강하다', '물에 잘 줄어든다'], '대신 땀 흡수가 약해요.'],
        ['옷을 세탁하기 전 가장 먼저 확인할 것은?', '세탁 기호', ['옷 가격', '옷 색깔', '산 날짜'], '옷 안쪽 라벨에 있어요.']
      ]),
      summary: ['천연 섬유: 식물성(면·마), 동물성(모·견) · 합성 섬유: 나일론·폴리에스터·아크릴', '면 흡습성↑ · 모 보온성↑·줄어듦 · 견 광택 · 합성 질김·구김 적음', '세탁 전 세탁 기호 확인, 모·견은 손세탁·드라이클리닝'] }
  ];

  window.TEC2 = [
    /* ───────── 4. 기어 ───────── */
    { id: 'tg-4', part: P2, t: '기계 요소와 동력 전달: 기어', lead: '톱니 수를 바꿔 속도와 힘을 바꾸는 기어의 비밀.',
      tool: { t: '기어 작업대', d: '두 기어의 톱니 수를 바꾸고 중간 기어를 넣어 회전 속도·방향·힘 바꾸기', icon: 'gear', field: '기계 기술' },
      words: [['기계 요소', '기계를 이루는 기본 부품 (기어, 축, 벨트, 나사 등)'], ['기어(톱니바퀴)', '톱니가 맞물려 회전 운동을 전달하는 기계 요소'], ['기어비(속도비)', '피동 기어 톱니 수 ÷ 원동 기어 톱니 수'], ['원동 기어', '동력을 받아 먼저 도는 기어'], ['피동 기어', '원동 기어에 의해 돌아가는 기어'], ['아이들 기어', '사이에 끼워 회전 방향만 바꾸는 중간 기어']],
      video: [
        { say: '자전거나 시계 안에는 **기어**가 있어요. 톱니가 맞물려 돌면서 회전을 전달해요. 먼저 도는 기어를 **원동 기어**, 따라 도는 기어를 **피동 기어**라고 해요.',
          run: S => { S.clear(); S.title('t', '기어'); S.circ('a', 360, 290, 90, { color: 'y', fill: 'y', fo: .3 }); S.circ('b', 540, 290, 90, { color: 'b', fill: 'b', fo: .3 }); S.txt('c', '원동', 360, 300, { size: 26 }); S.txt('d', '피동', 540, 300, { size: 26 }); S.path('r1', 'M300 180 A120 120 0 0 1 420 180', { color: 'y', w: 3, arrow: 1 }); S.path('r2', 'M600 180 A120 120 0 0 0 480 180', { color: 'b', w: 3, arrow: 1 }); } },
        { say: '맞물린 두 기어는 **서로 반대 방향**으로 돌아요. 작은 기어가 큰 기어를 돌리면 큰 기어는 **느리지만 힘이 세져요**. 반대로 큰 기어가 작은 기어를 돌리면 **빨라져요**.',
          run: S => { S.clear(); S.title('t', '속도와 힘'); S.circ('a', 300, 300, 60, { color: 'y', fill: 'y', fo: .3 }); S.circ('b', 480, 300, 120, { color: 'b', fill: 'b', fo: .3 }); S.txt('c', '작은 기어 → 큰 기어: 느리게, 힘 ↑', 480, 470, { size: 26, color: 'y' }); } },
        { say: '**기어비** = 피동 기어 톱니 수 ÷ 원동 기어 톱니 수예요. 기어비가 2면 출력 속도는 1/2, 회전력(토크)은 2배가 돼요. 사이에 **아이들 기어**를 넣으면 방향이 같아져요.',
          run: S => { S.clear(); S.title('t', '기어비'); S.txt('a', '기어비 = 피동 톱니 ÷ 원동 톱니', 480, 220, { size: 32, color: 'y' }); S.txt('b', '출력 속도 = 입력 속도 ÷ 기어비', 480, 300, { size: 28 }); S.txt('c', '회전력 ≈ 입력 회전력 × 기어비', 480, 360, { size: 28, color: 'g' }); } }
      ],
      lab: { intro: '원동 기어(노란색)는 **분당 60바퀴(60 rpm)**로 돌아요. 톱니 수를 바꾸고 **중간 기어**를 넣었다 뺐다 하며 출력 기어(파란색)의 속도·방향·힘을 확인하세요.',
        mount(A) {
          let T1 = 20, T2 = 40, idler = false, raf = 0, ang = 0, last = performance.now(), seen = {};
          A.slider('원동 기어 톱니 수', 10, 40, 2, T1, v => { T1 = v; upd(); });
          A.slider('피동 기어 톱니 수', 10, 60, 2, T2, v => { T2 = v; upd(); });
          A.choice('중간(아이들) 기어', [['0', '없음'], ['1', '넣기']], '0', v => { idler = v === '1'; upd(); });
          const s = svg(A, 520, 300), g = A.svgEl('g', {}, s);
          const TI = 14, k = 2.4;
          function gearPath(T) { const r = T * k, ro = r + 6, ri = r - 6; let d = ''; for (let i = 0; i < T; i++) { const a0 = i / T * 2 * Math.PI, a1 = (i + .25) / T * 2 * Math.PI, a2 = (i + .5) / T * 2 * Math.PI, a3 = (i + .75) / T * 2 * Math.PI; const p = (rr, a) => `${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`; d += (i ? 'L' : 'M') + p(ri, a0) + 'L' + p(ro, a1) + 'L' + p(ro, a2) + 'L' + p(ri, a3); } return d + 'Z'; }
          function gear(cx, cy, T, a, col, label) { const gg = A.svgEl('g', { transform: `translate(${cx} ${cy}) rotate(${a})` }, g); A.svgEl('path', { d: gearPath(T), fill: col, 'fill-opacity': .85, stroke: 'var(--ink)', 'stroke-width': 1.5 }, gg); A.svgEl('circle', { r: 6, fill: 'var(--surface)' }, gg); A.svgEl('line', { x1: 0, y1: 0, x2: T * k - 10, y2: 0, stroke: 'var(--surface)', 'stroke-width': 4 }, gg); text(A, g, cx, cy + T * k + 26, label, { size: 13, bold: true }); }
          function frame(now) {
            const dt = (now - last) / 1000; last = now; ang += 360 * dt; // 60 rpm = 1 rev/s
            g.innerHTML = '';
            const r1 = T1 * k, r2 = T2 * k, ri = TI * k;
            const x1 = r1 + 8, xi = x1 + r1 + ri, x2 = (idler ? xi + ri : x1 + r1) + r2, R = Math.max(r1, r2);
            const tw = x2 + r2 + 8, sc = Math.min(1, 500 / tw, 130 / (R + 6)), cy = R + 10;
            g.setAttribute('transform', `translate(${(520 - tw * sc) / 2} ${(300 - (2 * R + 46) * sc) / 2}) scale(${sc})`);
            gear(x1, cy, T1, ang, '#F2B731', `원동 ${T1}개`);
            if (idler) gear(xi, cy, TI, -ang * T1 / TI + 180 / TI, 'var(--muted)', '중간');
            const dir = idler ? 1 : -1;
            gear(x2, cy, T2, dir * ang * T1 / T2 + (idler ? 0 : 180 / T2), '#3B82F6', `피동 ${T2}개`);
            raf = requestAnimationFrame(frame);
          }
          function upd() {
            const ratio = T2 / T1, out = 60 / ratio;
            const same = idler;
            if (out >= 119.9) seen.fast = true;
            if (ratio >= 3) seen.strong = true;
            if (same && T1 === T2) seen.same = true;
            A.read(A.M(`기어비 **${ratio.toFixed(2)}** · 출력 **${out.toFixed(0)} rpm** · 회전력 **${ratio.toFixed(2)}배** · 방향 **${same ? '같음 ↻↻' : '반대 ↻↺'}**`));
            A.setBar(A.M('기어비 = 피동 ÷ 원동 · 속도 ÷ 기어비 · 힘 × 기어비 · 중간 기어 → 방향 같음'));
            A.check(Object.assign({}, seen));
          }
          A.missions([
            { t: '출력 기어를 120 rpm 이상으로 빠르게 돌리세요.', ok: s => s.fast },
            { t: '회전력을 3배 이상으로 키우세요.', ok: s => s.strong },
            { t: '입력과 출력이 같은 속도·같은 방향으로 돌게 만드세요.', ok: s => s.same }
          ]);
          upd(); raf = requestAnimationFrame(frame);
          return { destroy() { cancelAnimationFrame(raf); } };
        } },
      gen: qs([
        ['맞물린 두 기어의 회전 방향은?', '서로 반대', ['서로 같다', '항상 시계 방향', '돌지 않는다'], '톱니가 서로 밀어요.'],
        ['원동 기어 20개, 피동 기어 40개일 때 기어비는?', '2', ['0.5', '20', '60'], '40 ÷ 20 = 2예요.'],
        ['원동 기어가 60 rpm, 기어비가 3이면 피동 기어 속도는?', '20 rpm', ['180 rpm', '60 rpm', '3 rpm'], '60 ÷ 3이에요.'],
        ['작은 기어로 큰 기어를 돌리면?', '느려지지만 힘이 세진다', ['빨라지고 힘도 세진다', '빨라지지만 힘이 약해진다', '변화가 없다'], '속도와 힘은 맞바꿔요.'],
        ['두 기어 사이에 넣어 회전 방향을 같게 하는 기어는?', '아이들 기어', ['원동 기어', '웜 기어', '래칫'], '속도비는 그대로예요.'],
        ['기계 요소가 아닌 것은?', '전동기의 전기 에너지', ['기어', '축', '벨트'], '기계 요소는 부품이에요.']
      ]),
      summary: ['기어: 톱니로 회전을 전달, 맞물리면 반대 방향', '기어비 = 피동 톱니 ÷ 원동 톱니 → 속도 ÷ 기어비, 힘 × 기어비', '아이들(중간) 기어: 방향만 바꿈'] },

    /* ───────── 5. 신재생 에너지 ───────── */
    { id: 'tg-5', part: P2, t: '신재생 에너지 발전 설계', lead: '태양광과 풍력으로 우리 집 하루 전기를 만들 수 있을까요?',
      tool: { t: '에너지 자립 하우스', d: '태양광 패널과 풍력 발전기 수를 정하고 날씨에 따른 발전량·비용 맞추기', icon: 'sun', field: '에너지 기술' },
      words: [['신재생 에너지', '태양·바람·물·지열 등 고갈되지 않는 에너지와 수소·연료 전지 같은 새 에너지'], ['태양광 발전', '태양 전지로 빛을 전기 에너지로 바꾸는 발전'], ['풍력 발전', '바람으로 날개를 돌려 전기를 만드는 발전'], ['kWh', '1 kW의 전력을 1시간 쓸 때의 전력량'], ['에너지 저장 장치(ESS)', '남는 전기를 저장했다가 필요할 때 쓰는 장치']],
      video: [
        { say: '석탄과 석유는 언젠가 바닥나고 온실가스를 내요. 그래서 햇빛, 바람, 물처럼 계속 쓸 수 있는 **신재생 에너지**가 중요해요.',
          run: S => { S.clear(); S.title('t', '신재생 에너지'); [['☀', '태양광'], ['🌬', '풍력'], ['💧', '수력'], ['🌋', '지열']].forEach(([e, n], i) => { S.txt('e' + i, e, 180 + i * 200, 260, { size: 70 }); S.txt('n' + i, n, 180 + i * 200, 350, { size: 24, color: 'y' }); }); } },
        { say: '태양광은 **낮에만**, 그리고 **흐리면 적게** 만들어요. 풍력은 바람이 세면 많이, 약하면 적게 만들어요. 날씨에 따라 발전량이 들쭉날쭉한 게 약점이에요.',
          run: S => { S.clear(); S.title('t', '발전량은 날씨에 따라'); S.axes('ax', { x: 480, y: 290, w: 560, h: 260, xr: [0, 24], yr: [0, 4] }); S.plot('p1', 'ax', x => Math.max(0, 3.5 * Math.sin((x - 6) / 12 * Math.PI)), { color: 'y' }); S.plot('p2', 'ax', x => 1.2 + 0.4 * Math.sin(x / 3), { color: 'b' }); S.txt('a', '태양광', 480, 150, { size: 22, color: 'y' }); S.txt('b', '풍력', 760, 360, { size: 22, color: 'b' }); } },
        { say: '그래서 여러 발전 방식을 **함께** 쓰고, 남는 전기는 **에너지 저장 장치**에 모아 둬요. 비용도 생각해서 알맞게 설계하는 것이 기술자의 일이에요.',
          run: S => { S.clear(); S.title('t', '함께 쓰고 저장하기'); S.txt('a', '☀ + 🌬 → 🔋 → 🏠', 480, 290, { size: 70 }); } }
      ],
      lab: { intro: '이 집은 하루 **10 kWh**의 전기가 필요해요. 패널과 발전기 수를 정하고, 날씨를 바꿔 가며 부족하지 않은지 보세요. 패널 1장 **300만 원**, 풍력 발전기 1대 **1,000만 원**이에요.',
        mount(A) {
          let P = 4, Wd = 0, sun = 'sunny', wind = 'weak';
          const SUN = { sunny: 1.6, cloudy: 0.8 }, WIND = { strong: 5, weak: 2 };
          A.slider('태양광 패널 (장)', 0, 10, 1, P, v => { P = v; draw(); });
          A.slider('풍력 발전기 (대)', 0, 3, 1, Wd, v => { Wd = v; draw(); });
          A.choice('하늘', [['sunny', '☀ 맑음'], ['cloudy', '☁ 흐림']], sun, v => { sun = v; draw(); });
          A.choice('바람', [['strong', '🌬 강함'], ['weak', '🍃 약함']], wind, v => { wind = v; draw(); });
          const s = svg(A, 520, 320), g = A.svgEl('g', {}, s);
          const prod = (sn, wn) => P * SUN[sn] + Wd * WIND[wn];
          function draw() {
            g.innerHTML = '';
            const sp = P * SUN[sun], wp = Wd * WIND[wind], tot = sp + wp, cost = P * 300 + Wd * 1000;
            const Y = v => 260 - v / 20 * 220;
            A.svgEl('line', { x1: 40, y1: Y(10), x2: 300, y2: Y(10), stroke: 'var(--bad)', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, g);
            text(A, g, 300, Y(10) - 6, '필요 10 kWh', { size: 12, fill: 'var(--bad)', anchor: 'end' });
            A.svgEl('rect', { x: 110, y: Y(sp), width: 90, height: 260 - Y(sp), fill: '#F2B731' }, g);
            A.svgEl('rect', { x: 110, y: Y(tot), width: 90, height: Y(sp) - Y(tot), fill: '#3B82F6' }, g);
            text(A, g, 155, Y(tot) - 8, tot.toFixed(1) + ' kWh', { size: 15, bold: true, fill: tot >= 10 ? 'var(--ok)' : 'var(--bad)' });
            A.svgEl('line', { x1: 40, y1: 260, x2: 300, y2: 260, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            text(A, g, 155, 282, '하루 발전량', { size: 12 });
            text(A, g, 60, 300, '■ 태양광 ' + sp.toFixed(1), { size: 11, anchor: 'start', fill: '#C8901A' }); text(A, g, 170, 300, '■ 풍력 ' + wp.toFixed(1), { size: 11, anchor: 'start', fill: '#3B82F6' });
            // 집 그림
            A.svgEl('path', { d: 'M350 170 L420 110 L490 170 V260 H350Z', fill: 'var(--surface)', stroke: 'var(--ink)', 'stroke-width': 3 }, g);
            for (let i = 0; i < P; i++) { const col = i % 5, rowp = Math.floor(i / 5), t = (col + 0.5) / 5, x = 350 + 70 * t + 6 + rowp * 7, y = 170 - 60 * t - 2 + rowp * 8; A.svgEl('rect', { x: x - 6, y: y - 4, width: 12, height: 8, fill: '#F2B731', stroke: 'var(--ink)', 'stroke-width': .8, transform: `rotate(-40 ${x} ${y})` }, g); }
            text(A, g, 420, 230, tot >= 10 ? '💡' : '🕯', { size: 40 });
            for (let i = 0; i < Wd; i++) { const x = 360 + i * 55; A.svgEl('line', { x1: x, y1: 260, x2: x, y2: 40, stroke: 'var(--ink)', 'stroke-width': 3 }, g); text(A, g, x, 52, wind === 'strong' ? '✳' : '✢', { size: 34, fill: 'var(--t2)' }); }
            text(A, g, 420, 300, sun === 'sunny' ? '☀' : '☁', { size: 22 });
            const all = Math.min(prod('sunny', 'strong'), prod('sunny', 'weak'), prod('cloudy', 'strong'), prod('cloudy', 'weak'));
            A.read(A.M(`발전 **${tot.toFixed(1)} kWh** / 필요 10 kWh · ${tot >= 10 ? '충분 ✅' : '부족 ⚠'}`) + '<br>' + A.M(`설치 비용 **${cost.toLocaleString()}만 원** · 가장 나쁜 날씨 발전량 **${all.toFixed(1)} kWh**`));
            A.setBar(A.M('태양광은 맑은 낮에, 풍력은 바람 센 날에 — **함께 쓰면** 날씨 걱정이 줄어요'));
            A.check({ solarOnly: Wd === 0 && sun === 'sunny' && tot >= 10, cloudy: sun === 'cloudy' && tot >= 10, all: all >= 10 && cost <= 5000 });
          }
          A.missions([
            { t: '맑은 날, 풍력 없이 태양광만으로 10 kWh를 만드세요.', ok: s => s.solarOnly },
            { t: '흐린 날에도 10 kWh 이상 만드세요.', ok: s => s.cloudy },
            { t: '네 가지 날씨 모두에서 10 kWh 이상, 비용 5,000만 원 이하로 설계하세요.', ok: s => s.all }
          ]);
          draw();
        } },
      gen: qs([
        ['신재생 에너지가 아닌 것은?', '석탄', ['태양광', '풍력', '지열'], '석탄은 화석 연료예요.'],
        ['태양광 발전의 약점은?', '밤이나 흐린 날에 발전량이 적다', ['연료비가 많이 든다', '온실가스를 많이 낸다', '바람이 필요하다'], '빛이 있어야 해요.'],
        ['남는 전기를 저장했다가 쓰는 장치는?', '에너지 저장 장치(ESS)', ['변압기', '발전기', '퓨즈'], '큰 배터리예요.'],
        ['1 kW 전기 기구를 3시간 쓰면 전력량은?', '3 kWh', ['1 kWh', '0.3 kWh', '30 kWh'], '1 × 3 = 3이에요.'],
        ['바람의 운동 에너지로 전기를 만드는 발전은?', '풍력 발전', ['수력 발전', '태양열 발전', '원자력 발전'], '날개가 돌아요.'],
        ['여러 신재생 에너지를 함께 쓰는 까닭은?', '날씨에 따른 발전량 변화를 보완하려고', ['비용을 늘리려고', '온실가스를 늘리려고', '전기를 덜 만들려고'], '서로의 약점을 메워요.']
      ]),
      summary: ['신재생 에너지: 태양·바람·물·지열 등, 고갈되지 않고 온실가스 적음', '태양광은 낮·맑은 날, 풍력은 바람 센 날에 많이 발전', '여러 방식 + 에너지 저장 장치로 보완, 비용까지 고려해 설계'] },

    /* ───────── 6. 정투상도 ───────── */
    { id: 'tg-6', part: P2, t: '제도: 입체를 정투상도로 그리기', lead: '쌓기나무를 앞·위·옆에서 본 모양을 찾아요.',
      tool: { t: '정투상도 퍼즐', d: '쌓기나무 입체를 보고 정면도·평면도·우측면도를 골라 맞히기', icon: 'cube', field: '제도' },
      words: [['제도', '물체의 모양과 크기를 일정한 규칙에 따라 그리는 것'], ['정투상도', '물체를 정면·위·옆에서 수직으로 본 모양을 각각 그린 그림'], ['정면도', '물체를 앞에서 본 모양'], ['평면도', '물체를 위에서 내려다본 모양'], ['우측면도', '물체를 오른쪽에서 본 모양'], ['등각 투상도', '물체의 세 면을 120°씩 같은 각으로 나타낸 입체 그림']],
      video: [
        { say: '물건을 만들려면 모양을 정확히 전달하는 그림이 필요해요. 입체를 비스듬히 본 **등각 투상도**는 이해하기 쉽지만, 정확한 크기를 재기는 어려워요.',
          run: S => { S.clear(); S.title('t', '등각 투상도'); S.path('c', 'M480 160 L600 230 L600 370 L480 440 L360 370 L360 230Z', { color: 'y', w: 3 }); S.path('c2', 'M360 230 L480 300 L600 230 M480 300 L480 440', { color: 'y', w: 3 }); } },
        { say: '그래서 **정면, 위, 오른쪽**에서 똑바로 본 모양을 따로 그려요. 이것이 **정투상도**예요. 정면도를 기준으로 평면도는 아래(또는 위), 우측면도는 오른쪽에 놓아요.',
          run: S => { S.clear(); S.title('t', '정투상도'); S.rect('f', 300, 150, 140, 140, { color: 'y', rx: 4 }); S.txt('a', '정면도', 370, 225, { size: 22 }); S.rect('s', 480, 150, 140, 140, { color: 'g', rx: 4 }); S.txt('b', '우측면도', 550, 225, { size: 22, color: 'g' }); S.rect('p', 300, 330, 140, 140, { color: 'b', rx: 4 }); S.txt('c', '평면도', 370, 405, { size: 22, color: 'b' }); } },
        { say: '쌓기나무로 연습해 봐요. 정면도는 앞에서 볼 때 **각 줄의 가장 높은 층**이 보여요. 평면도는 위에서 볼 때 **나무가 놓인 칸**이 보이고요.',
          run: S => { S.clear(); S.title('t', '가장 높은 층이 보여요'); [[1, 3], [2, 1], [3, 2]].forEach(([i, h]) => { for (let z = 0; z < h; z++) S.rect('b' + i + z, 260 + i * 90, 400 - (z + 1) * 80, 80, 80, { color: 'y', fill: 'y', fo: .3 }); }); S.txt('a', '정면도: 3 · 1 · 2층', 480, 460, { size: 26, color: 'y' }); } }
      ],
      lab: { intro: '왼쪽 위 입체를 보고, 물어보는 방향에서 본 모양을 네 개 중에서 고르세요. **정면**은 화살표 쪽, 숫자는 그 칸에 쌓인 층수예요.',
        mount(A) {
          let H, kind, opts, ans, score = 0, got = { f: 0, t: 0, r: 0 }, lock = false;
          const KN = { f: '정면도 (앞에서)', t: '평면도 (위에서)', r: '우측면도 (오른쪽에서)' };
          const B = board(A);
          const sv = A.svgEl('svg', { viewBox: '0 0 520 260', width: '100%' }, B), g = A.svgEl('g', {}, sv);
          const q = div(B, 'gk-card big'), row = div(B, 'gk-row'), fb = div(B, 'gk-card');
          row.style.justifyContent = 'center';
          A.button('다음 문제', () => next(), true);
          A.choice('물어볼 방향', [['any', '섞어서'], ['f', '정면도'], ['t', '평면도'], ['r', '우측면도']], 'any', v => { mode = v; next(); });
          let mode = 'any';
          function view(H, k) {
            if (k === 't') return [2, 1, 0].map(y => [0, 1, 2].map(x => H[y][x] > 0 ? 1 : 0));
            const col = k === 'f' ? [0, 1, 2].map(x => Math.max(H[0][x], H[1][x], H[2][x])) : [0, 1, 2].map(y => Math.max(...H[y]));
            return [2, 1, 0].map(z => col.map(h => h > z ? 1 : 0));
          }
          const key = v => v.map(r => r.join('')).join('/');
          function mutate(v) { const c = v.map(r => r.slice()); const n = ri(1, 2); for (let i = 0; i < n; i++) { const y = ri(0, 2), x = ri(0, 2); c[y][x] ^= 1; } if (kind !== 't') { for (let x = 0; x < 3; x++) { let h = 0; for (let z = 2; z >= 0; z--) if (c[z][x]) h = Math.max(h, 3 - z); for (let z = 0; z < 3; z++) c[z][x] = (3 - z) <= h ? 1 : 0; } } return c; }
          function next() {
            do { H = [0, 1, 2].map(() => [0, 1, 2].map(() => Math.random() < 0.25 ? 0 : ri(1, 3))); } while (H.flat().filter(x => x).length < 5);
            kind = mode === 'any' ? ['f', 't', 'r'][ri(0, 2)] : mode;
            const right = view(H, kind), seen = new Set([key(right)]); opts = [right];
            let guard = 0;
            const others = ['f', 't', 'r'].filter(k => k !== kind && (kind === 't' || k !== 't')).map(k => view(H, k));
            others.forEach(v => { if (opts.length < 4 && !seen.has(key(v))) { seen.add(key(v)); opts.push(v); } });
            while (opts.length < 4 && guard++ < 200) { const m = mutate(right); if (!seen.has(key(m)) && m.flat().some(x => x)) { seen.add(key(m)); opts.push(m); } }
            opts = shuffle(opts); ans = opts.findIndex(v => key(v) === key(right)); lock = false;
            fb.innerHTML = '네 개 중에서 골라 보세요.';
            draw();
          }
          function P(x, y, z) { const c = 26, h = 15, s = 30; return [150 + (x + y) * c, 170 + (x - y) * h - z * s]; }
          function poly(pts, fill) { A.svgEl('path', { d: 'M' + pts.map(p => p.join(' ')).join('L') + 'Z', fill, stroke: '#2b2b2b', 'stroke-width': 1.2 }, g); }
          function draw() {
            g.innerHTML = '';
            // 바닥판
            poly([P(0, 0, 0), P(3, 0, 0), P(3, 3, 0), P(0, 3, 0)], 'var(--sunk)');
            const cubes = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) for (let z = 0; z < H[y][x]; z++) cubes.push([x, y, z]);
            cubes.sort((a, b) => (b[1] - a[1]) || (a[0] - b[0]) || (a[2] - b[2]));
            cubes.forEach(([x, y, z]) => {
              poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#FFD866');
              poly([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], '#E8A93A');
              poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#C98A2A');
            });
            const [ax, ay] = P(1.5, 0, 0);
            A.svgEl('path', { d: `M${ax - 40} ${ay + 50} L${ax - 12} ${ay + 17}`, stroke: 'var(--t3)', 'stroke-width': 4 }, g); A.svgEl('path', { d: `M${ax - 6} ${ay + 10} L${ax - 22} ${ay + 18} L${ax - 12} ${ay + 27}Z`, fill: 'var(--t3)' }, g);
            text(A, g, ax - 52, ay + 66, '정면', { size: 14, bold: true, fill: 'var(--t3)' });
            const [bx, by] = P(3, 1.5, 0);
            text(A, g, bx + 46, by + 4, '오른쪽 →', { size: 12, fill: 'var(--muted)' });
            // 평면 숫자 지도
            text(A, g, 430, 30, '위에서 본 층수', { size: 12, fill: 'var(--muted)' });
            for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const cx = 385 + x * 30, cy = 50 + (2 - y) * 30; A.svgEl('rect', { x: cx, y: cy, width: 28, height: 28, rx: 4, fill: H[y][x] ? 'var(--t1)' : 'var(--sunk)', 'fill-opacity': H[y][x] ? .35 : 1 }, g); text(A, g, cx + 14, cy + 19, H[y][x] ? String(H[y][x]) : '', { size: 13, bold: true }); }
            text(A, g, 430, 158, '▲ 정면 쪽', { size: 11, fill: 'var(--t3)' });
            q.innerHTML = `<b>${KN[kind]}</b>는 어느 것일까요?`;
            row.innerHTML = '';
            opts.forEach((v, i) => {
              const b = div(row, 'gk-chip');
              b.style.padding = '8px';
              b.innerHTML = `<svg width="78" height="78" viewBox="0 0 78 78">${v.map((r, y) => r.map((c, x) => `<rect x="${3 + x * 24}" y="${3 + y * 24}" width="24" height="24" fill="${c ? 'var(--t2)' : 'none'}" fill-opacity=".55" stroke="${c ? 'var(--ink)' : 'var(--line)'}" stroke-width="${c ? 1.6 : 1}"/>`).join('')).join('')}</svg>`;
              b.onclick = () => {
                if (lock) return; lock = true;
                if (i === ans) { score++; got[kind]++; A.sfx('ok'); b.classList.add('ok'); fb.innerHTML = '✅ 정답! ' + (kind === 't' ? '위에서 보면 쌓기나무가 놓인 칸만 보여요.' : '각 줄에서 가장 높은 층까지 보여요.'); setTimeout(next, 1100); }
                else { A.sfx('bad'); b.classList.add('bad'); row.children[ans].classList.add('ok'); fb.innerHTML = '❌ 초록색이 정답이에요. ' + (kind === 'r' ? '오른쪽에서 보면 왼쪽이 정면 쪽이에요.' : '숫자 지도를 보며 다시 생각해 보세요.'); setTimeout(next, 1900); }
                upd();
              };
            });
            upd();
          }
          function upd() { A.read(A.M(`맞힌 문제 **${score}** · 정면도 ${got.f} · 평면도 ${got.t} · 우측면도 ${got.r}`)); A.setBar(A.M('정면도·우측면도: 각 줄의 **가장 높은 층** · 평면도: 나무가 **놓인 칸**')); A.check({ score, got: Object.assign({}, got) }); }
          A.missions([
            { t: '정면도를 맞히세요.', ok: s => s.got.f >= 1 },
            { t: '평면도와 우측면도도 하나씩 맞히세요.', ok: s => s.got.t >= 1 && s.got.r >= 1 },
            { t: '모두 합쳐 6문제를 맞히세요.', ok: s => s.score >= 6 }
          ]);
          next();
        } },
      gen: qs([
        ['물체를 위에서 내려다본 모양을 그린 것은?', '평면도', ['정면도', '우측면도', '등각 투상도'], '위에서 본 모양이에요.'],
        ['정투상도에서 기준이 되는 그림은?', '정면도', ['평면도', '우측면도', '배면도'], '물체의 특징이 잘 보이는 면을 정면으로 해요.'],
        ['세 면을 120°씩 같은 각으로 나타낸 입체 그림은?', '등각 투상도', ['정투상도', '사투상도', '전개도'], '입체감이 있어요.'],
        ['쌓기나무의 정면도에는 무엇이 나타나나요?', '앞에서 볼 때 각 줄의 가장 높은 층', ['모든 쌓기나무의 수', '위에서 본 칸', '뒤쪽 줄만'], '앞에서는 높이가 보여요.'],
        ['물체의 모양과 크기를 일정한 규칙으로 그리는 것은?', '제도', ['조립', '가공', '설계 변경'], '제품을 만드는 약속된 그림이에요.'],
        ['제3각법에서 우측면도는 정면도의 어느 쪽에 그리나요?', '오른쪽', ['왼쪽', '아래쪽', '위쪽'], '오른쪽에서 본 모양을 오른쪽에 그려요.']
      ]),
      summary: ['제도: 규칙에 따라 물체의 모양·크기를 그리기', '정투상도: 정면도(기준) · 평면도(위) · 우측면도(오른쪽)', '쌓기나무: 정면·측면도는 줄마다 최고 층, 평면도는 놓인 칸'] }
  ];
})();
