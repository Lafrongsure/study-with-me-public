/* features/backup.js — สำรองข้อมูลทั้งหมดในเบราว์เซอร์เป็นไฟล์ .json และกู้คืนกลับมา */
const BK_SKIP=new Set(['tourDone']);
function bkCollect(){const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k||!k.startsWith('swm.'))continue;const kk=k.slice(4);if(BK_SKIP.has(kk))continue;data[kk]=localStorage.getItem(k)}return data}
function bkSummary(d){const g=(k,def)=>{try{return d[k]==null?def:JSON.parse(d[k])}catch(e){return def}};
  const st=g('stats',{}),log=g('log',[]),m1=Object.values(st).reduce((a,v)=>a+((v&&v.min)||0),0),m2=Array.isArray(log)?log.reduce((a,v)=>a+((v&&+v.m)||0),0):0,mins=Math.max(m1,m2);
  return `${Object.keys(d).length} รายการ · โฟกัสรวม ${Math.round(mins/6)/10} ชม. · ${Array.isArray(log)?log.length:0} ช่วงที่บันทึกไว้`}
async function bkExport(){
  const d=bkCollect(),n=new Date(),p=x=>String(x).padStart(2,'0');
  const name=`study-with-me-backup-${n.getFullYear()}-${p(n.getMonth()+1)}-${p(n.getDate())}.json`;
  const blob=new Blob([JSON.stringify({app:'study-with-me',v:1,at:n.toISOString(),nick:typeof nick==='string'?nick:'',data:d},null,1)],{type:'application/json'});
  if(typeof dlNs!=='undefined'&&dlNs){try{await dlNs.save({filename:name,data:blob});toast('บันทึกไฟล์สำรองแล้ว')}catch(e){if(!e||e.code!=='declined')toast('บันทึกไฟล์ไม่สำเร็จ ลองใหม่อีกครั้ง')}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('ดาวน์โหลดไฟล์สำรองแล้ว เก็บไว้ดีๆ นะ')}
function bkParse(txt){let j;try{j=JSON.parse(txt)}catch(e){return null}
  if(!j||j.app!=='study-with-me'||typeof j.data!=='object'||!j.data)return null;
  const out={};let size=0;for(const [k,v] of Object.entries(j.data)){if(!/^[\w.:-]{1,60}$/.test(k)||typeof v!=='string')continue;try{JSON.parse(v)}catch(e){continue}size+=v.length;if(size>4e6)return null;out[k]=v}
  return Object.keys(out).length?{at:j.at,nick:typeof j.nick==='string'?j.nick.slice(0,30):'',data:out}:null}
function bkApply(b){for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('swm.')&&!BK_SKIP.has(k.slice(4)))localStorage.removeItem(k)}
  for(const [k,v] of Object.entries(b.data)){try{localStorage.setItem('swm.'+k,v)}catch(e){}if(window.onLSSet)try{window.onLSSet(k,JSON.parse(v))}catch(e){}}
  toast('กู้คืนข้อมูลแล้ว กำลังโหลดใหม่…');setTimeout(()=>location.reload(),window.onLSSet?2600:700)}
function openBackup(anchor){
  const old=$('.bkpop');if(old){old.remove();return}
  const d=document.createElement('div');d.className='rnpop bkpop';d.setAttribute('role','dialog');d.setAttribute('aria-label','สำรองข้อมูล');
  d.innerHTML=`<h3>💾 สำรองข้อมูล</h3>
   <small>สถิติ งาน ชุดที่ปลดล็อก และการตั้งค่า เก็บไว้ในเบราว์เซอร์นี้เท่านั้น ถ้าล้างประวัติหรือเปลี่ยนเครื่องจะหาย ดาวน์โหลดเก็บไว้ก่อนนะ</small>
   <div class="tile bkn" style="padding:8px 10px;border-radius:12px;background:var(--soft);font-size:13px">${esc(bkSummary(bkCollect()))}</div>
   <div class="row"><button class="btn pri" type="button" id="bkOut">ดาวน์โหลดไฟล์สำรอง</button></div>
   <label class="btn" style="justify-content:center" for="bkFile">กู้คืนจากไฟล์…</label><input type="file" id="bkFile" accept=".json,application/json" hidden>
   <div id="bkAsk" hidden></div>`;
  document.body.appendChild(d);
  const r=anchor.getBoundingClientRect(),w=d.offsetWidth;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=Math.max(8,Math.min(innerHeight-d.offsetHeight-8,r.bottom+8))+'px';
  const close=()=>{d.remove();removeEventListener('pointerdown',out,true)},out=e=>{if(!d.contains(e.target)&&!anchor.contains(e.target))close()};
  setTimeout(()=>addEventListener('pointerdown',out,true));
  d.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  d.querySelector('#bkOut').onclick=()=>bkExport();d.querySelector('#bkOut').focus();
  d.querySelector('#bkFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
    if(f.size>5e6){toast('ไฟล์ใหญ่เกินไป');return}
    const b=bkParse(await f.text()),ask=d.querySelector('#bkAsk');
    if(!b){toast('ไฟล์นี้ไม่ใช่ไฟล์สำรองของ Study with me');return}
    const when=b.at?new Date(b.at).toLocaleString('th-TH',{dateStyle:'medium',timeStyle:'short'}):'ไม่ทราบเวลา';
    ask.hidden=false;ask.innerHTML=`<div class="tile" style="padding:10px 12px;border-radius:12px;background:light-dark(#fff3d6,#3b3320);font-size:13.5px;line-height:1.5">ไฟล์ของ <b>${esc(b.nick||'ไม่มีชื่อ')}</b> สำรองเมื่อ ${esc(when)}<br>${esc(bkSummary(b.data))}<br><b>ข้อมูลตอนนี้ในเบราว์เซอร์จะถูกแทนที่ทั้งหมด</b></div>
      <div class="row" style="margin-top:8px"><button class="btn" type="button" id="bkNo">ยกเลิก</button><button class="btn pri" type="button" id="bkYes">กู้คืนเลย</button></div>`;
    ask.querySelector('#bkNo').onclick=()=>{ask.hidden=true};ask.querySelector('#bkYes').onclick=()=>{close();bkApply(b)};ask.querySelector('#bkYes').focus()};
}
$('#bkBtn').onclick=e=>openBackup(e.currentTarget);
