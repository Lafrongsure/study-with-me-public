/* scene/time-of-day.js — ช่วงเวลาในฉาก (เช้า กลางวัน เย็น กลางคืน) */
const isDark=()=>{const t=document.documentElement.dataset.theme;if(t)return t==='dark';return matchMedia('(prefers-color-scheme: dark)').matches};
/* time of day: real clock → morning / day / evening / night */
const TOD={morning:{name:'เช้า',ic:'🌅',hello:'อรุณสวัสดิ์ แดดเช้าส่องเข้ามาแล้ว'},day:{name:'กลางวัน',ic:'☀️',hello:'เที่ยงแล้ว แดดสว่างเต็มที่'},evening:{name:'เย็น',ic:'🌇',hello:'ตกเย็นแล้ว ฟ้าเป็นสีส้มเลย'},night:{name:'กลางคืน',ic:'🌙',hello:'ค่ำแล้ว เปิดไฟอ่านหนังสือกัน'}};
let todPref=(()=>{try{const v=JSON.parse(localStorage.getItem('swm.tod'));return v==='system'||TOD[v]?v:'auto'}catch(e){return 'auto'}})();
function clockTod(d=new Date()){const m=d.getHours()*60+d.getMinutes();return m>=300&&m<600?'morning':m>=600&&m<960?'day':m>=960&&m<1110?'evening':'night'}
function curTod(){return todPref==='auto'?clockTod():todPref==='system'?(isDark()?'night':'day'):todPref}
const sceneDk=()=>curTod()==='night';
const TODSKY={morning:'linear-gradient(#f9c6c0 0,#ffe3c8 45%,#fff4e2 85%)',evening:'linear-gradient(#e98a7a 0,#f8b073 40%,#ffe0b0 80%)'};
function skyOf(S){const p=curTod();return TODSKY[p]||S.sky[p==='night'?1:0]}
function todUI(){const a=clockTod();$('#todSel').innerHTML=`<option value="auto">ตามเวลาจริง (${TOD[a].name})</option>`+Object.entries(TOD).map(([k,t])=>`<option value="${k}">${t.name}</option>`).join('')+`<option value="system">ตามโหมดมืด/สว่างของเครื่อง</option>`;$('#todSel').value=todPref;$('#todIc').textContent=TOD[curTod()].ic;$('#todChip').title='ช่วงเวลาในฉาก: '+TOD[curTod()].name}
let lastTod=null;
function todCheck(manual){const p=curTod();if(p===lastTod)return;const first=lastTod===null;lastTod=p;todUI();fxSet(p);if(!first)fxSweep();if(!first&&renderer){const c=curScene;curScene=null;buildScene(c||bg);if(!$('#welcome').hidden)renderPrev()}if(!first&&!manual&&todPref==='auto'&&!$('#app').hidden)toast(TOD[p].ic+' '+TOD[p].hello)}
$('#todSel').onchange=e=>{todPref=e.target.value;LS.set('tod',todPref);todCheck(true);todUI()};
setInterval(()=>todCheck(false),60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&typeof fxSet==='function')todCheck(false)});
