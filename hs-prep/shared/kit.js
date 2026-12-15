/* 교구에서 같이 쓰는 도우미 — 과학·국어·영어·한국사·사회·정보 공용 */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const div = (parent, cls, html) => { const d = document.createElement('div'); if (cls) d.className = cls; if (html != null) d.innerHTML = html; parent.appendChild(d); return d; };

  window.SK = {
    esc, shuffle, div,
    /* 고정 문제 묶음 → 문제 생성기 여러 개. 항목: [질문, 정답, [오답...], 풀이] */
    qs(items) { return items.map(it => R => R.mc(it[1], it[2], it[3], it[0])); },
    /* 해보기용 SVG 판 */
    svg(A, w, h) { return A.svgEl('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h }, A.stage); },
    /* 글자 */
    text(A, parent, x, y, s, o) {
      o = o || {};
      const t = A.svgEl('text', { x, y, 'text-anchor': o.anchor || 'middle', 'font-size': o.size || 14, 'font-weight': o.bold ? 700 : 500, fill: o.fill || 'var(--ink)' }, parent);
      t.textContent = s; return t;
    },
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    /* HTML 판 (SVG 대신 카드·버튼으로 만드는 교구) */
    board(A, cls) { A.stage.classList.add('gk-host'); return div(A.stage, 'gk ' + (cls || '')); },

    /* ── 순서 맞추기: 칩 두 개를 차례로 누르면 자리가 바뀌어요 ──
       o: {items:[정답 순서대로 글자], label?, hint?:true(맞은 자리 초록), onChange(st)} → {el, reset(), get()}
       st: {order, right(맞은 자리 수), ok(모두 맞음), moves} */
    order(A, parent, o) {
      const box = div(parent, 'gk-order');
      if (o.label) div(box, 'gk-cap', esc(o.label));
      const row = div(box, 'gk-chips' + (o.col ? ' col' : ''));
      let cur, sel = -1, moves = 0;
      const st = () => { const right = cur.filter((x, i) => x === o.items[i]).length; return { order: cur.slice(), right, ok: right === o.items.length, moves }; };
      function draw() {
        row.innerHTML = '';
        cur.forEach((t, i) => {
          const b = document.createElement('button');
          b.className = 'gk-chip' + (i === sel ? ' sel' : '') + (o.hint !== false && t === o.items[i] ? ' ok' : '');
          b.innerHTML = (o.num ? `<i>${i + 1}</i>` : '') + esc(t);
          b.onclick = () => {
            if (sel < 0) { sel = i; draw(); return; }
            if (sel !== i) { [cur[sel], cur[i]] = [cur[i], cur[sel]]; moves++; A.sfx('tick'); }
            sel = -1; draw(); o.onChange && o.onChange(st());
          };
          row.appendChild(b);
        });
      }
      const api = {
        el: box,
        reset() { do { cur = shuffle(o.items); } while (o.items.length > 1 && cur.every((x, i) => x === o.items[i])); sel = -1; moves = 0; draw(); o.onChange && o.onChange(st()); },
        get: st,
        solve() { cur = o.items.slice(); sel = -1; draw(); o.onChange && o.onChange(st()); }
      };
      api.reset();
      return api;
    },

    /* ── 갈래 나누기: 카드를 누르고 상자를 누르면 들어가요. 틀리면 되돌아와요 ──
       o: {bins:[[key,제목]], items:[[글자,key,풀이?]], onChange(st)} → {reset()}
       st: {placed, total, miss, ok, last:{item,bin,right}} */
    bins(A, parent, o) {
      const box = div(parent, 'gk-sort');
      const pool = div(box, 'gk-pool');
      const binsEl = div(box, 'gk-bins');
      let items, sel = null, placed = 0, miss = 0;
      const binDivs = {};
      o.bins.forEach(([k, t]) => {
        const b = div(binsEl, 'gk-bin', `<b>${esc(t)}</b><div class="in"></div>`);
        b.tabIndex = 0; b.setAttribute('role', 'button');
        b.onclick = () => drop(k);
        binDivs[k] = b;
      });
      const st = last => ({ placed, total: items.length, miss, ok: placed === items.length, last });
      function drawPool() {
        pool.innerHTML = '';
        items.filter(x => !x.done).forEach(x => {
          const b = document.createElement('button');
          b.className = 'gk-chip' + (sel === x ? ' sel' : '');
          b.textContent = x.t;
          b.onclick = () => { sel = sel === x ? null : x; drawPool(); };
          pool.appendChild(b);
        });
        if (!items.some(x => !x.done)) div(pool, 'gk-cap', '모두 나눴어요! 🎉');
        else if (!sel) div(pool, 'gk-cap', '카드를 누르고 → 알맞은 상자를 누르세요');
      }
      function drop(k) {
        if (!sel) return;
        const x = sel, right = x.k === k;
        if (right) {
          x.done = true; placed++;
          const c = div(binDivs[k].querySelector('.in'), 'gk-chip ok sm', esc(x.t));
          if (x.why) c.title = x.why;
          A.sfx('ok');
        } else {
          miss++; A.sfx('bad');
          binDivs[k].classList.remove('shake'); void binDivs[k].offsetWidth; binDivs[k].classList.add('shake');
        }
        sel = null; drawPool(); o.onChange && o.onChange(st({ item: x.t, bin: k, right, why: x.why, want: x.k }));
      }
      const api = {
        reset() {
          items = shuffle(o.items.map(([t, k, why]) => ({ t, k, why })));
          placed = 0; miss = 0; sel = null;
          Object.values(binDivs).forEach(b => (b.querySelector('.in').innerHTML = ''));
          drawPool(); o.onChange && o.onChange(st(null));
        }
      };
      api.reset();
      return api;
    },

    /* ── 짝 맞추기: 왼쪽을 누르고 오른쪽 짝을 누르세요 ──
       o: {pairs:[[왼,오]], onChange(st)} → {reset()}  st: {done, total, miss, ok, last} */
    match(A, parent, o) {
      const box = div(parent, 'gk-match');
      const L = div(box, 'gk-col'), Rr = div(box, 'gk-col');
      let selL = null, done = 0, miss = 0, okSet;
      function draw() {
        L.innerHTML = ''; Rr.innerHTML = '';
        api.left.forEach(p => {
          const b = document.createElement('button');
          b.className = 'gk-chip' + (okSet.has(p[0]) ? ' ok' : selL === p ? ' sel' : '');
          b.textContent = p[0]; b.disabled = okSet.has(p[0]);
          b.onclick = () => { selL = selL === p ? null : p; draw(); };
          L.appendChild(b);
        });
        api.right.forEach(p => {
          const b = document.createElement('button');
          b.className = 'gk-chip' + (okSet.has(p[0]) ? ' ok' : '');
          b.textContent = p[1]; b.disabled = okSet.has(p[0]);
          b.onclick = () => {
            if (!selL) return;
            const right = selL[1] === p[1];
            if (right) { okSet.add(selL[0]); done++; A.sfx('ok'); } else { miss++; A.sfx('bad'); b.classList.add('shake'); }
            const last = { l: selL[0], r: p[1], right };
            selL = null;
            if (right) draw(); else setTimeout(draw, 350);
            o.onChange && o.onChange({ done, total: o.pairs.length, miss, ok: done === o.pairs.length, last });
          };
          Rr.appendChild(b);
        });
      }
      const api = {
        left: [], right: [],
        reset() { api.left = shuffle(o.pairs); api.right = shuffle(o.pairs); okSet = new Set(); done = 0; miss = 0; selL = null; draw(); o.onChange && o.onChange({ done, total: o.pairs.length, miss, ok: false, last: null }); }
      };
      api.reset();
      return api;
    },

    /* ── 둘 중 하나 고르기 퀴즈: 문장의 ___ 자리에 맞는 말 고르기 ──
       o: {items:[[문장(___ 포함), 정답, 오답, 풀이]], onChange(st)} → {next()}
       st: {n(푼 수), right, streak, best} */
    quick(A, parent, o) {
      const box = div(parent, 'gk-card big gk-quick');
      const fb = div(parent, 'gk-card');
      let deck = [], cur = null, n = 0, right = 0, streak = 0, best = 0, lock = false;
      const st = () => ({ n, right, streak, best });
      function next() {
        if (!deck.length) deck = shuffle(o.items);
        cur = deck.pop(); lock = false;
        const [q, a, w] = cur;
        const parts = esc(q).split('___');
        box.innerHTML = `<div class="q">${parts[0]}<span class="blank">?</span>${parts[1] || ''}</div><div class="gk-row"></div>`;
        const row = box.querySelector('.gk-row');
        shuffle([a, w]).forEach(t => {
          const b = document.createElement('button'); b.className = 'gk-chip'; b.textContent = t;
          b.onclick = () => {
            if (lock) return; lock = true; n++;
            const ok = t === a;
            if (ok) { right++; streak++; best = Math.max(best, streak); A.sfx('ok'); b.classList.add('ok'); }
            else { streak = 0; A.sfx('bad'); b.classList.add('bad'); [...row.children].find(x => x.textContent === a).classList.add('ok'); }
            box.querySelector('.blank').textContent = a; box.querySelector('.blank').classList.add('fill');
            fb.innerHTML = (ok ? '✅ ' : '❌ ') + esc(cur[3] || '');
            o.onChange && o.onChange(st());
            setTimeout(next, ok ? 1100 : 2200);
          };
          row.appendChild(b);
        });
      }
      fb.innerHTML = '알맞은 말을 고르세요.';
      next(); o.onChange && o.onChange(st());
      return { next, get: st };
    },

    /* 큰 글씨 카드 (결과 보여 주기) */
    card(parent, html, cls) { return div(parent, 'gk-card ' + (cls || ''), html); }
  };
})();
