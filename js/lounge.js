/* lounge.js — ห้องพักของสัตว์: เลือกสัตว์ที่ปลดล็อกแล้วมาอยู่ในห้อง 3D แล้วปล่อยให้เดินเล่นเอง */
const LOUNGE_MAX = 10;

// ---------- ฉากห้องพัก ----------
SCENES.lounge = {
  name: 'ห้องพักของสัตว์',
  sky: ['radial-gradient(120% 90% at 20% 0,#fff0dc,#f6d6c2)', 'radial-gradient(120% 90% at 20% 0,#3a2a3a,#1c141e)'],
  fog: [0xf6dcc8, 0x231826],
  look: { gx: '22%', glow: 'light-dark(rgba(255,238,214,.55),rgba(255,196,140,.22))', fog: 'light-dark(rgba(255,234,214,.3),rgba(40,24,36,.3))', bk: 'light-dark(#fff0dc,#ffd6a0)' },
  build(dk) {
    room({ floor: 0xe0b48a, edge: 0x8a5a3a, wall: 0xfbe6d4, wall2: 0xf3d6c2, base: 0xc98a6a, plank: 0xc99a6e });
    winL(-.6, 1.3, 3, 2.3, dk, 0xfff3e6);
    // พรมกลม
    const rg = Cy(3, 3, .03, 0xf7c6d6, 0, 0, 1.2, 28, { cs: false }); rg.scale.z = .62; const rg2 = Cy(2.1, 2.1, .035, 0xfff1e6, 0, 0, 1.2, 28, { cs: false, noOL: true }); rg2.scale.z = .62;
    // โซฟายาวชิดผนัง
    B(3.6, .5, 1.1, 0xb58bd1, -2.6, 0, -3.7); B(3.6, 1.05, .32, 0xb58bd1, -2.6, .45, -4.15); [-1, 1].forEach(a => B(.3, .5, 1.1, 0x9a72bd, -2.6 + a * 1.75, .45, -3.7));
    [-3.5, -2.6, -1.7].forEach((x, i) => { B(.75, .12, .8, [0xfff1f5, 0xffe9b8, 0xdff3ff][i], x, .5, -3.62, { cs: false, noOL: true }); seat(x, .62, -3.55, 1) });
    // คอนโดแมว (ขึ้นไปนั่งข้างบนได้)
    Cy(.12, .12, 2.4, 0xe8d2b0, 4.9, 0, -3.3, 8); Cy(.72, .72, .14, 0xc98a5e, 4.9, .95, -3.3, 14); Cy(.6, .6, .14, 0xc98a5e, 4.9, 2.3, -3.3, 14); Cy(.82, .82, .12, 0xc98a5e, 4.9, 0, -3.3, 14);
    Ic(.12, 0xe8736a, 5.4, .7, -2.8, { noOL: true }); Cy(.01, .01, .25, 0x8a5a3a, 5.4, .82, -2.8, 3, { cs: false, noOL: true });
    seat(4.9, 1.1, -3.2, 1); seat(4.9, 2.45, -3.2, 1);
    // ที่นอนสัตว์กลมๆ
    [[-5.2, .9, 0xf4a3c0], [5.4, 1.2, 0x9fc8f0], [-4.6, 3.6, 0xffd27a], [3.4, 3.4, 0x9be08a]].forEach(([x, z, c]) => { Cy(.62, .7, .22, c, x, 0, z, 16); Cy(.48, .48, .04, 0xfffaf3, x, .2, z, 16, { cs: false, noOL: true }); seat(x, .24, z, 1) });
    // บีนแบ็ก
    beanbag(1.6, -1.9, 0xe8736a); beanbag(-.2, -2.3, 0x7fae9a);
    // เต็นท์กระโจม
    const tp = Co(1.05, 1.9, 0xfff1d8, 2.9, 0, -3.5, 6); Co(.36, .5, 0xe8736a, 2.9, 1.42, -3.5, 6, { noOL: true }); B(.5, .9, .05, 0xc98a5e, 2.9, 0, -2.62, { cs: false, noOL: true });
    // ชามข้าว ลูกบอล ของเล่น
    [[-1.4, 4.2, 0xe8736a], [-.8, 4.35, 0x6f9bd1]].forEach(([x, z, c]) => { Cy(.24, .18, .14, c, x, 0, z, 12); Cy(.2, .2, .02, 0xd9a640, x, .13, z, 12, { cs: false, noOL: true }) });
    Ic(.2, 0xffd65a, 1.2, .2, 2.4, { det: 1 }); Ic(.16, 0x9fc8f0, -1.9, .16, 1.9, { det: 1 }); B(.3, .3, .3, 0xb58bd1, 2.2, 0, .6, { ry: .5 }); B(.26, .26, .26, 0xffd65a, 2.4, .3, .62, { ry: .2 });
    // ชั้นของเล่นกับต้นไม้
    shelf(1.2, -4.15, 1.6, 1.4, 0xc98a5e); plant(-6.4, -3.6, 1.1); plant(6.4, 4.2, .9, 0xb07a86); plant(-6.6, 2.2, .8);
    // ไฟประดับกับรูปภาพบนผนัง
    for (let i = 0; i < 15; i++) { const t = i / 14, x = -6.6 + t * 13.2, y = 3.95 - Math.sin(t * Math.PI * 3) * .25 - .2; Ic(.08, [0xffd27a, 0xffb0c0, 0xbfe6ff][i % 3], x, y, -4.38, { e: [0xffd27a, 0xffb0c0, 0xbfe6ff][i % 3], cs: false, noOL: true }) }
    [[-4.6, 0xf4a3c0], [-.8, 0x9fe0c0]].forEach(([x, c]) => { B(.8, .8, .05, 0xfffaf3, x, 2.3, -4.42, { cs: false }); B(.6, .6, .03, c, x, 2.4, -4.39, { cs: false, noOL: true }) });
    lampLight(0, 3.4, -2.8, 0xffc890, dk, 1.1, 10); lampLight(-5.2, 1.2, 1, 0xffb070, dk, .7, 5);
  }
};

// ---------- สถานะ ----------
let pets = new Map(), stagePlace = null, loungeBg = null, loungeFrom = 'app';
const PET_LINES = {
  sleep: ['Zzz…', 'ฝันดีนะ', 'ขอนอนอีก 5 นาที'], snack: ['หม่ำๆ 🍪', 'อร่อยจัง', 'แบ่งไหม?'], break: ['โกโก้อุ่นๆ ☕', 'พักก่อนนะ'],
  music: ['♪ ลัลลา', 'เพลงนี้เพราะ'], study: ['อ่านด้วยคน 📖', 'ตั้งใจๆ'], think: ['คิดอะไรอยู่น้า', 'อืมม…'], dance: ['เต้นกัน!', '♪♪'],
  love: ['รักเจ้าของ 💕', 'อุ่นใจจัง'], wave: ['สวัสดี!', 'ทางนี้ๆ'], stretch: ['บิดขี้เกียจ~'],
  idle: ['วันนี้โฟกัสกี่นาทีแล้ว?', 'ห้องนี้อุ่นจัง', 'อยากเล่นด้วย!', 'ไปอ่านหนังสือเถอะ เดี๋ยวรอ', 'เมื่อไหร่จะมีเพื่อนใหม่น้า']
};
const pickL = a => a[Math.random() * a.length | 0];
function loungeList() {
  let l = LS.get('lounge', null);
  if (!l) { l = [animal, 'cat', 'bunny', 'bear', 'panda', 'penguin'].filter((k, i, a) => a.indexOf(k) === i && isUnlocked(k)).slice(0, 6); LS.set('lounge', l) }
  return l.filter(k => ANIMALS[k] && isUnlocked(k)).slice(0, LOUNGE_MAX);
}
function petSpawn(k) { const [x, z] = freeNear(...inB(-3 + Math.random() * 6, .5 + Math.random() * 3)); return { k, x, z, seat: -1, goSeat: -1, act: 'idle', next: 'idle', face: Math.random() < .5 ? 1 : -1, walking: false, tx: null, tz: null, t: .5 + Math.random() * 3, say: '', sayT: 1.5 + Math.random() * 6 } }
function syncPets() {
  const want = new Set(loungeList());
  for (const k of [...pets.keys()]) if (!want.has(k)) { pets.delete(k); dropActor('pet:' + k) }
  for (const k of want) if (!pets.has(k)) pets.set(k, petSpawn(k));
}
const clearPath = (ax, az, bx, bz) => { for (let i = 1; i <= 10; i++) { const t = i / 10; if (blocked(ax + (bx - ax) * t, az + (bz - az) * t)) return false } return true };
function petDecide(p) {
  const taken = new Set([...pets.values()].flatMap(q => q === p ? [] : [q.seat, q.goSeat]).filter(s => s >= 0));
  if (p.seat >= 0) { const st = seats[p.seat]; p.seat = -1; if (st) { [p.x, p.z] = freeNear(st[0], st[2] + .7) } }
  const r = Math.random(), others = [...pets.values()].filter(q => q !== p && q.tx == null && q.seat < 0);
  if (r < .15 && others.length) { // ไปหาเพื่อน
    const q = pickL(others), [x, z] = freeNear(q.x + (q.x > p.x ? -.9 : .9), q.z); p.tx = x; p.tz = z; p.next = 'love'; p.buddy = q; return
  }
  if (r < .55) { // นั่งหรือนอนตามที่
    const free = seats.map((s, i) => i).filter(i => !taken.has(i));
    if (free.length) { const i = pickL(free), s = seats[i]; p.goSeat = i; p.tx = s[0]; p.tz = s[2]; p.next = pickL(['sleep', 'sleep', 'snack', 'break', 'music', 'study', 'think']); return }
  }
  for (let k = 0; k < 12; k++) { const [x, z] = freeNear(...inB(-6 + Math.random() * 12, -2.5 + Math.random() * 7)); if (Math.hypot(x - p.x, z - p.z) > 1.2 && clearPath(p.x, p.z, x, z)) { p.tx = x; p.tz = z; p.next = pickL(['idle', 'idle', 'wave', 'dance', 'stretch', 'love', 'snack']); return } }
  p.act = pickL(['idle', 'stretch', 'dance']); p.t = 3 + Math.random() * 3;
}
function loungeTick(dt, t) {
  for (const p of pets.values()) {
    if (p.tx != null) {
      const ux = p.tx - p.x, uz = p.tz - p.z, d = Math.hypot(ux, uz), st = Math.min(d, 1.5 * dt);
      if (d < .05) {
        p.x = p.tx; p.z = p.tz; p.tx = null; p.walking = false; p.act = p.next || 'idle';
        if (p.goSeat >= 0) { p.seat = p.goSeat; p.goSeat = -1 }
        if (p.buddy && pets.has(p.buddy.k)) { const q = p.buddy; q.act = 'love'; q.t = 4; q.face = p.x > q.x ? 1 : -1; p.face = -q.face; p.say = pickL(['เพื่อนรัก 💕', 'เล่นกันมั้ย', 'คิดถึงจัง']); q.say = pickL(['เย้!', '💕', 'มาๆ']); p.sayT = q.sayT = 3.5 }
        p.buddy = null; p.t = p.act === 'sleep' ? 10 + Math.random() * 10 : 4 + Math.random() * 6;
      } else { p.x += ux / d * st; p.z += uz / d * st; p.walking = true; p.act = 'idle'; if (Math.abs(ux) > .01) p.face = ux > 0 ? 1 : -1 }
    } else { p.t -= dt; if (p.t <= 0) petDecide(p) }
    p.sayT -= dt; if (p.sayT <= 0) { if (p.say) { p.say = ''; p.sayT = 6 + Math.random() * 10 } else if (!p.walking) { p.say = pickL(PET_LINES[p.act] || PET_LINES.idle); p.sayT = 3.5 } else p.sayT = 1 }
    setActor('pet:' + p.k, { say: p.say, name: p.k === animal && nick ? `${ANIMALS[p.k]} (${nick})` : ANIMALS[p.k], animal: p.k, fit: festFit(p.k === animal ? fit : {}), x: p.x, z: p.z, seat: p.seat, act: p.act, face: p.face, walking: p.walking });
  }
  for (const id of [...A.keys()]) if (!id.startsWith('pet:') || !pets.has(id.slice(4))) dropActor(id);
}

// ---------- เปิด/ปิดห้องพัก ----------
function openLounge() {
  if (loungeOpen) return;
  loungeFrom = $('#app').hidden ? 'welcome' : 'app'; $('#lgBack').textContent = loungeFrom === 'app' ? '← กลับห้องอ่านหนังสือ' : '← กลับไปเลือกตัวละคร';
  loungeOpen = true; const st = $('#stage'); stagePlace = { parent: st.parentNode, next: st.nextSibling };
  $('#lgSlot').appendChild(st); st.classList.add('inLounge');
  $('#app').hidden = true; $('#welcome').hidden = true; $('#lounge').hidden = false; scrollTo(0, 0);
  for (const id of [...A.keys()]) dropActor(id); pets = new Map();
  if (renderer) { moveTo($('#cvHost')); loungeBg = curScene; buildScene('lounge') }
  syncPets(); renderLoungeList(); $('#lgBack').focus(); fxSet(curTod()); if (mOn) setProf('bedroom');
}
function closeLounge() {
  if (!loungeOpen) return; loungeOpen = false; const st = $('#stage');
  for (const k of pets.keys()) dropActor('pet:' + k); pets = new Map();
  st.classList.remove('inLounge'); if (stagePlace) stagePlace.parent.insertBefore(st, stagePlace.next);
  $('#lounge').hidden = true; fxSet(curTod());
  if (loungeFrom === 'welcome') { openJoin(); return }
  $('#app').hidden = false; if (renderer) { moveTo($('#cvHost')); buildScene(bg) } renderScene(); if (mOn) setProf(bg);
}
$('#lgBtn').onclick = openLounge; $('#lgBack').onclick = closeLounge;
addEventListener('keydown', e => { if (e.key === 'Escape' && loungeOpen && $('#unlockDlg').hidden) closeLounge() });

// แตะสัตว์ในห้อง = ลูบหัว
$('#stage').addEventListener('pointerdown', e => {
  if (!loungeOpen || !renderer) return; const p = floorAt(e.clientX, e.clientY); if (!p) return;
  let best = null, bd = 1.4; for (const q of pets.values()) { const a = A.get('pet:' + q.k); if (!a || !a.cur) continue; const d = Math.hypot(a.cur.x - p.x, a.cur.z - p.z); if (d < bd) { bd = d; best = q } }
  if (!best) return; best.tx = null; best.goSeat = -1; if (best.seat < 0) best.walking = false; best.act = 'love'; best.say = pickL(PET_LINES.love); best.sayT = 3; best.t = 4;
  const el = actorEl('pet:' + best.k); hearts(el); LS.set('pets', (LS.get('pets', 0) || 0) + 1);
});

// ---------- รายการสัตว์ด้านข้าง ----------
function renderLoungeList() {
  const inRoom = new Set(loungeList()), u = unlockLine();
  $('#lgProg').innerHTML = `<div class="lgbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(u.pct)}"><i style="width:${u.pct.toFixed(1)}%"></i></div><span>${esc(u.text)}</span>`;
  $('#lgCount').textContent = `${inRoom.size}/${LOUNGE_MAX} ตัว · ปลดล็อกแล้ว ${u.got}/${u.all}`;
  $('#lgList').innerHTML = Object.keys(ANIMALS).map(k => {
    const ok = isUnlocked(k), on = inRoom.has(k);
    if (!ok) return `<div class="lgc locked" title="ปลดล็อกเมื่อโฟกัสสะสมครบ ${UNLOCK[k]} ชั่วโมง"><span class="lgp">${plush(k, 'open', false, false, {})}</span><b>${ANIMALS[k]}</b><small>🔒 ${UNLOCK[k]} ชม.</small></div>`;
    return `<button type="button" class="lgc${on ? ' on' : ''}" data-k="${k}" aria-pressed="${on}"><span class="lgp">${plush(k, on ? 'wave' : 'open', false, false, k === animal ? fit : {})}</span><b>${ANIMALS[k]}</b><small>${on ? 'อยู่ในห้อง' : 'แตะเพื่อชวนมา'}</small></button>`;
  }).join('');
  $('#lgSub').textContent = inRoom.size ? 'สัตว์ในห้องเดินเล่น นั่ง และนอนกันเอง แตะที่ตัวเพื่อลูบหัวได้' : 'ยังไม่มีใครอยู่ในห้อง เลือกจากรายการด้านข้างได้เลย';
}
$('#lgList').onclick = e => {
  const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; let l = loungeList();
  if (l.includes(k)) l = l.filter(x => x !== k); else { if (l.length >= LOUNGE_MAX) { toast(`ห้องพักรับได้สูงสุด ${LOUNGE_MAX} ตัว`); return } l.push(k) }
  LS.set('lounge', l); syncPets(); renderLoungeList();
};
