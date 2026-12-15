/* 영어 — 문장의 구조 / 동사와 표현 */
(function () {
  const { qs, board, order, bins, match, card, div, esc, svg, text } = window.SK;
  const P1 = 'Ⅰ. 문장의 구조', P2 = 'Ⅱ. 동사와 표현';
  const chips = (A, parent, list, on) => { const r = div(parent, 'gk-row'); list.forEach((x, i) => { const b = document.createElement('button'); b.className = 'gk-chip'; b.textContent = Array.isArray(x) ? x[1] : x; b.onclick = () => { r.querySelectorAll('.gk-chip').forEach(y => y.classList.toggle('sel', y === b)); on(Array.isArray(x) ? x[0] : x, i, b); }; r.appendChild(b); }); return r; };

  window.ENG1 = [
    /* ───────── 1. 문장의 5형식 ───────── */
    { id: 'en-1', part: P1, t: '문장의 5형식', lead: '동사 뒤에 무엇이 오느냐로 문장의 뼈대가 정해져요.',
      tool: { t: '영어 문장 조립기', d: '단어 블록을 순서대로 맞추고, 문장을 1~5형식으로 나누기', icon: 'build', field: '문장 구조' },
      words: [['S (Subject)', '주어 — 동작의 주인 (I, She, The dog)'], ['V (Verb)', '동사 — 동작이나 상태 (run, is, gave)'], ['O (Object)', '목적어 — 동작의 대상 (~을/를)'], ['C (Complement)', '보어 — 주어나 목적어를 보충 설명 (happy, a doctor)'], ['IO / DO', '간접목적어(~에게) / 직접목적어(~을) — 4형식']],
      video: [
        { say: '영어 문장은 **주어(S)와 동사(V)**로 시작해요. 동사 뒤에 무엇이 오느냐에 따라 문장을 **다섯 가지 형식**으로 나눌 수 있어요. 우리말과 달리 영어는 **순서**가 뜻을 정해요.',
          run: S => { S.clear(); S.title('t', '영어 문장의 뼈대'); [['S', 'I', 'y'], ['V', 'love', 'r'], ['O', 'music', 'b']].forEach(([a, b, c], i) => { S.rect('r' + i, 210 + i * 190, 210, 160, 90, { color: c, rx: 14 }); S.txt('w' + i, b, 290 + i * 190, 265, { size: 34 }); S.txt('l' + i, a, 290 + i * 190, 340, { color: c }); }); S.txt('a', '순서가 바뀌면 뜻이 바뀌어요: Music loves I. (✗)', 480, 420, { size: 20, color: 'm' }); } },
        { say: '**1형식**은 S+V만으로 완전해요(Birds fly). **2형식**은 S+V+C, 보어가 주어를 설명해요(She is happy). **3형식**은 S+V+O, 목적어가 있어요(I like pizza).',
          run: S => { S.clear(); S.title('t', '1 · 2 · 3형식'); [['1형식  S V', 'Birds fly.'], ['2형식  S V C', 'She is happy.'], ['3형식  S V O', 'I like pizza.']].forEach(([a, b], i) => { S.txt('a' + i, a, 260, 200 + i * 90, { color: 'y', size: 28 }); S.txt('b' + i, b, 650, 200 + i * 90, { size: 34 }); }); } },
        { say: '**4형식**은 S+V+IO+DO, "누구에게 무엇을" 주는 문장이에요(He gave me a book). **5형식**은 S+V+O+OC, 목적어를 보충하는 목적격 보어가 와요(They call him Tom).',
          run: S => { S.clear(); S.title('t', '4 · 5형식'); S.txt('a', '4형식  S V IO DO', 480, 190, { color: 'g', size: 28 }); S.txt('a2', 'He gave me a book.', 480, 250, { size: 36 }); S.txt('a3', '나에게(IO) 책을(DO)', 480, 295, { size: 20 }); S.txt('b', '5형식  S V O OC', 480, 370, { color: 'p', size: 28 }); S.txt('b2', 'They call him Tom.', 480, 430, { size: 36 }); } },
        { say: '4형식은 전치사를 써서 3형식으로 바꿀 수 있어요. "He gave me a book"은 "He gave a book **to** me". give, send, show는 to, buy, make, cook은 **for**를 써요.',
          run: S => { S.clear(); S.title('t', '4형식 → 3형식'); S.txt('a', 'He gave me a book.', 480, 210, { size: 34 }); S.line('l', 480, 240, 480, 300, { color: 'y', arrow: true }); S.txt('b', 'He gave a book to me.', 480, 350, { size: 34, color: 'y' }); S.txt('c', 'to: give · send · show · tell    for: buy · make · cook', 480, 430, { size: 20, color: 'm' }); } }
      ],
      lab: { intro: '블록 두 개를 차례로 누르면 자리가 바뀌어요. 흩어진 단어를 **바른 영어 문장**으로 맞추면 S·V·O·C가 보여요. 그다음 문장을 형식별로 나눠 보세요.',
        mount(A) {
          const SEN = [
            { w: ['The baby', 'smiled', 'happily.'], r: 'S · V · (수식어) → 1형식' },
            { w: ['My sister', 'became', 'a nurse.'], r: 'S · V · C → 2형식' },
            { w: ['Tom', 'sent', 'me', 'a postcard.'], r: 'S · V · IO · DO → 4형식' },
            { w: ['The news', 'made', 'us', 'sad.'], r: 'S · V · O · OC → 5형식' }
          ];
          const B = board(A);
          let si = 0; const solved = new Set(); let sortSt = { ok: false, placed: 0, total: 8, miss: 0 };
          const host = div(B, ''); const res = card(B, '');
          const nb = document.createElement('button'); nb.className = 'btn sm'; nb.textContent = '다음 문장 →'; div(B, 'gk-row').appendChild(nb);
          nb.onclick = () => { si = (si + 1) % SEN.length; build(); };
          function build() {
            host.innerHTML = ''; res.innerHTML = '<span style="color:var(--muted)">바른 순서로 맞춰 보세요</span>';
            order(A, host, { items: SEN[si].w, label: `문장 ${si + 1} / ${SEN.length}`, onChange: st => { if (st.ok) { solved.add(si); res.innerHTML = `<b>${esc(SEN[si].w.join(' '))}</b><br><span style="color:var(--brand)">${esc(SEN[si].r)}</span>`; } upd(); } });
          }
          div(B, 'gk-cap', '문장 형식 나누기');
          bins(A, B, { bins: [['1', '1형식 SV'], ['2', '2형식 SVC'], ['3', '3형식 SVO'], ['4', '4형식 SVIODO'], ['5', '5형식 SVOOC']],
            items: [['The sun rises.', '1'], ['He looks tired.', '2'], ['I ate an apple.', '3'], ['She told us a story.', '4'], ['We named the dog Max.', '5'], ['The soup smells good.', '2'], ['Mom bought me shoes.', '4'], ['Music makes me happy.', '5']],
            onChange: s => { sortSt = s; upd(); } });
          function upd() {
            A.read(A.M(`맞춘 문장 **${solved.size} / ${SEN.length}** · 형식 나누기 ${sortSt.placed}/${sortSt.total} (틀림 ${sortSt.miss})`));
            A.setBar(A.M('1 SV · 2 SVC · 3 SVO · 4 SV IO DO · 5 SV O OC'));
            A.check({ solved, sort: sortSt });
          }
          A.missions([
            { t: '첫 문장을 바르게 맞추세요.', ok: s => s.solved.has(0) },
            { t: '네 문장을 모두 맞추세요.', ok: s => s.solved.size === 4 },
            { t: '문장 8개를 형식별로 모두 나누세요.', ok: s => s.sort.ok }
          ]);
          build(); upd();
        } },
      gen: qs([
        ['"She is happy."의 문장 형식은?', '2형식 (S V C)', ['1형식 (S V)', '3형식 (S V O)', '5형식 (S V O OC)'], 'happy가 주어를 설명하는 보어예요.'],
        ['"He gave me a book."에서 간접목적어는?', 'me', ['He', 'gave', 'a book'], '"~에게"에 해당해요.'],
        ['5형식 문장은?', 'They call him Tom.', ['Birds fly.', 'I like pizza.', 'He gave me a pen.'], 'Tom이 목적어 him을 보충해요.'],
        ['"He bought me a cake."를 3형식으로 바꿀 때 알맞은 전치사는?', 'for', ['to', 'of', 'with'], 'buy는 for를 써요.'],
        ['1형식 문장은?', 'The baby slept.', ['The baby is cute.', 'I love the baby.', 'They named the baby Ann.'], '주어와 동사만으로 완전해요.'],
        ['"The soup smells good."에서 good의 역할은?', '주격 보어', ['목적어', '부사', '목적격 보어'], '감각동사 뒤에는 형용사 보어가 와요.']
      ]),
      summary: ['1형식 S+V (Birds fly.)', '2형식 S+V+C (She is happy. / smell·look·sound + 형용사)', '3형식 S+V+O (I like pizza.)', '4형식 S+V+IO+DO (He gave me a book.) → 3형식: to(give·send) / for(buy·make)', '5형식 S+V+O+OC (They call him Tom. / It makes me happy.)'] },

    /* ───────── 2. 관계대명사 ───────── */
    { id: 'en-2', part: P1, t: '관계대명사', lead: '두 문장을 하나로 — who, which, whose, that.',
      tool: { t: '문장 합치기 접착제', d: '두 문장을 알맞은 관계대명사로 이어 붙여 한 문장 만들기', icon: 'glue', field: '문장 구조' },
      words: [['관계대명사', '접속사와 대명사 역할을 함께 하며 두 문장을 잇는 말'], ['선행사', '관계대명사가 꾸미는 앞의 명사'], ['who', '선행사가 사람일 때 (주격·목적격)'], ['which', '선행사가 사물·동물일 때'], ['whose', '소유격 — "~의"'], ['that', '사람·사물 모두 가능 (콤마 뒤, 전치사 뒤 불가)']],
      video: [
        { say: '"I have a friend. **She** lives in Busan." 두 문장에 같은 사람이 나오지요? **관계대명사**를 쓰면 하나로 이을 수 있어요. "I have a friend **who** lives in Busan."',
          run: S => { S.clear(); S.title('t', '두 문장을 하나로'); S.txt('a', 'I have a friend.  She lives in Busan.', 480, 200, { size: 30 }); S.line('l', 480, 230, 480, 290, { color: 'y', arrow: true }); S.txt('b', 'I have a friend who lives in Busan.', 480, 340, { size: 30, color: 'y' }); S.txt('c', '선행사: a friend (사람) → who', 480, 410, { size: 22, color: 'g' }); } },
        { say: '선행사가 **사람**이면 who, **사물이나 동물**이면 which를 써요. **that**은 둘 다 쓸 수 있어요. "This is the book **which** I bought."',
          run: S => { S.clear(); S.title('t', 'who / which / that'); S.rect('a', 90, 170, 360, 200, { color: 'b', rx: 16 }); S.rect('b', 510, 170, 360, 200, { color: 'g', rx: 16 }); S.txt('al', '사람 → who', 270, 220, { color: 'b' }); S.txt('a1', 'the girl who sings', 270, 300, { size: 26 }); S.txt('bl', '사물·동물 → which', 690, 220, { color: 'g' }); S.txt('b1', 'the cat which sleeps', 690, 300, { size: 26 }); S.txt('c', 'that은 둘 다 OK', 480, 430, { color: 'y' }); } },
        { say: '"~의"라는 소유 관계를 나타낼 때는 **whose**를 써요. "I met a boy. **His** dog is huge." → "I met a boy **whose** dog is huge."',
          run: S => { S.clear(); S.title('t', '소유격 whose'); S.txt('a', 'I met a boy.  His dog is huge.', 480, 210, { size: 30 }); S.line('l', 480, 240, 480, 300, { color: 'y', arrow: true }); S.txt('b', 'I met a boy whose dog is huge.', 480, 350, { size: 30, color: 'y' }); } },
        { say: '관계대명사 뒤 문장에서 목적어 자리가 비면 **목적격**이에요. 목적격 관계대명사는 **생략**할 수 있어요. "This is the movie (which) I watched."',
          run: S => { S.clear(); S.title('t', '목적격은 생략 가능'); S.txt('a', 'This is the movie (which) I watched ___.', 480, 250, { size: 30 }); S.txt('b', 'watched의 목적어 자리가 비어 있어요', 480, 330, { size: 22, color: 'g' }); } }
      ],
      lab: { intro: '두 문장을 하나로 붙여 보세요. 빈칸에 들어갈 **관계대명사 접착제**를 고르면 돼요. 연속으로 맞히면 콤보가 올라가요!',
        mount(A) {
          const Q = [
            ['I have an uncle. He is a pilot.', 'I have an uncle ___ is a pilot.', 'who', '선행사 an uncle이 사람이에요.'],
            ['This is the bag. I bought it yesterday.', 'This is the bag ___ I bought yesterday.', 'which', '선행사 the bag이 사물이에요.'],
            ['I know a girl. Her father is a chef.', 'I know a girl ___ father is a chef.', 'whose', '"그녀의 아버지" — 소유 관계예요.'],
            ['Look at the dog. It is running fast.', 'Look at the dog ___ is running fast.', 'which', '선행사가 동물이에요.'],
            ['She is the singer. Everyone loves her.', 'She is the singer ___ everyone loves.', 'who', '사람 + 목적격 (whom도 가능)'],
            ['He wrote a book. Its cover is red.', 'He wrote a book ___ cover is red.', 'whose', '"그 책의 표지" — 사물에도 whose를 써요.']
          ];
          const B = board(A);
          let qi = 0, right = 0, combo = 0, best = 0, tries = 0; const got = new Set();
          const q1 = card(B, ''); const q2 = card(B, '', 'big');
          const row = div(B, 'gk-row');
          const fb = div(B, 'gk-cap');
          ['who', 'which', 'whose'].forEach(w => { const b = document.createElement('button'); b.className = 'gk-chip'; b.textContent = w; b.onclick = () => pick(w, b); row.appendChild(b); });
          function show() { const q = Q[qi]; q1.innerHTML = `<span style="color:var(--muted)">두 문장</span><br><b>${esc(q[0])}</b>`; q2.innerHTML = esc(q[1]).replace('___', '<span class="hl">&nbsp;?&nbsp;</span>'); fb.textContent = ''; row.querySelectorAll('.gk-chip').forEach(b => b.className = 'gk-chip'); }
          function pick(w, b) {
            const q = Q[qi]; tries++;
            if (w === q[2]) { right++; combo++; best = Math.max(best, combo); got.add(qi); b.classList.add('ok'); A.sfx('ok'); q2.innerHTML = esc(q[1]).replace('___', `<span class="hl">${w}</span>`); fb.textContent = '✓ ' + q[3]; setTimeout(() => { qi = (qi + 1) % Q.length; show(); upd(); }, 1300); }
            else { combo = 0; b.classList.add('bad'); A.sfx('bad'); fb.textContent = '✗ 다시! 선행사가 사람인지, 사물인지, "~의"인지 보세요.'; }
            upd();
          }
          function upd() {
            A.read(A.M(`맞힘 **${right}** · 콤보 **${combo}** (최고 ${best}) · 시도 ${tries}`));
            A.setBar(A.M('사람 → who · 사물/동물 → which · ~의 → whose · that은 who/which 대신'));
            A.check({ right, best, got });
          }
          A.missions([
            { t: '처음 문장을 바르게 합치세요.', ok: s => s.right >= 1 },
            { t: 'whose가 들어가는 문장을 맞히세요.', ok: s => s.got.has(2) || s.got.has(5) },
            { t: '6문장을 모두 맞히세요.', ok: s => s.got.size === 6 },
            { t: '콤보 4 이상을 만드세요.', ok: s => s.best >= 4 }
          ]);
          show(); upd();
        } },
      gen: qs([
        ['"I have a friend ___ lives in Seoul." 빈칸에 알맞은 것은?', 'who', ['which', 'whose', 'what'], '선행사가 사람이고 주어 역할이에요.'],
        ['"This is the pen ___ I lost." 빈칸에 알맞은 것은?', 'which', ['who', 'whose', 'where'], '선행사가 사물이에요.'],
        ['"I met a boy ___ dog is huge." 빈칸에 알맞은 것은?', 'whose', ['who', 'which', 'that'], '"소년의 개" — 소유격이에요.'],
        ['생략할 수 있는 관계대명사는?', '목적격 관계대명사', ['주격 관계대명사', '소유격 관계대명사', '모든 관계대명사'], '"the movie (that) I saw"처럼 생략해요.'],
        ['관계대명사 that을 쓸 수 없는 경우는?', '콤마(,) 뒤 계속적 용법', ['선행사가 사람일 때', '선행사가 사물일 때', '목적격일 때'], 'that은 계속적 용법과 전치사 뒤에 못 써요.'],
        ['"the girl who sings"에서 선행사는?', 'the girl', ['who', 'sings', 'the'], '관계대명사가 꾸미는 앞의 명사예요.']
      ]),
      summary: ['관계대명사 = 접속사 + 대명사, 앞의 명사(선행사)를 꾸며 줌', '사람 who · 사물/동물 which · 둘 다 that', '소유격 whose (~의) — 사람·사물 모두', '목적격 관계대명사는 생략 가능', 'that은 계속적 용법(콤마 뒤)·전치사 뒤 불가'] },

    /* ───────── 3. 수동태 ───────── */
    { id: 'en-3', part: P1, t: '수동태', lead: '"~가 …했다"를 "~이 …되었다"로 — 행동을 당한 쪽이 주인공.',
      tool: { t: '수동태 변신 로봇', d: '능동태 문장을 세 단계로 수동태로 바꾸기', icon: 'robot', field: '문장 구조' },
      words: [['능동태', '주어가 동작을 하는 문장 (Tom wrote the letter.)'], ['수동태', '주어가 동작을 받는 문장 — be + 과거분사(p.p.)'], ['과거분사 (p.p.)', 'write-wrote-written처럼 동사의 세 번째 형태'], ['by + 행위자', '수동태에서 동작을 한 사람 (생략 가능)']],
      video: [
        { say: '"Tom이 창문을 깼다"는 Tom이 주인공인 **능동태**예요. 창문을 주인공으로 하면 "창문이 Tom에 의해 깨졌다", 즉 **수동태**가 돼요. 행동을 당한 쪽을 강조하고 싶을 때 써요.',
          run: S => { S.clear(); S.title('t', '능동태 ↔ 수동태'); S.txt('a', 'Tom broke the window.', 480, 210, { size: 36 }); S.txt('a2', '능동태: Tom이 주인공', 480, 255, { size: 20, color: 'b' }); S.txt('b', 'The window was broken by Tom.', 480, 360, { size: 34, color: 'y' }); S.txt('b2', '수동태: 창문이 주인공', 480, 405, { size: 20, color: 'y' }); } },
        { say: '수동태 만드는 세 단계! ① 능동태의 **목적어를 주어로**, ② 동사를 **be + 과거분사**로, ③ 원래 주어는 **by + 목적격**으로 보내요.',
          run: S => { S.clear(); S.title('t', '수동태 3단계'); [['① 목적어 → 주어', 'the window → The window'], ['② 동사 → be + p.p.', 'broke → was broken'], ['③ 주어 → by + 목적격', 'Tom → by Tom']].forEach(([a, b], i) => { S.txt('a' + i, a, 260, 190 + i * 90, { color: 'y', size: 26 }); S.txt('b' + i, b, 680, 190 + i * 90, { size: 26 }); }); } },
        { say: 'be동사는 **시제와 주어**에 맞춰요. 현재면 am/is/are, 과거면 was/were, 미래면 will be예요. "The songs **are** loved by many people."',
          run: S => { S.clear(); S.title('t', 'be동사로 시제 표현'); [['현재', 'The room is cleaned every day.'], ['과거', 'The room was cleaned yesterday.'], ['미래', 'The room will be cleaned tomorrow.']].forEach(([a, b], i) => { S.txt('a' + i, a, 150, 200 + i * 90, { color: 'g' }); S.txt('b' + i, b, 560, 200 + i * 90, { size: 28 }); }); } },
        { say: '행위자가 누구인지 모르거나 중요하지 않으면 **by ~를 생략**해요. "English **is spoken** in many countries." 많은 나라 사람들이 말하니 by people은 빼요.',
          run: S => { S.clear(); S.title('t', 'by ~ 생략'); S.txt('a', 'English is spoken in many countries.', 480, 240, { size: 32 }); S.txt('b', '(by people) → 일반인이라 생략', 480, 310, { size: 24, color: 'm' }); } }
      ],
      lab: { intro: '능동태 문장을 고르고, **변신 단계 버튼**을 차례로 눌러 수동태로 바꿔 보세요. 단계마다 무엇이 바뀌는지 색으로 보여 줘요.',
        mount(A) {
          const S = [
            { a: ['Tom', 'broke', 'the window'], p: ['The window', 'was broken', 'by Tom'], be: 'was (과거, 단수)' },
            { a: ['Many people', 'love', 'this song'], p: ['This song', 'is loved', 'by many people'], be: 'is (현재, 단수)' },
            { a: ['My mom', 'made', 'these cookies'], p: ['These cookies', 'were made', 'by my mom'], be: 'were (과거, 복수)' },
            { a: ['Edison', 'invented', 'the light bulb'], p: ['The light bulb', 'was invented', 'by Edison'], be: 'was (과거, 단수)' },
            { a: ['The chef', 'will cook', 'dinner'], p: ['Dinner', 'will be cooked', 'by the chef'], be: 'will be (미래)' }
          ];
          const B = board(A);
          let si = 0, step = 0; const done = new Set();
          chips(A, B, S.map((x, i) => [i, x.a.join(' ') + '.']), i => { si = +i; step = 0; draw(); });
          const out = card(B, '', 'big'); const exp = div(B, 'gk-cap');
          const row = div(B, 'gk-row');
          const STEP = ['① 목적어를 주어 자리로', '② 동사를 be + p.p.로', '③ 원래 주어를 by ~로'];
          const bt = document.createElement('button'); bt.className = 'btn sm pri'; row.appendChild(bt);
          bt.onclick = () => { if (step < 3) { step++; A.sfx(step === 3 ? 'ok' : 'tick'); if (step === 3) done.add(si); } else step = 0; draw(); };
          function draw() {
            const s = S[si];
            const sub = step >= 1 ? `<span class="hl">${esc(s.p[0])}</span>` : esc(s.a[0]);
            const verb = step >= 2 ? `<span class="hl">${esc(s.p[1])}</span>` : esc(s.a[1]);
            const obj = step >= 1 ? '' : esc(s.a[2]);
            const by = step >= 3 ? ` <span class="hl">${esc(s.p[2])}</span>` : step >= 1 ? ` <span style="color:var(--muted)">(${esc(s.a[0])}…)</span>` : '';
            out.innerHTML = `${sub} ${verb} ${obj}${by}.`;
            exp.textContent = step === 0 ? '능동태 — 변신 버튼을 눌러 보세요' : step === 3 ? `완성! be동사: ${s.be}` : STEP[step - 1];
            bt.textContent = step < 3 ? STEP[step] + ' →' : '다시 ↺';
            A.read(A.M(`바꾼 문장 **${done.size} / ${S.length}**`));
            A.setBar(A.M('목적어 → 주어 · 동사 → be + p.p. · 주어 → by + 목적격'));
            A.check({ done, si });
          }
          A.missions([
            { t: '첫 문장을 수동태로 끝까지 바꾸세요.', ok: s => s.done.has(0) },
            { t: '복수 주어가 되어 were를 쓰는 문장을 바꾸세요.', ok: s => s.done.has(2) },
            { t: '미래 시제 문장을 수동태로 바꾸세요.', ok: s => s.done.has(4) },
            { t: '다섯 문장을 모두 바꾸세요.', ok: s => s.done.size === 5 }
          ]);
          draw();
        } },
      gen: qs([
        ['수동태의 기본 형태는?', 'be + 과거분사', ['have + 과거분사', 'be + -ing', 'do + 동사원형'], 'be + p.p.예요.'],
        ['"Tom wrote the letter."의 수동태는?', 'The letter was written by Tom.', ['The letter is written by Tom.', 'The letter wrote by Tom.', 'Tom was written the letter.'], '과거 → was + written.'],
        ['"These cookies ___ made by my mom." 빈칸은?', 'were', ['was', 'is', 'be'], '복수 주어 + 과거.'],
        ['"English is spoken in Canada."에서 by ~가 생략된 까닭은?', '행위자가 일반 사람이라서', ['문법적으로 틀려서', '미래 시제라서', '목적어가 없어서'], '누가 하는지 중요하지 않을 때 생략해요.'],
        ['미래 수동태로 알맞은 것은?', 'The bridge will be built.', ['The bridge will built.', 'The bridge will is built.', 'The bridge be will built.'], 'will be + p.p.예요.'],
        ['"invent"의 과거분사는?', 'invented', ['invent', 'inventing', 'invention'], '규칙 동사는 -ed를 붙여요.']
      ]),
      summary: ['수동태: 주어가 동작을 받음 — be + p.p. (+ by 행위자)', '만들기: ① 목적어→주어 ② 동사→be+p.p. ③ 주어→by+목적격', 'be동사로 시제·수 표현: is/are(현재), was/were(과거), will be(미래)', '행위자가 일반인·불분명하면 by ~ 생략'] }
  ];

  window.ENG2 = [
    /* ───────── 4. 시제 ───────── */
    { id: 'en-4', part: P2, t: '시제 — 현재완료까지', lead: '언제 일어났고, 지금까지 이어지는지 시간선 위에 그려 봐요.',
      tool: { t: '시제 타임라인', d: '시간(과거·현재·미래)과 모양(단순·진행·완료)을 골라 시간선과 문장 보기', icon: 'timeline', field: '동사' },
      words: [['단순 시제', '사실·습관·한 번 일어난 일 (I play / played / will play)'], ['진행 시제', 'be + -ing — 그 순간 진행 중인 일'], ['현재완료', 'have/has + p.p. — 과거에 시작해 지금과 연결된 일'], ['계속·경험·완료·결과', '현재완료의 네 가지 쓰임'], ['for / since', 'for + 기간(for 3 years), since + 시작 시점(since 2020)']],
      video: [
        { say: '영어 시제는 **때**(과거·현재·미래)와 **모양**(단순·진행·완료)을 조합해서 만들어요. 그래서 시간선 위에 그려 보면 쉽게 이해할 수 있어요.',
          run: S => { S.clear(); S.title('t', '시간선 위의 시제'); S.line('ax', 100, 300, 860, 300, { color: 'w', arrow: true }); [['과거', 230], ['현재', 480], ['미래', 730]].forEach(([n, x], i) => { S.line('k' + i, x, 285, x, 315, { color: 'w' }); S.txt('n' + i, n, x, 350, { color: 'y' }); }); S.txt('a', '때 × 모양(단순·진행·완료)', 480, 200, { size: 28 }); } },
        { say: '**진행 시제**는 be + -ing로, 그 순간 하고 있는 일이에요. "I am studying now." "I was sleeping when you called." 시간선 위에서 길게 이어진 막대로 그려요.',
          run: S => { S.clear(); S.title('t', '진행 시제 — be + -ing'); S.line('ax', 100, 300, 860, 300, { color: 'w', arrow: true }); S.rect('b', 380, 270, 200, 60, { color: 'b', fill: 'b', fo: .3 }); S.line('now', 480, 230, 480, 360, { color: 'y', dash: '6 6' }); S.txt('a', 'I am studying now.', 480, 420, { size: 32, color: 'b' }); } },
        { say: '**현재완료**는 have/has + p.p.예요. 과거에 시작한 일이 **지금까지 이어지거나 지금에 영향을 줄 때** 써요. "I have lived here **for** 5 years." 5년 전부터 지금까지 쭉 살고 있다는 뜻이에요.',
          run: S => { S.clear(); S.title('t', '현재완료 — have + p.p.'); S.line('ax', 100, 300, 860, 300, { color: 'w', arrow: true }); S.circ('s', 240, 300, 10, { fill: 'g', color: 'g' }); S.line('ar', 250, 300, 478, 300, { color: 'g', w: 8 }); S.line('now', 480, 230, 480, 360, { color: 'y', dash: '6 6' }); S.txt('a', '5년 전', 240, 350, { size: 20 }); S.txt('b', '지금', 480, 380, { size: 20, color: 'y' }); S.txt('c', 'I have lived here for 5 years.', 480, 440, { size: 30, color: 'g' }); } },
        { say: '현재완료는 **계속**(~해 왔다), **경험**(~해 본 적 있다), **완료**(막 ~했다), **결과**(~해 버렸다)로 쓰여요. 단, yesterday나 last year처럼 **분명한 과거 시점과는 쓰지 않아요**.',
          run: S => { S.clear(); S.title('t', '현재완료의 네 가지 쓰임'); [['계속', 'I have known him since 2020.'], ['경험', 'Have you ever been to Jeju?'], ['완료', 'I have just finished my homework.'], ['결과', 'She has lost her key.']].forEach(([a, b], i) => { S.txt('a' + i, a, 150, 180 + i * 70, { color: 'y' }); S.txt('b' + i, b, 560, 180 + i * 70, { size: 26 }); }); S.txt('x', '✗ I have seen him yesterday.', 480, 470, { size: 22, color: 'r' }); } }
      ],
      lab: { intro: '**때**와 **모양**을 골라 보세요. 시간선 위에 그 시제가 그려지고 "I (play) soccer" 문장이 바뀌어요.',
        mount(A) {
          const T = { past: '과거', pres: '현재', fut: '미래' }, F = { s: '단순', p: '진행', f: '완료' };
          const SENT = {
            'past-s': ['I played soccer yesterday.', '과거 단순 — 끝난 일'], 'pres-s': ['I play soccer every day.', '현재 단순 — 습관·사실'], 'fut-s': ['I will play soccer tomorrow.', '미래 단순 — 할 일'],
            'past-p': ['I was playing soccer at 5 p.m.', '과거 진행 — 그때 하던 중'], 'pres-p': ['I am playing soccer now.', '현재 진행 — 지금 하는 중'], 'fut-p': ['I will be playing soccer at 5 tomorrow.', '미래 진행 — 그때 하는 중일 것'],
            'past-f': ['I had played soccer before it rained.', '과거완료 — 과거보다 더 이전'], 'pres-f': ['I have played soccer for 3 years.', '현재완료 — 과거부터 지금까지'], 'fut-f': ['I will have played soccer for 4 years next year.', '미래완료 — 미래 시점까지']
          };
          let t = 'pres', f = 's'; const seen = new Set();
          A.choice('때', Object.entries(T), t, v => { t = v; draw(); });
          A.choice('모양', Object.entries(F), f, v => { f = v; draw(); });
          const s = svg(A, 640, 300), g = A.svgEl('g', {}, s);
          function draw() {
            g.innerHTML = '';
            const X = { past: 160, pres: 340, fut: 520 }, x = X[t];
            A.svgEl('line', { x1: 40, y1: 150, x2: 610, y2: 150, stroke: 'var(--ink)', 'stroke-width': 2 }, g);
            A.svgEl('path', { d: 'M610 150l-10 -6v12z', fill: 'var(--ink)' }, g);
            Object.entries(X).forEach(([k, xx]) => { A.svgEl('line', { x1: xx, y1: 140, x2: xx, y2: 160, stroke: 'var(--muted)' }, g); text(A, g, xx, 190, T[k], { size: 14, fill: k === 'pres' ? 'var(--bad)' : 'var(--muted)', bold: k === 'pres' }); });
            A.svgEl('line', { x1: 340, y1: 70, x2: 340, y2: 220, stroke: 'var(--bad)', 'stroke-dasharray': '5 5' }, g);
            if (f === 's') A.svgEl('circle', { cx: x, cy: 150, r: 12, fill: 'var(--t2)' }, g);
            if (f === 'p') A.svgEl('rect', { x: x - 60, y: 135, width: 120, height: 30, rx: 8, fill: 'var(--t2)', 'fill-opacity': .5, stroke: 'var(--t2)' }, g);
            if (f === 'f') { const s0 = x - 150; A.svgEl('circle', { cx: s0, cy: 150, r: 8, fill: 'var(--ok)' }, g); A.svgEl('line', { x1: s0, y1: 150, x2: x, y2: 150, stroke: 'var(--ok)', 'stroke-width': 8 }, g); A.svgEl('path', { d: `M${x} 150l-14 -10v20z`, fill: 'var(--ok)' }, g); text(A, g, s0, 125, '시작', { size: 12, fill: 'var(--ok)' }); }
            const [sen, ex] = SENT[t + '-' + f];
            text(A, g, 320, 255, sen, { size: 20, bold: true });
            text(A, g, 320, 282, ex, { size: 14, fill: 'var(--muted)' });
            seen.add(t + '-' + f);
            A.read(A.M(`**${T[t]} ${F[f]}** · ${sen}`));
            A.setBar(A.M('진행 = be + -ing · 완료 = have/had/will have + p.p.'));
            A.check({ seen, t, f });
          }
          A.missions([
            { t: '현재완료를 만들어 보세요.', ok: s => s.seen.has('pres-f') },
            { t: '과거 진행을 만들어 보세요.', ok: s => s.seen.has('past-p') },
            { t: '9가지 시제를 모두 살펴보세요.', ok: s => s.seen.size === 9 }
          ]);
          draw();
        } },
      gen: qs([
        ['"I ___ here since 2020." 빈칸에 알맞은 것은?', 'have lived', ['lived', 'am living', 'will live'], 'since + 시작 시점 → 현재완료(계속).'],
        ['현재완료와 함께 쓸 수 없는 말은?', 'yesterday', ['since 2019', 'for two years', 'ever'], '분명한 과거 시점은 과거 시제와 써요.'],
        ['"She ___ TV when I came home." 빈칸은?', 'was watching', ['watches', 'has watched', 'will watch'], '과거 그 순간 하던 일 → 과거 진행.'],
        ['"Have you ever been to Jeju?"의 현재완료 쓰임은?', '경험', ['계속', '완료', '결과'], 'ever — "~해 본 적 있니?"'],
        ['"for" 뒤에 오는 것은?', '기간 (three years)', ['시작 시점 (2020)', '장소', '사람'], 'since 뒤에는 시작 시점이 와요.'],
        ['"He has lost his wallet."이 뜻하는 것은?', '지갑을 잃어버려서 지금도 없다', ['지갑을 찾았다', '지갑을 잃어버린 적이 있다', '지갑을 잃어버릴 것이다'], '현재완료 결과 용법이에요.']
      ]),
      summary: ['시제 = 때(과거·현재·미래) × 모양(단순·진행·완료)', '진행: be + -ing (그 순간 하는 중)', '현재완료: have/has + p.p. — 과거에서 지금까지 (계속·경험·완료·결과)', 'for + 기간 / since + 시작 시점', '분명한 과거 표현(yesterday, ago, last ~)은 과거 시제와'] },

    /* ───────── 5. to부정사와 동명사 ───────── */
    { id: 'en-5', part: P2, t: 'to부정사와 동명사', lead: 'want to go? enjoy going? 동사마다 짝꿍이 달라요.',
      tool: { t: '동사 짝꿍 분류기', d: 'to부정사만, 동명사만, 둘 다 오는 동사를 상자에 나누기', icon: 'pair', field: '동사' },
      words: [['to부정사', 'to + 동사원형 — 명사·형용사·부사처럼 쓰임'], ['동명사', '동사원형 + -ing — 명사처럼 쓰임 ("~하는 것")'], ['want / hope / decide', 'to부정사를 목적어로 (앞으로 할 일)'], ['enjoy / finish / mind', '동명사를 목적어로 (이미 하거나 하는 일)'], ['remember to / -ing', 'to: (앞으로) ~할 것을 기억 / -ing: (과거에) ~한 것을 기억']],
      video: [
        { say: '동사를 명사처럼 쓰고 싶을 때 두 가지 방법이 있어요. **to + 동사원형**인 to부정사, 그리고 **동사원형 + -ing**인 동명사예요. "To swim is fun." "Swimming is fun." 둘 다 "수영하는 것"이에요.',
          run: S => { S.clear(); S.title('t', '동사를 명사처럼'); S.txt('a', 'To swim is fun.', 300, 240, { size: 34, color: 'b' }); S.txt('b', 'Swimming is fun.', 680, 240, { size: 34, color: 'g' }); S.txt('c', '"수영하는 것은 재미있다"', 480, 340, { size: 26 }); } },
        { say: '**want, hope, plan, decide, promise**는 to부정사를 좋아해요. 대체로 **앞으로 할 일**을 나타내기 때문이에요. "I want **to travel**."',
          run: S => { S.clear(); S.title('t', 'to부정사를 쓰는 동사'); S.txt('a', 'want · hope · plan · decide · promise · expect', 480, 230, { size: 28, color: 'b' }); S.txt('b', '→ 앞으로 할 일 (미래 지향)', 480, 300, { size: 24 }); S.txt('c', 'I decided to study abroad.', 480, 390, { size: 30, color: 'y' }); } },
        { say: '**enjoy, finish, mind, avoid, give up**은 동명사를 좋아해요. 이미 하고 있거나 한 일을 나타내요. "I **enjoy reading**." "Would you **mind opening** the window?"',
          run: S => { S.clear(); S.title('t', '동명사를 쓰는 동사'); S.txt('a', 'enjoy · finish · mind · avoid · give up · keep', 480, 230, { size: 28, color: 'g' }); S.txt('b', '→ 이미 하는 일·한 일', 480, 300, { size: 24 }); S.txt('c', 'I finished doing my homework.', 480, 390, { size: 30, color: 'y' }); } },
        { say: '**like, love, start, begin**은 둘 다 써도 뜻이 거의 같아요. 하지만 **remember, forget, stop**은 뜻이 달라져요. "remember **to call**"은 전화할 것을 기억하다, "remember **calling**"은 전화한 것을 기억하다예요.',
          run: S => { S.clear(); S.title('t', '뜻이 달라지는 동사'); S.txt('a', 'remember to call  → (앞으로) 전화할 것을 기억', 480, 210, { size: 24, color: 'b' }); S.txt('b', 'remember calling  → (전에) 전화한 것을 기억', 480, 280, { size: 24, color: 'g' }); S.txt('c', 'stop to smoke → 담배 피우려고 멈추다', 480, 370, { size: 22 }); S.txt('d', 'stop smoking → 담배를 끊다', 480, 420, { size: 22 }); } }
      ],
      lab: { intro: '동사 카드를 **짝꿍 상자**에 나눠 보세요. to부정사만 오는 동사, 동명사만 오는 동사, 둘 다 오는 동사가 있어요.',
        mount(A) {
          const B = board(A);
          let st = { ok: false, placed: 0, total: 12, miss: 0, last: null };
          const fb = card(B, '<span style="color:var(--muted)">카드를 나누면 예문이 나와요</span>');
          const EX = { want: 'I want to sleep.', hope: 'I hope to win.', decide: 'She decided to leave.', plan: 'We plan to visit Busan.', promise: 'He promised to help.', enjoy: 'I enjoy dancing.', finish: 'Finish eating first.', mind: 'Do you mind waiting?', avoid: 'Avoid eating late.', 'give up': "Don't give up trying.", like: 'I like to swim / swimming.', start: 'It started to rain / raining.' };
          bins(A, B, { bins: [['to', 'to부정사만 (to do)'], ['ing', '동명사만 (doing)'], ['both', '둘 다 OK']],
            items: [['want', 'to'], ['hope', 'to'], ['decide', 'to'], ['plan', 'to'], ['promise', 'to'], ['enjoy', 'ing'], ['finish', 'ing'], ['mind', 'ing'], ['avoid', 'ing'], ['give up', 'ing'], ['like', 'both'], ['start', 'both']],
            onChange: s => { st = s; if (s.last) fb.innerHTML = s.last.right ? `✓ <b>${esc(EX[s.last.item])}</b>` : `✗ <b>${esc(s.last.item)}</b>는 그 상자가 아니에요. 다시!`; upd(); } });
          function upd() {
            A.read(A.M(`나눈 카드 **${st.placed} / ${st.total}** · 틀림 ${st.miss}`));
            A.setBar(A.M('앞으로 할 일 → to · 하는/한 일 → -ing · like·start는 둘 다'));
            A.check(st);
          }
          A.missions([
            { t: 'to부정사 동사를 하나 넣으세요.', ok: s => s.placed >= 1 },
            { t: '12장을 모두 나누세요.', ok: s => s.ok },
            { t: '3번 이하로만 틀리고 모두 나누세요.', ok: s => s.ok && s.miss <= 3 }
          ]);
          upd();
        } },
      gen: qs([
        ['"I enjoy ___ music." 빈칸은?', 'listening to', ['to listen to', 'listen to', 'listened to'], 'enjoy는 동명사를 목적어로 써요.'],
        ['"She decided ___ abroad." 빈칸은?', 'to study', ['studying', 'study', 'studied'], 'decide는 to부정사를 써요.'],
        ['to부정사와 동명사를 모두 쓸 수 있고 뜻도 비슷한 동사는?', 'like', ['want', 'enjoy', 'finish'], 'like to swim = like swimming.'],
        ['"I remember meeting him."의 뜻은?', '그를 만났던 것을 기억한다', ['그를 만날 것을 기억한다', '그를 만나려고 기억한다', '그를 만나기를 원한다'], 'remember -ing = 과거의 일.'],
        ['"He stopped smoking."의 뜻은?', '담배를 끊었다', ['담배를 피우려고 멈췄다', '담배를 피우기 시작했다', '담배를 샀다'], 'stop -ing = ~하는 것을 멈추다.'],
        ['동명사만 목적어로 쓰는 동사는?', 'avoid', ['hope', 'plan', 'promise'], 'avoid, enjoy, finish, mind…']
      ]),
      summary: ['to부정사 = to + 동사원형 · 동명사 = 동사원형 + -ing (둘 다 "~하는 것")', 'to만: want, hope, plan, decide, promise, expect (앞으로 할 일)', '-ing만: enjoy, finish, mind, avoid, give up, keep', '둘 다(뜻 같음): like, love, start, begin', '뜻이 달라짐: remember/forget to(할 것) vs -ing(한 것), stop to(~하려고) vs -ing(~을 그만)'] },

    /* ───────── 6. 비교 표현 ───────── */
    { id: 'en-6', part: P2, t: '비교급과 최상급', lead: 'faster, the fastest, as fast as — 크기와 빠르기를 비교해요.',
      tool: { t: '동물 비교 레이스', d: '동물 두 마리를 골라 비교급·원급·최상급 문장 만들기', icon: 'race', field: '표현' },
      words: [['원급 비교', 'as + 원급 + as — "~만큼 …한"'], ['비교급', '-er than / more ~ than — "~보다 더 …한"'], ['최상급', 'the -est / the most ~ — "가장 …한"'], ['불규칙 변화', 'good-better-best, bad-worse-worst, many-more-most'], ['비교급 강조', 'much, far, even, a lot + 비교급 (much faster)']],
      video: [
        { say: '두 가지를 비교할 때는 **비교급 + than**을 써요. 짧은 단어는 -er(fast → faster), 긴 단어는 more(beautiful → more beautiful)를 붙여요. "A cheetah is **faster than** a horse."',
          run: S => { S.clear(); S.title('t', '비교급 — 더 …한'); S.txt('a', 'fast → faster     tall → taller', 480, 200, { size: 30 }); S.txt('b', 'big → bigger     easy → easier', 480, 260, { size: 30 }); S.txt('c', 'beautiful → more beautiful', 480, 320, { size: 30 }); S.txt('d', 'A cheetah is faster than a horse.', 480, 420, { size: 30, color: 'y' }); } },
        { say: '셋 이상 중에서 "가장"을 말할 때는 **the + 최상급**이에요. "The cheetah is **the fastest** animal on land." 긴 단어는 the most를 써요.',
          run: S => { S.clear(); S.title('t', '최상급 — 가장 …한'); [['🐆', 110], ['🐎', 70], ['🐕', 60], ['🐢', 10]].forEach(([e, v], i) => { S.rect('b' + i, 180, 160 + i * 70, v * 5, 50, { fill: i ? 'b' : 'y', fo: .5, color: i ? 'b' : 'y' }); S.txt('e' + i, e, 140, 195 + i * 70, { size: 30 }); }); S.txt('a', 'the fastest!', 820, 195, { size: 26, color: 'y' }); } },
        { say: '두 대상이 **같은 정도**일 때는 **as + 원급 + as**를 써요. "Tom is **as tall as** Jim." 부정하면 "not as tall as"로 "~만큼 …하지 않다"가 돼요.',
          run: S => { S.clear(); S.title('t', '원급 비교 — as … as'); S.rect('a', 330, 200, 80, 220, { fill: 'g', fo: .5, color: 'g' }); S.rect('b', 550, 200, 80, 220, { fill: 'g', fo: .5, color: 'g' }); S.txt('al', 'Tom', 370, 450, {}); S.txt('bl', 'Jim', 590, 450, {}); S.txt('c', 'Tom is as tall as Jim.', 480, 160, { size: 30, color: 'y' }); } },
        { say: '**불규칙 변화**는 외워야 해요. good-better-best, bad-worse-worst, many/much-more-most, little-less-least. 비교급을 강조할 때는 very가 아니라 **much, far, even**을 써요.',
          run: S => { S.clear(); S.title('t', '불규칙 변화'); [['good / well', 'better', 'best'], ['bad', 'worse', 'worst'], ['many / much', 'more', 'most'], ['little', 'less', 'least']].forEach((r, i) => r.forEach((w, j) => S.txt('w' + i + j, w, 220 + j * 260, 180 + i * 70, { size: 28, color: j ? 'y' : 'w' }))); S.txt('x', 'much better (O)   very better (X)', 480, 470, { size: 22, color: 'g' }); } }
      ],
      lab: { intro: '동물 두 마리를 골라 보세요. 속도 막대와 함께 **비교 문장**이 만들어져요. "최상급" 버튼을 누르면 가장 빠른 동물을 찾아요.',
        mount(A) {
          const AN = [['cheetah', '🐆', 110, '치타'], ['horse', '🐎', 88, '말'], ['lion', '🦁', 80, '사자'], ['dog', '🐕', 60, '개'], ['rabbit', '🐇', 60, '토끼'], ['elephant', '🐘', 40, '코끼리'], ['turtle', '🐢', 1, '거북']];
          let a = 0, b = 3, sup = false; const made = new Set();
          A.choice('동물 A', AN.map((x, i) => [i, x[1] + ' ' + x[3]]), a, v => { a = +v; sup = false; draw(); });
          A.choice('동물 B', AN.map((x, i) => [i, x[1] + ' ' + x[3]]), b, v => { b = +v; sup = false; draw(); });
          A.button('최상급 보기 🏆', () => { sup = true; draw(); }, true);
          const s = svg(A, 640, 360), g = A.svgEl('g', {}, s);
          function draw() {
            g.innerHTML = '';
            AN.forEach((x, i) => {
              const y = 20 + i * 40, hl = sup ? i === 0 : (i === a || i === b);
              text(A, g, 30, y + 22, x[1], { size: 22 });
              A.svgEl('rect', { x: 60, y: y + 6, width: x[2] * 4.4, height: 24, rx: 6, fill: hl ? 'var(--t2)' : 'var(--line)' }, g);
              text(A, g, 70 + x[2] * 4.4, y + 24, x[2] + ' km/h', { size: 12, anchor: 'start', fill: 'var(--muted)' });
            });
            const A1 = AN[a], B1 = AN[b];
            const ar = (w, cap) => { const x = /^[aeiou]/.test(w) ? 'an' : 'a'; return (cap ? x[0].toUpperCase() + x.slice(1) : x) + ' ' + w; };
            let sen, kind;
            if (sup) { sen = 'The cheetah is the fastest animal on land.'; kind = 'sup'; }
            else if (a === b) { sen = '같은 동물을 골랐어요. 다른 동물을 골라 보세요!'; kind = ''; }
            else if (A1[2] === B1[2]) { sen = `${ar(A1[0], 1)} is as fast as ${ar(B1[0])}.`; kind = 'as'; }
            else if (A1[2] > B1[2]) { sen = `${ar(A1[0], 1)} is faster than ${ar(B1[0])}.`; kind = 'er'; }
            else { sen = `${ar(A1[0], 1)} is slower than ${ar(B1[0])}. (not as fast as)`; kind = 'er'; }
            text(A, g, 320, 320, sen, { size: 18, bold: true, fill: 'var(--ink)' });
            if (kind) made.add(kind);
            A.read(A.M(`**${sen}**`));
            A.setBar(A.M('비교급 -er than · 원급 as … as · 최상급 the -est'));
            A.check({ made });
          }
          A.missions([
            { t: '"faster than" 문장을 만들어 보세요.', ok: s => s.made.has('er') },
            { t: '속도가 같은 두 동물로 "as fast as" 문장을 만들어 보세요.', ok: s => s.made.has('as') },
            { t: '최상급 문장을 보세요.', ok: s => s.made.has('sup') }
          ]);
          draw();
        } },
      gen: qs([
        ['"big"의 비교급은?', 'bigger', ['biger', 'more big', 'biggest'], '단모음+단자음 → 자음 하나 더 + er.'],
        ['"good"의 최상급은?', 'best', ['goodest', 'better', 'most good'], '불규칙 변화 good-better-best.'],
        ['"Tom is ___ tall as Jim." 빈칸은?', 'as', ['than', 'more', 'the'], '원급 비교 as … as.'],
        ['비교급을 강조할 수 없는 말은?', 'very', ['much', 'far', 'even'], 'very는 원급을 꾸며요.'],
        ['"beautiful"의 비교급은?', 'more beautiful', ['beautifuler', 'beautifullest', 'most beautiful'], '긴 단어는 more를 써요.'],
        ['"Seoul is the ___ city in Korea." 빈칸은?', 'largest', ['larger', 'large', 'more large'], 'the + 최상급.']
      ]),
      summary: ['비교급: -er / more + 원급 + than ("~보다 더")', '최상급: the -est / the most ("가장")', '원급: as + 원급 + as ("~만큼") / not as … as ("~만큼 …하지 않다")', '불규칙: good-better-best, bad-worse-worst, many/much-more-most', '비교급 강조: much, far, even, a lot (very ✗)'] }
  ];
})();
