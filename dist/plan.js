'use strict';
const days=[23,24,25,26,27,28,29,30,31], week='수목금토일월화수목';
const dayLabel=d=>d?'12월 '+d+'일 ('+week[d-23]+')':'날짜 미정';
const hotelName='레지던스 인 LA 글렌데일',hotelAddress='Residence Inn Los Angeles Glendale, 199 N Louise St, Glendale, CA 91206';
const marriott='https://www.marriott.com/en-us/hotels/laxrl-residence-inn-los-angeles-glendale/';
const getty='https://www.getty.edu/visit/', parkURL=getty+'villa/parking-and-transportation/';
const bottega='https://bottegalouie.com/locations',disney='https://disneyland.disney.go.com/',dining=marriott+'dining/';
const categories={plane:'항공',bed:'숙소',food:'식사',pin:'관광',bag:'쇼핑',coffee:'카페',museum:'미술관',car:'이동',star:'기타'};
const locations={};
function place(key,name,cat,photo,addr,hours,site,source='공식 안내'){locations[key]={name,cat,photo,addr,hours,site,source}}
place('disney','디즈니랜드 파크','pin',-1,'Disneyland Park, Anaheim, CA','공식 달력에서 당일 운영 확인',disney+'calendars/day/');
place('jolly','졸리 홀리데이 베이커리 카페','food',-1,'Jolly Holiday Bakery Cafe, Disneyland Park, Anaheim, CA','파크 내 영업시간 미확인',disney+'dining/disneyland/jolly-holiday-bakery-cafe/');
place('plaza','플라자 인','food',-1,'Plaza Inn, Disneyland Park, Anaheim, CA','파크 내 영업시간 미확인',disney+'dining/disneyland/plaza-inn/');
place('ucla','UCLA 로이스 홀','pin',6,'Royce Hall, 10745 Dickson Ct, Los Angeles, CA 90095','12/23–1/1 겨울 휴무 기간 · 건물 출입 미확인','https://campusservices.ucla.edu/campus-services-during-winter-curtailment-dec-23-2026-jan-1-2027');
place('inout','인앤아웃 웨스트우드','food',7,'In-N-Out Burger, 922 Gayley Ave, Los Angeles, CA','일–목 10:30–다음 날 01:00 · 금·토 10:30–다음 날 01:30','https://locations.in-n-out.com/119');
place('ere','Erewhon 베벌리힐스','coffee',9,'Erewhon, 339 N Beverly Dr, Beverly Hills, CA','매일 07:00–22:00 · 카페 마감 별도 확인','https://discoverdowntownbeverlyhills.com/place/erewhon','베벌리힐스 상권 안내');
place('kith','Kith 웨스트 할리우드','bag',10,'Kith, 8500 Sunset Blvd, West Hollywood, CA','월–토 11:00–20:00 · 일 11:00–19:00','https://kith.com/pages/kith-west-hollywood');
place('weho','보테가 루이 웨스트 할리우드','food',15,'Bottega Louie, 8936 Santa Monica Blvd, West Hollywood, CA','일–목 07:00–22:00 · 금·토 07:00–23:00',bottega);
place('pier','산타모니카 피어','pin',11,'Santa Monica Pier, 200 Santa Monica Pier, Santa Monica, CA','매일 06:00–22:00 · 놀이기구는 별도','https://www.santamonicapier.org/faqs/');
place('pierburger','피어 버거','food',7,'Pier Burger, 330 Santa Monica Pier, Santa Monica, CA','매일 08:00–22:00','https://www.pierburger.com/','지도 등록 시간 · 공식 사이트');
place('griff','그리피스 천문대','pin',12,'Griffith Observatory, 2800 E Observatory Rd, Los Angeles, CA','화–금 12:00–22:00 · 토·일 10:00–22:00 · 월 휴관','https://griffithobservatory.org/visit/');
place('center','게티 센터','museum',4,'N Sepulveda Blvd & Getty Center Dr, Los Angeles, CA 90049','화–금·일 10:00–18:30 · 토 10:00–21:00 · 월 휴관',getty+'center/');
place('villa','게티 빌라','museum',5,'Getty Villa Museum, 17985 Pacific Coast Hwy, Pacific Palisades, CA','매일 10:00–17:00 · 화 휴관',getty+'villa/');
place('garden','가든 테라스 카페','food',-1,'Garden Terrace Cafe, Getty Center, Los Angeles, CA','화–금·일 11:00–17:00 · 토 11:00–19:00 · 월 휴무',getty+'center/food-and-drink/');
const stays=['hotel','breakfast'],vgstays=['lvhotel','tour','bags','lvout'],prep=['prep','pack'],cc='https://www.westfield.com/en/united-states/centurycity/retailers/',bell='https://bellagio.mgmresorts.com/en/',ven='https://www.venetianlasvegas.com/';
place('lax','KE019 · LA 국제공항 도착','plane',0,'Los Angeles International Airport (LAX), Los Angeles, CA','KE019 인천–LA · 당일 시각은 e티켓 확인','https://www.flight.info/KE19','운항표 참고');
place('hotel',hotelName,'bed',16,hotelAddress,'체크인 16:00 · 체크아웃 12:00',marriott+'overview/');
place('breakfast','레지던스 인 조식','food',18,hotelAddress,'무료 조식 · 평일 06:30–09:00 · 주말 07:00–10:00',dining);
place('prep','항공권과 예약증 확인','list',27,'','시간은 준비 일정 예시','');
categories.list='준비';
place('pack','가방 정리와 준비물 체크','list',27,'','시간은 준비 일정 예시','');
place('snow','아메리카나 앳 브랜드','pin',17,'The Americana at Brand, 889 Americana Way, Glendale, CA','인공 눈 행사 19:00·20:00 예정 · 매장별 영업 별도 확인','https://americanaatbrand.com/events/nightly-snowfall-2/');
place('cheese','더 치즈케이크 팩토리','food',19,'The Cheesecake Factory, 511 Americana Way, Glendale, CA','월–목 11:00–22:00 · 금·토 11:00–23:00 · 일 10:00–22:00','https://locations.thecheesecakefactory.com/ca/glendale-141.html');
place('trader','트레이더 조스 글렌데일','bag',9,'Trader Joe’s, 103 E Glenoaks Blvd, Glendale, CA','매일 08:00–21:00','https://locations.traderjoes.com/ca/glendale/53/');
place('on','On 센추리 시티','bag',10,'On Store Westfield Century City, 10250 Santa Monica Blvd Suite 1985, Los Angeles, CA','일 11:00–20:00 · 1층 · 해당 주 운영 재확인',cc+'on/85253');
place('alo','Alo 센추리 시티','bag',8,'Alo Yoga, Westfield Century City, 10250 Santa Monica Blvd, Los Angeles, CA','일 10:00–20:00 · 1층 · 해당 주 운영 재확인',cc+'alo-yoga/81162');
place('rocks','세븐 매직 마운틴스','pin',21,'Seven Magic Mountains, S Las Vegas Blvd, Sloan, NV','야외 설치물 · 당일 개방 여부 미확인','https://sevenmagicmountains.com/');
place('carreturn','라스베이거스 렌터카 반납','car',20,'Harry Reid Rent-A-Car Center, 7135 Gilespie St, Las Vegas, NV 89119','공항 렌터카 센터 기준 · 업체별 반납지와 마감 확인','https://www.harryreidairport.com/rental-cars');
place('lvhotel','라스베이거스 체크인','bed',22,'','숙소 미정 · 체크인 시간 미확인','');
place('lvout','라스베이거스 체크아웃','bed',27,'','숙소 미정 · 짐 보관 여부 확인','');
place('bags','짐 수령과 공항 이동','car',27,'','숙소 미정 · 이동시간 미확인','');
place('lux','그랜드 럭스 카페','food',15,'Grand Lux Cafe, The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV','베네시안 지점 · 24시간',ven+'dining/restaurants/grand-lux-cafe-venetian.html');
place('tour','캐니언 가족 투어 후보','pin',24,'','예약 및 픽업 시각 미확인 · 업체 일정 우선','https://www.nps.gov/grca/planyourvisit/winter-visits.htm','그랜드 캐니언 겨울 안내');
place('gondola','베네시안 실내 운하','pin',23,'Gondola Rides at The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV','실내 곤돌라 일–목 10:00–22:00 · 금·토 10:00–23:00',ven+'resort/attractions/gondola-rides.html');
place('sphere','스피어','pin',28,'Sphere, 255 Sands Ave, Las Vegas, NV','공연 시각 및 잔여석 미확인','https://www.thesphere.com/shows');
place('gardenlv','벨라지오 실내 정원','pin',29,'Bellagio Conservatory and Botanical Gardens, 3600 S Las Vegas Blvd, Las Vegas, NV','통상 24시간 · 연말 전시 안내 확인',bell+'entertainment/conservatory-botanical-garden.html');
place('snacks','벨라지오 스낵스','food',15,'Snacks, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV','매일 24시간',bell+'restaurants/snacks.html');
place('show','태양의서커스 O 쇼','star',31,'O Theatre, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV','회차·예매 여부 미확인','https://www.cirquedusoleil.com/o/buy-tickets');
place('roller','하이 롤러','pin',30,'High Roller Observation Wheel, 3545 S Las Vegas Blvd, Las Vegas, NV','목 12:30–23:30 참고 · 연말 운영 미확인','https://www.caesars.com/linq/things-to-do/attractions/high-roller','지도 등록 시간 · 공식 사이트');
place('linq','인앤아웃 링크 프롬나드','food',7,'In-N-Out Burger, 3545 S Las Vegas Blvd Ste L24, Las Vegas, NV','일–목 10:30–다음 날 01:00 · 금·토 10:30–다음 날 01:30','https://locations.in-n-out.com/320');
place('las','해리 리드 국제공항','plane',-1,'Harry Reid International Airport, 5757 Wayne Newton Blvd, Las Vegas, NV','항공사 카운터·터미널은 e티켓 확인','https://www.harryreidairport.com/');
place('ke6','KE006 · 인천행 출발','plane',-1,locations.las.addr,'KE006 라스베이거스–인천 · 당일 출발 시각 미확인','https://www.flight.info/KE6','운항표 참고');
const presets=['출국 전날 준비','LA 도착과 글렌데일','디즈니랜드 크리스마스','게티와 산타모니카','UCLA와 LA 쇼핑','라스베이거스로 이동','캐니언 투어 또는 휴식','베네시안과 벨라지오','라스베이거스에서 귀국'];
const tips=[
'오늘은 한국 기준 출국 준비일이에요. 준비물 탭에서 가족별 서류와 짐을 확인하세요.',
'KE019 탑승일은 12/24예요. 입국이나 렌터카 수령이 늦어지면 아메리카나 산책을 건너뛰고 저녁 식사를 먼저 하세요.',
'선택 일정이에요. 티켓과 파크 예약을 확인한 뒤 방문하세요. 이른 출발에 대비해 전날 아침 간식을 준비해 두세요.',
'주차와 트램에 여유를 두세요. 게티 센터와 빌라를 같은 날 방문하면 센터 안내 데스크에서 주차 쿠폰을 받을 수 있어요.',
'UCLA는 겨울 휴무 기간이라 야외 위주로 돌아보세요. 쇼핑이 길어지면 그리피스는 생략하고 저녁을 드세요.',
'글렌데일에서 라스베이거스까지 기본 주행은 약 4시간 23분이에요. 휴식과 정체로 늦어지면 사막의 설치물은 건너뛰세요.',
'투어 날짜·시간은 미확정이에요. 애리조나 현지 시각은 라스베이거스보다 1시간 빨라요. 쉬는 날로 바꾼다면 베네시안에서 브런치를 추천해요.',
'스피어와 O 쇼는 후보예요. 실제 공연 시각에 맞춰 저녁과 이동시간을 조정하세요.',
'12월 31일 스트립 통제 구간과 시작 시각은 미확인이에요. 이른 오후에 짐을 찾고 날이 저물기 전에 공항으로 이동하는 안이에요.'
];
place('dtf','딘타이펑 글렌데일','food',-1,'Din Tai Fung, 1164 Galleria Way, Glendale, CA','일–목 10:00–22:00 · 금·토 10:00–22:30 · 연말 변동','https://dtf.com/en-us/locations/glendale');
place('barstow','바스토 치폴레','food',20,'Chipotle, 2590 High Point Pkwy, Barstow, CA','월 10:30–23:00 · 해당 주 재확인','https://locations.chipotle.com/ca/barstow/2590-high-point-pkwy');
function initial(){
 let events=[];
 function add(day,time,key,note,name='',travel='',id=''){
  const p=locations[key];events.push({id:id||'v'+events.length,key,day,time,note,name:name||p.name,addr:p.addr,cat:p.cat,done:false,travel,from:events.at(-1)?.day===day?events.at(-1).id:'base'})
 }
 add(23,'19:00','prep','한국 시각 · KE019와 KE006의 출발 시각과 터미널, 숙소와 렌터카 예약 확인');
 add(23,'20:00','pack','여권과 충전기, 아이 간식, 추운 날 입을 옷 챙기기');
 add(24,'15:40','lax','인천 출발 · 도착 시각은 예상, 입국 후 렌터카 수령');
 add(24,'18:45','hotel','체크인 후 짐 정리 · 12/28까지 4박','레지던스 인 LA 글렌데일','차량 50–95분','in');
 add(24,'19:20','cheese','저녁 · 파스타와 치즈케이크 나눠 먹기. 이브 마감 시간 재확인','','도보 10–18분');
 add(24,'20:00','snow','시간이 맞으면 저녁 8시 인공 눈과 트리를 구경해요.','','도보 2–5분');
 add(25,'08:00','disney','방문 제안 · 06:00에 간단한 아침을 챙겨 출발해 주차와 입장 대기 시간 확보','','차량 50–80분');
 add(25,'11:15','jolly','점심 · 메인 스트리트에서 샌드위치와 수프','','파크 내 도보 5–15분');
 add(25,'17:30','plaza','저녁 · 치킨을 나눠 먹고 야간 공연 일정 확인','','파크 내 도보 5–15분');
 add(26,'07:10','breakfast','아침 · 호텔 무료 조식 후 07:45 출발');
 add(26,'08:00','trader','에코백과 간식 쇼핑 · 늦어도 08:25에 출발','','차량 5–12분');
 add(26,'10:30','center','주차장에 09:50까지 도착하는 계획이에요. 트램으로 올라가 안내 데스크에서 빌라 주차 쿠폰을 받으세요.','','차량 35–75분','center');
 add(26,'12:00','garden','점심 · 센터 안에서 도시락으로 간단히 식사하고 12:30에 트램으로 이동하세요.','','관내 도보 5–10분','lunch');
 add(26,'14:00','villa','센터 주차장에서 13:00까지 출발하세요. PCH 북행 우측 차로로 진입하고 지하 주차장 진입 전 입장권을 저장해 두세요.','','차량 20–45분','villa');
 add(26,'16:30','pier','15:45경 빌라 출발 · 피어 산책과 일몰 감상','','차량 20–45분');
 add(26,'17:45','pierburger','저녁 · 피어에서 버거와 프로즌 커스터드','','도보 3–7분');
 add(27,'07:10','breakfast','아침 · 호텔 조식 후 07:50 출발');
 add(27,'09:00','ucla','로이스 홀과 파월 도서관 외관 산책 · 약 45분','','차량 35–65분');
 add(27,'10:40','inout','이른 점심 · 웨스트우드에서 더블더블과 감자튀김','','도보 20–30분');
 add(27,'11:50','on','센추리 시티 1층 · 운동화 피팅','','차량 15–30분');
 add(27,'12:35','alo','같은 쇼핑몰 1층에서 애슬레저 쇼핑','','도보 3–8분');
 add(27,'13:45','ere','간식 · 스무디와 델리, 여유 있으면 로데오 드라이브 산책','','차량 10–25분');
 add(27,'14:55','kith','선셋 블러바드 플래그십과 Kith Treats 구경','','차량 15–35분');
 add(27,'16:45','griff','선택 · 15:40경 출발, 주차가 혼잡하면 생략하세요.','','차량 35–65분');
 add(27,'19:00','dtf','저녁 · 글렌데일 갤러리아에서 샤오롱바오와 볶음밥, 대기 확인','','차량 20–40분');
 add(28,'06:45','breakfast','아침 · 호텔에서 식사 후 짐 정리');
 add(28,'08:00','hotel','글렌데일에서 I-15 경유 라스베이거스로 이동','체크아웃과 렌터카 출발','같은 호텔','out');
 add(28,'10:45','barstow','점심 · 부리토 볼과 음료, 주유 후 11:40 출발','','차량 2시간–2시간 45분');
 add(28,'14:30','rocks','선택 · 이동이 늦어지면 생략하고 렌터카 반납지로 직행','','차량 2시간 15분–3시간');
 add(28,'16:00','carreturn','차량 정리와 주유 후 반납 · 실제 계약서 주소 우선','','차량 25–50분');
 add(28,'17:15','lvhotel','호텔 미정 · 확정 후 예약 관리에서 등록하세요.');
 add(28,'19:00','lux','저녁 후보 · 숙소가 북쪽 스트립이면 베네시안에서 파스타와 샐러드');
 add(29,'04:00','tour','선택 일정 · 새벽 픽업은 예시예요. 그랜드 캐니언 사우스림, 어퍼 앤텔로프, 홀스슈 벤드 동선과 시간을 업체에 확인하세요. 전날 아침 도시락을 챙기고 점심 포함 여부와 귀환 후 저녁 식사를 확인하세요.');
 add(30,'09:30','lux','늦은 아침 · 프렌치토스트나 오믈렛으로 브런치');
 add(30,'10:45','gondola','실내 운하를 따라 산책하고 곤돌라는 대기시간에 따라 선택','','도보 5–12분');
 add(30,'13:00','sphere','선택 · 오즈의 마법사 상영 시각 미확인. 12시경 간단한 점심 후 이동','','도보 20–30분');
 add(30,'15:45','gardenlv','벨라지오 홀리데이 장식과 실내 정원 감상','','차량 20–40분');
 add(30,'16:55','snacks','이른 저녁 · 피자와 샐러드 후 극장으로 이동','','도보 5–12분');
 add(30,'18:30','show','관람 제안 · 18:30 회차와 예약 여부 미확인, 공연 후 분수 감상','','도보 5–15분');
 add(31,'10:00','lvout','객실에서 간단한 아침 후 체크아웃 · 짐 보관 확인');
 add(31,'11:30','linq','점심 · 링크 프롬나드에서 간단히 먹고 주변 산책');
 add(31,'13:00','roller','선택 · 대관람차 탑승 전 연말 운영시간 확인','','도보 5–10분');
 add(31,'15:00','bags','호텔에서 짐 수령 · 스트립 통제 전 출발 권장');
 add(31,'16:30','las','공항 도착 목표 예시 · 18시경 저녁 식사, 수하물 접수 시각 확인');
 add(31,'22:50','ke6','출발 시각은 겨울 운항표 참고용 · 실제 시각은 e티켓 확인','','같은 공항');
 const groups=[['서류와 예약','여권 3인 · 유효기간 확인','ESTA 승인 내역','KE019 · KE006 전자항공권','글렌데일 예약서 · 라스베이거스 호텔 확정','여행자 보험 증서','게티 센터 · 빌라 예약증 저장','렌터카 편도 예약과 반납지 · 운전면허 서류','디즈니랜드 방문 시 입장권과 파크 예약','캐니언 투어 및 공연 예약 여부 확인'],['전자기기','미국용 플러그와 충전기','보조 배터리','eSIM 또는 로밍 설정','오프라인 지도 다운로드'],['옷과 생활용품','가벼운 겉옷과 긴 바지','캐니언 방문 시 방한복과 장갑','편한 운동화','선글라스와 선크림','세면도구와 개인 상비약','아이 간식과 기내 용품']];
 const tasks=groups.flatMap(([group,...items],n)=>items.map((name,i)=>({id:'c'+n+'-'+i,group,name,done:false})));
 return {version:1,hotel:{name:hotelName,addr:hotelAddress},vegas:{name:'',addr:''},events,tasks,titles:[...presets],lunch:true,stamp:0}
}
