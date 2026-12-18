/* features/roomname.js — ตั้งชื่อห้อง ทุกคนในห้องเห็นชื่อเดียวกัน (ชื่อที่ตั้งล่าสุดชนะ) */
let rName='',rnT=0;
const RN_SUG=['ห้องสอบไฟนอล','แก๊งอ่านหนังสือ','ห้องปั่นงาน','ห้องติวเลข','ห้องเงียบๆ','ตี 2 ยังไม่นอน'];
const rnClean=t=>String(t||'').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,30);
function rnKey(){return 'rn.'+(roomCode||'')}
function loadRoomName(){const v=LS.get(rnKey(),null);rName=v&&typeof v.n==='string'?rnClean(v.n):'';rnT=v&&typeof v.t==='number'?v.t:0;renderRoomName()}
function saveRoomName(){LS.set(rnKey(),{n:rName,t:rnT})}
function roomNamePresence(){return rnT?{rn:rName,rnT}:{}}
function renderRoomName(){
  const t=$('#rnTxt');if(t)t.textContent=rName||'ตั้งชื่อห้อง';
  const c=$('#rnChip');if(c)c.classList.toggle('named',!!rName);
  const l=$('#rnLine');if(l){l.hidden=!rName;$('#rnLineTxt').textContent=rName}
  if(rName)document.title=rName+' · Study with me';else document.title='Study with me';
}
function setRoomName(n){n=rnClean(n);if(n===rName)return;rName=n;rnT=Date.now();saveRoomName();renderRoomName();if(typeof pushPresence==='function')pushPresence();
  if(typeof addChat==='function')addChat({sys:1,t:Date.now(),x:n?`${nick||'คุณ'} ตั้งชื่อห้องว่า “${n}”`:`${nick||'คุณ'} ลบชื่อห้องแล้ว`});
  toast(n?'ตั้งชื่อห้องแล้ว เพื่อนในห้องเห็นชื่อนี้ด้วย':'ลบชื่อห้องแล้ว')}
function onRoomName(ch){
  let best=null;
  for(const p of [...ch.joined,...ch.updated]){if(p.sameTab)continue;const pr=p.presence||{};
    if(typeof pr.rnT==='number'&&pr.rnT>rnT&&pr.rnT<=Date.now()+60000&&typeof pr.rn==='string'&&(!best||pr.rnT>best.pr.rnT))best={p,pr}}
  if(!best)return;
  const n=rnClean(best.pr.rn),was=rName;rName=n;rnT=best.pr.rnT;saveRoomName();renderRoomName();
  if(n!==was&&Date.now()-best.pr.rnT<30000){const who=pname(best.p);toast(n?`${who} ตั้งชื่อห้องว่า “${n}”`:`${who} ลบชื่อห้องแล้ว`);
    if(typeof addChat==='function')addChat({sys:1,t:Date.now(),x:n?`${who} ตั้งชื่อห้องว่า “${n}”`:`${who} ลบชื่อห้องแล้ว`})}
  if(typeof pushPresence==='function')pushPresence();
}
function openRoomName(anchor){
  const old=$('.rnpop');if(old){old.remove();return}
  const d=document.createElement('div');d.className='rnpop';d.setAttribute('role','dialog');d.setAttribute('aria-label','ตั้งชื่อห้อง');
  d.innerHTML=`<h3>🏠 ตั้งชื่อห้อง</h3><input id="rnIn" maxlength="30" placeholder="เช่น ห้องสอบไฟนอล" value="">
    <div class="sug">${RN_SUG.map(s=>`<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    <small>ทุกคนในห้อง #${esc(roomCode||'-')} จะเห็นชื่อนี้ ใครเปลี่ยนก็ได้</small>
    <div class="row">${rName?'<button class="btn" type="button" id="rnClr">ลบชื่อ</button>':''}<button class="btn" type="button" id="rnNo">ยกเลิก</button><button class="btn pri" type="button" id="rnOk">บันทึก</button></div>`;
  document.body.appendChild(d);
  const r=anchor.getBoundingClientRect(),w=d.offsetWidth;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=Math.min(innerHeight-d.offsetHeight-8,r.bottom+8)+'px';
  const inp=d.querySelector('#rnIn');inp.value=rName;inp.focus();inp.select();
  const close=()=>{d.remove();removeEventListener('pointerdown',out,true)},out=e=>{if(!d.contains(e.target)&&!anchor.contains(e.target))close()};
  setTimeout(()=>addEventListener('pointerdown',out,true));
  d.onclick=e=>{const s=e.target.closest('[data-s]');if(s){inp.value=s.dataset.s;inp.focus();return}
    if(e.target.id==='rnOk'){setRoomName(inp.value);close()}else if(e.target.id==='rnNo')close();else if(e.target.id==='rnClr'){setRoomName('');close()}};
  inp.onkeydown=e=>{if(e.key==='Enter'){setRoomName(inp.value);close()}else if(e.key==='Escape')close()};
}
$('#rnChip').onclick=e=>openRoomName(e.currentTarget);
$('#rnLine').onclick=e=>openRoomName(e.currentTarget);
loadRoomName();
