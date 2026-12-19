/* features/recap.js — สรุปการโฟกัสรายเดือนเป็นรูปขนาดสตอรี่ (1080×1920) บันทึกหรือแชร์ได้ */
const TH_MON = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
let rcY = new Date().getFullYear(), rcM = new Date().getMonth(), rcBlob = null;
function monthData(y, m) {
  const days = new Date(y, m + 1, 0).getDate(), fromLog = Array(days).fill(0), fromStats = Array(days).fill(0), ses = Array(days).fill(0), doneN = Array(days).fill(0), task = {};
  for (const s of (LOG || [])) { const d = new Date(s.s); if (d.getFullYear() !== y || d.getMonth() !== m) continue; fromLog[d.getDate() - 1] += +s.m || 0; if (s.done) doneN[d.getDate() - 1]++; if (s.t) task[s.t] = (task[s.t] || 0) + (+s.m || 0) }
  for (let i = 1; i <= days; i++) { const v = (stats || {})[`${y}-${m + 1}-${i}`]; if (v) { fromStats[i - 1] = +v.min || 0; ses[i - 1] = +v.ses || 0 } }
  const per = fromLog.map((v, i) => Math.max(v, fromStats[i])), total = per.reduce((a, b) => a + b, 0);
  let best = -1, streak = 0, run = 0; per.forEach((v, i) => { if (best < 0 || v > per[best]) best = i; run = v >= 1 ? run + 1 : 0; streak = Math.max(streak, run) });
  const top = Object.entries(task).sort((a, b) => b[1] - a[1])[0];
  return { days, per, total, sessions: ses.reduce((a, v, i) => a + Math.max(v, doneN[i]), 0), active: per.filter(v => v >= 1).length, best: per[best] > 0 ? best + 1 : 0, bestMin: per[best] || 0, streak, top: top && top[1] >= 5 ? top[0] : '' };
}
const hrs = m => m < 60 ? `${Math.round(m)} นาที` : `${(m / 60).toFixed(m < 600 ? 1 : 0).replace(/\.0$/, '')} ชม.`;
function svgImg(svg) { return new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) }) }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h) }
async function drawRecap(y, m) {
  const D = monthData(y, m), W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  try { await Promise.all([document.fonts.load('700 80px Mali'), document.fonts.load('500 40px Anuphan'), document.fonts.load('600 40px Anuphan')]) } catch (e) { }
  const ink = '#3b241e', mute = '#87665a', rose = '#bf5a3f', honey = '#f2b54a', card = '#fff6ee';
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#fbe9da'); g.addColorStop(1, '#f3cdb3'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.35)'; for (const [x, yy, r] of [[120, 160, 90], [960, 300, 140], [880, 1700, 160], [140, 1500, 110]]) { c.beginPath(); c.arc(x, yy, r, 0, 7); c.fill() }
  c.textAlign = 'center'; c.fillStyle = mute; c.font = '500 40px Anuphan, sans-serif'; c.fillText('สรุปการโฟกัสเดือน', W / 2, 150);
  c.fillStyle = ink; c.font = '700 92px Mali, sans-serif'; c.fillText(`${TH_MON[m]} ${y + 543}`, W / 2, 258);
  try { const im = await svgImg(plush(animal, D.total > 0 ? 'wave' : 'open', false, true, typeof festFit === 'function' ? festFit(fit) : fit)); c.drawImage(im, W / 2 - 200, 300, 400, 406) } catch (e) { }
  c.fillStyle = rose; c.font = '700 150px Mali, sans-serif'; c.fillText(D.total >= 60 ? (D.total / 60).toFixed(D.total < 6000 ? 1 : 0).replace(/\.0$/, '') : String(Math.round(D.total)), W / 2, 860);
  c.fillStyle = ink; c.font = '600 46px Anuphan, sans-serif'; c.fillText(D.total >= 60 ? 'ชั่วโมงที่โฟกัส' : 'นาทีที่โฟกัส', W / 2, 930);
  c.fillStyle = mute; c.font = '500 36px Anuphan, sans-serif'; c.fillText(`${nick || 'ฉัน'} · ${ANIMALS[animal] || ''}`, W / 2, 990);
  // KPI 3 ช่อง
  const k = [[String(D.sessions), 'รอบที่ทำครบ'], [String(D.active), 'วันที่โฟกัส'], [String(D.streak), 'วันติดกันสูงสุด']];
  k.forEach(([v, l], i) => { const x = 70 + i * 320; c.fillStyle = card; rr(c, x, 1040, 300, 190, 36); c.fill(); c.fillStyle = ink; c.font = '700 76px Mali, sans-serif'; c.fillText(v, x + 150, 1135); c.fillStyle = mute; c.font = '500 32px Anuphan, sans-serif'; c.fillText(l, x + 150, 1190) });
  // กราฟแท่งรายวัน (ชุดเดียว สีเดียว)
  c.fillStyle = card; rr(c, 70, 1270, 940, 400, 40); c.fill();
  c.textAlign = 'left'; c.fillStyle = ink; c.font = '600 36px Anuphan, sans-serif'; c.fillText('เวลาโฟกัสรายวัน', 110, 1330);
  const cx = 110, cw = 860, cy = 1610, ch = 230, mx = Math.max(30, ...D.per), bw = cw / D.days;
  c.strokeStyle = 'rgba(135,102,90,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy + 1); c.lineTo(cx + cw, cy + 1); c.stroke();
  D.per.forEach((v, i) => { if (v <= 0) return; const h = Math.max(6, v / mx * ch); c.fillStyle = i + 1 === D.best ? rose : honey; rr(c, cx + i * bw + bw * .16, cy - h, bw * .68, h, [Math.min(8, bw * .3), Math.min(8, bw * .3), 0, 0]); c.fill() });
  c.fillStyle = mute; c.font = '500 26px Anuphan, sans-serif'; c.textAlign = 'center';
  for (const d of [1, 10, 20, D.days]) c.fillText(String(d), cx + (d - .5) * bw, cy + 40);
  c.textAlign = 'center'; c.fillStyle = ink; c.font = '500 34px Anuphan, sans-serif';
  const lines = [];
  if (D.best) lines.push(`วันที่ขยันสุด: ${D.best} ${TH_MON[m]} (${hrs(D.bestMin)})`);
  if (D.top) lines.push(`งานที่ทุ่มเทที่สุด: ${D.top.slice(0, 26)}`);
  if (!D.total) lines.push('เดือนนี้ยังไม่ได้เริ่มโฟกัสเลย มาเริ่มกันนะ!');
  lines.forEach((t, i) => c.fillText(t, W / 2, 1730 + i * 50));
  c.fillStyle = mute; c.font = '600 30px Anuphan, sans-serif'; c.fillText('Study with me 🐥', W / 2, 1870);
  return new Promise(ok => cv.toBlob(b => ok(b), 'image/png'));
}
async function showRecap() {
  $('#rcMon').textContent = `${TH_MON[rcM]} ${rcY + 543}`; const now = new Date();
  $('#rcNext').disabled = rcY > now.getFullYear() || (rcY === now.getFullYear() && rcM >= now.getMonth());
  $('#rcImg').alt = `สรุปการโฟกัสเดือน${TH_MON[rcM]}`; rcBlob = await drawRecap(rcY, rcM);
  const old = $('#rcImg').src; $('#rcImg').src = URL.createObjectURL(rcBlob); if (old.startsWith('blob:')) URL.revokeObjectURL(old);
}
const rcName = () => `study-with-me-${rcY}-${String(rcM + 1).padStart(2, '0')}.png`;
$('#recapBtn').onclick = () => { const n = new Date(); rcY = n.getFullYear(); rcM = n.getMonth(); $('#rcDlg').hidden = false; showRecap() };
$('#rcClose').onclick = () => { $('#rcDlg').hidden = true };
$('#rcDlg').addEventListener('click', e => { if (e.target.id === 'rcDlg') $('#rcDlg').hidden = true });
$('#rcDlg').addEventListener('keydown', e => { if (e.key === 'Escape') $('#rcDlg').hidden = true });
$('#rcPrev').onclick = () => { if (--rcM < 0) { rcM = 11; rcY-- } showRecap() };
$('#rcNext').onclick = () => { if (++rcM > 11) { rcM = 0; rcY++ } showRecap() };
let dlNs = null; if (window.claude && window.claude.use) window.claude.use('downloads').then(n => { dlNs = n }).catch(() => { });
$('#rcSave').onclick = async () => {
  if (!rcBlob) return;
  if (dlNs) { try { await dlNs.save({ filename: rcName(), data: rcBlob }) } catch (e) { if (!e || e.code !== 'declined') toast('บันทึกรูปไม่สำเร็จ ลองใหม่อีกครั้ง') } return }
  const a = document.createElement('a'); a.href = URL.createObjectURL(rcBlob); a.download = rcName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000) };
$('#rcShare').onclick = async () => {
  if (!rcBlob) return; const f = new File([rcBlob], rcName(), { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'สรุปการโฟกัสเดือนนี้' }) } catch (e) { if (e && e.name !== 'AbortError') $('#rcSave').click() } }
  else { $('#rcSave').click(); if (!dlNs) toast('บันทึกรูปแล้ว เอาไปลงสตอรี่ได้เลย') }
};
