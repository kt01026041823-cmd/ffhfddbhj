/* 학년별 교과서 전 단원 — 단원 자료(짧은 배열)를 실험실 단원으로 바꿔 줘요.
   단원 = [제목, '핵심1|핵심2|핵심3', '용어:뜻|용어:뜻|용어:뜻', [문제, 정답, 오답1, 오답2, 오답3, 풀이?], ...]
   SCH.g('e3', { 국어: [단원...], 수학: { '1학기': [...], '2학기': [...] } }) */
(function () {
  const GRADES = [
    ['e1', '초등학교 1학년', '초1', '#F08A24'], ['e2', '초등학교 2학년', '초2', '#F08A24'],
    ['e3', '초등학교 3학년', '초3', '#E0533D'], ['e4', '초등학교 4학년', '초4', '#E0533D'],
    ['e5', '초등학교 5학년', '초5', '#6D4ED8'], ['e6', '초등학교 6학년', '초6', '#6D4ED8'],
    ['m1', '중학교 1학년', '중1', '#0F9D8A'], ['m2', '중학교 2학년', '중2', '#0F9D8A'], ['m3', '중학교 3학년', '중3', '#0F9D8A']
  ];
  const SUBJ = {
    '국어': ['📖', 'book'], '수학': ['➗', 'calc'], '통합': ['🌱', 'leaf'], '사회': ['🌏', 'globe'], '과학': ['🔬', 'flask'],
    '영어': ['🔤', 'abc'], '도덕': ['💗', 'heart'], '실과': ['🛠', 'tool'], '역사': ['🏯', 'scroll'], '기술·가정': ['🏠', 'house'], '정보': ['💻', 'chip'],
    '음악': ['🎵', 'note'], '미술': ['🎨', 'brush'], '체육': ['⚽', 'ball']
  };
  const ICONS = {
    book: '<path d="M10 18c10-4 20-4 30 2 10-6 20-6 30-2v44c-10-4-20-4-30 2-10-6-20-6-30-2z" fill="currentColor" fill-opacity=".15"/><path d="M40 20v44"/>',
    calc: '<rect x="16" y="10" width="48" height="60" rx="6" fill="currentColor" fill-opacity=".12"/><path d="M24 22h32M26 40h8M30 36v8M46 40h8M26 56l8 0M46 52h8M46 58h8"/>',
    leaf: '<path d="M16 64C16 30 40 14 66 14 66 42 50 64 16 64z" fill="currentColor" fill-opacity=".2"/><path d="M16 64L48 32"/>',
    globe: '<circle cx="40" cy="40" r="28" fill="currentColor" fill-opacity=".12"/><path d="M12 40h56M40 12c-12 14-12 42 0 56M40 12c12 14 12 42 0 56"/>',
    flask: '<path d="M32 12v20L14 64c-2 4 0 6 4 6h44c4 0 6-2 4-6L48 32V12" fill="currentColor" fill-opacity=".12"/><path d="M28 12h24M22 52h36"/>',
    abc: '<text x="40" y="52" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor" stroke="none" font-family="sans-serif">Aa</text>',
    heart: '<path d="M40 66S12 48 12 30a14 14 0 0 1 28-4 14 14 0 0 1 28 4c0 18-28 36-28 36z" fill="currentColor" fill-opacity=".2"/>',
    tool: '<path d="M50 12a14 14 0 0 0-12 20L14 56l10 10 24-24a14 14 0 0 0 20-12l-8 6-8-8z" fill="currentColor" fill-opacity=".15"/>',
    scroll: '<rect x="18" y="16" width="44" height="48" rx="4" fill="currentColor" fill-opacity=".12"/><path d="M26 28h28M26 38h28M26 48h18"/>',
    house: '<path d="M12 38L40 14l28 24M20 32v34h40V32" fill="currentColor" fill-opacity=".12"/><path d="M34 66V48h12v18"/>',
    chip: '<rect x="20" y="20" width="40" height="40" rx="6" fill="currentColor" fill-opacity=".15"/><path d="M28 12v8M40 12v8M52 12v8M28 60v8M40 60v8M52 60v8M12 28h8M12 40h8M12 52h8M60 28h8M60 40h8M60 52h8"/>',
    note: '<path d="M30 58V18l30-6v40" /><circle cx="24" cy="58" r="8" fill="currentColor" fill-opacity=".3"/><circle cx="54" cy="52" r="8" fill="currentColor" fill-opacity=".3"/>',
    brush: '<path d="M60 12L34 44" /><path d="M34 44c-8-2-16 4-14 12-2 6-6 8-8 10 12 2 26-2 26-14z" fill="currentColor" fill-opacity=".25"/>',
    ball: '<circle cx="40" cy="40" r="28" fill="currentColor" fill-opacity=".12"/><path d="M40 28l11 8-4 13H33l-4-13z" fill="currentColor" fill-opacity=".4"/>'
  };
  const C = ['t1', 't2', 't3', 't4'];

  /* 칠판에 쓸 수 있게 줄 나누기 */
  function wrap(s, n) {
    const out = []; let line = '';
    String(s).split(' ').forEach(w => {
      if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
    });
    if (line) out.push(line);
    return out;
  }
  const plain = s => String(s).replace(/\*\*/g, '');

  function unit(raw, id, part, subj, gname) {
    const [t, ptsS, wordsS] = raw, Q = raw.slice(3);
    const pts = ptsS.split('|').map(s => s.trim()).filter(Boolean);
    const words = (wordsS || '').split('|').map(w => { const i = w.indexOf(':'); return [w.slice(0, i).trim(), w.slice(i + 1).trim()]; }).filter(w => w[0] && w[1]);
    const em = (SUBJ[subj] || ['📘'])[0];
    const allAns = Q.map(q => q[1]);
    const qs = Q.map(q => {
      let wr = q.slice(2, 5).filter(Boolean);
      allAns.forEach(a => { if (wr.length < 3 && a !== q[1] && !wr.includes(a)) wr.push(a); });
      return { q: q[0], a: q[1], w: wr, why: q[5] || '' };
    });

    const video = [{
      say: `${plain(t)}. ${gname} ${subj} 단원이에요. 핵심 용어는 ${words.map(w => w[0]).join(', ')}예요.`,
      run: S => {
        S.clear(); S.txt('em', em, 480, 150, { size: 80 });
        wrap(plain(t), 18).forEach((l, i) => S.title('t' + i, l, 480, 250 + i * 52));
        S.txt('s', `${gname} · ${subj}`, 480, 250 + wrap(plain(t), 18).length * 52 + 10, { size: 22, color: 'm' });
        words.slice(0, 4).forEach((w, i) => S.txt('w' + i, w[0], 480 + (i - (Math.min(words.length, 4) - 1) / 2) * 210, 460, { size: 24, color: ['y', 'g', 'b', 'p'][i], box: 1 }));
      }
    }];
    pts.forEach((p, i) => {
      const w = words[i];
      video.push({
        say: plain(p) + (w ? ` ${w[0]}: ${w[1]}.` : ''),
        run: S => {
          S.clear(); S.title('t', `${em} ${plain(t)}`, 480, 60, { size: 30 });
          S.circ('n', 110, 170, 34, { color: 'y', w: 3 }); S.txt('nn', String(i + 1), 110, 170, { size: 36, color: 'y' });
          const ls = wrap(p, 26);
          ls.forEach((l, j) => S.txt('l' + j, l, 480, 270 - (ls.length - 1) * 26 + j * 52, { size: 32 }));
          if (w) wrap(`📌 ${w[0]} — ${w[1]}`, 36).forEach((l, j) => S.txt('w' + j, l, 480, 440 + j * 36, { size: 22, color: 'g' }));
        }
      });
    });
    video.push({
      say: '정리해 볼까요? ' + pts.map(plain).join(' '),
      run: S => {
        S.clear(); S.title('t', '한눈에 정리', 480, 60);
        let y = 140;
        pts.forEach((p, i) => { wrap(p, 34).forEach((l, j) => { S.txt('p' + i + j, (j ? '' : `${i + 1}. `) + l, 120, y, { size: 24, anchor: 'l', color: ['y', 'g', 'b', 'p', 'r'][i % 5] }); y += 34; }); y += 14; });
      }
    });

    return {
      id, part, t, lead: pts[0],
      tool: { t: `${t}`, d: `용어 짝 맞추기 + 빈칸 스피드 퀴즈로 익히기 · ${words.map(w => w[0]).slice(0, 3).join(', ')}`, icon: (SUBJ[subj] || [, 'book'])[1], field: subj },
      words,
      video,
      lab: {
        intro: `① 용어와 뜻을 짝지으세요. ② 빈칸에 알맞은 답을 빠르게 고르세요. 연속으로 맞히면 기록이 올라가요!`,
        mount(A) {
          const { board, div, match, quick } = window.SK;
          let m = { done: 0, total: words.length, ok: !words.length }, q = { right: 0, best: 0, n: 0 }, ready = false;
          const upd = () => {
            if (!ready) return;
            A.read(A.M(`짝 맞추기 **${m.done} / ${words.length}** · 퀴즈 정답 **${q.right}** (연속 최고 ${q.best})`));
            A.check({ m: m.ok, r: q.right, b: q.best });
          };
          const B = board(A);
          if (words.length) { div(B, 'gk-cap', '① 용어 짝 맞추기'); match(A, B, { pairs: words.map(w => [w[0], w[1]]), onChange: s => { m = s; upd(); } }); }
          div(B, 'gk-cap', (words.length ? '② ' : '') + '빈칸 스피드 퀴즈');
          quick(A, B, { items: qs.map(x => [/=\s*\?\s*$/.test(x.q) ? x.q.replace(/\?\s*$/, '___') : x.q + '  → ___', x.a, x.w[0], x.why || `정답: ${x.a}`]), onChange: s => { q = s; upd(); } });
          A.setBar(A.M(pts[0]));
          A.missions([
            { t: '용어 짝을 모두 맞추세요.', ok: s => s.m },
            { t: '퀴즈를 세 문제 맞히세요.', ok: s => s.r >= 3 },
            { t: '퀴즈를 연속 네 문제 맞히세요.', ok: s => s.b >= 4 }
          ]);
          ready = true; upd();
        }
      },
      gen: qs.map(x => R => R.mc(x.a, x.w, x.why, x.q)),
      summary: pts
    };
  }

  const SCH = window.SCH = {
    GRADES, SUBJ, ICONS, all: {},
    g(key, subjects) { this.all[key] = subjects; },
    grade(key) { return GRADES.find(g => g[0] === key); },
    count(key) { let n = 0; Object.values(this.all[key] || {}).forEach(v => { n += Array.isArray(v) ? v.length : Object.values(v).reduce((a, b) => a + b.length, 0); }); return n; },
    tracks(key) {
      const G = this.grade(key), data = this.all[key] || {};
      return Object.keys(data).map((subj, si) => {
        const v = data[subj], parts = Array.isArray(v) ? { [subj]: v } : v;
        const units = []; let n = 0;
        Object.keys(parts).forEach(part => parts[part].forEach(raw => units.push(unit(raw, `${key}-${si}-${++n}`, Array.isArray(v) ? `${G[2]} ${subj}` : `${subj} ${part}`, subj, G[2]))));
        const ps = Object.keys(parts);
        return { key: 's' + si, title: `${G[2]} ${subj}`, short: subj, c: C[si % 4], sub: Array.isArray(v) ? units.slice(0, 4).map(u => u.t).join(' · ') : ps.join(' · ') + ` · ${units.length}단원`, units };
      });
    }
  };
})();
