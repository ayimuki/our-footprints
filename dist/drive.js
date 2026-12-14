'use strict';
// A shared garage is a single driving stop even when several visits use it.
const garages={boil:{label:'윌셔 상가 주차장',addr:locations.boil.addr,fee:'요금 현장 확인',desc:'상가 주차장에 주차 후 포장 전용 107호로 가세요. 식당 홀은 115호예요.',src:locations.boil.site},
 home:{label:'글렌데일 호텔',addr:hotelAddress,xy:[34.14787,-118.25279],
  fee:'호텔 안내 하루 $40',desc:'레지던스 인 구내에 주차하고 프런트에서 등록과 재입차 조건을 확인하세요. 이브 저녁과 트리 구경은 걸어서 다녀오세요.',src:marriott+'overview/'},
 disney:{label:'미키 앤 프렌즈 주차장',addr:'Mickey & Friends Parking Structure, Disneyland Dr, Anaheim, CA',xy:[33.816,-117.923],
  fee:'일반 주차 $40/일 · 가격 변동 가능',desc:'디즈니랜드와 캘리포니아 어드벤처는 공용 주차시설을 이용해요. 미키 앤 프렌즈·픽사 팔스 주차장에서는 양쪽 파크 사이 중앙 입구 광장으로 트램이 와요. 안내 표지와 직원 유도를 따르고 구역 사진을 찍어 두세요.',
  alt:['토이 스토리 주차장','Toy Story Parking Area, S Harbor Blvd, Anaheim, CA'],src:disney+'guest-services/parking/'},
 trader:{label:'트레이더 조스 모노로비아',addr:locations.trader.addr,fee:'매장 방문 주차 · 현장 표지 확인',desc:'조슈아트리 동쪽으로 가는 길에 들러 장을 봐요. 주말 주차 혼잡 가능성이 있어 10–20분 주차 여유를 두고, 자리가 어려우면 매장 표지에 따른 대체 주차를 확인하세요.',src:locations.trader.site},
 center:{label:'게티 센터 주차장',addr:locations.center.addr,fee:'일반 차량 $25',desc:'Sepulveda Blvd에서 Getty Center Dr로 진입해요. 같은 날 빌라도 가면 안내 데스크에 두 예약증을 보여 주고 빌라 주차 쿠폰을 받으세요.',src:getty+'center/parking-and-transportation/'},
 mendo:{label:'멘도시노 팜스 매장 뒤',addr:locations.mendo.addr,fee:'확인 시 발레 1시간 무료',desc:'매장 주소로 이동해 7th St에서 뒤편 발레 주차장으로 들어가세요. 매장에서 주차 확인을 받고, 대기가 길면 포장하세요.',src:locations.mendo.site},
 villa:{label:'게티 빌라 지하주차장',addr:locations.villa.addr,fee:'센터 당일 쿠폰 사용',desc:'PCH 북행 오른쪽 차로에서만 진입해요. 입장권과 센터에서 받은 쿠폰을 준비하세요. 쿠폰이 없으면 별도 주차료가 부과돼요.',src:parkURL},
 pier:{label:'산타모니카 Lot 1 North',addr:'Lot 1 North, 1550 Appian Way, Santa Monica, CA',xy:[34.011,-118.497],
  fee:'해변 유료 주차장',desc:'토요일에는 피어 위 주차장 대신 피어 북쪽 해변 주차장을 이용해요. 요금과 공사 우회는 현장 확인이 필요해요.',alt:['비치 Lot 4 South','Beach Lot 4 South, Bicknell Ave & Ocean Ave, Santa Monica, CA'],src:locations.pier.site},
 bcd:{label:'북창동 순두부 윌셔점',addr:locations.bcd.addr,fee:'이용 조건 현장 확인',desc:'매장 옆 고객 주차장 표지를 확인하세요. 발레 운영과 요금은 미확인이라 붐비면 매장에 문의하세요.',src:locations.bcd.site},
 westwood:{label:'브록스턴 공영주차장',addr:'Westwood Village Parking Structure, 1036 Broxton Ave, Los Angeles, CA 90024',xy:[34.0617,-118.447],
  fee:'유료 · 요금표 확인',desc:'보행자 광장 진입을 피하고 주차장 표지를 따르세요. 로이스 홀까지 편도 도보 약 20–30분이에요. 걷기 힘들면 UCLA P4 방문자 구역에 먼저 주차한 뒤 식사 때 이곳으로 이동하세요.',
  alt:['UCLA P4 · 방문자 구역','UCLA Parking Structure 4, Westwood Plaza, Los Angeles, CA'],more:['UCLA 주차','https://transportation.ucla.edu/campus-parking/visitors'],src:'https://locator.lacounty.gov/lac/Location/3042485/westwood-village-parking-structure'},
 beverly:{label:'345 N Beverly 공영주차장',addr:'345 N Beverly Drive Parking Structure, Beverly Hills, CA 90210',xy:[34.0693,-118.4016],
  fee:'하루 첫 입차 2시간 무료',desc:'에레혼 옆 345번지예요. 운영시간은 방문 전 확인하세요. 무료 시간 이후 30분당 $3이며 재입차는 유료예요.',
  alt:['333 N Crescent 공영주차장','333 N Crescent Drive Parking Structure, Beverly Hills, CA'],src:'https://www.beverlyhills.gov/Facilities/Facility/Details/345-N-Beverly-Drive-19'},
 sunset:{label:'8500 Sunset 매장 주차장',addr:'8500 Sunset Blvd, West Hollywood, CA 90069',xy:[34.094,-118.37654],
  fee:'주차 확인 여부 문의',desc:'건물 주소로 이동해 La Cienega 쪽 상가 주차 표지를 확인해요. 입주자 전용 구역은 피하세요. 주차 할인은 미확인이니 매장에 문의하고, 만차면 퀸스 공영주차장으로 가세요.',
  alt:['퀸스 공영주차장 · 시간당 $2','Queens Lot, 8459 Sunset Blvd, West Hollywood, CA'],src:'https://www.weho.org/city-government/city-departments/public-works/parking-services/parking-facility-directory',source:'시립 주차 요금'},
 hollywood:{label:'오베이션 할리우드 지하주차장',addr:'Ovation Hollywood Parking, Johnny Grant Way & Highland Ave, Hollywood, Los Angeles, CA',placeId:'ChIJ4Y6ccAC_woARbca3RBkzCa8',xy:[34.10245,-118.3415387],
  fee:'20분 $2.50 · 1시간 $7.50',desc:'Highland Ave에서 Johnny Grant Way로 들어가세요. 참여 매장의 주차 확인을 받으면 2시간까지 $3예요. 돌비 극장에서는 확인을 받을 수 없어요. 오후 3시 15분에는 차로 돌아와요.',
  alt:['같은 주차장 오렌지 드라이브 입구','Ovation Hollywood Parking, N Orange Dr, Hollywood, CA'],more:['거리 통제 안내','https://hollywoodpartnership.com/alerts'],src:'https://www.ovationhollywood.com/visit/'},
 observatory:{label:'그리피스 천문대 상단 주차장',addr:'Griffith Observatory Parking Lot, W Observatory Rd, Los Angeles, CA',xy:[34.1198,-118.3005],
  fee:'유료 · 카드 결제',desc:'주차장 진입은 왼쪽 차로예요. 주말 일몰에는 혼잡하니 16:10까지 자리가 없으면 글렌데일로 바로 이동하세요. 노상 주차를 찾아 돌 필요 없어요.',src:'https://griffithobservatory.org/visit/getting-here/'},
 glendale:{label:'아메리카나 셀프 주차장',addr:'The Americana at Brand Parking Structure, Americana Way, Glendale, CA',xy:[34.1443,-118.256],
  fee:'유료 · 요금 현장 확인',desc:'Central Ave 또는 Brand Blvd에서 Americana Way로 진입하세요. Alo와 노드스트롬을 보고 주차장으로 돌아와요. 진입 줄이 길면 바로 시립 마켓플레이스 주차장으로 가세요.',
  alt:['시립 마켓플레이스 · 첫 90분 무료','Marketplace Parking Structure, 120 S Artsakh Ave, Glendale, CA'],more:['시립 주차장 안내','https://www.glendaleca.gov/government/departments/public-works/parking-services/public-parking'],src:'https://americanaatbrand.com/visit/'},
 photo:{label:'레이크 할리우드 파크',addr:locations.sign.addr,fee:'전용 주차장 미확인',desc:'공원 주소예요. 현장 표지상 허용된 노상 공간만 이용하세요. 주차가 어려우면 무리하지 말고 바스토로 출발하세요.',src:'https://hollywoodsign.us/'},
 rental:{label:'라스베이거스 렌터카 반납',addr:locations.carreturn.addr,fee:'계약서 주소 우선',desc:'해리 리드 공항 렌터카 센터로 반납하는 경우의 안내예요. 주유와 짐 정리 시간을 남기고 계약서에 적힌 반납지를 먼저 확인하세요.',src:locations.carreturn.site}
};
const garageKeys={boil:'boil',roll:'pier',fox:'home',hotel:'home',disney:'disney',trader:'trader',center:'center',villa:'villa',mendo:'mendo',pier:'pier',bcd:'bcd',ucla:'westwood',inout:'westwood',ere:'beverly',kith:'sunset',walkstars:'hollywood',griff:'observatory',aloGl:'glendale',onGl:'glendale',dtf:'glendale',sign:'photo',carreturn:'rental'};
function lotOf(e){
 if(!e||e.day<24||e.day>28||custom(e)||e.id==='out')return null;
 return garages[garageKeys[e.key]]||null
}
const streetQuery=e=>lotOf(e)?.addr||mapQuery(e);
const tripVisible=e=>!(e.id==='v23'&&e.key==='griff'&&e.day===27&&data.skipGriff===true);
function garageList(d){
 const blocks=[];
 for(const e of atDay(d)){
  const lot=lotOf(e);
  if(!lot)continue;
  if(blocks.at(-1)?.lot!==lot)blocks.push({lot,items:[]});
  blocks.at(-1).items.push(e)
 }
 return blocks
}
function garageChip(e,i,ev){
 const g=lotOf(e);
 if(!g)return '';
 const shared=i>0&&lotOf(ev[i-1])===g;
 return btn('garage',ic(shared?'walk':'parking',17)+'<span>'+(shared?'같은 주차장 · 도보':esc(g.label))+'</span>','garageChip',e.id,e.name+' 주차 안내')
}
function driveTools(d){
 const griff=byId('v23');
 if(d<24||d>28)return [29,31].includes(d)?'<div class="driveTools">'+btn('sales',ic('bag')+'쇼핑 가격 비교','driveAction')+'</div>':'';
 return '<div class="driveTools">'+(garageList(d).length?btn('garages',ic('parking')+'주차 안내','driveAction park'):'')+
 (d===27?btn('sales',ic('bag')+'쇼핑 가격 비교','driveAction'):'')+'</div>'+
 (d===27&&griff?.key==='griff'&&griff.day===27&&!custom(griff)?'<div class="griffToggle"><span>'+esc(data.skipGriff?'그리피스 생략 중':'그리피스는 주차 여유가 있을 때만')+'</span>'+btn('griffMode',data.skipGriff?'다시 넣기':'건너뛰기','textAct')+'</div>':'')
}
function lotParam(q,field){
 const g=Object.values(garages).find(l=>l.placeId&&l.addr===q);
 return g?'&'+field+'_place_id='+encodeURIComponent(g.placeId):'';
}
function launchMap(q,title,walkFrom=''){
 const href=walkFrom?directionsUrl(walkFrom,q,true):mapUrl({addr:q});
 return '<a class="garageLink" rel="noreferrer noopener" referrerpolicy="no-referrer" href="'+esc(mapsAppUrl(href))+'">'+ic(walkFrom?'walk':'pin',16)+esc(title)+'</a>';
}
function garageBlock({lot:g,items},i){
 const first=items[0],last=items.at(-1);
 let nav=launchMap(g.addr,'Google 지도');
 if(g.addr!==mapQuery(first))nav+=launchMap(mapQuery(first),'주차 후 걷기',g.addr);
 if(g.addr!==mapQuery(last))nav+=launchMap(g.addr,'차로 돌아가기',mapQuery(last));
 const extra=g.alt?launchMap(g.alt[1],g.alt[0]):'';
 return '<section class="garageBlock"><div class="pStop">'+(i+1)+' · '+esc(items.map(e=>e.name).join(' / '))+'</div><h3>'+esc(g.label)+'</h3><strong>'+esc(g.fee)+'</strong><p class="pStreet">'+esc(g.addr)+'</p><p>'+esc(g.desc)+'</p><div class="parkLinks">'+nav+extra+'</div><div class="rowlinks">'+link(g.src,g.source||'주차 안내 출처','external')+(g.more?link(g.more[1],g.more[0],'external'):'')+'</div></section>'
}
function openGarages(e){
 const d=e?.day||activeDay,blocks=garageList(d);
 const selected=blocks.map((b,i)=>!e||b.items.includes(e)?garageBlock(b,i):'').join('');
 show(e?'주차 안내':dayLabel(d)+' 주차 안내','<p class="meta">실시간 빈자리와 연말 운영은 미확인이에요. 입구 표지와 현장 요금을 먼저 확인하세요.</p>'+selected+
 (e?btn('garages','이날 주차장 모두 보기','outline wide',e.id):''));
 md.querySelectorAll('.garageLink').forEach(a=>a.addEventListener('click',rememberMapDay))
}
function salesDialog(){
 show('쇼핑 가격 비교','<p class="meta">같은 상품을 매장에서 살 때 세금까지 얼마인지 비교해 보세요.</p><label class="priceLabel">할인 후 세전 합계 (USD)<input type="text" inputmode="decimal" maxlength="12" id="beforeTax" value="500"></label><div id="priceList" aria-live="polite"></div><p class="meta">2026년 12월 의류·신발 매장 구매 기준 추정치예요. 지점별 가격과 할인, 카드 수수료, 이동비는 별도예요. 입력값은 저장하지 않아요.</p><div class="rowlinks">'+link('https://cdtfa.ca.gov/taxes-and-fees/rates.aspx','캘리포니아 세율','external')+link('https://tax.nv.gov/tax-types/sales-tax-use-tax/','네바다 세율','external')+'</div>');
 const input=$('#beforeTax'),result=$('#priceList');
 const usd=c=>(c/100).toLocaleString('en-US',{style:'currency',currency:'USD'});
 input.oninput=()=>{
  const raw=input.value.trim().replace(/,/g,'');
  if(!/^\d{1,7}(\.\d{0,2})?$/.test(raw)){result.textContent='소수점 둘째 자리까지 입력해 주세요.';return}
  const cents=Math.round(Number(raw)*100);
  const rows=[['라스베이거스',8375],['LA 시내',10250],['글렌데일 · 웨스트할리우드',11000]];
  const total=rate=>cents+Math.round(cents*rate/100000);
  result.innerHTML=rows.map(([region,r])=>'<div class="priceRow"><span>'+region+'<small>판매세 '+(r/1000)+'%</small></span><b>'+usd(total(r))+'</b></div>').join('')+'<p class="priceHint">글렌데일·웨스트할리우드보다 라스베이거스에서 <strong>'+usd(total(11000)-total(8375))+'</strong> 절약해요.</p>'
 };
 input.oninput();
}
