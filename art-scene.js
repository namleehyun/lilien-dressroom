// ---------- 배경: x -500..1100 까지 그려 넓은 화면도 채움 ----------
const R = (x, y, w, h, c, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
const V = (id, a, b, c) => `<defs>${grad(id, a, b, c)}</defs>${R(-700, -50, 2000, 1000, `url(#${U}${id})`)}`;
const drape = (c) => both(F('M-700 -20L70 -20C76 130 20 300 -90 430C-40 560 -50 700 -30 900L-700 900Z', c) + S('M40 -20C30 160 -40 300 -140 420M-10 -20C-20 140 -100 280 -200 400M-60 -20C-80 120 -160 240 -260 340M-60 470C-30 600 -60 740 -60 900M-110 470C-90 600 -110 740 -110 900M-170 470C-160 600 -170 740 -170 900', dk(c, .35), 4, .5) + S('M-160 418Q-110 456 -60 432', '#e9b44c', 12) + C(-66, 440, 13, '#ffd873', GL, 2) + F('M-76 450L-56 450L-50 510L-82 510Z', '#e9b44c'));
const bgs = {
  room: () => V('bg', '#ffe3ea', '#ffd3df', '#fbbfd0') + times(34, i => R(-680 + i * 58, -20, 26, 780, '#fff', .32)) + times(33, i => times(5, j => rose(-638 + i * 58, 60 + j * 150 + (i % 2) * 75, .5, '#f49ab2'))).replace('<g', '<g')
    + both(P('M-10 120C-10 40 120 40 120 120L120 470L-10 470Z', '#bfe6ea', '#c98f3e', 10) + F('M0 130C2 60 108 60 110 130L110 460L0 460Z', '#def5f4') + E(40, 380, 60, 40, '#a9d9b4') + E(90, 410, 50, 50, '#8fcaa2') + S('M55 66L55 470M-10 260L120 260', '#fff6e8', 8))
    + P('M176 420C176 200 220 110 300 110C380 110 424 200 424 420C424 560 380 640 300 640C220 640 176 560 176 420Z', '#fff4f0', '#d9a441', 14) + F('M196 420C196 230 236 136 300 136C340 136 376 180 392 260L230 590C208 550 196 490 196 420Z', '#fff', .55)
    + R(-700, 750, 2000, 200, '#e9a3b4') + R(-700, 744, 2000, 12, '#fff6ee') + E(300, 850, 330, 66, '#fff1e6') + E(300, 850, 300, 54, '#f7bccb') + E(300, 850, 270, 44, '#fff7f0'),
  ball: () => V('bg', '#8f2c55', '#c4557a', '#eba0a8') + [-440, -200, 40, 280, 520, 760].map(x => P(`M${x - 40} 640L${x - 40} 230C${x - 40} 110 ${x + 80} 110 ${x + 80} 230L${x + 80} 640Z`, '#2f3f78', '#f0c56a', 10) + star(x + 40, 210, 6, '#ffe9a0') + star(x - 10, 300, 5, '#ffe9a0') + spark(x + 10, 250, 11) + spark(x + 50, 360, 8) + S(`M${x + 20} 142L${x + 20} 640M${x - 40} 390L${x + 80} 390`, '#f0c56a', 5)).join('') + [-320, -80, 160, 400, 640, 880].map(x => R(x - 20, 90, 40, 640, '#ffe3d6') + R(x + 6, 90, 14, 640, '#eab3ac') + R(x - 32, 70, 64, 26, '#f0c56a') + R(x - 32, 716, 64, 28, '#f0c56a')).join('')
    + R(-700, 740, 2000, 210, '#f7d3c8') + times(30, i => P(`M${-900 + i * 80} 745L${-860 + i * 80} 745L${(i * 80 - 860 - 300) * 1.9 + 300} 950L${(i * 80 - 900 - 300) * 1.9 + 300} 950Z`, '#d9879a', 'none', 0)) + R(-700, 736, 2000, 10, '#f0c56a')
    + S('M300 -20L300 30', '#f0c56a', 6) + S('M170 60Q300 150 430 60M210 60Q300 110 390 60', '#f0c56a', 6) + times(7, i => { const x = 170 + i * 43.3, y = 60 + Math.sin(i / 6 * Math.PI) * 42; return C(x, y - 24, 20, '#fff3b8').replace('/>', ' opacity=".5"/>') + R(x - 4, y - 16, 8, 16, '#fff') + F(`M${x} ${y - 36}Q${x + 7} ${y - 22} ${x} ${y - 17}Q${x - 7} ${y - 22} ${x} ${y - 36}Z`, '#ffcf5a') + gem(f(x), f(y + 16), .9, '#dff4ff'); }) + drape('#b72e58'),
  garden: () => V('bg', '#9edcf0', '#d9f3ee', '#fff2dc') + [[80, 120, 1], [480, 80, 1.3], [-260, 140, 1.4], [820, 160, 1.2]].map(([x, y, s]) => at(x, y, s, F('M-70 20C-80 -8 -44 -20 -34 -10C-26 -40 24 -38 26 -8C50 -20 80 0 66 20Z', '#fff', .92))).join('')
    + times(14, i => E(-640 + i * 145, 600, 120, 130 + (i % 3) * 26, i % 2 ? '#8ccfa0' : '#79c294')) + R(-700, 620, 2000, 140, '#6db589') + times(26, i => rose(-660 + i * 74, 560 + (i * 53) % 130, .95, ['#f58aa8', '#fff0f3', '#e14f78', '#ffc4cf'][i % 4]))
    + R(-700, 730, 2000, 220, '#a9dba0') + F('M230 730L370 730L560 950L40 950Z', '#ffeccf') + S('M110 740C80 480 90 120 300 100C510 120 520 480 490 740', '#5d9e78', 26) + S('M110 740C80 480 90 120 300 100C510 120 520 480 490 740', '#8ccf9b', 10) + arcRoses() + times(20, i => { const x = -640 + i * 96, y = 800 + (i * 37) % 80; return x > 60 && x < 520 ? '' : C(x, y, 7, '#fff', '#e9a3b4') + C(x, y, 2.6, '#ffcf5a'); }),
  night: () => V('bg', '#1f2a63', '#5a5aa6', '#e79bb8') + C(300, 260, 230, '#fff6cf').replace('/>', ' opacity=".18"/>') + C(300, 260, 180, '#fff3c4') + C(240, 210, 26, '#f7e2a4') + C(360, 330, 34, '#f7e2a4') + C(350, 180, 14, '#f7e2a4') + times(60, i => { const x = -650 + (i * 283) % 1900, y = (i * 97) % 560; return Math.hypot(x - 300, y - 260) < 200 ? '' : i % 4 ? C(x, y, 1.6 + i % 3, '#fff8dc') : spark(x, y, 9 + i % 6, '#fff3c4'); })
    + [[-60, 520, 2], [560, 480, 2.2], [260, 600, 2.4], [-420, 590, 2.4], [900, 590, 2.4]].map(([x, y, s]) => at(x, y, s, F('M-70 20C-80 -8 -44 -20 -34 -10C-26 -40 24 -38 26 -8C50 -20 80 0 66 20Z', '#f3b6cf', .75))).join('')
    + R(-700, 770, 2000, 180, '#cfc3e6') + R(-700, 560, 2000, 24, '#f4ecfb') + R(-700, 580, 2000, 8, '#b7a6d6') + times(34, i => { const x = -680 + i * 58; return P(`M${x} 588L${x + 24} 588C${x + 12} 610 ${x + 40} 640 ${x + 32} 680C${x + 28} 710 ${x + 14} 720 ${x + 22} 750L${x + 2} 750C${x + 10} 720 ${x - 4} 710 ${x - 8} 680C${x - 16} 640 ${x + 12} 610 ${x} 588Z`, '#f4ecfb', '#a894cc', 2); }) + R(-700, 748, 2000, 26, '#f4ecfb') + R(-700, 770, 2000, 6, '#b7a6d6') + E(300, 850, 280, 44, '#fff', .25),
  winter: () => V('bg', '#8fc3e8', '#cfe9f7', '#fdeef4') + F('M-700 640L-500 420L-340 560L-140 380L40 560L200 430L420 570L620 400L820 560L1000 420L1300 640Z', '#b7dcf1') + [[80, 300, 90], [180, 220, 80], [300, 130, 110], [430, 220, 80], [530, 300, 90], [-120, 380, 90], [720, 380, 90]].map(([x, y, w]) => P(`M${x - w / 2} 700L${x - w / 2} ${y + 90}L${x + w / 2} ${y + 90}L${x + w / 2} 700Z`, '#e8f5fd', '#8db9d8', 2) + P(`M${x - w / 2 - 10} ${y + 92}L${x} ${y - 40}L${x + w / 2 + 10} ${y + 92}Z`, '#9cc4ea', '#6f9fc6', 2) + F(`M${x - w / 2 - 6} ${y + 88}L${x} ${y - 36}L${x - 6} ${y + 88}Z`, '#fff', .5) + P(`M${x - 11} ${y + 170}L${x - 11} ${y + 140}Q${x} ${y + 120} ${x + 11} ${y + 140}L${x + 11} ${y + 170}Z`, '#ffe9a0', '#8db9d8', 2)).join('')
    + F('M-700 700Q-400 640 -100 700Q200 740 460 690Q800 640 1300 710L1300 950L-700 950Z', '#fff') + F('M-700 790Q-200 740 300 790Q800 840 1300 780L1300 950L-700 950Z', '#e4f1fa') + [-420, -240, -20, 620, 830, 1000].map((x, i) => [0, 1, 2].map(k => P(`M${x - 70 + k * 14} ${760 - k * 56}L${x} ${640 - k * 56}L${x + 70 - k * 14} ${760 - k * 56}Q${x} ${780 - k * 56} ${x - 70 + k * 14} ${760 - k * 56}Z`, k % 2 ? '#dff1fb' : '#a9d3dd', '#7fb0c4', 2)).join('') + star(x, 530, 12, '#ffe08a', GL)).join('') + times(70, i => C(-650 + (i * 271) % 1900, (i * 113) % 900, 2 + i % 4, '#fff'))
};
function arcRoses() { return Array.from({ length: 19 }, (_, i) => { const t = i / 18 * Math.PI, x = 300 - Math.cos(t) * 200, y = 740 - Math.sin(t) ** .7 * 640; return (i % 2 ? leaf(f(x), f(y), 1, i * 40) : '') + rose(f(x), f(y), 1.4, ['#e14f78', '#f58aa8', '#fff0f3'][i % 3]); }).join(''); }

// ---------- 색상표 ----------
const HAIR = [['딸기 금발', '#f7b7a3'], ['꿀빛', '#f6cf7a'], ['벚꽃', '#f59dbb'], ['라일락', '#b9a0e6'], ['하늘', '#8cc7ec'], ['민트', '#8fd9c4'], ['밤색', '#a8674f'], ['흑단', '#5b4468'], ['은빛', '#dcdbea'], ['와인', '#c24a68']].map(([n, c]) => ({ n, c }));
const EYE = [['보라', '#9562d6'], ['하늘', '#3f9fe0'], ['에메랄드', '#2fae86'], ['장미', '#e2487c'], ['호박', '#e0952f'], ['초콜릿', '#8f5238'], ['바다', '#2b6fc4'], ['은회색', '#8a90ad']].map(([n, c]) => ({ n, c }));
const SKIN = [['맑은', '#ffece2'], ['복숭아', '#ffdfcc'], ['꿀', '#f3c5a0'], ['계피', '#c98f68'], ['코코아', '#94603f']].map(([n, c]) => ({ n, c }));
const CLOTH = [['장미', '#f58aa8', '#fff3f2', '#d63a63'], ['하늘', '#8ec9f0', '#f6fbff', '#f58aa8'], ['민트', '#93dcc6', '#fffaf0', '#f49a7c'], ['라벤더', '#bfa3e8', '#fbf4ff', '#7a53bd'], ['레몬', '#fbdc80', '#fffdf2', '#f08a5c'], ['와인', '#b8305a', '#ffe6e4', '#e9b44c'], ['밤하늘', '#4a58a8', '#e4e8ff', '#e9b44c'], ['순백', '#fff6f8', '#ffffff', '#f2a3b8'], ['검은 장미', '#5a4263', '#f4dfe9', '#d63a63']].map(([n, ...c]) => ({ n, c: c[0], p: c }));

// ---------- 합치기 ----------
const part = {
  dressU: (s) => dresses[s.dress] ? dresses[s.dress](CLOTH[s.dressC].p) : null
};
const LIVE = ['shadow', 'hair', 'bang', 'body', 'socks', 'shoes', 'dress', 'neck', 'prop', 'face', 'head', 'back', 'pet', 'pout', 'phair', 'pbody', 'pface', 'pgift'];
function draw(s, only) { // only: 썸네일에서 그릴 부분 목록
  U = 'g' + (++n0) + '_';
  const on = k => !only || only.includes(k), pal = k => CLOTH[s[k + 'C'] ?? s.dressC].p;
  const h = hairPal(HAIR[s.hairC].c), hr = (hairs[s.hair] || hairs.wave)(h), d = part.dressU(s), hd = (heads[s.head] || heads.none)(pal('head')), pr = (props[s.prop] || props.none)(pal('prop'), !only && s.pOut && s.pOut !== 'none' || only === LIVE && s.pOut !== 'none'), sk = SKIN[s.skin].c, e = EYE[s.eyeC].c, a = CLOTH[s.dressC].p;
  let o = `<defs>${grad('hair', h.c, mix(h.c, '#ffffff', .06), mix(h.c, h.l, .55))}${grad('hairT', mix(h.c, h.d, .15), h.c, h.c)}${grad('iris', dk(e, .72), e, lt(e, .55))}${grad('moon', a[0], mix(a[0], a[1], .25), lt(a[1], .2))}${grad('pearl', a[0], lt(a[0], .15), a[1])}<clipPath id="${U}eye"><path d="M-26 -4C-20 -30 14 -34 27 -10C28 10 19 27 3 29C-14 29 -26 16 -26 -4Z"/></clipPath><clipPath id="${U}face"><path d="M226 200C221 250 230 278 256 299Q286 320 300 320Q314 320 344 299C370 278 379 250 374 200C376 130 224 130 226 200Z"/></clipPath></defs>`;
  if (on('bg') && bgs[s.bg]) o += (!only || only.length === 1) && s.pOut && s.pOut !== 'none' && !s.thumb ? G('translate(120 0)', bgs[s.bg]()) : bgs[s.bg]();
  if (on('shadow')) o += E(300, 842, 120, 13, '#5a2740', .22);
  if (s.pOut && s.pOut !== 'none' && ['pout', 'phair', 'pface', 'pgift'].some(on)) { const live = on('pout') && on('head'); o += live ? E(585, 842, 95, 11, '#5a2740', .2) + `<g transform="translate(285 0)"><g class="prince">${prince(s, on)}</g></g>` : prince(s, on); }
  o += '<g class="doll">';
  if (on('head') && hd.b) o += hd.b;
  if (on('back')) o += (backs[s.back] || backs.none)(pal('back'));
  if (on('prop') && pr.b) o += pr.b;
  if (on('hair')) o += hr.back;
  if (on('body')) o += body(sk);
  if (on('socks')) o += (socks[s.socks] || socks.none)(pal('socks'));
  if (on('shoes')) o += (shoes[s.shoes] || shoes.none)(pal('shoes'));
  if (on('body') && !d) o += slip();
  if (on('dress') && d) o += d.under;
  if (on('body')) o += both(P(armPath(), sk) + hand(sk) + E(199, 487, 5.6, 7, sk, 1, 'transform="rotate(12 199 487)"') + E(258, 377, 8.5, 9, sk));
  if (on('neck') && s.dress !== 'hanbok' && s.dress !== 'snow') o += (necks[s.neck] || necks.none)(pal('neck'));
  if (on('prop') && pr.f) o += pr.f + (on('body') ? G('translate(600 0) scale(-1 1)', P('M184 499C180 505 181 512 185 516C193 519 204 515 207 508C208 501 200 497 194 498Z', sk) + S('M186 505L200 503M187 511L201 509', INK, 1.3)) : '');
  if (on('dress') && d) o += d.over;
  if (on('neck') && (s.dress === 'hanbok' || s.dress === 'snow')) o += (['choker', 'pearl'].includes(s.neck) ? G('translate(0 -3)', necks[s.neck](pal('neck'))) : (necks[s.neck] || necks.none)(pal('neck')));
  if (on('face')) o += face(s, h);
  if (on('hair')) o += hr.front;
  if (on('bang')) o += bang(h, s.bang);
  if (on('hair') && hr.tie) o += hr.tie(pal('head')[2]);
  if (on('head') && hd.f) o += hd.f;
  o += '</g>';
  if (on('pet')) o += `<g class="pet">${(pets[s.pet] || pets.none)(pal('pet'))}</g>`;
  return o;
}
const Art = { draw, LIVE, view: s => s.pOut && s.pOut !== 'none' ? [30, -20, 780, 920] : [0, 0, 600, 900], HAIR, EYE, SKIN, CLOTH };
