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
place('disney','디즈니 캘리포니아 어드벤처','pin',-1,'Disney California Adventure Park, Anaheim, CA','12/25 DCA 파크 예약 완료 · 1일 1파크 + Lightning Lane Multi Pass 3장 · 당일 운영시간 재확인',disney+'calendars/day/');
place('universal','유니버설 스튜디오 할리우드','pin',-1,'Universal Studios Hollywood, 100 Universal City Plaza, Universal City, CA 91608','날짜별 1일권과 운영시간 확인 · 익스프레스는 선택', 'https://www.universalstudioshollywood.com/web/en/us/tickets-and-passes');
place('jolly','파시픽 와프 카페','food',-1,'Pacific Wharf Cafe, Disney California Adventure Park, Anaheim, CA','파크 내 영업시간 미확인 · 당일 앱에서 확인',disney+'dining/disney-california-adventure/pacific-wharf-cafe/');
place('plaza','카테이 서클 레스토랑','food',-1,'Carthay Circle Restaurant, Disney California Adventure Park, Anaheim, CA','영업·예약 상황 미확인 · 당일 앱에서 확인',disney+'dining/disney-california-adventure/carthay-circle-restaurant/');
place('ucla','UCLA 로이스 홀','pin',6,'Royce Hall, 10745 Dickson Ct, Los Angeles, CA 90095','12/23–1/1 겨울 휴무 기간 · 건물 출입 미확인','https://campusservices.ucla.edu/campus-services-during-winter-curtailment-dec-23-2026-jan-1-2027');
place('inout','인앤아웃 웨스트우드','food',7,'In-N-Out Burger, 922 Gayley Ave, Los Angeles, CA','일–목 10:30–다음 날 01:00 · 금·토 10:30–다음 날 01:30','https://locations.in-n-out.com/119');
place('ere','Erewhon 베벌리힐스','coffee',9,'Erewhon, 339 N Beverly Dr, Beverly Hills, CA','매장 안내 통상 07:00–22:00 · 공식 페이지 영업시간/연말 특별시간 미표기, 방문 전 확인','https://erewhon.com/locations','Erewhon 매장 목록 · 시간 미표기');
place('kith','Kith 웨스트 할리우드','bag',10,'Kith, 8500 Sunset Blvd, West Hollywood, CA','월–토 11:00–20:00 · 일 11:00–19:00','https://kith.com/pages/kith-west-hollywood');
place('weho','보테가 루이 웨스트 할리우드','food',15,'Bottega Louie, 8936 Santa Monica Blvd, West Hollywood, CA','일–목 07:00–22:00 · 금·토 07:00–23:00',bottega);
place('pier','산타모니카 피어','pin',11,'Santa Monica Pier, 200 Santa Monica Pier, Santa Monica, CA','매일 06:00–22:00 · 놀이기구는 별도','https://www.santamonicapier.org/faqs/');
place('bcd','북창동 순두부 윌셔점','food',-1,'BCD Tofu House, 3575 Wilshire Blvd, Los Angeles, CA 90010','공식 지점 목록 기준 일–목 07:00–다음 날 03:00 · 금–토 07:00–다음 날 04:00 · 연말 특별 영업 미확인','https://www.bcdtofuhouse.com/locations','공식 영업시간');
place('pierburger','피어 버거','food',7,'Pier Burger, 330 Santa Monica Pier, Santa Monica, CA','매일 08:00–22:00','https://www.pierburger.com/','지도 등록 시간 · 공식 사이트');
place('sign','할리우드 사인 가족사진','pin',-1,'Lake Hollywood Park, 3160 Canyon Lake Dr, Los Angeles, CA 90068','일출부터 일몰까지 · 임시 통제와 주차는 당일 확인','https://www.discoverlosangeles.com/things-to-do/the-guide-to-los-angeles-parks','LA 관광청 공원 안내');
place('walkstars','할리우드 명예의 거리','pin',-1,'TCL Chinese Theatre, 6925 Hollywood Blvd, Hollywood, CA 90028','야외 보도 · 오베이션 일–목 10:00–20:00, 금–토 10:00–21:00 · 극장 앞마당은 행사 시 제한 가능','https://www.ovationhollywood.com/visit/','오베이션 안내');
place('aloGl','Alo 아메리카나','bag',8,'ALO, 839 Americana Way Ste D10, Glendale, CA 91210','일 11:00–20:00 · 월–목 10:00–21:00 · 금–토 10:00–22:00 · 연말 재확인','https://americanaatbrand.com/shopping/alo/','Alo 매장 안내');
place('onGl','On · 노드스트롬 글렌데일','bag',-1,'Nordstrom at the Americana at Brand, 102 Caruso Ave, Glendale, CA 91210','일 11:00–20:00 · 노드스트롬 신발 매장 · 연말 영업과 On 재고 재확인','https://www.nordstrom.com/store-details/nordstrom-at-the-americana-at-brand','노드스트롬 안내');
place('griff','그리피스 천문대','pin',12,'Griffith Observatory, 2800 E Observatory Rd, Los Angeles, CA','화–금 12:00–22:00 · 토·일 10:00–22:00 · 월 휴관','https://griffithobservatory.org/visit/');
place('center','게티 센터','museum',4,'N Sepulveda Blvd & Getty Center Dr, Los Angeles, CA 90049','화–금·일 10:00–18:30 · 토 10:00–21:00 · 월 휴관',getty+'center/');
place('villa','게티 빌라','museum',5,'Getty Villa Museum, 17985 Pacific Coast Hwy, Pacific Palisades, CA','매일 10:00–17:00 · 화 휴관',getty+'villa/');
place('mendo','멘도시노 팜스 산타모니카','food',-1,'Mendocino Farms, 631 Wilshire Blvd, Santa Monica, CA 90401','평소 매일 10:00–21:00 · 연말 특별 영업시간 미확인','https://www.mendocinofarms.com/location-directory/los-angeles/631-wilshire-blvd-santa-monica-ca-90401','영업시간과 주차');
place('garden','가든 테라스 카페','food',-1,'Garden Terrace Cafe, Getty Center, Los Angeles, CA','화–금·일 11:00–17:00 · 토 11:00–19:00 · 월 휴무',getty+'center/food-and-drink/');
const stays=['hotel','breakfast'],vgstays=['lvhotel','tour','bags','lvout','lvmeal','lvback','lvam','lvrest'],prep=['prep','pack','ke019-online'],cc='https://www.westfield.com/en/united-states/centurycity/retailers/',bell='https://bellagio.mgmresorts.com/en/',ven='https://www.venetianlasvegas.com/';
place('lax','KE019 · LA 국제공항 도착','plane',0,'Los Angeles International Airport (LAX), Los Angeles, CA','KE019 인천–LA · 당일 시각은 e티켓 확인','https://www.flight.info/KE19','운항표 참고');
place('hotel',hotelName,'bed',16,hotelAddress,'체크인 16:00 · 체크아웃 12:00',marriott+'overview/');
place('breakfast','레지던스 인 조식','food',18,hotelAddress,'무료 조식 · 평일 06:30–09:00 · 주말 07:00–10:00',dining);
place('prep','항공권과 예약증 확인','list',27,'','시간은 준비 일정 예시','');
categories.list='준비';
place('pack','가방 정리와 준비물 체크','list',27,'','시간은 준비 일정 예시','');
place('snow','아메리카나 앳 브랜드','pin',17,'The Americana at Brand, 889 Americana Way, Glendale, CA','인공 눈 행사 19:00·20:00 예정 · 매장별 영업 별도 확인','https://americanaatbrand.com/events/nightly-snowfall-2/');
place('cheese','더 치즈케이크 팩토리','food',19,'The Cheesecake Factory, 511 Americana Way, Glendale, CA','월–목 11:00–22:00 · 금·토 11:00–23:00 · 일 10:00–22:00','https://locations.thecheesecakefactory.com/ca/glendale-141.html');
place('trader','트레이더 조스 모노로비아 · 조슈아트리 가는 길','bag',9,'Trader Joe’s, 604 W Huntington Dr, Monrovia, CA 91016','보통 매일 08:00–21:00 · 연말 영업시간 재확인','https://locations.traderjoes.com/ca/monrovia/112/','Trader Joe’s 매장 안내');
place('on','On 센추리 시티','bag',10,'On Store Westfield Century City, 10250 Santa Monica Blvd Suite 1985, Los Angeles, CA','일 11:00–20:00 · 1층 · 해당 주 운영 재확인',cc+'on/85253');
place('alo','Alo 센추리 시티','bag',8,'Alo Yoga, Westfield Century City, 10250 Santa Monica Blvd, Los Angeles, CA','일 10:00–20:00 · 1층 · 해당 주 운영 재확인',cc+'alo-yoga/81162');
place('rocks','세븐 매직 마운틴스','pin',21,'Seven Magic Mountains, S Las Vegas Blvd, Sloan, NV','야외 설치물 · 당일 개방 여부 미확인','https://sevenmagicmountains.com/');
place('carreturn','라스베이거스 렌터카 반납','car',20,'Harry Reid Rent-A-Car Center, 7135 Gilespie St, Las Vegas, NV 89119','공항 렌터카 센터 기준 · 업체별 반납지와 마감 확인','https://www.harryreidairport.com/rental-cars');
const westinName='웨스틴 라스베이거스 호텔 & 스파';
const westinAddr='The Westin Las Vegas Hotel & Spa, 160 E Flamingo Rd, Las Vegas, NV 89109';
const westinURL='https://www.marriott.com/en-us/hotels/lasvw-the-westin-las-vegas-hotel-and-spa/';
const rtcURL='https://www.rtcsnv.com/ways-to-travel/new-years-eve-transit-detours/';
const benefitURL='https://www.marriott.com/loyalty/member-benefits/';
const vegasBookingKeys=['tour','sphere','show','ka'];
place('lvhotel','호텔 체크인','bed',22,westinAddr,'체크인 16:00부터 · 기본 체크아웃 12:00',westinURL+'overview/');
place('lvout','체크아웃과 짐 보관','bed',27,westinAddr,'기본 체크아웃 12:00 · 16:00 연장은 프런트 확인',westinURL+'overview/');
place('lvmeal','호텔에서 저녁','food',-1,westinAddr,'호텔 내 The Good Plate · 매일 06:00–22:00',westinURL+'dining/');
place('lvam','호텔 조식','food',-1,westinAddr,'호텔 내 The Good Plate · 매일 06:00–22:00 · 조식 마감은 별도 확인',westinURL+'dining/');
place('lvback','숙소 복귀','bed',22,westinAddr,'벨라지오에서 동쪽으로 이동 · 출입구별 거리 차이 있음',westinURL+'overview/');
place('lvrest','호텔에서 휴식','bed',27,westinAddr,'레이트 체크아웃 승인 여부에 따라 객실 또는 로비 이용',westinURL+'overview/');
place('bags','짐 수령 후 공항 출발','car',27,westinAddr,'12/31 17시부터 스트립 일대 버스 우회 · 택시 경로는 당일 확인',rtcURL,'RTC 연말 교통 공지');
place('lux','그랜드 럭스 카페','food',15,'Grand Lux Cafe, The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV','베네시안 지점 · 24시간',ven+'dining/restaurants/grand-lux-cafe-venetian.html');
place('tour','그랜드캐니언 VIP 당일투어','pin',24,westinAddr,'웨스틴 픽업 · 바우처의 집결 시각과 장소 우선','https://experiences.myrealtrip.com/products/3753950','마이리얼트립 투어 상품');
place('gondola','베네시안 실내 운하','pin',23,'Gondola Rides at The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV','실내 곤돌라 일–목 10:00–22:00 · 금·토 10:00–23:00',ven+'resort/attractions/gondola-rides.html');
place('sphere','스피어 · 오즈의 마법사','pin',28,'Sphere, 255 Sands Ave, Las Vegas, NV','12/31 11:00 회차 후보 · 문은 10:15 개방 · 약 75분','https://www.thesphere.com/shows/wizard-of-oz-experience');
place('ka','KÀ · MGM 그랜드','star',28,'KÀ Theatre, MGM Grand, 3799 S Las Vegas Blvd, Las Vegas, NV 89109','12/28 20:30 회차 후보 · 공연 약 90분 · 도착 지연 시 관람이 빠듯해요.','https://mgmgrand.mgmresorts.com/en/entertainment/ka-cirque-du-soleil-show.html');
place('gardenlv','벨라지오 실내 정원','pin',29,'Bellagio Conservatory and Botanical Gardens, 3600 S Las Vegas Blvd, Las Vegas, NV','통상 24시간 · 연말 전시 안내 확인',bell+'entertainment/conservatory-botanical-garden.html');
place('snacks','벨라지오 스낵스','food',15,'Snacks, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV','매일 24시간',bell+'restaurants/snacks.html');
place('show','태양의서커스 O 쇼','star',31,'O Theatre, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV','12/30 18:30 회차 · 좌석과 입장 시간은 예매처 확인','https://www.cirquedusoleil.com/o/buy-tickets');
place('fountains','벨라지오 분수','pin',-1,'Fountains of Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV','통상 20:00부터 자정까지 15분 간격 · 기상에 따라 변경',bell+'entertainment/fountains-of-bellagio.html');
place('roller','하이 롤러','pin',30,'High Roller Observation Wheel, 3545 S Las Vegas Blvd, Las Vegas, NV','목 12:30–23:30 참고 · 연말 운영 미확인','https://www.caesars.com/linq/things-to-do/attractions/high-roller','지도 등록 시간 · 공식 사이트');
place('linq','인앤아웃 링크 프롬나드','food',7,'In-N-Out Burger, 3545 S Las Vegas Blvd Ste L24, Las Vegas, NV','일–목 10:30–다음 날 01:00 · 금·토 10:30–다음 날 01:30','https://locations.in-n-out.com/320');
place('las','해리 리드 공항 T3','plane',-1,'Harry Reid International Airport Terminal 3 Departures, Las Vegas, NV','공항 안내상 대한항공은 터미널 3 · 당일 탑승권 우선','https://www.harryreidairport.com/flights/airlines');
place('ke6','KE006 · 인천행 출발','plane',-1,locations.las.addr,'12/31 겨울 운항표 22:50 · 실제 출발 시각은 e티켓 확인','https://www.flightinformation.com/KE6-LAS-ICN','운항표 참고');
const presets=['출국 전날 준비','LA 도착과 글렌데일','디즈니 캘리포니아 어드벤처','게티와 산타모니카','UCLA와 할리우드','라스베이거스로 이동','캐니언 투어와 휴식','스피어와 벨라지오','링크 산책과 귀국'];
const tips=[
'오늘은 한국 기준 출국 준비일이에요. 준비물 탭에서 가족별 서류와 짐을 확인하세요.',
'호텔에 주차한 뒤 도보로 이동해요. 일찍 도착하면 19시, 늦어지면 20시 눈 행사에 맞춰 보세요.',
'디즈니 캘리포니아 어드벤처 방문일이에요. Klook 1일 1파크 + Lightning Lane Multi Pass 3장, 12/25 DCA 파크 예약 완료. 앱에 티켓 3장과 예약이 보이는지 확인하고 주차·운영시간을 살펴보세요.',
'주차와 트램에 여유를 두세요. 게티 센터와 빌라를 같은 날 방문하면 센터 안내 데스크에서 주차 쿠폰을 받을 수 있어요.',
'17시 전후로 길이 밀릴 수 있어요. 그리피스 주차가 어렵다면 글렌데일로 바로 이동하세요. 주차 후 층과 구역 번호를 사진으로 남겨 두세요.',
'라스베이거스에서 렌터카를 반납할 시간을 먼저 확인하세요. 정체로 늦어지면 세븐 매직 마운틴스는 건너뛰세요.',
'12월 애리조나는 라스베이거스보다 1시간 빨라요. 현지 가이드와 만나는 시간을 어느 도시 기준으로 안내했는지 확인하세요.',
'전날 투어가 늦으면 아침을 간단히 먹고 쇼핑을 시작해요. 공연장에 가기 전 쇼핑백은 호텔에 두세요.',
'RTC는 17시부터 스트립 일대 버스 우회를 안내했어요. 일반 차량 통제 시각은 별도 확인이 필요해요. 공항에 일찍 도착하면 수하물 접수까지 기다릴 수 있어요.'
];
place('dtf','딘타이펑 글렌데일','food',-1,'Din Tai Fung, 1164 Galleria Way, Glendale, CA','일–목 10:00–22:00 · 금·토 10:00–22:30 · 연말 변동','https://dtf.com/en-us/locations/glendale');
place('barstow','바스토 치폴레','food',20,'Chipotle, 2590 High Point Pkwy, Barstow, CA','월 10:30–23:00 · 해당 주 재확인','https://locations.chipotle.com/ca/barstow/2590-high-point-pkwy');
function baseTrip(){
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
 add(25,'08:00','disney','예약 완료 · 1일 1파크 + Lightning Lane Multi Pass 3장 · Disney California Adventure Park 파크 예약 12/25 완료. Klook 바우처의 MyDisney 계정으로 앱에 로그인해 티켓과 예약이 표시되는지 확인하세요.','','차량 50–80분');events.at(-1).confirmed=true;
 add(25,'11:15','jolly','점심 · 메인 스트리트에서 샌드위치와 수프','','파크 내 도보 5–15분');
 add(25,'17:30','plaza','저녁 · 치킨을 나눠 먹고 야간 공연 일정 확인','','파크 내 도보 5–15분');
 add(26,'07:10','breakfast','아침 · 호텔 무료 조식 후 07:45 출발');
 add(26,'08:00','trader','에코백과 간식 쇼핑 · 늦어도 08:25에 출발','','차량 5–12분');
 add(26,'10:30','center','주차장에 09:50까지 도착하는 계획이에요. 트램으로 올라가 안내 데스크에서 빌라 주차 쿠폰을 받으세요.','','차량 35–75분','center');
 add(26,'12:30','mendo','프로슈토 치킨 샌드위치와 샐러드 추천. 7번가 쪽 발레 주차는 매장 확인 시 1시간 무료예요.','','차량 20–30분','lunch');
 add(26,'14:00','villa','PCH 북행 우측 차로에서 빌라로 진입하세요. 지하 주차장에 들어가기 전 입장권을 저장해 두세요.','','차량 15–30분','villa');
 add(26,'16:30','pier','15:45경 빌라 출발 · 피어 산책과 일몰 감상','','차량 20–45분');
 add(26,'18:30','bcd','저녁 · LA갈비와 순두부 콤보 추천. 예약 없이 방문하는 곳이라 대기 시간을 넉넉히 잡아요.','','차량 35–60분','v15');
 add(27,'07:10','breakfast','호텔 조식 후 07:40 출발 목표. 08:40쯤 웨스트우드에 주차하고 캠퍼스로 걸어가요.','','','v16');
 add(27,'09:00','ucla','겨울 휴무 기간이라 로이스 홀과 파월 도서관 외관 위주로 둘러봐요. 10:00에 인앤아웃으로 출발해요.','','차량 35–60분 + 도보 20–30분','v17');
 add(27,'10:40','inout','이른 점심 · 더블더블과 감자튀김. 식사 후 브록스턴 주차장까지 걸어서 돌아가요.','','도보 20–30분','v18');
 add(27,'11:50','ere','베벌리힐스에서 스무디와 델리 쇼핑. 12:20쯤 출발해요.','','차량 15–30분','v21');
 add(27,'12:50','kith','선셋 블러바드 플래그십과 Kith Treats. 13:30에는 할리우드로 출발해요.','','차량 15–30분','v22');
 add(27,'14:15','walkstars','오베이션에서 돌비 극장 외관을 보고, 6925번지에서 미키마우스 별과 TCL 차이니즈 극장 앞 손도장을 찾아봐요. 15:15에 차로 돌아가요.','','차량 및 주차 20–45분','stars27');
 add(27,'16:00','griff','선택 · 16:10까지 주차가 어려우면 글렌데일로 바로 가요. 전망을 보고 16:45에 출발해요.','','차량 및 주차 25–45분','v23');
 add(27,'17:45','aloGl','아메리카나에서 Alo 피팅. 저녁까지 차를 옮기지 않고 걸어 다녀요.','','차량 및 주차 25–55분','v20');
 add(27,'18:15','onGl','같은 쇼핑몰 노드스트롬 신발 매장에서 On을 찾아보세요. 취급 모델과 사이즈는 매장에 확인하세요.','','도보 3–8분','v19');
 add(27,'19:00','dtf','길 건너 글렌데일 갤러리아에서 저녁. 매장 대기를 확인하고 식사 후 주차장으로 돌아와요.','','도보 5–15분','v24');
 add(28,'06:30','breakfast','아침 · 전날 짐을 정리해 두고 호텔 조식 후 체크아웃해요.','','','v25');
 add(28,'07:10','hotel','짐을 싣고 글렌데일 숙소에서 출발해요.','체크아웃과 렌터카 출발','같은 호텔','out');
 add(28,'07:45','sign','레이크 할리우드 파크 잔디밭에서 하이킹 없이 촬영해요. 사인이 머리 위에 오도록 몇 걸음 물러나서 2배 줌으로 찍어 보세요.','','차량 20–35분','sign28');
 add(28,'10:45','barstow','점심 · 부리토 볼과 음료, 주유 후 11:40 출발','','차량 2시간 10분–2시간 40분','v27');
 add(28,'14:30','rocks','선택 · 이동이 늦어지면 생략하고 렌터카 반납지로 직행','','차량 2시간 15분–3시간','v28');
 add(28,'16:00','carreturn','라스베이거스 도착 즉시 SIXT 렌터카를 반납해요. 지점 주소와 반납 마감, 주유 조건은 예약서에서 확인하세요. 반납 뒤 택시나 셔틀로 웨스틴에 이동해요.','','차량 25–50분','v29');
 add(28,'17:15','lvhotel','웨스틴 예약 완료 · 체크인 후 티타늄 혜택과 조식 대상, 31일 체크아웃 시간을 확인하세요. 렌터카 없이 택시·도보·투어 픽업으로 이동해요.','','택시 20–40분','v30');
 add(28,'18:15','lvmeal','저녁을 먹고 내일 아침으로 빵과 과일, 물을 미리 챙겨요.','','','v31');
 add(29,'04:00','tour','예약 전 일정안 · 04:00은 예시예요. 픽업 장소와 실제 시각, 그랜드 캐니언·앤텔로프·홀스슈 벤드 포함 여부, 식사와 귀환 시각을 업체에 확인하고 예약하세요.','','','v32');
 add(30,'08:45','lvam','전날 늦게 도착했다면 여유 있게 식사한 뒤 09:40경 출발해요.','','','v33');
 add(30,'10:10','gondola','운하 산책과 사진 촬영. 곤돌라 대기가 길면 바로 점심을 먹으러 가요.','','도보 20–30분','v34');
 add(30,'11:00','lux','이른 점심 · 파스타와 샐러드를 나눠 먹고 11:45까지 출발해요. 대기가 길면 포장으로 바꿔요.','','도보 5–12분','lunch30');
 add(30,'13:00','sphere','예약 전 일정안 · 12:15까지 입구 도착 목표예요. 날짜와 회차, 입장권을 확인하고 예매하세요. 14:15경 관람 후 택시로 벨라지오까지 이동해요.','','도보 20–30분','v35');
 add(30,'15:30','gardenlv','실내 정원에서 연말 장식을 보고 카페에서 잠시 쉬어요.','','택시와 승차 대기 25–50분','v36');
 add(30,'16:50','snacks','이른 저녁 · 피자와 샐러드. 극장 쪽으로 17:40까지 출발해요.','','도보 5–12분','v37');
 add(30,'18:30','show','예약 전 일정안 · 12/30 수요일 회차와 좌석을 확인해 예매하세요. 공연 시작 전에 입장해요.','','도보 5–15분','v38');
 add(30,'20:30','fountains','공연 후 호수 쪽으로 나와 분수를 감상해요. 추우면 바로 숙소로 돌아가요.','','도보 10–20분','water30');
 add(30,'21:15','lvback','피곤하면 벨라지오 호텔 택시 승강장을 이용해요.','','도보 20–35분','home30');
 add(31,'09:00','lvam','조식 후 짐을 정리하고 공항까지 택시를 탈 곳을 확인해요.','','','am31');
 add(31,'10:45','lvout','체크아웃 후 프런트에 짐 보관을 요청해요. 16시 연장을 승인받았다면 짐은 방에 두고 나가요.','','','v39');
 add(31,'11:30','linq','점심 · 버거를 먹고 링크 프롬나드를 따라 하이 롤러까지 걸어요.','','도보 15–25분','v40');
 add(31,'13:00','roller','선택 · 한 바퀴 약 30분. 연말 영업을 확인하고 줄이 길면 생략하세요.','','도보 5–10분','v41');
 add(31,'14:15','lvrest','객실 연장을 승인받았다면 방에서 쉬고 15:40에 체크아웃해요. 아니면 로비에서 쉬며 간식을 챙겨요.','','도보 15–25분','rest31');
 add(31,'16:00','bags','짐을 찾아 택시로 공항 T3로 출발해요. 17시부터 스트립 버스 우회가 예정돼 있어요.','','','v42');
 add(31,'16:45','las','연말 혼잡에 대비한 이른 도착 목표예요. 수하물 접수 전 대기할 수 있어요. 저녁은 공항에서 먹어요.','','택시 대기 포함 20–45분','v43');
 add(31,'22:50','ke6','운항표 참고 시각이에요. 출발 시간과 탑승구는 e티켓과 당일 공항 안내를 확인하세요.','','같은 공항','v44');
 const groups=[['서류와 예약','여권 3인 · 유효기간 확인','ESTA 승인 내역','KE019 · KE006 전자항공권','글렌데일 예약서 · 라스베이거스 호텔 확정','여행자 보험 증서','게티 센터 · 빌라 예약증 저장','렌터카 편도 예약과 반납지 · 운전면허 서류','디즈니 캘리포니아 어드벤처 12/25 파크 예약 완료','디즈니 바우처의 MyDisney 계정으로 앱 로그인 · 티켓 3장·Multi Pass·예약 확인'],['전자기기','미국용 플러그와 충전기','보조 배터리','eSIM 또는 로밍 설정','오프라인 지도 다운로드'],['옷과 생활용품','가벼운 겉옷과 긴 바지','캐니언 방문 시 방한복과 장갑','편한 운동화','선글라스와 선크림','세면도구와 개인 상비약','아이 간식과 기내 용품']];
 groups.push(['라스베이거스 3박','호텔 예약 인원과 세금 포함 최종 요금 확인','조식 대상 인원과 레이트 체크아웃 확인','12/30 그랜드캐니언 투어 픽업 장소 · 식사 포함 여부와 간식 준비','12/28 KÀ · 12/31 스피어 회차와 입장권 저장','31일 택시 승차 위치와 KE006 수하물 접수 시각 확인']);
 const tasks=groups.flatMap(([group,...items],n)=>items.map((name,i)=>({id:'c'+n+'-'+i,group,name,done:false})));
 tasks.push({id:'book-disney-universal',group:'미리 예약할 일정',name:'디즈니 캘리포니아 어드벤처 12/25 · 3매 + Lightning Lane Multi Pass 예약 완료',done:true},{id:'book-tour',group:'미리 예약할 일정',name:'12/30 그랜드캐니언 당일 투어 · 픽업 시각 · 코스 · 포함 식사 확인 후 예약',done:false},{id:'book-o',group:'미리 예약할 일정',name:'12/28 KÀ 회차 · 좌석 예약 후 확인',done:false},{id:'book-sphere',group:'미리 예약할 일정',name:'12/31 스피어 회차 · 입장권 예약',done:false},{id:'rental-sixt',group:'미리 확인할 교통',name:'SIXT 라스베이거스 반납 지점 · 영업시간 · 반납 후 웨스틴 이동 확인',done:false});
 return {version:1,hotel:{name:hotelName,addr:hotelAddress},vegas:{name:westinName,addr:westinAddr,confirmed:true},westinConfirmedRev:1,westinRev:1,lunchRev:1,signRev:1,bcdRev:1,driveRev:1,events,tasks,titles:[...presets],lunch:true,stamp:0}
}

// Merge only untouched fields from the first published trip. Never resurrect deleted items.
function updateVegas(d){
 if(d.westinRev===1)return d;
 const plan=initial();
 const oldRows=[["v30","lvhotel",28,"17:15","라스베이거스 체크인","호텔 미정 · 확정 후 예약 관리에서 등록하세요.","","bed","","v29"],
  ["v31","lux",28,"19:00","그랜드 럭스 카페","저녁 후보 · 숙소가 북쪽 스트립이면 베네시안에서 파스타와 샐러드","Grand Lux Cafe, The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV","food","","v30"],
  ["v32","tour",29,"04:00","캐니언 가족 투어 후보","선택 일정 · 새벽 픽업은 예시예요. 그랜드 캐니언 사우스림, 어퍼 앤텔로프, 홀스슈 벤드 동선과 시간을 업체에 확인하세요. 전날 아침 도시락을 챙기고 점심 포함 여부와 귀환 후 저녁 식사를 확인하세요.","","pin","","base"],
  ["v33","lux",30,"09:30","그랜드 럭스 카페","늦은 아침 · 프렌치토스트나 오믈렛으로 브런치","Grand Lux Cafe, The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV","food","","base"],
  ["v34","gondola",30,"10:45","베네시안 실내 운하","실내 운하를 따라 산책하고 곤돌라는 대기시간에 따라 선택","Gondola Rides at The Venetian, 3355 S Las Vegas Blvd, Las Vegas, NV","pin","도보 5–12분","v33"],
  ["v35","sphere",30,"13:00","스피어","선택 · 오즈의 마법사 상영 시각 미확인. 12시경 간단한 점심 후 이동","Sphere, 255 Sands Ave, Las Vegas, NV","pin","도보 20–30분","v34"],
  ["v36","gardenlv",30,"15:45","벨라지오 실내 정원","벨라지오 홀리데이 장식과 실내 정원 감상","Bellagio Conservatory and Botanical Gardens, 3600 S Las Vegas Blvd, Las Vegas, NV","pin","차량 20–40분","v35"],
  ["v37","snacks",30,"16:55","벨라지오 스낵스","이른 저녁 · 피자와 샐러드 후 극장으로 이동","Snacks, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV","food","도보 5–12분","v36"],
  ["v38","show",30,"18:30","태양의서커스 O 쇼","관람 제안 · 18:30 회차와 예약 여부 미확인, 공연 후 분수 감상","O Theatre, Bellagio, 3600 S Las Vegas Blvd, Las Vegas, NV","star","도보 5–15분","v37"],
  ["v39","lvout",31,"10:00","라스베이거스 체크아웃","객실에서 간단한 아침 후 체크아웃 · 짐 보관 확인","","bed","","base"],
  ["v40","linq",31,"11:30","인앤아웃 링크 프롬나드","점심 · 링크 프롬나드에서 간단히 먹고 주변 산책","In-N-Out Burger, 3545 S Las Vegas Blvd Ste L24, Las Vegas, NV","food","","v39"],
  ["v41","roller",31,"13:00","하이 롤러","선택 · 대관람차 탑승 전 연말 운영시간 확인","High Roller Observation Wheel, 3545 S Las Vegas Blvd, Las Vegas, NV","pin","도보 5–10분","v40"],
  ["v42","bags",31,"15:00","짐 수령과 공항 이동","호텔에서 짐 수령 · 스트립 통제 전 출발 권장","","car","","v41"],
  ["v43","las",31,"16:30","해리 리드 국제공항","공항 도착 목표 예시 · 18시경 저녁 식사, 수하물 접수 시각 확인","Harry Reid International Airport, 5757 Wayne Newton Blvd, Las Vegas, NV","plane","","v42"],
  ["v44","ke6",31,"22:50","KE006 · 인천행 출발","출발 시각은 겨울 운항표 참고용 · 실제 시각은 e티켓 확인","Harry Reid International Airport, 5757 Wayne Newton Blvd, Las Vegas, NV","plane","같은 공항","v43"]];
 const oldTitles=["라스베이거스로 이동", "캐니언 투어 또는 휴식", "베네시안과 벨라지오", "라스베이거스에서 귀국"];
 const original=new Map(oldRows.map(([id,key,day,time,name,note,addr,cat,travel,from])=>[id,{id,key,day,time,name,note,addr,cat,travel,from}]));
 const hotelSet=!!(d.vegas.name||d.vegas.addr);
 if(!hotelSet)d.vegas=plan.vegas;
 const existing=new Map(d.events.map(e=>[e.id,e]));
 for(const next of plan.events){
  const old=original.get(next.id);
  const e=existing.get(next.id);
  if(!old){
   if(['am31','lunch30','rest31','water30','home30'].includes(next.id)&&!e&&!d.tasks.some(t=>t.id===next.id)){
    if(vgstays.includes(next.key))next.addr=d.vegas.addr;
    d.events.push(next);
   }
   continue;
  }
  if(!e||e.key!==old.key)continue;
  if(old.key!==next.key&&(e.name!==old.name||e.note!==old.note||e.addr!==old.addr||e.time!==old.time||e.day!==old.day||e.done))continue;
  if(vgstays.includes(next.key))next.addr=d.vegas.addr;
  for(const k of Object.keys(old)){
   if(e[k]===old[k]&&!(e.manual&&(k==='travel'||k==='from')))e[k]=next[k];
  }
 }
 for(const t of plan.tasks)if(t.id.startsWith('c3-')&&!d.tasks.some(v=>v.id===t.id)&&!existing.has(t.id))d.tasks.push(t);
 oldTitles.forEach((title,i)=>{if(d.titles[5+i]===title)d.titles[5+i]=presets[5+i]});
 d.westinRev=1;
 return d
}

// Apply the new stop to defaults in older browser saves and imported backups.
function updateNewConfirmations(d){
 if(d.westinConfirmedRev!==1){if(d.vegas?.name==='웨스틴 라스베이거스 호텔 & 스파')d.vegas.confirmed=true;d.westinConfirmedRev=1}
 const disneyEvent=d.events.find(e=>e.day===25&&e.key==='disney');if(disneyEvent){disneyEvent.confirmed=true;if(!disneyEvent.manual&&(disneyEvent.note||'').startsWith('디즈니 캘리포니아 어드벤처 1일권과 12/25 날짜 예약 확인.'))disneyEvent.note='예약 완료 · 1일 1파크 + Lightning Lane Multi Pass 3장. Klook 바우처 MyDisney 계정으로 앱에 로그인해 티켓과 12/25 파크 예약이 모두 표시되는지 확인하세요. 주차는 디즈니랜드와 공용 구역이에요. 연말 운영시간은 당일 앱에서 확인하세요.'}
 const disneyTask=d.tasks.find(t=>t.id==='book-disney-universal');if(disneyTask){disneyTask.name='디즈니 캘리포니아 어드벤처 12/25 · 3매 + Lightning Lane Multi Pass 예약 완료';disneyTask.done=true}
 for(const t of initial().tasks.filter(x=>['book-disney-universal','book-tour','book-o','book-sphere','rental-sixt'].includes(x.id)))if(!d.tasks.some(x=>x.id===t.id))d.tasks.push(t);else if(t.id==='book-disney-universal'){const existing=d.tasks.find(x=>x.id===t.id);if(existing.name==='디즈니랜드 또는 유니버설 선택 · 날짜별 입장권 예약'){existing.name=t.name;existing.done=true}}
 const plan=initial();
 for(const [id,note] of [['v29',plan.events.find(x=>x.id==='v29')?.note],['v30',plan.events.find(x=>x.id==='v30')?.note],['v32',plan.events.find(x=>x.id==='v32')?.note],['v35',plan.events.find(x=>x.id==='v35')?.note],['v38',plan.events.find(x=>x.id==='v38')?.note]]){const e=d.events.find(x=>x.id===id),oldNotes={v29:'차량 정리와 주유 후 반납 · 실제 계약서 주소 우선',v30:'프런트에서 조식 혜택과 31일 체크아웃 시간을 확인하세요.',v32:'04:00은 예시예요. 숙소 앞 픽업 여부와 출발·귀환 시각을 확인하세요. 그랜드 캐니언 사우스림, 어퍼 앤텔로프, 홀스슈 벤드 방문 순서는 업체에 따라 달라요.',v35:'12:15까지 입구 도착을 목표로 해요. 지각 입장이 안 돼요. 14:15경 관람 후 택시로 벨라지오까지 이동해요.',v38:'벨라지오 안에서 이동해 18:00까지 극장에 도착해요.'};if(e&&e.note===oldNotes[id]&&note)e.note=note}
 const theme=plan.events.find(x=>x.day===25&&x.key==='disney'),existing=d.events.find(x=>x.day===25&&x.key==='disney');if(existing&&['방문 후보 · 디즈니랜드와 유니버설 중 선택 전이에요. 선택 후 날짜별 입장권, 운영시간, 주차를 확인하세요.','방문 제안 · 06:00에 간단한 아침을 챙겨 출발해 주차와 입장 대기 시간 확보'].includes(existing.note))existing.note=theme.note;
 if(['디즈니랜드 크리스마스','테마파크 선택 · 디즈니랜드 또는 유니버설','테마파크 선택 전'].includes(d.titles[2]))d.titles[2]='디즈니 캘리포니아 어드벤처';
 for(const [id,done] of [['c0-8',true],['c0-9',false]]){const t=d.tasks.find(x=>x.id===id);if(t){t.done=done;if(id==='c0-9')t.name=plan.tasks.find(x=>x.id==='c0-9').name}}
}
function refreshTrip(d){
 updateNewConfirmations(d);
 updateVegas(d);
 addPhotoStop(d);
 updateDinner(d);
 updateDriveDay(d);
 holidayPlan(d);vegasShopping(d);brunchPlan(d);desertPlan(d);vegasFinalPlan(d);applyBookedCanyonTour(d);applyConfirmedVegasPlan(d);refreshSphereBooking(d);applyBookedOShow(d);
 if(d.lunchRev===1)return d;
 const meal=d.events.find(e=>e.id==='lunch');
 const villa=d.events.find(e=>e.id==='villa');
 const old=locations.garden;
 if(meal?.key==='garden'&&meal.addr===old.addr&&meal.name===old.name){
  const next=initial().events.find(e=>e.id==='lunch');
  for(const field of ['key','name','addr'])meal[field]=next[field];
  if(meal.time==='12:00')meal.time=next.time;
  if(meal.note==="점심 · 센터 안에서 도시락으로 간단히 식사하고 12:30에 트램으로 이동하세요.")meal.note=next.note;
  if(!meal.manual&&meal.travel==='관내 도보 5–10분')meal.travel=next.travel;
  if(!villa.manual&&villa.travel==='차량 20–45분'&&villa.from==='lunch')villa.travel='차량 15–30분';
 }
 if(villa.note==="센터 주차장에서 13:00까지 출발하세요. PCH 북행 우측 차로로 진입하고 지하 주차장 진입 전 입장권을 저장해 두세요.")villa.note=initial().events.find(e=>e.id==='villa').note;
 d.lunchRev=1;
 return d
}

// One-time update. Preserve custom times, notes, previous visit checks, and deletions.
function addPhotoStop(d){
 if(d.signRev===1)return;
 d.signRev=1;
 const old=id=>d.events.find(e=>e.id===id);
 if(d.tasks.some(t=>t.id==='sign28')||d.events.some(e=>e.id==='sign28'||e.key==='sign'||/lake hollywood park|레이크 할리우드 파크/i.test(e.addr+' '+e.name)))return;
 const base=initial().events,next=id=>base.find(e=>e.id===id);
 const out=old('out'),meal=old('v25'),lunch=old('v27');
 const stop=next('sign28');
 const sameHotel=e=>e&&e.day===28&&e.addr===hotelAddress&&e.key===next(e.id).key;
 if(sameHotel(meal)&&meal.time==='06:45'&&sameHotel(out)&&out.time==='08:00'){
  meal.time=next(meal.id).time;
  if(meal.note==='아침 · 호텔에서 식사 후 짐 정리')meal.note=next(meal.id).note;
 }
 if(sameHotel(out)&&out.time==='08:00'&&(!meal||meal.day!==28||meal.time<'07:10')){
  out.time=next('out').time;
  if(out.note==='글렌데일에서 I-15 경유 라스베이거스로 이동')out.note=next('out').note;
 }
 if(out?.day===28&&out.time>'07:10'&&out.time<'22:30'){
  const m=Number(out.time.slice(0,2))*60+Number(out.time.slice(3))+35;
  stop.time=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 }
 if(lunch?.day===28&&lunch.key==='barstow'&&!lunch.manual&&lunch.from==='out'&&lunch.travel==='차량 2시간–2시간 45분'){
  lunch.from=stop.id;lunch.travel=next('v27').travel;
 }
 const anchor=out||meal;
 const idx=anchor?d.events.indexOf(anchor)+1:d.events.findIndex(e=>e.day>=28);
 d.events.splice(idx<0?d.events.length:idx,0,stop)
}

// Upgrade only the original Pier Burger stop, leaving personal changes intact.
function updateDinner(d){
 if(d.bcdRev===1)return;
 d.bcdRev=1;
 const dinner=d.events.find(e=>e.id==='v15'),old=locations.pierburger;
 if(!dinner||dinner.key!=='pierburger'||dinner.addr!==old.addr||dinner.name!==old.name||dinner.day!==26||dinner.done)return;
 if(d.events.some(e=>e.day===26&&(e.key==='bcd'||/BCD Tofu|북창동\s*순두부/i.test(e.name+' '+e.addr))))return;
 const next=initial().events.find(e=>e.key==='bcd');
 for(const k of ['key','name','addr'])dinner[k]=next[k];
 if(dinner.time==='17:45')dinner.time=next.time;
 if(dinner.note==='저녁 · 피어에서 버거와 프로즌 커스터드')dinner.note=next.note;
 if(!dinner.manual&&dinner.travel==='도보 3–7분')dinner.travel=next.travel
}

// Keep the original keys in locations for edited stops and earlier backups.
function updateDriveDay(d){
 if(d.driveRev===1)return;
 d.driveRev=1;
 const oldRows=[["v16", "breakfast", "07:10", "아침 · 호텔 조식 후 07:50 출발", "", "base"],
  ["v17", "ucla", "09:00", "로이스 홀과 파월 도서관 외관 산책 · 약 45분", "차량 35–65분", "v16"],
  ["v18", "inout", "10:40", "이른 점심 · 웨스트우드에서 더블더블과 감자튀김", "도보 20–30분", "v17"],
  ["v19", "on", "11:50", "센추리 시티 1층 · 운동화 피팅", "차량 15–30분", "v18"],
  ["v20", "alo", "12:35", "같은 쇼핑몰 1층에서 애슬레저 쇼핑", "도보 3–8분", "v19"],
  ["v21", "ere", "13:45", "간식 · 스무디와 델리, 여유 있으면 로데오 드라이브 산책", "차량 10–25분", "v20"],
  ["v22", "kith", "14:55", "선셋 블러바드 플래그십과 Kith Treats 구경", "차량 15–35분", "v21"],
  ["v23", "griff", "16:45", "선택 · 15:40경 출발, 주차가 혼잡하면 생략하세요.", "차량 35–65분", "v22"],
  ["v24", "dtf", "19:00", "저녁 · 글렌데일 갤러리아에서 샤오롱바오와 볶음밥, 대기 확인", "차량 20–40분", "v23"]];
 const plan=initial();
 if(d.titles[4]==='UCLA와 LA 쇼핑')d.titles[4]=plan.titles[4];
 for(const [id,key,time,note,travel,from] of oldRows){
  const e=d.events.find(x=>x.id===id),old=locations[key],next=plan.events.find(x=>x.id===id);
  if(!e||e.day!==27||e.key!==key||e.done||e.addr!==old.addr||e.name!==old.name)continue;
  if(e.time===time)e.time=next.time;
  if(e.note===note)e.note=next.note;
  if(!e.manual&&e.travel===travel&&e.from===from){e.from=next.from;e.travel=next.travel}
  if(key!==next.key)for(const field of ['key','addr','name'])e[field]=next[field];
 }
 if(!d.events.some(e=>e.id==='stars27'||(e.day===27&&/명예의 거리|TCL Chinese Theatre|Walk of Fame/i.test(e.name+' '+e.addr)))&&!d.tasks.some(e=>e.id==='stars27')){
  d.events.push(plan.events.find(e=>e.id==='stars27'))
 }
}

// Compare each saved field with the prior itinerary before applying meal changes.
place('roll','루크스 랍스터 · 산타모니카','food',-1,'Luke’s Lobster, 200 Santa Monica Blvd, Santa Monica, CA 90401','매일 11:00–20:00 · 연말 재확인','https://lukeslobster.com/pages/santa-monica');
place('fox','Foxy’s · 글렌데일 브런치','food',-1,"Foxy's Restaurant, 206 W Colorado St, Glendale, CA 91204",'매일 07:00–20:00 · 연말 재확인','https://www.foxysrestaurant.com/contact');
place('boil','보일링크랩 · 포장 전용 107호','food',-1,'The Boiling Crab To Go, 3377 Wilshire Blvd #107, Los Angeles, CA 90010','매일 12:00–22:00 · 연말 재확인','https://theboilingcrab.com/locations/koreatown/');
function priorTrip(){return brunchPlan(vegasShopping(holidayPlan(baseTrip())))}
function holidayPlan(d){
 if(d.eveRev)return d;
 d.eveRev=1;
 const old=baseTrip(), find=(arr,id)=>arr.find(a=>a.id===id), event=id=>find(d.events,id);
 function revise(id,fields,key){
  const e=event(id),b=find(old.events,id);
  if(!e||!b||e.done||e.key!==b.key||e.day!==b.day)return;
  if(key){
   if(e.name!==b.name||e.addr!==b.addr||e.note!==b.note||e.cat!==b.cat||e.xy)return;
   const {name,addr,cat}=locations[key];Object.assign(fields,{key,name,addr,cat})
  }
  for(const [k,v] of Object.entries(fields))if(e[k]===b[k]&&!(e.manual&&['from','travel'].includes(k)))e[k]=v
 }
 if(d.titles[1]===old.titles[1])d.titles[1]='글렌데일의 크리스마스이브';
 if(d.titles[2]==='디즈니랜드 크리스마스')d.titles[2]='테마파크 선택 전';
 revise('in',{note:'SIXT 차량은 호텔에 주차하고 체크인 후 짐을 풀어요. 오늘 저녁은 걸어서 다녀와요. 도착 시각은 입국과 교통에 따라 달라져요.'});
 revise('v4',{note:'아메리카나에서 파스타와 치즈케이크를 나눠 먹어요. 이브 마감은 미확인. 대기가 길면 트리와 눈을 먼저 보고 영업 중인 곳에서 저녁을 먹어요.'});
 revise('v5',{name:'아메리카나 · 트리와 인공 눈',note:'19시 또는 20시 눈 행사에 맞춰 트리 앞에서 가족사진을 찍어요. 조명 산책 후 20:30쯤 호텔로 걸어 돌아가요. 쇼핑은 27일에도 가능해요.'});
 const pier=event('v14');
 if(pier?.key==='pier'&&pier.day===26&&!pier.done&&pier.time<'17:05'&&pier.addr===locations.pier.addr&&!find(d.tasks,'roll26')&&!d.events.some(e=>e.id==='roll26'||/Luke.s Lobster|루크스 랍스터/i.test(e.name+' '+e.addr))){
  const {name,addr,cat}=locations.roll;
  d.events.splice(d.events.indexOf(pier)+1,0,{id:'roll26',day:26,time:'17:05',key:'roll',name,addr,cat,done:false,from:pier.id,travel:'도보 10–20분',note:'피어에서 걸어와 랍스터롤 하나를 포장해 나눠 먹어요. 차는 해변 주차장에 그대로 두고, 줄이 길면 저녁 시간을 늦춰요.'});
  revise('v15',{time:'19:00',from:'roll26',travel:'주차장 복귀 및 차량 50–85분'})
 }
 revise('v16',{time:'07:00',travel:'도보 15–25분',note:'호텔에 차를 두고 걸어서 미국식 아침 식사. 팬케이크와 달걀 요리를 나눠 먹고 호텔로 돌아와 08:05쯤 출발해요.'},'fox');
 if(event('v16')?.key==='fox'){
 revise('v17',{time:'09:25',travel:'호텔 복귀 후 차량과 도보 75–120분',note:'브록스턴에 주차하고 로이스 홀과 도서관 외관을 구경해요. 10:35쯤 인앤아웃으로 걸어가요.'});
 revise('v18',{time:'11:15',note:'더블더블과 감자튀김. 줄이 길면 포장하고 브록스턴 주차장으로 돌아가요.'});
 revise('v21',{time:'12:05',note:'스무디와 델리 쇼핑. 12:25 출발 목표로 짧게 둘러봐요.'})
 }
 revise('v20',{note:'아메리카나에 한 번 주차하고 Alo와 노드스트롬을 걸어서 둘러봐요.'});
 revise('v19',{note:'On 신발 피팅 후 주차장으로 돌아가요. 코리아타운까지 왕복이 부담되면 저녁은 글렌데일에서 해결해요.'});
 revise('v24',{time:'19:30',travel:'차량 및 주차 30–60분',note:'글렌데일에서 출발 전 213-389-2722 내선 3으로 픽업 시간을 확인해요. 새우와 옥수수, Whole Sha-Bang Mild 추천. 포장 후 숙소로 바로 복귀해 저녁을 먹어요.'},'boil');
 revise('v29',{name:'SIXT · 도착 후 바로 반납',note:'공항 센터는 예시예요. 예약서의 지점과 시각을 먼저 확인하고 반납 후 택시로 웨스틴에 가요.'});
 return d
}

place('ellis','엘리스 아일랜드 BBQ · 포장 문의','food',-1,'Ellis Island BBQ, 4178 Koval Ln, Las Vegas, NV 89109','월 16:00–22:00 · 21세 이상만 입장 · 포장 미확인','https://www.ellisislandcasino.com/ellis-island-bbq');
place('north','라스베이거스 노스 프리미엄 아울렛','bag',-1,'Las Vegas North Premium Outlets, 875 S Grand Central Pkwy, Las Vegas, NV 89106','12/29 특별 영업 10:00–21:00 · 매장별 상이','https://www.premiumoutlets.com/outlet/las-vegas-north/hours');
place('mms','M&M’s 라스베이거스 임시 매장','bag',-1,'M&M’s, Showcase Mall, 3785 S Las Vegas Blvd, Las Vegas, NV 89109','기존 대형 매장은 공사 중 · 인근 임시 매장 운영 · 정확한 위치와 12/31 영업시간 확인 필요','https://www.mars.com/news-and-stories/press-releases-statements/mars-transform-mms-las-vegas-flagship-store');
place('coke','코카콜라 스토어 라스베이거스','food',-1,'Coca-Cola Store, 3785 S Las Vegas Blvd, Las Vegas, NV 89109','통상 09:00–23:00 · 12/31 특별 영업시간 재확인','https://www.coca-colastore.com/retail/las-vegas');
place('gabi','몽 아미 가비 · 파리 호텔 브런치','food',-1,'Mon Ami Gabi, Paris Las Vegas, 3655 S Las Vegas Blvd, Las Vegas, NV 89109','아침 메뉴 07:00–11:00 · 12/31 특별 영업 재확인','https://www.monamigabi.com/las-vegas/');
function vegasShopping(d){
 if(d.shoppingRev)return d;
 d.shoppingRev=1;
 const old=baseTrip(),get=id=>d.events.find(e=>e.id===id);
 function edit(id,changes,key){
  const e=get(id),b=old.events.find(x=>x.id===id);
  if(!e||e.confirmed||e.done||e.day!==b.day||e.key!==b.key||e.addr!==b.addr||e.name!==b.name)return false;
  if(key){
   if(e.note!==b.note||e.time!==b.time||e.xy)return false;
   const {name,addr,cat}=locations[key];Object.assign(changes,{key,name,addr,cat})
  }
  for(const k in changes)if(e[k]===b[k]&&!(e.manual&&['from','travel'].includes(k)))e[k]=changes[k];
  return true
 }
 function insert(id,key,day,time,from,travel,note,name){
  if(get(id)||d.tasks.some(t=>t.id===id))return;
  const p=locations[key];
  d.events.push({id,key,day,time,from,travel,note,name:name||p.name,addr:vgstays.includes(key)?d.vegas.addr:p.addr,cat:p.cat,done:false})
 }
 if(d.titles[7]===presets[7])d.titles[7]='노스 아울렛과 벨라지오';
 if(d.titles[8]===presets[8])d.titles[8]='스트립 브런치와 귀국';
 if(get('v31')?.key==='lvmeal'&&get('v31').time==='18:15'&&get('v31').day===28&&!get('v31').done){
  insert('bbq28','ellis',28,'18:15','v30','도보 10–20분','먼저 702-733-8901로 립과 치킨 포장이 가능한지 문의해요. 가능할 때만 성인 한 명이 픽업하고 다른 보호자는 아이와 호텔에서 기다려요. 불가하면 호텔 식당으로 바로 가요.');
  edit('v31',{time:'19:00',from:'bbq28',travel:'도보 10–20분',note:'포장해 온 바비큐로 저녁을 먹어요. 포장이 안 되면 호텔 The Good Plate에서 식사해요. 내일 새벽 투어 간식과 물도 챙겨요.'})
 }
 const sp=get('v35'),fixed=sp&&sp.day===30&&(sp.confirmed||sp.time!=='13:00'||sp.done||sp.addr!==locations.sphere.addr||sp.note!==old.events.find(e=>e.id==='v35').note);
 if(!fixed){
  edit('v33',{time:'08:00',note:'아침 식사 후 08:40 출발 목표. 오전 공연을 생략하면 아울렛 개장에 맞춰 이동해요.'});
  edit('v35',{time:'10:00',from:'v33',travel:'택시와 대기 15–35분',note:'오전 회차 제안 · 09:15 도착 목표. 티켓과 입장 시각을 확인하세요. 공연 후 아울렛으로 바로 이동해요.'})
 }
 const early=fixed&&sp.time>='12:00'&&sp.time<'15:00';
 const from=early?'v33':'v35';
 const shopping={time:early?'10:00':'12:15',from,travel:'택시와 대기 20–40분',note:early?'기존 공연 시각 유지. 쇼핑백을 호텔에 두고 갈 시간을 고려해 공연과 쇼핑 시간을 조정하세요.':'먼저 점심을 먹고 On 매장부터 둘러봐요. 15시까지 쇼핑한 후 우버나 택시로 호텔에 돌아가요.'};
 if(!edit('v34',shopping,'north')&&!d.events.some(x=>x.day===30&&/North Premium|노스.*아울렛/i.test(x.addr+x.name)))insert('outlet30','north',30,shopping.time,from,shopping.travel,shopping.note);
 const ret={time:'15:40',from:'v34',travel:'택시와 대기 20–40분',note:'쇼핑백을 객실에 두고 잠시 쉬어요. 16시에는 벨라지오로 출발해요.'};
 if(edit('lunch30',ret,'lvback')){get('lunch30').addr=d.vegas.addr;get('lunch30').name='쇼핑백 두고 휴식'}
 edit('v36',{time:'16:35',from:'lunch30',travel:'택시와 대기 15–35분',note:'정원은 짧게 둘러보고, 지연되면 바로 저녁을 먹으러 가요.'});
 edit('v37',{time:'17:00'});
 if(edit('am31',{time:'09:00',travel:'도보 20–30분',note:'08:30쯤 웨스틴에서 출발해요. 스트립 전망을 즐기며 여유롭게 아침을 먹고 10시쯤 호텔로 돌아가요. 예약과 연말 영업 확인.'},'gabi')){
 edit('v39',{travel:'도보 20–30분'});
 edit('v40',{time:'12:00',note:'브런치 후 링크 산책. 출출하면 버거를 나눠 먹어요.'})
 }
 return d
}

place('bluehill','블루베리 힐 · 이스트 플라밍고','food',-1,'Blueberry Hill Family Restaurant, 1505 E Flamingo Rd, Las Vegas, NV 89119','통상 24시간 · 1505번지 지점 · 연말 재확인','https://www.blueberryhillrestaurants.com/locations');
place('urth','얼스카페 · 윈 라스베이거스','coffee',-1,'Urth Caffé Wynn Plaza, 3131 S Las Vegas Blvd, Las Vegas, NV 89109','목 06:30–21:00 · 이브 특별 영업 미확인','https://www.urthcaffe.com/wynn-las-vegas');
place('aloVegas','Alo · 시저스 팰리스 포럼숍','bag',-1,'Alo Yoga, The Forum Shops at Caesars Palace, 3500 Las Vegas Blvd S, Las Vegas, NV','12/31 매장 영업시간 미확인','https://www.simon.com/mall/the-forum-shops-at-caesars-palace/stores/alo-yoga');
function brunchPlan(d){
 if(d.brunchRev)return d;
 d.brunchRev=1;
 const old=vegasShopping(holidayPlan(baseTrip()));
 d.events=d.events.filter(e=>!(e.key==='sphere'&&!e.confirmed&&!e.done));
 d.tasks=d.tasks.filter(t=>t.id!=='book-sphere');
 const task=d.tasks.find(t=>t.name==='스피어와 O 쇼 회차 · 입장권 저장');
 if(task)task.name='O 쇼 회차 · 입장권 저장';
 function change(id,fields,key){
  const b=old.events.find(e=>e.id===id),e=d.events.find(e=>e.id===id);
  if(!e||!b||e.done||e.confirmed||e.key!==b.key||e.day!==b.day||e.addr!==b.addr||e.name!==b.name)return;
  if(key){
   if(e.note!==b.note||e.xy)return;
   const {name,cat,addr}=locations[key];Object.assign(fields,{name,key,cat,addr})
  }
  for(const k in fields)if(e[k]===b[k]&&!(e.manual&&['travel','from'].includes(k)))e[k]=fields[k]
 }
 change('v33',{time:'08:15',travel:'택시와 대기 15–25분',note:'미국식 아침 식사로 팬케이크와 달걀 요리를 나눠 먹어요. 09:20쯤 아울렛으로 출발해요. 전날 투어로 피곤하면 호텔 조식 후 아울렛으로 바로 가도 좋아요.'},'bluehill');
 change('v34',{time:'10:00',from:'v33',travel:'택시와 대기 20–40분',note:'On 매장부터 쇼핑하고 12시 반쯤 아울렛에서 점심을 먹어요. 15시에는 호텔로 출발해요.'});
 change('lunch30',{time:'15:35'});
 change('v36',{time:'16:30'});
 change('v39',{time:'08:30',from:'base',travel:'',note:'외출 전 짐을 맡기고 체크아웃해요. 16시 연장이 승인되면 짐을 객실에 두고 나가요.'});
 change('am31',{time:'09:00',from:'v39',travel:'택시와 대기 15–30분',note:'윈 플라자에서 라떼와 브런치. 윈 호텔을 구경한 뒤 베네시안 방향으로 걸어가요.'},'urth');
 change('v40',{time:'10:45',from:'am31',travel:'도보 15–30분',note:'실내 운하와 광장 산책. 곤돌라 탑승은 선택이에요.'},'gondola');
 change('v41',{time:'12:00',travel:'도보 5–15분',note:'점심으로 파스타나 샐러드를 나눠 먹어요. 대기가 길면 간단히 먹고 포럼숍으로 이동해요.'},'lux');
 if(![...d.events,...d.tasks].some(e=>e.id==='alo31'||e.key==='aloVegas')){
  const {name,addr,cat}=locations.aloVegas;
  d.events.push({name,addr,cat,key:'aloVegas',day:31,time:'13:15',id:'alo31',from:'v41',travel:'도보 15–30분',note:'Alo 쇼핑 후 14시까지 호텔로 출발해요. 연말 혼잡 시 쇼핑을 줄이고 공항 이동을 우선해요.',done:false})
 }
 change('rest31',{time:'14:35',from:'alo31',travel:'도보 25–40분'});
 return d
}

function applyVegasShowDecision(d){
 if(d.lvShowsDecisionRev>=1)return;
 d.lvShowsDecisionRev=1;
 let o=d.events.find(e=>e.day===28&&e.key==='ka'&&!e.done&&!e.confirmed&&!e.manual)
  ||d.events.find(e=>e.id==='v38'&&e.day===28&&!e.done&&!e.confirmed&&!e.manual);
 if(o)Object.assign(o,{day:28,time:'21:00',key:'show',name:locations.show.name,addr:locations.show.addr,cat:locations.show.cat,from:'v31',travel:'택시와 대기 15–30분',note:'관람 계획 · 12/28 21:00 O쇼. SIXT 반납과 웨스틴 체크인 후 벨라지오로 이동해요. 20:30까지 극장 도착 목표. 아직 예매 전이니 가족 3석과 좌석을 확인하세요.'});
 d.events=d.events.filter(e=>!(e!==o&&e.day===28&&e.key==='ka'&&!e.done&&!e.confirmed&&!e.manual));
 const dinner=d.events.find(e=>e.id==='v31');if(dinner&&!dinner.done&&!dinner.confirmed&&!dinner.manual)Object.assign(dinner,{time:'19:15',name:'엘리스 아일랜드 BBQ 포장 저녁',note:'웨스틴 체크인 후 간단히 저녁을 먹어요. 공연장까지 택시로 이동하고 20:30까지 O 극장 도착 목표. 주문이 늦어지면 호텔 근처에서 간단히 먹어요.'});
 const outlet=d.events.find(e=>e.id==='v34');if(outlet&&!outlet.done&&!outlet.confirmed&&!outlet.manual)Object.assign(outlet,{day:29,time:'10:00',note:'노스 프리미엄 아울렛 쇼핑. 12/29 운영 예정 10:00–21:00 · 계획상 15:30쯤 호텔로 돌아와 쉬고 저녁을 일찍 먹어요. 12/30 투어 픽업에 대비해 19시 전후로 잠을 자세요.'});
 const sphere=d.events.find(e=>e.key==='sphere');if(sphere&&sphere.day===31&&!sphere.done&&!sphere.confirmed&&!sphere.manual)Object.assign(sphere,{time:'11:00',note:'관람 계획 · 12/31 11:00 The Wizard of Oz at Sphere. 문은 10:15에 열리고 상영은 약 75분이에요. 호텔 체크아웃 후 짐을 맡기고 10:15까지 도착하세요. 아직 예매 전이라 좌석과 잔여석을 확인하세요.'});
 const bags=d.events.find(e=>e.id==='v42');if(bags&&!bags.done&&!bags.confirmed&&!bags.manual)Object.assign(bags,{time:'17:00',note:'웨스틴에서 짐을 찾아 택시로 공항 T3로 이동해요. 연말 교통에 대비해 17시 전후 스트립 출발을 목표로 하고, 당일 도로 통제와 항공사 체크인 시작 시각을 확인하세요.'});
 const airport=d.events.find(e=>e.id==='v43');if(airport&&!airport.done&&!airport.confirmed&&!airport.manual)Object.assign(airport,{time:'18:00',note:'국제선 KE006 탑승 전 여유를 둔 공항 도착 목표예요. 체크인 가능 시각과 실제 출발 시각은 e티켓과 항공사 안내를 따르세요.'});
 if(d.titles[5]==='사막에서 라스베이거스로')d.titles[5]='라스베이거스 이동·O쇼';
 if(['그랜드캐니언과 앤텔로프','노스 아울렛과 KÀ'].includes(d.titles[7]))d.titles[7]='그랜드캐니언 VIP 투어';
 const ot=d.tasks.find(t=>t.id==='book-o');if(ot){ot.name='12/28 O쇼 21:00 · 가족 3석과 좌석 확인 후 예매';ot.done=false}
 const s=d.tasks.find(t=>t.id==='book-sphere');if(s){s.name='12/31 스피어 Wizard of Oz 11:00 · 3매 예매';s.done=false}
 const old=d.tasks.find(t=>t.id==='c3-3');if(old&&/KÀ|O 쇼/.test(old.name)){old.name='O쇼 12/28 21:00 · 가족 좌석과 예매 확인';old.done=false}
 const title=d.titles[7];if(title==='노스 아울렛과 KÀ')d.titles[7]='그랜드캐니언 VIP 투어';
}

function vegasFinalPlan(d){
 if(d.lvShowsRev>=1){applyVegasShowDecision(d);return d}
 const get=id=>d.events.find(e=>e.id===id);
 const update=(e,fields)=>{if(e&&!e.done&&!e.confirmed&&!e.manual)Object.assign(e,fields)};
 // Keep the 12/30 canyon tour fixed. Put KÀ on arrival night and Sphere on the flight day.
 const ka=get('v38');
 if(ka&&ka.key==='show'&&!ka.done&&!ka.confirmed)Object.assign(ka,{day:28,time:'20:30',key:'ka',name:locations.ka.name,addr:locations.ka.addr,cat:locations.ka.cat,from:'v31',travel:'택시와 대기 15–30분',note:'예약 후보 · 12/28 20:30 KÀ. SIXT 18:00 반납과 호텔 체크인 뒤 이동이 빠듯해요. 차가 늦으면 공연을 놓칠 수 있어요. 20:00까지 MGM 그랜드 도착 목표.'});
 if(!d.events.some(e=>e.key==='ka')){
  const p=locations.ka;d.events.push({id:'ka28',key:'ka',day:28,time:'20:30',name:p.name,addr:p.addr,cat:p.cat,from:'v31',travel:'택시와 대기 15–30분',note:'예약 후보 · 12/28 20:30 KÀ. SIXT 18:00 반납과 호텔 체크인 뒤 이동이 빠듯해요. 차가 늦으면 공연을 놓칠 수 있어요. 20:00까지 MGM 그랜드 도착 목표.',done:false})
 }
 const sphere=d.events.find(e=>e.key==='sphere');
 if(sphere&&!sphere.done&&!sphere.confirmed)Object.assign(sphere,{day:31,time:'11:00',name:locations.sphere.name,addr:locations.sphere.addr,cat:locations.sphere.cat,from:'v39',travel:'택시와 대기 15–30분',note:'예약 전 후보 · 12/31 11:00 오즈의 마법사 체험. 문은 10:15에 열려요. 체크아웃과 짐 보관을 마치고 10:15까지 입구에 도착하세요. 약 75분.'});
 else if(!sphere){const p=locations.sphere;d.events.push({id:'sphere31',key:'sphere',day:31,time:'11:00',name:p.name,addr:p.addr,cat:p.cat,from:'v39',travel:'택시와 대기 15–30분',note:'예약 전 후보 · 12/31 11:00 오즈의 마법사 체험. 문은 10:15에 열려요. 체크아웃과 짐 보관을 마치고 10:15까지 입구에 도착하세요. 약 75분.',done:false})}
 // Remove optional stops that no longer fit the flight-day route.
 d.events=d.events.filter(e=>!['v36','v40','v41','alo31','rest31'].includes(e.id)||e.done||e.confirmed);
 const oldUrth=get('am31');if(oldUrth&&!oldUrth.done&&!oldUrth.confirmed&&oldUrth.key==='urth')d.events=d.events.filter(e=>e!==oldUrth);
 if(!d.events.some(e=>e.key==='mms')){const p=locations.mms;d.events.push({id:'mms31',key:'mms',day:31,time:'12:30',name:p.name,addr:p.addr,cat:p.cat,from:d.events.find(e=>e.key==='sphere')?.id||'sphere31',travel:'택시와 대기 15–30분',note:'스피어 관람 후 Showcase Mall의 임시 매장 방문. 기존 대형 매장은 공사 중이며 임시 매장의 정확한 위치와 12/31 운영시간은 확인이 필요해요.',done:false})}
 if(!d.events.some(e=>e.key==='coke')){const p=locations.coke;d.events.push({id:'coke31',key:'coke',day:31,time:'13:30',name:p.name,addr:p.addr,cat:p.cat,from:d.events.find(e=>e.key==='mms')?.id||'mms31',travel:'도보 3–10분',note:'M&M’s 임시 매장에서 같은 Showcase Mall 안의 코카콜라 스토어로 이동. 통상 09:00–23:00, 12/31 특별 영업시간은 재확인하세요.',done:false})}
 update(get('v29'),{time:'17:30',note:'SIXT 반납 예약은 18:00 · 17:30 도착 목표. 예약서에 적힌 반납 지점과 절차를 확인하세요.'});
 update(get('v30'),{time:'18:45',note:'SIXT에서 웨스틴으로 이동해 체크인해요. 짐을 풀고 간단히 먹은 뒤 20:00까지 KÀ 극장에 도착하는 계획이라 여유가 적어요.'});
 update(get('v31'),{time:'19:20',name:'엘리스 아일랜드 BBQ 포장 저녁',note:'BBQ 포장 후 호텔에서 먹어요. 19:50쯤 MGM 그랜드로 출발해요. 주문 지연 시 바로 호텔 식사로 바꾸고 KÀ 이동을 우선하세요.'});
 update(get('bbq28'),{time:'18:55',note:'엘리스 아일랜드 BBQ 포장은 선택. 주문·픽업 가능 여부를 미리 확인하고 성인 한 명만 다녀와요. 19:20까지 호텔에 돌아오지 못하면 생략하고 KÀ 이동을 우선하세요.'});
 const brunch=get('v33');
 if(brunch&&!brunch.done&&!brunch.confirmed&&!brunch.manual&&brunch.key==='lvam'&&brunch.day===30){const p=locations.bluehill;Object.assign(brunch,{day:29,time:'08:00',key:'bluehill',name:p.name,addr:p.addr,cat:p.cat,travel:'택시 15–30분',note:'블루베리 힐 브런치 후보. 09:20쯤 노스 아울렛으로 이동해요. 정확한 지점과 당일 영업을 확인하세요.'})}
 update(get('v33'),{day:29,time:'08:00',name:locations.bluehill.name,addr:locations.bluehill.addr,key:'bluehill',cat:locations.bluehill.cat,note:'블루베리 힐 브런치 후보. 09:20쯤 노스 아울렛으로 이동해요. 정확한 지점과 당일 영업을 확인하세요.'});
 update(get('v34'),{day:29,time:'10:00',note:'노스 프리미엄 아울렛 쇼핑. 점심은 아울렛 안에서 간단히 해결하고 14:30쯤 호텔로 출발해요.'});
 update(get('lunch30'),{time:'15:30',note:'쇼핑백을 객실에 두고 쉬어요. 투어 픽업이 12/29 밤으로 안내되면 22:30까지 로비에 준비해요.'});
 update(get('v37'),{time:'17:00',note:'이른 저녁 또는 간식 후 투어 준비와 휴식. 픽업 시각은 투어사 안내가 우선이에요.'});
 update(get('v32'),{day:30,time:'00:00',note:'12/30 당일 투어 · 자정은 표시용 후보예요. 픽업은 12/29 23:00–12/30 01:00일 수 있으니 바우처의 현지 날짜·시각·웨스틴 픽업을 확인하세요. 코스·식사·귀환 시각도 업체 안내를 따르세요.'});
 update(get('v39'),{time:'08:30',note:'체크아웃하고 짐을 프런트에 맡겨요. 09:30 출발해 스피어 10:15 입장을 목표로 해요.'});
 update(get('v42'),{time:'15:45',from:d.events.find(e=>e.key==='coke')?.id||'coke31',note:'호텔에서 맡긴 짐을 찾아 공항으로 출발해요. 연말 교통을 고려해 17시 전 스트립 출발 목표.'});
 update(get('v43'),{time:'16:30',from:'v42',note:'공항 도착 목표 예시 · e티켓과 수하물 접수 시각 확인. NYE 혼잡 대비 여유를 둬요.'});
 const kaTask=d.tasks.find(t=>t.id==='book-o');if(kaTask)kaTask.name='12/28 KÀ 20:30 회차 후보 · 좌석 예매 후 확인';
 const summaryTask=d.tasks.find(t=>t.name==='스피어와 O 쇼 회차 · 입장권 저장');if(summaryTask)summaryTask.name='12/28 KÀ · 12/31 스피어 회차와 입장권 저장';
 const oldTask=d.tasks.find(t=>t.id==='c3-3');if(oldTask)oldTask.name='KÀ 12/28 · 예매 여부와 좌석 확인';
 const tourTask=d.tasks.find(t=>t.id==='book-tour');if(tourTask)tourTask.name='12/30 그랜드캐니언 당일 투어 · 픽업 날짜·시각·장소와 코스 확인';
 if(!d.tasks.some(t=>t.id==='book-sphere'))d.tasks.push({id:'book-sphere',group:'미리 예약할 일정',name:'12/31 스피어 오즈 체험 11:00 회차 · 좌석 예매 후 확인',done:false});
 const oTask=d.tasks.find(t=>t.id==='c3-3');if(oTask&&oTask.name.startsWith('O 쇼'))oTask.name='KÀ 12/28 · 예매 여부와 좌석 확인';
 if(d.titles[7]===presets[7]||d.titles[7]==='노스 아울렛과 휴식')d.titles[7]='노스 아울렛과 KÀ';
 if(d.titles[8]===presets[8]||d.titles[8]==='스트립 브런치와 귀국')d.titles[8]='스피어·M&M’s·코카콜라·귀국';
 d.lvShowsRev=1;applyVegasShowDecision(d);return d
}

const icnParkingStatus='https://www.airport.kr/ap_ko/968/subview.do';
const icnShuttleGuide='https://airport.kr/ap_ko/992/subview.do';
const koreanAirOnline='https://www.koreanair.com/contents/plan-your-travel/check-in/self-check-in/online-check-in?hl=ko';
const ke019OnlineGroup='12/23 출국 전날 · 한국 시간';
const ke019OnlineTask='12/23(수) 밤 9시 30분부터 · 대한항공 앱에서 가족 3명 온라인 체크인';
const ke019PackingNote='캐리어 무게를 재고 출근 가방과 분리해 현관에 두세요. 여권·면허증·약은 출근 가방에 넣어 두세요.';
const ke019CounterName='공항 카운터 도착 목표 · 체크인·짐 부치기';
const ke019CounterNote='12/24(목) 오후 6시까지 대한항공 카운터 도착 목표. 현장 체크인과 수하물 위탁은 같은 날 오후 8시 30분 마감. 탑승권이 있어도 부칠 짐이 있으면 마감 전에 맡기세요.';
const ke019FlightNote='12/24(목) 밤 9시 30분 인천 제2터미널 출발 · 한국 시간. 탑승구와 탑승 시작 시각은 대한항공 앱에서 확인하세요.';
const ke019ArrivalNote='12/24(목) 오후 3시 40분 LA 도착 예상 · LA 현지 시간. 입국·짐 수령 후 SIXT 렌터카를 픽업하세요.';
const koreanAirBoarding='https://www.koreanair.com/contents/plan-your-travel/at-the-airport/boarding-procedure/international-flights-boarding';
place('icn-home','분당에서 공항으로 출발','car',-1,'Seongnam, Bundang-gu, South Korea','크리스마스이브 오후 · 당일 교통과 도착 예정 시각 확인',icnParkingStatus,'장기주차 실시간 빈자리');
place('icn-parking','제2터미널 장기주차장 도착','car',-1,'인천공항 제2여객터미널 장기주차장','공항 안내상 16:00~19:00 주차 혼잡 예상',icnParkingStatus,'장기주차 실시간 빈자리');
const icnTerminal='인천국제공항 제2여객터미널 3층 출국장';
place('icn-shuttle','무료 셔틀 02번 · T2로 이동','car',-1,icnTerminal,'24시간 운행 · 배차 6~30분',icnShuttleGuide,'셔틀 노선과 정류장');
place('ke019-online','대한항공 앱 온라인 체크인 시작','list',-1,'','미국행은 비행기 출발 24시간 전부터 온라인 체크인 가능',koreanAirOnline,'대한항공 온라인 체크인 안내');
place('icn-checkin',ke019CounterName,'plane',-1,icnTerminal,'12/24(목) 오후 8시 30분 현장 체크인·수하물 위탁 마감',koreanAirBoarding,'대한항공 탑승 수속');
place('icn-ke019','KE019 · 인천 T2 출발','plane',-1,icnTerminal,'12/24 21:30 한국 시각 · 출발 확정',koreanAirBoarding,'대한항공 탑승 안내');
const isKoreaDeparture=e=>e.key?.startsWith('icn-');

function addKoreaDeparture(d){
 if(d.koreaDepartureRev>=1)return d;
 const departure=[
  ['icn-home','15:00','분당 집에서 차가 출발하는 목표 시각. 14:30~14:45에 네비 도착 예정 시각을 확인하고, 주차장 도착이 17:00을 넘기면 준비되는 대로 출발. 회사에서 집을 들를 시간은 별도로 확보하세요.'],
  ['icn-parking','16:30','16:30~17:00 도착 목표 · 야외와 P1·P2 주차타워 빈자리 확인. 주차 후 구역·층·기둥 번호를 찍어 두세요.'],
  ['icn-shuttle','17:15','17:15~17:45 터미널 도착 목표 · 주차장 A·B·C 대기소에서 탑승해 T2 1층 5~6번 출입구 부근에 하차. 3층 출국장으로 올라가세요.'],
  ['icn-checkin','18:00',ke019CounterNote],
  ['icn-ke019','21:30',ke019FlightNote]
 ];
 const used=new Set([...d.events,...d.tasks].map(row=>row.id));
 for(const [key,time,note] of departure){
  if(used.has(key))continue;
  const {name,addr,cat}=locations[key];
  d.events.push({id:key,key,day:24,time,note,name,addr,cat,done:false,travel:'',from:'base',confirmed:key==='icn-ke019'});
 }
 const prepNotes={
  v0:'한국 시각 · 여권과 ESTA 승인 상태를 대조하고, 왕복 e-ticket·첫 LA 숙소·SIXT 예약서를 출력하세요. 여행자보험 시작 시각과 긴급지원 번호도 확인.',
  v1:ke019PackingNote,
  v2:ke019ArrivalNote
 };
 for(const e of d.events){
  if(Object.hasOwn(prepNotes,e.id)&&!e.manual)e.note=prepNotes[e.id];
 }
 const groups=[
  ['print','미리 출력할 서류',[
   ['esta','ESTA 승인 화면 3명분 · 승인 상태와 여권 정보 대조'],
   ['flights','왕복 영문 e-ticket · KE019·KE006이 적힌 여정표'],
   ['first-hotel','첫 LA 숙소 예약확인서 · 영문 주소·전화번호가 보이는 페이지'],
   ['rental','SIXT 예약확인서 · LAX 픽업 · 12/28 라스베이거스 18:00 반납 · 운전자명'],
   ['meds','처방약을 가져가면 영문 처방전 또는 소견서 · 성분명·용량·복용법']
  ]],
  ['offline','휴대폰에 저장할 예약과 연락처',[
   ['insurance','여행자보험 증권·긴급지원 연락처 · 가입 시작 12/24 18:00 확인 · 15시 집 출발부터 보장이 필요하면 보험사에 시작 시각 변경 문의'],
   ['stays','조슈아트리 Airbnb 체크인 안내·주소와 라스베이거스 웨스틴 예약 저장'],
   ['disney','디즈니 Klook 바우처, Disneyland 앱 티켓 3장·파크 예약·Multi Pass 확인'],
   ['getty','12/26 게티 센터 10:30·게티 빌라 14:00 예약 저장'],
   ['shows','12/28 O쇼 21:00·12/31 Sphere 14:00 입장권이 각 앱에서 열리는지 확인'],
   ['tour','12/30 그랜드캐니언 투어 바우처의 웨스틴 픽업 안내 저장'],
   ['maps','LA·조슈아트리·라스베이거스 오프라인 지도 다운로드']
  ]],
  ['carry','출근 가방과 기내 반입',[
   ['passports','여권 원본 3권, 서류 파일, 지갑, 차 키'],
   ['license','렌터카 운전자 한국 운전면허증·국제운전면허증 원본, 주운전자 명의 실물 신용카드'],
   ['money','예비 해외 결제 카드, 소액 달러, 안경·렌즈'],
   ['sim','미국 유심 3개, 유심 핀, 한국 유심 보관 봉투, 설치 안내 캡처'],
   ['charger','휴대폰·충전기·USB-C 케이블·이어폰, 아이폰 13 Pro를 가져가면 라이트닝 케이블'],
   ['battery','보조배터리는 기내 가방 · 개별 지퍼백 · 1인 최대 2개 · 기내 사용·충전 금지'],
   ['meds','평소 복용약은 이름이 보이는 원래 포장에 · 딸 상비약·밴드·생리용품·마스크·휴지·물티슈'],
   ['liquids','렌즈액·치약 등 기내 액체류는 용기당 100mL 이하 · 1인당 투명 1L 지퍼백 1개'],
   ['spare','속옷·양말과 딸 여벌 상의 각 1세트'],
   ['comfort','얇은 겉옷·안대·빈 물병·허리 쿠션·딸 영상이나 책 다운로드']
  ]],
  ['bag','캐리어에 넣을 옷과 물건',[
   ['clothes','1인당 상의 4~5장·바지 2~3벌·속옷과 양말 8~9세트·잠옷 1벌 · 딸 여벌 상하의'],
   ['disney','디즈니용 운동화·겹쳐 입을 상의·바람막이·모자·선크림·작은 가방 · 비 예보 시 우비'],
   ['cold','조슈아트리 밤·캐니언 투어용 패딩·보온 내의·플리스·비니·장갑·두꺼운 양말·미끄럼 덜한 운동화'],
   ['desert','조슈아트리 1박 파우치에 세 식구 잠옷·세면도구·다음 날 옷 모으기'],
   ['electronic','미국 A형 어댑터·멀티포트 충전기·차량용 USB 충전기·폰 거치대 · 촬영 시 DJI OM 8·클램프·케이블'],
   ['bath','세안제·스킨케어·빗·머리끈·렌즈 여분·세탁물 봉투·지퍼백·접이식 장바구니·수하물 저울'],
   ['food','조슈아트리 조리용 고기·과일·채소는 미국에서 장보기 · 가져간 음식이 남으면 미국 도착 시 신고'],
   ['weigh','12/23 밤에 캐리어 무게 확인 · 쇼핑할 공간 남기기']
  ]],
  ['last','12/24 출근 전과 공항 이동',[
   ['morning','12/24 아침 휴대폰·충전기·안경·차 키 · 여권 3권 든 가방은 직접 들고 출근'],
   ['pickup','캐리어를 차에 싣거나 가족에게 맡기고 집 픽업 시각 맞추기 · 분당 15:00 출발 목표']
  ]]
 ];
 if(!used.has('departure-last-checkin')){
  d.tasks.push({id:'departure-last-checkin',group:ke019OnlineGroup,name:ke019OnlineTask,done:false});
 }
 for(const [section,group,items] of groups){
  for(const [item,name] of items){
   const id='departure-'+section+'-'+item;
   if(!used.has(id))d.tasks.push({id,group,name,done:false});
  }
 }
 d.koreaDepartureRev=1;
 return d;
}


function applyKoreaDeparture(d){
 addKoreaDeparture(d);
 if(d.koreaDepartureRev>=2)return d;

 const previousNotes=[
  ['v1','캐리어 무게를 재고 출근 가방과 분리해 현관에 두세요. 여권·면허증·약은 출근 가방에. 대한항공 온라인 체크인은 21:30부터 시작해요.',ke019PackingNote],
  ['v2','LA 현지 시각 · 15:40 도착 예상. 인천 T2 21:30 출발. 입국·짐 수령 후 SIXT 렌터카를 픽업하세요.',ke019ArrivalNote],
  ['icn-checkin','18:00까지 카운터 도착 목표. 체크인·수하물 위탁은 20:30 마감. 짐을 부친 뒤 보안검색·출국심사와 게이트 이동 시간을 확보하세요.',ke019CounterNote],
  ['icn-ke019','한국 시각 · 대한항공 인천 → 로스앤젤레스. 온라인 체크인은 12/23 21:30부터. 탑승구와 탑승 시각은 대한항공 앱에서 확인하세요.',ke019FlightNote]
 ];
 for(const [id,before,after] of previousNotes){
  const row=d.events.find(e=>e.id===id);
  if(row?.note===before)row.note=after;
 }
 const counter=d.events.find(e=>e.id==='icn-checkin'&&e.key==='icn-checkin');
 if(counter?.name==='대한항공 체크인·수하물 위탁')counter.name=ke019CounterName;

 for(const task of d.tasks){
  if(task.group!=='출근 전 마지막 확인')continue;
  if(task.id==='departure-last-checkin'&&task.name==='12/23 21:30부터 KE019 가족 3명 온라인 체크인'){
   task.group=ke019OnlineGroup;
   task.name=ke019OnlineTask;
  }else if(['departure-last-morning','departure-last-pickup'].includes(task.id)){
   task.group='12/24 출근 전과 공항 이동';
  }
 }

 const online=locations['ke019-online'];
 if(![...d.events,...d.tasks].some(row=>row.id==='ke019-online')){
  d.events.push({id:'ke019-online',key:'ke019-online',day:23,time:'21:30',name:online.name,addr:online.addr,cat:online.cat,done:false,travel:'',from:'base',
   note:'출국 전날인 12/23(수) 밤 9시 30분부터 · 한국 시간. 대한항공 앱에서 가족 3명 체크인 후 모바일 탑승권을 확인하세요. 앱에서 탑승권이 발급되지 않으면 12/24 공항 카운터에서 받으세요.'});
 }
 d.koreaDepartureRev=2;
 return d;
}
