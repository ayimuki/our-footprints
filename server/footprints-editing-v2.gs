// Add as a NEW .gs file in the existing private Apps Script project. Keep old files. Run installFootprintsEditingV2 once.
// Install in the existing private Apps Script project. Do not change doPost or FAMILY_KEY.
function installFootprintsEditingV2(){
 const db=SpreadsheetApp.openById(DB_ID),sh=db.getSheetByName('ChatGPTInbox');
 if(!sh||sh.getRange(1,1,1,10).getValues()[0].join('|')!=='command_id|created_at|action|trip_id|base_revision|payload_json|status|result_revision|result_message|processed_at')throw Error('ChatGPTInbox header missing');
 const lock=LockService.getScriptLock();lock.waitLock(30000);
 try{
  const old=ScriptApp.getProjectTriggers().filter(t=>['processChatGPTInbox','processChatGPTInboxV2','refreshAllTripTables','refreshAllTripTablesV2','refreshFootprintsTables'].includes(t.getHandlerFunction()));
  const created=[];
  try{created.push(ScriptApp.newTrigger('processChatGPTInboxV2').timeBased().everyMinutes(1).create());created.push(ScriptApp.newTrigger('refreshAllTripTablesV2').timeBased().everyMinutes(1).create());}
  catch(e){for(const t of created)ScriptApp.deleteTrigger(t);throw e}
  for(const t of old)ScriptApp.deleteTrigger(t);
 }finally{lock.releaseLock()}
 processChatGPTInboxV2();refreshAllTripTablesV2();
}
function fpChatWriteStateV2(sheet,next,revision){
 const payload=JSON.stringify(next);if(payload.length>1000000)throw Error('DATA_TOO_LARGE');
 const at=new Date().toISOString(),rows=[];for(let i=0;i<payload.length;i+=30000)rows.push(['la-west-2026',revision,rows.length,'j:'+payload.slice(i,i+30000),at]);
 // Clear only uncommitted chunks for the next revision, never earlier history.
 const last=sheet.getLastRow();if(last>1){const keys=sheet.getRange(2,1,last-1,2).getValues();keys.forEach((r,i)=>{if(r[0]==='la-west-2026'&&Number(r[1])===revision)sheet.getRange(i+2,1,1,5).clearContent()});}
 const start=sheet.getLastRow()+1,required=start+rows.length-1;if(required>sheet.getMaxRows())sheet.insertRowsAfter(sheet.getMaxRows(),required-sheet.getMaxRows());
 sheet.getRange(start,1,rows.length,5).setValues(rows);SpreadsheetApp.flush();
 PropertiesService.getScriptProperties().setProperty('CURRENT_REVISION',String(revision));
}
function processChatGPTInboxV2(){
 const lock=LockService.getScriptLock();if(!lock.tryLock(15000))return;let changed=false;
 try{
  const db=SpreadsheetApp.openById(DB_ID),sh=db.getSheetByName('ChatGPTInbox'),stateSheet=db.getSheetByName('State');
  if(!sh||sh.getLastRow()<2)return;
  const rows=sh.getRange(2,1,sh.getLastRow()-1,10).getValues();let processed=0;
  for(let i=0;i<rows.length&&processed<10;i++){
   const r=rows[i];if(r[6]!=='PENDING'&&r[6]!=='PENDING_V2')continue;processed++;
   const at=new Date().toISOString(),id=String(r[0]),action=String(r[2]),tripId=String(r[3]);
   const finish=(status,rev,message)=>{sh.getRange(i+2,7,1,4).setValues([[status,rev??'',message,at]]);SpreadsheetApp.flush()};
   if(!/^[a-zA-Z0-9-]{8,60}$/.test(id)){finish('REJECTED','','INVALID_ID');continue}
   if(action==='ping'){finish('APPLIED','','READY');continue}
   const current=readState(stateSheet);if(!current.data){finish('REJECTED','','NO_STATE');continue}
   const receipts=Array.isArray(current.data.fpChatReceipts)?current.data.fpChatReceipts:[];
   const receipt=receipts.find(x=>x.id===id);
   if(receipt){finish('APPLIED',receipt.revision,'ALREADY_APPLIED');continue}
   if(!/^\d+$/.test(String(r[4]))||Number(r[4])!==current.revision){finish('REJECTED',current.revision,'REVISION_CONFLICT');continue}
   let next;
   try{const raw=String(r[5]);if(raw.length>45000)throw Error('PAYLOAD_TOO_LARGE');next=fpChatApplyV2(current.data,{id,action,tripId,at,payload:JSON.parse(raw)})}
   catch(e){finish('REJECTED',current.revision,/^[A-Z_]+$/.test(String(e.message))?String(e.message):'INVALID_PAYLOAD');continue}
   const revision=current.revision+1;next.fpChatReceipts=[...receipts,{id,revision}].slice(-100);
   if(JSON.stringify(next).length>1000000){finish('REJECTED',current.revision,'DATA_TOO_LARGE');continue}
   fpChatWriteStateV2(stateSheet,next,revision);changed=true;finish('APPLIED',revision,'OK');
  }
 }finally{lock.releaseLock()}
 if(changed&&typeof refreshAllTripTablesV2==='function')refreshAllTripTablesV2();
}
function fpChatApplyV2(state,cmd){
 const fail=m=>{throw Error(m)},own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
 const str=(x,n,req=false)=>{if(x==null&&!req)return '';if(typeof x!=='string'||x.trim().length>n||(req&&!x.trim()))fail('INVALID_TEXT');return x.trim()};
 const date=x=>{if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))fail('INVALID_DATE');const d=new Date(x+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==x)fail('INVALID_DATE');return x};
 const time=x=>{const s=str(x,5);if(s&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(s))fail('INVALID_TIME');return s};
 const tz=x=>{const s=str(x,80);if(s){try{new Intl.DateTimeFormat('en',{timeZone:s})}catch{fail('INVALID_TIMEZONE')}}return s};
 const cats={event:['관광','맛집','쇼핑','숙소','교통','공연','휴식','기타'],task:['서류','의류','전자기기','세면·건강','예약','기타'],reservation:['항공','숙소','교통','식당','투어·공연','기타'],expense:['식비','숙박','교통','쇼핑','관광','기타'],memory:['일기','사진','기타']};
 const lc={관광:'pin',맛집:'food',쇼핑:'bag',숙소:'bed',교통:'car',공연:'star',휴식:'coffee',기타:'star'};
 const id=cmd.id,p=cmd.payload,lt=cmd.tripId==='la-west-2026';
 if(!/^[a-zA-Z0-9-]{8,60}$/.test(id)||!obj(p))fail('INVALID_COMMAND');
 const next=JSON.parse(JSON.stringify(state)),extra=Array.isArray(next.extraTrips)?next.extraTrips:[],old=extra.find(t=>t.id===cmd.tripId&&!t.deleted);
 const bounds=lt?{start:'2026-12-23',end:'2026-12-31'}:old;
 function meta(t){const start=date(t.start),end=date(t.end);if(end<start||(Date.parse(end)-Date.parse(start))/86400000>369)fail('INVALID_TRIP_PERIOD');return {name:str(t.name,180,true),country:str(t.country,180,true),destination:str(t.destination,180),start,end,timezone:tz(t.timezone)}}
 function entry(e,t,eid){
  if(!obj(e)||!own(cats,e.kind))fail('INVALID_KIND');
  const category=str(e.category,80)||'기타';if(!cats[e.kind].includes(category))fail('INVALID_CATEGORY');
  const d=e.kind==='task'?'':date(e.date);if(e.kind!=='expense'&&d&&(d<t.start||d>t.end))fail('DATE_OUTSIDE_TRIP');
  if(e.done!=null&&typeof e.done!=='boolean')fail('INVALID_STATUS');
  const r={id:eid,kind:e.kind,name:str(e.name,180,true),category,date:d,time:e.kind==='event'?time(e.time):'',note:str(e.note,1500),reference:str(e.reference,800),done:e.done===true,amount:0,currency:''};
  if(e.kind==='event'){r.address=str(e.address,400);r.hours=str(e.hours,300);r.website=str(e.website,800);if(r.website&&!/^https:\/\/[a-z0-9.-]+(?::\d+)?(?:[/?#]|$)/i.test(r.website))fail('INVALID_WEBSITE');r.transport=str(e.transport,150);r.duration=str(e.duration,80);if(e.latitude!=null||e.longitude!=null){if(!Number.isFinite(e.latitude)||!Number.isFinite(e.longitude)||Math.abs(e.latitude)>=85||Math.abs(e.longitude)>180)fail('INVALID_COORDINATES');r.latitude=e.latitude;r.longitude=e.longitude}}
  if(e.kind==='expense'){r.payment=str(e.payment,20)||'미분류';if(!['카드','현금','기타','미분류'].includes(r.payment))fail('INVALID_PAYMENT');for(const k of ['link_id','link_name','link_type'])r[k]=str(e[k],180);if(r.link_type&&!['event','reservation'].includes(r.link_type))fail('INVALID_LINK');if(typeof e.amount!=='number'||!Number.isFinite(e.amount)||e.amount<0||e.amount>1e11)fail('INVALID_AMOUNT');r.amount=e.amount;r.currency=str(e.currency,3,true).toUpperCase();if(!/^[A-Z]{3}$/.test(r.currency))fail('INVALID_CURRENCY')}
  return r;
 }
 const rows=(v,t)=>{if(!Array.isArray(v)||v.length>100)fail('INVALID_ENTRIES');return v.map((e,i)=>entry(e,t,'chat-'+id+'-'+i))};
 function laAdd(r){
  if(r.kind==='event'){if(!r.time)fail('LA_TIME_REQUIRED');if(next.events.length>=1200)fail('LIMIT');next.events.push({id:r.id,key:'',day:Number(r.date.slice(-2)),name:r.name,cat:lc[r.category],time:r.time,addr:(r.address||r.reference).slice(0,400),note:r.note,travel:[r.transport,r.duration].filter(Boolean).join(' · ').slice(0,400),done:r.done,manual:true,from:''});if(Number.isFinite(r.latitude)){const q=(r.address||r.reference||r.name).trim().toLowerCase().replace(/\s+/g,' ');next.mapPins={...next.mapPins,[q]:[r.latitude,r.longitude]}}}
  else if(r.kind==='task'){if(next.tasks.length>=1200)fail('LIMIT');next.tasks.push({id:r.id,group:r.category,name:r.name,done:r.done})}
  else{next.journal=Array.isArray(next.journal)?next.journal:[];const day=r.date>=bounds.start&&r.date<=bounds.end?Number(r.date.slice(-2)):24;next.journal.push({...r,day})}
 }
 if(cmd.action==='create_trip'){
  if(cmd.tripId!=='chat-'+id||extra.some(t=>t.id===cmd.tripId))fail('DUPLICATE_OR_INVALID_TRIP');
  const t=meta(p);next.extraTrips=[...extra,{...t,id:cmd.tripId,entries:rows(p.entries||[],t),dayTitles:{},updatedAt:cmd.at}];
 }else{
  if(!lt&&!old)fail('TRIP_NOT_FOUND');
  if(cmd.action==='add_entries'){
   const rs=rows(p.entries,bounds);if(!rs.length)fail('EMPTY_ENTRIES');
   if(lt){for(const r of rs)laAdd(r)}else{if((old.entries||[]).length+rs.length>1200)fail('LIMIT');old.entries=[...(old.entries||[]),...rs];old.updatedAt=cmd.at}
  }else if(cmd.action==='update_trip'){
   if(lt){if(p.start!=null||p.end!=null)fail('LEGACY_PERIOD_PROTECTED');const m={...next.legacyTripMeta};for(const k of ['name','country','destination'])if(own(p,k))m[k]=str(p[k],180,k!=='destination');if(own(p,'timezone'))m.timezone=tz(p.timezone);next.legacyTripMeta=m}
   else{const m=meta({...old,...p});if((old.entries||[]).some(e=>e.kind!=='expense'&&e.date&&(e.date<m.start||e.date>m.end)))fail('EXISTING_RECORD_OUTSIDE_PERIOD');Object.assign(old,m,{updatedAt:cmd.at})}
  }else if(cmd.action==='update_entry'){
   if(!obj(p.patch)||typeof p.entry_id!=='string')fail('INVALID_PATCH');const q=p.patch;
   if(lt){
    const e=next.events.find(e=>e.id===p.entry_id),t=next.tasks.find(e=>e.id===p.entry_id),j=(next.journal||[]).find(e=>e.id===p.entry_id);
    if(e){if(Object.keys(q).some(k=>!['date','time','note','done','confirmed'].includes(k)))fail('LEGACY_SPECIAL_FIELD_PROTECTED');if(own(q,'date')){const d=date(q.date);if(d<bounds.start||d>bounds.end)fail('DATE_OUTSIDE_TRIP');e.day=Number(d.slice(-2))}if(own(q,'time')){e.time=time(q.time);if(!e.time)fail('LA_TIME_REQUIRED')}if(own(q,'note'))e.note=str(q.note,1500);for(const k of ['done','confirmed'])if(own(q,k)){if(typeof q[k]!=='boolean')fail('INVALID_STATUS');e[k]=q[k]}}
    else if(t){if(Object.keys(q).some(k=>!['name','category','done'].includes(k)))fail('INVALID_PATCH');if(own(q,'name'))t.name=str(q.name,180,true);if(own(q,'category'))t.group=str(q.category,180,true);if(own(q,'done')){if(typeof q.done!=='boolean')fail('INVALID_STATUS');t.done=q.done}}
    else if(j&&j.kind==='expense'){
     if(Object.keys(q).some(k=>!['name','category','date','amount','currency','payment','note','reference','link_id','link_name','link_type'].includes(k)))fail('INVALID_PATCH');
     const r=entry({...j,category:j.category||'기타',date:j.date||'2026-12-'+String(j.day).padStart(2,'0'),...q,kind:'expense'},bounds,j.id);
     Object.assign(j,r,{day:r.date>=bounds.start&&r.date<=bounds.end?Number(r.date.slice(-2)):j.day||24});
    }else fail('ENTRY_NOT_FOUND');
   }else{const i=(old.entries||[]).findIndex(e=>e.id===p.entry_id);if(i<0)fail('ENTRY_NOT_FOUND');const e=old.entries[i];if(own(q,'kind')&&q.kind!==e.kind)fail('KIND_PROTECTED');old.entries[i]={...e,...entry({...e,...q,kind:e.kind},old,e.id)};old.updatedAt=cmd.at}
  }else fail('INVALID_ACTION');
 }
 next.stamp=Date.now();return next;
}

function fpAllProjectionRowsV2(state,revision,at){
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
  const a=[tr,e.id,e.kind==='expense'?(e.date||d(e.day)):d(e.day)];
  if(e.kind==='expense'){add('Expenses',[...a,e.category||'기타',e.name||'',Number(e.amount)||0,e.currency||'',e.note||'',at,revision,false]);add('Settings',[tr,'expense:'+e.id,JSON.stringify({payment:e.payment||'미분류',link_id:e.link_id||'',link_name:e.link_name||'',link_type:e.link_type||''}),at,revision,false]);}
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
   else if(e.kind==='expense'){add('Expenses',[...a,e.category||'기타',e.name||'',Number(e.amount)||0,e.currency||'',e.note||'',at,revision,false]);add('Settings',[t.id,'expense:'+e.id,JSON.stringify({payment:e.payment||'미분류',link_id:e.link_id||'',link_name:e.link_name||'',link_type:e.link_type||''}),at,revision,false]);}
   else if(e.kind==='memory')add('Memories',[...a,e.name||'',e.note||'',e.reference||'',at,revision,false]);
  }
 }
 return out;
}
function refreshAllTripTablesV2(){
 const lock=LockService.getScriptLock();if(!lock.tryLock(20000))return;
 try{
  const db=SpreadsheetApp.openById(DB_ID),current=readState(db.getSheetByName('State'));if(!current.data)return;
  const props=PropertiesService.getScriptProperties(),marker='all-trips-v2:'+current.revision;
  if(props.getProperty('FP_ALL_PROJECTION')===marker)return;
  const at=new Date().toISOString(),rows=fpAllProjectionRowsV2(current.data,current.revision,at);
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
