// Add this file to the existing private Our Footprints Apps Script project.
// Requires its existing DB_ID and readState(sheet). No change to doPost or FAMILY_KEY.
function installAllTripProjection(){
 refreshAllTripTables();
 const lock=LockService.getScriptLock();lock.waitLock(30000);
 try{
  const old=ScriptApp.getProjectTriggers().filter(t=>['refreshFootprintsTables','refreshAllTripTables'].includes(t.getHandlerFunction()));
  ScriptApp.newTrigger('refreshAllTripTables').timeBased().everyMinutes(1).create();
  for(const t of old)ScriptApp.deleteTrigger(t);
 }finally{lock.releaseLock()}
 refreshAllTripTables();
}
function fpAllProjectionRows(state,revision,at){
 const out={Trips:[],Itinerary:[],Checklist:[],Reservations:[],Expenses:[],Memories:[],MapPins:[],Settings:[]};
 const add=(sheet,row)=>out[sheet].push(row);
 const d=n=>Number(n)>=23&&Number(n)<=31?'2026-12-'+String(n).padStart(2,'0'):'';
 const tr='la-west-2026',m=state.legacyTripMeta||{};
 add('Trips',[tr,m.name||'LA & Las Vegas 2026',m.country||'USA','2026-12-24','2026-12-31','',at,revision,false]);
 for(const e of state.events||[]){
  add('Itinerary',[tr,e.id,d(e.day),e.time||'',e.name||'',e.cat||'',e.addr||'',e.note||'',e.travel||'',!!e.done,e.confirmed??'',at,revision,false]);
  if(['center','villa','disney','tour','ka','show','sphere','night27','lvhotel'].includes(e.key)||['center','villa','night27'].includes(e.id)){
   add('Reservations',[tr,'event:'+e.id,e.id,d(e.day),e.name||'',e.confirmed===true?'confirmed':'unknown','','','','',e.note||'',at,revision,false]);
  }
 }
 for(const [id,name,obj,day] of [['hotel:la','LA 숙소',state.hotel,24],['hotel:lv','Las Vegas 숙소',state.vegas,28]])if(obj?.name)add('Reservations',[tr,id,'',d(day),obj.name,obj.confirmed===true?'confirmed':'unknown','','','','',obj.addr||'',at,revision,false]);
 for(const e of state.tasks||[])add('Checklist',[tr,e.id,e.group||'',e.name||'',!!e.done,at,revision,false]);
 for(const e of state.journal||[]){
  const a=[tr,e.id,d(e.day)];
  if(e.kind==='expense')add('Expenses',[...a,e.category||'기타',e.name||'',Number(e.amount)||0,e.currency||'',e.note||'',at,revision,false]);
  else if(e.kind==='reservation')add('Reservations',[tr,'journal:'+e.id,'',d(e.day),e.name||'','unknown',e.reference||'','','','',e.note||'',at,revision,false]);
  else if(e.kind==='memory')add('Memories',[...a,e.name||'',e.note||'',e.reference||'',at,revision,false]);
 }
 for(const [q,xy] of Object.entries(state.mapPins||{}))if(Array.isArray(xy)&&xy.length===2&&xy.every(Number.isFinite))add('MapPins',[tr,q,q,xy[0],xy[1],at,revision,false]);
 for(const [k,v] of Object.entries(state))if(!['events','tasks','journal','mapPins','extraTrips'].includes(k)){const value=JSON.stringify(v);if(value&&value.length<45000)add('Settings',[tr,k,value,at,revision,false])}
 for(const t of state.extraTrips||[]){
  if(!t||typeof t.id!=='string'||t.id===tr)continue;
  add('Trips',[t.id,t.name||'',t.country||'',t.start||'',t.end||'',t.cover_url||'',at,revision,!!t.deleted]);
  if(t.deleted)continue;
  for(const [k,v] of Object.entries(t))if(!['id','name','country','start','end','cover_url','entries','deleted'].includes(k)){const value=JSON.stringify(v);if(value&&value.length<45000)add('Settings',[t.id,k,value,at,revision,false])}
  for(const e of t.entries||[]){
   if(!e||!e.id)continue;const a=[t.id,e.id,e.date||''];
   if(e.kind==='event'){
    add('Itinerary',[...a,e.time||'',e.name||'',e.category||'',e.address||e.reference||'',e.note||'',[e.transport,e.duration].filter(Boolean).join(' · '),!!e.done,e.confirmed??'',at,revision,false]);
    if(Number.isFinite(e.latitude)&&Number.isFinite(e.longitude))add('MapPins',[t.id,e.id,e.address||e.reference||e.name||'',e.latitude,e.longitude,at,revision,false]);
    const details={hours:e.hours||'',website:e.website||'',transport:e.transport||'',duration:e.duration||''};
    if(Object.values(details).some(Boolean))add('Settings',[t.id,'event:'+e.id,JSON.stringify(details),at,revision,false]);
   }else if(e.kind==='task')add('Checklist',[t.id,e.id,e.category||'',e.name||'',!!e.done,at,revision,false]);
   else if(e.kind==='reservation')add('Reservations',[t.id,e.id,e.event_id||'',e.date||'',e.name||'',e.done?'confirmed':'unknown',e.reference||'',e.amount||'',e.currency||'',e.voucher_url||'',e.note||'',at,revision,false]);
   else if(e.kind==='expense')add('Expenses',[...a,e.category||'',e.name||'',Number(e.amount)||0,e.currency||'',e.note||'',at,revision,false]);
   else if(e.kind==='memory')add('Memories',[...a,e.name||'',e.note||'',e.reference||'',at,revision,false]);
  }
 }
 return out;
}
function refreshAllTripTables(){
 const lock=LockService.getScriptLock();if(!lock.tryLock(20000))return;
 try{
  const db=SpreadsheetApp.openById(DB_ID),current=readState(db.getSheetByName('State'));if(!current.data)return;
  const props=PropertiesService.getScriptProperties(),marker='all-trips-v1:'+current.revision;
  if(props.getProperty('FP_ALL_PROJECTION')===marker)return;
  const at=new Date().toISOString(),rows=fpAllProjectionRows(current.data,current.revision,at);
  const widths={Trips:9,Itinerary:14,Checklist:8,Reservations:14,Expenses:11,Memories:9,MapPins:8,Settings:6};
  const headers={Trips:['trip_id','name'],Itinerary:['trip_id','event_id'],Checklist:['trip_id','task_id'],Reservations:['trip_id','reservation_id'],Expenses:['trip_id','expense_id'],Memories:['trip_id','memory_id'],MapPins:['trip_id','pin_id'],Settings:['trip_id','key']};
  const plans=[];
  for(const [name,expected] of Object.entries(widths)){
   const sh=db.getSheetByName(name);if(!sh)throw Error('Missing sheet '+name);
   const head=sh.getRange(1,1,1,expected).getValues()[0];
   if(head[0]!==headers[name][0]||head[1]!==headers[name][1]||head[expected-1]!=='deleted')throw Error('Invalid headers '+name);
   const previous=sh.getLastRow()>1?sh.getRange(2,1,sh.getLastRow()-1,expected).getValues():[];
   const key=r=>JSON.stringify(name==='Trips'?[String(r[0])]:[String(r[0]),String(r[1])]);
   const fresh=new Map();for(const r of rows[name]){if(r.length!==expected)throw Error('Invalid row '+name);fresh.set(key(r),r)}
   const managed=new Set(rows.Trips.map(r=>String(r[0])));
   const merged=previous.map(r=>{const k=key(r);if(fresh.has(k)){const next=fresh.get(k);fresh.delete(k);return next}
    if(managed.has(String(r[0]))){const next=r.slice();next[expected-3]=at;next[expected-2]=current.revision;next[expected-1]=true;return next}return r});
   merged.push(...fresh.values());
   plans.push({sh,width:expected,rows:merged});
  }
  // State remains the authoritative snapshot. Projection can be retried after any interrupted write.
  for(const p of plans){
   if(!p.rows.length)continue;const needed=p.rows.length+1;
   if(needed>p.sh.getMaxRows())p.sh.insertRowsAfter(p.sh.getMaxRows(),needed-p.sh.getMaxRows());
   const safe=p.rows.map(r=>r.map(v=>typeof v==='string'&&/^[=+\-@]/.test(v)?"'"+v:v??''));
   p.sh.getRange(2,1,safe.length,p.width).setValues(safe);
  }
  const log=db.getSheetByName('SyncLog');
  if(log){if(log.getLastRow()>=log.getMaxRows())log.insertRowsAfter(log.getMaxRows(),100);log.appendRow(['all-trips','all-trips-'+current.revision,'projection','snapshot',0,current.revision,at,'PROJECTED'])}
  SpreadsheetApp.flush();props.setProperty('FP_ALL_PROJECTION',marker);
 }finally{lock.releaseLock()}
}
if(typeof module!=='undefined')module.exports={fpAllProjectionRows};
