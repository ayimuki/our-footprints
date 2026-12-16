'use strict';
function laExpenseConfig(){
 const date=d=>'2026-12-'+String(d).padStart(2,'0');
 return {id:'la-west-2026',start:'2026-12-24',end:'2026-12-31',date:date(activeDay),timezone:'America/Los_Angeles',defaultCurrency:'USD',
 rows:()=> (data.journal||[]).map(r=>({...r,date:r.date||date(r.day)})),
 links:()=>[...data.events.filter(e=>e.day>0).map(e=>({id:e.id,kind:'event',name:e.name,date:date(e.day)})),...(data.journal||[]).filter(r=>r.kind==='reservation').map(r=>({id:r.id,kind:'reservation',name:r.name,date:r.date||date(r.day)}))],
 budgets:()=>data.expenseBudgets||{},setBudget:(c,n)=>{const before=data.expenseBudgets;data.expenseBudgets={...before,[c]:n};if(!store()){data.expenseBudgets=before;toast('저장 실패');return false}return true},
 save:r=>{const old=data.journal;data.journal=[...(old||[]).filter(x=>x.id!==r.id),{...r,day:r.date>='2026-12-23'&&r.date<='2026-12-31'?Number(r.date.slice(-2)):(old||[]).find(x=>x.id===r.id)?.day||24}];if(!store()){data.journal=old;toast('저장 실패');return false}return true},
 remove:id=>{const old=data.journal;data.journal=(old||[]).filter(x=>x.id!==id);if(!store()){data.journal=old;toast('저장 실패');return false}return true},
 open:()=>{closeModal();navTo('journal')}
 };
}
function renderLaExpenses(){const root=$('#laExpenseRoot');if($('#legacyTrip').hidden){if(root)root.innerHTML='';return}fpExpenses.render(root,laExpenseConfig());const b=$('#laOtherRecords');if(b)b.onclick=()=>openOtherJournal()}
function openJournal(){closeModal();navTo('journal')}
function openLaLinkedExpense(e){const cfg=laExpenseConfig(),cat={food:'식비',coffee:'식비',car:'교통',plane:'교통',bed:'숙박',bag:'쇼핑',museum:'관광',pin:'관광'}[e.cat]||'기타';fpExpenses.editor(cfg,{name:e.name,date:e.day?'2026-12-'+String(e.day).padStart(2,'0'):cfg.date,category:cat,link_type:'event',link_id:e.id,link_name:e.name})}
function openOtherJournal(){
 const rows=(data.journal||[]).filter(r=>r.kind!=='expense');
 show('예약 · 여행 일기','<form id="journalForm"><label>종류<select name="kind"><option value="reservation">예약</option><option value="memory">여행 일기</option></select></label><label>날짜<select name="day">'+selectDates(activeDay)+'</select></label>'+field('name','제목','',100)+field('reference','예약번호 또는 사진/바우처 링크','',500,false)+'<label>메모<textarea name="note" maxlength="1500"></textarea></label><button class="primary wide">기록 추가</button></form><div id="journalRows">'+rows.map(r=>'<section class="line"><b>'+esc(r.name)+'</b><p>12/'+esc(r.day)+' · '+esc(r.kind==='reservation'?'예약':'일기')+'</p><p>'+esc(r.note)+'</p><p>'+esc(r.reference)+'</p><button type="button" class="outline" data-jedit="'+esc(r.id)+'">수정</button> <button type="button" class="danger" data-jdelete="'+esc(r.id)+'">삭제</button></section>').join('')+'</div>');
 const form=$('#journalForm');let editing=null;
 form.onsubmit=e=>{e.preventDefault();const f=new FormData(form),prior=rows.find(x=>x.id===editing),row={...prior,id:editing||uid(),kind:f.get('kind'),day:Number(f.get('day')),name:f.get('name').trim(),reference:f.get('reference').trim(),note:f.get('note').trim()};if(!row.name)return;data.journal=[...(data.journal||[]).filter(r=>r.id!==row.id),row];record('기록을 저장했어요.');openOtherJournal()};
 $('#journalRows').onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=rows.find(x=>x.id===(b.dataset.jedit||b.dataset.jdelete));if(!r)return;if(b.dataset.jdelete){if(!confirm('기록을 삭제할까요?'))return;data.journal=(data.journal||[]).filter(x=>x.id!==r.id);record('기록을 삭제했어요.');openOtherJournal();return}editing=r.id;for(const k of ['kind','day','name','reference','note'])form.elements[k].value=r[k]??'';form.querySelector('button').textContent='수정 저장';form.scrollIntoView({block:'start'})};
}
