/* features/power.js — โหมดประหยัดแบต: ลดความละเอียดภาพ ปิดเงา และวาด 30 ภาพต่อวินาที
   "อัตโนมัติ" จะเปิดให้เองเมื่อเครื่องเริ่มกระตุก หรือแบตเหลือน้อยและไม่ได้ชาร์จ */
let powerMode = LS.get('power', 'auto'), autoLow = false, pwSum = 0, pwN = 0, pwT0 = 0, pwBad = 0, pwPrev = 0, batLow = false;
function applyPower() {
  const want = powerMode === 'low' || (powerMode === 'auto' && (autoLow || batLow));
  const sel = $('#powerSel'); if (sel) sel.value = powerMode;
  const note = $('#powerNote'); if (note) note.hidden = !(powerMode === 'auto' && want);
  if (want === LOWP) return; LOWP = want;
  if (renderer) {
    renderer.shadowMap.enabled = !LOWP; renderer.setPixelRatio(DPR()); lastSz = ''; fitCam();
    const fix = sc => sc && sc.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true) });
    fix(scene3);
  }
  document.body.classList.toggle('lowpower', LOWP);
}
// วัดความลื่นระหว่างใช้งาน (ข้ามตอนแท็บถูกซ่อน)
function powerSample(now) {
  if (document.hidden || powerMode !== 'auto' || autoLow) { pwPrev = now; return }
  const d = now - pwPrev; pwPrev = now; if (d <= 0 || d > 250) return;
  if (!pwT0) pwT0 = now; pwSum += d; pwN++;
  if (now - pwT0 > 4000) {
    const avg = pwSum / pwN; pwSum = 0; pwN = 0; pwT0 = now;
    pwBad = avg > 30 ? pwBad + 1 : 0; // ต่ำกว่า ~33 ภาพ/วินาที ติดกัน 3 ช่วง (12 วินาที)
    if (pwBad >= 3) { autoLow = true; applyPower(); toast('เครื่องเริ่มกระตุก เลยเปิดโหมดประหยัดแบตให้นะ 🔋 ปิดได้ที่ “คุณภาพภาพ” ในการ์ดเสียงบรรยากาศ') }
  }
}
if (navigator.getBattery) navigator.getBattery().then(b => { const up = () => { batLow = !b.charging && b.level <= .2; applyPower() }; b.addEventListener('levelchange', up); b.addEventListener('chargingchange', up); up() }).catch(() => { });
$('#powerSel').onchange = e => { powerMode = e.target.value; LS.set('power', powerMode); if (powerMode !== 'auto') autoLow = false; pwBad = 0; applyPower(); if (powerMode === 'low') toast('เปิดโหมดประหยัดแบตแล้ว ภาพจะเรียบขึ้นและไม่มีเงา') };
applyPower();
