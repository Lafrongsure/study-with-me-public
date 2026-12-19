/* features/monthcal.js — ปฏิทินเดือนนี้ (สีเข้มตามนาทีที่โฟกัส) + เมนูบนหัวเว็บ */
function renderCal(){
  const el=$('#mcal');if(!el)return;
  const now=new Date(),y=now.getFullYear(),m=now.getMonth(),first=new Date(y,m,1),nd=new Date(y,m+1,0).getDate();
  const lead=(first.getDay()+6)%7,today=now.getDate(),g=typeof goal==='number'?goal:120;
  const MTH=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
  let cells='',tot=0,act=0;
  for(let i=0;i<lead;i++)cells+='<span aria-hidden="true"></span>';
  for(let d=1;d<=nd;d++){const mn=d<=today?dayTot(sod(new Date(y,m,d).getTime())).min:0;tot+=mn;if(mn>0)act++;
    const lv=mn<=0?0:mn<g*.25?1:mn<g*.6?2:mn<g?3:4;
    cells+=`<span class="${lv?'l'+lv:''}${d===today?' td':''}${d>today?' fu':''}" title="${d} ${MTH[m]}: ${mn} นาที">${d}</span>`}
  let st=0;for(let i=0;i<400;i++){const t=new Date(y,m,today-i);const mn=dayTot(sod(t.getTime())).min;if(mn>0)st++;else if(i>0)break}
  el.innerHTML=`<div class="mh">${MTH[m]} <small>${act} วันที่อ่าน · ${Math.round(tot/6)/10} ชม.</small></div>
   <div class="g">${['จ','อ','พ','พฤ','ศ','ส','อา'].map(w=>`<b>${w}</b>`).join('')}${cells}</div>
   <div class="ft"><span>🔥 ต่อเนื่อง <b>${st}</b> วัน</span><span class="lg" aria-hidden="true">น้อย <i></i>${['#e3ebd2','#c7d8aa','#9fbd80','#6f8f57'].map(c=>`<i style="background:${c}"></i>`).join('')} มาก</span></div>`;
}
{const _rs=renderStats;renderStats=function(){_rs.apply(this,arguments);renderCal()}}
renderCal();
/* เมนูบนหัวเว็บ: ไฮไลต์ส่วนที่กำลังดู */
(()=>{const links=[...document.querySelectorAll('#topnav a[data-sec]')];if(!('IntersectionObserver' in window))return;
  const vis=new Map();const io=new IntersectionObserver(es=>{es.forEach(e=>vis.set(e.target.id,e.intersectionRatio));
    let best=null,br=0;for(const [id,r] of vis)if(r>br){br=r;best=id}
    if(best)links.forEach(a=>a.classList.toggle('on',a.dataset.sec===best))},{threshold:[0,.25,.5,.75,1]});
  links.forEach(a=>{const t=document.getElementById(a.dataset.sec);if(t)io.observe(t)});
  $('#topnav').addEventListener('click',e=>{const a=e.target.closest('a[data-sec]');if(!a)return;e.preventDefault();const t=document.getElementById(a.dataset.sec);if(t)t.scrollIntoView({block:'start'})});
})();
