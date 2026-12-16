'use strict';
(()=>{
const by=s=>document.querySelector(s);
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID();
const all=()=>Array.isArray(data.extraTrips)?data.extraTrips:[];
const get=id=>all().find(t=>t.id===id&&!t.deleted);
const input=(n,l,v='',type='text',req=true)=>'<label>'+h(l)+'<input name="'+n+'" type="'+type+'" value="'+h(v)+'" '+(req?'required':'')+' maxlength="180"></label>';
const button=(id,label,cls='outline')=>'<button type="button" class="'+cls+'" id="'+id+'">'+h(label)+'</button>';
const back=()=>button('fpBack','여행 목록');
function bind(id,fn){by('#'+id)?.addEventListener('click',fn)}
function save(t){data.extraTrips=[...all().filter(x=>x.id!==t.id),t];record('여행 기록을 저장했어요.');}
function list(){
 const rows=all().filter(t=>!t.deleted).sort((a,b)=>String(b.start).localeCompare(String(a.start)));
 show('우리 가족 여행','<p class="meta">여행을 추가하고 일정, 준비물, 경비와 추억을 함께 관리하세요. 가족 동기화가 연결되면 전체 기록이 공유됩니다.</p>'+button('fpNew','새 여행 추가','primary wide')+'<section class="line"><h3>LA &amp; Las Vegas 2026</h3><p>미국 · 2026.12.24–12.31</p>'+button('fpLegacy','기존 여행 열기','outline wide')+'</section>'+rows.map((t,i)=>'<section class="line"><h3>'+h(t.name)+'</h3><p>'+h(t.country)+' · '+h(t.start)+' ~ '+h(t.end)+'</p><p class="meta">일정 '+(t.entries||[]).filter(e=>e.kind==='event').length+'개</p>'+button('fpOpen'+i,'여행 열기','outline wide')+'</section>').join(''));
 bind('fpNew',()=>edit());bind('fpLegacy',closeModal);rows.forEach((t,i)=>bind('fpOpen'+i,()=>detail(t.id)));
}
function edit(id){
 const t=get(id);
 show(t?'여행 정보 수정':'새 여행 추가','<form id="fpForm">'+input('name','여행 이름',t?.name)+input('country','국가 / 지역',t?.country)+input('start','출발일',t?.start,'date')+input('end','귀국일',t?.end,'date')+'<button class="primary wide">저장</button></form>'+back());
 bind('fpBack',list);
 by('#fpForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),name=f.get('name').trim(),country=f.get('country').trim(),start=f.get('start'),end=f.get('end');if(!name||!country||!start||!end||end<start)return toast('여행 이름과 날짜를 확인하세요.');const next={...t,id:t?.id||uid(),name,country,start,end,entries:t?.entries||[],updatedAt:new Date().toISOString()};save(next);detail(next.id)};
}
const labels={event:'일정',task:'준비물',reservation:'예약',expense:'경비',memory:'추억'};
function detail(id,kind='event'){
 const t=get(id);if(!t)return list();
 const entries=(t.entries||[]).filter(e=>e.kind===kind).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||String(a.time||'').localeCompare(String(b.time||'')));
 const totals={};for(const e of entries)if(kind==='expense')totals[e.currency]=(totals[e.currency]||0)+Number(e.amount||0);
 show(t.name,'<p>'+h(t.country)+' · '+h(t.start)+' ~ '+h(t.end)+'</p><div class="rowlinks">'+back()+button('fpEdit','여행 정보 수정')+button('fpDelete','여행 삭제')+'</div><div class="rowlinks">'+Object.entries(labels).map(([k,l])=>button('fpTab'+k,l,k===kind?'primary':'outline')).join('')+'</div>'+(kind==='expense'?'<p>합계: '+h(Object.entries(totals).map(([k,v])=>k+' '+v.toLocaleString('ko-KR')).join(' / ')||'0')+'</p>':'')+button('fpAdd',labels[kind]+' 추가','primary wide')+entries.map((e,i)=>'<section class="line"><h3>'+h(e.name)+'</h3><p>'+h([e.date,e.time,e.kind==='expense'?e.currency+' '+e.amount:e.reference].filter(Boolean).join(' · '))+'</p><p>'+h(e.note)+'</p><div class="rowlinks">'+(kind==='task'||kind==='event'?button('fpDone'+i,e.done?'완료 ✓':'미완료'): '')+button('fpEditRow'+i,'수정')+button('fpDelRow'+i,'삭제')+'</div></section>').join(''));
 bind('fpBack',list);bind('fpEdit',()=>edit(id));bind('fpDelete',()=>{if(confirm('여행을 삭제할까요? 기존 서버 버전은 유지됩니다.')){save({...t,deleted:true,updatedAt:new Date().toISOString()});list()}});
 Object.keys(labels).forEach(k=>bind('fpTab'+k,()=>detail(id,k)));bind('fpAdd',()=>editEntry(id,kind));
 entries.forEach((e,i)=>{bind('fpEditRow'+i,()=>editEntry(id,kind,e.id));bind('fpDelRow'+i,()=>{if(confirm('이 기록을 삭제할까요?')){save({...t,entries:t.entries.filter(x=>x.id!==e.id)});detail(id,kind)}});bind('fpDone'+i,()=>{save({...t,entries:t.entries.map(x=>x.id===e.id?{...x,done:!x.done}:x)});detail(id,kind)})});
}
function editEntry(id,kind,eid){
 const t=get(id);if(!t)return list();const e=t.entries.find(x=>x.id===eid);
 show(labels[kind]+' 기록','<form id="fpEntry">'+input('name','제목',e?.name)+ (kind==='task'?'':input('date','날짜',e?.date||t.start,'date'))+(kind==='event'?input('time','시간',e?.time,'time',false):'')+(kind==='expense'?'<label>금액<input name="amount" type="number" required min="0" max="100000000000" step="0.01" value="'+h(e?.amount??'')+'"></label><label>통화<input name="currency" maxlength="3" required value="'+h(e?.currency||'KRW')+'"></label>':'')+(['reservation','memory','event'].includes(kind)?input('reference',kind==='event'?'장소 / 주소':kind==='memory'?'사진 링크':'예약번호 / 링크',e?.reference,'text',false):'')+'<label>메모<textarea name="note" maxlength="1500">'+h(e?.note)+'</textarea></label><button class="primary wide">저장</button></form>'+button('fpCancel','취소'));
 bind('fpCancel',()=>detail(id,kind));by('#fpEntry').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target),name=f.get('name').trim(),date=f.get('date')||'';if(!name||(date&&(date<t.start||date>t.end)))return toast('제목과 여행 기간 내 날짜를 확인하세요.');const amount=Number(f.get('amount')||0),currency=String(f.get('currency')||'').toUpperCase();if(kind==='expense'&&(!Number.isFinite(amount)||amount<0||!/^[A-Z]{3}$/.test(currency)))return toast('금액과 통화를 확인하세요.');const row={id:e?.id||uid(),kind,name,date,time:f.get('time')||'',note:f.get('note')||'',reference:f.get('reference')||'',amount,currency,done:e?.done||false};save({...t,entries:[...t.entries.filter(x=>x.id!==row.id),row]});detail(id,kind)};
}
bind('fpTrips',list);
})();
