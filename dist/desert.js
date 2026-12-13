'use strict';
const jt='https://www.nps.gov/jotr/planyourvisit/conditions.htm';
place('cabin','Opal House · 조슈아트리','bed',-1,'Joshua Tree Visitor Center, 6554 Park Blvd, Joshua Tree, CA 92252','예약 완료 · 침실 2개 · 침대 3개 · 숙소 정확한 주소는 비공개라 지도는 방문자센터 근처 참고 위치예요.','https://www.airbnb.com/rooms/2853261','Airbnb 숙소');
place('valley','히든밸리 산책','pin',-1,'Hidden Valley Nature Trail, Joshua Tree National Park, CA','주차장 만차 시 캡록으로 이동',jt,'국립공원 공지');
place('caprock','캡록 자연 산책로','pin',-1,'Cap Rock Nature Trail, Joshua Tree National Park, CA','약 600m 순환로 · 주차와 날씨 확인','https://www.nps.gov/thingstodo/hike-cap-rock.htm');
place('skull','스컬록','pin',-1,'Skull Rock, Joshua Tree National Park, CA','지정 주차 공간이 없으면 통과',jt);
place('palms','북문 통과 후 라스베이거스 출발','car',-1,'Joshua Tree National Park Visitor Center, Twentynine Palms, CA','모하비 남부 켈베이커 도로 폐쇄 · 바스토 경유','https://www.nps.gov/moja/planyourvisit/conditions.htm','도로 통제 확인');
place('smere','에레혼 산타모니카','bag',locations.ere.photo,'Erewhon, 2800 Wilshire Blvd, Santa Monica, CA','연말 영업시간 재확인 · Harvard St 주차장','https://erewhon.com/locations');
place('sixtlv','SIXT 반납 · 지점 확인 필요','car',-1,'SIXT Hughes Center, 325 Hughes Center Dr, Las Vegas, NV','휴즈 센터는 후보 · 예약서 주소와 영업 외 반납 절차 확인','https://www.sixt.com/','SIXT 예약 확인');
vegasBookingKeys.push('disney','cabin');
locations.show.hours='회차와 잔여 좌석은 예매처 재확인';
locations.north.hours='연말 운영시간과 매장별 영업 확인 필요';
locations.lvback.hours='웨스틴 복귀 · 교통 상황 확인';
tips[2]='디즈니랜드 파크로 결정했어요. 입장권과 25일 파크 예약을 모두 확인하세요.';
tips[4]='정오 전후 LA 출발이 목표예요. 일몰은 16:42경, 달이 뜨는 시각은 21:17경이에요. 날씨가 맑다면 18:30~21:00에 마당에서 별을 보세요.';
tips[5]='10:30 출발 목표 · 주유와 휴식을 포함해 약 5시간 반~6시간을 잡았어요. 지연되면 산책을 줄여 18시 반납을 우선하세요.';
tips[6]='오늘 밤 23시부터 픽업 가능성이 있어요. 쇼핑을 일찍 마치고 숙소에서 충분히 쉬세요.';
tips[7]='라스베이거스 기준 일정이에요. 애리조나는 1시간 빨라요. 투어사가 안내하는 집결 시각과 장소를 따르세요.';
function initial(){return desertPlan(priorTrip())}
function desertPlan(d){
 if(d.desertRev>=2)return d;
 const old=priorTrip();d.desertRev=2;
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
 set('v6',25,'08:00','base','차량 50–80분','디즈니랜드 파크 1일권과 파크 예약 확인. 라이트닝 레인 멀티패스 검토 · 스타워즈 구역과 크리스마스 퍼레이드 우선. 개장 시각에 맞춰 조정하세요.');
 set('v14',26,'16:10','villa','차량 15–35분','피어 산책과 랍스터 롤은 선택이에요. 빌라에서 늦게 나오면 에레혼으로 바로 가세요.');
 set('roll26',26,'16:35','v14','도보 5–15분','랍스터 롤 포장. 대기가 길면 생략하세요.');
 set('v21',26,'17:10','roll26','차량 10–25분','스무디와 간식 쇼핑 후 웨스트우드로 이동해요.','smere');
 set('v17',26,'17:55','v21','차량 15–35분','해가 진 뒤라 로이스 홀 외관만 짧게 봐요. 피곤하면 저녁으로 바로 이동하세요.');
 set('v15',26,'19:15','v17','차량 30–60분','가족 저녁. 보일링크랩 포장은 대안이에요.');
 set('v16',27,'07:00','base','도보 10–20분','브런치 후 호텔로 돌아와 짐을 챙겨요.');
 set('out',27,'08:15','v16','도보 10–20분','글렌데일 3박으로 예약을 변경했는지 확인하세요.');
 set('sign28',27,'08:55','out','차량 20–35분',base('sign28').note);
 set('stars27',27,'10:00','sign28','차량 및 주차 20–45분','오베이션에 주차 후 돌비 극장과 TCL 극장 앞 손도장을 구경해요. 11:15까지 출차하세요.');
 set('v18',27,'11:30','stars27','차량 5–15분','점심 포장 후 정오 출발. 주차 대기가 길면 이동 중에 식사해요.','inoutH');
 set('night27',27,'15:30','v18','차량 및 장보기 3–4시간','예약 완료 · Opal House · 침실 2개, 침대 3개. Airbnb 숙소 주소는 예약 후 안내돼요. 지도 핀은 조슈아트리 방문자센터 근처 참고 위치예요. 일몰 후 별 관측.','cabin');
 const stay=d.events.find(e=>e.id==='night27');if(stay&&stay.key==='cabin'){stay.name=locations.cabin.name;stay.addr=locations.cabin.addr;stay.confirmed=true;stay.note='예약 완료 · Opal House · 침실 2개, 침대 3개. Airbnb 숙소 주소는 예약 후 안내돼요. 지도 핀은 조슈아트리 방문자센터 근처 참고 위치예요. 일몰 후 별 관측.'}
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
 const tasks={'c0-3':'글렌데일 12/24~27 3박 변경 · 웨스틴 3박 예약서','c0-8':'디즈니랜드 운영시간 · 주차 확인','book-disney-universal':'12/25 디즈니랜드 입장권과 날짜 예약','book-tour':'12/30 캐니언 3인 예약 · 최대 12인 보장 및 전날 밤 픽업 확인','book-o':'12/28 O 쇼 21시 후보 · 좌석 및 이동 여유 확인'};
 for(const t of d.tasks)if(tasks[t.id]&&t.name===old.tasks.find(x=>x.id===t.id)?.name)t.name=tasks[t.id];
 if(!d.tasks.some(t=>t.id==='jtbook'))d.tasks.push({id:'jtbook',group:'미리 예약할 일정',name:'12/27 조슈아트리 독채 1박 예약 · 지도에 주소 입력',done:false});
 return d
}
place('inoutH','인앤아웃 할리우드','food',locations.inout.photo,'In-N-Out Burger, 7009 W Sunset Blvd, Hollywood, CA','연말 영업과 대기 확인','https://www.in-n-out.com/locations');
