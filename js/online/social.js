/* online/social.js — ระบบเพื่อน: รหัสเพื่อน ลิงก์เพิ่มเพื่อน แอดจากคนในห้อง สถานะออนไลน์ ชวนเข้าห้อง ส่งกำลังใจ
   ใช้ได้เฉพาะเวอร์ชันที่มี Firebase (window.FRIENDS) — บน claude.ai ปุ่มเพื่อนจะถูกซ่อนไว้ */
const FR = () => window.FRIENDS && window.FRIENDS.ready() ? window.FRIENDS : null;
const fmtCode = c => c ? c.slice(0, 3) + '-' + c.slice(3) : '…';
function weekMinutes() { const since = Date.now() - 7 * 864e5; let m = 0; for (const s of (LOG || [])) if (s.s >= since) m += +s.m || 0; return m }
function agoTxt(t) { if (!t) return ''; const m = (Date.now() - t) / 60000; return m < 2 ? 'เมื่อกี้' : m < 60 ? `${Math.round(m)} นาทีที่แล้ว` : m < 1440 ? `${Math.round(m / 60)} ชม.ที่แล้ว` : `${Math.round(m / 1440)} วันที่แล้ว` }
const hrsTxt = m => m < 60 ? `${Math.round(m)} นาที` : `${(m / 60).toFixed(m < 600 ? 1 : 0)} ชม.`;

// ---------- สถานะของฉัน (ส่งให้เพื่อนเห็น) ----------
function syncMine() {
  const F = FR(); if (!F) return;
  F.setProfile({ nick: nick || 'เพื่อน', animal });
  const inRoom = !$('#app').hidden && R && roomCode;
  F.setStatus({ room: inRoom ? roomCode : '', focus: !!(T.running && (T.mode === 'focus' || T.mode === 'free')), wk: weekMinutes() });
}
setInterval(syncMine, 8000); document.addEventListener('visibilitychange', () => { if (!document.hidden) syncMine() });

// ---------- หน้าต่างรายชื่อเพื่อน ----------
function friendStatus(f) {
  const st = f.st || {}; if (!st.on) return { on: false, txt: st.t ? `ออฟไลน์ · ${agoTxt(st.t)}` : 'ออฟไลน์' };
  if (st.room) return { on: true, room: st.room, txt: `${st.focus ? 'กำลังโฟกัส' : 'ออนไลน์'} · ห้อง ${st.room}` };
  return { on: true, txt: 'ออนไลน์ · ยังไม่ได้เข้าห้อง' };
}
function renderFriends() {
  const F = FR(), dlg = $('#frDlg');
  const list = F ? F.list() : [], inc = list.filter(f => f.s === 'in'), out = list.filter(f => f.s === 'out'), ok = list.filter(f => f.s === 'ok');
  for (const id of ['#frBadge', '#frBadgeW']) { const badge = $(id); badge.textContent = inc.length || ''; badge.hidden = !inc.length }
  if (dlg.hidden) return;
  $('#frCode').textContent = F ? fmtCode(F.code()) : '…';
  const av = f => { const p = f.p || {}; return `<span class="frav">${plush(ANIMALS[p.animal] ? p.animal : 'chick', 'open', false, false, {})}</span>` };
  const nm = f => esc((f.p && f.p.nick) || 'เพื่อน');
  let h = '';
  if (inc.length) h += `<h3>คำขอเป็นเพื่อน <span class="pill">${inc.length}</span></h3>` + inc.map(f => `<div class="frrow">${av(f)}<div class="frtx"><b>${nm(f)}</b><small>อยากเป็นเพื่อนกับคุณ</small></div><div class="fracts"><button class="btn sm pri" data-fa="${f.fid}">รับเป็นเพื่อน</button><button class="btn sm" data-fx="${f.fid}">ไม่รับ</button></div></div>`).join('');
  const inRoom = !$('#app').hidden && R && roomCode;
  if (ok.length) {
    const me = { fid: '', p: { nick: nick || 'ฉัน', animal }, st: { wk: weekMinutes() }, me: true };
    const rk = [me, ...ok].sort((a, b) => ((b.st || {}).wk || 0) - ((a.st || {}).wk || 0)).slice(0, 10), top = Math.max(1, ...rk.map(f => (f.st || {}).wk || 0));
    h += `<h3>🏆 อันดับโฟกัส 7 วันล่าสุด</h3><ol class="frrank">` + rk.map((f, i) => { const w = (f.st || {}).wk || 0; return `<li class="${f.me ? 'me' : ''}"><span class="rkn">${['🥇', '🥈', '🥉'][i] || i + 1}</span>${av(f)}<span class="rkb"><b>${nm(f)}${f.me ? ' <em>คุณ</em>' : ''}</b><span class="rkbar"><i style="width:${(w / top * 100).toFixed(1)}%"></i></span></span><span class="rkv">${hrsTxt(w)}</span></li>` }).join('') + `</ol>`;
  }
  h += `<h3>เพื่อนของฉัน <span class="pill">${ok.length}</span></h3>`;
  if (!ok.length) h += `<p class="note">ยังไม่มีเพื่อน ส่งรหัสหรือลิงก์ด้านบนให้เพื่อน หรือกด “+ แอดเพื่อน” ที่ชื่อคนในห้อง</p>`;
  const sorted = ok.map(f => ({ f, s: friendStatus(f) })).sort((a, b) => (b.s.on - a.s.on) || ((b.f.st || {}).wk || 0) - ((a.f.st || {}).wk || 0));
  h += sorted.map(({ f, s }) => `<div class="frrow${s.on ? ' on' : ''}">${av(f)}<div class="frtx"><b>${nm(f)} <i class="dot" aria-hidden="true"></i></b><small>${esc(s.txt)}</small><small class="wk">โฟกัส 7 วัน: ${hrsTxt((f.st || {}).wk || 0)}</small></div>
    <div class="fracts">${s.room && s.room !== roomCode ? `<button class="btn sm pri" data-fj="${esc(s.room)}">เข้าห้องเพื่อน</button>` : s.room && s.room === roomCode && inRoom ? `<span class="note">อยู่ห้องเดียวกัน</span>` : ''}
    ${inRoom && s.on && s.room !== roomCode ? `<button class="btn sm" data-fi="${f.fid}">ชวนเข้าห้อง</button>` : ''}
    <button class="btn sm" data-fc="${f.fid}" title="ส่งกำลังใจ">💕</button><button class="btn sm ghost" data-fr="${f.fid}" title="ลบเพื่อน" aria-label="ลบเพื่อน">✕</button></div></div>`).join('');
  if (out.length) h += `<h3>รอเพื่อนตอบรับ</h3>` + out.map(f => `<div class="frrow">${av(f)}<div class="frtx"><b>${nm(f)}</b><small>ส่งคำขอแล้ว</small></div><div class="fracts"><button class="btn sm ghost" data-fx="${f.fid}">ยกเลิก</button></div></div>`).join('');
  h += `<label class="frnt"><input type="checkbox" id="frNotify" ${LS.get('frNotify', true) ? 'checked' : ''}> แจ้งเตือนเมื่อเพื่อนเริ่มโฟกัส</label>`;
  $('#frList').innerHTML = h;
}
function openFriends() { if (!FR()) { toast('ระบบเพื่อนยังเชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง'); return } syncMine(); $('#frDlg').hidden = false; renderFriends(); $('#frAddIn').focus() }
const closeFriends = () => { $('#frDlg').hidden = true };
$('#frBtn').onclick = openFriends; $('#frBtnW').onclick = openFriends; $('#frClose').onclick = closeFriends;
$('#frDlg').addEventListener('click', e => { if (e.target.id === 'frDlg') closeFriends() });
$('#frDlg').addEventListener('keydown', e => { if (e.key === 'Escape') closeFriends() });
async function copyTxt(t, ok) { try { await navigator.clipboard.writeText(t); toast(ok) } catch (e) { prompt('คัดลอกข้อความนี้', t) } }
$('#frCopyCode').onclick = () => { const F = FR(); if (F) copyTxt(fmtCode(F.code()), 'คัดลอกรหัสเพื่อนแล้ว') };
$('#frCopyLink').onclick = () => { const F = FR(); if (F) copyTxt(`มาเป็นเพื่อนกันใน Study with me นะ กดลิงก์นี้ได้เลย ${F.link()}`, 'คัดลอกลิงก์เพิ่มเพื่อนแล้ว ส่งให้เพื่อนทาง LINE ได้เลย') };
$('#frAddForm').onsubmit = async e => {
  e.preventDefault(); const F = FR(), v = $('#frAddIn').value.trim(); if (!F || !v) return;
  try { const r = await F.requestCode(v); $('#frAddIn').value = ''; toast(r === 'ok' ? 'เป็นเพื่อนกันแล้ว!' : 'ส่งคำขอแล้ว รอเพื่อนกดรับนะ') }
  catch (err) { toast((err && err.message) || 'ส่งคำขอไม่สำเร็จ') }
};
async function goRoom(room) {
  closeFriends();
  if (!$('#app').hidden) { joinRoom(room); return }
  if (!nick && !$('#nickIn').value.trim()) { toast('ตั้งชื่อก่อนแล้วกดเข้าห้องเพื่อนนะ'); $('#nickIn').focus(); return }
  $('#rmode [data-r="join"]').click(); $('#codeIn').value = room; $('#codeIn').dispatchEvent(new Event('input', { bubbles: true })); $('#joinForm').requestSubmit();
}
$('#frList').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return; const F = FR(); if (!F) return; const d = b.dataset;
  try {
    if (d.fa) { await F.accept(d.fa); toast(`เป็นเพื่อนกับ ${F.nameOf(d.fa)} แล้ว`) }
    else if (d.fx) { await F.remove(d.fx) }
    else if (d.fj) { goRoom(d.fj) }
    else if (d.fi) { await F.invite(d.fi, roomCode); toast(`ส่งคำชวนให้ ${F.nameOf(d.fi)} แล้ว`) }
    else if (d.fc) { await F.cheer(d.fc, '💕'); toast(`ส่งกำลังใจให้ ${F.nameOf(d.fc)} แล้ว`); hearts(b) }
    else if (d.fr) { if (confirm(`ลบ ${F.nameOf(d.fr)} ออกจากรายชื่อเพื่อนไหม?`)) await F.remove(d.fr) }
  } catch (err) { toast('ทำไม่สำเร็จ ลองใหม่อีกครั้ง'); console.warn(err) }
};

// ---------- ปุ่ม "+ แอดเพื่อน" ที่คนในห้อง ----------
const _renderList = renderList;
renderList = function () {
  try { _renderList() } finally { addFriendBtns(); syncMine() }
};
function addFriendBtnsFresh() { document.querySelectorAll('#friends [data-addf]').forEach(b => b.remove()); addFriendBtns() }
function addFriendBtns() {
  const F = FR(); if (!F) return;
  for (const el of document.querySelectorAll('#friends [data-cheer]')) {
    const peer = el.dataset.cheer, p = peers.find(x => x.peer === peer); const by = p && p.by; if (!by || by === F.me()) continue;
    const st = F.stateOf(by); const box = el.parentElement; if (box.querySelector('[data-addf]')) continue;
    const btn = document.createElement('button'); btn.className = 'btn sm'; btn.dataset.addf = by;
    btn.textContent = st === 'ok' ? '✓ เพื่อนกัน' : st === 'out' ? 'ส่งคำขอแล้ว' : st === 'in' ? 'รับเป็นเพื่อน' : '+ แอดเพื่อน'; btn.disabled = st === 'ok' || st === 'out'; box.prepend(btn);
  }
}
$('#friends').addEventListener('click', async e => {
  const b = e.target.closest('[data-addf]'); if (!b) return; e.stopPropagation(); const F = FR(); if (!F) return;
  try { const r = await F.request(b.dataset.addf); toast(r === 'ok' ? 'เป็นเพื่อนกันแล้ว!' : 'ส่งคำขอเป็นเพื่อนแล้ว'); renderList() } catch (err) { toast((err && err.message) || 'ส่งคำขอไม่สำเร็จ') }
}, true);

// ---------- คำชวน / กำลังใจ ที่เพื่อนส่งมา ----------
let invT = 0;
function showInvite(fid, room) {
  const F = FR(); if (!F || !room || (room === roomCode && R)) return;
  const box = $('#frInv'); box.querySelector('p').innerHTML = `💌 <b>${esc(F.nameOf(fid))}</b> ชวนคุณเข้าห้อง <span class="hand">${esc(room)}</span>`; $('#frInvGo').hidden = false; $('#frInvGo').textContent = 'เข้าเลย';
  if (typeof notifyMe === 'function') notifyMe(`${F.nameOf(fid)} ชวนคุณเข้าห้อง`, `ห้อง ${room}`, '#' + room); box.dataset.room = room; box.hidden = false; try { chime && chime() } catch (e) { }
  clearTimeout(invT); invT = setTimeout(() => { box.hidden = true }, 30000);
}
$('#frInvGo').onclick = () => { const r = $('#frInv').dataset.room; $('#frInv').hidden = true; if (r) goRoom(r) };
$('#frInvNo').onclick = () => { $('#frInv').hidden = true };

$('#frList').addEventListener('change', e => { if (e.target.id === 'frNotify') { LS.set('frNotify', e.target.checked); if (e.target.checked && typeof askNotify === 'function') askNotify() } });
const lastFocusPing = {};
function onFriendFocus(fid, st) {
  if (!LS.get('frNotify', true)) return; const F = FR(); if (!F) return;
  if (Date.now() - (lastFocusPing[fid] || 0) < 15 * 60000) return; lastFocusPing[fid] = Date.now();
  const inMine = R && roomCode && st.room === roomCode, name = F.nameOf(fid);
  if (inMine) return; // อยู่ห้องเดียวกันอยู่แล้ว เห็นกันในฉาก
  const box = $('#frInv'); box.querySelector('p').innerHTML = `📖 <b>${esc(name)}</b> เริ่มโฟกัสแล้ว${st.room ? ` ที่ห้อง <span class="hand">${esc(st.room)}</span> ไปอ่านด้วยกันไหม` : ''}`;
  box.dataset.room = st.room || ''; $('#frInvGo').hidden = !st.room; $('#frInvGo').textContent = 'ไปอ่านด้วย'; $('#frInvNo').textContent = 'ไว้ก่อน'; box.hidden = false;
  clearTimeout(invT); invT = setTimeout(() => { box.hidden = true }, 20000);
  if (typeof notifyMe === 'function') notifyMe(`${name} เริ่มโฟกัสแล้ว`, st.room ? `กำลังอ่านที่ห้อง ${st.room} ไปอ่านด้วยกันไหม` : 'ไปอ่านหนังสือด้วยกันไหม', st.room ? '#' + st.room : '');
}
// ---------- ลิงก์เพิ่มเพื่อน (?f=รหัส&k=กุญแจ) ----------
let pendingLink = (() => { const q = new URLSearchParams(location.search); const f = q.get('f'), k = q.get('k'); return f && k ? { f, k } : null })();
async function useLink() {
  const F = FR(); if (!F || !pendingLink) return; const L = pendingLink; pendingLink = null;
  history.replaceState(null, '', location.pathname + location.hash);
  try { const r = await F.addByLink(L.f, L.k); setTimeout(() => toast(r.state === 'already' ? `เป็นเพื่อนกับ ${F.nameOf(r.fid)} อยู่แล้ว` : `เป็นเพื่อนกับ ${F.nameOf(r.fid)} แล้ว! 🎉`), 1200) }
  catch (err) { toast((err && err.message) || 'ลิงก์เพิ่มเพื่อนใช้ไม่ได้') }
}

// ---------- เริ่มทำงานเมื่อ Firebase พร้อม ----------
function socialInit() {
  if (!window.FRIENDS) return; $('#frBtn').hidden = false; $('#frBtnW').hidden = false;
  window.FRIENDS.onInvite = showInvite; window.FRIENDS.onFriendFocus = onFriendFocus;
  window.FRIENDS.onCheer = (fid, e) => { toast(`${e || '💕'} ${FR() ? FR().nameOf(fid) : 'เพื่อน'} ส่งกำลังใจให้คุณ`); const el = actorEl && actorEl('me'); if (el) hearts(el) };
  let rq = 0; window.FRIENDS.subscribe(() => { if (rq) return; rq = requestAnimationFrame(() => { rq = 0; renderFriends(); if (FR()) { syncMine(); useLink() } if (R) addFriendBtnsFresh() }) });
}
socialInit();
