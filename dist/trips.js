'use strict';
(()=>{
const by=s=>document.querySelector(s);
const h=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>crypto.randomUUID();
const all=()=>Array.isArray(data.extraTrips)?data.extraTrips:[];
const LEGACY='la-west-2026';
const legacy=()=>({...fpModel.legacyTrip(data),destination:data.legacyTripMeta?.destination||''});
const get=id=>id===LEGACY?legacy():all().find(t=>t.id===id&&!t.deleted);
const input=(n,l,v='',type='text',req=true)=>'<label>'+h(l)+'<input name="'+n+'" type="'+type+'" value="'+h(v)+'" '+(req?'required':'')+' maxlength="180"></label>';
const button=(id,label,cls='outline')=>'<button type="button" class="'+cls+'" id="'+id+'">'+h(label)+'</button>';
const back=()=>button('fpBack','← 전체 여행');
const ib=(id,i,l,cls='outline')=>'<button type="button" class="'+cls+'" id="'+id+'">'+ic(i,18)+h(l)+'</button>';
const planeArt="<svg class=\"planeart\" aria-hidden=\"true\" viewBox=\"0 0 136 70\" fill=\"none\"><path stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-dasharray=\"4 6\" d=\"M2 53C40 70 76 35 59 24C36 10 23 75 93 29\"/><path fill=\"currentColor\" transform=\"translate(104 20) rotate(14) translate(-16 -16) scale(1.55)\" d=\"M22.2 1.6c-1.6-1.6-3.5-.3-4.9 1l-4.7 4.6-9.5-2L1 7.3l7.7 4.1-4.5 5-3.1-.5L0 17.1l4.2 2.4 2.5 4.3L8 22.5l-.7-3.2 5-4.4 4.2 7.7 2-2.1-2-9.5 4.6-4.7c1.5-1.6 2.5-3.3 1.1-4.7Z\"/></svg>";
const navItems=[['event','calendar','여행 일정'],['reservation','ticket','예약 관리'],['task','list','준비물'],['expense','edit','여행 기록']];

const maps=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const directions=(q)=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(q);
const mapLink=(q,l='지도에서 보기',dir=false)=>'<a class="fpMap" target="_blank" rel="noopener noreferrer" href="'+h(dir?directions(q):maps(q))+'">'+h(l)+' ↗</a>';
const categories={event:['관광','맛집','쇼핑','숙소','교통','공연','휴식','기타'],task:['서류','의류','전자기기','세면·건강','예약','기타'],reservation:['항공','숙소','교통','식당','투어·공연','기타'],expense:['식비','숙박','교통','쇼핑','관광','기타'],memory:['일기','사진','기타']};
const defaults={일본:'JPY',미국:'USD',한국:'KRW',태국:'THB',유럽:'EUR'};
const select=(n,l,opts,v)=>'<label>'+h(l)+'<select name="'+n+'">'+[...new Set([...opts,...(v&&!opts.includes(v)?[v]:[])])].map(x=>'<option value="'+h(x)+'" '+(x===v?'selected':'')+'>'+h(x)+'</option>').join('')+'</select></label>';
let current=null,tab='event',filter='',fpMapCleanup=null,fpUndo=null;
const imageCache=new Map();
const normalizeImage=x=>String(x||'').normalize('NFKC').replace(/20\d{2}|여행|가족|일정/g,'').replace(/\s+/g,' ').trim();
const plain=x=>new DOMParser().parseFromString(String(x||''),'text/html').body.textContent.trim();
const kobeCover={src:'covers/kobe.jpg',fallback:'https://upload.wikimedia.org/wikipedia/commons/c/ca/Meriken_Park_at_night.jpg',url:'https://commons.wikimedia.org/wiki/File:Meriken_Park_at_night.jpg',title:'Meriken Park at night',credit:'Kakidai · CC BY-SA 4.0',license:'https://creativecommons.org/licenses/by-sa/4.0/'};
function isKobeCover(q){return /(?:고베|神戸|kobe)/i.test(q)&&!/포트타워|포트 타워|port tower|하버랜드|harborland|메리켄|meriken|기타노|kitano/i.test(q);}
async function api(host,params){
 const u=new URL('https://'+host+'/w/api.php');u.search=new URLSearchParams({format:'json',formatversion:'2',origin:'*',...params});
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),9000);
 try{const r=await fetch(u,{credentials:'omit',signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(timer)}
}
async function fileInfo(name){
 if(!name)return null;
 const j=await api('commons.wikimedia.org',{action:'query',titles:'File:'+name,prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'960'});
 const m=j.query?.pages?.[0]?.imageinfo?.[0],e=m?.extmetadata;
 if(!m||!e)return null;const license=plain(e.LicenseShortName?.value),artist=plain(e.Artist?.value);
 if(!/^(CC BY(?:-SA)?(?: |$)|CC0|Public domain|PD)/i.test(license))return null;
 const src=m.thumburl||m.url;
 if(!src?.startsWith('https://upload.wikimedia.org/'))return null;
 return {src,fallback:m.url,url:m.descriptionurl,title:name,credit:[artist||'Wikimedia Commons',license].join(' · ').slice(0,180),license:plain(e.LicenseUrl?.value)};
}
const aliases={'고베':'고베시','Kobe':'Kobe','오사카':'오사카시','도쿄':'도쿄','교토':'교토시','후쿠오카':'후쿠오카시','삿포로':'삿포로시'};
async function wikiImage(query,subject,cover){
 const q=normalizeImage(query),primary=normalizeImage(subject)||q;if(!q)return null;
 if(cover&&isKobeCover(primary))return kobeCover;
 const key=JSON.stringify([q,primary,cover]);
 if(imageCache.has(key))return imageCache.get(key);
 const p=(async()=>{
  const title=aliases[primary]||primary;
  for(const lang of /[가-힣]/.test(title)?['ko','en']:['en','ko']){
   for(const mode of ['exact','search']){
    try{
     const params={action:'query',prop:'pageimages|info',inprop:'url',piprop:'thumbnail|name',pilicense:'free',pithumbsize:'960',redirects:'1'};
     if(mode==='exact')params.titles=title;
     else Object.assign(params,{generator:'search',gsrsearch:primary,gsrnamespace:'0',gsrlimit:'4'});
     const j=await api(lang+'.wikipedia.org',params);
     const pages=(j.query?.pages||[]).filter(x=>!x.missing&&x.pageimage).sort((a,b)=>(a.index||0)-(b.index||0));
     const match=pages.find(x=>{const a=normalizeImage(x.title).toLowerCase().replace(/\s/g,''),b=primary.toLowerCase().replace(/\s/g,'');return mode==='exact'||a.includes(b)||b.includes(a)});
     if(match){const info=await fileInfo(match.pageimage);if(info)return info}
    }catch{}
   }
  }
  return null;
 })();imageCache.set(key,p);
 const result=await p;if(!result)imageCache.delete(key);return result;
}
const loadedPhotos=new Map();
function resolvedPhoto(result){
 const key=result.src;if(loadedPhotos.has(key))return loadedPhotos.get(key);
 const p=(async()=>{for(const src of [...new Set([result.src,result.fallback].filter(Boolean))]){
   const verified=await new Promise(resolve=>{const img=new Image();let timer;const finish=v=>{clearTimeout(timer);img.onload=img.onerror=null;resolve(v)};img.referrerPolicy='no-referrer';img.onload=()=>finish(img.naturalWidth>0?img.src:null);img.onerror=()=>finish(null);timer=setTimeout(()=>finish(null),12000);img.src=src;});
   if(verified)return verified;
 }return null;})();loadedPhotos.set(key,p);p.then(src=>{if(!src)loadedPhotos.delete(key)});return p;
}
function paintPhoto(el,src,result){
 // Same background-image rendering as the original LA hero; no separate transparent image layer.
 el.style.backgroundImage='url('+JSON.stringify(src)+')';
 el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.classList.add('hasPhoto');
 el.dataset.fpImageState='loaded';delete el.dataset.fpLoading;
 el.querySelector(':scope > .fpCredit')?.remove();
 const a=document.createElement('a');a.href=result.url;a.target='_blank';a.rel='noopener noreferrer';a.className='fpCredit';a.textContent=result.credit;a.title=result.title+' · '+result.credit;el.append(a);
}
function loadImages(root){
 root.querySelectorAll('[data-fpimage]').forEach(async el=>{
  const q=el.dataset.fpimage,subject=el.dataset.fpsubject||q,cover=!el.classList.contains('fpThumb');
  if(!q||el.dataset.fpLoading===q||el.classList.contains('hasPhoto'))return;
  el.dataset.fpLoading=q;const result=await wikiImage(q,subject,cover);
  const src=result?await resolvedPhoto(result):null;
  if(!el.isConnected||el.dataset.fpimage!==q)return;
  if(src)paintPhoto(el,src,result);
  else{delete el.dataset.fpLoading;el.dataset.fpImageState='unavailable';}
 });
}
const catCode={관광:'pin',맛집:'food',쇼핑:'bag',숙소:'bed',교통:'car',공연:'ticket',휴식:'coffee'};
const catIcon={관광:'pin',맛집:'food',쇼핑:'bag',숙소:'bed',교통:'car',공연:'ticket',휴식:'coffee'};
const imageQuery=t=>[t.destination||t.name.replace(/\b20\d\d\b/g,'').replace(/여행/g,''),t.country].join(' ').trim();

function route(id,kind='event'){const hash=id?'#trip/'+encodeURIComponent(id)+'/'+kind:'#trips';if(location.hash!==hash)location.hash=hash;else draw();}
function pageView(title,subtitle,body,trip=null){
 if(fpMapCleanup){fpMapCleanup();fpMapCleanup=null;}
 closeModal();by('#legacyTrip').hidden=true;const p=by('#fpPage');p.hidden=false;document.title=title+' · Our Footprints';
 const nav=trip?'<nav aria-label="여행 메뉴">'+navItems.map(([k,i,l])=>'<button type="button" id="fpNav'+k+'" '+((k===tab||(k==='expense'&&tab==='memory'))?'aria-current="page"':'')+'>'+ic(i,20)+h(l)+'</button>').join('')+'</nav>':'';
 p.innerHTML='<header><div class="wrap bar"><a href="#trips" class="brand"><img src="mark.svg" width="37" height="37" alt="">Tripnote</a>'+nav+'<div class="group">'+(trip?ib('fpSave','save','일정 저장','primary'):'')+'<button type="button" class="iconbtn" id="fpMore" aria-label="여행 설정 및 백업">'+ic('more',23)+'</button></div></div></header><main class="wrap"><section class="hero fpHero" '+(trip?'data-fpimage="'+h(imageQuery(trip))+'" data-fpsubject="'+h(normalizeImage(trip.destination||trip.name))+'"':'')+'><div class="kicker">'+ic('pin',16)+h(trip?trip.country:subtitle)+'</div><h1><span>'+h(title)+'</span>'+planeArt+'</h1>'+(trip?'<div class="range">'+ic('calendar',18)+'<span>'+h(trip.start)+' – '+h(trip.end)+'</span></div>'+(trip.timezone?'<div id="fpLocalClock" class="fpLocalClock">'+h(clockFor(trip))+'</div>':''):'')+'</section><div id="fpSyncBar" class="rowlinks"><span id="fpSyncStatus" class="meta">'+h(by('#familySyncStatus').textContent)+'</span>'+button('fpSync','가족 동기화')+'</div>'+(!saved?'<div class="warn">이 브라우저에 저장할 수 없어요. 설정에서 백업하세요.</div>':'')+body+'<footer><a href="#trips">전체 여행</a><span>Tripnote · Our Footprints</span></footer></main>';
 bind('fpSync',()=>window.familySync.open());bind('fpMore',()=>trip?tripSettings(trip.id):settings());bind('fpSave',()=>record('이 브라우저에 저장했어요.'));
 if(trip)navItems.forEach(([k])=>bind('fpNav'+k,()=>route(trip.id,k)));loadImages(p);
}
function openImport(){
 show('ChatGPT 여행 계획 가져오기','<p class="meta">ChatGPT에서 여행을 계획하고, 전용 JSON을 복사해 붙여넣으세요. 기존 여행에는 영향을 주지 않아요.</p><div class="settings">'+ib('fpCopyPrompt','edit','ChatGPT용 요청문 복사','soft')+'</div><form id="fpImportForm"><label>여행 계획 JSON<textarea name="payload" rows="9" maxlength="350000" required placeholder="ChatGPT에서 받은 JSON 붙여넣기"></textarea></label><label>또는 JSON 파일 선택<input id="fpImportFile" type="file" accept=".json,application/json,text/plain"></label><div id="fpImportError" role="alert" class="meta"></div><div class="formActions">'+button('fpImportCancel','취소')+'<button class="primary">미리보기</button></div></form>');
 bind('fpImportCancel',closeModal);bind('fpCopyPrompt',async()=>{try{await navigator.clipboard.writeText(fpImportPrompt);toast('ChatGPT 요청문을 복사했어요.')}catch{show('ChatGPT용 요청문','<textarea rows="12" readonly id="fpPromptText">'+h(fpImportPrompt)+'</textarea><p class="meta">전체를 복사해서 ChatGPT에 붙여넣으세요.</p>'+button('fpPromptBack','가져오기로 돌아가기'));bind('fpPromptBack',openImport)}});
 const form=by('#fpImportForm'),error=by('#fpImportError');
 by('#fpImportFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>1400000){error.textContent='파일이 너무 커요.';return}try{form.elements.payload.value=await f.text();error.textContent=''}catch{error.textContent='파일을 읽지 못했어요.'}};
 form.onsubmit=e=>{e.preventDefault();try{previewImport(parseTripImport(form.elements.payload.value))}catch(err){error.textContent=err.message}};
}
function previewImport(t){
 const counts={};for(const e of t.entries)counts[e.kind]=(counts[e.kind]||0)+1;
 const duplicate=[legacy(),...all().filter(x=>!x.deleted)].some(x=>x.name===t.name&&x.start===t.start&&x.end===t.end);
 show('가져오기 미리보기','<h3>'+h(t.name)+'</h3><p>'+h(t.country)+' · '+h(t.start)+' ~ '+h(t.end)+'</p><p>'+h(Object.entries(counts).map(([k,n])=>labels[k]+' '+n+'개').join(' · ')||'기록 없음')+'</p>'+(duplicate?'<p class="warn">같은 이름과 기간의 여행이 있어요. 새 여행으로 별도 생성됩니다.</p>':'')+'<p class="meta">모든 예약 및 방문은 미확정 상태로 시작해요. 기존 여행을 덮어쓰지 않습니다.</p>'+t.entries.slice(0,30).map(e=>'<section class="line"><b>'+h(e.name)+'</b><p>'+h([labels[e.kind],e.date,e.time,e.category].filter(Boolean).join(' · '))+'</p></section>').join('')+(t.entries.length>30?'<p>외 '+(t.entries.length-30)+'개</p>':'')+'<div class="formActions">'+button('fpImportBack','취소')+'<button class="primary" id="fpImportConfirm">새 여행으로 등록</button></div>');
 bind('fpImportBack',closeModal);bind('fpImportConfirm',()=>{if(blocked)return toast('저장 오류가 있어 백업을 먼저 확인하세요.');const previous=data.extraTrips;const next={...t,id:uid(),entries:t.entries.map(e=>({...e,id:uid()})),updatedAt:new Date().toISOString(),importVersion:1};data.extraTrips=[...all(),next];if(!store()){data.extraTrips=previous;return toast('저장 실패: 기존 여행은 변경하지 않았어요.')}closeModal();route(next.id);toast('새 여행을 등록했어요.')});
}
window.fpOpenImport=openImport;
function exportTrip(id){const t=id===LEGACY?fpModel.legacyTrip(data,locations,Object.fromEntries(data.events.map(e=>[e.id,atlas.pairFor(e.addr||e.name)]))):get(id);if(!t)return;const {entries,dayTitles,id:ignored,deleted,updatedAt,...meta}=t;const payload={format:'our-footprints-trip-backup',version:1,trip:meta,dayTitles:dayTitles||{},entries};const a=document.createElement('a');a.download='Our-Footprints-trip.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)}
window.fpExportTrip=exportTrip;
function openTripSwitcher(){
 const rows=[legacy(),...all().filter(t=>!t.deleted)].sort((a,b)=>String(b.start).localeCompare(String(a.start)));
 show('다른 여행 보기','<div class="settings">'+rows.map((t,i)=>'<button type="button" id="fpSwitch'+i+'" class="'+(current===t.id?'soft':'outline')+'">'+ic('plane',19)+'<span style="text-align:left;flex:1;min-width:0;white-space:normal">'+h(t.name)+'<small style="display:block;background:none;padding:0;color:var(--sub)">'+h(t.start)+' – '+h(t.end)+'</small></span>'+(current===t.id?ic('check',17):'')+'</button>').join('')+ib('fpSwitchHome','list','전체 여행 목록')+ib('fpSwitchNew','plus','새 여행 추가','primary')+ib('fpSwitchImport','edit','ChatGPT 계획 가져오기','soft')+'</div>');
 rows.forEach((t,i)=>bind('fpSwitch'+i,()=>{closeModal();route(t.id)}));
 bind('fpSwitchHome',()=>{closeModal();route(null)});bind('fpSwitchNew',()=>edit());bind('fpSwitchImport',openImport);
}
window.fpOpenTripMenu=openTripSwitcher;
function tripSettings(id){
 show('저장 및 설정','<div class="settings">'+ib('fpSettingsTrips','plane','다른 여행 보기','soft')+ib('fpSettingsEdit','edit','여행 정보 수정')+(fpUndo?.id===id?ib('fpSettingsUndo','edit','마지막 수정 취소'):'')+button('fpSettingsSync','가족 동기화 설정','primary')+button('fpSettingsExport','이 여행 백업 내보내기')+button('fpSettingsBackup','전체 백업 파일 내려받기')+button('fpSettingsHome','전체 여행 목록')+button('fpSettingsDelete','여행 삭제','danger')+'</div>');
 bind('fpSettingsTrips',openTripSwitcher);bind('fpSettingsEdit',()=>edit(id));bind('fpSettingsUndo',()=>{if(fpUndo?.id!==id)return;if(JSON.stringify(get(id))!==fpUndo.after){fpUndo=null;return toast('다른 기기에서 수정한 내용이 있어 실행 취소할 수 없어요.')}const previous=fpUndo.before;fpUndo=null;data.extraTrips=all().map(t=>t.id===id?previous:t);closeModal();record('마지막 수정을 취소했어요.');route(id,tab)});bind('fpSettingsSync',()=>window.familySync.open());bind('fpSettingsExport',()=>exportTrip(id));bind('fpSettingsBackup',()=>{const a=document.createElement('a');a.download='Our-Footprints.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)});bind('fpSettingsHome',()=>{closeModal();route(null)});bind('fpSettingsDelete',()=>{const t=get(id);if(id!==LEGACY&&t&&confirm('여행을 삭제할까요? 이전 서버 버전은 유지됩니다.')){save({...t,deleted:true});closeModal();route(null)}});
}
function draw(){const match=location.hash.match(/^#trip\/([^/]+)(?:\/([^/]+))?$/);if(match){let id;try{id=decodeURIComponent(match[1])}catch{return route(null)}if(id==='la-west-2026'){if(fpMapCleanup){fpMapCleanup();fpMapCleanup=null}current=id;by('#fpPage').hidden=true;by('#legacyTrip').hidden=false;document.title=legacy().name+' · Our Footprints';closeModal();render();applyLegacyMeta();return}if(get(id)){detail(id,Object.hasOwn(labels,match[2])?match[2]:'event');return}}list();}
function dateButtons(t,selected){const out=[];let d=new Date(t.start+'T12:00:00Z'),end=new Date(t.end+'T12:00:00Z');for(let i=0;i<370&&d<=end;i++,d.setUTCDate(d.getUTCDate()+1)){const v=d.toISOString().slice(0,10);out.push('<button type="button" class="'+'date '+(selected===v?'active':'')+'" data-fpdate="'+v+'"><span>'+new Intl.DateTimeFormat('ko-KR',{weekday:'short',timeZone:'UTC'}).format(d)+'</span><b>'+d.getUTCDate()+'</b></button>')}return '<div class="dates fpDates"><button type="button" class="date '+(!selected?'active':'')+'" data-fpdate=""><span>보기</span><b>전체</b></button>'+out.join('')+'</div>';}

function bind(id,fn){by('#'+id)?.addEventListener('click',fn)}
function save(t){if(t.id!==LEGACY){const before=get(t.id);if(before)fpUndo={id:t.id,before:structuredClone(before),after:JSON.stringify(t)};}if(t.id===LEGACY){const {id,entries,start,end,...meta}=t;data.legacyTripMeta=meta;}else data.extraTrips=[...all().filter(x=>x.id!==t.id),t];record('여행 기록을 저장했어요.');}
function applyLegacyMeta(){const m=data.legacyTripMeta||{},t=legacy(),hero=by('#legacyTrip .hero');if(!hero)return;const title=by('#legacyTrip footer span');if(title)title.textContent='Tripnote · '+t.name;if(m.name&&m.name!=='LA & Las Vegas 2026')by('#city').textContent=m.name;if(m.country&&m.country!=='미국')by('#country').innerHTML=ic('pin',16)+h(m.country);const q=m.destination?imageQuery(t):'';if(hero.dataset.fpimage!==q){hero.querySelectorAll(':scope > img,:scope > .fpCredit').forEach(n=>n.remove());hero.classList.remove('hasPhoto');hero.style.removeProperty('background-image');hero.style.removeProperty('background-size');hero.style.removeProperty('background-position');hero.dataset.fpimage=q;hero.dataset.fpsubject=m.destination||'';delete hero.dataset.fpLoading;if(q)loadImages(by('#legacyTrip'))}}

function list(){
 current=null;filter='';const t=legacy(),rows=all().filter(t=>!t.deleted).sort((a,b)=>String(b.start).localeCompare(String(a.start)));
 pageView('우리 가족 여행','FAMILY TRAVEL JOURNAL','<div class="fpSectionHead"><h2>여행 목록</h2>'+'<div class="rowlinks">'+ib('fpNew','plus','새 여행','primary')+ib('fpImport','edit','ChatGPT 가져오기','outline')+'</div>'+'</div><div class="fpGrid"><article class="fpCard fpLA"><div class="fpCover" '+(t.destination?'data-fpimage="'+h(imageQuery(t))+'" data-fpsubject="'+h(normalizeImage(t.destination||t.name))+'"':'')+'><span>'+h(t.country)+'</span></div><div class="fpCardBody"><h3>'+h(t.name)+'</h3><p>'+h(t.start)+' – '+h(t.end)+'</p><p class="meta">일정 '+data.events.length+'개 · 준비물 '+data.tasks.length+'개</p><div class="rowlinks">'+button('fpLegacy','여행 열기','primary')+ib('fpEditLegacy','edit','수정')+'</div></div></article>'+rows.map((t,i)=>'<article class="fpCard"><div class="fpCover generic" data-fpimage="'+h(imageQuery(t))+'" data-fpsubject="'+h(normalizeImage(t.destination||t.name))+'"><span>'+h(t.country)+'</span></div><div class="fpCardBody"><h3>'+h(t.name)+'</h3><p>'+h(t.start)+' ~ '+h(t.end)+'</p><p class="meta">일정 '+(t.entries||[]).filter(e=>e.kind==='event').length+'개</p><div class="rowlinks">'+button('fpOpen'+i,'여행 열기','primary')+ib('fpListEdit'+i,'edit','수정')+'</div></div></article>').join('')+'</div>');
 bind('fpNew',()=>edit());bind('fpImport',openImport);bind('fpLegacy',()=>route(LEGACY));bind('fpEditLegacy',()=>edit(LEGACY));rows.forEach((t,i)=>{bind('fpOpen'+i,()=>route(t.id));bind('fpListEdit'+i,()=>edit(t.id))});
}
function edit(id){
 const t=get(id),isLegacy=id===LEGACY;
 show(t?'여행 정보 수정':'새 여행 추가','<form id="fpForm">'+input('name','여행 이름',t?.name)+input('country','국가 / 지역',t?.country)+input('destination','대표 도시 (자동 이미지)',t?.destination||'','text',false)+input('timezone','현지 시간대 (예: Asia/Tokyo)',t?.timezone||'','text',false)+(isLegacy?'<p class="meta">기존 LA 여행 날짜는 항공편·예약·일정과 연결되어 있어 2026.12.24–12.31로 유지해요.</p>':'<div class="fields">'+input('start','출발일',t?.start,'date')+input('end','귀국일',t?.end,'date')+'</div>')+'<div class="formActions">'+button('fpEditCancel','취소')+'<button class="primary">저장</button></div></form>');
 bind('fpEditCancel',closeModal);
 by('#fpForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),name=f.get('name').trim(),country=f.get('country').trim(),start=isLegacy?t.start:f.get('start'),end=isLegacy?t.end:f.get('end');if(!name||!country||!start||!end||end<start)return toast('여행 이름과 날짜를 확인하세요.');if(!isLegacy&&(Date.parse(end)-Date.parse(start))/86400000>369)return toast('여행 기간은 최대 370일이에요.');if(!isLegacy&&t?.entries?.some(r=>r.date&&(r.date<start||r.date>end)))return toast('기존 기록 날짜가 새 여행 기간 밖에 있어요. 일정을 먼저 조정하세요.');const timezone=String(f.get('timezone')||'').trim();if(timezone){try{new Intl.DateTimeFormat('en',{timeZone:timezone})}catch{return toast('시간대를 확인하세요.')}}const next={...t,id:t?.id||uid(),name,country,timezone,destination:String(f.get('destination')||'').trim(),start,end,entries:t?.entries||[],updatedAt:new Date().toISOString()};save(next);closeModal();route(next.id)};
}
const labels={event:'일정',task:'준비물',reservation:'예약',expense:'경비',memory:'추억',map:'지도'};
function safeWebsite(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function clockFor(t){try{return t.timezone?new Intl.DateTimeFormat('ko-KR',{timeZone:t.timezone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()):''}catch{return ''}}
function eventPair(e){const lat=e.latitude,lon=e.longitude;return Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<85&&Math.abs(lon)<=180?[lat,lon]:atlas.parsePair(e.address||e.reference||'')}
function mapPoints(t,rows){return rows.map(e=>({id:e.id,q:e.address||e.reference||e.name+' '+t.country,xy:eventPair(e),name:e.name,time:e.time||'',done:!!e.done,note:eventPair(e)?'저장된 위치 · 실제 장소 확인':'핀 위치 미지정'}))}
function mapOpts(t,rows){return {generic:true,title:filter?filter.slice(5).replace('-','월 ')+'일 지도':'여행 지도',onSavePin:(p,xy)=>{const latest=get(t.id);if(!latest)return;save({...latest,entries:latest.entries.map(e=>e.id===p.id?{...e,latitude:xy[0],longitude:xy[1]}:e)});detail(t.id,tab);toast('지도에 위치를 저장했어요.')},routeFor:p=>{const i=rows.findIndex(e=>e.id===p.id);if(i<1)return null;return legUrl(t,rows[i-1],rows[i])}}}
function legUrl(t,a,b){const q=e=>eventPair(e)?.join(',')||e.address||e.reference||e.name+' '+t.country;const mode=/도보|walk/i.test(b.transport||'')?'walking':/대중교통|전철|지하철|버스|기차|transit/i.test(b.transport||'')?'transit':'driving';return 'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(q(a))+'&destination='+encodeURIComponent(q(b))+'&travelmode='+mode}
function detail(id,kind='event'){
 const t=get(id);if(!t)return route(null);if(id===LEGACY)return route(LEGACY);if(current!==id||tab!==kind)filter=kind==='event'?t.start:'';current=id;tab=kind;
 const allRows=t.entries||[],entries=fpModel.byDate(t,kind,filter);
 const count=allRows.filter(e=>e.kind==='event'),done=count.filter(e=>e.done).length,book=allRows.filter(e=>e.kind==='reservation'),hotels=allRows.filter(e=>e.category==='숙소'&&['event','reservation'].includes(e.kind)),taskRows=allRows.filter(e=>e.kind==='task'),taskDone=taskRows.filter(e=>e.done).length;
 const search=e=>eventPair(e)?.join(',')||e.address||e.reference||e.name+' '+t.country;
 const pcard=(title,icon,rows,empty,action)=>'<section class="panel"><div class="panelhead"><h3>'+ic(icon,22)+h(title)+'</h3></div>'+(rows.length?rows.slice(0,8).map(e=>'<div class="bres"><div class="thumb blank fpThumb">'+ic(e.category==='숙소'?'bed':icon,26)+'</div><div class="btext"><b>'+h(e.name)+'</b><div>'+h(e.date||'')+'</div></div></div>').join(''):'<p>'+h(empty)+'</p>')+action+'</section>';
 const sidebar='<aside>'+pcard('항공편','plane',book.filter(e=>e.category==='항공'),'항공편을 등록해 보세요.',ib('fpSideFlight','plus','항공편 추가','soft wide'))+pcard('예약 관리','ticket',book,'아직 예약 내역이 없어요.',ib('fpSideBook','ticket','예약 관리','soft wide'))+pcard('숙소','bed',hotels,'숙소를 등록해 보세요.',ib('fpSideHotel','plus','숙소 추가','soft wide'))+'<section class="panel progress"><div class="panelhead"><h3>'+ic('route',21)+'전체 방문 기록</h3><b>'+done+' / '+count.length+'</b></div><progress max="'+Math.max(1,count.length)+'" value="'+done+'"></progress></section></aside>';
 const dayTitle=t.dayTitles?.[filter]|| (filter?filter.slice(5).replace('-','/')+' 여행 일정':'여행 일정');
 const rowCard=(e,i)=>(i?'<div class="leg"><a class="leglink" target="_blank" rel="noopener noreferrer" href="'+h(legUrl(t,entries[i-1],e))+'">'+ic('route',16)+h([e.transport,e.duration].filter(Boolean).join(' · ')||'이동 경로 확인')+'</a></div>':'')+'<div class="stop '+(e.done?'checked':'')+'"><time>'+h(e.time||'미정')+'</time><span class="node"></span><article><div class="thumb blank fpThumb" data-fpimage="'+h(e.name+' '+(t.destination||t.name)+' '+t.country)+'" data-fpsubject="'+h(e.name)+'">'+ic(catIcon[e.category]||'pin',32)+'</div><div class="stopText"><div class="cap"><b class="mobileTime">'+h(e.time||'미정')+'</b><span class="label '+(catCode[e.category]||'pin')+'">'+h(e.category||'기타')+'</span>'+(!filter?'<small>'+h(e.date)+'</small>':'')+'</div><button class="stopTitle" id="fpDetailRow'+i+'">'+h(e.name)+'</button><p>'+h(e.note||e.reference)+'</p><div class="cardActions">'+mapLink(search(e),'Google 지도')+'<i></i>'+ib('fpDetailAction'+i,'clock','상세 정보','light')+'<i></i>'+ib('fpEditRow'+i,'edit','편집','light')+'</div></div><button class="tick '+(e.done?'done':'')+'" id="fpDone'+i+'" aria-label="방문 완료"><span>'+ic('check',17)+'</span></button></article></div>';
 let body='';
 if(kind==='event'){
 const duplicates=entries.filter(e=>e.time&&entries.filter(x=>x.time===e.time).length>1);
 const dayMap=entries.length?'<section class="atlasPanel" id="fpDailyMap" aria-label="하루 지도"></section>':'<div class="empty">일정을 추가하면 하루 지도가 표시돼요.</div>';
 const warning=duplicates.length?'<div class="warn">같은 시각에 일정이 두 개 이상 있어요. 방문 시각을 확인하세요.</div>':'';

 body=dateButtons(t,filter)+'<div class="columns"><div class="schedule"><div class="dayHead"><div class="daytitle"><span class="daytag">'+(filter?'DAY '+(Math.round((Date.parse(filter)-Date.parse(t.start))/86400000)+1):'전체')+'</span><button id="fpDayTitle" class="titlebutton">'+h(dayTitle)+ic('edit',17)+'</button></div><div class="group">'+ib('fpRoute','route','동선')+ib('fpAdd','plus','일정 추가','outline add')+'</div></div>'+warning+dayMap+'<div class="timeline">'+(entries.length?entries.map(rowCard).join(''):'<div class="empty">아직 일정이 없어요.</div>')+'</div></div>'+sidebar+'</div>';
 }else if(kind==='task'){
 body='<div class="columns other packing"><div><div class="dayHead"><h2>준비물 체크리스트</h2>'+ib('fpAdd','plus','항목 추가','outline add')+'</div><div class="panel packtop"><div class="panelhead"><strong>'+taskDone+'개 준비 완료</strong><b>'+taskDone+' / '+taskRows.length+'</b></div><progress max="'+Math.max(1,taskRows.length)+'" value="'+taskDone+'"></progress></div>'+[...new Set(entries.map(e=>e.category||'기타'))].map(g=>'<section class="panel pack"><h3>'+h(g)+'</h3>'+entries.map((e,i)=>(e.category||'기타')===g?'<div class="task '+(e.done?'checked':'')+'"><button class="tick '+(e.done?'done':'')+'" id="fpDone'+i+'" aria-label="준비 완료"><span>'+ic('check',16)+'</span></button><button class="taskname" id="fpDetailRow'+i+'">'+h(e.name)+'</button>'+ib('fpEditRow'+i,'edit','','iconbtn')+'</div>':'').join('')+'</section>').join('')+'</div>'+sidebar+'</div>';
 }else if(kind==='reservation'){
 body='<div class="columns other"><div><section class="panel bookings"><div class="panelhead"><h3>'+ic('ticket',22)+'예약 관리</h3>'+ib('fpAdd','plus','예약 추가','outline add')+'</div>'+(entries.length?entries.map((e,i)=>'<div class="bres"><div class="thumb blank fpThumb">'+ic(catIcon[e.category]||'ticket',26)+'</div><div class="btext"><b>'+h(e.name)+'</b><div>'+h(e.date)+' <span class="'+(e.done?'bookstat':'pending')+'">'+(e.done?'예약 완료':'예약 미확정')+'</span></div><p>'+h(e.reference)+'</p></div>'+ib('fpEditRow'+i,'edit','편집','light')+'<button class="tick '+(e.done?'done':'')+'" id="fpDone'+i+'" aria-label="예약 상태"><span>'+ic('check',16)+'</span></button></div>').join(''):'<p>아직 예약 내역이 없어요.</p>')+'</section></div>'+sidebar+'</div>';
 }else if(kind==='map'){
 body='<section class="panel other"><div class="panelhead"><h3>'+ic('map',22)+'여행 지도</h3>'+button('fpBackDay','일정으로')+'</div>'+mapLink(imageQuery(t),'여행 지역 검색')+count.map(e=>'<div class="bres"><div class="btext"><b>'+h(e.name)+'</b><div>'+h(e.date)+' · '+h(e.time)+'</div></div>'+mapLink(search(e),'지도')+mapLink(search(e),'길찾기',true)+'</div>').join('')+'</section>';
 }else{
 const totals={};for(const e of entries)if(kind==='expense')totals[e.currency]=(totals[e.currency]||0)+Number(e.amount||0);
 body='<div class="columns other"><div><section class="panel"><div class="panelhead"><h3>'+ic('edit',22)+'여행 기록</h3>'+ib('fpAdd','plus',labels[kind]+' 추가','outline add')+'</div><div class="rowlinks">'+button('fpExpense','경비',kind==='expense'?'primary':'outline')+button('fpMemory','추억',kind==='memory'?'primary':'outline')+'</div>'+(kind==='expense'?'<p class="fpTotal">'+h(Object.entries(totals).map(([k,v])=>k+' '+v.toLocaleString('ko-KR')).join(' / ')||'0')+'</p>':'')+(entries.length?entries.map((e,i)=>'<div class="bres"><div class="btext"><b>'+h(e.name)+'</b><div>'+h([e.date,e.category,kind==='expense'?e.currency+' '+e.amount:''].filter(Boolean).join(' · '))+'</div><p>'+h(e.note)+'</p></div>'+ib('fpEditRow'+i,'edit','편집','light')+'</div>').join(''):'<p>아직 기록이 없어요.</p>')+'</section></div>'+sidebar+'</div>';
 }
 pageView(t.name,t.country,body,t);
 const panel=by('#fpDailyMap');if(panel&&entries.length)fpMapCleanup=atlas.mount(panel,mapPoints(t,entries),mapOpts(t,entries));
 const clock=by('#fpLocalClock');if(clock)clock.textContent=clockFor(t);
 bind('fpBackDay',()=>route(id));bind('fpAdd',()=>editEntry(id,kind));bind('fpSideBook',()=>route(id,'reservation'));bind('fpSideHotel',()=>editEntry(id,'reservation',undefined,'숙소'));bind('fpSideFlight',()=>editEntry(id,'reservation',undefined,'항공'));bind('fpMapOpen',()=>route(id,'map'));bind('fpExpense',()=>route(id,'expense'));bind('fpMemory',()=>route(id,'memory'));
 bind('fpDayTitle',()=>{if(!filter)return toast('날짜를 먼저 선택하세요.');show('하루 제목 바꾸기','<form id="fpTitleForm">'+input('title','하루 제목',dayTitle)+'<button class="primary wide">저장</button></form>');by('#fpTitleForm').onsubmit=e=>{e.preventDefault();save({...t,dayTitles:{...t.dayTitles,[filter]:new FormData(e.target).get('title').trim()}});detail(id,kind)}});
 bind('fpRoute',()=>{show('하루 이동 동선',entries.length?entries.map((e,i)=>'<div class="segment"><div class="routepoint"><b>'+(i+1)+'</b><strong>'+h(e.name)+'</strong></div>'+(i?'<a class="maplink" target="_blank" rel="noopener noreferrer" href="'+h('https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(search(entries[i-1]))+'&destination='+encodeURIComponent(search(e)))+'">Google 지도 길찾기 ↗</a>':'')+'</div>').join(''):'<p>아직 일정이 없어요.</p>')});
 by('#fpPage').querySelectorAll('[data-fpdate]').forEach(b=>b.onclick=()=>{filter=b.dataset.fpdate;detail(id,kind)});
 entries.forEach((e,i)=>{const info=()=>{show(e.name,'<div class="detailtitle"><div class="thumb blank fpThumb" data-fpimage="'+h(e.name+' '+t.country)+'" data-fpsubject="'+h(e.name)+'">'+ic(catIcon[e.category]||'pin',28)+'</div><div><h3>'+h(e.name)+'</h3><p>'+h([e.date,e.time,e.category].filter(Boolean).join(' · '))+'</p></div></div><section class="line"><b>장소 / 주소</b><p>'+h(e.address||e.reference||'미등록')+'</p><div class="rowlinks">'+mapLink(search(e),'Google 지도')+ib('fpDetailPin','pin','지도 · 핀 위치')+'</div></section><section class="line"><b>운영시간</b><p>'+h(e.hours||'미확인')+'</p>'+(safeWebsite(e.website)?'<a class="external" target="_blank" rel="noopener noreferrer" href="'+h(safeWebsite(e.website))+'">공식 사이트 ↗</a>':'')+'</section><section class="line"><b>이동 정보</b><p>'+h([e.transport,e.duration].filter(Boolean).join(' · ')||'미등록')+'</p></section><section class="line"><b>메모</b><p>'+h(e.note||'')+'</p></section><div class="rowlinks">'+ib('fpDetailEdit','edit','편집')+'</div>');loadImages(md);bind('fpDetailPin',()=>{closeModal();atlas.open(mapPoints(t,[e]),{...mapOpts(t,[e]),focus:true})});bind('fpDetailEdit',()=>editEntry(id,kind,e.id))};bind('fpDetailRow'+i,kind==='event'?info:()=>editEntry(id,kind,e.id));bind('fpDetailAction'+i,info);bind('fpEditRow'+i,()=>editEntry(id,kind,e.id));bind('fpDone'+i,()=>{save({...t,entries:t.entries.map(x=>x.id===e.id?{...x,done:!x.done}:x)});detail(id,kind)})});
}
function editEntry(id,kind,eid,preset){
 const t=get(id);if(!t)return list();const e=t.entries.find(x=>x.id===eid);
 show(labels[kind]+' 기록','<form id="fpEntry">'+input('name',kind==='event'?'장소 또는 일정 이름':'제목',e?.name)+select('category','분류',categories[kind]||['기타'],e?.category||preset)+(kind==='task'?'':input('date','날짜',e?.date||filter||t.start,'date'))+(kind==='event'?input('time','시간',e?.time,'time',false):'')+(kind==='expense'?'<label>금액<input name="amount" type="number" required min="0" max="100000000000" step="0.01" value="'+h(e?.amount??'')+'"></label>'+select('currency','통화',['KRW','JPY','USD','EUR','THB','TWD','SGD','HKD','VND','GBP','AUD','CAD','CNY'],e?.currency||Object.entries(defaults).find(([k])=>t.country.includes(k))?.[1]||'KRW')+'':'')+(['reservation','memory','event'].includes(kind)?input('reference',kind==='event'?'장소 / 주소':kind==='memory'?'사진 링크':'예약번호 / 링크',e?.reference,'text',false):'')+(kind==='event'?input('address','정확한 주소',e?.address,'text',false)+input('hours','운영시간',e?.hours,'text',false)+input('website','공식 사이트 (HTTPS)',e?.website,'url',false)+select('transport','이전 장소에서 이동',['미정','도보','자동차','대중교통','택시','기차','비행기','기타'],e?.transport||'미정')+input('duration','소요시간 (예: 15분)',e?.duration,'text',false)+input('coordinates','위도, 경도 (선택)',eventPair(e||{})?.join(', ')||'','text',false):'')+(kind==='event'?'<div class="rowlinks"><button type="button" class="outline" id="fpSearchPlace">Google 지도에서 장소 검색 ↗</button></div><p class="meta">지도에서 주소를 복사해 장소 / 주소 칸에 붙여넣으세요.</p>':'')+'<label>메모<textarea name="note" maxlength="1500">'+h(e?.note)+'</textarea></label><button class="primary wide">저장</button></form>'+button('fpCancel','취소'));
 if(e){const b=document.createElement('button');b.type='button';b.className='danger wide';b.textContent='기록 삭제';b.onclick=()=>{if(confirm('이 기록을 삭제할까요?')){save({...t,entries:t.entries.filter(x=>x.id!==e.id)});closeModal();route(id,kind)}};by('#fpEntry').append(b)}bind('fpCancel',closeModal);bind('fpSearchPlace',()=>{const f=by('#fpEntry');window.open(maps((f.elements.reference.value||f.elements.name.value||t.name)+' '+t.country),'_blank','noopener,noreferrer')});by('#fpEntry').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target),name=f.get('name').trim(),date=f.get('date')||'';if(!name||(date&&(date<t.start||date>t.end)))return toast('제목과 여행 기간 내 날짜를 확인하세요.');const amount=Number(f.get('amount')||0),currency=String(f.get('currency')||'').toUpperCase();if(kind==='expense'&&(!Number.isFinite(amount)||amount<0||!/^[A-Z]{3}$/.test(currency)))return toast('금액과 통화를 확인하세요.');const row={...e,id:e?.id||uid(),kind,name,category:f.get('category'),date,time:f.get('time')||'',note:f.get('note')||'',reference:f.get('reference')||'',amount,currency,done:e?.done||false};if(kind==='event'){const website=String(f.get('website')||'').trim();if(website&&!safeWebsite(website))return toast('공식 사이트는 HTTPS 주소만 입력하세요.');const coords=String(f.get('coordinates')||'').trim(),pair=coords?atlas.parsePair(coords):null;if(coords&&!pair)return toast('위도, 경도를 숫자로 입력하세요.');Object.assign(row,{address:f.get('address')||'',hours:f.get('hours')||'',website,transport:f.get('transport')||'',duration:f.get('duration')||''});if(pair){row.latitude=pair[0];row.longitude=pair[1]}else{delete row.latitude;delete row.longitude}}save(fpModel.replaceEntry(t,row));closeModal();route(id,kind)};
}
setInterval(()=>{const el=by('#fpLocalClock'),t=current&&get(current);if(el&&t)el.textContent=clockFor(t)},30000);window.fpEditLegacy=()=>edit(LEGACY);window.addEventListener('hashchange',()=>{draw();window.scrollTo(0,0)});window.addEventListener('fp-data-change',()=>{if(!by('#legacyTrip').hidden)applyLegacyMeta();else if(!by('#fpPage').hidden&&!md.open){if(current&&get(current))detail(current,tab);else list()}});if(!location.hash||location.hash==='#plan'){if(new URLSearchParams(location.search).has('day'))route('la-west-2026');else route(null)}else draw();
})();
