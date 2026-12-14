/* features/timer.js — ตัวจับเวลาโฟกัส พัก และนับขึ้น */
const FOCUS_OPTS=[25,45,50,90];
/* ---------- timer ---------- */
const C=2*Math.PI*96;
$('#pg').style.strokeDasharray=C;
function renderTimer(){
  const fr=T.mode==='free',el=myClock();
  $('#time').textContent=fr?fmtT(el):fmt(T.left);$('#pg').style.strokeDashoffset=fr?C*(1-(el%3600)/3600):C*(1-T.left/T.dur);
  $('#ring').classList.toggle('brk',!isFoc(T.mode));$('#lens').hidden=fr;if(fr)$('#tset').hidden=true;
  $('#lab').textContent=T.mode==='focus'?`รอบ ${cycle%len.rounds+1}/${len.rounds}`:fr?(el>=3600?'นับขึ้นไปเรื่อยๆ':'นับเวลาขึ้น'):MODE[T.mode];
  $('#go').textContent=T.running?(fr?'หยุด':'หยุดพัก'):fr?(T.el>0?'จับต่อ':'เริ่มจับเวลา'):(T.left<T.dur?'ทำต่อ':(T.mode==='focus'?'เริ่มโฟกัส':'เริ่มพัก'));
  document.querySelectorAll('.timer .tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===T.mode));
  document.title=T.running?`${T.mode==='free'?fmtT(myClock()):fmt(T.left)} ${MODE[T.mode]} · Study with me`:'Study with me';
}
function renderLens(){$('#lens').innerHTML=FOCUS_OPTS.map(m=>`<button class="btn sm" data-len="${m}" aria-pressed="${len.focus===m}">${m} นาที</button>`).join('')+`<button class="btn sm" data-len="custom" aria-pressed="${!$('#tset').hidden||!FOCUS_OPTS.includes(len.focus)}">${FOCUS_OPTS.includes(len.focus)?'ตั้งเอง':len.focus+' นาที · ตั้งเอง'}</button>`;for(const k of ['focus','short','long','rounds'])if(document.activeElement!==$('#t_'+k))$('#t_'+k).value=len[k]}
function start(){if(T.running)return;if(T.mode==='free')T.st=Date.now()-T.el*1000;else T.endsAt=Date.now()+T.left*1000;T.running=true;segBegin();ctxResume();
  if(isFoc(T.mode)){autoAt=performance.now()+40000;if($('#autoSeat').checked&&!FOCUS_ACTS.has(me.act))doAct(autoPose?pick(AUTO_FOCUS):'study',true)}else{autoAt=performance.now()+4000;if(!me.walking)me.act='break'}sync()}
function pause(){if(!T.running)return;segEnd(T.mode==='free');if(T.mode==='free')T.el=(Date.now()-T.st)/1000;else T.left=Math.max(0,Math.ceil((T.endsAt-Date.now())/1000));T.running=false;sync()}
function setMode(m,auto){segEnd(T.mode==='free');T.mode=m;T.dur=m==='free'?3600:len[m]*60;T.left=m==='free'?0:T.dur;T.el=0;T.running=false;if(auto)start();sync()}
function sync(){renderTimer();pushPresence();renderList()}
function complete(){
  if(T.mode==='focus')segEnd(true);T.running=false;T.left=0;if($('#chimeOn').checked)chime();const auto=$('#autoNext').checked;
  if(T.mode==='focus'){const k=dkey();stats[k]=stats[k]||{min:0,ses:0};stats[k].min+=Math.round(T.dur/60);stats[k].ses++;LS.set('stats',stats);checkUnlocks(true);cycle++;LS.set('cycle',cycle);renderStats();
    toast(cycle%len.rounds===0?`ครบ ${len.rounds} รอบแล้ว เก่งมาก! พักยาวได้เลย`:'ครบรอบโฟกัสแล้ว พักหน่อยนะ');doAct('wave',true);autoAt=performance.now()+3000;setMode(cycle%len.rounds===0?'long':'short',auto)}
  else{toast('หมดเวลาพักแล้ว กลับมาโฟกัสกัน');if(me.act==='break')me.act='idle';setMode('focus',auto)}
}
setInterval(()=>{if(T.running&&T.mode==='free'){const e=Math.floor(myClock());if(e!==T._last){T._last=e;renderTimer()}}else if(T.running){const r=Math.ceil((T.endsAt-Date.now())/1000);if(r<=0)complete();else if(r!==T.left){T.left=r;renderTimer()}}tickFriends()},250);
$('#go').onclick=()=>T.running?pause():start();
$('#reset').onclick=()=>{segEnd(T.mode==='free');T.left=T.mode==='free'?0:T.dur;T.el=0;T.running=false;sync()};
document.querySelector('.timer .tabs').onclick=e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.mode)};
const LIM={focus:[1,240],short:[1,60],long:[1,90],rounds:[1,12]};
function setLen(k,v){v=Math.round(+v);if(!Number.isFinite(v))return;v=clamp(v,LIM[k][0],LIM[k][1]);len[k]=v;LS.set('len',len);renderLens();renderTimer();if(!T.running&&k!=='rounds'&&(T.mode===k||(k==='focus'&&T.mode==='focus')))setMode(T.mode)}
$('#tset').onclick=e=>{const b=e.target.closest('[data-k]');if(b){setLen(b.dataset.k,len[b.dataset.k]+ +b.dataset.d);return}const p=e.target.closest('[data-pre]');if(p){const [f,sh,lo,r]=p.dataset.pre.split(',').map(Number);Object.assign(len,{focus:f,short:sh,long:lo,rounds:r});LS.set('len',len);renderLens();if(!T.running)setMode(T.mode);toast('ตั้งเวลาแบบ '+p.textContent+' แล้ว')}};
$('#tset').onchange=e=>{const i=e.target.closest('input');if(i)setLen(i.id.slice(2),i.value)};
$('#lens').onclick=e=>{const b=e.target.closest('[data-len]');if(!b)return;if(b.dataset.len==='custom'){$('#tset').hidden=!$('#tset').hidden;renderLens();return}len.focus=+b.dataset.len;LS.set('len',len);renderLens();if(T.mode==='focus'&&!T.running)setMode('focus')};
