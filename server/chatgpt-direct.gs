// Install in the existing private Apps Script project. Do not change doPost or FAMILY_KEY.
function installChatGPTDirect(){
 const db=SpreadsheetApp.openById(DB_ID),sh=db.getSheetByName('ChatGPTInbox');
 if(!sh||sh.getRange(1,1,1,10).getValues()[0].join('|')!=='command_id|created_at|action|trip_id|base_revision|payload_json|status|result_revision|result_message|processed_at')throw Error('ChatGPTInbox header missing');
 const old=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==='processChatGPTInbox');
 ScriptApp.newTrigger('processChatGPTInbox').timeBased().everyMinutes(1).create();
 for(const t of old)ScriptApp.deleteTrigger(t);
 processChatGPTInbox();
}
function fpChatWriteState(sheet,next,revision){
 const payload=JSON.stringify(next);if(payload.length>1000000)throw Error('DATA_TOO_LARGE');
 const at=new Date().toISOString(),rows=[];for(let i=0;i<payload.length;i+=30000)rows.push(['la-west-2026',revision,rows.length,'j:'+payload.slice(i,i+30000),at]);
 // Clear only uncommitted chunks for the next revision, never earlier history.
 const last=sheet.getLastRow();if(last>1){const keys=sheet.getRange(2,1,last-1,2).getValues();keys.forEach((r,i)=>{if(r[0]==='la-west-2026'&&Number(r[1])===revision)sheet.getRange(i+2,1,1,5).clearContent()});}
 const start=sheet.getLastRow()+1,required=start+rows.length-1;if(required>sheet.getMaxRows())sheet.insertRowsAfter(sheet.getMaxRows(),required-sheet.getMaxRows());
 sheet.getRange(start,1,rows.length,5).setValues(rows);SpreadsheetApp.flush();
 PropertiesService.getScriptProperties().setProperty('CURRENT_REVISION',String(revision));
}
function processChatGPTInbox(){
 const lock=LockService.getScriptLock();if(!lock.tryLock(15000))return;let changed=false;
 try{
  const db=SpreadsheetApp.openById(DB_ID),sh=db.getSheetByName('ChatGPTInbox'),stateSheet=db.getSheetByName('State');
  if(!sh||sh.getLastRow()<2)return;
  const rows=sh.getRange(2,1,sh.getLastRow()-1,10).getValues();let processed=0;
  for(let i=0;i<rows.length&&processed<10;i++){
   const r=rows[i];if(r[6]!=='PENDING')continue;processed++;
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
   try{const raw=String(r[5]);if(raw.length>45000)throw Error('PAYLOAD_TOO_LARGE');next=fpChatApply(current.data,{id,action,tripId,at,payload:JSON.parse(raw)})}
   catch(e){finish('REJECTED',current.revision,/^[A-Z_]+$/.test(String(e.message))?String(e.message):'INVALID_PAYLOAD');continue}
   const revision=current.revision+1;next.fpChatReceipts=[...receipts,{id,revision}].slice(-100);
   if(JSON.stringify(next).length>1000000){finish('REJECTED',current.revision,'DATA_TOO_LARGE');continue}
   fpChatWriteState(stateSheet,next,revision);changed=true;finish('APPLIED',revision,'OK');
  }
 }finally{lock.releaseLock()}
 if(changed&&typeof refreshAllTripTables==='function')refreshAllTripTables();
}
function fpChatApply(state,cmd){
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
  const d=e.kind==='task'?'':date(e.date);if(d&&(d<t.start||d>t.end))fail('DATE_OUTSIDE_TRIP');
  if(e.done!=null&&typeof e.done!=='boolean')fail('INVALID_STATUS');
  const r={id:eid,kind:e.kind,name:str(e.name,180,true),category,date:d,time:e.kind==='event'?time(e.time):'',note:str(e.note,1500),reference:str(e.reference,800),done:e.done===true,amount:0,currency:''};
  if(e.kind==='event'){r.address=str(e.address,400);r.hours=str(e.hours,300);r.website=str(e.website,800);if(r.website&&!/^https:\/\/[a-z0-9.-]+(?::\d+)?(?:[/?#]|$)/i.test(r.website))fail('INVALID_WEBSITE');r.transport=str(e.transport,150);r.duration=str(e.duration,80);if(e.latitude!=null||e.longitude!=null){if(!Number.isFinite(e.latitude)||!Number.isFinite(e.longitude)||Math.abs(e.latitude)>=85||Math.abs(e.longitude)>180)fail('INVALID_COORDINATES');r.latitude=e.latitude;r.longitude=e.longitude}}
  if(e.kind==='expense'){if(typeof e.amount!=='number'||!Number.isFinite(e.amount)||e.amount<0||e.amount>1e11)fail('INVALID_AMOUNT');r.amount=e.amount;r.currency=str(e.currency,3,true).toUpperCase();if(!/^[A-Z]{3}$/.test(r.currency))fail('INVALID_CURRENCY')}
  return r;
 }
 const rows=(v,t)=>{if(!Array.isArray(v)||v.length>100)fail('INVALID_ENTRIES');return v.map((e,i)=>entry(e,t,'chat-'+id+'-'+i))};
 function laAdd(r){
  if(r.kind==='event'){if(!r.time)fail('LA_TIME_REQUIRED');if(next.events.length>=1200)fail('LIMIT');next.events.push({id:r.id,key:'',day:Number(r.date.slice(-2)),name:r.name,cat:lc[r.category],time:r.time,addr:(r.address||r.reference).slice(0,400),note:r.note,travel:[r.transport,r.duration].filter(Boolean).join(' · ').slice(0,400),done:r.done,manual:true,from:''});if(Number.isFinite(r.latitude)){const q=(r.address||r.reference||r.name).trim().toLowerCase().replace(/\s+/g,' ');next.mapPins={...next.mapPins,[q]:[r.latitude,r.longitude]}}}
  else if(r.kind==='task'){if(next.tasks.length>=1200)fail('LIMIT');next.tasks.push({id:r.id,group:r.category,name:r.name,done:r.done})}
  else{next.journal=Array.isArray(next.journal)?next.journal:[];next.journal.push({id:r.id,kind:r.kind,day:Number(r.date.slice(-2)),name:r.name,category:r.category,amount:r.amount,currency:r.currency,reference:r.reference,note:r.note})}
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
   else{const m=meta({...old,...p});if((old.entries||[]).some(e=>e.date&&(e.date<m.start||e.date>m.end)))fail('EXISTING_RECORD_OUTSIDE_PERIOD');Object.assign(old,m,{updatedAt:cmd.at})}
  }else if(cmd.action==='update_entry'){
   if(!obj(p.patch)||typeof p.entry_id!=='string')fail('INVALID_PATCH');const q=p.patch;
   if(lt){
    const e=next.events.find(e=>e.id===p.entry_id),t=next.tasks.find(e=>e.id===p.entry_id);
    if(e){if(Object.keys(q).some(k=>!['date','time','note','done','confirmed'].includes(k)))fail('LEGACY_SPECIAL_FIELD_PROTECTED');if(own(q,'date')){const d=date(q.date);if(d<bounds.start||d>bounds.end)fail('DATE_OUTSIDE_TRIP');e.day=Number(d.slice(-2))}if(own(q,'time')){e.time=time(q.time);if(!e.time)fail('LA_TIME_REQUIRED')}if(own(q,'note'))e.note=str(q.note,1500);for(const k of ['done','confirmed'])if(own(q,k)){if(typeof q[k]!=='boolean')fail('INVALID_STATUS');e[k]=q[k]}}
    else if(t){if(Object.keys(q).some(k=>!['name','category','done'].includes(k)))fail('INVALID_PATCH');if(own(q,'name'))t.name=str(q.name,180,true);if(own(q,'category'))t.group=str(q.category,180,true);if(own(q,'done')){if(typeof q.done!=='boolean')fail('INVALID_STATUS');t.done=q.done}}
    else fail('ENTRY_NOT_FOUND');
   }else{const i=(old.entries||[]).findIndex(e=>e.id===p.entry_id);if(i<0)fail('ENTRY_NOT_FOUND');const e=old.entries[i];if(own(q,'kind')&&q.kind!==e.kind)fail('KIND_PROTECTED');old.entries[i]={...e,...entry({...e,...q,kind:e.kind},old,e.id)};old.updatedAt=cmd.at}
  }else fail('INVALID_ACTION');
 }
 next.stamp=Date.now();return next;
}
