'use strict';
const icons={
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h.1M8 17h1m3 0h1',
 ticket:'M4 5h16q2 0 2 2v3a2 2 0 0 0 0 4v3q0 2-2 2H4q-2 0-2-2v-3a2 2 0 0 0 0-4V7q0-2 2-2M15 5v2m0 4v2m0 4v2',
 list:'M9 5H6q-2 0-2 2v13q0 1 2 1h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6',
 save:'M4 3h12l5 5v12q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM8 3v6h7V3M7 21v-8h10v8',
 more:'M5 12h.1m6.9 0h.1m6.9 0h.1',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M12 6v6l4 2.5',
 plus:'M12 4v16M4 12h16',close:'m6 6 12 12M6 18 18 6',check:'m5 12 4 4L19 6',
 edit:'m4 16-1 5 5-1L21 7a1 1 0 0 0 0-1l-3-3a1 1 0 0 0-1 0ZM14 6l4 4',
 plane:'M21 3q-2-2-5 1l-4 4-8-2-2 2 7 4-4 5-3-1-1 1 4 2 2 4 1-1-1-3 5-4 4 7 2-2-2-8 4-4q3-3 1-5',
 bed:'M2 5v15m20-2H2M22 20v-7q0-3-3-3h-8v5M2 15h20M8 10a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
 food:'M3 3v6q0 3 4 3t4-3V3M7 3v18M20 3q-5 1-5 11h5M20 3v18',
 bag:'M4 7h16l1 14H3ZM9 10V6a3 3 0 1 1 6 0v4',
 museum:'M2 9h20L12 3ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
 car:'M3 18V11l2-6h14l2 6v7ZM3 11h18M4 18v2h2v-2m12 0v2h2v-2M6 14.5h2m8 0h2',
 walk:'M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4M5 12l2-3 5-2 4 5h3M12 7l-2 7 5 3 2 5M10 14l-2 4-4 3',
 coffee:'M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6ZM17 10h2a3 3 0 0 1 0 6h-2M6 3v2m4-2v2m4-2v2',
 star:'m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z',
 map:'m2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3Zm7-3v15m6-12v15',
 route:'M8 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10m6 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6m0-10v.4',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4',
 moon:'M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12Z'
};
const ic=(n,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==='more'?3.5:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+(icons[n]||icons.star)+'"/></svg>';
const $=s=>document.querySelector(s),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),uid=()=>crypto.randomUUID();
const btn=(action,txt,cls='',id='',label='')=>'<button type="button" class="'+cls+'" data-a="'+action+'" data-id="'+esc(id)+'" '+(label?'aria-label="'+esc(label)+'"':'')+'>'+txt+'</button>';
// Use real, user-activated links. A WebView may discard a new-window request.
const mapsRoot='https://www.google.com/maps/';
const link=(url,txt,cls='')=>'<a class="'+cls+'" '+(url.startsWith(mapsRoot)?'data-maps target="_top"':'target="_blank"')+' rel="noopener noreferrer" href="'+esc(url)+'">'+txt+'</a>';
const mapQuery=e=>String(e.addr||'').trim()||String(e.name||'').trim();
const mapUrl=e=>mapsRoot+'search/?api=1&query='+encodeURIComponent(mapQuery(e));
const directionsUrl=(from,to,walk)=>from===to?mapUrl({addr:to}):mapsRoot+'dir/?api=1&origin='+encodeURIComponent(from)+'&destination='+encodeURIComponent(to)+'&travelmode='+(walk?'walking':'driving');
const noMap=e=>prep.includes(e.key)||vgstays.includes(e.key)&&!e.addr;
const mapLink=(e,txt='지도')=>prep.includes(e.key)?btn('pack',ic('list',16)+'준비물','maplink'):noMap(e)?btn('hotel',ic('bed',16)+'숙소 등록','maplink'):link(mapUrl(e),ic('pin',16)+txt,'maplink');
const key='family-west-2026-2',md=$('#modal');
function localClock(){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'America/Los_Angeles',month:'2-digit',year:'numeric',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(v=>[v.type,v.value]));
 $('#localtime').innerHTML=ic(+p.hour>=6&&+p.hour<17?'sun':'moon',17)+'미서부 '+p.hour+':'+p.minute;
 return p.year==='2026'&&p.month==='12'&&days.includes(+p.day)?+p.day:24
}
let data=initial(),page='plan',activeDay=localClock(),saved=true,first=true,undo=null,toastTimer,blocked=false;
const linkedDay=Number(new URLSearchParams(location.search).get('day'));
if(days.includes(linkedDay))activeDay=linkedDay;
function valid(d){
 const st=(v,n=400)=>typeof v==='string'&&v.length<=n;
 return d&&d.version===1&&st(d.vegas.name)&&st(d.vegas.addr)&&st(d.hotel.name)&&st(d.hotel.addr)&&Array.isArray(d.titles)&&d.titles.length===9&&d.titles.every(s=>st(s))&&
 typeof d.lunch==='boolean'&&Number.isFinite(d.stamp)&&Array.isArray(d.events)&&Array.isArray(d.tasks)&&d.events.length<=1200&&d.tasks.length<=1200&&
 ['center','villa'].every(id=>d.events.some(e=>e.id===id&&e.key===id))&&
 [...d.events,...d.tasks].every(e=>st(e.id,75)&&/^[a-zA-Z0-9-]+$/.test(e.id)&&st(e.name)&&typeof e.done==='boolean')&&
 new Set([...d.events,...d.tasks].map(e=>e.id)).size===d.events.length+d.tasks.length&&d.tasks.every(e=>st(e.group))&&
 d.events.every(e=>(days.includes(e.day)||(e.day===0&&['center','villa'].includes(e.id)))&&Object.hasOwn(categories,e.cat)&&(!e.key||Object.hasOwn(locations,e.key))&&st(e.addr)&&st(e.note,1500)&&st(e.travel)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time))
}
try{const prev=localStorage.getItem(key);if(prev){const d=JSON.parse(prev);if(!valid(d))throw Error();data=updateVegas(d)}}catch{blocked=true;saved=false}
function store(){
 if(blocked)return false;
 try {data.stamp=Date.now();localStorage.setItem(key,JSON.stringify(data));saved=true}catch{saved=false}
 return saved
}
function toast(msg,back=false){const t=$('#toast');clearTimeout(toastTimer);t.innerHTML=esc(msg)+(back?btn('undo','실행 취소'):'');t.classList.add('open');toastTimer=setTimeout(()=>t.classList.remove('open'),back?6500:2400)}
function record(msg='',back=false){if(!back){undo=null;$('#toast').classList.remove('open')}store();render();if(msg)toast(saved?msg:'저장할 수 없어요. 백업을 내려받으세요.',back)}
function show(title,body){md.innerHTML='<div class="modalHead"><h2 id="modalTitle">'+esc(title)+'</h2>'+btn('close',ic('close',23),'iconbtn','','닫기')+'</div><div class="modalBody">'+body+'</div>';if(!md.open)md.showModal();md.scrollTop=0;$('.modalBody').scrollTop=0;document.body.classList.add('modalOn')}
function closeModal(){md.close();document.body.classList.remove('modalOn')}
md.oncancel=()=>{document.body.classList.remove('modalOn')};
md.onclick=e=>{if(e.target===md){let r=md.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientY>r.bottom||e.clientX>r.right)closeModal()}};
const byId=id=>data.events.find(x=>x.id===id);
const bookings=()=>[byId('center'),byId('villa')];
const customHotel=()=>data.hotel.addr!==hotelAddress||data.hotel.name!==hotelName;
const isBooking=e=>['center','villa'].includes(e.id);
const atWestin=()=>data.vegas.addr===westinAddr;
const confirmed=b=>b.confirmed===true?'<span class="bookstat">예약 완료</span>':'<span class="pending">예약 미확정</span>';
const custom=e=>!locations[e.key]||e.addr!==locations[e.key].addr;
const photo=e=>{const index=custom(e)&&!vgstays.includes(e.key)?-1:locations[e.key].photo,i=index<0?-1:index%16;return i<0?'<span class="thumb blank">'+ic(e.cat,29)+'</span>':'<span aria-hidden="true" class="thumb '+(index>=16?'west':'')+'" style="--x:'+(i%4*32.6+1.1)+'%;--y:'+(Math.floor(i/4)*32.6+1.1)+'%"></span>'};
function atDay(d){return data.events.filter(x=>x.day===d).sort((a,b)=>a.time.localeCompare(b.time))}
function closed(e){return !custom(e)&&(e.day===25&&['villa','center','garden','gcm','trader'].includes(e.key)||e.day===28&&['center','garden','broad','griff','prime'].includes(e.key)||e.day===29&&['villa','prime'].includes(e.key))}
function hours(e){
 if(custom(e))return vgstays.includes(e.key)?'변경한 숙소 · 개별 시간 확인 필요':'운영시간 미확인';
 if((e.key==='sphere'||e.key==='show')&&(e.day!==30||e.time!==(e.key==='show'?'18:30':'13:00')))return '변경한 공연 시각 · 예매처에서 다시 확인하세요.';
 const k=e.key,d=e.day;if(closed(e))return '정기 휴무 또는 공휴일 휴관 · 날짜 확인';
 if(k==='gcm'&&(d===24||d===31))return '연말 운영 08:00–'+(d===24?'18':'19')+':00 · 점포별 상이';
 if(k==='grove'&&d===25)return '크리스마스 · 점포별 영업 확인';
 if(k==='grove'&&d&&(d<=27||d===31))return '연말 운영 10:00–'+([24,31].includes(d)?'18':'22')+':00';
 if(k==='trader'&&d===24)return '이브 17:00 마감 · 공식 공지';
 if(k==='disney'&&d===25)return '08:00–24:00 예상 · 공식 시간 미확인';
 if(['villa','center','garden'].includes(k)&&[24,31].includes(d))return '조기 마감 · 종료 시각 미확인';
 return locations[k].hours+([24,25,31].includes(d)&&!stays.includes(k)&&k!=='lax'?' · 연말 재확인':'')
}
function sources(e){
 if(custom(e)&&e.key!=='tour')return '';
 const p=locations[e.key];
 const ticket=e.key==='sphere'?'https://www.ticketmaster.com/the-wizard-of-oz-at-sphere-las-vegas-nevada-12-30-2026/event/17006365E2D09564':e.key==='show'?'https://www.ticketmaster.com/cirque-du-soleil-o-las-vegas-nevada-12-30-2026/event/2E00631D03506B5D':'';
 return (ticket&&e.day===30&&e.time===(e.key==='sphere'?'13:00':'18:30')?link(ticket,'12/30 회차 확인','external'):'')+(p.site?link(p.site,esc(p.source),'external'):'')+(e.key==='center'?link(getty+'center/parking-and-transportation/','주차장 입구','external'):'')+(isBooking(e)?link(parkURL,'두 곳 주차 안내','external'):'')+(e.key==='disney'&&e.day===25?link('https://touringplans.com/disneyland-resort/crowd-calendar/date/2026-12-25','시간 참고 자료','external'):'')
}
function segment(prev,e){
 let baseHotel=e.day>=29?data.vegas:data.hotel;
 if(prep.includes(e.key)||prev&&prep.includes(prev.key))return null;
 if(noMap(e)||prev&&noMap(prev)||!prev&&e.day>=29&&!baseHotel.addr)return null;
 let start=prev||{...baseHotel,key:e.day>=29?'lvhotel':'hotel',id:'base'};
 if(!prev&&(e.key==='lax'||stays.includes(e.key)||vgstays.includes(e.key)))return null;
 let txt='',ref='',url='';
 const rome='https://www.rome2rio.com/s/';
 if(mapQuery(start)===mapQuery(e))txt='같은 장소';
 else if((prev? !custom(prev):e.day>=29?atWestin():!customHotel())&&!custom(e)){
  if(e.from===start.id&&e.travel)txt=e.travel;
  if((start.key==='center'||start.key==='garden')&&e.key==='villa'){txt='차량 20–45분';ref='게티 공식 안내';url=parkURL;start=byId('center')}
  if(stays.includes(start.key)&&e.key==='center'||start.key==='trader'&&e.key==='center'){txt='차량 35–75분';ref='글렌데일 기준 21분';url=rome+'Glendale-CA-USA/Getty-Center'}
  if(stays.includes(start.key)&&e.key==='disney'){ref='글렌데일 기준 39분';url=rome+'Glendale-CA-USA/Disneyland'}
  if(start.key==='lax'&&e.key==='hotel'){ref='공항 출발 기본 34분';url=rome+'Los-Angeles-Airport-LAX/Glendale-CA-USA'}
  if(start.key==='hotel'&&e.key==='barstow'){ref='기본 주행 1시간 53분';url=rome+'Glendale-Los-Angeles-County-CA-USA/Barstow'}
  if(vgstays.includes(start.key)&&e.key==='gondola'){ref='베네시안까지 기본 도보 12분';url=rome+'Westin-Las-Vegas/The-Venetian-Las-Vegas'}
  if(start.key==='fountains'&&e.key==='lvback'){ref='벨라지오에서 기본 도보 16분';url=rome+'Bellagio-NV-USA/Westin-Las-Vegas'}
  if(start.key==='bags'&&e.key==='las'){ref='평상시 기본 주행 6분';url=rome+'Westin-Las-Vegas/Las-Vegas-Airport-LAS'}
  if(start.key==='barstow'&&e.key==='rocks'){ref='바스토에서 라스베이거스까지 기본 2시간 32분';url=rome+'Barstow/Las-Vegas'}
 }
 if(e.manual&&e.from===start.id)txt=e.travel;
 const walk=/도보|걸어|같은|관내/.test(txt);
 const way=directionsUrl(mapQuery(start),mapQuery(e),walk);
 return {txt:txt?(txt+(txt==='같은 장소'||url===parkURL||e.manual?'':' 예상')):'이동시간 미확인',walk,way,ref,url,start}
}
function dayTitle(d){
 let t=data.titles[d-23];
 if(t===presets[3]&&d===26&&!bookings().some(b=>b.day===d))t='산타모니카와 여유 시간';
 return t
}
function meetup(a,b){return a.day&&a.day===b.day}
function clash(a,b){
 let msg=[];
 for(const e of [a,b]){
  if(!e.day)continue;
  if(e.day<25||e.day>=28)msg.push('12/'+e.day+'은 항공편 또는 라스베이거스 일정과 겹쳐요.');
  if(closed(e))msg.push(e.name+' 휴관일이에요. 예약증을 다시 확인하세요.');
  if([24,31].includes(e.day))msg.push(e.name+' 조기 마감일이에요. 입장 시간을 확인하세요.');
  if(e.time<'10:00'||e.time>=(e.id==='villa'?'17:00':e.day===26?'21:00':'18:30'))msg.push(e.name+' 정규 운영시간 밖이에요.');
  let near=atDay(e.day).filter(t=>!isBooking(t)&&t.id!=='lunch'&&Math.abs(mins(t.time)-mins(e.time))<100);
  if(near.length)msg.push('12/'+e.day+' '+near.map(t=>t.name).join(', ')+' 일정과 가까워요. 이동시간을 확인하세요.');
 }
 if(meetup(a,b)&&mins(b.time)-mins(a.time)<180)msg.push('센터 관람과 점심, 빌라 이동 시간이 짧아요.');
 return [...new Set(msg)]
}
const mins=time=>Number(time.slice(0,2))*60+Number(time.slice(-2));
const msgBox=arr=>arr.length?'<div class="warn">'+arr.map(esc).join('<br>')+'</div>':'';
function lunchOK(a,b){return meetup(a,b)&&a.time<='11:00'&&b.time>='13:45'&&!custom(a)&&!custom(b)}
function syncLunch(){
 const [a,b]=bookings();let meal=byId('lunch');
 if(data.lunch&&lunchOK(a,b)){
  if(!meal){meal=initial().events.find(e=>e.id==='lunch');data.events.push(meal)}
  meal.day=a.day
 }else if(meal)data.events=data.events.filter(e=>e.id!=='lunch');
}
function tourLinks(e){
 if(e.key!=='tour')return '';
 return '<div class="rowlinks">'+[['그랜드 캐니언','Grand Canyon South Rim Visitor Center AZ'],['어퍼 앤텔로프','Upper Antelope Canyon AZ'],['홀스슈 벤드','Horseshoe Bend Page AZ']].map(([t,addr])=>mapLink({addr},t)).join('')+link('https://navajonationparks.org/guided-tour-operators/antelope-canyon-tour-operators/','가이드 예약 안내','external')+'</div>'
}
function tick(e,type='visit'){
 return '<button class="tick '+(e.done?'done':'')+'" data-a="'+type+'" data-id="'+esc(e.id)+'" aria-pressed="'+e.done+'" aria-label="'+esc(e.name)+(type==='visit'?' 방문':'')+' 완료'+(e.done?' 취소':'')+'"><span>'+ic('check',17)+'</span></button>'
}
function stopCard(e,i,ev){
 const ident=esc(e.id),s=segment(ev[i-1],e),b=isBooking(e);
 let sub=e.note||e.addr;
 if(vgstays.includes(e.key)&&data.vegas.name){
   if(['lvmeal','lvam'].includes(e.key)&&atWestin())sub='The Good Plate · '+sub;
   else if(e.key==='lvhotel')sub=data.vegas.name+' · '+sub;
 }
 if(e.key==='tour')sub='픽업 후보지 · '+(data.vegas.name||'숙소 미정')+'\n'+sub;
 let trip=!s&&i&&!prep.includes(e.key)?'<div class="leg"><span class="leglink">'+ic('car',16)+'숙소 미정 · 이동시간 미확인</span></div>':s?'<div class="leg">'+link(s.way,ic(s.walk?'walk':'car',16)+esc(s.txt),'leglink')+'</div>':'';
 return (i?trip:s?'<div class="firstleg">'+link(s.way,ic(s.walk?'walk':'car',16)+'숙소 출발 · '+esc(s.txt),'leglink')+'</div>':'')+'<div class="stop '+(e.done?'checked':'')+'"><time>'+e.time+'</time><span class="node"></span><article>'+photo(e)+
 '<div class="stopText"><div class="cap"><b class="mobileTime">'+e.time+'</b><span class="label '+e.cat+'">'+esc(categories[e.cat])+'</span>'+(b?'<span class="bookstat">예약</span>':vegasBookingKeys.includes(e.key)?confirmed(e):'')+(noMap(e)&&!prep.includes(e.key)?'<span class="pending">숙소 미정</span>':'')+(closed(e)?'<span class="pending">휴무 확인</span>':'')+'</div>'+
 '<button class="stopTitle" data-a="detail" data-id="'+ident+'">'+esc(e.name)+'</button><p>'+esc(sub)+'</p><div class="cardActions">'+mapLink(e)+'<i></i>'+btn('detail',ic('clock',15)+'상세 정보','light',e.id, e.name+' 상세 정보')+'<i></i>'+btn('edit',ic('edit',15)+'편집','light',e.id,e.name+' 편집')+'</div></div>'+tick(e)+'</article></div>'+
 ''
}
function bookPanel(full=false){
 const bs=bookings(),n=bs.filter(x=>!x.day).length;
 return '<section class="panel bookings"><div class="panelhead"><h3>'+ic('ticket',22)+'게티 예약</h3><span class="'+(n?'pending':'bookstat')+'">'+(n?'날짜 미정 '+n+'건':'날짜 지정 완료')+'</span></div>'+
 bs.map(e=>'<div class="bres">'+photo(e)+'<div class="btext"><b>'+esc(e.name)+'</b><div>'+ic('clock',15)+e.time+(e.day?' · 12/'+e.day+'('+week[e.day-23]+')':' · 미정')+'</div></div>'+(full?btn('edit',ic('edit',17)+'편집','light',e.id,e.name+' 예약 편집'):mapLink(e))+'</div>'+(full?'<div class="bextra"><p>'+esc(e.note)+'</p><p>'+esc(hours(e))+'</p><div class="rowlinks">'+mapLink(e)+sources(e)+'</div></div>':'')).join('')+
 btn('dates',ic('calendar',18)+(n?'예약 날짜 설정':'예약 날짜 변경'),'soft wide')+'</section>'
}
function vegasStrip(){
 const v=data.vegas;
 const title=atWestin()&&v.name===westinName?'웨스틴 라스베이거스':v.name||'라스베이거스 숙소';
 return '<div class="staystrip">'+btn('vegas',ic('bed',21)+'<span><strong>'+esc(title)+'</strong><span>12/28 – 31 · 3박</span></span>','stayopen','','라스베이거스 숙소 정보')+
 '<div>'+confirmed(v)+(v.addr?mapLink(v):btn('hotel','숙소 등록','maplink'))+'</div></div>'
}
function vegasDetails(){
 const v=data.vegas;
 show('라스베이거스 숙소','<h3>'+esc(v.name||'숙소 미정')+'</h3><div class="rowlinks">12/28 – 12/31 · 3박 '+confirmed(v)+'</div><p>'+esc(v.addr)+'</p><div class="rowlinks">'+(v.addr?mapLink(v,'호텔 지도'):'')+(atWestin()?link(westinURL+'overview/','공식 사이트','external'):'')+'</div>'+
 (atWestin()?'<section class="line"><b>예약 검토 화면 기준</b><p>더블 침대 2개 · 객실 1개 · 투숙객 2명</p><p>3박 $784.59에 여행지 요금 $105와 예상 세금·수수료 $92.59가 들어 있어요. 아이와 함께 3명이 묵는다면 예약 인원과 최종 금액을 다시 확인하세요.</p></section>'+
 '<section class="line"><b>티타늄 조식 선택</b><p>대상 요금으로 투숙 시 웰컴 기프트로 회원과 동반 1인 조식을 선택할 수 있어요. 아이 요금은 프런트에서 확인하세요. The Good Plate는 매일 06:00–22:00에 운영해요. 조식 마감 시각은 별도 확인이 필요해요.</p><div class="rowlinks">'+link(benefitURL+'guarantee.mi','조식 혜택','external')+link(westinURL+'dining/','호텔 식당','external')+'</div></section>'+
 '<section class="line"><b>체크인 16:00 · 체크아웃 12:00</b><p>체크인하면서 31일 16시까지 객실을 쓸 수 있는지 확인하세요. 리조트·컨벤션 호텔은 당일 객실 상황에 따라 달라질 수 있어요. 연장이 어렵다면 외출 전에 짐 보관을 요청하세요.</p>'+link(benefitURL+'titanium.mi','티타늄 혜택','external')+'</section>':'')+
 '<section class="line"><b>31일 공항 가는 길</b><p>스트립 일대 버스는 17시부터 우회해요. 당일 택시 승차 위치와 T3까지의 경로를 확인하세요.</p>'+link(rtcURL,'RTC 버스 우회 공지','external')+'</section>'+btn('hotel',ic('edit')+'숙소와 예약 상태 편집','primary wide'))
}
function vegasReservations(){
 const items=data.events.filter(e=>vegasBookingKeys.includes(e.key)).sort((a,b)=>a.day-b.day||a.time.localeCompare(b.time));
 if(!items.length)return '';
 return '<section class="panel vgres"><h3>'+ic('ticket',21)+'투어와 공연</h3>'+items.map(e=>'<div class="bres"><div class="btext"><b>'+esc(e.name)+'</b><div>12/'+e.day+' · '+e.time+' '+confirmed(e)+'</div></div>'+btn('edit',ic('edit',16)+'편집','light',e.id,e.name+' 예약 편집')+'</div>').join('')+'</section>'
}
function hotelPanel(){
 return '<section class="panel hotel"><div class="panelhead"><h3>'+ic('bed',22)+'숙소</h3>'+btn('hotel',ic('edit',16)+'편집','light','','숙소 편집')+'</div><h4>'+esc(data.hotel.name)+'</h4><p>12/24 – 12/28 · LA 4박</p><div class="rowlinks">'+mapLink(data.hotel)+(customHotel()?'':link(marriott+'overview/','호텔 안내','external'))+'</div><div class="lvline"><h4>'+esc(data.vegas.name||'라스베이거스')+(data.vegas.addr?'':' <span class="pending">호텔 미정</span>')+'</h4><p>12/28 – 12/31 · 라스베이거스 3박</p><div class="rowlinks">'+confirmed(data.vegas)+btn('vegas','숙소 정보','maplink')+(data.vegas.addr?mapLink(data.vegas):btn('hotel',ic('plus',16)+'숙소 등록','maplink'))+'</div></div></section>'
}
function flights(){return '<section class="panel hotel"><h3>'+ic('plane',21)+'항공편</h3>'+['lax','ke6'].map(k=>{const e=data.events.find(x=>x.key===k);return e?'<h4>12/'+e.day+' · '+(k==='lax'?'KE019 인천 → LA':'KE006 라스베이거스 → 인천')+'</h4><p>'+e.time+(k==='lax'?' LA 도착 예상':' 출발 예상')+' · e티켓 확인</p>'+btn('edit',ic('edit',15)+'시간 편집','maplink',e.id,k==='lax'?'KE019 시간 편집':'KE006 시간 편집')+(k==='lax'?link('https://www.google.com/maps/search/?api=1&query=Incheon+International+Airport','인천공항 지도','external'):''):''}).join('')+'</section>'}
function progress(){
 const all=data.events.length,done=data.events.filter(e=>e.done).length;
 return '<section class="panel progress"><div class="panelhead"><h3>'+ic('route',21)+'전체 방문 기록</h3><b>'+done+' / '+all+'</b></div><progress aria-label="전체 방문 기록" value="'+done+'" max="'+all+'"></progress></section>'
}
const countPending=()=>bookings().filter(e=>!e.day).length;
function planView(){
 const d=activeDay,ev=atDay(d),met=bookings().filter(e=>e.day===d),n=countPending();
 const issues=clash(...bookings().map(e=>e.day===d?e:{...e,day:0}));
 if(new Set(ev.map(e=>e.time)).size<ev.length)issues.push('같은 시각에 일정이 2개 이상 있어요. 시간을 확인하세요.');
 return '<div class="dates" aria-label="12월 날짜 선택">'+days.map((x,j)=>'<button data-a="day" data-id="'+x+'" class="date '+(x===d?'active':'')+'" aria-pressed="'+(x===d)+'" aria-label="'+dayLabel(x)+'"><span>'+(x===23?'준비':week[j])+'</span><b>'+x+'</b>'+(bookings().some(y=>y.day===x)?'<i></i>':'')+'</button>').join('')+'</div>'+
 (n?btn('dates',ic('ticket',18)+'게티 예약 '+n+'건 · 날짜 미정 <b>날짜 설정</b>','notice'):'')+
 '<div class="columns"><div class="schedule"><div class="dayHead"><div class="daytitle"><span class="daytag">'+(d===23?'준비':'DAY '+(d-23))+'</span>'+btn('title',esc(dayTitle(d))+ic('edit',17),'titlebutton','','일정 제목 변경')+'</div><div class="group">'+btn('route',ic('route',18)+'동선','outline')+btn('add',ic('plus',18)+'일정 추가','outline add')+'</div></div>'+
 (d>=28?vegasStrip():'')+(d===31?'<div class="traffic">'+ic('info',17)+'<span>17시부터 스트립 버스 우회 · '+link(rtcURL,'RTC 공지','external')+'</span></div>':'')+msgBox(issues)+'<div class="timeline">'+ev.map(stopCard).join('')+(ev.length?'':'<div class="empty">아직 일정이 없어요.'+btn('add','첫 일정 추가','soft')+'</div>')+'</div>'+
 (d===29?'<div class="panel dayextra"><h3>투어 가는 날의 식사</h3><p>새벽에는 전날 준비한 빵과 과일을 챙겨요. 점심과 저녁은 투어에 포함되는지, 몇 시에 호텔로 돌아오는지 예약 전에 확인하세요.</p>'+(atWestin()?'<p>21시 전에 도착하면 호텔에서 저녁을 먹고, 늦으면 휴게소에서 미리 식사해요.</p>'+link(westinURL+'dining/','호텔 식당 안내','external'):'')+'</div><div class="panel dayextra"><h3>투어를 쉬는 날의 식사 제안</h3><p>11:00 베네시안 그랜드 럭스 카페에서 브런치</p>'+mapLink(locations.lux)+'<p>18:00 벨라지오 스낵스에서 피자와 샐러드</p>'+mapLink(locations.snacks)+'</div>':'')+
 '<div class="tip">'+ic('info',18)+'<div>'+esc(met.length&&d===26?'주차와 트램 시간을 고려해 출발하세요. I-405 교통 상황은 출발 전에 확인하세요.':d===26?'예약일이 달라졌다면 해변 산책과 식사 시간도 조정해 보세요.':tips[d-23])+'</div></div></div>'+
 '<aside>'+(d>=28?hotelPanel()+flights()+bookPanel():bookPanel()+hotelPanel()+flights())+progress()+'</aside></div>'
}
function reservationView(){
 return '<div class="columns other"><div>'+bookPanel(true)+msgBox(clash(...bookings()))+vegasReservations()+'<section class="panel advice"><h3>'+ic('car',22)+'두 곳을 같은 날 방문한다면</h3><p>센터에서 빌라까지 차로 보통 20–45분이 걸려요. 센터 안내 데스크에서 당일 주차 쿠폰을 요청하세요. 월·화요일은 제외돼요.</p><p>12:00 센터 안 가든 테라스 카페에서 간단히 점심을 먹고 12:30에 트램으로 이동해 13:00까지 출발하는 걸 추천해요.</p>'+link(parkURL,'게티 이동·주차 안내','external')+mapLink(locations.garden,'점심 장소')+'</section></div><aside>'+hotelPanel()+flights()+progress()+'</aside></div>'
}
function packView(){
 const tasks=data.tasks,n=tasks.filter(e=>e.done).length;
 let groups=[...new Set(tasks.map(e=>e.group))];
 return '<div class="columns other packing"><div><div class="dayHead"><h2>준비물 체크리스트</h2>'+btn('packadd',ic('plus',18)+'항목 추가','outline add')+'</div><div class="panel packtop"><div class="panelhead"><strong>'+n+'개 준비 완료</strong><b>'+n+' / '+tasks.length+'</b></div><progress aria-label="준비물" max="'+(tasks.length||1)+'" value="'+n+'"></progress></div>'+
 groups.map(g=>'<section class="panel pack"><h3>'+esc(g)+'</h3>'+tasks.filter(t=>t.group===g).map(e=>'<div class="task '+(e.done?'checked':'')+'">'+tick(e,'task')+btn('task',esc(e.name),'taskname',e.id)+btn('packedit',ic('edit',17),'iconbtn',e.id,e.name+' 수정')+'</div>').join('')+'</section>').join('')+'</div><aside>'+bookPanel()+hotelPanel()+'</aside></div>'
}
function revealDate(){
 const tab=$('.date.active'),shell=$('.dates');if(tab)shell.scrollLeft=tab.offsetLeft-shell.offsetLeft-shell.clientWidth/2+tab.clientWidth/2
}
function render(){
 let vegas=activeDay>=28&&page==='plan';
 $('#country').innerHTML=ic('pin',16)+(vegas?'NEVADA, USA':'CALIFORNIA, USA');
 $('#city').textContent=vegas?'Las Vegas':'Los Angeles';
 $('.hero').classList.toggle('vegas',vegas);

 let nav=[['plan','calendar','여행 일정'],['book','ticket','예약 관리'],['pack','list','준비물']];
 $('#nav').innerHTML=nav.map(([a,i,t])=>'<button data-a="'+a+'" '+(page===a?'aria-current="page"':'')+'>'+ic(i,20)+t+(a==='book'&&countPending()?'<span class="dot"></span>':'')+'</button>').join('');
 $('#view').innerHTML=page==='plan'?planView():page==='book'?reservationView():packView();
 $('#alert').innerHTML=saved?'':'<div class="warn">이 브라우저에 저장할 수 없어요. 설정에서 파일로 백업하세요.</div>';
 let oldScroll=+sessionScroll;if(page==='plan'){if(oldScroll>=0)$('.dates').scrollLeft=oldScroll;else revealDate();}
 first=false
}
let sessionScroll=-1;
function navTo(dest,day=activeDay){
 activeDay=day;sessionScroll=-1;
 const newpage=page!==dest; page=dest;render();
 if(newpage||window.scrollY>$('#view').offsetTop)window.scrollTo(0,newpage?0:Math.max(0,$('#view').offsetTop-12));
}
const mapSheet=$('#mapSheet');
let mapTimer=0;
function rememberMapDay(){
 try{
  const here=new URL(location.href);
  here.searchParams.set('day',String(activeDay));
  history.replaceState(history.state,'',here.href);
 }catch{}
}
function stopMapWait(){clearTimeout(mapTimer);mapTimer=0}
function closeMapSheet(){
 stopMapWait();
 mapSheet.close();
 if(!md.open)document.body.classList.remove('modalOn');
}
function androidMapIntent(href){
 return 'intent://'+href.slice('https://'.length)+'#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url='+encodeURIComponent(href)+';end';
}
function mapOptions(href){
 stopMapWait();
 if(!href.startsWith(mapsRoot))return;
 const params=new URL(href).searchParams,from=params.get('origin'),to=params.get('destination')||params.get('query');
 if(!to)return;
 const mode=params.get('travelmode')==='walking'?'도보':'자동차';
 const android=/android/i.test(navigator.userAgent)||navigator.userAgentData?.platform==='Android';
 const go=(url,name,icon,style)=>'<a target="_top" rel="noopener noreferrer" class="'+style+'" href="'+esc(url)+'">'+ic(icon,19)+name+'</a>';
 mapSheet.innerHTML='<div class="modalHead"><h2 id="mapTitle">'+(from?mode+' 길찾기':'지도 연결')+'</h2><button type="button" class="iconbtn" aria-label="지도 옵션 닫기">'+ic('close',23)+'</button></div>'+
 '<div class="modalBody"><div class="mapAddresses">'+(from?'<b>출발</b><div>'+esc(from)+'</div>':'')+'<b>'+(from?'도착':'위치')+'</b><div>'+esc(to)+'</div></div>'+
 '<div class="mapActions">'+(android?go(androidMapIntent(href),'Google 지도 앱으로 열기','pin','primary'):'')+
 go(href,android?'일반 지도 링크 열기':from?'Google 지도에서 길찾기':'Google 지도 열기',from?'route':'map',android?'outline':'primary')+
 '<div><button type="button" class="soft" data-copy="address">'+(from?'도착지 복사':'주소 복사')+'</button><button type="button" class="soft" data-copy="url">지도 링크 복사</button></div></div>'+
 '<p class="meta" role="status">지도가 열리지 않으면 주소를 복사해 지도 앱 검색창에 붙여 넣으세요.</p><textarea readonly hidden aria-label="직접 복사할 내용" rows="3"></textarea></div>';
 mapSheet.querySelector('.iconbtn').onclick=closeMapSheet;
 for(const button of mapSheet.querySelectorAll('[data-copy]')){
  button.onclick=async()=>{
   const address=button.dataset.copy==='address',value=address?to:href;
   const box=mapSheet.querySelector('textarea'),note=mapSheet.querySelector('[role=status]');
   try{
    await navigator.clipboard.writeText(value);
    box.hidden=true;
    note.textContent=address?'주소를 복사했어요. 지도 앱에 붙여 넣으세요.':'링크를 복사했어요. 브라우저 주소창에 붙여 넣으세요.';
   }catch{
    box.hidden=false;box.value=value;box.focus();box.select();
    note.textContent='아래 내용을 길게 눌러 복사하세요.';
   }
  }
 }
 if(!mapSheet.open)mapSheet.showModal();
 document.body.classList.add('modalOn');
}
mapSheet.oncancel=e=>{e.preventDefault();closeMapSheet()};
mapSheet.onclick=e=>{if(e.target===mapSheet){const r=mapSheet.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)closeMapSheet()}};
window.addEventListener('pagehide',stopMapWait);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMapWait()});
document.addEventListener('click',ev=>{
 stopMapWait();
 const a=ev.target.closest('a[data-maps]');
 if(!a||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
 rememberMapDay();
 // Keep the original click so Android can dispatch the link to Google Maps.
 // The timer only shows local options if the browser remains on this page.
 mapTimer=setTimeout(()=>{if(!document.hidden&&a.isConnected&&!mapSheet.open)mapOptions(a.href)},1300);
},true);
function detail(e){
 const ev=atDay(e.day),i=ev.indexOf(e),s=segment(ev[i-1],e);
 show('장소 상세 정보','<div class="detailtitle">'+photo(e)+'<div><div class="primarytext">'+dayLabel(e.day)+' · '+e.time+'</div><h3>'+esc(e.name)+'</h3></div></div>'+
 '<p class="note">'+esc(e.note)+'</p><section class="line"><b>위치</b><p>'+esc(noMap(e)?(prep.includes(e.key)?'한국 · 출국 준비':'라스베이거스 호텔 미정'):e.addr||e.name)+'</p>'+mapLink(e,'Google 지도에서 보기')+(!noMap(e)?btn('mapoptions',ic('map',16)+'지도 연결 옵션','mapMore',e.id):'')+tourLinks(e)+'</section>'+
 '<section class="line"><b>운영 정보</b><p>'+esc(hours(e))+'</p><div class="rowlinks">'+sources(e)+'</div></section>'+
 (s?'<section class="line"><b>'+esc(s.start.name)+' 출발</b><p>'+esc(s.txt)+'</p><div class="rowlinks">'+link(s.way,s.way.startsWith(mapsRoot+'search/')?'위치 보기':'Google 지도 길찾기','external')+(s.ref?link(s.url,esc(s.ref),'external'):'')+'</div></section>':'')+
 '<p class="meta">2026. 12. '+(e.day>=28?'12–13':'12')+'. 자료 기준 · 연말 운영과 당일 교통은 출발 전 다시 확인하세요.</p>'+btn('edit',ic('edit')+'일정 편집','primary wide',e.id))
}
function route(){
 const ev=atDay(activeDay);
 let rows=ev.map((e,i)=>{const s=segment(ev[i-1],e);return '<div class="segment">'+(s?'<div class="ride">'+ic(s.walk?'walk':'car',18)+esc((i?'':'숙소 출발 · ')+s.txt)+link(s.way,s.way.startsWith(mapsRoot+'search/')?'위치 보기':'길찾기','external')+'</div>'+(s.ref?link(s.url,esc(s.ref),'sourceLine'):''):'')+'<div class="routepoint"><b>'+e.time+'</b><strong>'+esc(e.name)+'</strong>'+mapLink(e)+'</div></div>'}).join('');
 let last=ev.at(-1);
 let stay=activeDay>=28?data.vegas:data.hotel;
 if(stay.addr&&last&&!noMap(last)&&!['lax','ke6','las'].includes(last.key)&&last.addr!==stay.addr)rows+='<div class="segment"><div class="ride">'+ic('car')+'숙소 복귀 · 시간 미확인'+link(segment(last,{...stay,day:activeDay,from:'',key:'base'}).way,'길찾기','external')+'</div></div>';
 show(dayLabel(activeDay)+' 동선','<p class="meta">길찾기를 누르면 Google 지도로 연결돼요. 지도가 열리지 않으면 표시되는 연결 옵션에서 주소나 링크를 복사하세요. 예상 시간은 교통과 주차 여유를 고려한 계획용 값입니다.</p>'+ (rows||'등록된 일정이 없어요.')+btn('info','이동시간 기준 확인','soft wide'))
}
function selectDates(d,optional=false){return (optional?'<option value="0">날짜 미정</option>':'')+days.map(x=>'<option value="'+x+'" '+(d===x?'selected':'')+'>'+dayLabel(x)+'</option>').join('')}
function datesDialog(){
 let bs=bookings();
 show('게티 예약 날짜 설정','<form id="dateform"><p class="meta">예약증에 적힌 LA 현지 날짜를 선택하세요. 여기서 바꾼 내용은 여행 일정에만 반영돼요.</p>'+bs.map(e=>'<div class="dateedit">'+photo(e)+'<label>'+esc(e.name)+' · '+e.time+'<select name="'+e.id+'">'+selectDates(e.day,true)+'</select></label></div>').join('')+'<label class="choice"><input type="checkbox" name="lunch" '+(data.lunch?'checked':'')+'>같은 날이면 센터 안 점심 일정 함께 넣기</label><div id="previewWarnings"></div><div class="meta">12/25 양쪽 휴관 · 12/28 센터 휴관 · 12/29 빌라 휴관<br>12/24와 12/31은 조기 마감 예정이에요.</div><button class="primary wide">일정에 반영</button></form>');
 const form=$('#dateform');
 const trial=()=>bs.map(e=>({...e,day:+form.elements[e.id].value}));
 function preview(){$('#previewWarnings').innerHTML=msgBox(clash(...trial()))}
 form.onchange=preview;preview();
 form.onsubmit=ev=>{ev.preventDefault();const t=trial();let focus=t.find((e,i)=>e.day&&e.day!==bs[i].day)||t.find(e=>e.day);
 bs.forEach((e,i)=>e.day=t[i].day);data.lunch=form.elements.lunch.checked;syncLunch();closeModal();store();if(focus)navTo('plan',focus.day);else render();toast('게티 날짜를 반영했어요.')}
}
const field=(name,title,value='',max=120,req=true)=>'<label>'+title+'<input type="text" autocomplete="off" maxlength="'+max+'" name="'+name+'" value="'+esc(value)+'" '+(req?'required pattern=".*\\S.*"':'')+'></label>';
const actions=(label,del='',id='')=>'<div class="formActions">'+(del?btn(del,ic('trash')+'삭제','danger',id):'')+'<button class="primary">'+label+'</button></div>';
function editEvent(item){
 const e=item||{day:activeDay,time:'12:00',name:'',addr:'',note:'',cat:'pin',done:false,key:'',travel:'',id:uid(),from:''},b=isBooking(e);
 const hotel=stays.includes(e.key)||vgstays.includes(e.key)||prep.includes(e.key);
 show(item?'일정 편집':'일정 추가','<form id="eventform"><div class="fields"><label>날짜<select name="day">'+selectDates(e.day,b)+'</select></label><label>현지 시각<input name="time" type="time" required value="'+esc(e.time)+'"></label></div>'+
 field('name','일정 이름',e.name,90)+'<label>분류<select name="cat">'+Object.entries(categories).map(([v,l])=>'<option value="'+v+'" '+(v===e.cat?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
 (hotel?(prep.includes(e.key)?'':'<div class="meta">숙소 주소는 숙소 변경 메뉴에서 일괄 수정할 수 있어요.</div>'):field('addr','지도에 표시할 장소명 또는 주소',e.addr,300,false))+
 '<label>메모<textarea rows="3" maxlength="850" name="note">'+esc(e.note)+'</textarea></label>'+field('travel','이전 장소에서 이동 · 예) 도보 15분',e.travel,70,false)+
 (vegasBookingKeys.includes(e.key)?'<label class="choice"><input type="checkbox" name="confirmed" '+(e.confirmed===true?'checked':'')+'>예약 완료로 표시</label><p class="meta">내 일정에만 표시돼요. 실제 예매는 별도예요.</p>':'')+
 (b?'<div class="meta">예약을 날짜 미정으로 되돌리면 날짜별 일정에서 빠집니다. 실제 입장권은 변경되지 않아요.</div>':'')+actions('저장',item&&!b?'del':'',e.id)+'</form>');
 $('#eventform').onsubmit=ev=>{
  ev.preventDefault();let f=new FormData(ev.target),d=+f.get('day'),time=f.get('time'),travel=f.get('travel').trim(),addr=hotel?e.addr:f.get('addr').trim(),name=f.get('name').trim();
  if(!name)return;
  let prev=atDay(d).filter(p=>p.id!==e.id&&p.time<=time).at(-1)?.id||'base';
  let manual=(travel!==e.travel||e.manual)&&!!travel,from=manual?prev:e.from;
  if(!manual&&(from!==prev||addr!==e.addr))travel='';
  if(vegasBookingKeys.includes(e.key))e.confirmed=f.has('confirmed');
  Object.assign(e,{name,addr,cat:f.get('cat'),day:d,time,note:f.get('note').trim(),travel,manual:!!manual,from});
  if(!item)data.events.push(e);if(b)syncLunch();if(e.id==='lunch'&&e.day!==byId('center').day){e.id=uid();data.lunch=false}
  closeModal();store();navTo(d?'plan':'book',d||activeDay);toast(saved?'일정을 저장했어요.':'저장 공간을 확인하세요.')
 }
}
function editTask(item){
 let t=item||{name:'',group:'추가 준비물',done:false,id:uid()};
 show(item?'준비물 수정':'준비물 추가','<form id="taskform">'+field('name','준비물',t.name,85)+field('group','분류',t.group,35)+actions('저장',item?'deltask':'',t.id)+'</form>');
 $('#taskform').onsubmit=ev=>{ev.preventDefault();let f=new FormData(ev.target);t.name=f.get('name').trim();t.group=f.get('group').trim();if(!item)data.tasks.push(t);closeModal();record('준비물을 저장했어요.')}
}
function editHotel(){
 show('숙소 편집','<form id="hotelform"><h3>LA · 12/24 – 12/28</h3>'+field('name','숙소 이름',data.hotel.name,80)+field('addr','주소',data.hotel.addr,300)+btn('defaultHotel','레지던스 인 기본값','soft')+'<h3>라스베이거스 · 12/28 – 12/31</h3><p class="meta">숙소는 식사, 픽업 후보지와 공항 이동에 연결돼요. 실제 예약이나 결제는 진행되지 않아요.</p>'+field('vg','숙소 이름',data.vegas.name,80,false)+field('vgaddr','주소 또는 지도 검색어',data.vegas.addr,300,false)+btn('westin','웨스틴 기본값','soft')+'<label class="choice"><input name="confirmed" type="checkbox" '+(data.vegas.confirmed===true?'checked':'')+'>라스베이거스 숙소 예약 완료로 표시</label>'+actions('숙소 저장')+'</form>');
 const hf=$('#hotelform');
 for(const name of ['vg','vgaddr'])hf.elements[name].oninput=()=>{hf.elements.confirmed.checked=false};
 hf.querySelector('[data-a="westin"]').onclick=()=>{hf.elements.vg.value=westinName;hf.elements.vgaddr.value=westinAddr;hf.elements.confirmed.checked=atWestin()&&data.vegas.confirmed===true};
 $('#hotelform').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.target);
 const la={name:f.get('name').trim(),addr:f.get('addr').trim()},vg=f.get('vg').trim(),vga=f.get('vgaddr').trim();
 if(la.name!==data.hotel.name||la.addr!==data.hotel.addr){
 data.hotel=la;
 data.events.filter(e=>stays.includes(e.key)).forEach(e=>{
  e.addr=data.hotel.addr;e.name=e.key==='hotel'?(e.id==='in'?data.hotel.name:'체크아웃과 렌터카 출발'):customHotel()?'호텔 아침 식사':locations[e.key].name;
  if(e.key==='breakfast')e.note=customHotel()?'변경한 숙소의 식당과 영업시간 확인':'호텔 무료 조식'
 })}
 data.vegas={name:vg||vga,addr:vga||(vg?vg+', Las Vegas, NV':''),confirmed:!!(vg||vga)&&f.has('confirmed')};
 data.events.filter(e=>vgstays.includes(e.key)).forEach(e=>{e.addr=data.vegas.addr});
 closeModal();record('숙소를 변경했어요.')}
}
function settings(){
 const when=data.stamp?new Date(data.stamp).toLocaleString('ko-KR'):'아직 저장 내역이 없어요.';
 show('저장 및 설정','<h3>이 기기에 자동 저장</h3><p>수정한 일정과 체크 내역은 이 브라우저에 저장돼요. 기기를 옮기거나 브라우저 데이터를 지우기 전에 파일로 백업하세요.</p><p class="meta">마지막 저장 · '+esc(when)+'</p>'+
 '<div class="settings">'+btn('backup',ic('save')+'백업 파일 내려받기','soft')+btn('restore',ic('list')+'백업 불러오기','outline')+btn('hotel',ic('bed')+'기준 숙소 변경','outline')+btn('info',ic('info')+'운영시간과 자료 출처','outline')+'</div><input type="file" id="file" accept=".json,application/json" hidden><div id="fileNotice" role="alert"></div>');
 $('#file').onchange=async ev=>{
  const file=ev.target.files[0];if(!file)return;
  try{if(file.size>1500000)throw Error();
   const candidate=JSON.parse(await file.text());if(!valid(candidate))throw Error();updateVegas(candidate);
   show('백업을 불러올까요?','<p>현재 일정과 준비물이 선택한 파일의 내용으로 바뀝니다. 일정 '+candidate.events.length+'개, 준비물 '+candidate.tasks.length+'개를 불러옵니다.</p><div class="formActions">'+btn('more','취소','outline')+'<button id="apply" class="primary">불러오기</button></div>');
   $('#apply').onclick=()=>{undo=structuredClone(data);blocked=false;data=candidate;closeModal();record('백업을 불러왔어요.',true)}
  }catch{$('#fileNotice').innerHTML='<p class="warn">이 여행의 올바른 JSON 백업 파일을 선택하세요.</p>'}
 }
}
function info(){
 show('운영시간과 자료 출처','<p class="meta">2026년 12월 12–13일 확인 · 미 서부 현지 시각(PST)</p><h3>일정과 예약</h3><p>항공편과 여행 날짜, LA 숙소와 12/26 게티 두 곳의 예약은 전달해 주신 정보예요. 항공 시각은 e티켓을 확인하세요. 라스베이거스 호텔, 투어, 공연은 예약 후 직접 완료로 표시할 수 있어요. 나머지 일정은 편집 가능한 제안이며 실제 예약은 진행하지 않았어요.</p><h3>운영시간과 이동</h3><p>장소 이름을 누르면 운영시간과 확인한 링크가 표시돼요. 연말 특별 운영이 따로 표시되지 않은 경우 평소 기준이에요. 12월 24·25·31일에는 당일 재확인하세요.</p><p>게티 두 곳 사이 20–45분은 공식 안내예요. 나머지는 여유를 둔 계획용 추정치로 실시간 교통이 반영되지 않아요. 동선에서 일부 구간의 기본 소요시간과 Google 지도 길찾기를 열 수 있어요.</p><div class="rowlinks">'+link(parkURL,'게티 차량 이동','external')+link('https://www.rome2rio.com/s/Los-Angeles-Airport-LAX/Glendale-CA-USA','공항 이동','external')+link(getty+'center/parking-and-transportation/','I-405 교통 안내','external')+link('https://www.rome2rio.com/s/Glendale-Los-Angeles-County-CA-USA/Las-Vegas','글렌데일–라스베이거스','external')+'</div><p class="meta">표지와 장소 이미지는 AI로 만든 여행 일러스트 이미지예요. 실제 모습과 다를 수 있어요.</p>')
}
document.addEventListener('click',ev=>{
 const target=ev.target.closest('[data-a]');if(!target)return;
 ev.preventDefault();const {a,id}=target.dataset;
 if($('.dates'))sessionScroll=$('.dates').scrollLeft;
 const item=byId(id),task=data.tasks.find(t=>t.id===id);
 switch(a){
 case 'plan':case 'book':case 'pack':if(md.open)closeModal();navTo(a);window.scrollTo(0,0);break;
 case 'day':activeDay=+id;render();revealDate();break;
 case 'title':show('하루 제목 바꾸기','<form id="titleform">'+field('name',dayLabel(activeDay),dayTitle(activeDay),45)+actions('저장')+'</form>');$('#titleform').onsubmit=event=>{event.preventDefault();data.titles[activeDay-23]=new FormData(event.target).get('name').trim();closeModal();record('제목을 바꿨어요.')};break;
 case 'add':editEvent();break;
 case 'edit':editEvent(item);break;
 case 'visit':case 'task':{let x=item||task;x.done=!x.done;record();break}
 case 'packadd':editTask();break;
 case 'packedit':editTask(task);break;
 case 'del':case 'deltask':undo=structuredClone(data);if(item){if(item.id==='lunch')data.lunch=false;data.events=data.events.filter(e=>e!==item);}else data.tasks=data.tasks.filter(t=>t!==task);closeModal();record('삭제했어요.',true);break;
 case 'undo':if(undo){data=undo;undo=null;record('이전 상태로 되돌렸어요.')}break;
 case 'dates':datesDialog();break;
 case 'detail':detail(item);break;
 case 'mapoptions':if(item){rememberMapDay();mapOptions(mapUrl(item))}break;
 case 'route':route();break;
 case 'vegas':vegasDetails();break;
 case 'hotel':editHotel();break;
 case 'defaultHotel':$('#hotelform').elements.name.value=hotelName;$('#hotelform').elements.addr.value=hotelAddress;break;
 case 'more':settings();break;
 case 'save':record('이 브라우저에 저장했어요.');break;
 case 'info':info();break;
 case 'backup':{let l=document.createElement('a');l.download='Tripnote-LA-2026.json';l.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));l.click();setTimeout(()=>URL.revokeObjectURL(l.href),8000);break}
 case 'restore':$('#file').click();break;
 case 'close':closeModal();break
 }
});
$('#more').innerHTML=ic('more',23);$('#save').innerHTML=ic('save')+'일정 저장';
$('#country').innerHTML=ic('pin',16)+'CALIFORNIA, USA';$('#range').innerHTML=ic('calendar',18)+'<span>2026. 12. 24 – 12. 31</span><i></i><span>LA 4박 · 라스베이거스 3박</span>';
$('#sources').innerHTML=ic('info',16)+'운영시간 및 이동시간 안내';
setInterval(localClock,15000);window.addEventListener('resize',revealDate);render();

