/* 지리 지도 교실 — 지도 그리기와 학습 흐름 */
(function () {
  'use strict';
  const G = window.GEO;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* 받침에 맞춰 조사 붙이기: 독도를 / 한강을 */
  function josa(word, pair) {
    const [a, b] = pair.split('/');
    const m = String(word).replace(/[\s)\]°′.]+$/, '').match(/[가-힣]$/);
    if (!m) return word + a;
    const code = m[0].charCodeAt(0) - 0xac00;
    const jong = code % 28;
    if (pair === '으로/로') return word + (jong === 0 || jong === 8 ? b : a);
    return word + (jong ? a : b);
  }

  /* ── 저장 ── */
  const KEY = 'geo-map-v1';
  let SAVE = {};
  try { SAVE = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { SAVE = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(SAVE)); } catch (e) {} };
  const prog = id => (SAVE[id] = SAVE[id] || { c: 0, t: 0, s: 0 });

  /* ── 효과음 ── */
  const SFX = {
    on: true, ctx: null,
    play(kind) {
      if (!this.on) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const c = this.ctx, t = c.currentTime;
        const notes = kind === 'ok' ? [660, 880] : kind === 'bad' ? [240, 180] : kind === 'win' ? [523, 659, 784, 1047] : [520];
        notes.forEach((f, i) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = kind === 'bad' ? 'square' : 'triangle';
          o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t + i * 0.09);
          g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.05 : 0.12, t + i * 0.09 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.22);
          o.connect(g).connect(c.destination);
          o.start(t + i * 0.09); o.stop(t + i * 0.09 + 0.25);
        });
      } catch (e) {}
    }
  };

  /* ── 읽어 주기 ── */
  const TTS = {
    ok: 'speechSynthesis' in window, voice: null,
    pick() { const v = speechSynthesis.getVoices().filter(v => /^ko/i.test(v.lang)); this.voice = v.find(x => /female|yuna|sun|google/i.test(x.name)) || v[0] || null; },
    say(text, done) {
      if (!this.ok) { done && done(); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[·]/g, ', '));
      u.lang = 'ko-KR'; u.rate = 1; if (this.voice) u.voice = this.voice;
      u.onend = () => done && done(); u.onerror = () => done && done();
      speechSynthesis.speak(u);
    },
    stop() { if (this.ok) speechSynthesis.cancel(); }
  };
  if (TTS.ok) { TTS.pick(); speechSynthesis.onvoiceschanged = () => TTS.pick(); }

  /* ── 지도 ── */
  const COLORS = ['#E8603C', '#2E86DE', '#F2A20C', '#8E5BD6', '#1EA672', '#E0458A', '#16A0B5', '#9A6B3A', '#5B6CE0', '#C9A227', '#D9534F', '#3BB273', '#7D5BA6', '#E67E22', '#2C8C99', '#B04A7A', '#6A8D2F'];
  const CONT_COL = { asia: '#E8603C', europe: '#5B6CE0', africa: '#F2A20C', namerica: '#1EA672', samerica: '#8E5BD6', oceania: '#16A0B5', antarctica: '#9FB6C8' };
  const CONT_LABEL = { asia: [92, 47], europe: [18, 53], africa: [20, 6], namerica: [-102, 46], samerica: [-60, -14], oceania: [134, -25], antarctica: [30, -78] };
  const ZONE_COL = { 'z-trop': '#1E9E5A', 'z-dry': '#E7A43A', 'z-temp': '#7CC36B', 'z-cold': '#4C7FD1', 'z-polar': '#A9C8E2' };

  const svg = d3.select('#map'), wrap = $('#mapwrap');
  const defs = svg.append('defs');
  const root = svg.append('g');
  const L = {
    grat: root.append('g'), base: root.append('g'), hl: root.append('g'), lines: root.append('g'),
    prov: root.append('g'), marks: root.append('g'), labels: root.append('g'), fx: root.append('g')
  };
  L.relief = root.insert('g', ':first-child').attr('class', 'relief');
  L.det = root.insert('g', () => L.hl.node()).attr('class', 'det');
  L.plab = root.insert('g', () => L.marks.node()).attr('class', 'plab');
  const M = { track: null, proj: null, path: null, feats: [], W: 0, H: 0, k: 1, t: d3.zoomIdentity };

  const zoom = d3.zoom().scaleExtent([0.3, 60]).clickDistance(5)
    .on('zoom', e => { M.t = e.transform; M.k = e.transform.k; root.attr('transform', e.transform); scaleMarks(); updScale(); })
    .on('end', () => { updRelief(); updDetail(); });
  svg.call(zoom).on('dblclick.zoom', null);

  const WORLD_FEATS = topojson.feature(GEO_WORLD, GEO_WORLD.objects.countries).features;
  const KOREA_FEATS = topojson.feature(GEO_KOREA, GEO_KOREA.objects.skorea_provinces_geo).features;
  WORLD_FEATS.forEach(f => (f.properties.ko = G.KO[f.properties.name] || f.properties.name));
  KOREA_FEATS.forEach(f => { f.properties.ko = f.properties.name; f.properties.kr = 1; });

  function bboxPoly(b) {
    const [x0, y0, x1, y1] = b, ring = [];
    const n = 24;
    for (let i = 0; i <= n; i++) ring.push([x0 + (x1 - x0) * i / n, y1]);
    for (let i = 1; i <= n; i++) ring.push([x1, y1 - (y1 - y0) * i / n]);
    for (let i = 1; i <= n; i++) ring.push([x1 - (x1 - x0) * i / n, y0]);
    for (let i = 1; i < n; i++) ring.push([x0, y0 + (y1 - y0) * i / n]);
    ring.push(ring[0]);
    return { type: 'Polygon', coordinates: [ring] };
  }

  function setupMap(track) {
    M.track = track;
    const r = wrap.getBoundingClientRect();
    M.W = Math.max(320, r.width); M.H = Math.max(240, r.height);
    svg.attr('viewBox', [0, 0, M.W, M.H]);
    const pad = 16;
    if (track.key === 'korea') {
      M.proj = d3.geoMercator().fitExtent([[pad, pad], [M.W - pad, M.H - pad]], bboxPoly(track.home));
      M.feats = WORLD_FEATS.filter(f => f.properties.name !== 'South Korea').concat(KOREA_FEATS);
      zoom.scaleExtent([0.25, 30]);
    } else {
      M.proj = d3.geoNaturalEarth1().fitExtent([[pad, pad], [M.W - pad, M.H - pad]], { type: 'Sphere' });
      M.feats = WORLD_FEATS;
      zoom.scaleExtent([0.85, 40]);
    }
    M.path = d3.geoPath(M.proj);
    drawBase();
    drawRelief(); drawDetail();
  }

  function drawBase() {
    const kr = M.track.key === 'korea';
    L.grat.selectAll('*').remove();
    if (!kr) L.grat.append('path').attr('class', 'sphere').attr('d', M.path({ type: 'Sphere' }));
    L.grat.append('path').attr('class', 'grat').attr('id', 'gratline')
      .attr('d', M.path(kr ? d3.geoGraticule().step([1, 1]).extent([[110, 25], [150, 50]])() : d3.geoGraticule().step([15, 15])()));
    L.base.selectAll('path').data(M.feats).join('path')
      .attr('class', f => 'land' + (kr && !f.properties.kr ? ' ctx' : ''))
      .attr('d', M.path);
    /* 러시아를 유럽(동경 60° 서쪽)·아시아로 나눠 칠하는 데 쓰는 자르기 틀 */
    defs.selectAll('*').remove();
    defs.append('clipPath').attr('id', 'clipEU').append('path').attr('d', M.path(bboxPoly([0, 35, 60, 84])));
    const as = defs.append('clipPath').attr('id', 'clipAS');
    as.append('path').attr('d', M.path(bboxPoly([60, 35, 179.99, 84])));
    as.append('path').attr('d', M.path(bboxPoly([-180, 35, -160, 84])));
    L.prov.selectAll('*').remove();
  }

  function centroidOf(geo) { const c = M.path.centroid(geo); return isFinite(c[0]) ? c : null; }
  function bigPart(f) {
    if (f.geometry.type !== 'MultiPolygon') return f;
    let best = null, ba = -1;
    f.geometry.coordinates.forEach(p => { const g = { type: 'Polygon', coordinates: p }; const a = d3.geoArea(g); if (a > ba) { ba = a; best = g; } });
    return best;
  }

  /* 카메라: [서경, 남위, 동경, 북위] 상자를 화면에 맞추기 */
  function camTransform(b) {
    const pts = bboxPoly(b).coordinates[0].map(p => M.proj(p)).filter(Boolean);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const [lo, hi] = zoom.scaleExtent();
    const k = Math.max(lo, Math.min(hi, 0.92 * Math.min(M.W / (x1 - x0), M.H / (y1 - y0))));
    return d3.zoomIdentity.translate(M.W / 2 - k * (x0 + x1) / 2, M.H / 2 - k * (y0 + y1) / 2).scale(k);
  }
  function fly(b, quick) {
    if (!b) return;
    const t = camTransform(b);
    if (quick) svg.call(zoom.transform, t);
    else svg.transition().duration(850).ease(d3.easeCubicInOut).call(zoom.transform, t);
  }
  function scaleMarks() {
    const s = 1 / M.k;
    root.selectAll('.mk').attr('transform', function () { return `translate(${this.__x},${this.__y}) scale(${s})`; });
  }

  /* ── 지형 그림 · 확대하면 더 자세해지는 지도 ── */
  const RELIEF = window.GEO_RELIEF, DET = window.GEO_DETAIL;
  let reliefOn = true;
  try { reliefOn = localStorage.getItem('geo-relief') !== '0'; } catch (e) {}
  const DM = { places: [], rivers: [], muniLab: [], peaks: [] };
  /* 투영 전 좌표(raw) 상자 → 화면 좌표 사각형 */
  function rawRect(b) { const s = M.proj.scale(), t = M.proj.translate(); return [t[0] + s * b[0], t[1] - s * b[1], s * (b[2] - b[0]), s * (b[1] - b[3])]; }
  function viewRect() { const t = M.t; return [-t.x / t.k, -t.y / t.k, (M.W - t.x) / t.k, (M.H - t.y) / t.k]; }
  function drawRelief() {
    L.relief.selectAll('*').remove();
    const on = reliefOn && !!RELIEF;
    wrap.classList.toggle('relief', on);
    const btn = $('#zrel'); if (btn) btn.setAttribute('aria-pressed', on);
    if (!on) return;
    const kr = M.track.key === 'korea';
    if (!kr) { defs.append('clipPath').attr('id', 'clipSph').append('path').attr('d', M.path({ type: 'Sphere' })); L.relief.attr('clip-path', 'url(#clipSph)'); }
    else L.relief.attr('clip-path', null);
    (RELIEF[kr ? 'korea' : 'world'] || []).forEach(lv => { const g = L.relief.append('g').node(); g.__lv = lv; g.__done = new Set(); });
    updRelief();
  }
  function updRelief() {
    if (!reliefOn || !RELIEF || !M.proj) return;
    const v = viewRect();
    L.relief.selectAll('g').each(function () {
      const lv = this.__lv; if (!lv || M.k < lv.min) return;
      lv.p.forEach(pc => {
        if (this.__done.has(pc.f)) return;
        const [x, y, w, h] = rawRect(pc.b);
        if (x > v[2] || y > v[3] || x + w < v[0] || y + h < v[1]) return;
        this.__done.add(pc.f);
        d3.select(this).append('image').attr('href', 'relief/' + pc.f).attr('x', x).attr('y', y)
          .attr('width', w + 0.5).attr('height', h + 0.5).attr('preserveAspectRatio', 'none');
      });
    });
  }
  const shortCity = n => n.replace(/(특별자치시|특별시|광역시|직할시)$/, '').replace(/^(.{2,})시$/, '$1');
  function drawDetail() {
    L.det.selectAll('*').remove(); L.plab.selectAll('*').remove();
    DM.places = []; DM.rivers = []; DM.muniLab = []; DM.peaks = [];
    if (!DET) return;
    const kr = M.track.key === 'korea';
    const near = kr ? c => c[0] > 96 && c[0] < 156 && c[1] > 16 && c[1] < 58 : () => true;
    const line = d3.line();
    DET.lakes.forEach(([r, n, polys]) => {
      if (!near(polys[0][0])) return;
      L.det.append('path').attr('class', 'lake').attr('d', polys.map(ring => line(ring.map(c => M.proj(c))) + 'Z').join(''));
    });
    DET.rivers.forEach(([r, n, pts]) => {
      if (!near(pts[0])) return;
      const el = L.det.append('path').attr('class', 'riv').attr('d', line(pts.map(c => M.proj(c)))).node();
      el.__r = r; el.__kr = pts.some(c => c[0] > 124 && c[0] < 131 && c[1] > 33 && c[1] < 43);
      DM.rivers.push(el);
      if (n) DM.places.push({ p: M.proj(pts[Math.floor(pts.length / 2)]), n, r: Math.max(2, r), riv: 1 });
    });
    if (kr && DET.muni) {
      const o = DET.muni.objects.skorea_municipalities_geo;
      L.det.append('path').attr('class', 'muni').attr('d', M.path(topojson.mesh(DET.muni, o, (a, b) => a !== b)));
      topojson.feature(DET.muni, o).features.forEach(f => { const c = M.path.centroid(f); if (isFinite(c[0])) DM.muniLab.push({ p: c, n: f.properties.name, r: 11, muni: 1 }); });
    }
    DET.places.forEach(([x, y, n, r, cap]) => { if (near([x, y])) DM.places.push({ p: M.proj([x, y]), n: shortCity(n), r, cap }); });
    DET.peaks.forEach(([x, y, n, el, r]) => { if (near([x, y])) DM.peaks.push({ p: M.proj([x, y]), n: n + (el ? ` ${el.toLocaleString('ko-KR')}m` : ''), r: r + 1, peak: 1 }); });
    updDetail();
  }
  /* 확대 정도에 맞춰 보여 줄 이름 고르기 (겹치면 빼기) */
  function updDetail() {
    if (!DET || !M.proj) return;
    const kr = M.track.key === 'korea', k = M.k * Math.min(1, M.W / 860);
    const lim = kr ? (k < 0.8 ? 2 : k < 1.4 ? 4 : k < 2.2 ? 6 : k < 3.5 ? 8 : 10) : (k < 1.5 ? 0 : k < 2.6 ? 2 : k < 4.5 ? 3 : 4);
    const capOk = kr || k >= 1.5;
    DM.rivers.forEach(el => { const show = kr ? (el.__kr ? k >= 1.2 : el.__r <= 4) : el.__r <= (k < 2 ? 3 : k < 4 ? 5 : 6); el.style.display = show ? '' : 'none'; });
    wrap.classList.toggle('z-muni', kr && k >= 2.4);
    L.plab.selectAll('*').remove();
    const v = viewRect(), t = M.t;
    let cand = DM.places.filter(d => d.riv ? d.r <= lim + (kr ? 4 : 0) && k >= (kr ? 1.6 : 2) : d.r <= lim || (capOk && d.cap && d.r <= lim + 2));
    cand = cand.concat(DM.peaks.filter(d => d.r <= lim + (kr ? 4 : 1) && k >= (kr ? 1.6 : 2.2)));
    if (kr && k >= 4) cand = cand.concat(DM.muniLab);
    cand.sort((a, b) => (b.cap || 0) - (a.cap || 0) || a.r - b.r || (a.muni || 0) - (b.muni || 0));
    const boxes = [], rivSeen = new Set();
    for (const d of cand) {
      if (d.riv && rivSeen.has(d.n)) continue;
      const [x, y] = d.p;
      if (!isFinite(x) || x < v[0] || x > v[2] || y < v[1] || y > v[3]) continue;
      const sx = x * t.k + t.x, sy = y * t.k + t.y, w = d.n.length * 12 + 16;
      const b = [sx - 6, sy - 9, sx + w, sy + 9];
      if (boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) continue;
      boxes.push(b); if (d.riv) rivSeen.add(d.n);
      if (boxes.length > 140) break;
      const g = L.plab.append('g').attr('class', 'mk ' + (d.cap ? 'cap' : d.muni ? 'mn' : d.peak ? 'peak' : d.riv ? 'rv' : 'ct'));
      g.node().__x = x; g.node().__y = y;
      if (d.peak) g.append('path').attr('d', 'M0 -5 L5 4 L-5 4 Z');
      else if (!d.muni && !d.riv) g.append('circle').attr('r', d.cap ? 4 : 3);
      g.append('text').attr('x', d.muni || d.riv ? 0 : 7).attr('y', 4).attr('text-anchor', d.muni || d.riv ? 'middle' : 'start').text(d.n);
    }
    scaleMarks();
  }
  function updScale() {
    const el = $('#scalebar'); if (!el || !M.proj) return;
    const t = M.t, cx = M.W / 2, cy = M.H / 2;
    const a = M.proj.invert([(cx - 50 - t.x) / t.k, (cy - t.y) / t.k]), b = M.proj.invert([(cx + 50 - t.x) / t.k, (cy - t.y) / t.k]);
    if (!a || !b || !isFinite(a[0]) || !isFinite(b[0])) { el.hidden = true; return; }
    const kmPer = d3.geoDistance(a, b) * 6371 / 100;
    if (!(kmPer > 0)) { el.hidden = true; return; }
    const raw = kmPer * 110, p = Math.pow(10, Math.floor(Math.log10(raw)));
    const nice = [5, 2, 1].map(m => m * p).find(v => v <= raw) || p;
    el.hidden = false;
    el.innerHTML = `<i style="width:${Math.round(nice / kmPer)}px"></i><span>${nice >= 1 ? nice.toLocaleString('ko-KR') + ' km' : Math.round(nice * 1000) + ' m'}</span>`;
  }

  /* ── 지도 위 대상 찾기·그리기 ── */
  function matchesRegion(item, f) {
    const n = f.properties.name;
    const refs = item.refs || [item.ref || item.name];
    return refs.some(r => (r === '@south' ? !!f.properties.kr : r === n));
  }
  function featsOf(item) {
    if (item.kind === 'cont') return M.feats.filter(f => G.CONT[f.properties.name] === item.cont || (f.properties.name === 'Russia' && (item.cont === 'asia' || item.cont === 'europe')));
    return M.feats.filter(f => matchesRegion(item, f));
  }
  function labelPos(item) {
    if (item.lab) return M.proj(item.lab);
    if (item.at) return M.proj(item.at);
    if (item.kind === 'cont') return M.proj(CONT_LABEL[item.cont]);
    if (item.kind === 'line') return M.proj(item.path[Math.floor(item.path.length / 2)]);
    const fs = featsOf(item);
    if (!fs.length) return null;
    if (fs.length === 1) return centroidOf(bigPart(fs[0]));
    let best = null, ba = -1;
    fs.forEach(f => { const a = d3.geoArea(f); if (a > ba) { ba = a; best = f; } });
    if (item.refs && item.refs.length > 1 && fs.length <= 4 && M.track.key === 'korea') return centroidOf({ type: 'FeatureCollection', features: fs.map(f => ({ type: 'Feature', geometry: bigPart(f).geometry || bigPart(f) })) });
    return centroidOf(bigPart(best));
  }
  const shortName = it => it.short || it.label || it.name;

  function clearMap() {
    L.hl.selectAll('*').remove(); L.lines.selectAll('*').remove(); L.marks.selectAll('*').remove();
    L.labels.selectAll('*').remove(); L.fx.selectAll('*').remove();
    $('#legend').innerHTML = '';
  }

  /* opts: {found:Set, hint:id, legend:bool, labels:bool, grid:bool} */
  function drawItems(items, opts) {
    opts = opts || {};
    clearMap();
    d3.select('#gratline').classed('on', !!opts.grid);
    const legend = [];
    items.forEach((it, i) => {
      const found = opts.found && opts.found.has(it.id);
      const hint = opts.hint === it.id;
      const col = found ? null : it.cls && ZONE_COL[it.cls] ? ZONE_COL[it.cls] : it.kind === 'cont' ? CONT_COL[it.cont] : COLORS[i % COLORS.length];
      if (it.kind === 'region' || it.kind === 'cont') {
        featsOf(it).forEach(f => {
          const p = L.hl.append('path').attr('class', 'hl' + (found ? ' found' : '') + (hint ? ' hint' : '')).attr('d', M.path(f)).style('fill', col);
          if (it.kind === 'cont' && f.properties.name === 'Russia') p.attr('clip-path', `url(#${it.cont === 'europe' ? 'clipEU' : 'clipAS'})`);
        });
        if (opts.legend !== false && !found) legend.push([shortName(it), col]);
      } else if (it.kind === 'line') {
        const d = d3.line()(it.path.map(p => M.proj(p)).filter(Boolean));
        const cls = 'ln ' + (it.cls || '') + (found ? ' found' : '') + (hint ? ' hint' : '');
        L.lines.append('path').attr('class', cls).attr('d', d);
        if ((it.cls || '').includes('mtn')) L.lines.append('path').attr('class', 'ln ln-in').attr('d', d).style('stroke', 'rgba(255,255,255,.6)').style('stroke-width', 2).style('stroke-dasharray', '2 7');
        if (it.arrow) {
          const a = M.proj(it.path[it.path.length - 2]), b = M.proj(it.path[it.path.length - 1]);
          const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
          const g = mark(b, 'arrow');
          g.append('path').attr('class', 'arr').attr('d', 'M-4 -11 L14 0 L-4 11 Z').attr('transform', `rotate(${ang})`)
            .style('fill', (it.cls || '').includes('cold') ? '#2F7DE1' : '#E5462F');
        }
      } else if (it.kind === 'point' && !it.sea) {
        const p = M.proj(it.at); if (!p) return;
        const g = mark(p, 'pt' + (found ? ' found' : '') + (hint ? ' hint' : ''));
        if (hint) g.append('circle').attr('class', 'ring').attr('r', 6);
        if (it.mtn) g.append('path').attr('class', 'tri').attr('d', 'M0 -9 L8 6 L-8 6 Z');
        else g.append('circle').attr('class', 'dot').attr('r', 6.5);
      } else if (it.kind === 'coord') {
        const p = M.proj(it.at); if (!p) return;
        const g = mark(p, 'pt' + (found ? ' found' : '') + (hint ? ' hint' : ''));
        if (hint) g.append('circle').attr('class', 'ring').attr('r', 6);
        g.append('circle').attr('class', 'dot').attr('r', 6.5).style('fill', found ? null : '#EF4A3C');
      }
      if (opts.labels !== false) addLabel(it, hint);
    });
    if (legend.length > 1 && legend.length <= 8) $('#legend').innerHTML = legend.map(([n, c]) => `<span><i style="background:${c}"></i>${esc(n)}</span>`).join('');
    scaleMarks();
  }
  function mark(p, cls) {
    const g = L.marks.append('g').attr('class', 'mk ' + cls);
    g.node().__x = p[0]; g.node().__y = p[1];
    return g;
  }
  function addLabel(it, hint) {
    if (hint) return;
    const p = labelPos(it); if (!p) return;
    const g = L.labels.append('g').attr('class', 'mk');
    g.node().__x = p[0]; g.node().__y = p[1];
    const isPt = (it.kind === 'point' && !it.sea) || it.kind === 'coord';
    const cls = it.sea ? 'lab sea' : it.kind === 'cont' ? 'lab big' : 'lab';
    g.append('text').attr('class', cls).attr('x', isPt ? 11 : 0).attr('y', isPt ? 4.5 : 4).attr('text-anchor', isPt ? 'start' : 'middle').text(shortName(it));
  }
  /* 시·도 이름 (2단원) */
  function drawProvNames(on) {
    L.prov.selectAll('*').remove();
    if (!on) return;
    KOREA_FEATS.forEach(f => {
      const c = f.properties.name === '경기도' ? M.proj([127.45, 37.95]) : centroidOf(bigPart(f)); if (!c) return;
      const g = L.prov.append('g').attr('class', 'mk'); g.node().__x = c[0]; g.node().__y = c[1];
      g.append('text').attr('class', 'lab prov').attr('text-anchor', 'middle').attr('y', 4).text(f.properties.name.replace(/(특별자치시|특별자치도|특별시|광역시)$/, '').replace(/^(충청|전라|경상)(남|북)도$/, (m, a, b) => a[0] + b));
    });
    scaleMarks();
  }
  function gridLabels(on) {
    L.fx.selectAll('.gl').remove();
    if (!on) return;
    const kr = M.track.key === 'korea';
    const lats = kr ? [34, 36, 38, 40, 42] : [-60, -30, 0, 30, 60];
    const lons = kr ? [124, 126, 128, 130, 132] : [-150, -90, -30, 30, 90, 150];
    const latAt = kr ? 123.2 : -168, lonAt = kr ? 32.7 : -52;
    const f = (v, a, b) => v === 0 ? '0°' : (v > 0 ? a : b) + ' ' + Math.abs(v) + '°';
    lats.forEach(v => { const p = M.proj([latAt, v]); if (p) glab(p, f(v, '북위', '남위'), 'start'); });
    lons.forEach(v => { const p = M.proj([v, lonAt]); if (p) glab(p, f(v, '동경', '서경'), 'middle'); });
  }
  function glab(p, t, anchor) {
    const g = L.fx.append('g').attr('class', 'mk gl'); g.node().__x = p[0]; g.node().__y = p[1];
    g.append('text').attr('class', 'lab grid').attr('text-anchor', anchor).attr('y', -3).text(t);
    scaleMarks();
  }
  function crosshair(p, ok) {
    const g = mark(p, ''); g.classed('gl', false);
    L.fx.node().appendChild(g.node());
    g.append('circle').attr('class', 'xh ' + (ok ? 'ok' : 'bad')).attr('r', 10);
    g.append('path').attr('class', 'xh ' + (ok ? 'ok' : 'bad')).attr('d', 'M-15 0H-5M5 0H15M0 -15V-5M0 5V15');
    scaleMarks();
    setTimeout(() => g.transition().duration(600).style('opacity', 0).remove(), 900);
  }

  /* 지도 위 한 점을 눌렀을 때: 무엇을 눌렀는지 */
  function hitInfo(ev) {
    const pt = d3.pointer(ev, root.node());
    const ll = M.proj.invert(pt);
    const f = ev.target && ev.target.__data__ && ev.target.__data__.properties ? ev.target.__data__ : null;
    return { pt, ll, f };
  }
  function segDist(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
    let t = l2 ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  }
  function isHit(item, h, unitItems) {
    switch (item.kind) {
      case 'region': return !!(h.f && matchesRegion(item, h.f));
      case 'cont': return !!(h.f && h.ll && G.contOf(h.f.properties.name, h.ll[0]) === item.cont);
      case 'coord': {
        if (!h.ll) return false;
        let dl = Math.abs(h.ll[0] - item.at[0]); if (dl > 180) dl = 360 - dl;
        return dl <= item.tol && Math.abs(h.ll[1] - item.at[1]) <= item.tol;
      }
      case 'point': {
        if (item.sea) {
          if (h.f || !h.ll) return false;
          const seas = unitItems.filter(x => x.sea);
          let best = null, bd = 1e9;
          seas.forEach(s => { const d = d3.geoDistance(h.ll, s.at); if (d < bd) { bd = d; best = s; } });
          return best === item;
        }
        const p = M.proj(item.at);
        return Math.hypot(h.pt[0] - p[0], h.pt[1] - p[1]) * M.k < 26;
      }
      case 'line': {
        const ps = item.path.map(p => M.proj(p));
        let d = 1e9;
        for (let i = 1; i < ps.length; i++) d = Math.min(d, segDist(h.pt, ps[i - 1], ps[i]));
        if (item.cls && item.cls.includes('ref') && h.ll) {
          /* 적도·자오선은 지도 끝까지 이어지므로 좌표로도 판정 */
          const horiz = item.path[0][1] === item.path[1][1];
          if (horiz) return Math.abs(h.ll[1] - item.path[0][1]) < 4 || d * M.k < 18;
          return Math.abs(h.ll[0] - item.path[0][0]) < 4 || d * M.k < 18;
        }
        return d * M.k < 20;
      }
    }
    return false;
  }
  function describeHit(h) {
    if (h.f) {
      const nm = h.f.properties.ko;
      if (M.track.key === 'world' && S.unit && S.unit.items.some(i => i.kind === 'cont')) {
        const c = G.contOf(h.f.properties.name, h.ll ? h.ll[0] : 0);
        return c ? `${nm} (${G.CONT_NAMES[c]})` : nm;
      }
      return nm;
    }
    if (h.ll) return '바다';
    return '지도 바깥';
  }
  function fmtLL(ll) {
    const [lo, la] = ll;
    const a = Math.abs(la).toFixed(1), o = Math.abs(lo).toFixed(1);
    return `${la >= 0 ? '북위' : '남위'} ${a}°, ${lo >= 0 ? '동경' : '서경'} ${o}°`;
  }

  /* ── 알림 ── */
  let toastT;
  function toast(msg, kind) {
    const t = $('#toast'); t.textContent = msg; t.className = 'toast on ' + (kind || '');
    clearTimeout(toastT); toastT = setTimeout(() => (t.className = 'toast'), 1800);
  }
  function caption(text) { const c = $('#caption'); if (text) { c.textContent = text; c.classList.add('on'); } else c.classList.remove('on'); }

  /* ═════════════ 학습 흐름 ═════════════ */
  const S = { track: null, ui: 0, unit: null, tab: 'concept', step: 0, playing: false, tr: null, qz: null };
  const panel = $('#panel');
  const itemById = (u, id) => u.items.find(i => i.id === id);
  const idsToItems = (u, ids) => (ids === '@all' ? u.items : (ids || []).map(id => itemById(u, id)).filter(Boolean));

  function openTrack(key, ui, tab) {
    const track = G[key];
    if (!track) return;
    $('#choose').hidden = true;
    stopPlay();
    const changed = !S.track || S.track.key !== key;
    S.track = track;
    $('#trackname').textContent = track.title + ' · ' + track.sub;
    if (changed) { setupMap(track); fly(track.home, true); }
    $('#loading').hidden = true;
    openUnit(Math.max(0, Math.min(track.units.length - 1, ui || 0)), tab || 'concept');
  }
  function openUnit(i, tab) {
    stopPlay();
    S.ui = i; S.unit = S.track.units[i];
    drawProvNames(S.unit.id === 'k2');
    setTab(tab || 'concept');
  }
  function setHash() { history.replaceState(null, '', `#${S.track.key}-${S.ui + 1}-${S.tab}`); }

  function setTab(tab) {
    stopPlay();
    S.tab = tab; caption(''); $('#coordbox').hidden = true;
    wrap.classList.toggle('picking', tab === 'try' || tab === 'quiz');
    setHash();
    if (tab === 'concept') { S.step = 0; renderConcept(); }
    else if (tab === 'try') startTry();
    else if (tab === 'quiz') startQuiz();
    else if (tab === 'sum') renderSum();
    else if (tab === 'toc') renderToc();
  }

  function starStr(n) { return '★★★'.split('').map((s, i) => `<span class="${i < n ? '' : 'off'}">★</span>`).join(''); }

  function head() {
    const u = S.unit, p = prog(u.id);
    const tabs = [['concept', '개념', p.c], ['try', '해보기', p.t], ['quiz', '문제', p.s > 0], ['sum', '정리', 0]];
    return `<div class="uhead">
      <div class="crumb"><button data-act="toc">☰ 목차</button><span>${esc(S.track.title)} · ${S.ui + 1}단원 / ${S.track.units.length}</span></div>
      <h1>${esc(u.t)}</h1><p>${esc(u.lead)}</p>
      <div class="tabs" role="tablist">${tabs.map(([k, n, d]) => `<button role="tab" data-tab="${k}" aria-selected="${S.tab === k}">${d ? '<span class="ck">✓</span>' : ''}${n}</button>`).join('')}</div>
    </div>`;
  }
  function bindHead() {
    panel.querySelectorAll('[data-tab]').forEach(b => (b.onclick = () => setTab(b.dataset.tab)));
    panel.querySelector('[data-act="toc"]').onclick = () => setTab('toc');
  }

  /* 목차 */
  function renderToc() {
    clearMap(); fly(S.track.home);
    panel.innerHTML = `<div class="uhead"><div class="crumb"><button data-act="back">← 돌아가기</button><span>${esc(S.track.title)}</span></div><h1>목차</h1><p>${esc(S.track.sub)}</p></div>
      <div class="body"><ol class="toc">${S.track.units.map((u, i) => { const p = prog(u.id); return `<li><button data-u="${i}" aria-current="${i === S.ui}"><span class="n">${i + 1}</span><span><b>${esc(u.t)}</b><small>${esc(u.lead)}</small></span><span class="st">${starStr(p.s)}</span></button></li>`; }).join('')}</ol></div>`;
    panel.querySelector('[data-act="back"]').onclick = () => setTab('concept');
    panel.querySelectorAll('[data-u]').forEach(b => (b.onclick = () => openUnit(+b.dataset.u, 'concept')));
    setHash();
  }

  /* 1) 개념 */
  function renderConcept() {
    const u = S.unit, st = u.concept[S.step], last = S.step === u.concept.length - 1;
    const items = idsToItems(u, st.show && st.show[0] === '@all' ? '@all' : st.show);
    const grid = !!(st.grid || u.grid);
    drawItems(items, { grid, labels: !(st.show && st.show[0] === '@all') });
    gridLabels(grid);
    fly(st.cam || u.cam);
    caption(st.text);
    if (last) { prog(u.id).c = 1; save(); }
    panel.innerHTML = head() + `<div class="body">
      <div class="card"><div class="say">${esc(st.text)}</div></div>
      <div class="row mt"><div class="dots">${u.concept.map((_, i) => `<i data-i="${i}" class="${i === S.step ? 'on' : ''}" title="${i + 1}"></i>`).join('')}</div>
        <span style="color:var(--muted);font-size:13px;font-weight:600">${S.step + 1} / ${u.concept.length}</span></div>
      <div class="row mt">
        <button class="btn" data-act="prev" ${S.step ? '' : 'disabled'}>← 앞</button>
        <button class="btn" data-act="play">${S.playing ? '■ 멈추기' : '▶ 읽어 주기'}</button>
        <span style="flex:1"></span>
        ${last ? '<button class="btn pri" data-act="go-try">직접 해보기 →</button>' : '<button class="btn pri" data-act="next">다음 →</button>'}
      </div>
      ${items.length && st.show[0] !== '@all' ? `<div class="mt2"><h3 class="sub">지도에서 보기</h3><div class="chips">${items.map(it => `<button class="chip" data-id="${it.id}">${esc(it.name)}</button>`).join('')}</div><div id="info" class="mt"></div></div>` : ''}
    </div>`;
    bindHead();
    const b = a => panel.querySelector(`[data-act="${a}"]`);
    if (b('prev')) b('prev').onclick = () => { stopPlay(); S.step--; renderConcept(); };
    if (b('next')) b('next').onclick = () => { stopPlay(); S.step++; renderConcept(); };
    if (b('go-try')) b('go-try').onclick = () => setTab('try');
    b('play').onclick = () => (S.playing ? stopPlay() : startPlay());
    panel.querySelectorAll('.dots i').forEach(d => (d.onclick = () => { stopPlay(); S.step = +d.dataset.i; renderConcept(); }));
    panel.querySelectorAll('.chip[data-id]').forEach(c => (c.onclick = () => {
      const it = itemById(u, c.dataset.id);
      $('#info').innerHTML = `<div class="note"><b>${esc(it.name)}</b>${esc(it.note || '')}</div>`;
      focusItem(it);
    }));
    if (S.playing) TTS.say(st.text, () => { if (!S.playing || S.tab !== 'concept') return; if (S.step < u.concept.length - 1) { S.step++; renderConcept(); } else { stopPlay(); renderConcept(); } });
  }
  function startPlay() {
    if (!TTS.ok) { toast('이 브라우저는 읽어 주기를 지원하지 않아요'); return; }
    S.playing = true; renderConcept();
  }
  function stopPlay() { if (S.playing) { S.playing = false; TTS.stop(); if (S.tab === 'concept' && panel.querySelector('[data-act="play"]')) panel.querySelector('[data-act="play"]').textContent = '▶ 읽어 주기'; } }
  function focusItem(it) {
    let b = null;
    if (it.at) b = [it.at[0] - 3, it.at[1] - 2.2, it.at[0] + 3, it.at[1] + 2.2];
    if (M.track.key === 'korea' && it.at) b = [it.at[0] - 1.3, it.at[1] - 1, it.at[0] + 1.3, it.at[1] + 1];
    if (it.kind === 'line') { const xs = it.path.map(p => p[0]), ys = it.path.map(p => p[1]); b = [Math.min(...xs) - 1, Math.min(...ys) - 1, Math.max(...xs) + 1, Math.max(...ys) + 1]; }
    if (it.kind === 'region' || it.kind === 'cont') {
      const fs = featsOf(it); if (!fs.length) return;
      if (it.kind === 'cont' || fs.some(f => ['Russia', 'Antarctica'].includes(f.properties.name))) { fly(M.track.home); return; }
      const bb = d3.geoBounds({ type: 'FeatureCollection', features: fs.map(f => ({ type: 'Feature', geometry: bigPart(f).geometry || bigPart(f) })) });
      b = [bb[0][0] - 1, bb[0][1] - 1, bb[1][0] + 1, bb[1][1] + 1];
      if (b[2] < b[0]) { fly(M.track.home); return; }
    }
    if (it.kind === 'coord') b = [it.at[0] - 25, it.at[1] - 18, it.at[0] + 25, it.at[1] + 18];
    if (b) fly(b);
  }

  /* 2) 직접 해보기: 지도에서 하나씩 찾기 */
  function startTry() {
    const u = S.unit;
    const list = shuffle(idsToItems(u, u.practice));
    S.tr = { list, i: 0, found: new Set(), miss: 0, last: null };
    fly(u.cam); gridLabels(!!u.grid);
    renderTry();
  }
  function renderTry() {
    const u = S.unit, T = S.tr, done = T.i >= T.list.length;
    const cur = T.list[T.i];
    drawItems(T.list.filter(it => T.found.has(it.id) || (T.hint && it === cur)), { found: T.found, hint: T.hint ? cur && cur.id : null, legend: false, grid: !!u.grid });
    if (u.grid) gridLabels(true);
    $('#coordbox').hidden = !u.grid;
    if (done) { prog(u.id).t = 1; save(); }
    panel.innerHTML = head() + `<div class="body">
      <div class="meta"><span>찾은 것 ${T.found.size} / ${T.list.length}</span><span>${T.miss ? '틀린 횟수 ' + T.miss : ''}</span></div>
      <div class="bar"><i style="width:${(100 * T.found.size) / T.list.length}%"></i></div>
      ${done ? `<div class="card mt score"><div class="big">🎉</div><div class="ask mt">모두 찾았어요!</div><p style="color:var(--muted)">이제 문제를 풀어 별을 모아 볼까요?</p>
          <div class="row" style="justify-content:center"><button class="btn" data-act="again">다시 하기</button><button class="btn pri" data-act="go-quiz">문제 풀기 →</button></div></div>`
        : `<div class="card mt"><div class="ask">지도에서 <em>${esc(cur.name)}</em>${josa(cur.name, '을/를').slice(cur.name.length)} 찾아 눌러 보세요.</div>
          ${cur.kind === 'coord' ? '<p style="margin:.4em 0 0;color:var(--muted);font-size:14px">왼쪽 위 상자에 지금 가리키는 곳의 위도·경도가 나와요.</p>' : ''}
          <div class="row mt"><button class="btn ghost" data-act="hint">힌트 보기</button><button class="btn ghost" data-act="skip">모르겠어요</button></div></div>`}
      <div id="fb" class="mt">${T.last ? T.last : ''}</div>
      <div class="mt2"><h3 class="sub">찾을 것</h3><div class="chips">${T.list.map((it, i) => `<span class="chip ${T.found.has(it.id) ? 'done' : i === T.i ? 'now' : ''}">${T.found.has(it.id) ? '✓ ' : ''}${esc(it.name)}</span>`).join('')}</div></div>
    </div>`;
    bindHead();
    const b = a => panel.querySelector(`[data-act="${a}"]`);
    if (b('again')) b('again').onclick = () => startTry();
    if (b('go-quiz')) b('go-quiz').onclick = () => setTab('quiz');
    if (b('hint')) b('hint').onclick = () => { T.hint = true; renderTry(); focusItem(cur); };
    if (b('skip')) b('skip').onclick = () => {
      T.last = `<div class="note bad"><b>${esc(cur.name)} — 여기예요!</b>${esc(cur.note || '')}</div>`;
      T.list.push(T.list.splice(T.i, 1)[0]); /* 맨 뒤로 보내 다시 찾게 */
      T.hint = false; T.miss++;
      drawItems([cur], { hint: null, legend: false, grid: !!u.grid }); focusItem(cur);
      setTimeout(() => { if (S.tab === 'try' && S.tr === T) { renderTry(); fly(u.cam); } }, 2200);
    };
  }
  function tryClick(h) {
    const T = S.tr, cur = T.list[T.i]; if (!cur) return;
    if (isHit(cur, h, S.unit.items)) {
      SFX.play('ok'); crosshair(h.pt, true);
      T.found.add(cur.id); T.i++; T.hint = false;
      T.last = `<div class="note"><b>✓ ${esc(cur.name)}</b>${esc(cur.note || '')}</div>`;
      toast('정답! ' + cur.name, 'ok');
      if (T.i >= T.list.length) SFX.play('win');
      renderTry();
    } else {
      SFX.play('bad'); crosshair(h.pt, false); T.miss++;
      toast(`그곳은 ${describeHit(h)}이에요`.replace('바다이에요', '바다예요').replace(/([가-힣])\)이에요$/, '$1)예요'), 'bad');
      T.wrongRun = (T.wrongRun || 0) + 1;
      if (T.wrongRun >= 3 && !T.hint) { T.hint = true; T.wrongRun = 0; renderTry(); }
    }
  }

  /* 3) 문제 풀기 */
  function startQuiz() {
    const u = S.unit;
    const qs = shuffle(u.quiz).map(q => (q.find ? Object.assign({ item: itemById(u, q.find) }, q) : q)).filter(q => !q.find || q.item);
    S.qz = { qs, i: 0, right: 0, answered: false, log: [] };
    fly(u.cam);
    renderQuiz();
  }
  function renderQuiz() {
    const u = S.unit, Q = S.qz, q = Q.qs[Q.i];
    if (!q) return quizEnd();
    $('#coordbox').hidden = !(q.find && u.grid);
    if (!Q.answered) { drawItems([], { grid: !!u.grid }); gridLabels(!!u.grid); }
    const fb = Q.fb || '';
    panel.innerHTML = head() + `<div class="body">
      <div class="meta"><span>문제 ${Q.i + 1} / ${Q.qs.length}</span><span>맞힌 문제 ${Q.right}</span></div>
      <div class="bar"><i style="width:${(100 * Q.i) / Q.qs.length}%"></i></div>
      <div class="card mt">
        ${q.find ? `<div class="ask">지도에서 <em>${esc(q.item.name)}</em>${josa(q.item.name, '을/를').slice(q.item.name.length)} 찾아 누르세요.</div>${Q.answered ? '' : '<p style="margin:.4em 0 0;color:var(--muted);font-size:14px">한 번에 맞혀야 해요. 지도를 움직여 크게 볼 수도 있어요.</p>'}`
        : `<div class="ask">${esc(q.q)}</div><div class="choices mt">${q.choices.map((c, i) => `<button data-c="${i}" ${Q.answered ? 'disabled' : ''} class="${Q.answered ? (i === q.a ? 'right' : i === Q.picked ? 'wrong' : '') : ''}"><i>${i + 1}</i>${esc(c)}</button>`).join('')}</div>`}
      </div>
      <div class="mt">${fb}</div>
      ${Q.answered ? `<div class="row end mt"><button class="btn pri" data-act="nextq">${Q.i === Q.qs.length - 1 ? '결과 보기' : '다음 문제 →'}</button></div>` : ''}
    </div>`;
    bindHead();
    panel.querySelectorAll('[data-c]').forEach(b => (b.onclick = () => answerChoice(+b.dataset.c)));
    const n = panel.querySelector('[data-act="nextq"]');
    if (n) { n.onclick = () => { Q.i++; Q.answered = false; Q.fb = ''; Q.picked = null; renderQuiz(); }; n.focus({ preventScroll: true }); }
  }
  function answerChoice(c) {
    const Q = S.qz, q = Q.qs[Q.i]; if (Q.answered) return;
    Q.answered = true; Q.picked = c;
    const ok = c === q.a; if (ok) Q.right++;
    SFX.play(ok ? 'ok' : 'bad');
    Q.fb = `<div class="note ${ok ? '' : 'bad'}"><b>${ok ? '정답이에요!' : '아쉬워요. 정답은 「' + esc(q.choices[q.a]) + '」'}</b>${esc(q.why || '')}</div>`;
    renderQuiz();
  }
  function quizClick(h) {
    const Q = S.qz, q = Q.qs[Q.i]; if (!q || !q.find || Q.answered) return;
    Q.answered = true;
    const ok = isHit(q.item, h, S.unit.items); if (ok) Q.right++;
    SFX.play(ok ? 'ok' : 'bad'); crosshair(h.pt, ok);
    Q.fb = ok ? `<div class="note"><b>정답! ${esc(q.item.name)}</b>${esc(q.item.note || '')}</div>`
      : `<div class="note bad"><b>아쉬워요. 누른 곳은 ${esc(describeHit(h))}, ${esc(q.item.name)}${josa(q.item.name, '은/는').slice(q.item.name.length)} 지도에 표시한 곳이에요.</b>${esc(q.item.note || '')}</div>`;
    drawItems([q.item], { found: ok ? new Set([q.item.id]) : null, legend: false, grid: !!S.unit.grid });
    if (!ok) focusItem(q.item);
    renderQuiz();
  }
  function quizEnd() {
    const u = S.unit, Q = S.qz, r = Q.right / Q.qs.length;
    const stars = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.4 ? 1 : 0;
    const p = prog(u.id); const best = stars > p.s; p.s = Math.max(p.s, stars); save();
    SFX.play(stars >= 2 ? 'win' : 'ok');
    $('#coordbox').hidden = true;
    panel.innerHTML = head() + `<div class="body"><div class="card score">
      <div class="stars">${starStr(stars)}</div>
      <div class="big mt">${Q.right} / ${Q.qs.length}</div>
      <p style="color:var(--muted)">${stars === 3 ? '완벽해요! 지리 박사가 다 됐네요.' : stars === 2 ? '아주 잘했어요!' : stars === 1 ? '조금만 더 연습해 볼까요?' : '개념을 다시 보고 도전해 봐요.'}${best && stars ? ' 최고 기록이에요!' : ''}</p>
      <div class="row" style="justify-content:center"><button class="btn" data-act="re">다시 풀기</button><button class="btn pri" data-act="sum">한 장 정리 →</button></div>
    </div></div>`;
    bindHead();
    panel.querySelector('[data-act="re"]').onclick = () => startQuiz();
    panel.querySelector('[data-act="sum"]').onclick = () => setTab('sum');
  }

  /* 4) 한 장 정리 */
  function renderSum() {
    const u = S.unit, next = S.track.units[S.ui + 1];
    const items = u.items.filter(i => i.kind !== 'coord' && !/^kor_ref$/.test(i.id));
    drawItems(items, { legend: false, labels: u.id !== 'k2', grid: !!u.grid });
    gridLabels(false);
    fly(u.cam);
    panel.innerHTML = head() + `<div class="body">
      <h3 class="sub">한 장 정리</h3>
      <ul class="sum">${u.summary.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="mt2"><h3 class="sub">이 단원의 지도 낱말 (누르면 설명)</h3><div class="chips">${items.map(it => `<button class="chip" data-id="${it.id}">${esc(it.name)}</button>`).join('')}</div><div id="info" class="mt"></div></div>
      <div class="row mt2">
        ${window.self === window.top ? '<button class="btn" data-act="print">인쇄하기</button>' : ''}<span style="flex:1"></span>
        ${next ? `<button class="btn pri" data-act="next">다음 단원: ${esc(next.t)} →</button>` : '<button class="btn pri" data-act="home">다른 과목 하기</button>'}
      </div></div>`;
    bindHead();
    panel.querySelectorAll('.chip[data-id]').forEach(c => (c.onclick = () => {
      const it = itemById(u, c.dataset.id);
      $('#info').innerHTML = `<div class="note"><b>${esc(it.name)}</b>${esc(it.note || '')}</div>`;
      drawItems([it], { legend: false, grid: !!u.grid }); focusItem(it);
    }));
    const b = a => panel.querySelector(`[data-act="${a}"]`);
    if (b('print')) b('print').onclick = () => window.print();
    if (b('next')) b('next').onclick = () => openUnit(S.ui + 1, 'concept');
    if (b('home')) b('home').onclick = showChoose;
  }

  /* ── 지도 누르기 ── */
  svg.on('click', ev => {
    if (!S.unit) return;
    const h = hitInfo(ev);
    if (S.tab === 'try') tryClick(h);
    else if (S.tab === 'quiz') quizClick(h);
    else if (h.f) toast(describeHit(h));
  });
  svg.on('pointermove', ev => {
    const box = $('#coordbox'); if (box.hidden) return;
    const ll = M.proj.invert(d3.pointer(ev, root.node()));
    if (ll && isFinite(ll[0])) box.textContent = fmtLL(ll);
  });

  /* ── 조작 버튼 ── */
  $('#zin').onclick = () => svg.transition().duration(300).call(zoom.scaleBy, 1.6);
  $('#zout').onclick = () => svg.transition().duration(300).call(zoom.scaleBy, 1 / 1.6);
  $('#zrel').onclick = () => {
    reliefOn = !reliefOn;
    try { localStorage.setItem('geo-relief', reliefOn ? '1' : '0'); } catch (e) {}
    drawRelief();
    toast(reliefOn ? '지형 그림을 켰어요 — 확대할수록 더 자세해져요' : '지형 그림을 껐어요');
  };
  $('#zfit').onclick = () => fly(S.unit ? S.unit.cam : S.track.home);
  $('#zsnd').onclick = function () { SFX.on = !SFX.on; this.setAttribute('aria-pressed', SFX.on); this.style.opacity = SFX.on ? 1 : 0.45; };
  $('#theme').onclick = () => {
    const de = document.documentElement;
    const dark = de.dataset.theme ? de.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    de.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('geo-map-theme', de.dataset.theme); } catch (e) {}
  };
  try { const th = localStorage.getItem('geo-map-theme'); if (th) document.documentElement.dataset.theme = th; } catch (e) {}
  $('#switch').onclick = showChoose;
  $('#home').onclick = showChoose;
  addEventListener('keydown', e => {
    if (S.tab !== 'concept' || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight' && S.step < S.unit.concept.length - 1) { stopPlay(); S.step++; renderConcept(); }
    if (e.key === 'ArrowLeft' && S.step > 0) { stopPlay(); S.step--; renderConcept(); }
  });
  let rsT;
  addEventListener('resize', () => {
    clearTimeout(rsT);
    rsT = setTimeout(() => {
      if (!S.track) return;
      const r = wrap.getBoundingClientRect();
      if (Math.abs(r.width - M.W) < 2 && Math.abs(r.height - M.H) < 2) return;
      setupMap(S.track); drawProvNames(S.unit && S.unit.id === 'k2');
      setTab(S.tab === 'try' || S.tab === 'quiz' ? S.tab : S.tab);
    }, 200);
  });

  /* ── 과목 고르기 화면 ── */
  function thumb(sel, key) {
    const el = d3.select(sel); el.selectAll('*').remove();
    const tr = G[key];
    const proj = key === 'korea' ? d3.geoMercator().fitExtent([[10, 8], [290, 182]], bboxPoly([123.8, 32.9, 132.2, 43.1])) : d3.geoNaturalEarth1().fitExtent([[8, 8], [292, 182]], { type: 'Sphere' });
    const p = d3.geoPath(proj);
    const fs = key === 'korea' ? WORLD_FEATS.filter(f => f.properties.name !== 'South Korea').concat(KOREA_FEATS) : WORLD_FEATS;
    el.selectAll('path').data(fs).join('path').attr('d', p)
      .attr('fill', (f, i) => (key === 'korea' ? (f.properties.kr ? COLORS[i % COLORS.length] : '#E8E1C4') : CONT_COL[G.contOf(f.properties.name, d3.geoCentroid(f)[0])] || '#E8E1C4'))
      .attr('fill-opacity', key === 'korea' ? (f => (f.properties.kr ? 0.85 : 1)) : 0.85)
      .attr('stroke', '#fff').attr('stroke-width', 0.4);
    void tr;
  }
  function showChoose() {
    stopPlay();
    document.querySelectorAll('[data-prog]').forEach(el => {
      const tr = G[el.dataset.prog];
      const stars = tr.units.reduce((a, u) => a + prog(u.id).s, 0);
      el.textContent = stars ? `★ ${stars} / ${tr.units.length * 3}` : '';
    });
    $('#choose').hidden = false;
    history.replaceState(null, '', location.pathname + location.search);
  }
  document.querySelectorAll('.cc').forEach(b => (b.onclick = () => openTrack(b.dataset.track, 0, 'concept')));

  /* ── 시작 ── */
  thumb('#thumbK', 'korea'); thumb('#thumbW', 'world');
  const m = location.hash.match(/^#(korea|world)(?:[-/](\d+))?(?:[-/](concept|try|quiz|sum|toc))?/);
  if (m) {
    requestAnimationFrame(() => openTrack(m[1], (+m[2] || 1) - 1, m[3] || 'concept'));
  } else {
    $('#loading').hidden = true;
    showChoose();
  }
  window.__geo = { S, M, isHit, G };
})();
