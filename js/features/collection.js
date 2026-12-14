/* features/collection.js — สะสมเวลาโฟกัสเพื่อปลดล็อกสัตว์ใหม่ */
// สัตว์ 8 ตัวแรกเปิดให้ใช้ตั้งแต่เริ่ม ตัวที่เหลือปลดล็อกตามชั่วโมงโฟกัสสะสม
const STARTERS = ['chick', 'cat', 'fox', 'bunny', 'bear', 'panda', 'penguin', 'duck'];
const UNLOCK = { hamster: 3, frog: 8, koala: 15, deer: 25, otter: 40, axolotl: 55, redpanda: 75, unicorn: 100 };
const UNLOCK_BLURB = {
  hamster: 'แก้มป่องตุ้ยนุ้ย ชอบเก็บขนมไว้ในแก้ม', frog: 'กระโดดเก่ง ชอบนั่งเล่นริมสระ', koala: 'ง่วงทั้งวัน แต่อ่านหนังสือเป็นเพื่อนได้นาน',
  deer: 'เขากวางเล็กๆ น่ารัก ขี้อายนิดหน่อย', otter: 'ชอบจับมือเพื่อนตอนนอน', axolotl: 'ยิ้มตลอดเวลา เหงือกฟูเป็นพู่',
  redpanda: 'หางฟูลายทาง ชอบปีนที่สูง', unicorn: 'ตัวในตำนาน สำหรับคนที่โฟกัสครบ 100 ชั่วโมง'
};
function focusMinutes() {
  let a = 0, b = 0;
  for (const v of Object.values(stats || {})) a += +v.min || 0;
  for (const s of (LOG || [])) b += +s.m || 0;
  return Math.max(a, b);
}
const isUnlocked = k => STARTERS.includes(k) || (UNLOCK[k] != null && focusMinutes() >= UNLOCK[k] * 60);
const unlockedList = () => Object.keys(ANIMALS).filter(isUnlocked);
function nextUnlock() {
  const m = focusMinutes();
  for (const [k, h] of Object.entries(UNLOCK)) if (m < h * 60) return { k, h, left: h * 60 - m, prev: Object.entries(UNLOCK).reduce((p, [, hh]) => hh < h ? hh : p, 0) };
  return null;
}
const fmtH = m => { const h = m / 60; return h < 1 ? `${Math.round(m)} นาที` : `${h < 10 ? h.toFixed(1).replace(/\.0$/, '') : Math.round(h)} ชม.` };
function unlockLine() {
  const n = nextUnlock(), got = unlockedList().length, all = Object.keys(ANIMALS).length;
  if (!n) return { text: `ปลดล็อกครบทั้ง ${all} ตัวแล้ว เก่งมาก!`, pct: 100, got, all };
  const m = focusMinutes(), pct = Math.min(100, Math.max(0, (m - n.prev * 60) / ((n.h - n.prev) * 60) * 100));
  return { text: `โฟกัสสะสม ${fmtH(m)} · อีก ${fmtH(n.left)} ปลดล็อก${ANIMALS[n.k]}`, pct, got, all, next: n.k };
}
// โชว์หน้าต่างฉลองเมื่อปลดล็อกตัวใหม่ (ทีละตัว)
let unlockQueue = [];
function checkUnlocks(celebrate) {
  const seen = new Set(LS.get('unlockSeen', [])), fresh = Object.keys(UNLOCK).filter(k => isUnlocked(k) && !seen.has(k));
  if (!fresh.length) return;
  fresh.forEach(k => seen.add(k)); LS.set('unlockSeen', [...seen]);
  const room = LS.get('lounge', null); if (room) { for (const k of fresh) if (!room.includes(k) && room.length < LOUNGE_MAX) room.push(k); LS.set('lounge', room) }
  if (celebrate) { unlockQueue.push(...fresh); if ($('#unlockDlg').hidden) showUnlock() }
  if (typeof renderPick === 'function' && !$('#welcome').hidden) renderPick();
  if (typeof renderLoungeList === 'function' && loungeOpen) renderLoungeList();
}
function showUnlock() {
  const k = unlockQueue.shift(); if (!k) return;
  const d = $('#unlockDlg'); $('#ulPlush').innerHTML = plush(k, 'wave', false, false, {}); $('#ulT').textContent = ANIMALS[k];
  $('#ulD').textContent = `${UNLOCK_BLURB[k] || ''} · โฟกัสสะสมครบ ${UNLOCK[k]} ชั่วโมง`;
  $('#ulConf').innerHTML = [...Array(26)].map((_, i) => `<i style="left:${Math.random() * 100}%;--d:${(1.6 + Math.random() * 1.4).toFixed(2)}s;--dl:${(Math.random() * .6).toFixed(2)}s;background:${['#e8736a', '#ffd65a', '#7fd0f0', '#9be08a', '#b58bd1', '#f4a3c0'][i % 6]}"></i>`).join('');
  d.hidden = false; d.dataset.k = k; $('#ulGo').focus(); try { chime && chime() } catch (e) { }
}
$('#ulClose').onclick = () => { $('#unlockDlg').hidden = true; showUnlock() };
$('#ulUse').onclick = () => { const k = $('#unlockDlg').dataset.k; $('#unlockDlg').hidden = true; animal = k; LS.set('animal', k); pickA = k; pushPresence(); renderList(); toast(`เปลี่ยนเป็น${ANIMALS[k]}แล้ว`); showUnlock() };
$('#ulGo').onclick = () => { $('#unlockDlg').hidden = true; unlockQueue = []; openLounge() };
$('#unlockDlg').addEventListener('keydown', e => { if (e.key === 'Escape') $('#ulClose').click() });
