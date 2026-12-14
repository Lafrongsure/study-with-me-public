/* festivals/menu.js — เมนูเลือกธีมเทศกาล ป้าย และคำทักทาย */
function festBanUI(){const id=curFest(),b=$('#festBan');b.hidden=!id;if(id){const F=FEST[id];b.textContent=F.hi;b.style.background=F.ban[0];b.style.color=F.ban[1]}}
function festSelUI(){festBanUI();const a=autoFest();$('#festSel').innerHTML=`<option value="auto">อัตโนมัติ (${a?FEST[a].name:'ไม่มีเทศกาลตอนนี้'})</option><option value="off">ปิดธีม</option>`+Object.entries(FEST).map(([k,f])=>`<option value="${k}">${f.name}</option>`).join('');$('#festSel').value=festPref;
  const id=curFest();$('#festChip').classList.toggle('on',!!id)}
$('#festSel').onchange=e=>{festPref=e.target.value;LS.set('fest',festPref);festSelUI();if(typeof fxSet==='function')fxSet(curTod());if(renderer){const c=curScene;curScene=null;buildScene(c||bg)}for(const a of A.values())a.key='';renderList();if(mOn)setProf(bg);const id=curFest();toast(id?'เปลี่ยนเป็นธีม'+FEST[id].name+'แล้ว':'ปิดธีมเทศกาลแล้ว')};
function festGreet(){const id=curFest();if(!id)return;const k=id+'|'+dkey();if(LS.get('festGreet','')===k)return;LS.set('festGreet',k);setTimeout(()=>{toast(FEST[id].hi+'! ตอนนี้แอปแต่งธีม'+FEST[id].name+'ให้แล้วนะ');hearts(actorEl('me'))},1200)}
