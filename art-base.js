// 모든 그림은 이 파일의 코드가 직접 그립니다. 좌표계는 600 x 900, 가운데는 x=300.
const INK = '#5a2740';
let U = 'a', n0 = 0;

// ---------- 색 ----------
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const dk = (c, t = .25) => mix(c, '#4a1a48', t), lt = (c, t = .4) => mix(c, '#ffffff', t);

// ---------- 기본 도형 ----------
const f = v => Math.round(v * 10) / 10;
const P = (d, fill, line = INK, w = 2.2, x = '') => `<path d="${d}" fill="${fill}" stroke="${line}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const F = (d, fill, o = 1) => `<path d="${d}" fill="${fill}" opacity="${o}"/>`;
const S = (d, c = INK, w = 1.8, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const C = (x, y, r, fill, line = 'none', w = 1.5) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" stroke="${line}" stroke-width="${w}"/>`;
const E = (x, y, a, b, fill, o = 1, x2 = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" opacity="${o}" ${x2}/>`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const both = s => s + G('translate(600 0) scale(-1 1)', s);
const at = (x, y, s, g, r = 0) => G(`translate(${x} ${y}) rotate(${r}) scale(${s})`, g);
const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const smooth = (p, closed) => { // 점들을 부드럽게 잇는 곡선
  const n = p.length, g = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2);
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  }
  return d + (closed ? 'Z' : '');
};
const limb = (pts, ws) => { // 굵기가 변하는 팔, 다리, 머리 가닥
  const L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1, w = ws[i] / 2;
    L.push([p[0] - dy / m * w, p[1] + dx / m * w]); R.unshift([p[0] + dy / m * w, p[1] - dx / m * w]);
  });
  return smooth(L) + smooth(R).replace('M', 'L') + 'Z';
};
const grad = (id, a, b, c) => `<linearGradient id="${U}${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;

// ---------- 장식 ----------
const spark = (x, y, r, c = '#fff', o = 1) => F(`M${x} ${y - r}Q${x + r * .12} ${y - r * .12} ${x + r} ${y}Q${x + r * .12} ${y + r * .12} ${x} ${y + r}Q${x - r * .12} ${y + r * .12} ${x - r} ${y}Q${x - r * .12} ${y - r * .12} ${x} ${y - r}Z`, c, o);
const star = (x, y, r, c, line = 'none') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; d += (i ? 'L' : 'M') + f(x + Math.cos(a) * q) + ' ' + f(y + Math.sin(a) * q); } return P(d + 'Z', c, line, 1.4); };
const bow = (x, y, s, c, tail = 1, r = 0) => at(x, y, s, (tail ? P('M-3 3C-10 18 -20 28 -27 42L-15 39L-10 48C-5 32 1 18 3 4Z', dk(c, .12)) + P('M3 3C10 18 20 28 27 42L15 39L10 48C5 32 -1 18 -3 4Z', dk(c, .12)) : '')
  + P('M0 0C-14 -20 -34 -24 -39 -16C-43 -6 -42 10 -36 17C-28 22 -12 12 0 0Z', c) + P('M0 0C14 -20 34 -24 39 -16C43 -6 42 10 36 17C28 22 12 12 0 0Z', c)
  + F('M-5 -2C-16 -12 -28 -16 -34 -11C-26 -10 -16 -6 -5 -2ZM5 -2C16 -12 28 -16 34 -11C26 -10 16 -6 5 -2Z', lt(c, .55), .9)
  + S('M-6 2C-16 4 -24 8 -30 12M6 2C16 4 24 8 30 12', dk(c, .4), 1.5) + P('M-7 -7Q0 -10 7 -7Q10 0 7 7Q0 10 -7 7Q-10 0 -7 -7Z', lt(c, .15)), r);
const rose = (x, y, s, c) => at(x, y, s, times(5, i => { const a = i * 1.257 - 1.57; return C(Math.cos(a) * 9, Math.sin(a) * 9, 8.5, i % 2 ? c : lt(c, .18), dk(c, .5), 1.4); })
  + C(0, 0, 9.5, lt(c, .12), dk(c, .5), 1.4) + S('M-5 1C-6 -7 5 -8 6 -1C6 5 -3 6 -3 1C-3 -3 3 -3 2 1', dk(c, .5), 1.5));
const leaf = (x, y, s, r, c = '#7dbf8e') => at(x, y, s, P('M0 0C8 -12 22 -13 32 -4C22 6 10 8 0 0Z', c, dk(c, .5), 1.5) + S('M3 -1Q16 -5 27 -4', dk(c, .4), 1.1), r);
const gem = (x, y, s, c) => at(x, y, s, P('M0 -9L8 -2L0 10L-8 -2Z', c, dk(c, .5), 1.5) + F('M0 -7L-6 -2L0 0Z', '#fff', .8));
const moon = (x, y, r, c, line = INK, w = 2) => P(`M${x + r * .35} ${y - r * .94}A${r} ${r} 0 1 0 ${x + r * .94} ${y + r * .35}A${r * .82} ${r * .82} 0 0 1 ${x + r * .35} ${y - r * .94}Z`, c, line, w);
const pearls = pts => pts.map(p => C(p[0], p[1], p[2] || 3.6, '#fffaf5', '#b98a9b', 1.2) + C(p[0] - 1, p[1] - 1, 1.1, '#fff')).join('');
const arc = (x0, y0, x1, y1, sag, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 2 * t * (1 - t) * sag]; });

// ---------- 치마 ----------
const Skirt = o => {
  const { cx = 300, y0, w0, y1, w1, b = 30, sag = 50, k = .55 } = o, h = y1 - y0;
  const bz = (a, b, c, d, t) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3;
  const pt = (u, t) => [cx + u * bz(w0, w0 + b, w1, w1, t), bz(y0, y0 + h * .2, y0 + h * k, y1, t) + sag / 2 * (1 - u * u) * t];
  const line = (u, a, z, m = 9) => Array.from({ length: m + 1 }, (_, i) => pt(u, a + (z - a) * i / m));
  const j = p => p.map(q => `L${f(q[0])} ${f(q[1])}`).join('');
  const scal = (t, n, amp, u0, u1) => { let d = '', p = pt(u0, t); for (let i = 1; i <= n; i++) { const q = pt(u0 + (u1 - u0) * i / n, t), m = pt(u0 + (u1 - u0) * (i - .5) / n, t); d += `Q${f(m[0])} ${f(m[1] + amp)} ${f(q[0])} ${f(q[1])}`; p = q; } return d; };
  const shape = (a, z, n = 12, amp = 12, u0 = -1, u1 = 1) => 'M' + j(line(u0, a, z)).slice(1) + scal(z, n, amp, u0, u1) + j(line(u1, z, a)) + j(Array.from({ length: 13 }, (_, i) => pt(u1 + (u0 - u1) * i / 12, a))) + 'Z';
  const folds = (us, c, a = .06, z = .98) => us.map(u => F('M' + j(line(u, a, z)).slice(1) + j(line(u + .11 * (u < 0 ? 1 : -1) * (Math.abs(u) + .3), z, a + .12)) + 'Z', dk(c, .3), .28) + S('M' + j(line(u, a, z)).slice(1), dk(c, .45), 1.6, .85)).join('');
  const shine = (us, a = .2, z = .85) => us.map(u => S('M' + j(line(u, a, z)).slice(1), '#fff', 5, .4)).join('');
  const ruffle = (z, h, c, n = 14, amp = 11, u0 = -1, u1 = 1) => P(shape(z - h, z, n, amp, u0, u1), c) + times(n - 1, i => { const u = u0 + (u1 - u0) * (i + 1) / n; return S('M' + j(line(u, z - h * .85, z - .01, 2)).slice(1), dk(c, .35), 1.2, .7); }) + S('M' + j(Array.from({ length: 13 }, (_, i) => pt(u0 + (u1 - u0) * i / 12, z - h))).slice(1), dk(c, .5), 1.6);
  const row = (t, n, fn, u0 = -.92, u1 = .92) => times(n, i => fn(...pt(u0 + (u1 - u0) * i / (n - 1), t), i));
  return { pt, shape, folds, shine, ruffle, row };
};
