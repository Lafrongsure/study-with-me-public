/* welcome.js — หน้าแรก: เลือกตัวละคร แต่งตัว ตั้งชื่อ และเข้าห้อง */
/* ---------- welcome ---------- */
function renderPick(){$('#pick').innerHTML=Object.keys(ANIMALS).map(k=>isUnlocked(k)?`<button type="button" role="radio" aria-checked="${k===pickA}" tabindex="${k===pickA?0:-1}" data-a="${k}">${plush(k,'open',false,false,pickFit)}${ANIMALS[k]}</button>`:`<button type="button" class="locked" aria-disabled="true" tabindex="-1" data-lock="${k}" title="ปลดล็อกเมื่อโฟกัสสะสมครบ ${UNLOCK[k]} ชั่วโมง">${plush(k,'open',false,false,{})}<span>🔒 ${UNLOCK[k]} ชม.</span></button>`).join('');
  let n=$('#unlockNote');if(!n){n=document.createElement('p');n.id='unlockNote';n.className='note unote';$('#pick').after(n)}const u=unlockLine();n.innerHTML=`<span class="ubar"><i style="width:${u.pct.toFixed(1)}%"></i></span>${esc(u.text)}`}
let pickRand=true;
function renderSpick(){$('#spick').innerHTML=`<button type="button" role="radio" aria-checked="${pickRand}" data-s="random"><i class="sw rnd">?</i><span>สุ่มให้เลย</span></button>`+SKEYS.map(k=>[k,SCENES[k]]).map(([k,v])=>`<button type="button" role="radio" aria-checked="${!pickRand&&k===pickBg}" data-s="${k}">${thumbs[k]?`<img src="${thumbs[k]}" alt="" style="background:${skyOf(v)}">`:`<i class="sw" style="--sky:${skyOf(v)}"></i>`}<span>${v.name}${v.cap?` · ${v.cap} ที่`:''}</span></button>`).join('')}
function renderStage(pop){const b=$('#bigPlush');b.innerHTML=plush(pickA,'wave',SCENES[pickBg].bubble,false,pickFit);if(pop){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}
  const n=$('#nickIn').value.trim();$('#bigName').innerHTML=esc(n||'ชื่อของคุณ')+`<small>${ANIMALS[pickA]}</small>`}
function renderPrev(){const S=SCENES[pickBg];const sp=document.querySelector('.stagep');sp.style.setProperty('--sky',skyOf(S));applyLook(sp,S.look);$('#pbokeh').innerHTML=bokeh(14);if(renderer){moveTo($('#pvHost'));if(curScene!==pickBg)buildScene(pickBg)}}
function chooseA(a){pickA=a;renderPick();renderWardrobe();renderStage(true);$('#pick').querySelector(`[data-a="${a}"]`).focus()}
$('#pick').onclick=e=>{const l=e.target.closest('[data-lock]');if(l){const k=l.dataset.lock;toast(`${ANIMALS[k]}จะมาเมื่อโฟกัสสะสมครบ ${UNLOCK[k]} ชั่วโมง (ตอนนี้ ${fmtH(focusMinutes())})`);return}const b=e.target.closest('[data-a]');if(b)chooseA(b.dataset.a)};
$('#pick').onkeydown=e=>{const ks=Object.keys(ANIMALS).filter(isUnlocked),i=ks.indexOf(pickA);let n;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=ks[(i+1)%ks.length];else if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=ks[(i-1+ks.length)%ks.length];else return;e.preventDefault();chooseA(n)};
$('#spick').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;if(b.dataset.s==='random'){pickRand=true;pickBg=pick(SKEYS.filter(k=>k!==pickBg))}else{pickRand=false;pickBg=b.dataset.s}renderSpick();renderPrev();renderStage(true)};
$('#nickIn').oninput=()=>renderStage(false);
function setRmode(m,code){rmode=m;document.querySelectorAll('#rmode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===m));
  const ci=$('#codeIn');$('#randCode').hidden=m!=='new';$('#sceneStep').hidden=m!=='new';
  if(m==='new'){ci.value=code||rand();ci.placeholder='';$('#codeHint').textContent='โค้ดนี้คือห้องของคุณ เข้าไปแล้วกด “ชวนเพื่อน” เพื่อส่งให้เพื่อน'}
  else{ci.value=code||'';ci.placeholder='ใส่โค้ดที่เพื่อนส่งมา เช่น cozy-desk-123';$('#codeHint').textContent='ถ้าในห้องมีเพื่อนอยู่แล้ว จะใช้ฉากเดียวกับห้องเพื่อน ถ้ายังไม่มีใคร จะใช้ฉากที่เลือกด้านล่าง'}}
$('#rmode').onclick=e=>{const b=e.target.closest('[data-r]');if(b){setRmode(b.dataset.r);if(b.dataset.r==='join')$('#codeIn').focus()}};
function renderWardrobe(){
  $('#slotTabs').innerHTML=Object.entries(SLOTS).map(([s,n])=>`<button type="button" data-slot="${s}" aria-pressed="${s===slot}">${n}</button>`).join('');
  $('#items').innerHTML=Object.entries(OUT[slot]).map(([v,n])=>{const lk=itemLocked(slot,v);return `<button type="button" data-item="${v}" aria-pressed="${pickFit[slot]===v}"${lk?` class="locked" title="ทำเป้าหมายร่วมกันในห้องสำเร็จ ${REWARDS[slot+'.'+v]} ครั้งเพื่อปลดล็อก"`:''}>${plush(pickA,'open',false,false,{...pickFit,[slot]:v})}<span>${lk?'🔒 ':''}${n}</span></button>`}).join('');
  $('#swatches').innerHTML=PAL.map((c,i)=>`<button type="button" data-c="${i}" aria-label="สีที่ ${i+1}" aria-pressed="${pickFit[slot+'c']===i}" style="background:${c}"></button>`).join('');
  $('#swatches').hidden=pickFit[slot]==='none';
}
const fitChanged=()=>{renderWardrobe();renderPick();renderStage(true)};
$('#slotTabs').onclick=e=>{const b=e.target.closest('[data-slot]');if(b){slot=b.dataset.slot;renderWardrobe()}};
$('#items').onclick=e=>{const b=e.target.closest('[data-item]');if(!b)return;if(itemLocked(slot,b.dataset.item)){toast(`ของรางวัลนี้ได้เมื่อทำเป้าหมายร่วมกันในห้องสำเร็จ ${REWARDS[slot+'.'+b.dataset.item]} ครั้ง (ตอนนี้ ${goalsDone()} ครั้ง)`);return}pickFit[slot]=b.dataset.item;fitChanged()};
$('#swatches').onclick=e=>{const b=e.target.closest('[data-c]');if(b){pickFit[slot+'c']=+b.dataset.c;fitChanged()}};
$('#randFit').onclick=()=>{for(const s of 'hfnb'){const ks=Object.keys(OUT[s]).filter(v=>!itemLocked(s,v));pickFit[s]=Math.random()<.3?'none':ks[1+Math.random()*(ks.length-1)|0];pickFit[s+'c']=Math.random()*PAL.length|0}fitChanged()};
function openJoin(){
  pickA=animal;pickRand=true;pickBg=pick(SKEYS);pickFit=cleanFit(fit);renderPick();renderWardrobe();renderSpick();renderPrev();
  $('#nickIn').value=nick||$('#nickIn').value;renderStage(false);
  const hc=clean(location.hash.slice(1));
  if(hc&&hc!==roomCode)setRmode('join',hc);else if(roomCode)setRmode('join',roomCode);else setRmode('new');
  $('#backBtn').hidden=!roomCode;$('#app').hidden=true;$('#welcome').hidden=false;scrollTo(0,0);
}
function enterApp(){$('#welcome').hidden=true;$('#app').hidden=false;festGreet();setTimeout(renderAna,50);if(LS.get('music',false)&&!mOn)musicOn(true);if(LS.get('ambOn',false)&&!aOn)ambOn(true);scrollTo(0,0);if(renderer){moveTo($('#cvHost'));if(curScene!==bg)buildScene(bg)}renderScene();renderList()}
$('#joinForm').onsubmit=e=>{e.preventDefault();
  nick=$('#nickIn').value.trim().slice(0,24);if(!nick){$('#nickIn').focus();return}
  const code=clean($('#codeIn').value);if(rmode==='join'&&!code){toast('ใส่โค้ดห้องของเพื่อนก่อนนะ');$('#codeIn').focus();return}
  animal=pickA;fit=cleanFit(pickFit);LS.set('nick',nick);LS.set('animal',animal);LS.set('fit',fit);
  /* สร้างห้องใหม่: ใช้ฉากที่เลือก · เข้าห้องเพื่อน: ใช้ฉากที่เลือกไว้ก่อน แต่ถ้าในห้องมีคนอยู่แล้ว จะเปลี่ยนตามฉากของห้อง (bgT=1 คือสำคัญน้อยสุด) */
  bg=pickBg;bgT=rmode==='new'?Date.now():1;LS.set('bg',bg)
  if(curScene!==bg)me.seat=-1;
  enterApp();joinRoom(code||rand())};
$('#randCode').onclick=()=>{$('#codeIn').value=rand()};
$('#backBtn').onclick=enterApp;
