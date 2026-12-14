/* main.js — จุดเริ่มต้น: เริ่มทุกระบบตามลำดับ */
$('#meBtn').onclick=openJoin;
todCheck(true);
festSelUI();
init3();
makeThumbs();
renderActs();
renderMus();
renderLens();
renderTimer();
renderTasks();
renderStats();
renderList();
requestAnimationFrame(frame);
setTimeout(hideHint,9000);
openJoin();
setTimeout(()=>checkUnlocks(true),1500); /* ถ้าโฟกัสสะสมถึงเกณฑ์แล้วจะเด้งหน้าฉลองให้ */
