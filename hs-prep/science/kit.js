/* 과학 단원에서 같이 쓰는 도우미 */
window.SK = {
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
  clamp: (v, a, b) => Math.max(a, Math.min(b, v))
};
