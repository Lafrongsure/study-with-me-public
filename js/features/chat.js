/* features/chat.js — แชทในห้อง (แบบ LINE Play) */
/* ---------- room ---------- */
/* ---------- chat ---------- */
let myMsgs=[],CHAT=[],lastSend=0,roomAt=0;
const seenMsg=new Set();
const STICKERS=['👍','💪','☕','😴','🔥','🎉','💕','📚','🙏','🥳'];
const libOn=()=>typeof LIB!=='undefined'&&LIB.on,libSince=()=>typeof LIB!=='undefined'?LIB.t:0;
const QUICK=['สู้ๆ นะ','พักกันไหม','เก่งมาก!','ง่วงแล้ว','ไปกินข้าวแป๊บ','กลับมาแล้ว','ขอบคุณนะ'];
function cleanTxt(t){return String(t||'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,120)}
function sayOf(list){if(!Array.isArray(list)||!list.length)return'';const m=list[list.length-1];return m&&typeof m.t==='number'&&Date.now()-m.t<7000?cleanTxt(m.x):''}
function addChat(m){CHAT.push(m);CHAT.sort((a,b)=>a.t-b.t);if(CHAT.length>150)CHAT=CHAT.slice(-150);renderChat()}
function renderChat(){const box=$('#clog'),atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<40;
  box.innerHTML=CHAT.length?CHAT.map(m=>{if(m.sys)return `<div class="msg sys"><span class="mb">${esc(m.x)}</span></div>`;const d=new Date(m.t),tm=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
    return `<div class="msg ${m.mine?'mine':''}"><span class="mav">${m.mine?'':plush(m.animal,'open',false,false,m.fit)}</span><span class="mb"><span class="mn">${m.mine?'คุณ':esc(m.name)} · ${tm}</span><span class="mt${m.k==='s'?' stk':''}">${esc(m.x)}</span></span></div>`}).join(''):'<div class="msg sys"><span class="mb">ยังไม่มีข้อความ ทักเพื่อนก่อนเลย</span></div>';
  if(atEnd||CHAT.length&&CHAT[CHAT.length-1].mine)box.scrollTop=box.scrollHeight}
function sendChat(t,k){t=cleanTxt(t);if(!t)return;if(!k&&libOn()){toast('โหมดห้องสมุดเปิดอยู่ ส่งได้แค่สติกเกอร์นะ');return}const now=Date.now();if(now-lastSend<700){toast('ส่งช้าลงหน่อยนะ');return}lastSend=now;
  const m={i:now.toString(36)+Math.random().toString(36).slice(2,5),t:now,x:t};if(k)m.k=k;myMsgs=[...myMsgs,m].slice(-3);addChat({...m,mine:true});pushPresence();
  if(!R)toast('ยังไม่ได้เชื่อมต่อห้อง เพื่อนจะยังไม่เห็นข้อความ')}
$('#quick').innerHTML=QUICK.map(q=>`<button type="button">${q}</button>`).join('');
$('#quick').onclick=e=>{const b=e.target.closest('button');if(b)sendChat(b.textContent)};
$('#csend').onsubmit=e=>{e.preventDefault();sendChat($('#cin').value);$('#cin').value=''};
function readMsgs(p,announce){const pr=p.presence||{};if(!Array.isArray(pr.msgs))return;for(const m of pr.msgs.slice(-3)){if(!m||typeof m.i!=='string'||typeof m.t!=='number')continue;const key=p.peer+'|'+m.i;if(seenMsg.has(key))continue;seenMsg.add(key);
  const x=cleanTxt(m.x);if(!x||m.t<roomAt-1500)continue;const k=m.k==='s'&&STICKERS.includes(x)?'s':'';if(!k&&libOn()&&m.t>libSince())continue;addChat({t:Math.min(m.t,Date.now()),x,k,name:pname(p),animal:ANIMALS[pr.animal]?pr.animal:'chick',fit:cleanFit(pr.fit),peer:p.peer})}}
renderChat();
