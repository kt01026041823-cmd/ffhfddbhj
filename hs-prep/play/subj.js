/* 과목 놀이터 — 교과서 단원 자료(초1~고3)로 만드는 공통 게임 + 과목별 특별 게임 */
(function () {
  const { div, btn, ri, pick1, shuf, mc } = PG.util;
  const SID = window.PLAY_SID;
  PG.games.length = 0;
  PG.topics = [['개념 놀이', '#4C7DFF'], ['교과서 퀴즈', '#E5675A'], ['특별 게임', '#22A06B']];
  const add = (id, t, topic, icon, g, make, d, lv0) => PG.games.push({ id: SID + '-' + id, t, topic, icon, g, make, d, lv0 });
  const card = (el, html, sub) => div(el, 'eqcard txt', html + (sub ? `<small>${sub}</small>` : ''));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const clean = s => String(s).replace(/\*\*/g, '');

  const DEF = {
    kor: { title: '국어 놀이터', keys: ['국어'], grades: [1, 12], hello: '안녕! 오늘은 몽이랑 낱말 놀이, 맞춤법 놀이 해 볼까?' },
    eng: { title: '영어 놀이터', keys: ['영어'], grades: [3, 12], hello: 'Hello! 몽이랑 단어 듣고, 철자 맞히고, 퀴즈 풀어 보자!' },
    soc: { title: '사회·역사 놀이터', keys: ['사회', '역사'], grades: [3, 12], hello: '연표 퍼즐, 나라와 수도, 개념 카드로 사회를 정복해 볼까?' },
    sci: { title: '과학 놀이터', keys: ['과학'], grades: [3, 12], hello: '원소 기호, 단위, 과학 개념! 몽이랑 실험하듯 놀아 보자!' },
    eth: { title: '도덕·윤리 놀이터', keys: ['도덕'], grades: [3, 12], hello: '사상가와 개념을 카드로 익혀 볼까?' },
    tech: { title: '기술·정보 놀이터', keys: ['실과', '기술·가정', '정보'], grades: [5, 12], hello: '0과 1의 세계! 이진수와 기술 개념을 놀이로 익혀요.' },
    han: { title: '한문 놀이터', keys: ['한문'], grades: [7, 12], hello: '한자의 뜻과 음, 사자성어를 카드로 익혀 볼까?' },
    int: { title: '통합교과 놀이터', keys: ['통합'], grades: [1, 2], hello: '봄·여름·가을·겨울! 몽이랑 즐거운 생활 놀이 하자!' }
  };
  const D = DEF[SID];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  PG.subject = { id: SID, title: D.title, hello: D.hello, grades: range(...D.grades) };

  /* ───── 교과서 자료 모으기 ───── */
  const GKEY = { e1: 1, e2: 2, e3: 3, e4: 4, e5: 5, e6: 6, m1: 7, m2: 8, m3: 9, h1: 10, h2: 11, h3: 12 };
  const U = {};
  for (const k in (window.SCHD || {})) for (const key of D.keys) {
    const v = SCHD[k][key]; if (!v) continue;
    const arr = Array.isArray(v) ? v : Object.values(v).flat();
    (U[GKEY[k]] = U[GKEY[k]] || []).push(...arr.map(raw => ({
      title: clean(raw[0]),
      terms: (raw[2] || '').split('|').map(w => { const i = w.indexOf(':'); return [clean(w.slice(0, i).trim()), clean(w.slice(i + 1).trim())]; }).filter(w => w[0] && w[1]),
      qs: raw.slice(3).filter(q => Array.isArray(q) && q[1]).map(q => ({ q: clean(q[0]), a: clean(q[1]), w: q.slice(2, 5).filter(Boolean).map(clean), why: clean(q[5] || '') }))
    })));
  }
  const DG = Object.keys(U).map(Number).sort((a, b) => a - b);
  const poolG = g => { let b = null; for (const x of DG) if (x <= g) b = x; return b == null ? DG[0] : b; };
  /* 단원 강의에서 고른 단원만 연습할 때는 PG.focus 에 그 단원이 들어 있어요 */
  PG.focus = null;
  PG.units = g => (DG.length ? U[poolG(g)] : []);
  PG.unitGrade = g => poolG(g);
  const unitsFor = (g, k) => (PG.focus && PG.focus[k].length >= (k === 'terms' ? 3 : 1) ? [PG.focus] : U[poolG(g)]);
  const termsOf = g => unitsFor(g, 'terms').flatMap(u => u.terms.map(([t, d]) => ({ t, d, u: u.title })));
  const qsOf = g => unitsFor(g, 'qs').flatMap(u => u.qs.map(q => ({ ...q, u: u.title })));
  const allTerms = () => DG.flatMap(g => termsOf(g));
  const others = (it, T, key, n) => { const out = []; for (const x of shuf(T.filter(x => x.u === it.u)).concat(shuf(T)).concat(shuf(allTerms()))) { if (out.length >= n) break; if (x[key] !== it[key] && !out.includes(x[key]) && x.t !== it.t) out.push(x[key]); } return out; };
  const gname = g => (g <= 6 ? '초' + g : g <= 9 ? '중' + (g - 6) : '고' + (g - 9));

  if (DG.length) {
    const GR = [DG[0], D.grades[1]];
    add('card', '용어 카드', '개념 놀이', '🃏', GR, (lv, g) => {
      const T = termsOf(g), it = pick1(T), n = lv <= 1 ? 2 : 3;
      if (lv >= 4 && Math.random() < .5) return { q: `"${it.t}"의 뜻은?`, ans: it.d, mode: 'pick', long: true, opts: mc(it.d, others(it, T, 'd', n)), vis: el => card(el, esc(it.t), `${gname(poolG(g))} · ${esc(it.u)}`) };
      return { q: '설명에 알맞은 낱말(용어)은?', ans: it.t, mode: 'pick', long: it.t.length > 8, opts: mc(it.t, others(it, T, 't', n)), show: `${it.t}`, vis: el => card(el, esc(it.d), `${gname(poolG(g))} · ${esc(it.u)}`) };
    }, '설명을 읽고 알맞은 용어 고르기', 2);

    add('ox', 'OX 퀴즈', '개념 놀이', '⭕', GR, (lv, g) => {
      const T = termsOf(g), it = pick1(T), truth = Math.random() < .5, fake = others(it, T, 'd', 1)[0], d = truth || !fake ? it.d : fake, ans = truth || !fake ? '⭕ 맞아요' : '❌ 틀려요';
      return { q: '설명이 맞으면 ⭕, 틀리면 ❌', ans, mode: 'pick', opts: ['⭕ 맞아요', '❌ 틀려요'], show: `${ans} — ${it.t}: ${it.d}`, vis: el => card(el, `<b class="hl">${esc(it.t)}</b><br>${esc(d)}`, esc(it.u)) };
    }, '설명이 맞는지 틀렸는지 판단하기', 2);

    add('pair', '짝 맞추기', '개념 놀이', '🧩', GR, (lv, g) => {
      const T = termsOf(g), n = lv <= 2 ? 3 : lv <= 4 ? 4 : 5, set = []; for (const x of shuf(T)) { if (set.length >= n) break; if (!set.some(y => y.t === x.t || y.d === x.d)) set.push(x); }
      return {
        q: '용어를 누르고, 알맞은 설명을 눌러 짝을 지어요', show: set.map(x => `${x.t} = ${x.d}`).join(' / '),
        ui(el, done, kit) {
          const w = div(el, 'pairs'), L = div(w, 'pcol'), R = div(w, 'pcol r'); let sel = null, left = set.length, miss = 0;
          const lb = set.map(x => { const b = btn(L, 'pb', esc(x.t)); b.dataset.k = x.t; return b; }), rb = shuf(set).map(x => { const b = btn(R, 'pb d', esc(x.d)); b.dataset.k = x.t; return b; });
          lb.forEach(b => b.onclick = () => { if (b.disabled) return; kit.sfx('tap'); lb.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; });
          rb.forEach(b => b.onclick = () => {
            if (b.disabled || !sel) return;
            if (b.dataset.k === sel.dataset.k) { kit.sfx('coin'); [b, sel].forEach(x => { x.disabled = true; x.classList.remove('sel'); x.classList.add('yes'); }); sel = null; if (!--left) { if (miss) done(false); done(true); } }
            else { kit.sfx('bad'); miss++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); }
          });
        }
      };
    }, '용어와 설명을 짝짓기', 2);

    if (DG.some(g => U[g].some(u => u.qs.length))) add('quiz', '교과서 퀴즈', '교과서 퀴즈', '📝', GR, (lv, g) => {
      const Q = qsOf(g), it = pick1(Q), all = Q.map(x => x.a).filter(a => a !== it.a), wr = it.w.length ? it.w : shuf(all);
      const opts = mc(it.a, [...new Set(lv <= 1 ? wr.slice(0, 2) : wr.concat(shuf(all)))].filter(x => x !== it.a).slice(0, lv <= 1 ? 2 : 3));
      return { q: it.q, ans: it.a, mode: 'pick', long: opts.some(o => o.length > 7), opts, show: it.a + (it.why ? ` — ${it.why}` : ''), vis: el => card(el, `📘 ${esc(it.u)}`, `${gname(poolG(g))} 교과서`) };
    }, '교과서 단원 문제 풀기', 2);
  }

  /* ───── 과목별 특별 게임 ───── */
  const pickGame = (id, t, icon, g, bank, d) => add(id, t, '특별 게임', icon, g, bank, d);

  if (SID === 'kor') {
    const SP = [['왠지 기분이 좋아', '웬지 기분이 좋아'], ['웬일이야?', '왠일이야?'], ['숙제를 안 했다', '숙제를 않 했다'], ['밥을 먹지 않았다', '밥을 먹지 안았다'], ['어떡해', '어떻해'], ['금세 끝났다', '금새 끝났다'], ['며칠 동안', '몇일 동안'], ['오랜만이야', '오랫만이야'], ['설거지를 하다', '설겆이를 하다'], ['괜찮아', '괜찬아'], ['일이 잘돼서 다행이야', '일이 잘되서 다행이야'], ['그러면 안 돼', '그러면 안 되'], ['희한하다', '희안하다'], ['역할', '역활'], ['깨끗이', '깨끗히'], ['꼼꼼히', '꼼꼼이'], ['곰곰이', '곰곰히'], ['굳이', '구지'], ['바람을 쐬다', '바람을 쐐다'], ['내로라하는 선수', '내노라하는 선수'], ['어이없다', '어의없다'], ['시험을 치르다', '시험을 치루다'], ['김치를 담그다', '김치를 담구다'], ['문을 잠갔다', '문을 잠궜다'], ['예부터 전해 온', '옛부터 전해 온'], ['나는 학생이에요', '나는 학생이예요'], ['베개', '베게'], ['김치찌개', '김치찌게'], ['눈살을 찌푸리다', '눈쌀을 찌푸리다'], ['육개장', '육계장'], ['뒤처지다', '뒤쳐지다'], ['통째로', '통채로'], ['떡볶이', '떡볶기'], ['얼마큼', '얼만큼'], ['일부러', '일부로'], ['짜깁기', '짜집기'], ['몇 개', '몇게'], ['안 돼요', '안 되요'], ['할게요', '할께요'], ['어쨌든', '어쨋든']];
    pickGame('spell', '맞춤법 대결', '✍️', [3, 12], lv => { const [ok, no] = pick1(SP); return { q: '맞춤법에 맞는 표현을 골라요', ans: ok, mode: 'pick', long: ok.length > 7, opts: shuf([ok, no]) }; }, '헷갈리는 맞춤법 고르기');
    const PV = [['가는 말이 고와야 오는 말이 곱다', '내가 남에게 잘해야 남도 나에게 잘함'], ['낮말은 새가 듣고 밤말은 쥐가 듣는다', '말은 언제나 조심해야 함'], ['티끌 모아 태산', '작은 것도 모이면 큰 것이 됨'], ['원숭이도 나무에서 떨어진다', '잘하는 사람도 실수할 때가 있음'], ['소 잃고 외양간 고친다', '일을 그르친 뒤에 뉘우쳐도 소용없음'], ['세 살 버릇 여든까지 간다', '어릴 때 습관은 고치기 어려움'], ['백지장도 맞들면 낫다', '쉬운 일도 협력하면 더 쉬움'], ['우물 안 개구리', '넓은 세상을 모르는 사람'], ['등잔 밑이 어둡다', '가까이 있는 것을 오히려 잘 모름'], ['발 없는 말이 천 리 간다', '말은 순식간에 멀리 퍼짐'], ['고래 싸움에 새우 등 터진다', '강한 자들 싸움에 약한 자가 피해를 봄'], ['하늘이 무너져도 솟아날 구멍이 있다', '아무리 어려워도 해결할 길은 있음'], ['빈 수레가 요란하다', '아는 것 없는 사람이 더 떠듦'], ['천 리 길도 한 걸음부터', '큰일도 작은 일부터 시작됨'], ['돌다리도 두들겨 보고 건너라', '잘 아는 일도 조심해서 해야 함'], ['콩 심은 데 콩 나고 팥 심은 데 팥 난다', '원인에 따라 결과가 나타남'], ['꿩 먹고 알 먹는다', '한 번에 두 가지 이득을 봄'], ['누워서 떡 먹기', '아주 쉬운 일']];
    const ID = [['일석이조', '한 가지 일로 두 가지 이익을 얻음'], ['대기만성', '큰 인물은 늦게 이루어짐'], ['동문서답', '묻는 말에 엉뚱한 대답을 함'], ['죽마고우', '어릴 때부터 친한 벗'], ['유비무환', '미리 준비하면 걱정이 없음'], ['고진감래', '고생 끝에 즐거움이 옴'], ['이심전심', '마음에서 마음으로 뜻이 통함'], ['금상첨화', '좋은 일에 좋은 일이 더해짐'], ['설상가상', '어려운 일이 겹침'], ['역지사지', '처지를 바꾸어 생각함'], ['자업자득', '자기가 한 일의 결과를 자기가 받음'], ['결초보은', '죽어서도 은혜를 잊지 않고 갚음'], ['과유불급', '지나침은 모자람과 같음'], ['새옹지마', '인생의 길흉화복은 예측하기 어려움'], ['청출어람', '제자가 스승보다 나음'], ['타산지석', '남의 하찮은 언행도 나를 닦는 데 도움이 됨'], ['어부지리', '둘이 다투는 사이 제3자가 이익을 봄'], ['조삼모사', '눈앞의 차이만 알고 결과가 같음을 모름']];
    pickGame('proverb', '속담·사자성어', '🗝️', [3, 12], (lv, g) => {
      const B = g <= 6 ? PV : lv <= 2 ? PV : ID.concat(lv >= 4 ? ID : PV), [w, mng] = pick1(B), rev = lv >= 3 && Math.random() < .5;
      if (rev) return { q: `"${mng}"을(를) 뜻하는 말은?`, ans: w, mode: 'pick', long: true, opts: mc(w, shuf(B.filter(x => x[0] !== w).map(x => x[0])).slice(0, 3)) };
      return { q: `"${w}"의 뜻은?`, ans: mng, mode: 'pick', long: true, opts: mc(mng, shuf(B.filter(x => x[1] !== mng).map(x => x[1])).slice(0, lv <= 1 ? 2 : 3)) };
    }, '속담과 사자성어의 뜻 맞히기');
  }

  if (SID === 'eng') {
    const W = {
      e: 'apple:사과 banana:바나나 cat:고양이 dog:개 egg:달걀 fish:물고기 house:집 juice:주스 king:왕 lion:사자 milk:우유 nose:코 pencil:연필 queen:여왕 rabbit:토끼 sun:태양 tiger:호랑이 umbrella:우산 water:물 yellow:노란색 zoo:동물원 book:책 chair:의자 desk:책상 school:학교 friend:친구 mother:어머니 father:아버지 happy:행복한 sad:슬픈 big:큰 small:작은 red:빨간색 blue:파란색 green:초록색 rain:비 snow:눈 cloud:구름 spring:봄 summer:여름 winter:겨울 family:가족 teacher:선생님 doctor:의사 hospital:병원 library:도서관 park:공원 kitchen:부엌 window:창문 bird:새 horse:말 monkey:원숭이 elephant:코끼리 hungry:배고픈 tired:피곤한',
      m: 'important:중요한 different:다른 borrow:빌리다 decide:결정하다 environment:환경 experience:경험 favorite:가장 좋아하는 protect:보호하다 culture:문화 history:역사 believe:믿다 collect:모으다 healthy:건강한 invite:초대하다 journey:여행 language:언어 remember:기억하다 science:과학 solve:해결하다 travel:여행하다 volunteer:자원봉사자 weather:날씨 popular:인기 있는 recycle:재활용하다 opinion:의견 dangerous:위험한 foreign:외국의 prepare:준비하다 explain:설명하다 community:지역 사회 success:성공 effort:노력 advice:조언 decrease:감소하다 increase:증가하다 imagine:상상하다 invent:발명하다 nature:자연 pollution:오염 information:정보',
      h: 'analyze:분석하다 abundant:풍부한 consequence:결과 contribute:기여하다 crucial:매우 중요한 diverse:다양한 emphasize:강조하다 evaluate:평가하다 evidence:증거 inevitable:피할 수 없는 perspective:관점 phenomenon:현상 significant:상당한 sustainable:지속 가능한 tendency:경향 ambiguous:모호한 acquire:습득하다 alternative:대안 anticipate:예상하다 assume:가정하다 comprehensive:포괄적인 conventional:관습적인 deteriorate:악화되다 distinguish:구별하다 enhance:향상시키다 exaggerate:과장하다 hypothesis:가설 implement:시행하다 inherent:내재된 interpret:해석하다 legitimate:정당한 manipulate:조작하다 notion:개념 obstacle:장애물 persuade:설득하다 preserve:보존하다 reluctant:꺼리는 resemble:닮다 substitute:대체하다 vulnerable:취약한'
    };
    const BK = {}; for (const k in W) BK[k] = window.VOCAB ? VOCAB[k].map(r => [r[0], r[2]]) : W[k].split(/\s(?=[a-z]+:)/).map(x => x.split(':'));
    const band = g => (g <= 6 ? BK.e : g <= 9 ? BK.m : BK.h);
    const words = (g, lv) => { const b = band(g); const L = lv <= 2 ? b.filter(x => x[0].length <= 6) : lv <= 4 ? b.filter(x => x[0].length <= 9) : b; return L.length >= 4 ? L : b; };
    pickGame('word', '단어 뜻 맞히기', '🔤', [3, 12], (lv, g) => { const B = band(g), [w, mm] = pick1(words(g, lv)); return { q: `"${w}"의 뜻은?`, ans: mm, mode: 'pick', opts: mc(mm, shuf(B.filter(x => x[1] !== mm).map(x => x[1])).slice(0, lv <= 1 ? 2 : 3)), vis: el => card(el, `<span lang="en">${w}</span>`) }; }, '영어 단어를 보고 뜻 고르기');
    pickGame('listen', '듣고 고르기', '🎧', [3, 12], (lv, g) => {
      const B = band(g), [w, mm] = pick1(words(g, lv));
      return {
        q: '잘 듣고 알맞은 뜻을 골라요', ans: mm, mode: 'pick', show: `${w} = ${mm}`, opts: mc(mm, shuf(B.filter(x => x[1] !== mm).map(x => x[1])).slice(0, 3)),
        ui(el, done, kit) {
          const top = div(el, 'listen'), sp = btn(top, 'go big', '🔊 다시 듣기'), peek = btn(top, 'ghost', '글자로 보기'), wd = div(top, 'peek', '');
          const play = () => kit.say(w, 'en-US'); sp.onclick = play; setTimeout(play, 1400);
          peek.onclick = () => { wd.textContent = w; };
          const gpk = div(el, 'picks'); this.opts.forEach(o => { const b = btn(gpk, 'tile', esc(o)); b.onclick = () => { const ok = o === mm; b.classList.add(ok ? 'yes' : 'no'); if (!ok) b.disabled = true; done(ok); }; });
        }
      };
    }, '영어 발음을 듣고 뜻 고르기');
    pickGame('spell', '철자 맞추기', '🧱', [3, 12], (lv, g) => {
      const [w, mm] = pick1(words(g, lv)), extra = lv >= 4 ? shuf('aeiourstln'.split('')).slice(0, lv - 3) : [];
      return {
        q: `"${mm}"을(를) 영어로 써요 — 글자를 순서대로 눌러요`, show: w,
        ui(el, done, kit) {
          const box = div(el, 'spell'), slots = div(box, 'slots'), tiles = div(box, 'letters'); let typed = [];
          const draw = () => { slots.innerHTML = Array.from({ length: w.length }, (_, i) => `<span class="${typed[i] ? 'on' : ''}">${typed[i] ? typed[i].t : ''}</span>`).join(''); };
          const bs = shuf(w.split('').concat(extra)).map(ch => { const b = btn(tiles, 'lt', ch); b.onclick = () => { if (b.disabled || typed.length >= w.length) return; kit.sfx('tap'); b.disabled = true; typed.push({ t: ch, b }); draw(); if (typed.length === w.length) check(); }; return b; });
          const reset = () => { typed = []; bs.forEach(b => (b.disabled = false)); draw(); };
          const row = div(box, 'row'); btn(row, 'ghost', '⌫ 하나 지우기').onclick = () => { const x = typed.pop(); if (x) x.b.disabled = false; draw(); }; btn(row, 'ghost', '🔊 발음').onclick = () => kit.say(w, 'en-US');
          const check = () => { const ok = typed.map(x => x.t).join('') === w; if (ok) kit.say(w, 'en-US'); done(ok, reset); };
          draw();
        }
      };
    }, '뜻을 보고 영어 철자 완성하기');
  }

  if (SID === 'soc') {
    const EV = [[-2333, '고조선 건국', 'k'], [-57, '신라 건국', 'k'], [372, '고구려 태학 설립', 'k'], [427, '장수왕 평양 천도', 'k'], [553, '신라 한강 유역 차지', 'k'], [612, '살수 대첩', 'k'], [660, '백제 멸망', 'k'], [676, '신라 삼국 통일 완성', 'k'], [698, '발해 건국', 'k'], [918, '고려 건국', 'k'], [993, '서희의 외교 담판', 'k'], [1019, '귀주 대첩', 'k'], [1170, '무신 정변', 'k'], [1231, '몽골의 고려 침입', 'k'], [1377, '직지심체요절 인쇄', 'k'], [1392, '조선 건국', 'k'], [1446, '훈민정음 반포', 'k'], [1592, '임진왜란', 'k'], [1636, '병자호란', 'k'], [1776, '규장각 설치', 'k'], [1876, '강화도 조약', 'k'], [1884, '갑신정변', 'k'], [1894, '동학 농민 운동', 'k'], [1897, '대한 제국 수립', 'k'], [1910, '국권 피탈', 'k'], [1919, '3·1 운동', 'k'], [1945, '8·15 광복', 'k'], [1948, '대한민국 정부 수립', 'k'], [1950, '6·25 전쟁', 'k'], [1960, '4·19 혁명', 'k'], [1980, '5·18 민주화 운동', 'k'], [1987, '6월 민주 항쟁', 'k'], [1988, '서울 올림픽', 'k'], [2000, '첫 남북 정상 회담', 'k'],
      [-3000, '메소포타미아 문명 형성', 'w'], [-221, '진의 중국 통일', 'w'], [-27, '로마 제정 시작', 'w'], [476, '서로마 제국 멸망', 'w'], [610, '이슬람교 성립', 'w'], [1096, '십자군 전쟁 시작', 'w'], [1206, '칭기즈 칸 몽골 통일', 'w'], [1453, '비잔티움 제국 멸망', 'w'], [1492, '콜럼버스 아메리카 도착', 'w'], [1517, '루터의 종교 개혁', 'w'], [1688, '영국 명예혁명', 'w'], [1776, '미국 독립 선언', 'w'], [1789, '프랑스 혁명', 'w'], [1840, '아편 전쟁', 'w'], [1868, '메이지 유신', 'w'], [1914, '제1차 세계 대전', 'w'], [1917, '러시아 혁명', 'w'], [1939, '제2차 세계 대전', 'w'], [1989, '베를린 장벽 붕괴', 'w']];
    const yr = y => (y < 0 ? `기원전 ${-y}년` : `${y}년`);
    add('time', '연표 퍼즐', '특별 게임', '⏳', [5, 12], (lv, g) => {
      const B = EV.filter(e => (g >= 11 || g === 8 ? (lv >= 3 ? true : e[2] === (g === 8 ? 'w' : 'k')) : e[2] === 'k')), n = lv <= 1 ? 3 : lv <= 3 ? 4 : 5;
      let set; do set = shuf(B).slice(0, n); while (new Set(set.map(e => e[0])).size < n);
      const sorted = set.slice().sort((a, b) => a[0] - b[0]);
      return {
        q: '일어난 순서대로 눌러요 (오래된 것부터)', show: sorted.map(e => `${e[1]}(${yr(e[0])})`).join(' → '),
        ui(el, done, kit) {
          const w = div(el, 'tline'); let order = [];
          const bs = shuf(set).map(e => { const b = btn(w, 'tev', `<i></i>${esc(e[1])}`); b.onclick = () => { if (b.disabled) return; kit.sfx('tap'); b.disabled = true; order.push(e); b.querySelector('i').textContent = order.length; if (order.length === n) { const ok = order.every((x, i) => x === sorted[i]); done(ok, reset); } }; return b; });
          const reset = () => { order = []; bs.forEach(b => { b.disabled = false; b.querySelector('i').textContent = ''; }); };
        }
      };
    }, '역사 사건을 시간 순서대로 놓기');
    const CAP = [['🇰🇷', '대한민국', '서울'], ['🇯🇵', '일본', '도쿄'], ['🇨🇳', '중국', '베이징'], ['🇺🇸', '미국', '워싱턴 D.C.'], ['🇬🇧', '영국', '런던'], ['🇫🇷', '프랑스', '파리'], ['🇩🇪', '독일', '베를린'], ['🇮🇹', '이탈리아', '로마'], ['🇷🇺', '러시아', '모스크바'], ['🇨🇦', '캐나다', '오타와'], ['🇦🇺', '오스트레일리아', '캔버라'], ['🇧🇷', '브라질', '브라질리아'], ['🇪🇬', '이집트', '카이로'], ['🇮🇳', '인도', '뉴델리'], ['🇻🇳', '베트남', '하노이'], ['🇹🇭', '태국', '방콕'], ['🇲🇳', '몽골', '울란바토르'], ['🇪🇸', '스페인', '마드리드'], ['🇹🇷', '튀르키예', '앙카라'], ['🇦🇷', '아르헨티나', '부에노스아이레스'], ['🇰🇪', '케냐', '나이로비'], ['🇸🇦', '사우디아라비아', '리야드'], ['🇮🇩', '인도네시아', '자카르타'], ['🇵🇭', '필리핀', '마닐라'], ['🇲🇽', '멕시코', '멕시코시티'], ['🇳🇿', '뉴질랜드', '웰링턴'], ['🇨🇭', '스위스', '베른'], ['🇬🇷', '그리스', '아테네'], ['🇳🇴', '노르웨이', '오슬로'], ['🇵🇹', '포르투갈', '리스본']];
    pickGame('capital', '나라와 수도', '🗺️', [3, 12], lv => {
      const B = lv <= 2 ? CAP.slice(0, 16) : CAP, [f, c, cap] = pick1(B), rev = lv >= 3 && Math.random() < .5;
      if (rev) return { q: `수도가 "${cap}"인 나라는?`, ans: c, mode: 'pick', opts: mc(c, shuf(B.filter(x => x[1] !== c).map(x => x[1])).slice(0, 3)) };
      return { q: `${c}의 수도는?`, ans: cap, mode: 'pick', opts: mc(cap, shuf(B.filter(x => x[2] !== cap).map(x => x[2])).slice(0, lv <= 1 ? 2 : 3)), vis: el => card(el, `<span class="flag">${f}</span> ${c}`) };
    }, '세계 여러 나라의 수도 맞히기');
  }

  if (SID === 'sci') {
    const EL = [['H', '수소', 1], ['He', '헬륨', 2], ['Li', '리튬', 3], ['Be', '베릴륨', 4], ['B', '붕소', 5], ['C', '탄소', 6], ['N', '질소', 7], ['O', '산소', 8], ['F', '플루오린', 9], ['Ne', '네온', 10], ['Na', '나트륨', 11], ['Mg', '마그네슘', 12], ['Al', '알루미늄', 13], ['Si', '규소', 14], ['P', '인', 15], ['S', '황', 16], ['Cl', '염소', 17], ['Ar', '아르곤', 18], ['K', '칼륨', 19], ['Ca', '칼슘', 20], ['Fe', '철', 26], ['Cu', '구리', 29], ['Zn', '아연', 30], ['Ag', '은', 47], ['Au', '금', 79], ['I', '아이오딘', 53], ['Hg', '수은', 80], ['Pb', '납', 82], ['Ni', '니켈', 28], ['Mn', '망가니즈', 25]];
    add('elem', '원소 기호', '특별 게임', '⚗️', [7, 12], lv => {
      const B = lv <= 2 ? EL.filter(e => ['H', 'He', 'C', 'N', 'O', 'Na', 'Mg', 'Cl', 'Fe', 'Cu', 'Ca', 'K', 'Au', 'Ag', 'S'].includes(e[0])) : EL, [sym, nm, z] = pick1(B);
      if (lv === 5 && z <= 20) return { q: `${nm}(${sym})의 원자 번호는?`, ans: z, mode: 'pad', show: `${z}번` };
      if (lv >= 3 && Math.random() < .5) return { q: `원소 기호 ${sym} 의 이름은?`, ans: nm, mode: 'pick', opts: mc(nm, shuf(B.filter(e => e[1] !== nm).map(e => e[1])).slice(0, 3)), vis: el => card(el, `<span class="elem"><small>${z}</small>${sym}</span>`) };
      return { q: `"${nm}"의 원소 기호는?`, ans: sym, mode: 'pick', opts: mc(sym, shuf(B.filter(e => e[0] !== sym && e[0][0] === sym[0]).map(e => e[0]).concat(shuf(B.filter(e => e[0] !== sym).map(e => e[0])))).filter((x, i, a) => a.indexOf(x) === i).slice(0, lv <= 1 ? 2 : 3)) };
    }, '원소 이름과 기호, 원자 번호');
    const UN = [['힘', 'N (뉴턴)'], ['일·에너지', 'J (줄)'], ['일률', 'W (와트)'], ['전류', 'A (암페어)'], ['전압', 'V (볼트)'], ['저항', 'Ω (옴)'], ['압력', 'Pa (파스칼)'], ['진동수', 'Hz (헤르츠)'], ['질량', 'kg (킬로그램)'], ['길이', 'm (미터)'], ['시간', 's (초)'], ['절대 온도', 'K (켈빈)'], ['전하량', 'C (쿨롬)'], ['속력', 'm/s'], ['가속도', 'm/s²'], ['밀도', 'g/cm³'], ['물질의 양', 'mol (몰)'], ['운동량', 'kg·m/s']];
    pickGame('unit', '단위 맞추기', '📐', [5, 12], lv => {
      const B = lv <= 2 ? UN.slice(0, 11) : UN, [q, u] = pick1(B);
      if (lv >= 3 && Math.random() < .5) return { q: `단위 "${u}"로 나타내는 양은?`, ans: q, mode: 'pick', opts: mc(q, shuf(B.filter(x => x[0] !== q).map(x => x[0])).slice(0, 3)) };
      return { q: `"${q}"의 단위는?`, ans: u, mode: 'pick', opts: mc(u, shuf(B.filter(x => x[1] !== u).map(x => x[1])).slice(0, lv <= 1 ? 2 : 3)) };
    }, '물리량과 단위 짝짓기');
  }

  if (SID === 'tech') {
    const bin = (n, w) => n.toString(2).padStart(w, '0');
    add('bin', '이진수 변환', '특별 게임', '💡', [7, 12], lv => {
      const bits = [3, 4, 5, 6, 8][lv - 1], n = ri(1, 2 ** bits - 1);
      if (lv === 3) { const ans = bin(n, 5); return { q: `십진수 ${n}을(를) 5자리 이진수로 나타내면?`, ans, mode: 'pick', opts: mc(ans, [bin(n ^ 1, 5), bin(n ^ 2, 5), bin((n ^ 4) || 1, 5), bin(n ^ 8, 5)].filter(o => o !== ans)), show: ans };
      }
      return {
        q: '전구가 켜진 이진수는 십진수로 얼마일까요?', ans: n, mode: 'pad', show: `${n} (${bin(n, bits).split('').map((b, i) => (b === '1' ? 2 ** (bits - 1 - i) : 0)).filter(Boolean).join(' + ')})`,
        vis: el => { const d = div(el, 'bulbs'); bin(n, bits).split('').forEach((b, i) => div(d, 'bulb' + (b === '1' ? ' on' : ''), `<i>${b === '1' ? '💡' : '⚫'}</i><b>${b}</b><small>${2 ** (bits - 1 - i)}</small>`)); }
      };
    }, '0과 1을 십진수로 바꾸기');
  }

  if (SID === 'han') {
    const HJ = '一한 일,二두 이,三석 삼,四넉 사,五다섯 오,六여섯 륙,七일곱 칠,八여덟 팔,九아홉 구,十열 십,日날 일,月달 월,火불 화,水물 수,木나무 목,金쇠 금,土흙 토,山메 산,人사람 인,大큰 대,小작을 소,中가운데 중,上윗 상,下아래 하,父아비 부,母어미 모,兄형 형,弟아우 제,王임금 왕,女여자 녀,子아들 자,學배울 학,校학교 교,先먼저 선,生날 생,門문 문,東동녘 동,西서녘 서,南남녘 남,北북녘 북,年해 년,白흰 백,靑푸를 청,長긴 장,國나라 국,軍군사 군,民백성 민,萬일만 만,室집 실,外바깥 외|家집 가,歌노래 가,間사이 간,江강 강,空빌 공,工장인 공,記기록할 기,氣기운 기,道길 도,動움직일 동,力힘 력,立설 립,名이름 명,物물건 물,方모 방,不아닐 불,事일 사,色빛 색,手손 수,時때 시,心마음 심,安편안 안,午낮 오,右오른 우,左왼 좌,自스스로 자,字글자 자,前앞 전,後뒤 후,正바를 정,足발 족,直곧을 직,天하늘 천,草풀 초,秋가을 추,春봄 춘,夏여름 하,冬겨울 동,花꽃 화,話말씀 화,孝효도 효,休쉴 휴|敬공경 경,決결단할 결,苦쓸 고,關관계할 관,規법 규,極다할 극,勤부지런할 근,達통달할 달,德큰 덕,論논할 론,勞일할 로,勉힘쓸 면,武호반 무,美아름다울 미,法법 법,福복 복,富부유할 부,思생각 사,謝사례할 사,善착할 선,誠정성 성,勢형세 세,樹나무 수,純순수할 순,信믿을 신,愛사랑 애,義옳을 의,恩은혜 은,仁어질 인,精정할 정,忠충성 충,治다스릴 치,統거느릴 통,平평평할 평,解풀 해,賢어질 현,和화할 화,禮예도 례'.split('|').map(t => t.split(',').map(x => [x[0], x.slice(1)]));
    const tier = g => (g <= 8 ? HJ[0] : g <= 10 ? HJ[0].concat(HJ[1]) : HJ[1].concat(HJ[2]));
    pickGame('char', '한자 음훈', '🀄', [7, 12], (lv, g) => {
      const B = lv >= 4 && g >= 9 ? HJ[1].concat(HJ[2]) : tier(g), [c, hm] = pick1(B), rev = lv >= 3 && Math.random() < .5;
      if (rev) return { q: `"${hm}"에 해당하는 한자는?`, ans: c, mode: 'pick', opts: mc(c, shuf(B.filter(x => x[0] !== c).map(x => x[0])).slice(0, 3)), fmt: s => `<span class="hz">${s}</span>` };
      return { q: '이 한자의 뜻과 음은?', ans: hm, mode: 'pick', opts: mc(hm, shuf(B.filter(x => x[1] !== hm).map(x => x[1])).slice(0, lv <= 1 ? 2 : 3)), vis: el => card(el, `<span class="hz big">${c}</span>`) };
    }, '한자를 보고 훈(뜻)과 음 고르기');
    const ID = [['一石二鳥', '일석이조', '한 가지 일로 두 가지 이익을 얻음'], ['大器晩成', '대기만성', '큰 인물은 늦게 이루어짐'], ['東問西答', '동문서답', '묻는 말에 엉뚱한 대답을 함'], ['竹馬故友', '죽마고우', '어릴 때부터 친한 벗'], ['溫故知新', '온고지신', '옛것을 익혀 새것을 앎'], ['有備無患', '유비무환', '미리 준비하면 걱정이 없음'], ['苦盡甘來', '고진감래', '고생 끝에 즐거움이 옴'], ['以心傳心', '이심전심', '마음에서 마음으로 뜻이 통함'], ['錦上添花', '금상첨화', '좋은 일에 좋은 일이 더해짐'], ['雪上加霜', '설상가상', '어려운 일이 겹침'], ['易地思之', '역지사지', '처지를 바꾸어 생각함'], ['自業自得', '자업자득', '자기가 한 일의 결과를 자기가 받음'], ['結草報恩', '결초보은', '죽어서도 은혜를 갚음'], ['過猶不及', '과유불급', '지나침은 모자람과 같음'], ['塞翁之馬', '새옹지마', '인생의 길흉화복은 예측하기 어려움'], ['臥薪嘗膽', '와신상담', '뜻을 이루려고 괴로움을 참고 견딤'], ['靑出於藍', '청출어람', '제자가 스승보다 나음'], ['他山之石', '타산지석', '남의 하찮은 언행도 나를 닦는 데 도움이 됨'], ['螢雪之功', '형설지공', '고생하며 부지런히 공부함'], ['漁夫之利', '어부지리', '둘이 다투는 사이 제3자가 이익을 봄'], ['朝三暮四', '조삼모사', '눈앞의 차이만 알고 결과가 같음을 모름'], ['日就月將', '일취월장', '날로 달로 발전함']];
    pickGame('idiom', '사자성어', '📜', [7, 12], lv => {
      const [h, r, mng] = pick1(ID);
      if (lv <= 2) return { q: '이 사자성어의 독음은?', ans: r, mode: 'pick', opts: mc(r, shuf(ID.filter(x => x[1] !== r).map(x => x[1])).slice(0, 3)), vis: el => card(el, `<span class="hz">${h}</span>`) };
      return { q: '이 사자성어의 뜻은?', ans: mng, mode: 'pick', long: true, opts: mc(mng, shuf(ID.filter(x => x[2] !== mng).map(x => x[2])).slice(0, 3)), vis: el => card(el, `<span class="hz">${h}</span>`, lv >= 4 ? '' : r) };
    }, '한자 사자성어의 독음과 뜻');
  }
})();
