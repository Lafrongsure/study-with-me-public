/* core/utils.js — ตัวช่วยทั่วไป: เลือก element, จำข้อมูลในเครื่อง (LS), จัดรูปแบบเวลา, toast และหัวใจลอย */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k,d){try{const v=localStorage.getItem('swm.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('swm.'+k,JSON.stringify(v))}catch(e){}if(window.onLSSet)window.onLSSet(k,v)}};
const dkey=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const fmt=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const MODE={focus:'โฟกัส',short:'พักสั้น',long:'พักยาว',free:'จับเวลา'};
const isFoc=m=>m==='focus'||m==='free';
const fmtT=x=>{x=Math.max(0,Math.floor(x));const h=Math.floor(x/3600),m=Math.floor(x%3600/60),s2=x%60;return(h?h+':'+String(m).padStart(2,'0'):String(m).padStart(2,'0'))+':'+String(s2).padStart(2,'0')};
/* ---------- toast + hearts ---------- */
let tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),3200)}
function hearts(el){const r=el?el.getBoundingClientRect():{left:innerWidth/2-40,width:80,top:innerHeight/2};
  for(let i=0;i<7;i++){const h=document.createElement('div');h.className='heart';h.style.left=(r.left+Math.random()*r.width-10)+'px';h.style.top=(r.top)+'px';h.style.animationDelay=(i*0.14)+'s';h.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.6 4.5c2.2 0 3.6 1.3 5.4 3.3 1.8-2 3.2-3.3 5.4-3.3 3.6 0 5.7 3.9 4.2 7.3C19.5 16.4 12 21 12 21z" fill="#ee8f6f"/></svg>';document.body.appendChild(h);setTimeout(()=>h.remove(),3000)}}
