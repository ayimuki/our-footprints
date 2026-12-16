'use strict';
function parseTripImport(raw){
 const fail=m=>{throw new Error(m)};
 if(typeof raw!=="string"||raw.length>350000)fail("가져오기 데이터가 너무 큽니다 (최대 350,000자).");
 let v;try{v=JSON.parse(raw.trim().replace(/^```(?:json)?\s*\n?/i,"").replace(/\n?```\s*$/,""))}catch{fail("JSON 형식이 올바르지 않아요. ChatGPT에서 제공한 전체 JSON을 복사하세요.")}
 const obj=(x)=>x&&typeof x==="object"&&!Array.isArray(x);
 const str=(x,label,max=180,required=false)=>{if(x==null&&!required)return "";if(typeof x!=="string"||x.trim().length>max||(required&&!x.trim()))fail(label+" 항목을 확인하세요.");return x.trim()};
 const date=(x,label)=>{if(typeof x!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(x))fail(label+" 날짜 형식은 YYYY-MM-DD입니다.");const d=new Date(x+"T00:00:00Z");if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==x)fail(label+" 날짜가 올바르지 않아요.");return x};
 const link=(x,label)=>{const r=str(x,label,800);if(!r)return "";let u;try{u=new URL(r)}catch{fail(label+" 링크를 확인하세요.")}if(u.protocol!=="https:"||u.username||u.password)fail(label+"은 안전한 HTTPS 주소만 입력하세요.");return r};
 if(!obj(v)||v.format!=="our-footprints-trip"||v.version!==1||!obj(v.trip)||!Array.isArray(v.entries))fail("Our Footprints 여행 형식 v1이 필요해요.");
 if(v.entries.length>300)fail("한 번에 최대 300개 기록을 가져올 수 있어요.");
 const t=v.trip,start=date(t.start,"출발일"),end=date(t.end,"귀국일");if(end<start||(Date.parse(end)-Date.parse(start))/86400000>369)fail("여행 기간은 1~370일이어야 해요.");
 const result={name:str(t.name,"여행 이름",180,true),country:str(t.country,"국가",180,true),destination:str(t.destination,"대표 도시",180),start,end,timezone:str(t.timezone,"시간대",80),entries:[],dayTitles:{}};
 if(result.timezone){try{new Intl.DateTimeFormat("en",{timeZone:result.timezone})}catch{fail("시간대가 올바르지 않아요.")}}
 const categories={event:["관광","맛집","쇼핑","숙소","교통","공연","휴식","기타"],task:["서류","의류","전자기기","세면·건강","예약","기타"],reservation:["항공","숙소","교통","식당","투어·공연","기타"],expense:["식비","숙박","교통","쇼핑","관광","기타"],memory:["일기","사진","기타"]};
 if(v.dayTitles!==undefined){if(!obj(v.dayTitles))fail("날짜별 제목 형식이 올바르지 않아요.");for(const [d,title] of Object.entries(v.dayTitles)){date(d,"하루 제목");if(d<start||d>end)fail("하루 제목이 여행 기간 밖에 있어요.");result.dayTitles[d]=str(title,"하루 제목",180,true)}}
 v.entries.forEach((e,i)=>{
  const label=(i+1)+"번 기록";if(!obj(e)||!Object.hasOwn(categories,e.kind))fail(label+" 종류가 올바르지 않아요.");
  const day=e.kind==="task"?"":date(e.date,label);if(day&&(day<start||day>end))fail(label+" 날짜가 여행 기간 밖에 있어요.");
  const time=str(e.time,label+" 시간",5);if(time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))fail(label+" 시간은 HH:MM 형식이어야 해요.");
  const category=str(e.category,label+" 분류")||"기타";if(!categories[e.kind].includes(category))fail(label+" 분류가 지원되지 않아요.");
  let amount=0,currency="";if(e.kind==="expense"){if(typeof e.amount!=="number"||!Number.isFinite(e.amount)||e.amount<0||e.amount>100000000000)fail(label+" 금액이 올바르지 않아요.");amount=e.amount;currency=str(e.currency,label+" 통화",3,true).toUpperCase();if(!/^[A-Z]{3}$/.test(currency))fail(label+" 통화를 확인하세요.")}
  const row={kind:e.kind,name:str(e.name,label+" 제목",180,true),category,date:day,time:e.kind==="event"?time:"",reference:str(e.reference,label+" 장소 또는 참조",800),note:str(e.note,label+" 메모",1500),amount,currency,done:false};
  // AI-produced plans are drafts: never import a completed visit or confirmed reservation.
  if(e.kind==="event"){row.address=str(e.address,label+" 주소",400);if(row.address&&!row.reference)row.reference=row.address;row.hours=str(e.hours,label+" 운영시간",300);row.website=link(e.website,label+" 공식 사이트");row.transport=str(e.transport,label+" 이동수단",150);row.duration=str(e.duration,label+" 소요시간",80);if(e.latitude!=null||e.longitude!=null){if(typeof e.latitude!=="number"||typeof e.longitude!=="number"||!Number.isFinite(e.latitude)||!Number.isFinite(e.longitude)||Math.abs(e.latitude)>90||Math.abs(e.longitude)>180)fail(label+" 좌표를 확인하세요.");row.latitude=e.latitude;row.longitude=e.longitude}}
  result.entries.push(row);
 });
 return result;
}
const fpImportPrompt="Our Footprints 가져오기용 JSON을 생성해 줘. 아래 규격을 그대로 사용하고 설명 없이 JSON 코드 블록 하나로 출력해. 실제 여행 계획에 없는 예약 완료, 좌표, 운영시간, 금액을 추측하지 말고 생략하거나 메모에 미확인이라고 적어. 날짜는 YYYY-MM-DD, 시간은 HH:MM. 일정/예약/준비물/실제 지출/추억만 작성하며 예산은 실제 지출로 넣지 말고 일정 메모에 남겨. 여행 이름, 국가, 대표 도시, 출발일, 귀국일 필수. timezone은 IANA 시간대. 예시 형식:\n{\n  \"format\": \"our-footprints-trip\",\n  \"version\": 1,\n  \"trip\": {\n    \"name\": \"고베 여행 예시\",\n    \"country\": \"일본\",\n    \"destination\": \"고베\",\n    \"start\": \"2027-02-20\",\n    \"end\": \"2027-02-23\",\n    \"timezone\": \"Asia/Tokyo\"\n  },\n  \"dayTitles\": {\n    \"2027-02-20\": \"고베 도착\"\n  },\n  \"entries\": [\n    {\n      \"kind\": \"event\",\n      \"date\": \"2027-02-20\",\n      \"time\": \"16:00\",\n      \"name\": \"고베 하버랜드\",\n      \"category\": \"관광\",\n      \"reference\": \"Kobe Harborland, Kobe, Japan\",\n      \"note\": \"방문 예정\"\n    },\n    {\n      \"kind\": \"reservation\",\n      \"date\": \"2027-02-20\",\n      \"name\": \"숙소 예약 확인\",\n      \"category\": \"숙소\",\n      \"done\": true\n    },\n    {\n      \"kind\": \"task\",\n      \"name\": \"여권\",\n      \"category\": \"서류\"\n    }\n  ]\n}\n분류: event=관광,맛집,쇼핑,숙소,교통,공연,휴식,기타; task=서류,의류,전자기기,세면·건강,예약,기타; reservation=항공,숙소,교통,식당,투어·공연,기타; expense=식비,숙박,교통,쇼핑,관광,기타; memory=일기,사진,기타. event는 address,hours,website,transport,duration,latitude,longitude 선택 필드 사용 가능. website는 검증된 HTTPS 주소만. expense는 실제 지출 amount(숫자), currency(ISO 3글자). task에는 date 없음.";
if(typeof module!=='undefined')module.exports={parseTripImport};
