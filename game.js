{
const $ = i => document.getElementById(i);
// [id, 이름, 분위기...]  분위기는 초대장 점수에 쓰입니다
const LCATS = [
 {k:'spell',n:'마법',vb:'-50 -50 100 100',need:1,it:[['petal','장미 꽃보라'],['star','별빛 소나기'],['snow','눈꽃 왈츠'],['butterfly','나비의 숨결'],['waltz','달빛 왈츠']]},
 {k:'aura',n:'오라',vb:'-50 -50 100 100',it:[['petal','꽃잎'],['star','별가루'],['snow','눈송이'],['butterfly','나비']]},
 {k:'dress',n:'드레스',vb:'70 320 460 520',on:['dress'],col:'cloth',it:[['rose','장미 볼가운','화려','꽃'],['moon','달빛 드레스','신비','우아'],['tulip','튤립 드레스','꽃','발랄'],['tea','티타임 드레스','사랑','발랄'],['pearl','진주 인어 드레스','우아','신비'],['snow','눈꽃 코트','겨울','우아'],['tutu','발레 튀튀','사랑','신비'],['hanbok','궁중 한복','우아','화려']]},
 {k:'hair',n:'헤어',vb:'60 20 480 480',on:['hair','bang','face'],col:'HAIR',it:[['wave','롱 웨이브','우아'],['drill','롤 트윈테일','화려'],['bob','동글 단발','발랄'],['buns','양갈래 번','사랑'],['straight','긴 생머리','신비'],['braid','옆으로 땋기','꽃'],['pony','하이 포니','발랄']]},
 {k:'bang',n:'앞머리',vb:'180 80 240 240',on:['hair','bang','face'],col:'HAIR',it:[['sweep','시스루'],['blunt','일자'],['part','가르마'],['fluffy','풍성']]},
 {k:'face',n:'표정',vb:'205 165 190 170',on:['face'],col:'EYE',it:[['smile','미소'],['laugh','활짝'],['wink','윙크','발랄'],['dream','몽롱','신비'],['shy','수줍','사랑'],['bliss','행복']]},
 {k:'head',n:'머리장식',vb:'190 20 220 220',on:['head','bang'],col:'cloth',it:[['tiara','보석 티아라','우아','화려'],['crown','꼬마 왕관','사랑','화려'],['wreath','장미 화관','꽃'],['ribbon','왕리본','발랄','사랑'],['veil','진주 베일','겨울','우아'],['moonpin','초승달 핀','신비'],['jokduri','족두리','화려','우아']]},
 {k:'neck',n:'목걸이',vb:'245 310 110 110',on:['body','neck'],col:'cloth',it:[['pearl','두 줄 진주','우아'],['choker','리본 초커','사랑'],['moon','달 펜던트','신비'],['jewel','왕실 보석','화려'],['lace','레이스 깃','겨울']]},
 {k:'back',n:'날개·망토',vb:'40 150 520 700',on:['back'],col:'cloth',it:[['cape','별 망토','겨울','화려'],['butterfly','나비 날개','꽃','신비'],['feather','깃털 날개','우아','겨울'],['bigbow','왕리본 자락','사랑','발랄']]},
 {k:'prop',n:'소품',vb:'290 280 230 350',on:['prop'],col:'cloth',it:[['bouquet','장미 꽃다발','꽃'],['fan','레이스 부채','화려'],['parasol','꽃 양산','우아','꽃'],['lantern','등불','겨울'],['wand','꽃봉오리 지팡이','신비']]},
 {k:'socks',n:'양말',vb:'190 580 220 270',on:['socks','body'],col:'cloth',it:[['lace','레이스 양말','사랑'],['stripe','줄무늬','발랄'],['star','별 스타킹','신비']]},
 {k:'shoes',n:'신발',vb:'230 700 140 155',on:['shoes'],col:'cloth',it:[['pumps','리본 구두','사랑'],['mary','장미 메리제인','꽃'],['boots','레이스업 부츠','겨울'],['glass','유리 구두','화려'],['ballet','발레 슈즈','발랄']]},
 {k:'pet',n:'친구',vb:'25 660 160 200',on:['pet'],col:'cloth',it:[['cat','고양이 라벨','신비'],['bunny','토끼 모모','사랑'],['swan','백조 왕자','우아']]},
 {k:'bg',n:'배경',vb:'0 100 600 600',on:['bg'],need:1,it:[['room','드레스룸'],['ball','무도회장'],['garden','장미 정원'],['night','달밤 발코니'],['winter','겨울 성']]},
 {k:'skin',n:'피부',vb:'200 160 200 200',on:['body','face'],col:'SKIN',it:[]}];
const VB = {bouquet:'340 425 130 150', fan:'315 365 200 210', parasol:'290 5 320 560', lantern:'340 495 132 134', wand:'335 295 155 275', pumps:'235 780 130 80', mary:'235 780 130 80', glass:'235 780 130 80'};
const NCATS = [
 {k:'pOut',n:'의상',vb:'150 230 300 630',on:['pout'],col:'cloth',it:[['tail','무도회 연미복','우아','화려'],['knight','기사단 예복','화려','신비'],['poet','정원의 시인','꽃','발랄'],['winter','겨울 망토 코트','겨울','우아'],['dopo','선비 도포','우아','신비']]},
 {k:'pHair',n:'헤어',vb:'180 0 240 300',on:['phair','pface'],col:'HAIR',it:[['tousle','바람머리'],['part','가르마'],['long','묶은 장발'],['wave','곱슬']]},
 {k:'pFace',n:'표정',vb:'225 60 150 185',on:['pface'],col:'EYE',it:[['gentle','다정'],['grin','환한 미소'],['wink','윙크'],['cool','시크'],['blush','두근']]},
 {k:'gift',n:'선물',vb:'280 285 110 125',on:['pgift'],col:'cloth',it:[['rose','장미 한 송이','꽃','사랑'],['letter','봉인된 편지','사랑'],['orb','별을 담은 구슬','신비']]},
 {k:'pSkin',n:'피부',vb:'0 0 1 1',on:[],col:'SKIN',it:[]}];
const CATS = [...LCATS, ...NCATS];
const REQ = ['spell','pHair','pFace','hair','bang','face','bg'];
const INV = [
 {id:'garden',t:'장미 정원 티파티',d:'꽃이 가득한 정원에서 발랄하게 만나요.',w:['꽃','발랄'],bg:'garden'},
 {id:'ball',t:'여왕님의 대무도회',d:'가장 화려하고 우아한 모습으로 와 주세요.',w:['화려','우아'],bg:'ball'},
 {id:'moon',t:'달빛 발코니 음악회',d:'신비롭고 우아한 밤에 어울리는 차림으로.',w:['신비','우아'],bg:'night'},
 {id:'snow',t:'겨울 성의 첫눈 축제',d:'눈이 와요! 겨울 느낌에 우아함을 더해 주세요.',w:['겨울','우아'],bg:'winter'},
 {id:'birthday',t:'토끼 모모의 생일잔치',d:'사랑스럽고 발랄한 옷이면 모모가 기뻐해요.',w:['사랑','발랄'],bg:'room'},
 {id:'fairy',t:'꽃 요정들의 비밀 모임',d:'신비로운 꽃의 요정처럼 꾸미고 오세요.',w:['꽃','신비'],bg:'garden'}];
const START = {hair:'wave',bang:'sweep',hairC:1,skin:0,face:'smile',eyeC:0,dress:'rose',dressC:0,head:'tiara',headC:0,neck:'pearl',neckC:0,back:'none',backC:3,prop:'bouquet',propC:0,shoes:'pumps',shoesC:0,socks:'lace',socksC:0,pet:'bunny',petC:0,bg:'room',pOut:'tail',pOutC:6,pHair:'tousle',pHairC:7,pEyeC:4,pSkin:0,pFace:'gentle',gift:'rose',giftC:5,aura:'petal',spell:'petal'};
const COLK = {hair:'hairC',bang:'hairC',face:'eyeC',skin:'skin',pHair:'pHairC',pFace:'pEyeC',pSkin:'pSkin'};

const KEY = 'lilien-dressroom-v1';
let saved = {}; try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
let S = {...START, ...saved.s}, best = saved.best || {}, looks = saved.looks || [], sound = saved.sound !== false, cat = 'dress', who = 'L', mission = null, hist = [], dl = null;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({s:S, best, looks, sound})); } catch {} };
const C = () => CATS.find(c => c.k === cat);
const pals = c => c.col === 'cloth' ? Art.CLOTH : Art[c.col];
const colKey = c => COLK[c.k] || c.k + 'C';

// 소리: 버튼을 누를 때 나는 짧은 종소리
let ac;
const chime = (ns) => { if (!sound) return; try { ac = ac || new (window.AudioContext || webkitAudioContext)(); ac.resume(); ns.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .08; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .45); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .5); }); } catch {} };

const pair = () => S.pOut !== 'none';
let bgKey = '';
const paint = st => { const v = Art.view(S).join(' '), k = S.bg + v; if (k !== bgKey) { bgKey = k; $('bg').setAttribute('viewBox', v); $('doll').setAttribute('viewBox', v); $('bg').innerHTML = Art.draw(S, ['bg']); Fx.view(Art.view(S)); } $('doll').innerHTML = Art.draw(st, Art.LIVE); };
const drawDoll = () => { paint(S); Fx.aura(S.aura); $('undo').disabled = !hist.length; };
const drawTabs = () => { $('who').innerHTML = who === 'L' ? `<svg class="th" viewBox="200 20 200 220">${Art.draw(S, ['phair','pface'])}</svg>노엘 꾸미기` : `<svg class="th" viewBox="180 80 240 250">${Art.draw(S, ['hair','bang','face'])}</svg>릴리엔 꾸미기`; $('tabs').innerHTML = (who === 'L' ? LCATS : NCATS).map(c => `<button role="tab" data-c="${c.k}" aria-selected="${c.k === cat}">${c.n}</button>`).join(''); };
const drawCols = () => { const c = C(), k = colKey(c); $('cols').hidden = !c.col; $('cols').innerHTML = !c.col ? '' : pals(c).map((p, i) => `<button data-i="${i}" aria-pressed="${S[k] === i}" aria-label="${p.n}" title="${p.n}"><i style="background:${p.p ? `linear-gradient(135deg,${p.p[0]} 62%,${p.p[2]} 63%)` : p.c}"></i></button>`).join(''); };
const drawItems = () => {
  const c = C(), want = mission ? mission.w : [];
  const list = REQ.includes(c.k) || !c.it.length ? c.it : [...c.it, ['none', c.k === 'pOut' ? '혼자 놀기' : '없음']];
  $('items').innerHTML = list.map(([id, n, ...t]) => {
    if (c.k === 'spell' || c.k === 'aura') return `<button class="it" data-id="${id}" aria-pressed="${S[c.k] === id}"><svg viewBox="${c.vb}">${id === 'none' ? noneMark(c.vb) : Fx.icon(id)}</svg>${n}</button>`;
    const o = {...S, thumb:1, [c.k]: id}; if (c.k === 'neck') o.dress = 'none'; if (c.k === 'socks') o.shoes = 'none';
    return `<button class="it${t.some(x => want.includes(x)) ? ' hit' : ''}" data-id="${id}" aria-pressed="${S[c.k] === id}"><svg class="th" viewBox="${VB[id] || c.vb}">${id === 'none' ? noneMark(c.vb) : Art.draw(o, c.on)}</svg>${n}${t.length ? `<small>${t.join(' · ')}</small>` : ''}</button>`;
  }).join('') || `<p style="grid-column:1/-1;margin:8px 4px">위에서 피부색을 골라 주세요.</p>`;
};
const noneMark = vb => { const [x, y, w, h] = vb.split(' ').map(Number), r = Math.min(w, h) * .26, a = x + w / 2, b = y + h / 2; return `<g fill="none" stroke="#e8a5ba" stroke-width="${r * .16}" stroke-linecap="round"><circle cx="${a}" cy="${b}" r="${r}"/><path d="M${a - r * .7} ${b + r * .7}L${a + r * .7} ${b - r * .7}"/></g>`; };
const drawWant = () => { $('want').hidden = !mission; if (mission) $('wantT').textContent = `${mission.t}: ${mission.w.join(', ')}`; };
const all = () => { drawDoll(); drawTabs(); drawCols(); drawItems(); drawWant(); };
const set = ch => { hist.push({...S}); if (hist.length > 60) hist.shift(); S = {...S, ...ch}; keep(); drawDoll(); drawCols(); };
const sparkle = () => { const p = {head:[300,110],hair:[300,150],bang:[300,160],face:[300,240],neck:[300,350],prop:[404,470],shoes:[300,820],socks:[300,720],pet:[95,800]}[cat] || (who === 'N' ? [585, 300] : [300, 480]); Fx.burst(S.aura === 'none' ? 'star' : S.aura, p[0], p[1], 34, cat === 'dress' || cat === 'back' || cat === 'pOut' ? 1.5 : .9); };
const mark = () => $('items').querySelectorAll('.it').forEach(b => b.setAttribute('aria-pressed', S[cat] === b.dataset.id));

$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.c; $('tabs').querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', x === b)); b.scrollIntoView({block:'nearest', inline:'center'}); drawCols(); drawItems(); $('items').scrollTop = 0; };
$('items').onclick = e => { const b = e.target.closest('.it'); if (!b) return; const id = b.dataset.id; if (cat === 'spell') { if (S.spell !== id) { S = {...S, spell:id}; keep(); mark(); } return cast(id, 1); } set({[cat]: S[cat] === id && !REQ.includes(cat) ? 'none' : id}); mark(); sparkle(); chime([784, 1047]); };
$('cols').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; set({[colKey(C())]: i}); drawItems(); $('cols').children[i].focus({preventScroll:true}); chime([1175]); };
$('undo').onclick = () => { if (!hist.length) return; S = hist.pop(); keep(); drawDoll(); drawCols(); drawItems(); };
$('reset').onclick = () => { set({dress:'none',head:'none',neck:'none',back:'none',prop:'none',shoes:'none',socks:'none'}); drawItems(); chime([660, 523]); };
$('dice').onclick = () => {
  const p = a => a[Math.floor(Math.random() * a.length)], n = {}, main = Math.floor(Math.random() * Art.CLOTH.length), sub = Math.floor(Math.random() * Art.CLOTH.length);
  CATS.forEach(c => { if (!c.it.length || c.k === 'spell' || (c.k === 'pOut' && !pair()) || (mission && c.k === 'bg')) return; n[c.k] = c.k === 'back' && Math.random() < .45 ? 'none' : p(c.it)[0]; if (c.col === 'cloth') n[c.k + 'C'] = Math.random() < .7 ? main : sub; });
  n.hairC = Math.floor(Math.random() * Art.HAIR.length); n.pHairC = Math.floor(Math.random() * Art.HAIR.length); n.eyeC = Math.floor(Math.random() * Art.EYE.length);
  set(n); drawItems(); sparkle(); chime([523, 659, 784, 1047]);
};
$('sound').onclick = () => { sound = !sound; keep(); snd(); chime([880]); };
const snd = () => { $('sound').setAttribute('aria-pressed', sound); $('mute').setAttribute('visibility', sound ? 'hidden' : 'visible'); };

$('who').onclick = () => { who = who === 'L' ? 'N' : 'L'; cat = who === 'L' ? 'dress' : 'pOut'; drawTabs(); drawCols(); drawItems(); $('tabs').scrollLeft = 0; $('items').scrollTop = 0; chime([988]); };

// ---------- 마법 ----------
// 마법마다 완성 의상이 다릅니다. '변신!' 버튼은 지금 고른 옷으로 변신해요.
const LOOK = {
 petal:{t:'장미 꽃보라, 피어나라!',dress:'rose',dressC:0,head:'wreath',headC:0,neck:'pearl',back:'butterfly',backC:0,prop:'wand',propC:0,shoes:'mary',shoesC:0,socks:'lace',socksC:0,aura:'petal'},
 star:{t:'별빛 소나기, 쏟아져라!',dress:'moon',dressC:6,head:'moonpin',headC:4,neck:'moon',back:'cape',backC:6,prop:'lantern',propC:4,shoes:'glass',shoesC:4,socks:'star',socksC:6,aura:'star'},
 snow:{t:'눈꽃 왈츠, 춤춰라!',dress:'snow',dressC:1,head:'tiara',headC:1,neck:'pearl',back:'feather',backC:1,prop:'fan',propC:1,shoes:'boots',shoesC:1,socks:'lace',socksC:1,aura:'snow'},
 butterfly:{t:'나비의 숨결, 날아올라라!',dress:'tutu',dressC:3,head:'ribbon',headC:3,neck:'jewel',neckC:3,back:'butterfly',backC:3,prop:'bouquet',propC:3,shoes:'ballet',shoesC:3,socks:'none',aura:'butterfly'}};
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let timers = [], done = null;
const say = t => { $('cap').textContent = t; $('cap').classList.toggle('on', !!t); };
const endCast = () => { timers.forEach(clearTimeout); timers = []; const d = done; done = null; Fx.stop(); $('stage').classList.remove('cast', 'float', 'waltz'); say(''); d?.(); };
const at = (s, fn) => timers.push(setTimeout(fn, s * 1000));
const cast = (id, themed) => {
  if (done) endCast();
  const st = $('stage');
  if (id === 'waltz') {
    if (!pair()) set({pOut:'tail'}); 
    done = drawDoll; if (calm.matches) return endCast();
    st.classList.add('cast', 'waltz'); Fx.waltz(S.aura === 'none' ? 'star' : S.aura);
    // 직접 만든 짧은 3박자 가락
    const m = [392, 523, 659, 587, 494, 587, 523, 659, 784, 698, 587, 494, 440, 523, 659, 587, 698, 587, 523, 659, 1047]; m.forEach((f, i) => at(i * .4, () => chime([f, ...(i % 3 ? [] : [f / 2])])));
    at(.3, () => say('달빛 왈츠')); at(2.6, () => say('')); at(8.8, endCast); return;
  }
  const L = LOOK[id] || LOOK.petal, {t, ...look} = L;
  const ch = themed ? {...look} : {dress: S.dress === 'none' ? 'rose' : S.dress};
  if (mission || !themed) delete ch.bg;
  set(ch); const F = {...S};
  done = () => { drawDoll(); drawItems(); };
  if (calm.matches) return endCast();
  // 빛의 드레스로 시작해 하나씩 나타납니다
  let cur = {...F, dress:'moon', dressC:7, head:'none', neck:'none', back:'none', prop:'none', shoes:'none', socks:'none', face:'bliss'};
  paint({...F}); st.classList.add('cast'); Fx.cast(id);
  chime([392, 523, 659, 784]);
  at(.75, () => { paint(cur); st.classList.add('float'); chime([880, 1175]); });
  const steps = [[1.5, ['shoes','socks'], 300, 800, .9, 523], [2.1, ['dress'], 300, 540, 1.7, 587], [2.8, ['neck','back'], 300, 370, 1.5, 659], [3.4, ['head'], 300, 110, 1, 784], [3.9, ['prop'], 404, 460, 1, 880]];
  steps.forEach(([s, ks, x, y, p, f]) => at(s, () => { ks.forEach(k => { cur[k] = F[k]; cur[k + 'C'] = F[k + 'C']; }); paint(cur); Fx.burst(id, x, y - 20, 46, p); chime([f, f * 1.5]); }));
  at(4.5, () => { st.classList.remove('float'); paint({...F, face:F.face === 'bliss' ? 'smile' : F.face}); Fx.finale(id); say(t); chime([523, 659, 784, 1047, 1319, 1568]); });
  at(7, endCast);
};
$('magic').onclick = () => cast(S.spell === 'waltz' ? 'petal' : S.spell, 0);
// 마법 중에 화면을 누르면 건너뛰기, 평소엔 손끝에서 마법 가루
$('stage').addEventListener('pointerdown', e => { if (done && !e.target.closest('button')) endCast(); });
$('stage').addEventListener('pointermove', e => { if (!done && (e.pointerType !== 'mouse' || e.buttons || Math.random() < .35)) Fx.trail(S.aura === 'none' ? 'star' : S.aura, e.clientX, e.clientY); });
$('closet').addEventListener('click', () => { if (done) endCast(); }, true);

// ---------- 카드 창 ----------
let back;
const open = h => { if ($('veil').hidden) back = document.activeElement; $('card').innerHTML = h; $('veil').hidden = false; $('card').scrollTop = 0; $('card').focus(); };
const close = () => { $('veil').hidden = true; back?.focus?.(); };
$('veil').onclick = e => { if (e.target === $('veil') || e.target.closest('[data-x]')) close(); };
addEventListener('keydown', e => { if ($('veil').hidden) return; if (e.key === 'Escape') close(); if (e.key === 'Tab') { const b = [...$('card').querySelectorAll('button')], f = b[0], l = b.at(-1); if (e.shiftKey && (document.activeElement === f || document.activeElement === $('card'))) { e.preventDefault(); l.focus(); } else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); } } });
const stars = n => `<div class="stars" role="img" aria-label="별 ${n}개">${[1, 2, 3].map(i => `<svg viewBox="-12 -12 24 24"><path d="M0-10L3-3.500 10-3 4.800 2 6.300 9 0 5.300-6.300 9-4.800 2-10-3-3-3.500Z" fill="${i <= n ? '#ffcf5a' : '#f6e3e6'}" stroke="${i <= n ? '#b9812a' : '#dfb9c4'}" stroke-width="1.400" stroke-linejoin="round"/></svg>`).join('')}</div>`;

const CARD_X = '<button class="big alt" data-x>닫기</button>';
$('invite').onclick = () => open(`<h2>초대장이 왔어요</h2><p>하나를 골라 어울리게 꾸며 보세요. 어울리는 옷에는 금색 테두리가 생겨요.</p><div class="inv">${INV.map((m, i) => `<button data-m="${i}"><b>${m.t}</b><span>${m.d}</span>${stars(best[m.id] || 0)}</button>`).join('')}</div>${CARD_X}`);
$('quit').onclick = () => { mission = null; drawWant(); drawItems(); };
const score = () => { // 드레스는 3점, 나머지는 1점. 두 분위기를 모두 담아야 별 3개
  let pt = 0; const got = new Set();
  CATS.forEach(c => { const it = c.it.find(x => x[0] === S[c.k]); if (!it) return; const h = it.slice(2).filter(t => mission.w.includes(t)); if (h.length) pt += (c.k === 'dress' ? 3 : 1); h.forEach(t => got.add(t)); });
  return S.dress === 'none' ? 0 : pt >= 7 && got.size === 2 ? 3 : pt >= 4 ? 2 : 1;
};
const SAY = ['앗, 드레스를 깜빡했어요! 옷을 입고 다시 출발해요.', '예쁘지만 초대장 분위기와는 조금 달라요. 금색 테두리 옷을 더 골라 보세요.', '잘 어울려요! 액세서리까지 맞추면 더 완벽할 거예요.', '모두가 돌아봤어요. 오늘의 주인공은 릴리엔!'];
$('go').onclick = async () => {
  if (done) endCast();
  const n = score(), m = mission; if (n > (best[m.id] || 0)) best[m.id] = n; keep(); S = {...S, bg:m.bg}; keep(); drawDoll();
  chime(n === 3 ? [523, 659, 784, 1047, 1319] : [523, 659, 784]);
  const url = await shoot().catch(() => '');
  open(`<div class="res">${stars(n)}<h2>${m.t}</h2><p>${SAY[n]}</p>${url ? `<img src="${url}" alt="파티에 간 릴리엔">` : ''}<button class="big" data-r="again">${n === 3 ? '다른 초대장 보기' : '더 꾸미기'}</button><button class="big alt" data-r="keep">앨범에 넣기</button></div>`);
  if (n === 3) { mission = null; drawWant(); drawItems(); }
};

// ---------- 사진 ----------
let blob;
const shoot = () => new Promise((ok, no) => {
  const [x, y, w, h] = Art.view(S), W = w * 2, H = h * 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${W}" height="${H}">${Art.draw(S)}${Fx.still(S.aura, x, y, w, h)}<rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" rx="24" fill="none" stroke="#fff" stroke-width="8"/><rect x="${x + 17}" y="${y + 17}" width="${w - 34}" height="${h - 34}" rx="18" fill="none" stroke="#e0a93f" stroke-width="3"/></svg>`;
  const im = new Image(); im.onerror = no; im.onload = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(im, 0, 0, W, H); c.toBlob(b => { blob = b; ok(c.toDataURL('image/jpeg', .9)); }, 'image/png'); };
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
});
$('photo').onclick = async () => { const u = await shoot().catch(() => ''); chime([1568]); open(u ? `<h2>찰칵!</h2><img src="${u}" alt="릴리엔 사진"><p id="msg">${dl ? '' : '사진을 길게 누르거나 오른쪽 클릭하면 저장할 수 있어요.'}</p>${dl ? '<button class="big" data-r="save">사진 저장</button>' : ''}<button class="big${dl ? ' alt' : ''}" data-r="keep">앨범에 넣기</button>${CARD_X}` : `<h2>사진을 찍지 못했어요</h2><p>잠시 뒤에 다시 눌러 주세요.</p>${CARD_X}`); };
const showAlbum = () => open(`<h2>릴리엔의 앨범</h2>${looks.length ? `<div class="gal">${looks.map((l, i) => `<div><svg viewBox="${Art.view(l).join(' ')}">${Art.draw({...START, pOut:'none', ...l})}</svg><button data-w="${i}">입기</button><button data-d="${i}">지우기</button></div>`).join('')}</div>` : '<p>아직 비어 있어요. 마음에 드는 코디를 넣어 보세요. 이 기기의 브라우저에 12벌까지 보관돼요.</p>'}${looks.length < 12 ? '<button class="big" data-r="keep">지금 코디 넣기</button>' : '<p>12벌이 다 찼어요. 하나를 지우면 새로 넣을 수 있어요.</p>'}${CARD_X}`);
$('album').onclick = showAlbum;
$('card').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.m) { mission = INV[d.m]; set({bg:mission.bg}); close(); who = 'L'; cat = 'dress'; all(); chime([659, 880]); }
  if (d.r === 'again') { if (mission) close(); else $('invite').click(); }
  if (d.r === 'keep') { if (looks.length < 12) { looks.unshift({...S}); keep(); chime([784, 988, 1175]); } showAlbum(); }
  if (d.r === 'save') { try { await dl.save({filename:'lilien.png', data:blob}); $('msg').textContent = '저장했어요.'; } catch { $('msg').textContent = '저장되지 않았어요. 사진을 길게 누르거나 오른쪽 클릭해서 저장할 수도 있어요.'; } }
  if (d.w) { set({pOut:'none', ...looks[d.w]}); close(); drawItems(); sparkle(); }
  if (d.d) { looks.splice(d.d, 1); keep(); showAlbum(); }
};

const start = d => { if (d?.s) { S = {...START, ...d.s}; cat = d.cat || cat; who = NCATS.some(c => c.k === cat) ? 'N' : 'L'; mission = INV.find(m => m.id === d.m) || null; } all(); snd(); };
window.claude?.hot?.snapshot?.(() => ({s:S, cat, m:mission?.id}));
start();
if (window.claude?.hot?.ready) window.claude.hot.ready(d => d?.s && start(d));
// 사진 저장: 일반 웹사이트(GitHub Pages 등)에서는 브라우저 다운로드를 씁니다
if (window.claude?.use) window.claude.use('downloads').then(x => dl = x).catch(() => {});
else dl = {save: async ({filename, data}) => { const l = document.createElement('a'); l.href = URL.createObjectURL(data); l.download = filename; l.click(); setTimeout(() => URL.revokeObjectURL(l.href), 5000); }};
}
