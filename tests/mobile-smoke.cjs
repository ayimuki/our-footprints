const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const ctx=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 await ctx.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const sample={format:'our-footprints-trip',version:1,trip:{name:'고베 테스트 여행',country:'일본',destination:'고베',start:'2027-02-20',end:'2027-02-23',timezone:'Asia/Tokyo'},entries:[{kind:'event',date:'2027-02-20',time:'10:00',name:'테스트 장소',category:'관광',address:'Kobe, Japan',latitude:34.69,longitude:135.19,hours:'10:00–18:00',website:'https://example.com',transport:'도보',duration:'15분'},{kind:'event',date:'2027-02-20',time:'10:00',name:'두 번째 장소',category:'맛집',latitude:34.68,longitude:135.18},{kind:'task',name:'여권',category:'서류'},{kind:'reservation',date:'2027-02-20',name:'테스트 항공편',category:'항공'}]};
 await p.goto('http://127.0.0.1:8765/#trips');await p.locator('#fpImport').click();await p.locator('#fpImportForm textarea').fill(JSON.stringify(sample));await p.locator('#fpImportForm button[type=submit],#fpImportForm button.primary').click();await p.locator('#fpImportConfirm').click();
 await p.locator('#fpDailyMap .atlasScene').waitFor({state:'visible'});
 assert.equal(await p.locator('#fpDailyMap .atlasDot').count(),2);
 await p.locator('#fpLocalClock').waitFor({state:'visible'});
 assert.match(await p.locator('#fpPage .warn').innerText(),/같은 시각/);
 await p.locator('.stop').filter({hasText:'테스트 장소'}).locator('button[id^=fpDetailAction]').click();
 assert.match(await p.locator('#modal').innerText(),/10:00–18:00/);
 await p.locator('#fpDetailEdit').click();await p.locator('#fpEntry [name=duration]').fill('20분');await p.locator('#fpEntry button.primary').click();
 await p.locator('.stop').filter({hasText:'테스트 장소'}).locator('button[id^=fpDetailAction]').click();assert.match(await p.locator('#modal').innerText(),/20분/);await p.locator('#fpDetailPin').click();
 await p.locator('#mapSheet .atlasScene').waitFor({state:'visible'});const details=p.locator('#mapSheet .atlasPick');await details.evaluate(x=>x.open=true);await p.locator('#mapSheet .atlasPick input').fill('34.7, 135.2');await p.locator('#mapSheet [data-geo=savepin]').click();
 await p.locator('.stop').filter({hasText:'테스트 장소'}).locator('button[id^=fpEditRow]').click();assert.equal(await p.locator('#fpEntry [name=coordinates]').inputValue(),'34.7, 135.2');await p.locator('#fpCancel').click();
 await p.locator('#fpNavtask').click();await p.locator('#fpDone0').click();assert.match(await p.locator('#fpPage .packtop').innerText(),/1개 준비 완료/);
 await p.locator('#fpNavreservation').click();assert.match(await p.locator('#fpPage').innerText(),/테스트 항공편/);
 await p.locator('#fpMore').click();await p.locator('#fpSettingsTrips').click();await p.locator('#modal button').filter({hasText:'LA & Las Vegas'}).click();await p.locator('#legacyTrip .hero').waitFor({state:'visible'});assert.match(await p.locator('#legacyTrip #city').innerText(),/Los Angeles|Las Vegas|Joshua Tree|Grand Canyon/);
 await p.reload();await p.locator('#legacyTrip .hero').waitFor({state:'visible'});
 const state=await p.evaluate(()=>JSON.parse(localStorage.getItem('family-west-2026-2')));assert.equal(state.extraTrips.length,1);assert.ok(state.events.length>0);assert.ok(state.extraTrips[0].entries.some(e=>e.name==='여권'&&e.done));assert.deepEqual(errors,[]);console.log('Mobile smoke test passed: import, map, metadata edit, pin, checklist, reservation, switch, persistence');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
