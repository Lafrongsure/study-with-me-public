/* features/analytics.js — บันทึกเวลาและหน้าสถิติ/กราฟ */
/* ---------- stats ---------- */
function dayTot(t){let m=0,ses=0;if(typeof LOG!=='undefined')for(const x of LOG){if(x.e<t||x.s>=t+864e5)continue;hourSplit(x,(d,mm)=>{if(sod(d.getTime())===t)m+=mm});if(x.done&&sod(x.s)===t)ses++}const st=stats[dkey(new Date(t))]||{};return{min:Math.round(Math.max(m,st.min||0)),ses:Math.max(ses,st.ses||0)}}
function renderStats(){
  const t0=sod(Date.now()),s=dayTot(t0);$('#mins').textContent=s.min;$('#sess').textContent=s.ses;
  const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return d});
  const vals=days.map(d=>dayTot(sod(d.getTime())).min),mx=Math.max(60,...vals),wd=['อา','จ','อ','พ','พฤ','ศ','ส'];
  $('#week').innerHTML=days.map((d,i)=>`<div class="${i===6?'td':''}" title="${vals[i]} นาที"><i style="height:${Math.max(4,vals[i]/mx*80)}%"></i>${wd[d.getDay()]}</div>`).join('');
}
/* ---------- focus log + detailed analytics ---------- */
let LOG=LS.get('log',[]),segStart=0,anaRange=LS.get('anaRange',30),goal=LS.get('goal',120),anaSample=null;
function segBegin(){if(isFoc(T.mode)&&T.running&&!segStart)segStart=Date.now()}
function segEnd(done){if(!segStart)return;const e=Date.now(),m=(e-segStart)/60000;
  if(m>=.2){LOG.push({s:segStart,e,m:+m.toFixed(2),t:current().slice(0,40),sc:bg,len:T.mode==='free'?0:Math.round(T.dur/60),done:!!done});if(LOG.length>4000)LOG=LOG.slice(-4000);LS.set('log',LOG)}
  segStart=0;renderStats();renderAna();checkUnlocks(true)}
addEventListener('pagehide',()=>segEnd(false));
const DAY=864e5,sod=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
const fmtM=m=>{if(m>0&&m<.5)return'ไม่ถึง 1 นาที';m=Math.round(m);if(m<60)return m+' นาที';const h=Math.floor(m/60),r=m%60;return h+' ชม.'+(r?' '+r+' น.':'')};
const TH_D=['อา','จ','อ','พ','พฤ','ศ','ส'],TH_M=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const dLabel=t=>{const d=new Date(t);return d.getDate()+' '+TH_M[d.getMonth()]};
function hourSplit(seg,cb){let a=seg.s;const b=seg.e;while(a<b){const h=new Date(a);h.setMinutes(60,0,0);const n=Math.min(b,h.getTime());cb(new Date(a),(n-a)/60000);a=n}}
function sampleLog(){const out=[],now=Date.now(),tasks=['อ่านสรุปบทที่ 3','ทำแบบฝึกหัด','ทบทวนโน้ต','เขียนรายงาน','เตรียมสอบ'],scs=['library','cafe','bedroom','train','camping'];
  for(let d=75;d>=0;d--){if(Math.random()<.2)continue;const n=1+Math.random()*5|0;let h=9+Math.random()*4;for(let i=0;i<n;i++){const len=[25,25,45,50][Math.random()*4|0],done=Math.random()<.8,m=done?len:len*(.3+Math.random()*.6);const s=sod(now-d*DAY)+h*36e5;if(s+m*6e4>now)break;out.push({s,e:s+m*6e4,m,t:tasks[Math.random()*5|0],sc:scs[Math.random()*5|0],len,done});h+=m/60+.2+Math.random()*2.5;if(h>23)break}}return out}
function anaData(){const log=anaSample||LOG,today=sod(Date.now()),first=log.length?sod(log[0].s):today;
  const days=anaRange==='all'?Math.min(365,Math.round((today-first)/DAY)+1):anaRange,start=today-(days-1)*DAY;
  const daily=new Map(),heat=[...Array(7)].map(()=>Array(24).fill(0)),byTask=new Map(),bySc=new Map(),byLen=new Map();let total=0,done=0,prev=0;
  for(const s of log){hourSplit(s,(d,m)=>{const k=sod(d.getTime());daily.set(k,(daily.get(k)||0)+m);if(k>=start){heat[d.getDay()][d.getHours()]+=m;total+=m}else if(k>=start-days*DAY)prev+=m});
    if(sod(s.s)>=start){if(s.done)done++;const t=s.t||'ไม่ได้เลือกงาน';byTask.set(t,(byTask.get(t)||0)+s.m);bySc.set(s.sc,(bySc.get(s.sc)||0)+s.m);const L=s.len?s.len+' นาที':'อิสระ';byLen.set(L,(byLen.get(L)||0)+s.m)}}
  if(!anaSample)for(const [k,v] of Object.entries(stats)){const [y,mo,dd]=k.split('-').map(Number),t=new Date(y,mo-1,dd).getTime();if((daily.get(t)||0)<v.min){const add=v.min-(daily.get(t)||0);daily.set(t,v.min);if(t>=start)total+=add}}
  const series=[...Array(days)].map((_,i)=>{const t=start+i*DAY;return{t,m:daily.get(t)||0}});
  let streak=0;for(let t=today;(daily.get(t)||0)>=1||(t===today&&streak===0&&(daily.get(today-DAY)||0)>=1);t-=DAY){if((daily.get(t)||0)>=1)streak++;else if(t!==today)break;if(streak>999)break}
  let best=0,run=0;const keys=[...daily.keys()].sort((a,b)=>a-b);let last=null;for(const k of keys){if((daily.get(k)||0)<1)continue;run=last!==null&&k-last<=DAY*1.5?run+1:1;best=Math.max(best,run);last=k}
  const top=series.reduce((a,b)=>b.m>a.m?b:a,{m:0,t:0});let ph=-1,pv=0;for(let h=0;h<24;h++){const v=heat.reduce((a,r)=>a+r[h],0);if(v>pv){pv=v;ph=h}}
  return{days,start,series,heat,byTask,bySc,byLen,total,done,prev,streak,best,top,ph,daily,today,log}}
let tipEl=null;
function tip(e,html){if(!tipEl){tipEl=document.createElement('div');tipEl.className='tip';document.body.appendChild(tipEl)}if(!html){tipEl.hidden=true;return}tipEl.hidden=false;tipEl.innerHTML=html;const r=tipEl.getBoundingClientRect();let x=e.clientX+14,y=e.clientY-r.height-10;if(x+r.width>innerWidth-8)x=e.clientX-r.width-14;if(y<8)y=e.clientY+16;tipEl.style.left=x+'px';tipEl.style.top=y+'px'}
function hoverTips(el){el.onpointermove=e=>{const t=e.target.closest('[data-tip]');tip(e,t?t.dataset.tip:'')};el.onpointerleave=()=>tip(null,'')}
const RAMP=['var(--h0)','var(--h1)','var(--h2)','var(--h3)','var(--h4)','var(--h5)'];
function renderAna(){const box=$('#ana');if(!box||$('#app').hidden)return;const D=anaData();
  $('#anaSampleNote').hidden=!anaSample;$('#anaSample').textContent=anaSample?'กลับไปดูข้อมูลของฉัน':'ลองดูด้วยข้อมูลตัวอย่าง';
  document.querySelectorAll('#anaRange button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.r)===String(anaRange)));$('#goalV').textContent=goal;
  const avg=D.total/D.days,delta=anaRange==='all'||!D.prev?null:Math.round((D.total-D.prev)/D.prev*100);
  $('#kpis').innerHTML=[
   ['รวมเวลาโฟกัส',fmtM(D.total),delta===null?(anaRange==='all'?'ตั้งแต่เริ่มใช้':'ยังไม่มีช่วงก่อนให้เทียบ'):(delta>=0?'▲ ':'▼ ')+Math.abs(delta)+'% จากช่วงก่อนหน้า'],
   ['รอบที่ทำครบ',D.done+' รอบ','ช่วง '+D.days+' วันที่เลือก'],
   ['เฉลี่ยต่อวัน',fmtM(avg),avg>=goal?'ถึงเป้าหมาย '+goal+' นาที':'เป้าหมาย '+goal+' นาที'],
   ['โฟกัสติดต่อกัน',D.streak+' วัน','สถิติสูงสุด '+D.best+' วัน'],
   ['วันที่ดีที่สุด',D.top.m?fmtM(D.top.m):'–',D.top.m?dLabel(D.top.t):'ยังไม่มีข้อมูล'],
   ['ช่วงเวลาที่โฟกัสมากสุด',D.ph>=0?String(D.ph).padStart(2,'0')+':00–'+String((D.ph+1)%24).padStart(2,'0')+':00':'–','จากช่วงที่เลือก']
  ].map(([l,v,s])=>`<div class="kpi"><span>${l}</span><b>${v}</b><small>${s}</small></div>`).join('');
  const empty=!D.total;$('#anaEmpty').hidden=!empty;$('#anaBody').hidden=empty;if(empty)return;
  drawDaily(D);drawHeat(D);drawCal(D);
  const bars=(m,el,name)=>{const arr=[...m.entries()].sort((a,b)=>b[1]-a[1]);const top=arr.slice(0,6);if(arr.length>6)top.push(['อื่นๆ',arr.slice(6).reduce((a,b)=>a+b[1],0)]);const mx=Math.max(...top.map(x=>x[1]),1);
    $(el).innerHTML=top.map(([k,v])=>{const label=name?name(k):k;return `<div class="hb" data-tip="<b>${esc(label)}</b><br>${fmtM(v)} · ${Math.round(v/D.total*100)}%"><span class="hl">${esc(label)}</span><span class="ht"><i style="width:${(v/mx*100).toFixed(1)}%"></i></span><span class="hv">${fmtM(v)}</span></div>`}).join('')};
  bars(D.byTask,'#byTask');bars(D.bySc,'#bySc',k=>(SCENES[k]||{}).name||k);bars(D.byLen,'#byLen',k=>k==='อิสระ'?'จับเวลาอิสระ':'รอบละ '+k);
  const rec=D.log.slice(-12).reverse();
  $('#recent').innerHTML=rec.map(s=>{const d=new Date(s.s);return `<tr><td>${dLabel(s.s)} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}</td><td class="n">${fmtM(s.m)}</td><td>${esc(s.t||'–')}</td><td>${esc((SCENES[s.sc]||{}).name||s.sc||'–')}</td><td>${s.done?'<span class="stp ok"><b aria-hidden="true">✓</b>ครบรอบ</span>':s.len===0?'<span class="stp fr"><b aria-hidden="true">⏱</b>จับเวลา</span>':'<span class="stp st"><b aria-hidden="true">⏸</b>หยุดกลางทาง</span>'}</td></tr>`}).join('');
  $('#dailyTable').innerHTML='<tr><th>วันที่</th><th class="n">นาที</th></tr>'+D.series.slice().reverse().map(x=>`<tr><td>${dLabel(x.t)}</td><td class="n">${Math.round(x.m)}</td></tr>`).join('');
}
function drawDaily(D){const s=$('#dailySvg'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=40,pr=10,pt=14,pb=26,n=D.series.length,mx=Math.max(goal,...D.series.map(x=>x.m))*1.12;
  const step=(W-pl-pr)/n,bw=Math.min(24,Math.max(2,step-2)),y=v=>pt+(H-pt-pb)*(1-v/mx),nice=mx>240?60:mx>120?30:15,ticks=[];for(let v=0;v<=mx;v+=nice*Math.ceil(mx/nice/4))ticks.push(v);
  let h=ticks.map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" class="ax">${v}</text>`).join('');
  const every=Math.ceil(n/(W<520?5:9));
  D.series.forEach((d,i)=>{const x=pl+i*step+(step-bw)/2,top=y(d.m),bh=H-pb-top,r=Math.min(4,bw/2,bh);const tipT=`<b>${dLabel(d.t)}</b> (${TH_D[new Date(d.t).getDay()]})<br>${fmtM(d.m)}${d.m>=goal?' · ถึงเป้า':''}`;
    h+=`<g data-tip="${esc(tipT)}"><rect x="${pl+i*step}" y="${pt}" width="${step}" height="${H-pt-pb}" fill="transparent"/>`+(d.m>0?`<path d="M${x} ${H-pb}V${top+r}q0 -${r} ${r} -${r}h${bw-2*r}q${r} 0 ${r} ${r}V${H-pb}Z" class="${d.t===D.today?'bar now':'bar'}"/>`:'')+`</g>`;
    if(i%every===0||i===n-1&&n<=14)h+=`<text x="${x+bw/2}" y="${H-8}" text-anchor="middle" class="ax">${n>40?new Date(d.t).getDate()+'/'+(new Date(d.t).getMonth()+1):dLabel(d.t)}</text>`});
  h+=`<line x1="${pl}" x2="${W-pr}" y1="${y(goal)}" y2="${y(goal)}" class="ref"/><text x="${W-pr}" y="${y(goal)-5}" text-anchor="end" class="reft">เป้าหมาย ${goal} นาที</text>`;
  h+=`<line x1="${pl}" x2="${W-pr}" y1="${H-pb}" y2="${H-pb}" class="base"/>`;s.innerHTML=h}
function drawHeat(D){const s=$('#heatSvg'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=28,pt=4,pb=20,cw=(W-pl)/24,ch=(H-pt-pb)/7,mx=Math.max(...D.heat.flat(),1);let h='';
  const order=[1,2,3,4,5,6,0];order.forEach((wd,r)=>{h+=`<text x="${pl-6}" y="${pt+r*ch+ch/2+4}" text-anchor="end" class="ax">${TH_D[wd]}</text>`;for(let c=0;c<24;c++){const v=D.heat[wd][c],b=v<.5?0:Math.min(5,Math.ceil(v/mx*5));
    h+=`<rect x="${pl+c*cw+1}" y="${pt+r*ch+1}" width="${Math.max(1,cw-2)}" height="${Math.max(1,ch-2)}" rx="3" fill="${RAMP[b]}" data-tip="<b>${TH_D[wd]} ${String(c).padStart(2,'0')}:00–${String((c+1)%24).padStart(2,'0')}:00</b><br>${fmtM(v)} ในช่วงที่เลือก"/>`}});
  for(let c=0;c<24;c+=W<520?6:3)h+=`<text x="${pl+c*cw+cw/2}" y="${H-5}" text-anchor="middle" class="ax">${String(c).padStart(2,'0')}</text>`;s.innerHTML=h}
function drawCal(D){const s=$('#calSvg'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const weeks=W<520?12:18,pl=24,pt=16,cs=Math.min((W-pl)/weeks,(H-pt)/7),today=D.today,endW=today+(6-new Date(today).getDay())*DAY,start=endW-(weeks*7-1)*DAY;let h='',lastM=-1;
  for(let i=0;i<weeks*7;i++){const t=start+i*DAY,c=Math.floor(i/7),r=i%7;if(t>today)continue;const v=D.daily.get(t)||0,b=v<1?0:v<goal*.25?1:v<goal*.5?2:v<goal?3:v<goal*1.5?4:5;
    h+=`<rect x="${pl+c*cs+1}" y="${pt+r*cs+1}" width="${cs-2}" height="${cs-2}" rx="3" fill="${RAMP[b]}" ${t===today?'class="today"':''} data-tip="<b>${dLabel(t)}</b><br>${fmtM(v)}${v>=goal?' · ถึงเป้า':''}"/>`;
    const m=new Date(t).getMonth();if(r===0&&m!==lastM){lastM=m;h+=`<text x="${pl+c*cs}" y="${pt-4}" class="ax">${TH_M[m]}</text>`}}
  [1,3,5].forEach(r=>h+=`<text x="${pl-5}" y="${pt+r*cs+cs/2+4}" text-anchor="end" class="ax">${TH_D[r]}</text>`);s.innerHTML=h}
$('#anaRange').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;anaRange=b.dataset.r==='all'?'all':+b.dataset.r;LS.set('anaRange',anaRange);renderAna()};
$('#goalDn').onclick=()=>{goal=Math.max(15,goal-15);LS.set('goal',goal);renderAna()};
$('#goalUp').onclick=()=>{goal=Math.min(600,goal+15);LS.set('goal',goal);renderAna()};
$('#anaSample').onclick=()=>{anaSample=anaSample?null:sampleLog();renderAna()};
$('#tblBtn').onclick=()=>{const t=$('#dailyTableWrap');t.hidden=!t.hidden;$('#tblBtn').textContent=t.hidden?'ดูเป็นตาราง':'ซ่อนตาราง'};
$('#csvBtn').onclick=()=>{const rows=[['start','end','minutes','task','scene','round_length','completed']].concat((anaSample||LOG).map(s=>[new Date(s.s).toLocaleString('sv'),new Date(s.e).toLocaleString('sv'),(+s.m).toFixed(1),'"'+String(s.t||'').replace(/"/g,'""')+'"',s.sc,s.len,s.done?1:0]));
  (navigator.clipboard?navigator.clipboard.writeText(rows.map(r=>r.join(',')).join('\n')):Promise.reject()).then(()=>toast('คัดลอกข้อมูลเป็น CSV แล้ว วางใน Excel หรือ Google Sheets ได้เลย'),()=>toast('คัดลอกไม่สำเร็จ'))};
$('#toAna').onclick=()=>$('#ana').scrollIntoView({behavior:'smooth'});
['#dailySvg','#heatSvg','#calSvg','#byTask','#bySc','#byLen'].forEach(id=>hoverTips($(id)));
let anaT=0;const anaRO=new ResizeObserver(()=>{clearTimeout(anaT);anaT=setTimeout(()=>{if(!$('#anaBody').hidden){const D=anaData();drawDaily(D);drawHeat(D);drawCal(D)}},120)}); /* รอให้ย่อขยายเสร็จก่อนค่อยวาดกราฟใหม่ */
['#dailySvg','#heatSvg','#calSvg'].forEach(id=>anaRO.observe($(id)));
