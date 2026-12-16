/* characters/wardrobe.js — ชุดและสีสำหรับแต่งตัว */
/* ---------- doodle animals (hand-drawn look): st = focus | break | idle(sleep) | open | wave ---------- */
/* ---------- wardrobe ---------- */
const PAL=['#e8736a','#f4b860','#7fb39a','#6f9bd1','#b58bd1','#f7c6d6','#55505e','#fffaf3'];
const OUT={
 h:{none:'ไม่ใส่',beanie:'หมวกไหมพรม',beret:'เบเร่ต์',bow:'โบว์',flower:'มงกุฎดอกไม้',grad:'หมวกปริญญา',straw:'หมวกสาน',phones:'หูฟัง',party:'หมวกปาร์ตี้',santa:'หมวกซานต้า',witch:'หมวกแม่มด',crown:'มงกุฎทีมเวิร์ก'},
 f:{none:'ไม่ใส่',round:'แว่นกลม',square:'แว่นเหลี่ยม',heart:'แว่นหัวใจ',star:'แว่นดาวทีม'},
 n:{none:'ไม่ใส่',scarf:'ผ้าพันคอ',tie:'โบว์ไท',bell:'ปลอกคอกระดิ่ง'},
 b:{none:'ไม่ใส่',sweater:'เสื้อไหมพรม',overall:'เอี๊ยม',apron:'ผ้ากันเปื้อน'}};
const SLOTS={h:'หมวก',f:'แว่น',n:'คอ',b:'ชุด'};
/* ของรางวัลจากเป้าหมายร่วมกันในห้อง: ต้องทำเป้าหมายห้องสำเร็จครบตามจำนวนก่อนถึงจะใส่ได้ */
const REWARDS={'h.crown':1,'f.star':5};
const goalsDone=()=>+LS.get('goalsDone',0)||0;
const itemLocked=(slot,v)=>REWARDS[slot+'.'+v]!=null&&goalsDone()<REWARDS[slot+'.'+v];
function cleanFit(f){const o={};for(const s of 'hfnb'){const v=f&&f[s];o[s]=OUT[s][v]?v:'none';const c=f?+f[s+'c']:0;o[s+'c']=Number.isInteger(c)&&c>=0&&c<PAL.length?c:0}return o}
function outfit(fit,L,ln,ln2){
  fit=cleanFit(fit);const P=s=>PAL[fit[s+'c']],W8='#fffaf3';let H='',F='',N='',Bd='';
  const c=P('h');
  H={none:'',
   beanie:`<path d="M25 37 Q24 13 50 12 Q76 13 75 37Z" fill="${c}" ${ln}/><path d="M23 38 Q50 44 77 38 L77 31 Q50 37 23 31Z" fill="${c}" ${ln}/><path d="M30 33 v5 M38 35.5 v5 M46 36.5 v5 M54 36.5 v5 M62 35.5 v5 M70 33 v5" stroke="${L}" stroke-width="1.2" opacity=".4"/><circle cx="50" cy="10" r="6" fill="${W8}" ${ln}/>`,
   beret:`<ellipse cx="45" cy="25" rx="24" ry="8.5" transform="rotate(-10 45 25)" fill="${c}" ${ln}/><path d="M44 17 q1 -5 4 -6" fill="none" ${ln}/>`,
   bow:`<path d="M60 26 L49 17 L50 34Z M60 26 L71 17 L70 34Z" fill="${c}" ${ln}/><circle cx="60" cy="25.5" r="3.6" fill="${c}" ${ln2}/>`,
   flower:[[29,33],[37,27],[45.5,24],[54.5,24],[63,27],[71,33]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${i%2?W8:c}" ${ln2}/><circle cx="${x}" cy="${y}" r="1.6" fill="#ffd65a"/>`).join(''),
   grad:`<path d="M35 27 L65 27 L64 33 Q50 36 36 33Z" fill="#3b3640" ${ln}/><path d="M23 22 L50 12 L77 22 L50 31Z" fill="#3b3640" ${ln}/><path d="M50 21 L73 25 L73 33" fill="none" stroke="${c}" stroke-width="2.2"/><circle cx="73" cy="34.5" r="2.6" fill="${c}"/>`,
   straw:`<ellipse cx="50" cy="31" rx="34" ry="8" fill="#f2d48a" ${ln}/><path d="M33 31 Q33 13 50 13 Q67 13 67 31Z" fill="#f2d48a" ${ln}/><path d="M33.4 27 Q50 31 66.6 27 L66.9 23 Q50 27 33.1 23Z" fill="${c}"/>`,
   phones:`<path d="M23 48 Q21 13 50 13 Q79 13 77 48" fill="none" stroke="${L}" stroke-width="7.5" stroke-linecap="round"/><path d="M23 48 Q21 13 50 13 Q79 13 77 48" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><rect x="15" y="42" width="11" height="17" rx="5" fill="${c}" ${ln}/><rect x="74" y="42" width="11" height="17" rx="5" fill="${c}" ${ln}/>`,
   santa:`<path d="M25 35 Q27 14 50 12 Q67 12 77 22 L83 35 L71 31 Q66 22 58 21 Q44 22 40 35Z" fill="${c}" ${ln}/><path d="M23 37 Q50 45 77 37 L77 30 Q50 38 23 30Z" fill="${W8}" ${ln}/><circle cx="83" cy="36" r="5.5" fill="${W8}" ${ln}/>`,
   witch:`<ellipse cx="50" cy="31" rx="33" ry="7.5" fill="#3b3640" ${ln}/><path d="M34 31 L54 1 L66 31Z" fill="#3b3640" ${ln}/><path d="M36.3 27 L63.9 27 L65.2 31 L34.9 31Z" fill="${c}"/>`,
   crown:`<path d="M31 33 L29 13 L40 23 L50 6 L60 23 L71 13 L69 33 Q50 37 31 33Z" fill="${c===W8?'#ffd65a':c}" ${ln}/><path d="M31.5 28.5 Q50 32.5 68.5 28.5" fill="none" stroke="${W8}" stroke-width="2" opacity=".8"/><circle cx="50" cy="6" r="3.2" fill="#ffd65a" ${ln2}/><circle cx="29" cy="13" r="2.6" fill="#ffd65a" ${ln2}/><circle cx="71" cy="13" r="2.6" fill="#ffd65a" ${ln2}/><circle cx="50" cy="25" r="3" fill="#e8736a" ${ln2}/>`,
   party:`<path d="M40 28 L52 1 L62 26Z" fill="${c}" ${ln}/><path d="M44 19 l13 2 M47.5 11 l9 1.5" stroke="${W8}" stroke-width="2.4" stroke-linecap="round"/><circle cx="52" cy="1" r="4" fill="#ffd65a" ${ln2}/>`}[fit.h];
  const g=fit.fc===7?L:P('f');
  F={none:'',
   round:`<circle cx="40" cy="51" r="7.5" fill="rgba(255,255,255,.28)" stroke="${g}" stroke-width="2.4"/><circle cx="60" cy="51" r="7.5" fill="rgba(255,255,255,.28)" stroke="${g}" stroke-width="2.4"/><path d="M47.5 50 q2.5 -2 5 0" fill="none" stroke="${g}" stroke-width="2.2"/>`,
   square:`<rect x="32" y="45" width="16" height="12" rx="3" fill="rgba(255,255,255,.28)" stroke="${g}" stroke-width="2.4"/><rect x="52" y="45" width="16" height="12" rx="3" fill="rgba(255,255,255,.28)" stroke="${g}" stroke-width="2.4"/><path d="M48 50 h4" stroke="${g}" stroke-width="2.2"/>`,
   heart:[40,60].map(x=>`<path d="M${x} 57 C${x-10} 50 ${x-6} 42 ${x} 47 C${x+6} 42 ${x+10} 50 ${x} 57Z" fill="${P('f')}" opacity=".92" ${ln2}/>`).join('')+`<path d="M47 49 q3 -2 6 0" fill="none" ${ln2}/>`,
   star:`<path d="M40 43 L42.4 48.4 L48.2 48.9 L43.8 52.7 L45.1 58.4 L40 55.4 L34.9 58.4 L36.2 52.7 L31.8 48.9 L37.6 48.4Z M60 43 L62.4 48.4 L68.2 48.9 L63.8 52.7 L65.1 58.4 L60 55.4 L54.9 58.4 L56.2 52.7 L51.8 48.9 L57.6 48.4Z" fill="${fit.fc===7||fit.fc===0?'#ffd65a':P('f')}" opacity=".95" ${ln2}/><path d="M47.5 50 q2.5 -2 5 0" fill="none" ${ln2}/>`}[fit.f];
  const n=P('n');
  N={none:'',
   scarf:`<path d="M28 66 Q50 76 72 66 L73 73 Q50 83 27 73Z" fill="${n}" ${ln}/><path d="M59 74 L62 90 L69 88 L66 72Z" fill="${n}" ${ln}/><path d="M33 70.5 l2 4 M40 72.5 l1.5 4.5 M47 73.5 v4.5" stroke="${L}" stroke-width="1.2" opacity=".45"/>`,
   tie:`<path d="M50 72 L39 65 L39 79Z M50 72 L61 65 L61 79Z" fill="${n}" ${ln}/><circle cx="50" cy="72" r="3.2" fill="${n}" ${ln2}/>`,
   bell:`<path d="M30 67.5 Q50 76 70 67.5 L70 72 Q50 80.5 30 72Z" fill="${n}" ${ln2}/><circle cx="50" cy="78.5" r="4.6" fill="#ffd65a" ${ln2}/><path d="M47 79.5 h6" stroke="${L}" stroke-width="1.2"/>`}[fit.n];
  const b=P('b');
  Bd={none:'',
   sweater:`<path d="M25 91 C21 75 31 65 50 65 C69 65 79 75 75 91 Q50 98 25 91Z" fill="${b}" ${ln}/><path d="M28 81 Q50 87 72 81 M27 86 Q50 92 73 86" fill="none" stroke="${W8}" stroke-width="2" opacity=".75"/><path d="M38 66 Q50 72 62 66" fill="none" ${ln2}/>`,
   overall:`<path d="M37 71 L63 71 L65 92 Q50 97 35 92Z" fill="${b}" ${ln}/><path d="M38 72 L31 63 M62 72 L69 63" stroke="${L}" stroke-width="5" stroke-linecap="round"/><path d="M38 72 L31 63 M62 72 L69 63" stroke="${b}" stroke-width="2.4" stroke-linecap="round"/><circle cx="40" cy="75" r="1.6" fill="${W8}"/><circle cx="60" cy="75" r="1.6" fill="${W8}"/><rect x="45" y="78" width="10" height="7" rx="1.5" fill="none" ${ln2}/>`,
   apron:`<path d="M37 69 L63 69 L66 93 Q50 97 34 93Z" fill="${W8}" ${ln}/><path d="M38 69 Q50 58 62 69" fill="none" stroke="${b}" stroke-width="2.4"/><path d="M50 86 C44 81 45 76 50 79 C55 76 56 81 50 86Z" fill="${b}" ${ln2}/><path d="M36 74 h28" stroke="${b}" stroke-width="2"/>`}[fit.b];
  return{H,F,N,Bd};
}
