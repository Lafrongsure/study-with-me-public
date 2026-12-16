/* features/together.js — เป้าหมายร่วมกันในห้อง และโหมดห้องสมุด (ห้องเงียบ ส่งได้แค่สติกเกอร์)
   ข้อมูลทั้งหมดส่งผ่าน presence ของห้อง จึงใช้ได้ทั้งบนเว็บและบน claude.ai */
let LIB = { on: false, t: 0 }, RG = { h: 0, t: 0, d: '' }, rgPeak = 0, rgRoom = null;
const GOAL_OPTS = [1, 2, 3, 5, 8, 12];
const rgKey = () => 'rg.' + (roomCode || '-');
function rgLoad() {
  if (rgRoom === roomCode) return; rgRoom = roomCode;
  const g = LS.get(rgKey(), {}), today = dkey();
  RG = g.d === today ? { h: +g.h || 0, t: +g.t || 0, d: today } : { h: 0, t: 0, d: today };
  rgPeak = g.d === today ? +g.pk || 0 : 0;
  const l = LS.get('lib.' + (roomCode || '-'), {}); LIB = { on: !!l.on, t: +l.t || 0 };
  applyLib();
}
function rgSave() { LS.set(rgKey(), { d: RG.d, h: RG.h, t: RG.t, pk: +rgPeak.toFixed(2) }) }
// นาทีที่ฉันโฟกัสในห้องนี้วันนี้ (ที่จบรอบไปแล้ว)
function rgMine() { const v = LS.get('rgm', {}); return v.d === dkey() && v.r === roomCode ? +v.m || 0 : 0 }
function rgAdd(min) { if (!roomCode || !(min > 0)) return; const base = rgMine(); LS.set('rgm', { d: dkey(), r: roomCode, m: +(base + min).toFixed(2) }) }
const rgLiveStart = () => segStart && T.running && isFoc(T.mode) ? Math.max(segStart, roomAt || 0) : 0;
const _segEndT = segEnd;
segEnd = function (done) {
  const st = segStart ? Math.max(segStart, roomAt || 0) : 0; _segEndT(done);
  if (st && R && roomCode) { rgAdd((Date.now() - st) / 60000); pushPresence(); renderGoal() }
};
function togetherPresence() {
  rgLoad(); const s = rgLiveStart();
  return { tg: { d: dkey(), m: +rgMine().toFixed(2), s, g: RG.h ? { h: RG.h, t: RG.t } : null, pk: +rgPeak.toFixed(2) }, lib: { on: LIB.on, t: LIB.t } };
}
function myGoalMin() { const s = rgLiveStart(); return rgMine() + (s ? (Date.now() - s) / 60000 : 0) }
function roomGoalSum() {
  let sum = myGoalMin(), n = sum > 0 ? 1 : 0; const today = dkey();
  for (const p of (R ? peers : [])) {
    if (p.sameTab || p.kind !== 'viewer') continue; const tg = (p.presence || {}).tg;
    if (!tg || tg.d !== today) continue;
    const m = (+tg.m || 0) + (typeof tg.s === 'number' && tg.s > 0 ? Math.max(0, Math.min(720, (Date.now() - tg.s) / 60000)) : 0);
    sum += Math.min(m, 1440); if (m > 0) n++;
  }
  return { sum, n };
}
function onTogether(ch) {
  rgLoad(); const today = dkey();
  for (const p of [...ch.joined, ...ch.updated]) {
    if (p.sameTab || p.kind !== 'viewer') continue; const pr = p.presence || {};
    const l = pr.lib; if (l && typeof l.t === 'number' && l.t > LIB.t && l.t <= Date.now() + 60000) {
      const was = LIB.on; LIB = { on: !!l.on, t: l.t }; LS.set('lib.' + roomCode, LIB); applyLib();
      if (was !== LIB.on && Date.now() - roomAt > 2000) addChat({ sys: 1, t: Date.now(), x: pname(p) + (LIB.on ? ' เปิดโหมดห้องสมุด 🤫 ส่งได้แค่สติกเกอร์' : ' ปิดโหมดห้องสมุดแล้ว คุยกันได้ตามปกติ') });
    }
    const tg = pr.tg; if (!tg || tg.d !== today) continue;
    if (tg.g && typeof tg.g.t === 'number' && tg.g.t > RG.t && GOAL_OPTS.includes(+tg.g.h)) {
      RG = { h: +tg.g.h, t: tg.g.t, d: today };
      if (Date.now() - roomAt > 2000) addChat({ sys: 1, t: Date.now(), x: `${pname(p)} ตั้งเป้าหมายห้องวันนี้ ${RG.h} ชม. 🎯` });
    }
    if (+tg.pk > rgPeak) rgPeak = Math.min(+tg.pk, 1440 * 20);
  }
  rgSave(); renderGoal();
}
function setGoal(h) {
  rgLoad(); RG = { h, t: Date.now(), d: dkey() }; rgSave(); pushPresence(); renderGoal();
  addChat({ sys: 1, t: Date.now(), x: `คุณตั้งเป้าหมายห้องวันนี้ ${h} ชม. 🎯` });
}
const gotKey = () => `${dkey()}|${roomCode}|${RG.t}`;
function renderGoal() {
  const card = $('#rgCard'); if (!card) return; rgLoad();
  const { sum, n } = roomGoalSum(); if (sum > rgPeak) { rgPeak = sum; rgSave() }
  const tot = Math.max(sum, rgPeak), goalM = RG.h * 60, pct = goalM ? Math.min(100, tot / goalM * 100) : 0, done = goalM && tot >= goalM;
  $('#rgFill').style.width = pct + '%'; card.classList.toggle('done', !!done);
  $('#rgBar').setAttribute('aria-valuenow', Math.round(pct));
  $('#rgTxt').innerHTML = !RG.h ? `วันนี้ห้องนี้โฟกัสรวม <b>${fmtH(tot)}</b> · ตั้งเป้าหมายให้ทุกคนช่วยกันได้เลย`
    : done ? `🎉 สำเร็จแล้ว! รวม <b>${fmtH(tot)}</b> จากเป้า ${RG.h} ชม.`
      : `<b>${fmtH(tot)}</b> / ${RG.h} ชม. · ${n ? `ช่วยกัน ${n} คน` : 'ยังไม่มีใครเริ่ม'} · อีก ${fmtH(goalM - tot)}`;
  $('#rgSet').innerHTML = `<span class="note">ตั้งเป้า</span>` + GOAL_OPTS.map(h => `<button class="btn sm" data-g="${h}" aria-pressed="${RG.h === h}">${h} ชม.</button>`).join('');
  const got = LS.get('goalsGot', []), gd = goalsDone(), next = Object.entries(REWARDS).find(([, k]) => gd < k);
  $('#rgNote').textContent = next ? `ของรางวัลถัดไป: ${OUT[next[0][0]][next[0].slice(2)]} (ทำเป้าสำเร็จ ${gd}/${next[1]} ครั้ง)` : `ได้ของรางวัลครบแล้ว · สำเร็จมาแล้ว ${gd} ครั้ง`;
  if (done && !got.includes(gotKey())) {
    if (myGoalMin() >= 5) {
      LS.set('goalsGot', [...got.slice(-60), gotKey()]); const before = Object.keys(REWARDS).filter(k => gd >= REWARDS[k]);
      LS.set('goalsDone', gd + 1); const fresh = Object.keys(REWARDS).filter(k => gd + 1 >= REWARDS[k] && !before.includes(k));
      try { chime() } catch (e) { } hearts(card); doAct('wave', true);
      toast(fresh.length ? `🎉 ทั้งห้องทำเป้าสำเร็จ! ได้ “${OUT[fresh[0][0]][fresh[0].slice(2)]}” ไปใส่ได้แล้ว (เมนู ตัวฉัน & ห้อง)` : '🎉 ทั้งห้องทำเป้าหมายวันนี้สำเร็จแล้ว เก่งมากทุกคน!');
      addChat({ sys: 1, t: Date.now(), x: `🎉 ทั้งห้องโฟกัสรวมครบ ${RG.h} ชม. แล้ว!` });
      if (typeof notifyMe === 'function') notifyMe('ทั้งห้องทำเป้าสำเร็จ 🎉', `โฟกัสรวมครบ ${RG.h} ชม. แล้ว`);
      renderGoal();
    } else if (!card.dataset.warned) { card.dataset.warned = 1; $('#rgTxt').innerHTML += '<br><small class="note">ช่วยโฟกัสในห้องนี้อย่างน้อย 5 นาที เพื่อรับของรางวัลด้วยนะ</small>' }
  }
}
$('#rgSet').onclick = e => { const b = e.target.closest('[data-g]'); if (b) setGoal(+b.dataset.g) };
setInterval(() => { if (!$('#app').hidden) renderGoal() }, 5000);

// ---------- โหมดห้องสมุด ----------
function applyLib() {
  const b = $('#libBtn'); if (!b) return;
  b.setAttribute('aria-pressed', LIB.on); b.textContent = LIB.on ? '🤫 ห้องสมุด: เปิด' : '📚 โหมดห้องสมุด';
  $('#csend').hidden = LIB.on; $('#quick').hidden = LIB.on; $('#stk').hidden = !LIB.on;
  $('#chatHint').textContent = LIB.on ? 'ห้องเงียบ · ส่งได้แค่สติกเกอร์' : 'ข้อความจะลอยเหนือหัวด้วย';
  document.body.classList.toggle('libmode', LIB.on);
}
$('#stk').innerHTML = STICKERS.map(s => `<button type="button" aria-label="ส่งสติกเกอร์ ${s}">${s}</button>`).join('');
$('#stk').onclick = e => { const b = e.target.closest('button'); if (b) sendChat(b.textContent, 's') };
$('#libBtn').onclick = () => {
  rgLoad(); LIB = { on: !LIB.on, t: Date.now() }; LS.set('lib.' + (roomCode || '-'), LIB); applyLib(); pushPresence();
  addChat({ sys: 1, t: Date.now(), x: LIB.on ? 'คุณเปิดโหมดห้องสมุด 🤫 ทุกคนในห้องจะส่งได้แค่สติกเกอร์' : 'คุณปิดโหมดห้องสมุดแล้ว' });
};
