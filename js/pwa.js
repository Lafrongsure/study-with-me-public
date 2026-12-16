/* pwa.js — ติดตั้งเป็นแอปบนมือถือ/คอม และแจ้งเตือนตอนหมดเวลาหรือเพื่อนชวน
   ทำงานเฉพาะบนเว็บจริง (https) ส่วนบน claude.ai จะไม่มีปุ่มพวกนี้ */
const PWA_OK = 'serviceWorker' in navigator && location.protocol === 'https:' && !!window.FIREBASE_CONFIG;
let swReg = null, installEvt = null;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function notifyMe(title, body, hash) {
  if (!PWA_OK || !LS.get('notifOn', false) || !('Notification' in window) || Notification.permission !== 'granted') return;
  if (!document.hidden) return; // เปิดหน้าแอปอยู่แล้ว ใช้ toast ในแอปพอ
  const opt = { body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'swm-' + title, data: { url: location.pathname + (hash || ''), hash: hash || '' } };
  try { if (swReg) swReg.showNotification(title, opt); else new Notification(title, opt) } catch (e) { }
}
async function askNotify() {
  if (!PWA_OK || !('Notification' in window)) { if (isIOS && !standalone()) toast('บน iPhone ต้องติดตั้งเป็นแอปก่อน (แชร์ → เพิ่มไปยังหน้าจอโฮม) ถึงจะแจ้งเตือนได้'); return false }
  if (Notification.permission === 'granted') { LS.set('notifOn', true); syncNotifBox(); return true }
  if (Notification.permission === 'denied') { toast('เบราว์เซอร์บล็อกการแจ้งเตือนไว้ เปิดได้ในการตั้งค่าของเว็บไซต์'); LS.set('notifOn', false); syncNotifBox(); return false }
  const r = await Notification.requestPermission(); LS.set('notifOn', r === 'granted'); syncNotifBox();
  if (r === 'granted') toast('เปิดแจ้งเตือนแล้ว 🔔'); return r === 'granted';
}
function syncNotifBox() { const b = $('#notifOn'); if (b) b.checked = !!LS.get('notifOn', false) && 'Notification' in window && Notification.permission === 'granted' }
if (PWA_OK) {
  document.querySelectorAll('.pwaopt').forEach(el => el.hidden = false); syncNotifBox();
  $('#notifOn').onchange = e => { if (e.target.checked) askNotify(); else LS.set('notifOn', false) };
  navigator.serviceWorker.register('sw.js').then(r => { swReg = r }).catch(e => console.warn('sw', e));
  navigator.serviceWorker.addEventListener('message', e => { const h = e.data && e.data.hash; if (h && h !== location.hash) location.hash = h });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e });
  addEventListener('appinstalled', () => { installEvt = null; $('#installBtn').hidden = true; toast('ติดตั้งแอปแล้ว เปิดจากหน้าจอโฮมได้เลย') });
  if (standalone()) $('#installBtn').hidden = true;
  $('#installBtn').onclick = async () => {
    if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice; installEvt = null; if (r.outcome === 'accepted') $('#installBtn').hidden = true; return }
    toast(isIOS ? 'บน iPhone/iPad: เปิดใน Safari → กดปุ่มแชร์ ⬆️ → “เพิ่มไปยังหน้าจอโฮม”' : 'กดไอคอนติดตั้ง ⊕ ที่แถบที่อยู่ของเบราว์เซอร์ หรือเมนู ⋮ → “ติดตั้งแอป”');
  };
  // แจ้งเตือนตอนหมดเวลา ถ้าสลับไปทำอย่างอื่นอยู่
  const _complete = complete;
  complete = function () { const m = T.mode; _complete(); if (m === 'focus') notifyMe('ครบรอบโฟกัสแล้ว 🎉', 'พักสายตาสักหน่อยนะ'); else notifyMe('หมดเวลาพักแล้ว', 'กลับมาโฟกัสกันต่อ 📚') };
}
