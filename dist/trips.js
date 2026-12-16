'use strict';
(()=>{
const by=s=>document.querySelector(s);
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID();
const all=()=>Array.isArray(data.extraTrips)?data.extraTrips:[];
const get=id=>all().find(t=>t.id===id&&!t.deleted);
const input=(n,l,v='',type='text',req=true)=>'<label>'+h(l)+'<input name="'+n+'" type="'+type+'" value="'+h(v)+'" '+(req?'required':'')+' maxlength="180"></label>';
const button=(id,label,cls='outline')=>'<button type="button" class="'+cls+'" id="'+id+'">'+h(label)+'</button>';
const back=()=>button('fpBack','← 전체 여행');
const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const directions=(q)=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(q);
const mapLink=(q,l='지도에서 보기',dir=false)=>'<a class="fpMap" target="_blank" rel="noopener noreferrer" href="'+h(dir?directions(q):maps(q))+'">'+h(l)+' ↗</a>';
const categories={event:['관광','맛집','쇼핑','숙소','교통','공연','휴식','기타'],task:['서류','의류','전자기기','세면·건강','예약','기타'],reservation:['항공','숙소','교통','식당','투어·공연','기타'],expense:['식비','숙박','교통','쇼핑','관광','기타'],memory:['일기','사진','기타']};
const defaults={일본:'JPY',미국:'USD',한국:'KRW',태국:'THB',유럽:'EUR'};
const select=(n,l,opts,v)=>'<label>'+h(l)+'<select name="'+n+'">'+[...new Set([...opts,...(v&&!opts.includes(v)?[v]:[])])].map(x=>'<option value="'+h(x)+'" '+(x===v?'selected':'')+'>'+h(x)+'</option>').join('')+'</select></label>';
let current=null,tab='event',filter='';
const imageCache=new Map();
const strip=x=>String(x||'').replace(/<[^>]*>/g,'');
async function wikiImage(query){
 if(imageCache.has(query))return imageCache.get(query);
 const promise=(async()=>{for(const lang of ['ko','en']){try{
 const u=new URL('https://'+lang+'.wikipedia.org/w/api.php');
 u.search=new URLSearchParams({action:'query',generator:'search',gsrsearch:query,gsrnamespace:'0',gsrlimit:'3',prop:'pageimages|info',inprop:'url',pithumbsize:'1000',format:'json',origin:'*'});
 const r=await fetch(u,{credentials:'omit',signal:AbortSignal.timeout(7000)});if(!r.ok)continue;
 const j=await r.json();const pages=Object.values(j.query?.pages||{}).sort((a,b)=>a.index-b.index);
 const p=pages.find(p=>p.thumbnail?.source?.startsWith('https://upload.wikimedia.org/')&&p.fullurl);
 if(p)return {src:p.thumbnail.source,url:p.fullurl,title:p.title};
 }catch{}}return null})();imageCache.set(query,promise);return promise;
}
function loadImages(root){root.querySelectorAll('[data-fpimage]').forEach(async el=>{const q=el.dataset.fpimage;if(!q)return;const result=await wikiImage(q);if(!result||!el.isConnected||el.dataset.fpimage!==q)return;const img=document.createElement('img');img.src=result.src;img.alt=result.title;img.loading='lazy';img.referrerPolicy='no-referrer';img.onload=()=>{if(!el.isConnected)return;el.classList.add('hasPhoto');el.prepend(img);const a=document.createElement('a');a.href=result.url;a.target='_blank';a.rel='noopener noreferrer';a.className='fpCredit';a.textContent='Wikipedia ↗';a.title='이미지 출처 및 라이선스 확인';el.append(a)};});}
const catCode={관광:'pin',맛집:'food',쇼핑:'bag',숙소:'bed',교통:'car',공연:'ticket',휴식:'coffee'};
const catIcon={관광:'pin',맛집:'food',쇼핑:'bag',숙소:'bed',교통:'car',공연:'ticket',휴식:'coffee'};
const imageQuery=t=>[t.destination||t.name.replace(/\b20\d\d\b/g,'').replace(/여행/g,''),t.country].join(' ').trim();

function route(id,kind='event'){const hash=id?'#trip/'+encodeURIComponent(id)+'/'+kind:'#trips';if(location.hash!==hash)location.hash=hash;else draw();}
function pageView(title,subtitle,body,trip=null){closeModal();by('#legacyTrip').hidden=true;const p=by('#fpPage');p.hidden=false;document.title=title+' · Our Footprints';p.innerHTML='<div class="fpTop"><a href="#trips" class="brand"><img src="mark.svg" width="37" height="37" alt="">Our Footprints</a><button class="outline" type="button" id="fpSync">가족 동기화</button></div><section class="hero fpHero" '+(trip?'data-fpimage="'+h(imageQuery(trip))+'"':'')+'><div class="kicker">'+h(trip?trip.country:subtitle)+'</div><h1>'+h(title)+'</h1>'+(trip?'<div class="range">'+h(trip.start)+' – '+h(trip.end)+'</div>':'')+'</section><p id="fpSyncStatus" class="meta">'+h(by('#familySyncStatus').textContent)+'</p>'+body;bind('fpSync',()=>window.familySync.open());loadImages(p);}
function draw(){const match=location.hash.match(/^#trip\/([^/]+)(?:\/([^/]+))?$/);if(match){let id;try{id=decodeURIComponent(match[1])}catch{return route(null)}if(id==='la-west-2026'){current=id;by('#fpPage').hidden=true;by('#legacyTrip').hidden=false;document.title='LA & Las Vegas · Our Footprints';closeModal();render();return}if(get(id)){detail(id,Object.hasOwn(labels,match[2])?match[2]:'event');return}}list();}
function dateButtons(t,selected){const out=[];let d=new Date(t.start+'T12:00:00Z'),end=new Date(t.end+'T12:00:00Z');for(let i=0;i<370&&d<=end;i++,d.setUTCDate(d.getUTCDate()+1)){const v=d.toISOString().slice(0,10);out.push('<button type="button" class="'+'date '+(selected===v?'active':'')+'" data-fpdate="'+v+'"><span>'+new Intl.DateTimeFormat('ko-KR',{weekday:'short',timeZone:'UTC'}).format(d)+'</span><b>'+d.getUTCDate()+'</b></button>')}return '<div class="dates fpDates"><button type="button" class="date '+(!selected?'active':'')+'" data-fpdate=""><span>보기</span><b>전체</b></button>'+out.join('')+'</div>';}

function bind(id,fn){by('#'+id)?.addEventListener('click',fn)}
function save(t){data.extraTrips=[...all().filter(x=>x.id!==t.id),t];record('여행 기록을 저장했어요.');}
function list(){
 current=null;filter='';
 const rows=all().filter(t=>!t.deleted).sort((a,b)=>String(b.start).localeCompare(String(a.start)));
 pageView('우리 가족 여행','FAMILY TRAVEL JOURNAL','<div class="fpSectionHead"><h2>여행 목록</h2>'+button('fpNew','+ 새 여행','primary')+'</div><div class="fpGrid"><article class="fpCard fpLA"><div class="fpCover"><span>🇺🇸 미국</span></div><div class="fpCardBody"><h3>LA &amp; Las Vegas 2026</h3><p>2026.12.24 – 12.31</p><p class="meta">일정 '+data.events.length+'개 · 준비물 '+data.tasks.length+'개</p>'+button('fpLegacy','여행 열기 →','primary wide')+'</div></article>'+rows.map((t,i)=>'<article class="fpCard"><div class="fpCover generic" data-fpimage="'+h(imageQuery(t))+'"><span>✈ '+h(t.country)+'</span></div><div class="fpCardBody"><h3>'+h(t.name)+'</h3><p>'+h(t.start)+' ~ '+h(t.end)+'</p><p class="meta">일정 '+(t.entries||[]).filter(e=>e.kind==='event').length+'개</p>'+button('fpOpen'+i,'여행 열기 →','primary wide')+'</div></article>').join('')+'</div>');
 bind('fpNew',()=>edit());bind('fpLegacy',()=>route('la-west-2026'));rows.forEach((t,i)=>bind('fpOpen'+i,()=>route(t.id)));
}
function edit(id){
 const t=get(id);
 show(t?'여행 정보 수정':'새 여행 추가','<form id="fpForm">'+input('name','여행 이름',t?.name)+input('country','국가 / 지역',t?.country)+input('destination','대표 도시 (이미지 검색용)',t?.destination||'','text',false)+input('start','출발일',t?.start,'date')+input('end','귀국일',t?.end,'date')+'<button class="primary wide">저장</button></form>'+back());
 bind('fpBack',list);
 by('#fpForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),name=f.get('name').trim(),country=f.get('country').trim(),start=f.get('start'),end=f.get('end');if(!name||!country||!start||!end||end<start)return toast('여행 이름과 날짜를 확인하세요.');const next={...t,id:t?.id||uid(),name,country,destination:String(f.get('destination')||'').trim(),start,end,entries:t?.entries||[],updatedAt:new Date().toISOString()};save(next);closeModal();route(next.id)};
}
const labels={event:'일정',task:'준비물',reservation:'예약',expense:'경비',memory:'추억',map:'지도'};
function detail(id,kind='event'){
 const t=get(id);if(!t)return route(null);if(current!==id||tab!==kind)filter=kind==='event'?t.start:'';current=id;tab=kind;
 const entries=(t.entries||[]).filter(e=>e.kind===kind&&(!filter||e.date===filter)).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||String(a.time||'').localeCompare(String(b.time||'')));
 const totals={};for(const e of entries)if(kind==='expense')totals[e.currency]=(totals[e.currency]||0)+Number(e.amount||0);
 const nav='<div class="fpTabs">'+Object.entries(labels).map(([k,l])=>button('fpTab'+k,l,k===kind?'primary':'outline')).join('')+'</div>';
 const mapsList=(t.entries||[]).filter(e=>e.kind==='event'&&e.reference);
 const content=kind==='map'?'<p>여행 지역과 저장한 장소를 Google 지도에서 확인하세요.</p>'+mapLink(t.name+' '+t.country,'여행 지역 검색')+mapsList.map(e=>'<section class="line"><h3>'+h(e.name)+'</h3><p>'+h(e.reference)+'</p><div class="rowlinks">'+mapLink(e.reference+' '+t.country)+mapLink(e.reference+' '+t.country,'길찾기',true)+'</div></section>').join(''): (['event','reservation','expense','memory'].includes(kind)?dateButtons(t,filter):'')+(kind==='expense'?'<div class="fpTotal">합계 '+h(Object.entries(totals).map(([k,v])=>k+' '+v.toLocaleString('ko-KR')).join(' / ')||'0')+'</div>':'')+button('fpAdd','+ '+labels[kind]+' 추가','primary wide')+(entries.length?'':'<p class="fpEmpty">아직 기록이 없어요. 첫 '+labels[kind]+'을 추가해 보세요.</p>')+entries.map((e,i)=>'<article class="fpEntry"><div class="fpEntryMeta">'+h([e.date,e.time,e.category,e.kind==='expense'?e.currency+' '+e.amount:''].filter(Boolean).join(' · '))+'</div><h3>'+h(e.name)+'</h3><p>'+h(e.reference)+'</p><p>'+h(e.note)+'</p><div class="rowlinks">'+(kind==='event'?mapLink((e.reference||e.name)+' '+t.country)+mapLink((e.reference||e.name)+' '+t.country,'길찾기',true):'')+(kind==='task'||kind==='event'||kind==='reservation'?button('fpDone'+i,e.done?'완료 ✓':'미완료'): '')+button('fpEditRow'+i,'수정')+button('fpDelRow'+i,'삭제')+'</div></article>').join('');
 const timeline=kind==='event'?dateButtons(t,filter)+'<div class="dayHead"><div class="daytitle"><span class="daytag">'+(filter?'DAY '+(Math.round((Date.parse(filter)-Date.parse(t.start))/86400000)+1):'전체')+'</span><h2>여행 일정</h2></div>'+button('fpAdd','+ 일정 추가','outline add')+'</div><div class="timeline">'+(entries.length?entries.map((e,i)=>'<div class="stop '+(e.done?'checked':'')+'"><time>'+h(e.time||'미정')+'</time><span class="node"></span><article><div class="thumb blank fpThumb" data-fpimage="'+h((e.reference||e.name)+' '+(t.destination||t.name)+' '+t.country)+'"><span>'+h(e.category||'장소')+'</span></div><div class="stopText"><div class="cap"><b class="mobileTime">'+h(e.time||'미정')+'</b><span class="label '+(catCode[e.category]||'pin')+'">'+h(e.category||'기타')+'</span>'+(!filter?'<small>'+h(e.date)+'</small>':'')+'</div><button class="stopTitle" id="fpEditRow'+i+'">'+h(e.name)+'</button><p>'+h(e.reference)+'</p><p>'+h(e.note)+'</p><div class="cardActions">'+mapLink((e.reference||e.name)+' '+t.country,'Google 지도')+mapLink((e.reference||e.name)+' '+t.country,'길찾기',true)+button('fpDelRow'+i,'삭제','light')+'</div></div><button class="tick '+(e.done?'done':'')+'" id="fpDone'+i+'" aria-label="완료 표시"><span>✓</span></button></article></div>').join(''):'<div class="empty">아직 일정이 없어요.</div>')+'</div>':content;
 const count=(t.entries||[]).filter(e=>e.kind==='event'),done=count.filter(e=>e.done).length;
 const sidebar='<aside><section class="panel progress"><h3>여행 진행률</h3><p>방문 완료 '+done+' / '+count.length+'</p><progress max="'+Math.max(1,count.length)+'" value="'+done+'"></progress></section><section class="panel"><h3>여행 지도</h3><p>등록한 장소와 이동 경로를 확인하세요.</p>'+mapLink(imageQuery(t),'Google 지도')+'</section></aside>';
 pageView(t.name,t.country+' · '+t.start+' ~ '+t.end,'<div class="rowlinks">'+back()+button('fpEdit','여행 정보 수정')+button('fpDelete','여행 삭제')+'</div>'+nav+(kind==='event'?'<div class="columns"><div class="schedule">'+timeline+'</div>'+sidebar+'</div>':content),t);
 bind('fpBack',()=>route(null));bind('fpEdit',()=>edit(id));bind('fpDelete',()=>{if(confirm('여행을 삭제할까요? 기존 서버 버전은 유지됩니다.')){save({...t,deleted:true,updatedAt:new Date().toISOString()});route(null)}});
 Object.keys(labels).forEach(k=>bind('fpTab'+k,()=>route(id,k)));bind('fpAdd',()=>editEntry(id,kind));
 by('#fpPage').querySelectorAll('[data-fpdate]').forEach(b=>b.onclick=()=>{filter=b.dataset.fpdate;detail(id,kind)});
 entries.forEach((e,i)=>{bind('fpEditRow'+i,()=>editEntry(id,kind,e.id));bind('fpDelRow'+i,()=>{if(confirm('이 기록을 삭제할까요?')){save({...t,entries:t.entries.filter(x=>x.id!==e.id)});detail(id,kind)}});bind('fpDone'+i,()=>{save({...t,entries:t.entries.map(x=>x.id===e.id?{...x,done:!x.done}:x)});detail(id,kind)})});
}
function editEntry(id,kind,eid){
 const t=get(id);if(!t)return list();const e=t.entries.find(x=>x.id===eid);
 show(labels[kind]+' 기록','<form id="fpEntry">'+input('name',kind==='event'?'장소 또는 일정 이름':'제목',e?.name)+select('category','분류',categories[kind]||['기타'],e?.category)+(kind==='task'?'':input('date','날짜',e?.date||filter||t.start,'date'))+(kind==='event'?input('time','시간',e?.time,'time',false):'')+(kind==='expense'?'<label>금액<input name="amount" type="number" required min="0" max="100000000000" step="0.01" value="'+h(e?.amount??'')+'"></label>'+select('currency','통화',['KRW','JPY','USD','EUR','THB','TWD','SGD','HKD','VND','GBP','AUD','CAD','CNY'],e?.currency||Object.entries(defaults).find(([k])=>t.country.includes(k))?.[1]||'KRW')+'':'')+(['reservation','memory','event'].includes(kind)?input('reference',kind==='event'?'장소 / 주소':kind==='memory'?'사진 링크':'예약번호 / 링크',e?.reference,'text',false):'')+(kind==='event'?'<div class="rowlinks"><button type="button" class="outline" id="fpSearchPlace">Google 지도에서 장소 검색 ↗</button></div><p class="meta">지도에서 주소를 복사해 장소 / 주소 칸에 붙여넣으세요.</p>':'')+'<label>메모<textarea name="note" maxlength="1500">'+h(e?.note)+'</textarea></label><button class="primary wide">저장</button></form>'+button('fpCancel','취소'));
 bind('fpCancel',()=>detail(id,kind));bind('fpSearchPlace',()=>{const f=by('#fpEntry');window.open(maps((f.elements.reference.value||f.elements.name.value||t.name)+' '+t.country),'_blank','noopener,noreferrer')});by('#fpEntry').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target),name=f.get('name').trim(),date=f.get('date')||'';if(!name||(date&&(date<t.start||date>t.end)))return toast('제목과 여행 기간 내 날짜를 확인하세요.');const amount=Number(f.get('amount')||0),currency=String(f.get('currency')||'').toUpperCase();if(kind==='expense'&&(!Number.isFinite(amount)||amount<0||!/^[A-Z]{3}$/.test(currency)))return toast('금액과 통화를 확인하세요.');const row={id:e?.id||uid(),kind,name,category:f.get('category'),date,time:f.get('time')||'',note:f.get('note')||'',reference:f.get('reference')||'',amount,currency,done:e?.done||false};save({...t,entries:[...t.entries.filter(x=>x.id!==row.id),row]});detail(id,kind)};
}
bind('fpTrips',()=>route(null));window.addEventListener('hashchange',()=>{draw();window.scrollTo(0,0)});window.addEventListener('fp-data-change',()=>{if(!by('#fpPage').hidden&&!md.open){if(current&&get(current))detail(current,tab);else if(!current)list()}});if(!location.hash||location.hash==='#plan'){if(new URLSearchParams(location.search).has('day'))route('la-west-2026');else route(null)}else draw();
})();
