// 마법 효과: 뒤 캔버스(마법진, 광선)와 앞 캔버스(빛 리본, 입자). 좌표는 그림과 같은 600x900 기준.
const Fx = (() => {
  const $ = i => document.getElementById(i), B = $('fxB'), F = $('fxF'), b = B.getContext('2d'), f = F.getContext('2d');
  const SH = { // 크기 약 ±10 의 도형
    petal: 'M0 -11C5 -9 9 -2 6 5C4 9 2 10 0 7C-2 10 -4 9 -6 5C-9 -2 -5 -9 0 -11Z',
    star: 'M0 -10L2.9 -3.6L10 -3L4.700 1.800L6.200 8.600L0 5L-6.200 8.600L-4.700 1.800L-10 -3L-2.900 -3.600Z',
    snow: 'M-.8 -10H.8V-7L3 -9L4 -8L.8 -4.500V-1.400L3.500 -3L4.700 -7L6 -6.600L5.400 -4L8.300 -5.700L9 -4.300L6.200 -2.700L8.800 -2L8.400 -.6L4 -1.700L1.500 0L4 1.700L8.400 .6L8.800 2L6.200 2.700L9 4.300L8.300 5.700L5.400 4L6 6.600L4.700 7L3.500 3L.8 1.400V4.500L4 8L3 9L.8 7V10H-.8V7L-3 9L-4 8L-.8 4.500V1.400L-3.500 3L-4.700 7L-6 6.600L-5.400 4L-8.300 5.700L-9 4.300L-6.200 2.700L-8.800 2L-8.400 .6L-4 1.700L-1.500 0L-4 -1.700L-8.400 -.6L-8.800 -2L-6.200 -2.700L-9 -4.300L-8.300 -5.700L-5.400 -4L-6 -6.600L-4.700 -7L-3.500 -3L-.8 -1.400V-4.500L-4 -8L-3 -9L-.8 -7Z',
    butterfly: 'M0 -3C-3 -10 -11 -12 -11 -6C-11 -1 -6 1 -2 1C-7 2 -8 8 -5 9C-2 9 0 5 0 2C0 5 2 9 5 9C8 8 7 2 2 1C6 1 11 -1 11 -6C11 -12 3 -10 0 -3Z',
    spark: 'M0 -11Q1.200 -1.200 11 0Q1.200 1.200 0 11Q-1.200 1.200 -11 0Q-1.200 -1.200 0 -11Z'
  };
  const T = {
    petal: { c: ['#ff9fbd', '#ffd3df', '#fff3f6', '#ff7fa6'], l: '#ffd1de', d: '#6b1f4a' },
    star: { c: ['#ffe08a', '#fff6cf', '#ffc94d', '#cfe0ff'], l: '#ffe9a0', d: '#1c2560' },
    snow: { c: ['#ffffff', '#d5f0ff', '#a9ddf8', '#f0e6ff'], l: '#d8f3ff', d: '#1f4a78' },
    butterfly: { c: ['#cdb0ff', '#a8ecd8', '#ffc4e4', '#fff'], l: '#e3d0ff', d: '#43246e' }
  };
  const path = {}; for (const k in SH) path[k] = new Path2D(SH[k]);
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  let V = [0, 0, 600, 900], W = 0, H = 0, k = 1, ox = 0, oy = 0, dpr = 1, ps = [], seq = null, au = 'none', raf = 0, last = 0, acc = 0, clear = true;
  const R = (a, z) => a + Math.random() * (z - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const fit = () => { // svg의 xMidYMax meet 과 같은 배치
    const r = $('stage').getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
    for (const c of [B, F]) { c.width = W * dpr; c.height = H * dpr; }
    k = Math.min(W / V[2], H / V[3]); ox = (W - V[2] * k) / 2 - V[0] * k; oy = H - V[3] * k - V[1] * k; wake();
  };
  const ro = new ResizeObserver(fit); ro.observe($('stage'));
  const add = (o) => { if (ps.length < 420) ps.push({ vx: 0, vy: 0, g: 0, r: R(0, 6.3), vr: R(-3, 3), s: 1, t: 0, m: 1, fl: R(0, 6), drag: 0, ...o }); };
  const wake = () => { if (!raf && !calm.matches) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const burst = (id, x, y, n = 30, p = 1) => { const q = T[id] || T.star; for (let i = 0; i < n; i++) { const a = R(0, 6.283), v = R(60, 420) * p; add({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 160, drag: 2.2, c: pick(q.c), h: i % 3 ? id : 'spark', s: R(.7, 1.9), m: R(.7, 1.6) }); } wake(); };
  const trail = (id, cx, cy) => { const r = $('stage').getBoundingClientRect(), q = T[id] || T.star; add({ x: (cx - r.left - ox) / k + R(-8, 8), y: (cy - r.top - oy) / k + R(-8, 8), vx: R(-30, 30), vy: R(-20, 50), g: 60, c: pick(q.c), h: Math.random() < .5 ? id : 'spark', s: R(.6, 1.4), m: R(.6, 1.1) }); wake(); };

  // 달과 꽃으로 된 마법진
  const circle = (c, x, y, R0, rot, sq, col, a, grow) => {
    if (a <= 0 || grow <= 0) return;
    c.save(); c.translate(x, y); c.scale(grow, grow * sq); c.rotate(rot); c.globalAlpha = a; c.strokeStyle = col; c.fillStyle = col;
    const ring = (r, w) => { c.lineWidth = w; c.beginPath(); c.arc(0, 0, r, 0, 6.2832); c.stroke(); };
    ring(R0, 5); ring(R0 * .93, 1.8); ring(R0 * .62, 2.6); ring(R0 * .26, 2.4);
    c.lineWidth = 2.4;
    for (let i = 0; i < 8; i++) { c.save(); c.rotate(i * Math.PI / 4); c.beginPath(); c.moveTo(0, -R0 * .26); c.bezierCurveTo(R0 * .2, -R0 * .4, R0 * .13, -R0 * .55, 0, -R0 * .62); c.bezierCurveTo(-R0 * .13, -R0 * .55, -R0 * .2, -R0 * .4, 0, -R0 * .26); c.stroke(); c.beginPath(); c.arc(0, -R0 * .45, R0 * .022, 0, 6.3); c.fill(); c.restore(); }
    c.rotate(-rot * 2.2);
    for (let i = 0; i < 6; i++) { c.save(); c.rotate(i * Math.PI / 3); c.translate(0, -R0 * .775); const m = R0 * .095; if (i % 2) { c.scale(m / 10, m / 10); c.fill(path.star); } else { c.beginPath(); c.arc(0, 0, m, .5, 5.2); c.arc(m * .42, -m * .1, m * .74, 4.9, .75, true); c.fill(); } c.restore(); }
    for (let i = 0; i < 48; i++) { c.rotate(Math.PI / 24); c.beginPath(); c.moveTo(0, -R0 * .93); c.lineTo(0, -R0 * (i % 4 ? .965 : 1)); c.stroke(); }
    c.restore();
  };
  const rays = (x, y, a, t, col) => { b.save(); b.translate(x, y); b.rotate(t * .25); b.globalAlpha = a; b.fillStyle = col; for (let i = 0; i < 18; i++) { b.rotate(Math.PI / 9); b.beginPath(); b.moveTo(0, 0); b.lineTo(-60, -1300); b.lineTo(60, -1300); b.fill(); } b.restore(); };
  const ribbon = (cx, t, prog, fade, q, wide) => { // 몸을 감아 오르는 빛 리본
    for (let s = 0; s < 3; s++) { let px, py; const N = 84; for (let i = 0; i <= N * prog; i++) { const p = i / N, a = p * 13 + s * 2.094 + t * 3.4, rr = (150 - 62 * p) * wide, x = cx + Math.cos(a) * rr, y = 836 - p * 780 + Math.sin(a) * rr * .2; if (i) { const c = Math.sin(a) > 0 ? f : b, tip = Math.min(1, p * 5, (prog - p) * 7 + .15), w = (Math.sin(a) > 0 ? 12 : 7) * tip; c.lineCap = 'round'; c.globalAlpha = fade * .5; c.strokeStyle = q.c[s]; c.lineWidth = w; c.beginPath(); c.moveTo(px, py); c.lineTo(x, y); c.stroke(); c.globalAlpha = fade; c.strokeStyle = '#fff'; c.lineWidth = w * .3; c.stroke(); } px = x; py = y; } }
  };
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => 1 - (1 - clamp(v)) ** 3;
  function scene(dt) {
    const s = seq, q = T[s.id] || T.star, t = s.t += dt, duo = V[2] > 700, fin = s.fin === undefined ? -1 : t - s.fin;
    const dim = s.waltz ? clamp(t * 1.4) * clamp((8.8 - t) * 1.6) : clamp(t * 1.8) * (fin < 0 ? 1 : clamp((2.4 - fin) * 1.6));
    b.save(); b.setTransform(1, 0, 0, 1, 0, 0); b.globalAlpha = dim * .8; b.fillStyle = q.d; b.fillRect(0, 0, B.width, B.height); b.restore();
    if (s.waltz) {
      circle(b, 445, 838, 330, t * .5, .24, q.l, dim * .95, ease(t));
      circle(b, 445, 330, 330, -t * .22, 1, q.l, dim * .35, ease(t * .8));
      acc += dt * 34; while (acc > 1) { acc--; const a = t * 1.7 + pick([0, 2.1, 4.2]) + R(-.2, .2); add({ x: 445 + Math.cos(a) * 350, y: 850 - R(0, 40), vx: -Math.sin(a) * 60, vy: R(-230, -110), c: pick(q.c), h: Math.random() < .65 ? s.id : 'spark', s: R(.8, 1.9), m: R(1.8, 3.2), back: Math.sin(a) < 0 }); }
      return;
    }
    if (fin >= 0) { rays(300, 400, dim * .22 * ease(fin * 3), t, q.l); circle(b, 300, 400, 330, t * .4, 1, q.l, dim * .85, ease(fin * 2.2)); }
    circle(b, 300, 838, 250, t * .8, .26, q.l, dim, ease(t * 1.5));
    if (duo) circle(b, 585, 842, 110, -t, .26, q.l, dim * .8, ease((t - .3) * 1.5));
    const pr = clamp((t - .5) / 2.4); if (pr > 0 && fin < .5) ribbon(300, t, pr, dim * (fin < 0 ? 1 : 1 - fin * 2), q, 1 + (fin > 0 ? fin * 2 : 0));
    if (fin < 0 && t > .3) { acc += dt * 46; while (acc > 1) { acc--; const a = R(0, 6.283), r = R(110, 260); add({ x: 300 + Math.cos(a) * r, y: 850, vx: -Math.sin(a) * 90, vy: R(-520, -260), c: pick(q.c), h: Math.random() < .6 ? s.id : 'spark', s: R(.7, 1.7), m: R(1.2, 2.2), back: Math.sin(a) < 0 }); } }
    // 부드러운 빛 번쩍임 두 번 (시작, 완성)
    const fl = Math.max(0, 1 - Math.abs(t - .78) / .28, fin >= 0 ? 1 - fin / .5 : 0);
    if (fl > 0) { const g = f.createRadialGradient(300, 440, 20, 300, 440, 620); g.addColorStop(0, '#fff'); g.addColorStop(.45, q.l); g.addColorStop(1, q.l + '00'); f.globalAlpha = fl * .85; f.fillStyle = g; f.fillRect(-700, -200, 2000, 1300); }
  }
  function loop(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (const [c, e] of [[b, B], [f, F]]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, e.width, e.height); c.setTransform(k * dpr, 0, 0, k * dpr, ox * dpr, oy * dpr); }
    if (seq) scene(dt);
    else if (au !== 'none' && T[au]) { acc += dt * 3.2; while (acc > 1) { acc--; const up = au === 'butterfly', x0 = -ox / k, x1 = (W - ox) / k; add({ x: R(x0, x1), y: up ? 880 : -oy / k - 20, vx: R(-22, 22), vy: up ? R(-110, -60) : R(55, 105), c: pick(T[au].c), h: au, s: R(.7, 1.5), m: up ? 9 : 11, vr: up ? 0 : R(-1.4, 1.4), r: up ? R(-.4, .4) : R(0, 6), sway: 1, back: Math.random() < .5, soft: 1 }); } }
    ps = ps.filter(p => (p.t += dt) < p.m && p.y < 960);
    for (const p of ps) {
      const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d + p.g * dt; p.x += (p.vx + (p.sway ? Math.sin(p.t * 1.3 + p.fl) * 26 : 0)) * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      const c = p.back ? b : f, a = clamp(p.t * 6) * clamp((p.m - p.t) / (p.m * .35)), flap = p.h === 'butterfly' ? .3 + .7 * Math.abs(Math.sin(p.t * 7 + p.fl)) : p.h === 'petal' ? .35 + .65 * Math.abs(Math.cos(p.t * 2.2 + p.fl)) : 1;
      c.save(); c.translate(p.x, p.y); c.rotate(p.r * (p.h === 'butterfly' ? .15 : 1)); c.scale(p.s * flap, p.s);
      if (!p.soft) { c.globalAlpha = a * .22; c.fillStyle = p.c; c.beginPath(); c.arc(0, 0, 17, 0, 6.3); c.fill(); }
      c.globalAlpha = a * (p.soft ? .9 : 1); c.fillStyle = p.c; c.fill(path[p.h] || path.spark);
      if (p.h === 'petal' || p.h === 'butterfly' || p.soft) { c.strokeStyle = 'rgba(120,50,90,.35)'; c.lineWidth = .9; c.stroke(path[p.h] || path.spark); }
      c.restore();
    }
    if (seq || ps.length || au !== 'none') raf = requestAnimationFrame(loop);
  }
  const s1 = (id, x, y, s, c, r = 0, o = 1) => `<path d="${SH[id]}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" fill="${c}" opacity="${o}" stroke="#78325a" stroke-opacity=".35" stroke-width=".9"/>`;
  return {
    burst, trail, stop() { seq = null; }, view(v) { V = v; ps = []; fit(); },
    aura(a) { if (au !== a) { au = a; ps = ps.filter(p => !p.sway); if (T[a]) for (let i = 0; i < 16; i++) add({ x: R(-60, 860), y: R(0, 860), vy: a === 'butterfly' ? -70 : 75, vx: R(-20, 20), c: pick(T[a].c), h: a, s: R(.7, 1.5), m: 9, sway: 1, vr: a === 'butterfly' ? 0 : 1, back: i % 2, soft: 1 }); } wake(); },
    cast(id) { seq = { id, t: 0 }; ps = []; wake(); }, waltz(id) { seq = { id, t: 0, waltz: 1 }; ps = []; wake(); },
    finale(id) { if (seq) seq.fin = seq.t; const q = T[id]; for (let i = 0; i < 120; i++) { const a = i / 120 * 6.283, v = R(180, 620); add({ x: 300 + Math.cos(a) * 190, y: 420 + Math.sin(a) * 330, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 130, drag: 1.7, c: pick(q.c), h: i % 3 ? id : 'spark', s: R(.9, 2.3), m: R(1.2, 2.4) }); } wake(); },
    icon(id) { if (id === 'waltz') return `<rect x="-46" y="-46" width="92" height="92" rx="14" fill="#1f2a63"/><circle cx="6" cy="-4" r="28" fill="#fff3c4"/><circle cx="18" cy="-10" r="23" fill="#1f2a63"/>` + s1('star', 16, -8, 1.1, '#ffe08a') + s1('petal', -26, 22, 1.2, '#ff9fbd', 40) + s1('spark', 28, 24, 1, '#fff'); const q = T[id]; return `<rect x="-46" y="-46" width="92" height="92" rx="14" fill="${q.d}"/><circle r="36" fill="none" stroke="${q.l}" stroke-width="2"/><circle r="31" fill="none" stroke="${q.l}"/>` + s1(id, 0, 0, 2.3, q.c[0]) + [[-26, -26], [28, -20], [-22, 26], [26, 27]].map(([x, y], i) => s1(i % 2 ? 'spark' : id, x, y, .9, q.c[(i + 1) % 4], i * 40)).join(''); },
    still(id, x, y, w, h) { const q = T[id]; return q ? Array.from({ length: 26 }, (_, i) => s1(i % 4 ? id : 'spark', Math.round(x + 40 + (i * 0.618 % 1) * (w - 80)), Math.round(y + 40 + (i * 0.377 % 1) * (h - 90)), .8 + (i % 4) * .28, q.c[i % 4], i * 47 % 360, .95)).join('') : ''; }
  };
})();
