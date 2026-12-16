'use strict';
// WGS84 coordinates for this itinerary. Hotel and mall stops intentionally
// share anchors. The regular address is still used for navigation.
const atlas=(()=>{
 const coords={cabin:[34.1347,-116.313],valley:[34.012,-116.169],caprock:[33.9904,-116.163],skull:[33.9978,-116.0595],palms:[34.135,-116.054],sixtlv:[36.116,-115.154],smere:[34.036,-118.475],inoutH:[34.098,-118.342],bluehill:[36.1147,-115.132],urth:[36.127,-115.169],aloVegas:[36.1185,-115.176],ellis:[36.1128,-115.1636],north:[36.1635,-115.1585],gabi:[36.1123,-115.1722],roll:[34.0147,-118.497],fox:[34.1425,-118.2566],boil:[34.0618,-118.2977],
  hotel:[34.14787,-118.25279],cheese:[34.14409,-118.25754],snow:[34.14396,-118.25649],mms:[36.1029,-115.1718],coke:[36.1028,-115.1717],ka:[36.1023,-115.1691],
  dtf:[34.14438,-118.25861],trader:[34.14665,-117.99978],lax:[33.9422,-118.4088],
  disney:[33.80796,-117.92055],jolly:[33.8076,-117.9208],plaza:[33.8078,-117.9213],
  center:[34.08764,-118.47578],villa:[34.04589,-118.56486],garden:[34.076954,-118.474461],
  mendo:[34.0212289,-118.4960653],pier:[34.00892,-118.49789],bcd:[34.061929,-118.3026002],pierburger:[34.00917,-118.49734],ucla:[34.07290,-118.44219],
  walkstars:[34.10175,-118.34097],aloGl:[34.1445,-118.2564],onGl:[34.1434,-118.257],
  inout:[34.0631,-118.44808],on:[34.05879,-118.41902],alo:[34.05879,-118.41902],
  ere:[34.06922,-118.4014],kith:[34.094,-118.37654],griff:[34.1184,-118.3004],
  sign:[34.1269448,-118.3261053],barstow:[34.85279,-117.08278],rocks:[35.839,-115.2709],carreturn:[36.06004,-115.16499],
  lvhotel:[36.1152,-115.16555],gondola:[36.12355,-115.16899],lux:[36.12183,-115.16868],
  sphere:[36.12124,-115.16207],gardenlv:[36.11198,-115.17656],snacks:[36.11384,-115.17552],
  show:[36.11299,-115.1768],fountains:[36.11299,-115.17396],roller:[36.11756,-115.16816],
  linq:[36.11742,-115.16989],las:[36.08612,-115.13687]
 };
 const notes={cabin:'Airbnb 숙소 정확한 주소 비공개 · 방문자센터 근처 참고 위치',sixtlv:'지점 미확인 · 예약서 확인',walkstars:'TCL 차이니즈 극장 앞 · 6925 Hollywood Blvd',aloGl:'아메리카나 쇼핑몰 안',onGl:'노드스트롬 건물 기준',bcd:'코리아타운 · Wilshire Blvd & Kingsley Dr',sign:'레이크 할리우드 파크 · 공원 잔디밭에서 촬영',center:'게티 센터 주차장 기준',on:'웨스트필드 센추리 시티 건물 기준',alo:'웨스트필드 센추리 시티 건물 기준',show:'벨라지오 건물 기준',las:'터미널 3 기준',ke6:'터미널 3 기준',tour:'픽업 후보지 · 집결지 확인 필요',lax:'공항 기준 · 터미널은 항공권 확인'};
 const extra=[
  ['그랜드 캐니언 사우스림','Grand Canyon South Rim Visitor Center AZ',[36.059,-112.1085]],
  ['로워 앤텔로프 후보','Lower Antelope Canyon AZ',[36.903,-111.413]],
  ['홀스슈 벤드','Horseshoe Bend Page AZ',[36.88088,-111.51086]],
  ['인천국제공항','Incheon International Airport',[37.46847,126.43474]]
 ];
 const alias=new Map();
 const normalize=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
 for(const [k,xy] of Object.entries(coords)){
  const p=locations[k];
  for(const str of [p.addr,p.name])alias.set(normalize(str),{name:p.name,xy,note:notes[k]||''});
 }
 for(const [name,addr,xy] of extra)alias.set(normalize(addr),{name,xy,note:name==='인천국제공항'?'제2터미널 인근 · 탑승권 확인':'투어 후보 · 순서 미확정'});
 for(const g of Object.values(garages)){
  if(g.xy&&!alias.has(normalize(g.addr)))alias.set(normalize(g.addr),{name:g.label,xy:g.xy,note:'주차장 주변 · 실제 입구 표지 확인'});
 }
 const safePair=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<85&&Math.abs(p[1])<=180;
 function parsePair(s){
  const m=s.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,，]\s*(-?\d+(?:\.\d+)?)$/);
  const p=m&&[+m[1],+m[2]];
  return safePair(p)?p:null
 }
 function pairFor(q){
  const rec=data.mapPins?.[normalize(q)];
  return (safePair(rec)?rec:null)||parsePair(q)||alias.get(normalize(q))?.xy||null
 }
 function point(q,e={}){
  const known=alias.get(normalize(q)),xy=pairFor(q);
  return {q,xy,name:e.name||known?.name||q,time:e.time?displayedTime(e):'',id:e.id||'',done:!!e.done,key:e.key||'',
   note:!xy?'핀 위치 미지정':data.mapPins?.[normalize(q)]?'직접 지정한 위치':notes[e.key]||known?.note||''}
 }
 function daily(day){
  const arr=[];
  for(const e of atDay(day)){
   if(noMap(e))continue;
   const p=point(mapQuery(e),e);
   if(e.key==='tour'){p.name='투어 픽업 후보지';arr.push(p,...extra.slice(0,3).map(([,addr])=>point(addr)));continue}
   arr.push(p)
  }
  return arr
 }
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 // Spherical Mercator. Keep the scene local, including geography for an
 // approximate reference view when street tiles are unavailable.
 function project([lat,lon]){
  return [(lon+180)/360,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2]
 }
 function unproject([x,y]){
  return [Math.atan(Math.sinh(Math.PI*(1-2*y)))*180/Math.PI,x*360-180].map(n=>+n.toFixed(6))
 }
 const paths=[
  ['sea',[[34.44,-120.49],[34.42,-119.7],[34.28,-119.3],[34.08,-119.1],[34.03,-118.93],[34.0,-118.81],[34.03,-118.69],[34.035,-118.58],[34.027,-118.53],[34.009,-118.499],[33.975,-118.462],[33.938,-118.44],[33.856,-118.399],[33.815,-118.392],[33.788,-118.427],[33.74,-118.39],[33.708,-118.287],[33.76,-118.22],[33.75,-118.13],[33.63,-117.96],[33.46,-117.72],[32.6,-117.13],[30,-117],[30,-130],[34.44,-130]]],
  ['green',[[34.045,-118.595],[34.056,-118.535],[34.073,-118.488],[34.121,-118.399],[34.135,-118.512],[34.121,-118.61]]],
  ['green',[[34.115,-118.315],[34.135,-118.317],[34.154,-118.287],[34.133,-118.268],[34.105,-118.295]]],
  ['green',[[34.205,-118.34],[34.176,-118.14],[34.17,-117.76],[34.35,-117.7],[34.4,-118.25]]],
  ['main',[[33.84,-118.33],[33.95,-118.371],[34.039,-118.433],[34.069,-118.45],[34.0876,-118.474],[34.124,-118.477],[34.157,-118.469],[34.23,-118.472]]],
  ['main',[[34.013,-118.49],[34.029,-118.449],[34.035,-118.421],[34.034,-118.365],[34.036,-118.276],[34.033,-118.219],[34.061,-118.126],[34.074,-117.75]]],
  ['main',[[34.208,-118.348],[34.151,-118.288],[34.114,-118.264],[34.06,-118.21],[33.957,-118.108],[33.819,-117.914],[33.756,-117.848]]],
  ['main',[[34.139,-118.376],[34.15,-118.282],[34.153,-118.259],[34.154,-118.238],[34.145,-118.185],[34.147,-118.14],[34.153,-118.078]]],
  ['main',[[34.146,-118.15],[34.13,-117.8],[34.117,-117.51],[34.31,-117.47],[34.53,-117.3],[34.897,-117.021],[35.0,-116.68],[35.28,-116.07],[35.47,-115.54],[35.612,-115.39],[35.84,-115.282],[36.02,-115.18],[36.097,-115.184],[36.124,-115.183],[36.176,-115.156]]],
  ['main',[[36.117,-115.17],[36.15,-115.123],[36.04,-114.965],[36.0,-114.75],[35.92,-114.72],[35.19,-114.06],[35.25,-112.16],[36.06,-112.109]]],
  ['border',[[37,-117],[36,-115.56],[35,-114.63],[35.96,-114.72],[36.1,-114.75],[36.11,-114.05],[37,-114.05],[37,-109.0]]],
  ['street',[[36.044,-115.172],[36.099,-115.172],[36.1146,-115.172],[36.122,-115.17],[36.13,-115.166],[36.156,-115.151]]],
  ['street',[[36.115,-115.24],[36.1146,-115.173],[36.1146,-115.161],[36.115,-115.11]]],
  ['street',[[36.124,-115.19],[36.124,-115.168],[36.122,-115.161],[36.122,-115.14]]],
  ['street',[[36.083,-115.15],[36.102,-115.152],[36.13,-115.154]]],
  ['street',[[36.092,-115.164],[36.1217,-115.164]]],
  ['street',[[34.154,-118.255],[34.139,-118.255]]],
  ['street',[[34.142,-118.265],[34.142,-118.243]]],
  ['street',[[34.07,-118.45],[34.066,-118.404],[34.09,-118.367],[34.09,-118.305]]],
  ['street',[[34.014,-118.497],[34.06,-118.444],[34.067,-118.405],[34.062,-118.31]]],
  ['street',[[33.807,-117.919],[33.813,-117.919]]],
  ['water',[[33.8128,-117.9207],[33.81245,-117.92042],[33.81217,-117.9207],[33.81182,-117.92046],[33.81192,-117.9201]]]
 ];
 const towns=[
  ['Los Angeles',34.04,-118.24,6,12],['Glendale',34.15,-118.25,10,15],['Westwood',34.06,-118.45,11,15],
  ['Hollywood',34.10,-118.33,10,14],['Pasadena',34.14,-118.13,10,13],['Santa Monica',34.02,-118.49,10,15],
  ['Beverly Hills',34.07,-118.4,11,14],['Pacific Ocean',33.951,-118.56,8,12],['Anaheim',33.835,-117.91,9,13],
  ['Burbank',34.185,-118.324,10,13],['Inglewood',33.96,-118.351,10,13],['Palisades',34.048,-118.526,11,14],
  ['Victorville',34.54,-117.29,7,10],['Barstow',34.89,-117.02,7,11],['Mojave Desert',35.42,-117.17,6,9],
  ['Las Vegas',36.18,-115.14,5,12],['Henderson',36.03,-114.99,9,12],['Paradise',36.10,-115.14,12,14],
  ['The Strip',36.118,-115.172,14,16],['Flamingo Rd',36.1146,-115.162,14,17],['Sands Ave',36.122,-115.164,15,17],
  ['Bellagio',36.112,-115.177,15,17],['The Venetian',36.122,-115.17,15,17],['Lake Mead',36.12,-114.43,6,10],
  ['Kingman',35.19,-114.06,6,10],['ARIZONA',35.75,-112.84,6,9],['Page',36.92,-111.46,6,12],['UTAH',37.32,-112.9,6,9],
  ['Disneyland Park',33.81275,-117.919,14,18],['Main Street, U.S.A.',33.81106,-117.91894,16,18]
 ];
 function overview(w,h,px,z){
  function points(list){return list.map(c=>px(c).map(Math.round).join(',')).join(' ')}
  let shapes=paths.map(([kind,pts])=>'<polyline class="geo-'+kind+'" points="'+points(pts)+'"/>').join('');
  let labels='',used=[];
  for(const [name,lat,lon,lo,hi] of towns){
   if(z<lo||z>hi)continue;
   const [x,y]=px([lat,lon]);
   if(x<20||x>w-20||y<10||y>h-8||used.some(([a,b])=>Math.abs(x-a)<80&&Math.abs(y-b)<19))continue;
   used.push([x,y]);
   labels+='<text x="'+x+'" y="'+y+'">'+name+'</text>';
  }
  return shapes+labels
 }
 let current=null,large=null;
 const selectedByDay=new Map();
 const qr=(root,s)=>root.querySelector(s);
 const rawLink=(url,name,cls)=>'<a class="'+cls+'" data-map-link target="_self" href="'+esc(url)+'" rel="noopener noreferrer">'+name+'</a>';
 function tileAnchor(z,x,y){return 'https://tile.openstreetmap.org/'+z+'/'+x+'/'+y+'.png'}
 function mount(root,points,opts={}){
  const expanded=!!opts.expanded;
  const {day,mode}=opts;
  let selected=Number.isInteger(opts.index)&&points[opts.index]?opts.index:Math.max(0,points.findIndex(p=>p.id&&p.id===opts.id));
  const withXY=points.filter(p=>p.xy);
  const missing=points.length-withXY.length;
  const tour=points.some(p=>p.key==='tour');
  if(!points.length){root.innerHTML='';return null}
  const mapExternal=(url,name,cls)=>opts.generic?'<a class="'+cls+'" target="_blank" href="'+esc(url)+'" rel="noopener noreferrer">'+name+'</a>':rawLink(url,name,cls);
  const ctrl=(cmd,inner,title,cls='')=>'<button type="button" data-geo="'+cmd+'" class="'+cls+'" aria-label="'+esc(title)+'" title="'+esc(title)+'">'+inner+'</button>';
  const head=opts.title||(mode?(mode==='walking'?'도보':'자동차')+' 길찾기':day?'12월 '+day+'일 지도':'장소 지도');
  const summary=(mode?'구간 위치':day?points.length+'개 일정':'위치')+(missing?' · 핀 미지정 '+missing:'');
  root.innerHTML='<div class="mapHeading"><h3>'+ic('map',19)+head+'</h3><span>'+summary+'</span>'+
   (expanded?ctrl('close',ic('close',23),'지도 닫기','iconbtn'):ctrl('expand','크게 보기','하루 지도 크게 보기','mapExpand'))+'</div>'+
   '<div class="atlasScene" role="group" aria-label="방문지 지도" tabindex="0"><svg class="atlasBase" width="100%" height="100%" aria-hidden="true"></svg><div class="atlasTiles" aria-hidden="true"></div><svg class="atlasPath" width="100%" height="100%" aria-hidden="true"></svg><div class="atlasPins"></div>'+
   '<div class="atlasZoom">'+ctrl('in','+','지도 확대')+ctrl('out','−','지도 축소')+ctrl('fit','전체','지도 전체 보기')+'</div>'+
   '<span class="atlasCredit"></span><span class="atlasLegend">'+(tour?'투어 후보 · 순서 미정':points.length>1?'점선 · 방문 순서':'위치 참고')+'</span></div>'+
   '<div class="mapRail" aria-label="방문 순서">'+points.map((p,i)=>ctrl('p'+i,'<b>'+(i+1)+'</b>'+esc(p.name),(i+1)+'번 '+p.name+' 선택','railPoint')).join('')+'</div>'+
   '<div class="mapFocus" aria-live="polite"></div>';
  const scene=qr(root,'.atlasScene'),pins=qr(root,'.atlasPins'),base=qr(root,'.atlasBase'),tiles=qr(root,'.atlasTiles'),line=qr(root,'.atlasPath'),credit=qr(root,'.atlasCredit'),rail=qr(root,'.mapRail'),focus=qr(root,'.mapFocus');
  let w=0,h=0,z=10,center=[0,0],panning=false,moveStart=null,skipClick=false,drawId=0,cleaned=false,loaded=0;
  const canvasSize=()=>256*2**z;
  const pixel=ll=>{const [a,b]=project(ll);return [(a-center[0])*canvasSize()+w/2,(b-center[1])*canvasSize()+h/2]};
  const firstPair=()=>withXY[0]?.xy||(opts.generic?(safePair(opts.center)?opts.center:[0,0]):day>=29?[36.116,-115.17]:[34.054,-118.28]);
  function fit(){
   const v=withXY.map(p=>project(p.xy));
   if(!v.length)v.push(project(firstPair()));
   const range=i=>{const a=v.map(p=>p[i]);return [Math.min(...a),Math.max(...a)]};
   const [[x0,x1],[y0,y1]]=[range(0),range(1)];
   z=clamp(Math.floor(Math.log2(Math.min(Math.max(90,w-115)/Math.max(1e-10,x1-x0),Math.max(80,h-100)/Math.max(1e-10,y1-y0))/256)),2,withXY.length>1?17:15);
   if(!withXY.length)z=opts.generic&&!safePair(opts.center)?2:11;
   center=[(x0+x1)/2+16/canvasSize(),(y0+y1)/2+4/canvasSize()];
   draw()
  }
  function drawTiles(){
   const size=canvasSize(),lim=2**z,left=center[0]*size-w/2,top=center[1]*size-h/2;
   const old=new Map([...tiles.children].map(el=>[el.dataset.xyz,el]));
   for(let x=Math.floor(left/256);x<Math.ceil((left+w)/256);x++){
    for(let y=Math.floor(top/256);y<Math.ceil((top+h)/256);y++){
     if(x<0||y<0||x>=lim||y>=lim)continue;
     const key=[z,x,y].join('/');let tile=old.get(key);
     if(tile)old.delete(key);
     else{
      tile=new Image(256,256);tile.alt='';tile.referrerPolicy='origin';tile.dataset.xyz=key;
      tile.onload=()=>{if(!tile.isConnected)return;tile.className='ready';creditLabel()};
      tile.onerror=()=>{tile.className='miss';creditLabel()};
      tiles.append(tile);tile.src=tileAnchor(z,x,y)
     }
     tile.style.transform='translate('+Math.round(x*256-left)+'px,'+Math.round(y*256-top)+'px)';
    }
   }
   for(const el of old.values())el.remove();
   creditLabel()
  }
  function creditLabel(){
   if(cleaned)return;
   const ok=tiles.querySelectorAll('.ready').length;
   const status=!ok?'local':ok===tiles.children.length?'full':'both';
   if(status!==credit.dataset.status){
    credit.dataset.status=status;
    credit.innerHTML=(status==='full'?'':opts.generic?'지도 타일 미수신 · ':status==='both'?'약도 · ':'약도 · 대략적 위치')+(ok?'<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>':'')
   }
  }
  function draw(){
   if(!w||!h||cleaned)return;
   center=center.map(x=>clamp(x,0,1));
   base.innerHTML=opts.generic?'':overview(w,h,pixel,z);
   drawTiles();
   // Displace overlapping controls only. The fine leader ends at the original coordinates.
   const taken=[],views=points.map(p=>p.xy&&pixel(p.xy));
   let wires='',dots='',links='';
   for(let i=0;i<views.length;i++){
    const pt=views[i];if(!pt)continue;
    const [x,y]=pt;
    if(i&&views[i-1]&&!tour){
     const [x0,y0]=views[i-1];
     links+='<path d="M'+x0+' '+y0+' L'+x+' '+y+'"/>';
    }
    if(x<0||x>w||y<0||y>h)continue;
    let a=x,b=y;
    const valid=(a,b)=>a>17&&b>17&&a<w-17&&b<h-33&&(a<w-63||b>156)&&!taken.some(([j,k])=>Math.hypot(a-j,b-k)<35);
    if(!valid(a,b)){
     find:for(let r=9;r<=Math.max(w,h);r+=9)for(let k=0;k<24;k++){
      const s=k*Math.PI/12;
      const u=x+Math.sin(s)*r,v=y-Math.cos(s)*r;
      if(valid(u,v)){a=u;b=v;break find}
     }
     if(!valid(a,b))continue;
     wires+='<path d="M'+x+' '+y+' L'+a+' '+b+'"/><circle cx="'+x+'" cy="'+y+'" r="3.2"/>';
    }
    taken.push([a,b]);
    const p=points[i];
    dots+='<button type="button" class="atlasDot'+(p.done?' visited':'')+'" style="left:'+a+'px;top:'+b+'px" data-geo="p'+i+'" aria-pressed="'+(i===selected)+'" aria-label="'+esc((i+1)+'번 핀 '+p.name)+'">'+(i+1)+'</button>';
   }
   line.innerHTML='<g class="atlasHalo">'+links+'</g><g class="atlasLine">'+links+'</g><g class="atlasWires">'+wires+'</g>';
   pins.innerHTML=dots;
   qr(root,'[data-geo="in"]').disabled=z===18;
   qr(root,'[data-geo="out"]').disabled=z===2;
  }
  function target(p){
   if(opts.generic)return opts.routeFor?.(p)||null;
   if(p.id&&byId(p.id)){
    const list=atDay(day),i=list.findIndex(e=>e.id===p.id);
    const leg=i<0?null:segment(list[i-1],list[i]);
    return leg&&leg.way.startsWith(mapsRoot+'dir/')?leg.way:null;
   }
   return null
  }
  function actionArea(){
   const p=points[selected],way=mode?opts.href:target(p),href=mode?opts.href:opts.generic?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.xy?p.xy.join(','):p.q):mapUrl({addr:p.q});
   const active=rail.children[selected];
   [...rail.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
   rail.scrollLeft=Math.max(0,active.offsetLeft-rail.offsetLeft-rail.clientWidth/2+active.offsetWidth/2);
   const name=(mode?(selected?'도착':'출발'):p.time||'')+(p.done?' · 방문 완료':'');
   const intro='<div class="atlasName"><b>'+esc(name)+'</b><strong>'+esc(p.name)+'</strong></div>';
   if(!expanded){
    focus.innerHTML=intro+ctrl('open',ic('pin',16)+(p.xy?'위치 보기':'핀 지정'),p.name+' 위치 보기','soft');
    return
   }
   const allowFix=!mode&&!!p.q;
   const pick=allowFix?'<details class="atlasPick" '+(!p.xy?'open':'')+'><summary>핀 위치 지정</summary><p>지도를 움직여 가운데 십자 표시를 목적지에 맞추거나 위도와 경도를 입력하세요.</p><div><input aria-label="위도와 경도" placeholder="34.05, -118.24" inputmode="text">'+ctrl('savepin','위치 저장','핀 위치 저장','soft')+'</div></details>':'';
   const destination=mode?points.at(-1).q:p.q;
   focus.innerHTML=intro+(p.note?'<div class="atlasNote">'+esc(p.note)+'</div>':'')+
    (mode?'<div class="atlasDirection"><b>출발</b><span>'+esc(points[0].q)+'</span><b>도착</b><span>'+esc(destination)+'</span></div>':'<div class="atlasAddress">'+esc(p.q)+'</div>')+
    '<div class="atlasActions">'+mapExternal(href,ic(mode?'route':'pin',17)+(mode?'Google 길찾기':'Google 지도'),'primary')+
    (way&&!mode?mapExternal(way,ic('route',16)+'길찾기','outline'):'')+
    '</div>'+
    '<div class="atlasCopy">'+ctrl('address',mode?'도착지 복사':'주소 복사',mode?'도착지 복사':'주소 복사','')+
    ctrl('url','링크 복사','지도 링크 복사','')+'<a class="textAct" target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">새 창 열기</a>'+'</div>'+
    '<div class="atlasFeedback" role="status"></div><textarea rows="2" hidden readonly aria-label="직접 복사할 내용"></textarea>'+pick;
   const editor=qr(focus,'details');
   scene.classList.toggle('picking',!!editor?.open);
   if(editor){
    editor.ontoggle=()=>{scene.classList.toggle('picking',editor.open);if(editor.open)syncCoords()};
    syncCoords()
   }
   qr(focus,'[data-geo="address"]').onclick=()=>copy(destination,'주소');
   qr(focus,'[data-geo="url"]').onclick=()=>copy(href,'링크');
  }
  async function copy(value,label){
   const feedback=qr(focus,'.atlasFeedback'),manual=qr(focus,'textarea');
   try{await navigator.clipboard.writeText(value);manual.hidden=true;feedback.textContent=label+' 복사 완료'}
   catch{manual.hidden=false;manual.value=value;manual.focus();manual.select();feedback.textContent='아래 내용을 길게 눌러 복사하세요.'}
  }
  function syncCoords(){
   const input=qr(focus,'details[open] input');
   if(input&&document.activeElement!==input)input.value=unproject(center).join(', ')
  }
  function choose(i,focusPin=true){
   selected=i;const p=points[i];
   if(!expanded&&day&&!opts.generic)selectedByDay.set(day,p.id);
   if(focusPin&&p.xy){
    z=Math.max(z,15);center=project(p.xy);
   }
   draw();actionArea()
  }
  function zoom(delta,x=w/2,y=h/2){
   const prior=canvasSize();z=clamp(z+delta,2,18);
   const change=1/prior-1/canvasSize();
   center=[center[0]+(x-w/2)*change,center[1]+(y-h/2)*change];draw();syncCoords()
  }
  function measure(){
   if(!scene.isConnected||!scene.clientWidth)return;
   if(w===scene.clientWidth&&h===scene.clientHeight)return;
   w=scene.clientWidth;h=scene.clientHeight;fit();
   if(opts.focus&&points[selected]?.xy){z=Math.max(15,z);center=project(points[selected].xy);draw()}
   syncCoords();
  }
  root.onclick=ev=>{
   const target=ev.target.closest('[data-geo]');if(!target)return;
   const cmd=target.dataset.geo;
   if(cmd==='close'){close();return}
   if(cmd==='expand'||cmd==='open'){open(points,{...opts,day,id:points[selected].id,index:selected,focus:cmd==='open'});return}
   if(cmd==='fit'){fit();syncCoords();return}
   if(cmd==='in'||cmd==='out'){zoom(cmd==='in'?1:-1);return}
   if(cmd==='savepin'){
    const value=parsePair(qr(focus,'input').value),p=points[selected];
    if(!value){qr(focus,'.atlasFeedback').textContent='위도, 경도를 숫자로 입력하세요.';return}
    if(opts.generic){close();opts.onSavePin?.(p,value);return}
    const pins={...data.mapPins,[normalize(p.q)]:value};data.mapPins=pins;
    close();record('지도에 위치를 저장했어요.');return
   }
   if(/^p\d+$/.test(cmd))choose(+cmd.slice(1));
  };
  const tracking=new Map();
  const gesture=()=>{
   const [a,b]=tracking.values();if(!a)return null;
   return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))}:{...a,dist:0}
  };
  function begin(){
   const g=gesture();moveStart=g&&{...g,center:[...center],z}
  }
  scene.onpointerdown=e=>{
   if(e.target.closest('a,button')||e.button!==0)return;
   scene.setPointerCapture(e.pointerId);
   tracking.set(e.pointerId,{x:e.clientX,y:e.clientY});begin()
  };
  scene.onpointermove=e=>{
   if(!tracking.has(e.pointerId)||!moveStart)return;
   tracking.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const a=gesture(),b=moveStart;
   z=clamp(b.z+(b.dist&&a.dist?Math.round(Math.log2(a.dist/b.dist)):0),2,18);
   center=[b.center[0]-(a.x-b.x)/canvasSize(),b.center[1]-(a.y-b.y)/canvasSize()];
   if(!drawId)drawId=requestAnimationFrame(()=>{drawId=0;draw();syncCoords()})
  };
  scene.onpointerup=scene.onpointercancel=scene.onlostpointercapture=e=>{tracking.delete(e.pointerId);begin()};
  scene.onwheel=e=>{if(!expanded&&!e.ctrlKey)return;e.preventDefault();const r=scene.getBoundingClientRect();zoom(e.deltaY<0?1:-1,e.clientX-r.left,e.clientY-r.top)};
  scene.onkeydown=e=>{
   if(e.target!==scene)return;
   if(e.key==='+'||e.key==='-'){zoom(e.key==='+'?1:-1);return}
   const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
   if(dir){e.preventDefault();center=center.map((x,i)=>x+dir[i]*50/canvasSize());draw();syncCoords()}
  };
  if(opts.index!==undefined&&points[opts.index])selected=opts.index;
  measure();actionArea();
  const observer=new ResizeObserver(measure);observer.observe(scene);
  return ()=>{cleaned=true;observer.disconnect();cancelAnimationFrame(drawId);root.onclick=null}
 }
 function close(){
  if(large)large();large=null;
  mapSheet.close();mapSheet.innerHTML='';
  if(!md.open)document.body.classList.remove('modalOn')
 }
 function open(points,opts={}){
  if(!points.length)return;
  if(large)large();
  mapSheet.innerHTML='<div class="atlasPanel atlasFull"></div>';
  mapSheet.setAttribute('aria-label',opts.title||(opts.mode?'구간 지도':opts.day?dayLabel(opts.day)+' 지도':'장소 지도'));
  if(!mapSheet.open)mapSheet.showModal();
  document.body.classList.add('modalOn');
  mapSheet.scrollTop=0;
  large=mount(mapSheet.firstElementChild,points,{...opts,expanded:true});
  qr(mapSheet,'[data-geo="close"]').focus({preventScroll:true})
 }
 function openLink(url,id){
  const u=new URL(url);if(u.origin!=='https://www.google.com'||!u.pathname.startsWith('/maps/'))return false;
  const params=u.searchParams,from=params.get('origin'),to=params.get('destination')||params.get('query');
  if(!to)return false;
  if(from&&from!==to){open([point(from),point(to)],{mode:params.get('travelmode')==='walking'?'walking':'driving',index:1,href:url});return true}
  const e=id&&byId(id);
  const day=e?e.day:activeDay;
  const points=day?daily(day):[],idx=points.findIndex(p=>id?p.id===id:p.q===to);
  if(idx>=0){open(points,{day,index:idx,focus:true});return true}
  open([point(to,e||{})],{focus:true});return true
 }
 function refresh(){
  if(current)current();current=null;
  const panel=$('#dailyMap');if(!panel)return;
  const points=daily(activeDay);
  if(!points.length){panel.hidden=true;return}
  const requested=first&&new URLSearchParams(location.search).get('stop');
  const deepLink=requested&&points.find(p=>p.id===requested);
  if(deepLink)selectedByDay.set(activeDay,deepLink.id);
  current=mount(panel,points,{day:activeDay,id:selectedByDay.get(activeDay),focus:!!deepLink})
 }
 return {refresh,openLink,close,daily,pairFor,parsePair,mount,open}
})();
