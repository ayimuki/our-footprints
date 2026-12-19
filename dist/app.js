'use strict';
const icons={
 parking:'M6 2.5h12a3.5 3.5 0 0 1 3.5 3.5v12a3.5 3.5 0 0 1-3.5 3.5H6A3.5 3.5 0 0 1 2.5 18V6A3.5 3.5 0 0 1 6 2.5ZM9.5 17V7h3a3 3 0 1 1 0 6h-3',
 camera:'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm12 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0M19 10h.1',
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
// Place and leg links go straight to Google Maps; the daily map remains interactive in place.
const mapsRoot='https://www.google.com/maps/';
const link=(url,txt,cls='',id='')=>'<a class="'+cls+'" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+txt+'</a>';
const mapAction=(url,txt,cls='')=>'<a class="'+cls+'" data-map-link target="_self" href="'+esc(url)+'" rel="noopener noreferrer">'+txt+'</a>';
const mapQuery=e=>String(e.addr||'').trim()||String(e.name||'').trim();
const mapUrl=e=>mapsRoot+'search/?api=1&query='+encodeURIComponent(mapQuery(e))+lotParam(mapQuery(e),'query');
const directionsUrl=(from,to,walk)=>from===to?mapUrl({addr:to}):mapsRoot+'dir/?api=1&origin='+encodeURIComponent(from)+'&destination='+encodeURIComponent(to)+'&travelmode='+(walk?'walking':'driving')+lotParam(from,'origin')+lotParam(to,'destination');
const noMap=e=>prep.includes(e.key)||vgstays.includes(e.key)&&!e.addr;
const mapLink=(e,txt='Google 지도')=>prep.includes(e.key)?btn('pack',ic('list',16)+'준비물','maplink'):noMap(e)?btn('hotel',ic('bed',16)+'숙소 등록','maplink'):mapAction(mapUrl(e),ic('pin',16)+txt,'maplink');
const key='family-west-2026-2',md=$('#modal');
function localClock(){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'America/Los_Angeles',month:'2-digit',year:'numeric',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(v=>[v.type,v.value]));
 $('#localtime').innerHTML=ic(+p.hour>=6&&+p.hour<17?'sun':'moon',17)+'미서부 '+p.hour+':'+p.minute;
 return p.year==='2026'&&p.month==='12'&&days.includes(+p.day)?+p.day:24
}
let data=initial(),page='plan',activeDay=localClock(),saved=true,first=true,undo=null,toastTimer,blocked=false;
const linkedView=new URLSearchParams(location.search);
if(['book','pack'].includes(linkedView.get('tab')))page=linkedView.get('tab');
const linkedDay=Number(linkedView.get('day'));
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
try{const prev=localStorage.getItem(key);if(prev){const d=JSON.parse(prev);if(!valid(d))throw Error();data=updateLaVegasBookings(d)}}catch{blocked=true;saved=false}
function store(){
 if(blocked)return false;
 try {data.stamp=Date.now();localStorage.setItem(key,JSON.stringify(data));saved=true}catch{saved=false}
 if(saved)window.familySync?.changed();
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
const pickupPending=e=>e.key==='tour'&&e.time==='00:00'&&!(e.pickupTimeKnown??e.manual);
const displayedTime=e=>pickupPending(e)?'픽업 시간 바우처 확인':e.time;
const confirmed=b=>b.confirmed===true?'<span class="bookstat">예약 완료</span>':'<span class="pending">예약 미확정</span>';
const custom=e=>!locations[e.key]||e.addr!==locations[e.key].addr;
const photo=e=>{const index=custom(e)&&!vgstays.includes(e.key)?-1:locations[e.key].photo,i=index<0?-1:index%16;return i<0?'<span class="thumb blank">'+ic(e.key==='sign'&&!custom(e)?'camera':e.cat,29)+'</span>':'<span aria-hidden="true" class="thumb '+(index>=16?'west':'')+'" style="--x:'+(i%4*32.6+1.1)+'%;--y:'+(Math.floor(i/4)*32.6+1.1)+'%"></span>'};
function atDay(d){return data.events.filter(x=>x.day===d&&tripVisible(x)&&!isKoreaDeparture(x)).sort((a,b)=>a.time.localeCompare(b.time))}
function closed(e){return !custom(e)&&(e.day===25&&['villa','center','garden','gcm','trader'].includes(e.key)||e.day===28&&['center','garden','broad','griff','prime'].includes(e.key)||e.day===29&&['villa','prime'].includes(e.key))}
function hours(e){
 if(custom(e))return vgstays.includes(e.key)?'변경한 숙소 · 개별 시간 확인 필요':'운영시간 미확인';
 if(e.key==='ka'&&e.day===28&&e.time==='20:30')return '12/28 20:30 회차 후보 · SIXT 반납 뒤 이동이 빠듯해요 · 예매처에서 확인';
 const k=e.key,d=e.day;if(closed(e))return '정기 휴무 또는 공휴일 휴관 · 날짜 확인';
 if(k==='walkstars'&&d===27)return '12/27 일몰 16:51 예상 · 오베이션 일요일 10:00–20:00 · 극장 앞 행사는 미확인';
 if(k==='sign'&&d===28)return '일출부터 일몰까지 · 12/28 LA 기준 06:57–16:51 예상 · 임시 통제 미확인';
 if(k==='gcm'&&(d===24||d===31))return '연말 운영 08:00–'+(d===24?'18':'19')+':00 · 점포별 상이';
 if(k==='grove'&&d===25)return '크리스마스 · 점포별 영업 확인';
 if(k==='grove'&&d&&(d<=27||d===31))return '연말 운영 10:00–'+([24,31].includes(d)?'18':'22')+':00';
 if(k==='cheese'&&d===24)return '이브 특별 영업시간 미확인 · 방문 전 확인';if(k==='trader'&&d===24)return '이브 17:00 마감 · 공식 공지';
 if(k==='disney'&&d===25)return '08:00–24:00 예상 · 공식 시간 미확인';
 if(['villa','center','garden'].includes(k)&&[24,31].includes(d))return '조기 마감 · 종료 시각 미확인';
 return locations[k].hours+([24,25,31].includes(d)&&!stays.includes(k)&&k!=='lax'?' · 연말 재확인':'')
}
function sources(e){
 if(custom(e)&&e.key!=='tour')return '';
 const p=locations[e.key];
 if(e.key==='walkstars')return link(p.site,'오베이션 주차','external')+link('https://walkoffame.com/mickey-mouse/','미키마우스 별','external')+link('https://www.timeanddate.com/sun/usa/los-angeles?month=12&year=2026','일몰 시간','external');
 if(e.key==='onGl')return link(p.site,'노드스트롬','external')+link('https://customer-service.on-running.com/en-us/dealers/nordstrom-americana-at-brand-glendale','On 취급점','external');
 const ticket=e.key==='sphere'?'https://www.ticketmaster.com/the-wizard-of-oz-at-sphere-tickets/artist/3552227':e.key==='ka'?'https://www.ticketmaster.com/Cirque-du-Soleil-KA-tickets/artist/1436349':'';
 return (ticket&&((e.key==='sphere'&&e.day===31&&e.time==='14:00'&&!e.confirmed)||(e.key==='ka'&&e.day===28&&e.time==='20:30'))?link(ticket,'회차와 좌석 확인','external'):'')+(p.site?link(p.site,esc(p.source),'external'):'')+(e.key==='bcd'?link('https://order.online/en-US/store/BCDTofuHouse-43190','윌셔점 메뉴','external')+link('https://www.bcdtofuhouse.com/faqs','현장 방문 안내','external'):'')+(e.key==='pier'&&e.day===26?link('https://www.timeanddate.com/sun/usa/santa-monica?month=12&year=2026','일몰 시각','external'):'')+(e.key==='sign'?link('https://www.timeanddate.com/sun/usa/los-angeles?month=12&year=2026','일출·일몰','external')+link('https://hollywoodsign.us/','촬영 위치와 주차 참고','external'):'')+(e.key==='mendo'?link('https://www.mendocinofarms.com/menu/631-wilshire-blvd-santa-monica-ca-90401','메뉴와 포장 주문','external'):'')+(['villa','mendo'].includes(e.key)?link(getty+'villa/food-and-drink/','빌라 피크닉 안내','external'):'')+(e.key==='center'?link(getty+'center/parking-and-transportation/','주차장 입구','external'):'')+(isBooking(e)?link(parkURL,'두 곳 주차 안내','external'):'')+(e.key==='disney'&&e.day===25?link('https://touringplans.com/disneyland-resort/crowd-calendar/date/2026-12-25','시간 참고 자료','external'):'')
}
function segment(prev,e){
 if(isKoreaDeparture(e))return null;
 let baseHotel=e.day>=29?data.vegas:e.day===28?byId('night27'):data.hotel;if(!prev&&!baseHotel?.addr)return null;
 if(prep.includes(e.key)||prev&&prep.includes(prev.key))return null;
 if(noMap(e)||prev&&noMap(prev)||!prev&&e.day>=29&&!baseHotel.addr)return null;
 let start=prev||{...baseHotel,key:e.day>=29?'lvhotel':e.day===28?'cabin':'hotel',id:'base'};
 if(!prev&&(e.key==='lax'||stays.includes(e.key)||vgstays.includes(e.key)))return null;
 let txt='',ref='',url='';
 const rome='https://www.rome2rio.com/s/';
 if(mapQuery(start)===mapQuery(e))txt='같은 장소';
 else if((prev? !custom(prev):e.day>=29?atWestin():!customHotel())&&!custom(e)){
  if(e.from===start.id&&e.travel)txt=e.travel;
  if(start.key==='walkstars'&&e.key==='griff'){ref='오베이션에서 천문대까지';url=rome+'Ovation-Hollywood/Griffith-Observatory'}
  if(start.key==='griff'&&['aloGl','onGl','dtf'].includes(e.key)){txt='차량 및 주차 25–55분';ref='천문대에서 글렌데일까지';url=rome+'Griffith-Observatory/Glendale-Los-Angeles-County-CA-USA'}
  if(start.key==='walkstars'&&['aloGl','onGl','dtf'].includes(e.key)){txt='차량 및 주차 25–50분';ref='할리우드에서 글렌데일까지';url=rome+'Hollywood-Highland-Station/Glendale-Los-Angeles-County-CA-USA'}
  if(start.key==='pier'&&e.key==='bcd'){txt='차량 35–60분';ref='윌셔·노먼디까지 기본 16분';url=rome+'Santa-Monica-Pier/Wilshire-Normandie'}
  if(start.key==='bcd'&&e.key==='hotel'){txt='차량 20–40분';ref='코리아타운에서 글렌데일까지 기본 14분';url=rome+'Koreatown/Glendale-Los-Angeles-County-CA-USA'}
  if(start.key==='center'&&e.key==='mendo'){txt='차량 20–30분';ref='산타모니카까지 기본 이동시간';url=rome+'Getty-Center/Santa-Monica'}
  if(start.key==='mendo'&&e.key==='villa'){txt='차량 15–30분';ref='산타모니카 출발 기본 이동시간';url=rome+'Santa-Monica/Getty-Villa'}
  if((start.key==='center'||start.key==='garden')&&e.key==='villa'){txt='차량 20–45분';ref='게티 공식 안내';url=parkURL;start=byId('center')}
  if(stays.includes(start.key)&&e.key==='center'||start.key==='trader'&&e.key==='center'){txt='차량 35–75분';ref='글렌데일 기준 21분';url=rome+'Glendale-CA-USA/Getty-Center'}
  if(stays.includes(start.key)&&e.key==='disney'){ref='글렌데일 기준 39분';url=rome+'Glendale-CA-USA/Disneyland'}
  if(start.key==='lax'&&e.key==='hotel'){ref='공항 출발 기본 34분';url=rome+'Los-Angeles-Airport-LAX/Glendale-CA-USA'}
  if(stays.includes(start.key)&&e.key==='sign'){txt='차량 20–35분';ref='할리우드 힐스까지 기본 12분';url=rome+'Glendale-Los-Angeles-County-CA-USA/Hollywood-Hills'}
  if(start.key==='sign'&&e.key==='barstow'){txt='차량 2시간 10분–2시간 40분';ref='할리우드 출발 기본 2시간 3분';url=rome+'Hollywood-CA-USA/Barstow'}
  if(start.key==='hotel'&&e.key==='barstow'){txt='차량 2시간–2시간 45분';ref='기본 주행 1시간 53분';url=rome+'Glendale-Los-Angeles-County-CA-USA/Barstow'}
  if(vgstays.includes(start.key)&&e.key==='gondola'){ref='베네시안까지 기본 도보 12분';url=rome+'Westin-Las-Vegas/The-Venetian-Las-Vegas'}
  if(start.key==='fountains'&&e.key==='lvback'){ref='벨라지오에서 기본 도보 16분';url=rome+'Bellagio-NV-USA/Westin-Las-Vegas'}
  if(start.key==='bags'&&e.key==='las'){ref='평상시 기본 주행 6분';url=rome+'Westin-Las-Vegas/Las-Vegas-Airport-LAS'}
  if(start.key==='barstow'&&e.key==='rocks'){ref='바스토에서 라스베이거스까지 기본 2시간 32분';url=rome+'Barstow/Las-Vegas'}
 }
 if(e.manual&&e.from===start.id)txt=e.travel;
 const walk=!(start.key==='fox'&&e.key==='ucla')&&/도보|걸어|같은|관내/.test(txt);
 const useGarage=!walk&&[26,27].includes(e.day);
 const way=directionsUrl((useGarage||start.key==='roll'&&e.key==='bcd')?streetQuery(start):mapQuery(start),useGarage?streetQuery(e):mapQuery(e),walk);
 return {txt:txt?(txt+(txt==='같은 장소'||url===parkURL||e.manual?'':' 예상')):'이동시간 미확인',walk,way,ref,url,start}
}
function dayTitle(d){
 let t=data.titles[d-23];
 if(d===28&&t===presets[5]&&atDay(d).some(e=>e.key==='sign'&&!custom(e)))return '할리우드 사인과 라스베이거스';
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
 return '<div class="rowlinks">'+[['그랜드 캐니언','Grand Canyon South Rim Visitor Center AZ'],['로워 앤텔로프 후보','Lower Antelope Canyon AZ'],['홀스슈 벤드','Horseshoe Bend Page AZ']].map(([t,addr])=>mapLink({addr},t)).join('')+link('https://www.zoomzoomtour.com/tour/2195','카를로스 조건','external')+link('https://parangtour.co/pages/tours','파랑투어','external')+link('https://navajonationparks.org/guided-tour-operators/antelope-canyon-tour-operators/','가이드 예약 안내','external')+'</div>'
}
function tick(e,type='visit'){return fpUI.tick({done:e.done,attrs:'data-a="'+type+'" data-id="'+esc(e.id)+'"',label:e.name+(type==='visit'?' 방문':'')+' 완료'+(e.done?' 취소':''),icon:ic('check',17)})}
function mendoSchedule(){
 const meal=byId('lunch'),[a,b]=bookings();
 if(meal?.key!=='mendo'||custom(meal)||!lunchOK(a,b)||meal.day!==a.day||meal.time!=='12:30'||a.time!=='10:30'||b.time!=='14:00')return false;
 const ev=atDay(a.day),i=ev.indexOf(meal);
 return ev[i-1]===a&&ev[i+1]===b;
}
const seatNote = /^좌석: ([^\n]+)(?:\n|$)/;
function bookingDetailsFor(e){
 if(e.key!=='sphere')return e.bookingDetails;
 return e.note?.match(seatNote)?.[1]
  ||(e.bookingDetails!=='좌석은 입장권 확인'&&e.bookingDetails)
  ||window.siteBookingDetails?.(e)
  ||e.bookingDetails;
}
function visitNote(e){
 if(e.key==='sphere'){
  const details=bookingDetailsFor(e);
  return [details,e.note?.replace(seatNote,'')].filter(Boolean).join(' · ');
 }
 if(e.key==='pier'&&e.day===26&&!custom(e)&&e.time==='16:30'){
  const day=atDay(26),next=day[day.indexOf(e)+1];
  if(next?.key==='bcd'&&!custom(next)&&next.time==='18:30')return e.note+' · 16:51 일몰 후 주차장으로 돌아가 17:30에 윌셔점으로 출발해요.';
 }
 if(e.key==='sign'&&!custom(e)){
  const t=mins(e.time)+20;
  const leave=String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  return (e.day===28&&atDay(28).some(a=>a.key==='barstow'&&a.time>e.time)?leave+' 출발 목표 · ':'약 20분 · ')+e.note
 }
 if(!['center','lunch','villa'].includes(e.id)||!mendoSchedule())return e.note;
 if(e.id==='center')return e.note+' 11:40에 하행 트램을 타러 가서 12:00에 주차장을 나서는 게 목표예요.';
 if(e.id==='lunch')return '13:10까지 출발해요. 줄이 길면 포장하세요. '+e.note;
 return '13:25–13:40 도착 예상 · '+e.note;
}
function stopCard(e,i,ev){
 const ident=esc(e.id),s=segment(ev[i-1],e),b=isBooking(e);
 let sub=visitNote(e)||e.addr;
 if(vgstays.includes(e.key)&&data.vegas.name){
   if(['lvam'].includes(e.key)&&atWestin())sub='The Good Plate · '+sub;
   else if(e.key==='lvhotel')sub=data.vegas.name+' · '+sub+(atWestin()?' 체크인 때 요청해 보세요. “If available, could we have a room with a view of the Sphere at no extra charge, keeping our two beds?” 전망은 미확정이에요.':'');
 }
 if(e.key==='tour')sub='픽업 후보지 · '+(data.vegas.name||'숙소 미정')+'\n'+sub;
 let trip=!s&&i&&!prep.includes(e.key)&&!isKoreaDeparture(e)?'<div class="leg"><span class="leglink">'+ic('car',16)+'숙소 미정 · 이동시간 미확인</span></div>':s?'<div class="leg">'+mapAction(s.way,ic(s.walk?'walk':'car',16)+esc(s.txt),'leglink')+'</div>':'';
 return fpUI.stop({done:e.done,time:displayedTime(e),photo:photo(e),categoryCode:e.cat,category:categories[e.cat],name:e.name,note:sub,titleAttrs:'data-a="detail" data-id="'+ident+'"',leg:i?trip:s?'<div class="firstleg">'+mapAction(s.way,ic(s.walk?'walk':'car',16)+'숙소 출발 · '+esc(s.txt),'leglink')+'</div>':'',badges:(b?'<span class="bookstat">예약</span>':vegasBookingKeys.includes(e.key)?confirmed(e):'')+(noMap(e)&&!prep.includes(e.key)?'<span class="pending">숙소 미정</span>':'')+(closed(e)?'<span class="pending">휴무 확인</span>':''),extra:garageChip(e,i,ev),actions:mapLink(e)+'<i></i>'+btn('detail',ic('clock',15)+'상세 정보','light',e.id,e.name+' 상세 정보')+'<i></i>'+btn('edit',ic('edit',15)+'편집','light',e.id,e.name+' 편집'),tick:tick(e)});
}
function bookPanel(full=false){
 const bs=bookings(),n=bs.filter(x=>!x.day).length;
 return '<section class="panel bookings"><div class="panelhead"><h3>'+ic('ticket',22)+'게티 예약</h3><span class="'+(n?'pending':'bookstat')+'">'+(n?'날짜 미정 '+n+'건':'날짜 지정 완료')+'</span></div>'+
 bs.map(e=>'<div class="bres">'+photo(e)+'<div class="btext"><b>'+esc(e.name)+'</b><div>'+ic('clock',15)+e.time+(e.day?' · 12/'+e.day+'('+week[e.day-23]+')':' · 미정')+'</div></div>'+(full?btn('edit',ic('edit',17)+'편집','light',e.id,e.name+' 예약 편집'):mapLink(e))+'</div>'+(full?'<div class="bextra"><p>'+esc(visitNote(e))+'</p><p>'+esc(hours(e))+'</p><div class="rowlinks">'+mapLink(e)+sources(e)+'</div></div>':'')).join('')+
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
 show('라스베이거스 숙소','<h3>'+esc(v.name||'숙소 미정')+'</h3><div class="rowlinks">12/28 – 12/31 · 3박 '+confirmed(v)+'</div><p>'+esc(v.addr)+'</p><div class="rowlinks">'+(v.addr?mapLink(v,'Google 지도'):'')+(atWestin()?link(westinURL+'overview/','공식 사이트','external'):'')+'</div>'+
 (atWestin()?'<section class="line"><b>예약 검토 화면 기준</b><p>더블 침대 2개 · 객실 1개 · 투숙객 2명</p><p>3박 $784.59에 여행지 요금 $105와 예상 세금·수수료 $92.59가 들어 있어요. 아이와 함께 3명이 묵는다면 예약 인원과 최종 금액을 다시 확인하세요.</p></section>'+
 '<section class="line"><b>티타늄 조식 선택</b><p>대상 요금으로 투숙 시 웰컴 기프트로 회원과 동반 1인 조식을 선택할 수 있어요. 아이 요금은 프런트에서 확인하세요. The Good Plate는 매일 06:00–22:00에 운영해요. 조식 마감 시각은 별도 확인이 필요해요.</p><div class="rowlinks">'+link(benefitURL+'guarantee.mi','조식 혜택','external')+link(westinURL+'dining/','호텔 식당','external')+'</div></section>'+
 '<section class="line"><b>체크인 16:00 · 체크아웃 12:00</b><p>체크인하면서 31일 16시까지 객실을 쓸 수 있는지 확인하세요. 리조트·컨벤션 호텔은 당일 객실 상황에 따라 달라질 수 있어요. 연장이 어렵다면 외출 전에 짐 보관을 요청하세요.</p>'+link(benefitURL+'titanium.mi','티타늄 혜택','external')+'</section>':'')+
 '<section class="line"><b>31일 공항 가는 길</b><p>스트립 일대 버스는 17시부터 우회해요. 당일 택시 승차 위치와 T3까지의 경로를 확인하세요.</p>'+link(rtcURL,'RTC 버스 우회 공지','external')+'</section>'+btn('hotel',ic('edit')+'숙소와 예약 상태 편집','primary wide'))
}
function vegasReservations(){
 const items=data.events.filter(e=>vegasBookingKeys.includes(e.key)).sort((a,b)=>a.day-b.day||a.time.localeCompare(b.time));
 if(!items.length)return '';
 return '<section class="panel vgres"><h3>'+ic('ticket',21)+'투어와 공연</h3>'+items.map(e=>{const details=bookingDetailsFor(e);return '<div class="bres"><div class="btext"><b>'+esc(e.name)+'</b><div>12/'+e.day+' · '+displayedTime(e)+' '+confirmed(e)+'</div>'+(details?'<div>'+esc(details)+'</div>':'')+(e.key==='tour'?link(locations.tour.site,'마이리얼트립 상품','external'):'')+'</div>'+btn('edit',ic('edit',16)+'편집','light',e.id,e.name+' 예약 편집')+'</div>'}).join('')+'</section>'
}
function hotelPanel(){
 const cabin=byId('night27');
 const jtPanel=cabin?'<div class="lvline"><h4>'+esc(cabin.name)+'</h4><p>12/'+cabin.day+' · 조슈아트리 1박</p><div class="rowlinks">'+confirmed(cabin)+btn('edit','숙소 편집','maplink',cabin.id)+mapLink(cabin,custom(cabin)?'Google 지도':'마을 지도')+'</div></div>':'';
 return '<section class="panel hotel"><div class="panelhead"><h3>'+ic('bed',22)+'숙소</h3>'+btn('hotel',ic('edit',16)+'편집','light','','숙소 편집')+'</div><h4>'+esc(data.hotel.name)+'</h4><p>12/24 – 12/27 · LA 3박 · 예약 변경 확인</p><div class="rowlinks">'+mapLink(data.hotel)+(customHotel()?'':link(marriott+'overview/','호텔 안내','external'))+'</div>'+jtPanel+'<div class="lvline"><h4>'+esc(data.vegas.name||'라스베이거스')+(data.vegas.addr?'':' <span class="pending">호텔 미정</span>')+'</h4><p>12/28 – 12/31 · 라스베이거스 3박</p><div class="rowlinks">'+confirmed(data.vegas)+btn('vegas','숙소 정보','maplink')+(data.vegas.addr?mapLink(data.vegas):btn('hotel',ic('plus',16)+'숙소 등록','maplink'))+'</div></div></section>'
}
function koreaDeparture(day){
 const rows=data.events.filter(e=>e.day===day&&isKoreaDeparture(e)).sort((a,b)=>a.time.localeCompare(b.time));
 if(!rows.length)return '';
 return '<section class="panel dayextra"><h3>한국 출발 · 한국 시각</h3><div class="rowlinks">'+
  link(icnParkingStatus,'장기주차 실시간 빈자리','external')+link(icnShuttleGuide,'무료 셔틀 02번','external')+
  btn('pack',ic('list',16)+'짐·출력물 체크리스트','soft')+'</div><div class="timeline">'+rows.map(stopCard).join('')+'</div></section>';
}
function flights(){
 const departure=byId('icn-ke019'),arrival=data.events.find(e=>e.key==='lax'),returnFlight=data.events.find(e=>e.key==='ke6');
 const outbound=arrival||departure?'<h4>KE019 인천 → LA</h4>'+
  (departure?'<p><strong>12/'+departure.day+' '+esc(departure.time)+'</strong> · 인천 T2 출발 · 한국 시간</p>':'')+
  (arrival?'<p>12/'+arrival.day+' '+esc(arrival.time)+' · LA 도착 예상 · LA 현지 시간</p>':'')+
  '<div class="rowlinks">'+
  (departure?btn('edit',ic('edit',15)+'출발 시간 편집','maplink',departure.id):'')+
  (arrival?btn('edit',ic('edit',15)+'도착 시간 편집','maplink',arrival.id):'')+'</div>':'';
 const inbound=returnFlight?'<h4>KE006 라스베이거스 → 인천</h4><p>12/'+returnFlight.day+' '+esc(returnFlight.time)+
  ' · 출발 예상 · 라스베이거스 현지 시간 · e티켓 확인</p>'+btn('edit',ic('edit',15)+'귀국편 시간 편집','maplink',returnFlight.id):'';
 return '<section class="panel hotel"><h3>'+ic('plane',21)+'항공편</h3>'+outbound+inbound+'</section>';
}
function progress(){const active=data.events.filter(tripVisible);return fpUI.progress({icon:ic('route',21),done:active.filter(e=>e.done).length,total:active.length})}
const countPending=()=>bookings().filter(e=>!e.day).length;
function planView(){
 const d=activeDay,ev=atDay(d),met=bookings().filter(e=>e.day===d),n=countPending();
 const issues=clash(...bookings().map(e=>e.day===d?e:{...e,day:0}));
 const stars=ev.find(e=>e.key==='walkstars'&&!custom(e));
 if(stars&&(stars.time<'07:00'||stars.time>'15:40'))issues.push('할리우드 거리는 낮에만 둘러볼 수 있게 방문 시각을 조정하세요. 12월 말 일몰은 16:50 전후예요.');
 const shot=ev.find(e=>e.key==='sign'&&!custom(e));
 if(shot){
  const time=mins(shot.time),next=ev[ev.indexOf(shot)+1];
  if(time<417||time+20>1010)issues.push('공원은 일출부터 일몰까지 열려요. 해가 떠 있는 시간에 사진을 찍을 수 있게 조정하세요.');
  if(next?.key==='barstow'&&mins(next.time)-time<150)issues.push('사진 촬영 후 바스토까지 시간이 빠듯해요. 점심과 렌터카 반납 시각을 확인하세요.');
 }
 if(new Set(ev.map(e=>e.time)).size<ev.length)issues.push('같은 시각에 일정이 2개 이상 있어요. 시간을 확인하세요.');
 return fpUI.dates(days.map((x,j)=>({attrs:'data-a="day" data-id="'+x+'" aria-label="'+dayLabel(x)+'"',active:x===d,weekday:x===23?'준비':week[j],label:x,pending:bookings().some(y=>y.day===x)})))+
 (n?btn('dates',ic('ticket',18)+'게티 예약 '+n+'건 · 날짜 미정 <b>날짜 설정</b>','notice'):'')+
 '<div class="columns"><div class="schedule"><div class="dayHead"><div class="daytitle"><span class="daytag">'+(d===23?'한국 시간':'DAY '+(d-23))+'</span>'+btn('title',esc(dayTitle(d))+ic('edit',17),'titlebutton','','일정 제목 변경')+'</div><div class="group">'+btn('route',ic('route',18)+'동선','outline')+btn('add',ic('plus',18)+'일정 추가','outline add')+'</div></div>'+
 (d>=28?vegasStrip():'')+(d===27&&!byId('night27')?.confirmed?'<div class="traffic">'+ic('bed',18)+'<span>독채 1박 후보 · '+link('https://www.airbnb.com/rooms/1308042656642960410?check_in=2026-12-27&check_out=2026-12-28&adults=2&children=1','Star Gazing','external')+link('https://www.airbnb.com/rooms/1359864161870063234?check_in=2026-12-27&check_out=2026-12-28&adults=2&children=1','High View','external')+'</span></div>':'')+(d===31?'<div class="traffic">'+ic('info',17)+'<span>17시부터 스트립 버스 우회 · '+link(rtcURL,'RTC 공지','external')+'</span></div>':'')+msgBox(issues)+koreaDeparture(d)+(d===24?'<div class="dayHead"><h3>LA 도착 후 · 현지 시각</h3></div>':'')+driveTools(d)+'<section class="atlasPanel" id="dailyMap" aria-label="하루 지도"></section><div class="timeline">'+ev.map(stopCard).join('')+(ev.length?'':'<div class="empty">아직 일정이 없어요.'+btn('add','첫 일정 추가','soft')+'</div>')+'</div>'+
 (ev.some(e=>e.key==='tour')?'<div class="panel dayextra"><h3>투어 가는 날의 식사</h3><p>새벽에는 전날 준비한 빵과 과일을 챙겨요. 점심과 저녁은 투어에 포함되는지, 호텔 복귀 시각은 바우처에서 확인하세요.</p>'+(atWestin()?'<p>21시 전에 도착하면 호텔에서 저녁을 먹고, 늦으면 휴게소에서 미리 식사해요.</p>'+link(westinURL+'dining/','호텔 식당 안내','external'):'')+'</div>':'')+
 '<div class="tip">'+ic('info',18)+'<div>'+esc(met.length&&d===26?'주차와 트램 시간을 고려해 출발하세요. I-405 교통 상황은 출발 전에 확인하세요.':d===26?'예약일이 달라졌다면 해변 산책과 식사 시간도 조정해 보세요.':tips[d-23])+'</div></div></div>'+
 '<aside>'+(d>=28?hotelPanel()+flights()+bookPanel():bookPanel()+hotelPanel()+flights())+progress()+'</aside></div>'
}
function gettyAdvice(){
 const meal=byId('lunch');
 const mendo=meal?.key==='mendo'&&!custom(meal);
 return '<section class="panel advice"><h3>'+ic('car',22)+(mendo?'게티 두 곳 사이 점심':'게티 두 곳을 같은 날 방문한다면')+'</h3>'+
 (meal?'<p>'+meal.time+' · '+esc(meal.name)+'</p>':'')+
 (mendoSchedule()?'<p>11:40에 하행 트램을 타러 가서 12:00에 센터 주차장을 출발하세요. 13:10에 식당에서 출발하면 13:25–13:40쯤 빌라에 도착할 계획이에요.</p>':'')+
 (mendo?'<p>7번가에서 매장 뒤 주차장으로 진입하세요. 매장에서 확인받으면 발레 주차 1시간이 무료예요. 대기가 길면 샌드위치를 포장해 빌라 입장 후 카페 앞 야외 테이블에서 드세요.</p>':'')+
 '<p>센터에서 빌라로 바로 갈 때는 차로 보통 20–45분이 걸려요. 센터 안내 데스크에서 당일 빌라 주차 쿠폰을 요청하세요.</p><div class="rowlinks">'+
 (meal?mapLink(meal,'점심 지도'):'')+link(parkURL,'게티 이동·주차 안내','external')+(mendo?sources(meal):'')+'</div></section>'
}
function reservationView(){
 return '<div class="columns other"><div>'+bookPanel(true)+msgBox(clash(...bookings()))+vegasReservations()+gettyAdvice()+'</div><aside>'+hotelPanel()+flights()+progress()+'</aside></div>'
}
function packView(){
 const tasks=data.tasks,n=tasks.filter(e=>e.done).length;
 const groups=[...new Set(tasks.map(e=>e.group))];
 const priority=[ke019OnlineGroup,'12/24 출근 전과 공항 이동','미리 출력할 서류','휴대폰에 저장할 예약과 연락처','출근 가방과 기내 반입','캐리어에 넣을 옷과 물건'];
 const order=group=>priority.includes(group)?priority.indexOf(group):priority.length;
 groups.sort((a,b)=>order(a)-order(b));
 return '<div class="columns other packing"><div><div class="dayHead"><h2>준비물 체크리스트</h2>'+btn('packadd',ic('plus',18)+'항목 추가','outline add')+'</div><div class="panel packtop"><div class="panelhead"><strong>'+n+'개 준비 완료</strong><b>'+n+' / '+tasks.length+'</b></div><progress aria-label="준비물" max="'+(tasks.length||1)+'" value="'+n+'"></progress></div>'+
 groups.map(g=>'<section class="panel pack"><h3>'+esc(g)+'</h3>'+tasks.filter(t=>t.group===g).map(e=>fpUI.task({done:e.done,tick:tick(e,'task'),title:btn('task',esc(e.name),'taskname',e.id),edit:btn('packedit',ic('edit',17),'iconbtn',e.id,e.name+' 수정')})).join('')+'</section>').join('')+'</div><aside>'+bookPanel()+hotelPanel()+'</aside></div>'
}
function revealDate(){
 const tab=$('.date.active'),shell=$('.dates');if(tab)shell.scrollLeft=tab.offsetLeft-shell.offsetLeft-shell.clientWidth/2+tab.clientWidth/2
}
function render(){
 let vegas=activeDay>=28&&page==='plan';
 $('#country').innerHTML=ic('pin',16)+(vegas?atDay(activeDay).some(e=>e.key==='tour')?'ARIZONA, USA':'NEVADA, USA':'CALIFORNIA, USA');
 $('#city').textContent=atDay(activeDay).some(e=>e.key==='tour')&&page==='plan'?'Grand Canyon':activeDay===27&&page==='plan'?'Joshua Tree':vegas?'Las Vegas':'Los Angeles';
 $('.hero').classList.toggle('vegas',vegas);

 let nav=[['plan','calendar','여행 일정'],['book','ticket','예약 관리'],['pack','list','준비물'],['journal','edit','여행 기록']];
 $('#nav').innerHTML=fpUI.nav(nav.map(([a,i,t])=>({key:a,attrs:'data-a="'+a+'"',icon:ic(i,20),label:t,pending:a==='book'&&countPending()})),page);
 $('#view').innerHTML=page==='plan'?planView():page==='book'?reservationView():page==='journal'?'<div id="laExpenseRoot" class="expDashboard"></div><div class="expOther"><button class="outline" id="laOtherRecords">예약 · 여행 일기</button></div>':packView();
 if(page==='journal'&&typeof renderLaExpenses==='function')renderLaExpenses();
 $('#alert').innerHTML=saved?'':'<div class="warn">이 브라우저에 저장할 수 없어요. 설정에서 파일로 백업하세요.</div>';
 let oldScroll=+sessionScroll;if(page==='plan'){if(oldScroll>=0)$('.dates').scrollLeft=oldScroll;else revealDate();}
 atlas.refresh();
 window.dispatchEvent(new Event('fp-data-change'));
 first=false
}
let sessionScroll=-1;
function navTo(dest,day=activeDay){
 activeDay=day;sessionScroll=-1;
 const newpage=page!==dest; page=dest;render();
 if(newpage||window.scrollY>$('#view').offsetTop)window.scrollTo(0,newpage?0:Math.max(0,$('#view').offsetTop-12));
}
const mapSheet=$('#mapSheet');

function rememberMapDay(){
 try{
  const here=new URL(location.href);
  here.searchParams.set('day',String(activeDay));
  history.replaceState(history.state,'',here.href);
 }catch{}
}
mapSheet.oncancel=e=>{e.preventDefault();atlas.close()};
mapSheet.onclick=e=>{if(e.target===mapSheet){const r=mapSheet.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)atlas.close()}};
function returnLeg(e){
 if(!e||noMap(e)||['lax','ke6','las'].includes(e.key))return null;
 const stay=e.day>=28?data.vegas:e.day===27?byId('night27'):data.hotel;
 if(!stay?.addr||e.addr===stay.addr)return null;
 return segment(e,{...stay,day:e.day,from:'',key:e.day>=28?'lvhotel':e.day===27?'cabin':'hotel'})
}
function bcdInfo(e){
 if(e.key!=='bcd'||custom(e))return '';
 const back=atDay(e.day).at(-1)===e&&returnLeg(e);
 return '<section class="line"><b>윌셔점 방문 팁</b><p>윌셔와 킹슬리가 만나는 곳에 있어요. 매장 안내에 따라 대기 등록을 하세요. 공식 LA 소개 페이지와 지점 목록의 심야 시간이 달라서 연말 영업은 방문 전에 확인하세요.</p><div class="rowlinks">'+link('tel:+12133826677','윌셔점 전화','external')+link('https://www.bcdtofuhouse.com/los-angeles','LA 매장 안내','external')+'</div></section>'+
 (back?'<section class="line"><b>식사 후 숙소 복귀</b><p>'+esc(back.txt)+'</p><div class="rowlinks">'+mapAction(back.way,'호텔 길찾기','external maplink')+(back.url?link(back.url,esc(back.ref),'external'):'')+'</div></section>':'')
}
function detail(e){
 const ev=atDay(e.day),i=ev.indexOf(e),s=segment(ev[i-1],e);
 show('장소 상세 정보','<div class="detailtitle">'+photo(e)+'<div><div class="primarytext">'+dayLabel(e.day)+' · '+displayedTime(e)+'</div><h3>'+esc(e.name)+'</h3></div></div>'+
 '<p class="note">'+esc(visitNote(e))+'</p><section class="line"><b>위치</b><p>'+esc(noMap(e)?(prep.includes(e.key)?'한국 · 출국 준비':'라스베이거스 호텔 미정'):e.addr||e.name)+'</p>'+mapLink(e,'Google 지도에서 보기')+tourLinks(e)+'</section>'+
 (lotOf(e)?btn('garage',ic('parking',18)+esc(lotOf(e).label)+' · 주차 안내','soft wide',e.id):'')+
 bcdInfo(e)+
 (e.key==='sign'&&!custom(e)?'<section class="line"><b>공원에서 사진 찍기</b><p>목적지는 Lake Hollywood Park예요. 공원 안에서 사인이 나무에 가리지 않는 자리를 찾고, 한 사람은 옆으로 살짝 비켜서 글자가 다 보이게 찍어 보세요.</p><p>주택가에는 금요일과 주말, 공휴일에 거주자만 주차할 수 있는 구간이 있어요. 현장 표지판을 확인하고 허용된 곳에만 주차하세요.</p></section>':'')+
 (e.key==='mendo'&&!custom(e)?'<section class="line"><b>주차와 포장</b><p>매장에서 주차 확인을 받으면 발레 주차 1시간이 무료예요. 주문 대기가 길면 샌드위치를 포장해 빌라 입장 후 카페 앞 야외 테이블에서 드세요.</p></section>':'')+
 '<section class="line"><b>운영 정보</b><p>'+esc(hours(e))+'</p><div class="rowlinks">'+sources(e)+'</div></section>'+
 (s?'<section class="line"><b>'+esc(s.start.name)+' 출발</b><p>'+esc(s.txt)+'</p><div class="rowlinks">'+mapAction(s.way,s.way.startsWith(mapsRoot+'search/')?'위치 보기':'구간 길찾기','external maplink',e.id)+(s.ref?link(s.url,esc(s.ref),'external'):'')+'</div></section>':'')+
 '<p class="meta">2026. 12. '+((['mendo','sign','bcd'].includes(e.key)||e.day===27)?'13':e.day>=28||e.key==='pier'?'12–13':'12')+'. 자료 기준 · 연말 운영과 당일 교통은 출발 전 다시 확인하세요.</p>'+((typeof laExpenseConfig==='function'&&fpExpenses.linkSummary(laExpenseConfig(),e.id))?'<p class="expLinkedSummary">연결 경비 · '+esc(fpExpenses.linkSummary(laExpenseConfig(),e.id))+'</p>':'')+btn('linkedExpense',ic('plus')+'이 일정 경비 추가','soft wide',e.id)+btn('edit',ic('edit')+'일정 편집','primary wide',e.id))
}
function route(){
 const ev=atDay(activeDay);
 let rows=ev.map((e,i)=>{const s=segment(ev[i-1],e);return '<div class="segment">'+(s?'<div class="ride">'+ic(s.walk?'walk':'car',18)+esc((i?'':'숙소 출발 · ')+s.txt)+mapAction(s.way,s.way.startsWith(mapsRoot+'search/')?'위치 보기':'길찾기','external maplink',e.id)+'</div>'+(s.ref?link(s.url,esc(s.ref),'sourceLine'):''):'')+'<div class="routepoint"><b>'+e.time+'</b><strong>'+esc(e.name)+'</strong>'+mapLink(e)+'</div></div>'}).join('');
 const back=returnLeg(ev.at(-1));
 if(back)rows+='<div class="segment"><div class="ride">'+ic(back.walk?'walk':'car')+'숙소 복귀 · '+esc(back.txt)+mapAction(back.way,'길찾기','external maplink')+'</div>'+(back.ref?link(back.url,esc(back.ref),'sourceLine'):'')+'</div>';
 show(dayLabel(activeDay)+' 동선','<p class="meta">구간별 지도를 누르면 두 위치가 표시돼요. 12/27 자동차 길찾기는 주차장 기준이에요. 실제 이동 경로는 Google 길찾기에서 확인하세요. 예상 시간은 교통과 주차 여유를 고려한 계획용 값입니다.</p>'+ (rows||'등록된 일정이 없어요.')+btn('info','이동시간 기준 확인','soft wide'))
}
function selectDates(d,optional=false){return (optional?'<option value="0">날짜 미정</option>':'')+days.map(x=>'<option value="'+x+'" '+(d===x?'selected':'')+'>'+dayLabel(x)+'</option>').join('')}
function datesDialog(){
 let bs=bookings();
 show('게티 예약 날짜 설정','<form id="dateform"><p class="meta">예약증에 적힌 LA 현지 날짜를 선택하세요. 여기서 바꾼 내용은 여행 일정에만 반영돼요.</p>'+bs.map(e=>'<div class="dateedit">'+photo(e)+'<label>'+esc(e.name)+' · '+e.time+'<select name="'+e.id+'">'+selectDates(e.day,true)+'</select></label></div>').join('')+'<label class="choice"><input type="checkbox" name="lunch" '+(data.lunch?'checked':'')+'>두 곳을 같은 날 방문하면 중간에 점심 일정 넣기</label><div id="previewWarnings"></div><div class="meta">12/25 양쪽 휴관 · 12/28 센터 휴관 · 12/29 빌라 휴관<br>12/24와 12/31은 조기 마감 예정이에요.</div><button class="primary wide">일정에 반영</button></form>');
 const form=$('#dateform');
 const trial=()=>bs.map(e=>({...e,day:+form.elements[e.id].value}));
 function preview(){$('#previewWarnings').innerHTML=msgBox(clash(...trial()))}
 form.onchange=preview;preview();
 form.onsubmit=ev=>{ev.preventDefault();const t=trial();let focus=t.find((e,i)=>e.day&&e.day!==bs[i].day)||t.find(e=>e.day);
 bs.forEach((e,i)=>e.day=t[i].day);data.lunch=form.elements.lunch.checked;syncLunch();closeModal();store();if(focus)navTo('plan',focus.day);else render();toast(saved?'게티 날짜를 반영했어요.':'저장하지 못했어요. 백업을 내려받으세요.')}
}
const field=(name,title,value='',max=120,req=true)=>'<label>'+title+'<input type="text" autocomplete="off" maxlength="'+max+'" name="'+name+'" value="'+esc(value)+'" '+(req?'required pattern=".*\\S.*"':'')+'></label>';
const actions=(label,del='',id='')=>'<div class="formActions">'+(del?btn(del,ic('trash')+'삭제','danger',id):'')+'<button class="primary">'+label+'</button></div>';
function editEvent(item){
 const e=item||{day:activeDay,time:'12:00',name:'',addr:'',note:'',cat:'pin',done:false,key:'',travel:'',id:uid(),from:''},b=isBooking(e);
 const hotel=stays.includes(e.key)||vgstays.includes(e.key)||prep.includes(e.key);
 const tour=e.key==='tour';
 show(item?'일정 편집':'일정 추가','<form id="eventform"><div class="fields"><label>날짜<select name="day">'+selectDates(e.day,b)+'</select></label><label>'+(tour?'현지 픽업 시각 (미정이면 비워두세요)':'현지 시각')+'<input name="time" type="time" '+(tour?'':'required ')+'value="'+esc(pickupPending(e)?'':e.time)+'"></label></div>'+
 field('name','일정 이름',e.name,90)+'<label>분류<select name="cat">'+Object.entries(categories).map(([v,l])=>'<option value="'+v+'" '+(v===e.cat?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
 (hotel?(prep.includes(e.key)?'':'<div class="meta">숙소 주소는 숙소 변경 메뉴에서 일괄 수정할 수 있어요.</div>'):field('addr','장소명, 주소 또는 위도와 경도',e.addr,300,false))+
 (!hotel?'<div class="meta">새 주소의 위치를 모르면 저장 후 지도에서 직접 핀을 지정할 수 있어요.</div>':'')+
 '<label>메모<textarea rows="3" maxlength="850" name="note">'+esc(e.note)+'</textarea></label>'+field('travel','이전 장소에서 이동 · 예) 도보 15분',e.travel,70,false)+
 (vegasBookingKeys.includes(e.key)?'<label class="choice"><input type="checkbox" name="confirmed" '+(e.confirmed===true?'checked':'')+'>예약 완료로 표시</label><p class="meta">내 일정에만 표시돼요. 실제 예매는 별도예요.</p>':'')+
 (b?'<div class="meta">예약을 날짜 미정으로 되돌리면 날짜별 일정에서 빠집니다. 실제 입장권은 변경되지 않아요.</div>':'')+actions('저장',item&&!b?'del':'',e.id)+'</form>');
 $('#eventform').onsubmit=ev=>{
  ev.preventDefault();let f=new FormData(ev.target),d=+f.get('day'),time=f.get('time')||'00:00',travel=f.get('travel').trim(),addr=hotel?e.addr:f.get('addr').trim(),name=f.get('name').trim();
  if(!name)return;
  if(e.key==='walkstars'&&!custom(e)&&(time<'07:00'||time>'15:40'))toast('낮 시간대를 권장해요.');
  let prev=atDay(d).filter(p=>p.id!==e.id&&p.time<=time).at(-1)?.id||'base';
  let manual=(travel!==e.travel||e.manual)&&!!travel,from=manual?prev:e.from;
  if(!manual&&(from!==prev||addr!==e.addr))travel='';
  if(vegasBookingKeys.includes(e.key))e.confirmed=f.has('confirmed');
  Object.assign(e,{name,addr,cat:f.get('cat'),day:d,time,note:f.get('note').trim(),travel,manual:!!manual,from});
  if(tour)e.pickupTimeKnown=Boolean(f.get('time'));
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
 show('숙소 편집','<form id="hotelform"><h3>LA · 12/24 – 12/27</h3>'+field('name','숙소 이름',data.hotel.name,80)+field('addr','주소',data.hotel.addr,300)+btn('defaultHotel','레지던스 인 기본값','soft')+'<h3>라스베이거스 · 12/28 – 12/31</h3><p class="meta">숙소는 식사, 픽업 후보지와 공항 이동에 연결돼요. 실제 예약이나 결제는 진행되지 않아요.</p>'+field('vg','숙소 이름',data.vegas.name,80,false)+field('vgaddr','주소 또는 지도 검색어',data.vegas.addr,300,false)+btn('westin','웨스틴 기본값','soft')+'<label class="choice"><input name="confirmed" type="checkbox" '+(data.vegas.confirmed===true?'checked':'')+'>라스베이거스 숙소 예약 완료로 표시</label>'+actions('숙소 저장')+'</form>');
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
 '<div class="settings">'+btn('fpTripSwitcher',ic('plane',19)+'다른 여행 보기','soft')+btn('fpLegacyMeta',ic('edit',18)+'여행 정보 수정','outline')+btn('familySync','가족 동기화 설정','primary')+btn('backup',ic('save')+'백업 파일 내려받기','soft')+btn('restore',ic('list')+'백업 불러오기','outline')+btn('hotel',ic('bed')+'기준 숙소 변경','outline')+btn('info',ic('info')+'운영시간과 자료 출처','outline')+'</div><input type="file" id="file" accept=".json,application/json" hidden><div id="fileNotice" role="alert"></div>');
 $('#file').onchange=async ev=>{
  const file=ev.target.files[0];if(!file)return;
  try{if(file.size>1500000)throw Error();
   const candidate=JSON.parse(await file.text());if(!valid(candidate))throw Error();
   show('백업을 불러올까요?','<p>현재 일정과 준비물이 선택한 파일의 내용으로 바뀝니다. 일정 '+candidate.events.length+'개, 준비물 '+candidate.tasks.length+'개를 불러옵니다.</p><div class="formActions">'+btn('more','취소','outline')+'<button id="apply" class="primary">불러오기</button></div>');
   $('#apply').onclick=()=>{undo=structuredClone(data);blocked=false;data=updateLaVegasBookings(candidate);closeModal();record('백업을 불러왔어요.',true)}
  }catch{$('#fileNotice').innerHTML='<p class="warn">이 여행의 올바른 JSON 백업 파일을 선택하세요.</p>'}
 }
}
function info(){
 show('운영시간과 자료 출처','<p class="meta">2026년 12월 12–13일 확인 · 미 서부 현지 시각(PST)</p><h3>일정과 예약</h3><p>항공편과 여행 날짜, LA 숙소와 12/26 게티 두 곳의 예약은 전달해 주신 정보예요. 항공 시각은 e티켓을 확인하세요. 라스베이거스 호텔, 투어, 공연은 예약 후 직접 완료로 표시할 수 있어요. 나머지 일정은 편집 가능한 제안이며 실제 예약은 진행하지 않았어요.</p><h3>하루 지도</h3><p>핀 번호는 일정 순서이고 점선은 방문 순서를 이은 선이에요. 가까운 번호는 겹치지 않게 옮기고 실제 위치에 가는 선을 연결했어요. 실내 매장은 건물 단위로 표시될 수 있어요. 배경은 OpenStreetMap이며 연결이 안 될 때 기본 약도로 표시해요. 12/27 자동차 길찾기는 주차장이나 진입 기준 주소, 도보 길찾기는 방문 장소를 이용해요. 주차장 핀은 대략적인 위치예요. 실제 입구 표지를 따라가세요.</p><h3>운영시간과 이동</h3><p>장소 이름을 누르면 운영시간과 확인한 링크가 표시돼요. 연말 특별 운영이 따로 표시되지 않은 경우 평소 기준이에요. 12월 24·25·31일에는 당일 재확인하세요.</p><p>게티 두 곳 사이 직행 20–45분은 공식 안내예요. 나머지는 여유를 둔 계획용 추정치로 실시간 교통이 반영되지 않아요. 동선에서 일부 구간의 기본 소요시간과 Google 지도 길찾기를 열 수 있어요.</p><div class="rowlinks">'+link(parkURL,'게티 차량 이동','external')+link('https://www.rome2rio.com/s/Los-Angeles-Airport-LAX/Glendale-CA-USA','공항 이동','external')+link(getty+'center/parking-and-transportation/','I-405 교통 안내','external')+link('https://www.rome2rio.com/s/Glendale-Los-Angeles-County-CA-USA/Las-Vegas','글렌데일–라스베이거스','external')+'</div><p class="meta">표지와 장소 이미지는 AI로 만든 여행 일러스트 이미지예요. 실제 모습과 다를 수 있어요.</p>')
}
document.addEventListener('click',ev=>{
 if(ev.target.closest('[data-map-link]'))rememberMapDay();
 const target=ev.target.closest('[data-a]');if(!target)return;
 ev.preventDefault();const {a,id}=target.dataset;
 if($('.dates'))sessionScroll=$('.dates').scrollLeft;
 const item=byId(id),task=data.tasks.find(t=>t.id===id);
 switch(a){
 case 'plan':case 'book':case 'pack':if(md.open)closeModal();navTo(a);window.scrollTo(0,0);break;
 case 'day':activeDay=+id;render();revealDate();break;
 case 'title':show('하루 제목 바꾸기','<form id="titleform">'+field('name',dayLabel(activeDay),dayTitle(activeDay),45)+actions('저장')+'</form>');$('#titleform').onsubmit=event=>{event.preventDefault();data.titles[activeDay-23]=new FormData(event.target).get('name').trim();closeModal();record('제목을 바꿨어요.')};break;
 case 'garages':openGarages(null);break;
 case 'garage':openGarages(item);break;
 case 'sales':salesDialog();break;
 case 'griffMode':data.skipGriff=!data.skipGriff;record(data.skipGriff?'그리피스를 빼고 동선을 바꿨어요.':'그리피스를 다시 넣었어요.');break;
 case 'add':editEvent();break;
 case 'edit':editEvent(item);break;
 case 'visit':case 'task':{let x=item||task;x.done=!x.done;record();break}
 case 'packadd':editTask();break;
 case 'packedit':editTask(task);break;
 case 'del':case 'deltask':undo=structuredClone(data);if(item){if(item.id==='lunch')data.lunch=false;data.events=data.events.filter(e=>e!==item);}else data.tasks=data.tasks.filter(t=>t!==task);closeModal();record('삭제했어요.',true);break;
 case 'undo':if(undo){data=undo;undo=null;record('이전 상태로 되돌렸어요.')}break;
 case 'dates':datesDialog();break;
 case 'detail':detail(item);break;
 case 'route':route();break;
 case 'vegas':vegasDetails();break;
 case 'hotel':editHotel();break;
 case 'defaultHotel':$('#hotelform').elements.name.value=hotelName;$('#hotelform').elements.addr.value=hotelAddress;break;
 case 'more':settings();break;
 case 'fpLegacyMeta':window.fpEditLegacy?.();break;
 case 'fpTripSwitcher':window.fpOpenTripMenu?.();break;
 case 'familySync':window.familySync?.open();break;
 case 'journal':openJournal();break;
 case 'linkedExpense':{const e=byId(id);if(e)openLaLinkedExpense(e);break;}
 case 'save':record('이 브라우저에 저장했어요.');break;
 case 'info':info();break;
 case 'backup':{let l=document.createElement('a');l.download='Tripnote-LA-2026.json';l.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));l.click();setTimeout(()=>URL.revokeObjectURL(l.href),8000);break}
 case 'restore':$('#file').click();break;
 case 'close':closeModal();break
 }
});
$('#more').innerHTML=ic('more',23);$('#save').innerHTML=ic('save')+'일정 저장';
$('#country').innerHTML=ic('pin',16)+'CALIFORNIA, USA';$('#range').innerHTML=ic('calendar',18)+'<span>2026. 12. 24 – 12. 31</span><i></i><span>LA 3박 · 조슈아트리 1박 · 라스 3박</span>';
$('#sources').innerHTML=ic('info',16)+'운영시간 및 이동시간 안내';
setInterval(localClock,15000);window.addEventListener('resize',revealDate);render();

