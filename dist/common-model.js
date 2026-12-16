'use strict';
// Canonical read model; LA source records remain intact, including special booking keys.
const fpModel=(()=>{
 const LEGACY='la-west-2026';
 const eventCats={plane:'교통',bed:'숙소',food:'맛집',pin:'관광',bag:'쇼핑',coffee:'휴식',museum:'관광',car:'교통',star:'기타'};
 const date=d=>Number(d)>=23&&Number(d)<=31?'2026-12-'+String(d).padStart(2,'0'):'';
 const day=d=>/^2026-12-(2[3-9]|3[01])$/.test(d||'')?Number(d.slice(-2)):0;
 function legacyTrip(state,lookup={},pins={}){
  const meta=state.legacyTripMeta||{};
  const entries=(state.events||[]).map(e=>{const p=lookup[e.key]||{},xy=pins[e.id];return {id:e.id,kind:'event',date:date(e.day),time:e.time||'',name:e.name,category:eventCats[e.cat]||'기타',reference:e.addr||'',address:e.addr||'',note:e.note||'',hours:p.hours||'',website:p.site||'',transport:e.travel||'',done:!!e.done,confirmed:e.confirmed,legacyKey:e.key||'',...(Array.isArray(xy)?{latitude:xy[0],longitude:xy[1]}:{})}});
  for(const t of state.tasks||[])entries.push({id:t.id,kind:'task',name:t.name,category:t.group,date:'',done:!!t.done});
  for(const r of state.journal||[])entries.push({...r,id:'journal-'+r.id,legacyJournalId:r.id,date:date(r.day),category:r.category||'기타'});
  return {id:LEGACY,name:'LA & Las Vegas 2026',country:'미국',destination:'Los Angeles',timezone:'America/Los_Angeles',...meta,start:'2026-12-24',end:'2026-12-31',dayTitles:Object.fromEntries((state.titles||[]).map((t,i)=>[date(i+23),t])),entries};
 }
 function catalog(state,lookup,pins){return [legacyTrip(state,lookup,pins),...(Array.isArray(state.extraTrips)?state.extraTrips:[]).filter(t=>t&&!t.deleted)];}
 function eventDateValid(t,d){return typeof d==='string'&&d>=t.start&&d<=t.end;}
 function byDate(t,kind,d){return (t.entries||[]).filter(e=>e.kind===kind&&(!d||e.date===d)).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||String(a.time||'').localeCompare(String(b.time||''))||String(a.id||'').localeCompare(String(b.id||'')));}
 function mapPair(e){return Number.isFinite(e.latitude)&&Number.isFinite(e.longitude)&&Math.abs(e.latitude)<85&&Math.abs(e.longitude)<=180?[e.latitude,e.longitude]:null;}
 function replaceEntry(t,row){if(!row.id)throw Error('Missing record ID');if(row.kind!=='task'&&!eventDateValid(t,row.date))throw Error('Date outside trip');return {...t,entries:[...(t.entries||[]).filter(e=>e.id!==row.id),row]};}
 return {LEGACY,legacyTrip,catalog,eventDateValid,byDate,mapPair,replaceEntry,date,day};
})();
if(typeof module!=='undefined')module.exports=fpModel;
