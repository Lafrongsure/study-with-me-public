/* features/tasks.js — รายการงาน */
/* ---------- tasks ---------- */
function saveTasks(){LS.set('tasks',tasks);renderTasks();pushPresence();renderList()}
function current(){const p=tasks.find(t=>t.p&&!t.d);return p?p.t:''}
function renderTasks(){
  $('#tasks').innerHTML=tasks.length?tasks.map(t=>`<li class="${t.d?'dn':''} ${t.p?'pin':''}" data-id="${t.id}"><input type="checkbox" ${t.d?'checked':''} aria-label="เสร็จแล้ว"><span>${esc(t.t)}</span><button class="ib" data-act="pin" aria-pressed="${!!t.p}" aria-label="ตั้งเป็นงานที่กำลังทำ"><svg width="20" height="20" viewBox="0 0 24 24" fill="${t.p?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6-4.5-4.2 6.1-.8z"/></svg></button><button class="ib" data-act="del" aria-label="ลบ"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join(''):'<li style="display:block;color:var(--mute)">ยังไม่มีงาน เพิ่มงานแรกของวันได้เลย</li>';
  const c=current();$('#cur').innerHTML=c?`กำลังทำ: <b>${esc(c)}</b>`:'ยังไม่ได้เลือกงาน';
}
$('#addForm').onsubmit=e=>{e.preventDefault();const v=$('#newTask').value.trim();if(!v)return;tasks.push({id:Date.now(),t:v,d:false,p:!current()});$('#newTask').value='';$('#sampleNote').hidden=true;saveTasks()};
$('#tasks').onclick=e=>{const li=e.target.closest('li[data-id]');if(!li)return;const t=tasks.find(x=>x.id==li.dataset.id);if(!t)return;
  if(e.target.matches('input[type=checkbox]')){t.d=e.target.checked;if(t.d&&t.p){t.p=false;const n=tasks.find(x=>!x.d);if(n)n.p=true}}
  else{const b=e.target.closest('[data-act]');if(!b)return;if(b.dataset.act==='del')tasks=tasks.filter(x=>x!==t);else{const on=!t.p;tasks.forEach(x=>x.p=false);t.p=on}}
  saveTasks()};
if(!sample)$('#sampleNote').hidden=true;
