'use strict';
const jt='https://www.nps.gov/jotr/planyourvisit/conditions.htm';
place('cabin','Opal House · 조슈아트리','bed',-1,'Joshua Tree Visitor Center, 6554 Park Blvd, Joshua Tree, CA 92252','예약 완료 · 침실 2개 · 침대 3개 · 숙소 정확한 주소는 비공개라 지도는 방문자센터 근처 참고 위치예요.','https://www.airbnb.com/rooms/2853261','Airbnb 숙소');
place('valley','히든밸리 산책','pin',-1,'Hidden Valley Nature Trail, Joshua Tree National Park, CA','주차장 만차 시 캡록으로 이동',jt,'국립공원 공지');
place('caprock','캡록 자연 산책로','pin',-1,'Cap Rock Nature Trail, Joshua Tree National Park, CA','약 600m 순환로 · 주차와 날씨 확인','https://www.nps.gov/thingstodo/hike-cap-rock.htm');
place('skull','스컬록','pin',-1,'Skull Rock, Joshua Tree National Park, CA','지정 주차 공간이 없으면 통과',jt);
place('palms','북문 통과 후 라스베이거스 출발','car',-1,'Joshua Tree National Park Visitor Center, Twentynine Palms, CA','모하비 남부 켈베이커 도로 폐쇄 · 바스토 경유','https://www.nps.gov/moja/planyourvisit/conditions.htm','도로 통제 확인');
place('smere','에레혼 산타모니카','bag',locations.ere.photo,'Erewhon, 2800 Wilshire Blvd, Santa Monica, CA 90403','매장 안내 통상 매일 07:00–22:00 · 공식 페이지 영업시간/연말 특별시간 미표기, 방문 전 확인','https://erewhon.com/locations','Erewhon 매장 목록 · 시간 미표기');
place('sixtlv','SIXT 반납 · 지점 확인 필요','car',-1,'SIXT Hughes Center, 325 Hughes Center Dr, Las Vegas, NV','휴즈 센터는 후보 · 예약서 주소와 영업 외 반납 절차 확인','https://www.sixt.com/','SIXT 예약 확인');
vegasBookingKeys.push('disney','cabin');
locations.north.hours='연말 운영시간과 매장별 영업 확인 필요';
locations.lvback.hours='웨스틴 복귀 · 교통 상황 확인';
tips[2]='디즈니 캘리포니아 어드벤처로 결정했어요. 12/25 입장권과 날짜별 파크 예약을 확인하세요. 주차장은 디즈니랜드와 공용이에요.';
tips[4]='정오 전후 LA 출발이 목표예요. 일몰은 16:42경, 달이 뜨는 시각은 21:17경이에요. 날씨가 맑다면 18:30~21:00에 마당에서 별을 보세요.';
tips[5]='10:30 출발 목표 · 주유와 휴식을 포함해 약 5시간 반~6시간을 잡았어요. 지연되면 산책을 줄여 18시 반납을 우선하세요.';
tips[6]='오늘 밤 23시부터 픽업 가능성이 있어요. 쇼핑을 일찍 마치고 숙소에서 충분히 쉬세요.';
tips[7]='라스베이거스 기준 일정이에요. 애리조나는 1시간 빨라요. 투어사가 안내하는 집결 시각과 장소를 따르세요.';
function initial(){
 const d=vegasFinalPlan(desertPlan(priorTrip()));
 return updateLaVegasBookings(d);
}
function updateLaVegasBookings(d){
 const disney=d.events.find(e=>e.day===25&&e.key==='disney');
 if(disney){
  disney.confirmed=true;
  if(!disney.manual&&disney.note.startsWith('디즈니 캘리포니아 어드벤처 1일권과 12/25 날짜 예약 확인.')){
   disney.note='예약 완료 · 1일 1파크 + Lightning Lane Multi Pass 3장 · 12/25 파크 예약 완료. 티켓은 MyDisney 앱에서 확인하세요.';
  }
 }
 applyBookedCanyonTour(d);
 applyConfirmedVegasPlan(d);
 refreshSphereBooking(d);
 applyBookedOShow(d);
 return applyKoreaDeparture(d);
}
function applyBookedOShow(d){
 if(d.oShowBookingRev>=1)return;
 const show=d.events.find(e=>e.key==='show'&&e.day===28&&e.time==='21:00');
 if(show){
  show.confirmed=true;
  const task=d.tasks.find(t=>t.id==='book-o');
  if(task)Object.assign(task,{name:'12/28 O쇼 21:00 · 예약 완료',done:true});
 }
 d.oShowBookingRev=1;
}
function refreshSphereBooking(d){
 if(d.sphereBookingRev>=1)return;
 const shows=d.events.filter(e=>e.key==='sphere'&&['sphere31','v35'].includes(e.id));
 const booked=shows.find(e=>e.bookingDetails)||shows.find(e=>e.id==='sphere31')||shows[0];
 if(booked&&booked.day===31&&booked.time==='11:00'&&!booked.bookingDetails){
  Object.assign(booked,{time:'14:00',confirmed:true,bookingDetails:booked.bookingDetails||'좌석은 입장권 확인',
   note:'13:15 입장 시작 · 약 75분. 공연 후 웨스틴으로 돌아가 짐을 찾아요.'});
 }
 if(booked?.day===31&&booked.time==='14:00'&&booked.confirmed){
  const old=shows.find(e=>e!==booked&&!e.manual&&(
   (e.day===31&&e.time==='11:00')||(e.day===30&&e.time==='13:00')));
  if(old){
   booked.done=booked.done||old.done;
   d.events=d.events.filter(e=>e!==old);
   for(const e of d.events)if(e.from===old.id)e.from=booked.id;
  }
 }
 d.sphereBookingRev=1;
}
function applyBookedCanyonTour(d){
 if(d.canyonBookingRev>=2)return;
 const e=d.events.find(x=>x.id==='v32'&&x.key==='tour'&&x.day===30);
 if(e){
  e.confirmed=true;
  if(!e.manual){
   e.name='그랜드캐니언 VIP 당일투어';
   e.note='3명 예약 완료 · 그랜드캐니언, 로워 앤텔로프 캐년, 홀슈밴드, 파웰호수, 별구경. 픽업 날짜·시각·장소는 마이리얼트립 바우처 확인.';
  }
 }
 d.canyonBookingRev=2;
 let booked=d.tasks.find(t=>t.id==='book-tour');
 if(booked){booked.name='12/30 그랜드캐니언 VIP 투어 3인 예약 완료 · MyRealTrip 3753950';booked.done=true}
 else d.tasks.push({id:'book-tour',group:'미리 예약할 일정',name:'12/30 그랜드캐니언 VIP 투어 3인 예약 완료 · MyRealTrip 3753950',done:true});
 if(!d.tasks.some(t=>t.id==='tour-voucher'))d.tasks.push({id:'tour-voucher',group:'미리 확인할 일정',name:'투어 바우처에서 웨스틴 픽업 시각·최종 코스·현지 추가 비용 확인',done:false});
}
function desertPlan(d){
 if(d.desertRev>=3)return d;
 const old=priorTrip();d.desertRev=3;
 const titles=['디즈니랜드의 크리스마스','게티와 UCLA','할리우드와 조슈아트리','사막에서 라스베이거스로','노스 아울렛과 휴식','그랜드캐니언과 앤텔로프'];
 titles.forEach((v,i)=>{if(d.titles[i+2]===old.titles[i+2])d.titles[i+2]=v});
 const removed='v22 v23 v20 v19 v24 v25 v28 water30 home30'.split(' ');
 const base=id=>old.events.find(e=>e.id===id);
 d.events=d.events.filter(e=>!removed.includes(e.id)||Object.keys(base(e.id)).some(k=>e[k]!==base(e.id)[k])||e.confirmed);
 function set(id,day,time,from,travel,note,key,name){
  const b=base(id);let e=d.events.find(x=>x.id===id);
  if(!e&&b)return;
  if(e&&(e.done||e.confirmed||!b||e.key!==b.key||e.day!==b.day||e.addr!==b.addr||e.name!==b.name))return;
  if(!e){e={id,done:false};d.events.push(e)}
  if(key){
   const p=locations[key];Object.assign(e,{key,addr:p.addr,cat:p.cat,name:name||p.name});delete e.xy
  }
  e.day=day;
  if(!b||e.time===b.time)e.time=time;
  if(!e.manual)Object.assign(e,{from,travel});
  if(!b||e.note===b.note)e.note=note;
 }
 set('v6',25,'08:00','base','차량 50–80분','디즈니 캘리포니아 어드벤처 1일권과 12/25 날짜 예약 확인. 입장구는 디즈니랜드와 같은 중앙 광장이에요. 주차는 미키 앤 프렌즈·픽사 팔스·토이 스토리 공용 주차장 중 현장 유도에 따르세요. 공원 운영시간과 연말 메뉴는 당일 앱에서 확인.');
 const dca=d.events.find(e=>e.id==='v6'&&e.key==='disney');
 if(dca&&dca.name==='디즈니랜드 파크'&&dca.addr==='Disneyland Park, Anaheim, CA'){
  dca.name=locations.disney.name;dca.addr=locations.disney.addr;dca.note='디즈니 캘리포니아 어드벤처 1일권과 12/25 날짜 예약 확인. 입장구는 디즈니랜드와 같은 중앙 광장이에요. 주차는 미키 앤 프렌즈·픽사 팔스·토이 스토리 공용 주차장 중 현장 유도에 따르세요. 공원 운영시간과 연말 메뉴는 당일 앱에서 확인.'
 }
 set('v14',26,'16:10','villa','차량 15–35분','피어 산책과 랍스터 롤은 선택이에요. 에레혼 쇼핑을 우선하고 늦어지면 피어는 건너뛰세요.');
 set('roll26',26,'16:35','v14','도보 5–15분','랍스터 롤은 포장 선택. 대기가 길면 생략해 에레혼 시간을 지켜요.');
 set('v21',26,'17:10','roll26','차량 10–25분','에레혼에서 스무디와 델리, 선물·간식을 천천히 구경해요. 60–75분 확보. 연말 영업시간과 주차는 방문 직전 확인하세요.','smere');
 set('v17',26,'18:40','v21','차량 15–35분','선택 · UCLA 로이스 홀 외관만 20–30분. 어두우면 생략하고 저녁으로 이동해요.');
 set('v15',26,'19:45','v17','차량 30–55분','저녁은 북창동 순두부. UCLA를 생략하면 일찍 도착할 수 있어요. 대기가 길면 보일링크랩 포장으로 바꿀 수 있어요.');
 set('v16',27,'07:00','base','호텔 조식','일요일 조식은 07:00 시작 안내 · 식사와 체크아웃을 간단히 마치고 08:00 출발해요.');
 set('out',27,'08:00','v16','같은 호텔','레지던스 인 글렌데일 체크아웃 · 차에 짐을 싣고 할리우드 사인으로 이동해요.');
 set('sign28',27,'08:35','out','차량 20–35분','레이크 할리우드 파크에서 하이킹 없이 가족사진 25–30분. 노상 주차와 접근로 통제 미확인, 주차가 어려우면 오래 찾지 말고 출발하세요.');
 set('stars27',27,'09:25','sign28','차량 20–35분','낮 시간 할리우드 거리와 TCL 극장을 약 60분 둘러봐요. 오베이션 주차장 사용 · 만차면 길가에서 주차를 찾지 말고 일정을 줄이세요.');
 set('v18',27,'10:45','stars27','차량 및 주차 10–25분','인앤아웃 할리우드에서 이른 점심. 45분 안에 식사하고 모노로비아 Trader Joe’s로 출발해요.','inoutH');
 const tj=d.events.find(e=>e.id==='trader'&&e.key==='trader'&&!e.done&&!e.confirmed);
 if(tj){
  tj.day=27;tj.time='12:00';tj.name=locations.trader.name;tj.addr=locations.trader.addr;tj.cat=locations.trader.cat;
  tj.from='v18';tj.travel='차량 35–55분';tj.note='조슈아트리 가는 길에 여유 있게 장보기 · 약 75분. 바비큐 고기, 채소, 빵, 소스, 음료와 얼음을 챙겨요. 매장 영업은 보통 08:00–21:00, 연말 운영과 주차 혼잡을 방문 직전 확인. 보냉백과 아이스팩으로 냉장 식품을 보관하고 13:15 출발 목표.';
 }
 set('night27',27,'15:45','trader','차량 약 2시간 30분–3시간','13:15 이전 출발 목표 · Opal House 체크인 예상 15:45–16:30. 조슈아트리 일몰은 약 16:45라 식료품부터 냉장 보관하고, 해 지기 전에 그릴과 숙소 편의시설을 확인하세요. 예약 완료 · 침실 2개, 침대 3개. Airbnb의 정확한 주소는 예약서에서 확인하세요.','cabin');
 const stay=d.events.find(e=>e.id==='night27');if(stay&&stay.key==='cabin'){stay.name=locations.cabin.name;stay.addr=locations.cabin.addr;stay.confirmed=true;stay.note='예약 완료 · Opal House · 침실 2개, 침대 3개. Airbnb 숙소 주소는 예약 후 안내돼요. 지도 핀은 조슈아트리 방문자센터 근처 참고 위치예요. 일몰 후 별 관측.'}
 // Explicitly migrate previously saved default times while retaining completion state.
 function relocate(id,fields,allowConfirmed=false){
  const e=d.events.find(x=>x.id===id);
  if(!e||e.done||e.manual||e.confirmed&&!allowConfirmed)return;
  Object.assign(e,fields)
 }
 relocate('v6',{name:locations.disney.name,addr:locations.disney.addr,note:'디즈니 캘리포니아 어드벤처 1일권과 12/25 날짜 예약 확인. 입장구는 디즈니랜드와 같은 중앙 광장이에요. 주차는 미키 앤 프렌즈·픽사 팔스·토이 스토리 공용 주차장 중 현장 유도에 따르세요. 공원 운영시간과 연말 메뉴는 당일 앱에서 확인.'});
 for(const e of d.events.filter(x=>x.key==='jolly'&&x.addr==='Jolly Holiday Bakery Cafe, Disneyland Park, Anaheim, CA')){e.name=locations.jolly.name;e.addr=locations.jolly.addr}
 for(const e of d.events.filter(x=>x.key==='plaza'&&x.addr==='Plaza Inn, Disneyland Park, Anaheim, CA')){e.name=locations.plaza.name;e.addr=locations.plaza.addr}
 relocate('v14',{day:26,time:'16:10',from:'villa',travel:'차량 15–35분',note:'피어 산책과 랍스터 롤은 선택이에요. 에레혼 쇼핑을 우선하고 늦어지면 피어는 건너뛰세요.'});
 relocate('roll26',{day:26,time:'16:35',from:'v14',travel:'도보 5–15분',note:'랍스터 롤은 포장 선택. 대기가 길면 생략해 에레혼 시간을 지켜요.'});
 relocate('v21',{day:26,time:'17:10',from:'roll26',travel:'차량 10–25분',key:'smere',name:locations.smere.name,addr:locations.smere.addr,cat:locations.smere.cat,note:'에레혼에서 스무디와 델리, 선물·간식을 천천히 구경해요. 60–75분 확보. 연말 영업시간과 주차는 방문 직전 확인하세요.'});
 relocate('v17',{day:26,time:'18:40',from:'v21',travel:'차량 15–35분',note:'선택 · UCLA 로이스 홀 외관만 20–30분. 어두우면 생략하고 저녁으로 이동해요.'});
 relocate('v15',{day:26,time:'19:45',from:'v17',travel:'차량 30–55분',note:'저녁은 북창동 순두부. UCLA를 생략하면 일찍 도착할 수 있어요. 대기가 길면 보일링크랩 포장으로 바꿀 수 있어요.'});
 relocate('v16',{day:27,time:'07:00',from:'base',travel:'호텔 조식',note:'일요일 조식은 07:00 시작 안내 · 식사와 체크아웃을 간단히 마치고 08:00 출발해요.'});
 relocate('v3',{note:'12/24 체크인 · 12/27 아침 체크아웃 예정 (3박) · 실제 예약서에서 날짜 변경 반영 여부 확인'});
 relocate('out',{day:27,time:'08:00',from:'v16',travel:'같은 호텔',note:'레지던스 인 글렌데일 체크아웃 · 차에 짐을 싣고 할리우드 사인으로 이동해요.'});
 relocate('sign28',{day:27,time:'08:35',from:'out',travel:'차량 20–35분',note:'레이크 할리우드 파크에서 하이킹 없이 가족사진 25–30분. 노상 주차와 접근로 통제 미확인, 주차가 어려우면 오래 찾지 말고 출발하세요.'});
 relocate('stars27',{day:27,time:'09:25',from:'sign28',travel:'차량 20–35분',note:'낮 시간 할리우드 거리와 TCL 극장을 약 60분 둘러봐요. 오베이션 주차장 사용 · 만차면 길가에서 주차를 찾지 말고 일정을 줄이세요.'});
 relocate('v18',{day:27,time:'10:45',from:'stars27',travel:'차량 및 주차 10–25분',key:'inoutH',name:locations.inoutH.name,addr:locations.inoutH.addr,cat:locations.inoutH.cat,note:'인앤아웃 할리우드에서 이른 점심. 45분 안에 식사하고 모노로비아 Trader Joe’s로 출발해요.'});
 relocate('v10',{day:27,time:'12:00',from:'v18',travel:'차량 35–55분',key:'trader',name:locations.trader.name,addr:locations.trader.addr,cat:locations.trader.cat,note:'조슈아트리 가는 길에 여유 있게 장보기 · 약 75분. 바비큐 고기, 채소, 빵, 소스, 음료와 얼음을 챙겨요. 매장 영업은 보통 08:00–21:00, 연말 운영과 주차 혼잡을 방문 직전 확인. 보냉백과 아이스팩으로 냉장 식품을 보관하고 13:15 출발 목표.'});
 relocate('night27',{day:27,time:'15:45',from:'v10',travel:'차량 약 2시간 30분–3시간',note:'13:15 이전 출발 목표 · Opal House 체크인 예상 15:45–16:30. 조슈아트리 일몰은 약 16:45라 식료품부터 냉장 보관하고, 해 지기 전에 그릴과 숙소 편의시설을 확인하세요. 예약 완료 · 침실 2개, 침대 3개. Airbnb의 정확한 주소는 예약서에서 확인하세요.'},true);
 const grillStay=d.events.find(e=>e.id==='night27'&&e.key==='cabin');if(grillStay){grillStay.name=locations.cabin.name;grillStay.addr=locations.cabin.addr;grillStay.confirmed=true;grillStay.from='v10'}
 const jtTask=d.tasks.find(t=>t.id==='jtbook');if(jtTask)jtTask.done=true;
 set('jt1',28,'08:30','base','숙소별 경로 확인','07:30까지 체크아웃 목표. 입구가 밀리면 캡록만 들러요.','valley');
 set('jt2',28,'09:20','jt1','차량 5–15분','조슈아트리와 바위 사이로 가볍게 산책해요.','caprock');
 set('jt3',28,'10:00','jt2','차량 15–25분','사진만 찍고 북문으로 출발. 정체 시 생략하세요.','skull');
 set('jt4',28,'10:35','jt3','차량 25–35분','바스토 경유로 길찾기. 반납 지점 도착 예상 시각을 다시 확인해요.','palms');
 set('v27',28,'12:40','jt4','차량 약 2시간','치폴레 점심과 휴식. 13:20 출발 목표.');
 set('v29',28,'17:00','v27','차량 2시간 30분–3시간 40분','예약 반납 시각 18:00 · 주유 후 17시 도착 목표. 휴즈 센터는 예시예요. 예약서 지점으로 주소를 바꾸세요.','sixtlv');
 set('v30',28,'18:15','v29','택시 10–30분',base('v30').note);
 set('bbq28',28,'18:35','v30','도보 이동',base('bbq28').note);
 set('v31',28,'19:00','bbq28','도보 복귀','포장 또는 호텔 식당에서 저녁. 공연 예매 시 19:45 출발 목표.');
 set('v36',28,'20:10','v31','택시 또는 도보 15–30분','시간이 남으면 실내 정원을 잠깐 둘러봐요.');
 set('v38',28,'21:00','v36','도보 5–15분','예매 전 후보 · 도착 지연 위험을 고려하세요. 20:30까지 극장 도착 목표.');
 set('v33',29,'09:30','base','택시 15–25분','팬케이크 브런치 후 노스 아울렛으로 이동해요.');
 set('v34',29,'11:00','v33','택시 20–40분','On과 의류 쇼핑, 점심. 15시까지 호텔로 출발해요.');
 set('lunch30',29,'15:40','v34','택시 20–40분','쇼핑백을 두고 픽업 장소 확인. 다음 날 아침용 빵과 물을 챙겨요.');
 set('v37',29,'16:45','lunch30','','이른 저녁 후 18시부터 수면. 밤 23시부터 픽업 가능성이 있어요.','lvmeal','호텔 저녁과 투어 전 휴식');
 set('v32',30,'00:00','base','','미예약 · 자정은 예시. 29일 23시~30일 01시 픽업 가능. 그랜드캐니언·앤텔로프·홀스슈밴드, 3인 130~150만원(입장료·팁 포함, 식사 별도). 연휴에도 여행객 최대 12명, 대형버스 전환 여부와 좌석, 웨스틴 픽업 확인. 저녁 복귀 시각 미정.');
 set('back30',30,'20:30','v32','','투어 복귀 후 호텔 휴식. 늦어지면 이동 중 저녁을 챙겨요.','lvback','투어 복귀와 휴식 · 예상');
 const tasks={'c0-3':'글렌데일 12/24~27 3박 변경 · 웨스틴 3박 예약서','c0-8':'디즈니 캘리포니아 어드벤처 운영시간 · 공용 주차 확인','book-disney-universal':'12/25 디즈니 캘리포니아 어드벤처 입장권과 날짜 예약','book-tour':'12/30 캐니언 3인 예약 · 최대 12인 보장 및 전날 밤 픽업 확인','book-o':'12/28 O 쇼 21시 후보 · 좌석 및 이동 여유 확인'};
 for(const t of d.tasks)if(tasks[t.id]&&t.name===old.tasks.find(x=>x.id===t.id)?.name)t.name=tasks[t.id];
 if(!d.tasks.some(t=>t.id==='jtbook'))d.tasks.push({id:'jtbook',group:'미리 예약할 일정',name:'12/27 조슈아트리 독채 1박 예약 · 지도에 주소 입력',done:false});
 if(!d.tasks.some(t=>t.id==='bbq-grocery'))d.tasks.push({id:'bbq-grocery',group:'조슈아트리 바비큐 장보기',name:'Trader Joe’s에서 고기·채소·빵·소스·음료·얼음 구매 · 아이스팩/보냉백 준비',done:false});
 if(!d.tasks.some(t=>t.id==='bbq-grill'))d.tasks.push({id:'bbq-grill',group:'조슈아트리 바비큐 장보기',name:'Opal House 야외 그릴 사용 가능 여부와 연료 확인 (미확인)',done:false});
 return d
}
place('inoutH','인앤아웃 할리우드','food',locations.inout.photo,'In-N-Out Burger, 7009 W Sunset Blvd, Hollywood, CA','연말 영업과 대기 확인','https://www.in-n-out.com/locations');

place('bellagioNoodles','벨라지오 Noodles','food',-1,'Noodles, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV','월요일 통상 11:00–23:00 · 연말 운영과 대기 확인','https://bellagio.mgmresorts.com/en/restaurants/noodles.html');
place('northShake','쉐이크쉑 · 노스 프리미엄 아울렛','food',-1,'Shake Shack, Las Vegas North Premium Outlets, 875 S Grand Central Pkwy, Las Vegas, NV','아울렛 안 매장 · 연말 영업시간 확인','https://shakeshack.com/location/las-vegas-north-premium-outlets-nv');
place('hotJuicy','Hot N Juicy Crawfish · 미라클 마일','food',-1,'Hot N Juicy Crawfish, 3663 S Las Vegas Blvd Suite 590, Las Vegas, NV','매장 연말 영업시간 확인 · 해산물 보일과 맵기 선택','https://www.miraclemileshopslv.com/dine-drink/hot_and_juicy_crawfish/');
locations.mms.addr='M&M’s 임시 매장 · Showcase Mall 인근, 3785 S Las Vegas Blvd, Las Vegas, NV';
locations.mms.hours='본점 공사 중 · 인근 임시 매장 이용 · 정확한 입구와 영업시간은 현장 확인';
locations.coke.hours='연말 영업시간은 방문 전 매장 안내 확인';
locations.coke.site='https://www.coca-colastore.com/stores/las-vegas';
locations.show.hours='12/28 21:00 · 벨라지오 O 극장 · 공연 약 90분 · 20:20 도착 목표';
locations.sphere.hours='12/31 14:00 회차 · 13:15 입장 시작 · 약 75분';
tips[5]='SIXT 반납과 웨스틴 체크인 후 벨라지오에서 저녁과 공연을 한 번에 해결해요.';
tips[6]='쇼핑과 이른 저녁을 마친 뒤 웨스틴에서 쉬어요. 투어 픽업 날짜와 시간은 바우처를 따르세요.';
tips[8]='스피어 상영 후 웨스틴에서 짐을 찾고 16:15 공항 출발을 목표로 해요. 교통과 수하물 접수 시각은 당일 확인하세요.';

function applyConfirmedVegasPlan(d){
 if(d.confirmedVegasRev>=1)return;

 function stop(id,key,day,time,from,travel,note,extra={}){
  let event=d.events.find(item=>item.id===id)??d.events.find(item=>item.key===key&&item.day>=28&&item.day<=31&&['show','sphere','mms','coke','tour'].includes(key));
  const {name,addr,cat}=locations[key];
  const fields={key,day,time,from,travel,note,name,addr,cat,...extra};
  if(event)Object.assign(event,fields);
  else{
   event={id,done:false,...fields};
   d.events.push(event);
  }
  return event;
 }
 function task(id,name,done){
  const item=d.tasks.find(item=>item.id===id);
  if(item)Object.assign(item,{name,done});
  else d.tasks.push({id,name,done,group:'미리 예약할 일정'});
 }

 const oBooked=d.events.some(e=>e.key==='show'&&e.day===28&&e.time==='21:00'&&e.confirmed);
 d.events=d.events.filter(e=>e.day<28||!['ellis','ka'].includes(e.key));
 stop('v31','bellagioNoodles',28,'19:30','v30','택시 15–30분','벨라지오 안에서 국수나 볶음밥을 가족끼리 나눠 먹어요. 대기가 길면 같은 호텔의 Snacks에서 간단히 먹고 극장으로 이동하세요.');
 stop('v38','show',28,'21:00','v31','호텔 안 도보','20:20까지 극장 도착 목표. 체력이 남고 운영 중이면 공연 후 벨라지오 분수 구경.',{confirmed:oBooked});

 const outlet=d.events.find(e=>e.id==='v34');
 if(outlet)outlet.note='아울렛 쇼핑 후 매장 안에서 점심. 14:30쯤 출발해 웨스틴에 쇼핑백을 두고 스트립으로 이동해요.';
 stop('outletLunch29','northShake',29,'12:30','v34','아울렛 안 도보','버거, 감자튀김, 셰이크로 간단히 점심을 먹어요.');
 stop('lunch30','lvback',29,'15:00','outletLunch29','택시 20–40분','웨스틴에 쇼핑백을 두고 잠깐 쉬었다 출발해요.',{name:'웨스틴에 쇼핑백 두기',addr:d.vegas.addr||westinAddr});
 const mms=stop('mms31','mms',29,'16:00','lunch30','택시 15–25분','Showcase Mall 인근 임시 매장. 기존 본점에서 몇 문 떨어진 곳이라 현장 안내를 확인하세요.');
 const coke=stop('coke31','coke',29,'16:30',mms.id,'도보 3–10분','코카콜라 굿즈 구경. 원하면 2층에서 음료를 시음해 보세요.');
 const dinner=stop('juicy29','hotJuicy',29,'17:15',coke.id,'도보 10–20분 또는 택시','새우·게·감자·옥수수를 나눠 먹고, 아이는 순한 맛이나 갈릭 버터로 주문해요. 픽업이 밤으로 잡히면 식사 후 곧바로 호텔로.');
 stop('v37','lvback',29,'18:45',dinner.id,'택시 10–20분','간식과 물을 챙긴 뒤 휴식. 바우처에 적힌 라스베이거스 현지 픽업 날짜·시각·장소를 확인하세요.',{name:'웨스틴 복귀와 투어 준비',addr:d.vegas.addr||westinAddr});

 const tour=d.events.find(e=>e.id==='v32')??d.events.find(e=>e.key==='tour');
 stop(tour?.id||'v32','tour',30,(tour?.pickupTimeKnown??tour?.manual)?tour.time:'00:00','base','','3명 예약 완료 · 마이리얼트립 상품 3753950. 그랜드캐니언, 로워 앤텔로프 캐년, 홀슈밴드, 파웰호수, 별구경. 웨스틴 픽업 날짜·시각·집결 장소와 복귀 시각은 바우처 확인.',{confirmed:true,bookingDetails:'3명 · 마이리얼트립 상품 3753950'});
 const back=d.events.find(e=>e.id==='back30');
 if(back)back.note='호텔 복귀 시각은 예시예요. 확정된 시간은 바우처와 가이드 안내를 따르세요. 복귀 후 휴식.';

 stop('v39','lvout',31,'10:30','base','','체크아웃 후 웨스틴에 짐을 맡겨요. 호텔에서 택시로 베네시안으로 이동.');
 const lunch=stop('venetianLunch31','lux',31,'11:45','v39','택시 10–20분','베네시안 그랜드 럭스 카페에서 점심. 식사 후 13:15까지 스피어에 도착하도록 이동해요.');
 const sphere=stop('sphere31','sphere',31,'14:00',lunch.id,'베네시안 연결 통로 또는 택시','13:15 입장 시작 · 약 75분. 공연 후 웨스틴으로 돌아가 짐을 찾아요.',{confirmed:true,bookingDetails:d.events.find(e=>e.key==='sphere'&&e.bookingDetails)?.bookingDetails||'좌석은 입장권 확인'});
 stop('v42','bags',31,'16:15',sphere.id,'웨스틴 경유 후 공항 택시','15:15경 상영 종료 후 웨스틴으로 복귀해 짐을 찾아요. 16:15 전후 공항으로 출발하고, 연말 교통에 따라 앞당겨요.');
 stop('v43','las',31,'17:15','v42','','해리 리드 공항 T3 도착 목표. 항공사 수하물 접수 시작과 실제 출발 시각은 e티켓을 확인하세요.');

 Object.assign(d.titles,{5:'라스베이거스 도착과 O쇼',6:'아울렛·M&M’s·코카콜라',7:'그랜드캐니언 VIP 당일투어',8:'스피어 14:00과 귀국'});
 task('book-tour','12/30 그랜드캐니언 VIP 당일투어 · 3명 예약 완료 · 마이리얼트립 3753950',true);
 task('book-sphere','12/31 스피어 14:00 · 예약 완료',true);
 task('book-o','12/28 O쇼 21:00 · 티켓 확인',oBooked);
 const reminder=d.tasks.find(t=>t.id==='c3-3');
 if(reminder)reminder.name='12/28 O쇼 입장권과 12/31 스피어 티켓 저장';
 d.confirmedVegasRev=1;
}
