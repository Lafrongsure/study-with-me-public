let loungeOpen=false; /* เปิดหน้าห้องพักอยู่หรือไม่ */
/* core/state.js — สถานะหลักของแอป: ชื่อ ตัวละคร ชุด ฉาก ตัวจับเวลา งาน และข้อมูลห้อง */
/* ---------- state ---------- */
let len=Object.assign({focus:25,short:5,long:15,rounds:4},LS.get('len',{}));
let T={mode:'focus',dur:len.focus*60,left:len.focus*60,running:false,endsAt:0,el:0,st:0};
const myClock=()=>T.mode==='free'?(T.running?(Date.now()-T.st)/1000:T.el):T.left;
let cycle=LS.get('cycle',0),stats=LS.get('stats',{}),tasks=LS.get('tasks',null);
const sample=!tasks;
if(!tasks)tasks=[{id:1,t:'อ่านสรุปบทที่ 3',d:false,p:true},{id:2,t:'ทำแบบฝึกหัดท้ายบท 5 ข้อ',d:false,p:false},{id:3,t:'ทบทวนโน้ตเมื่อวาน',d:true,p:false}];
let nick=LS.get('nick',''),animal=LS.get('animal','chick');
if(!ANIMALS[animal])animal='chick';
let bg=LS.get('bg','library');
if(!SCENES[bg])bg='library';
let bgT=0;
let fit=cleanFit(LS.get('fit',{})),pickFit=cleanFit(fit),slot='h';
let pickA=animal,pickBg=bg,rmode='new';
let roomCode=null,roomNs,R=null,userNs=null,unsubs=[],peers=[],myPeer=null,pendingJoin=null;
const seenCheer={},names={},asked=new Set();
const me={x:-1+Math.random()*3,z:3.6,act:'idle',face:1,tx:null,tz:null,after:null,walking:false,seat:-1};
