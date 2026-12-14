/* festivals/calendar.js — รายการเทศกาลและวันที่ */
/* ---------- festival themes (auto by date) ---------- */
const LOY={2025:'11-05',2026:'11-24',2027:'11-13'},CNY={2026:'02-17',2027:'02-06',2028:'01-26',2029:'02-13',2030:'02-03'};
function md(y,s){const [m,d]=s.split('-').map(Number);return new Date(y,m-1,d)}
function loyDate(y){if(LOY[y])return md(y,LOY[y]);const syn=29.530588853,ref=Date.UTC(2000,0,21,4,40);let t=Date.UTC(y,10,15);const k=Math.round((t-ref)/864e5/syn);const fm=new Date(ref+k*syn*864e5);return new Date(fm.getFullYear(),fm.getMonth(),fm.getDate())}
function near(now,d,before,after){const t=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime(),c=d.getTime();return t>=c-before*864e5&&t<=c+after*864e5}
const FEST={
 loykrathong:{name:'ลอยกระทง',hi:'สุขสันต์วันลอยกระทง',on:n=>near(n,loyDate(n.getFullYear()),3,1),hat:'flower',hc:5,bk:'#ffd27a',ban:['#f3d27a','#5a3a28']},
 cny:{name:'ตรุษจีน',hi:'ซินเจียยู่อี่ ซินนี้ฮวดไช้',on:n=>{const s=CNY[n.getFullYear()];return !!s&&near(n,md(n.getFullYear(),s),3,5)},hat:'party',hc:0,bk:'#ffcf6a',ban:['#c8322a','#ffd65a']},
 christmas:{name:'คริสต์มาส',hi:'Merry Christmas',on:n=>n.getMonth()===11&&n.getDate()<=26,hat:'santa',hc:0,bk:'#fff4e0',ban:['#2f6a4a','#fff6e6'],lead:'bell',amb:'jingle'},
 newyear:{name:'ปีใหม่',hi:'สวัสดีปีใหม่ '+(()=>{const n=new Date();return n.getMonth()===11?n.getFullYear()+1:n.getFullYear()})(),on:n=>(n.getMonth()===11&&n.getDate()>=27)||(n.getMonth()===0&&n.getDate()<=5),hat:'party',hc:1,bk:'#ffe08a',ban:['#3b3640','#ffd65a'],amb:'pops'},
 valentine:{name:'วาเลนไทน์',hi:"Happy Valentine's Day",on:n=>n.getMonth()===1&&n.getDate()>=7&&n.getDate()<=15,hat:'bow',hc:0,bk:'#ffc2d6',ban:['#f4a3c0','#fffaf3']},
 songkran:{name:'สงกรานต์',hi:'สุขสันต์วันสงกรานต์',on:n=>n.getMonth()===3&&n.getDate()>=8&&n.getDate()<=17,hat:'flower',hc:3,bk:'#bfeaff',ban:['#6f9bd1','#fffaf3'],amb:'splash'},
 halloween:{name:'ฮาโลวีน',hi:'Happy Halloween',on:n=>n.getMonth()===9&&n.getDate()>=24,hat:'witch',hc:4,bk:'#ffb46a',ban:['#3b3640','#f4b860']}};
let festPref=LS.get('fest','auto');
function autoFest(){const n=new Date();for(const [k,f] of Object.entries(FEST))if(f.on(n))return k;return null}
function curFest(){if(festPref==='off')return null;if(festPref!=='auto'&&FEST[festPref])return festPref;return autoFest()}
/* ---------- more Thai days ---------- */
const LUN={makha:{2026:'03-03',2027:'02-21'},visakha:{2027:'05-20'},asalha:{2026:'07-29',2027:'07-18'},okphansa:{2027:'10-15'},moon:{2026:'09-25',2027:'09-15',2028:'10-03'}};
const onLun=(k,b,a)=>n=>{const s=LUN[k][n.getFullYear()];return !!s&&near(n,md(n.getFullYear(),s),b,a)};
function secondSat(y){const d=new Date(y,0,1);const off=(6-d.getDay()+7)%7;return new Date(y,0,1+off+7)}
const FEST2={
 father:{name:'วันพ่อ',hi:'สุขสันต์วันพ่อ',on:n=>n.getMonth()===11&&n.getDate()>=3&&n.getDate()<=6,hat:null,bk:'#ffe07a',ban:['#f2c94a','#4a3328'],deco:'father'},
 mother:{name:'วันแม่',hi:'สุขสันต์วันแม่',on:n=>n.getMonth()===7&&n.getDate()>=10&&n.getDate()<=13,hat:'flower',hc:7,bk:'#dff1ff',ban:['#8fc7ec','#fffaf3'],deco:'mother'},
 children:{name:'วันเด็ก',hi:'สุขสันต์วันเด็ก',on:n=>near(n,secondSat(n.getFullYear()),1,1),hat:'party',hc:2,bk:'#fff0a8',ban:['#7fd0f0','#fffaf3'],deco:'children'},
 teacher:{name:'วันครู',hi:'ขอบคุณคุณครูนะ',on:n=>n.getMonth()===0&&n.getDate()>=15&&n.getDate()<=16,hat:'grad',hc:1,bk:'#fff0c4',ban:['#b58bd1','#fffaf3'],deco:'teacher'},
 makha:{name:'วันมาฆบูชา',hi:'วันมาฆบูชา · ทำดี ละชั่ว ทำใจให้ผ่องใส',on:onLun('makha',1,1),hat:null,bk:'#fff2c8',ban:['#f3e3c0','#5a3a28'],deco:'buddha',lead:'bell'},
 visakha:{name:'วันวิสาขบูชา',hi:'วันวิสาขบูชา',on:onLun('visakha',1,1),hat:null,bk:'#fff2c8',ban:['#f3e3c0','#5a3a28'],deco:'buddha',lead:'bell'},
 asalha:{name:'อาสาฬหบูชา · เข้าพรรษา',hi:'วันอาสาฬหบูชาและวันเข้าพรรษา',on:onLun('asalha',1,2),hat:null,bk:'#fff2c8',ban:['#f3e3c0','#5a3a28'],deco:'buddha',lead:'bell'},
 okphansa:{name:'วันออกพรรษา',hi:'วันออกพรรษา',on:onLun('okphansa',1,1),hat:null,bk:'#fff2c8',ban:['#f3e3c0','#5a3a28'],deco:'buddha',lead:'bell'},
 moon:{name:'วันไหว้พระจันทร์',hi:'สุขสันต์วันไหว้พระจันทร์',on:onLun('moon',2,1),hat:null,bk:'#ffd27a',ban:['#c8322a','#ffe08a'],deco:'moon'},
 thai:{name:'วันภาษาไทย',hi:'วันภาษาไทยแห่งชาติ',on:n=>n.getMonth()===6&&n.getDate()>=27&&n.getDate()<=29,hat:null,bk:'#ffe9c0',ban:['#f3e3c0','#5a3a28'],deco:'thai'},
 science:{name:'วันวิทยาศาสตร์',hi:'วันวิทยาศาสตร์แห่งชาติ',on:n=>n.getMonth()===7&&n.getDate()>=16&&n.getDate()<=18,hat:null,bk:'#cfefff',ban:['#3b4a6b','#bfeaff'],deco:'science'}};
{const old={...FEST};for(const k of Object.keys(FEST))delete FEST[k];const order=['loykrathong','cny','father','mother','children','teacher','makha','visakha','asalha','okphansa','moon','thai','science','christmas','newyear','valentine','songkran','halloween'];for(const k of order)FEST[k]=old[k]||FEST2[k]}
