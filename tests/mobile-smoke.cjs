const {chromium}=require('playwright');
const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 const ctx=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 let remote={revision:0,data:null};
 const intercept=async r=>{const url=r.request().url();
 if(url.startsWith('https://script.google.com/macros/')){const q=r.request().postDataJSON();const reply=q.action==='load'?{ok:true,...remote}:q.action==='save'&&q.revision===remote.revision?(remote={revision:remote.revision+1,data:q.data},{ok:true,revision:remote.revision}):{ok:false,error:'CONFLICT'};return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(reply)})}
 if(url.endsWith('/covers/kobe.jpg'))return r.fulfill({status:200,contentType:'image/webp',body:fs.readFileSync('dist/sunset.webp')});
 return url.startsWith('http://127.0.0.1:8765/')?r.continue():r.abort()};
 await ctx.route('**/*',intercept);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 const sample={format:'our-footprints-trip',version:1,trip:{name:'고베 테스트 여행',country:'일본',destination:'고베',start:'2027-02-20',end:'2027-02-23',timezone:'Asia/Tokyo'},entries:[{kind:'event',date:'2027-02-20',time:'10:00',name:'테스트 장소',category:'관광',address:'Kobe, Japan',latitude:34.69,longitude:135.19,hours:'10:00–18:00',website:'https://example.com',transport:'도보',duration:'15분'},{kind:'event',date:'2027-02-20',time:'10:00',name:'두 번째 장소',category:'맛집',latitude:34.68,longitude:135.18},{kind:'task',name:'여권',category:'서류'},{kind:'reservation',date:'2027-02-20',name:'테스트 항공편',category:'항공'}]};
 await p.goto('http://127.0.0.1:8765/#trips');await p.locator('#fpLegacy').waitFor();
 assert.equal(await p.locator('#fpNew,#fpImport').count(),0);
 assert.match(await p.locator('#fpPage').innerText(),/ChatGPT에서 요청/);
 // Simulate a trip created by the private ChatGPT command queue, not a browser import.
 const fixture=await p.evaluate(s=>({...initial(),extraTrips:[{...s.trip,id:'chat-fixture-12345',entries:s.entries.map((e,i)=>({...e,id:'chat-fixture-'+i,done:false})),updatedAt:new Date().toISOString()}]}),sample);
 fixture.journal=[{id:'existing-krw-expense',kind:'expense',day:24,name:'기존 원화 경비',amount:2365100,currency:'KRW',note:'기존 데이터'}];remote={revision:1,data:fixture};
 await p.addInitScript(()=>sessionStorage.setItem('footprints-session-key-v1','mock-family-key-for-test-only-12345'));
 await p.reload();await p.locator('#fpOpen0').waitFor();await p.locator('#fpOpen0').click();
 await p.locator('#fpDailyMap .atlasScene').waitFor({state:'visible'});
 await p.locator('#fpPage .hero.hasPhoto').waitFor({state:'visible'});assert.match(await p.locator('#fpPage .hero').evaluate(e=>getComputedStyle(e).backgroundImage),/covers\/kobe.jpg/);
 assert.equal(await p.locator('#fpDailyMap .atlasDot').count(),2);
 await p.locator('#fpLocalClock').waitFor({state:'visible'});
 assert.match(await p.locator('#fpPage .warn').innerText(),/같은 시각/);
 await p.locator('.stop').filter({hasText:'테스트 장소'}).locator('button[id^=fpDetailAction]').click();
 assert.match(await p.locator('#modal').innerText(),/10:00–18:00/);
 await p.locator('#fpDetailEdit').click();await p.locator('#fpEntry [name=duration]').fill('20분');await p.locator('#fpEntry button.primary').click();
 await p.locator('.stop').filter({hasText:'테스트 장소'}).locator('button[id^=fpDetailAction]').click();assert.match(await p.locator('#modal').innerText(),/20분/);await p.locator('#fpDetailPin').click();
 await p.locator('#mapSheet .atlasScene').waitFor({state:'visible'});const details=p.locator('#mapSheet .atlasPick');await details.evaluate(x=>x.open=true);await p.locator('#mapSheet .atlasPick input').fill('34.7, 135.2');await p.locator('#mapSheet [data-geo=savepin]').click();
 await p.locator('.stop').filter({hasText:'테스트 장소'}).locator('button[id^=fpEditRow]').click();assert.equal(await p.locator('#fpEntry [name=coordinates]').inputValue(),'34.7, 135.2');await p.locator('#fpCancel').click();
 await p.locator('#fpNavexpense').click();await p.locator('[data-exp-cat="식비"]').click();await p.locator('#expForm [name=amount]').fill('1500');await p.locator('#expForm [name=name]').fill('테스트 점심');await p.locator('#expForm [name=link]').selectOption('event:chat-fixture-0');await p.locator('#expForm button.primary').click();await p.locator('.expRow').filter({hasText:'테스트 점심'}).waitFor();assert.match(await p.locator('.expRow').innerText(),/테스트 장소/);await p.locator('#expBudgetEdit').click();await p.locator('#expBudgetForm input').fill('10000');await p.locator('#expBudgetForm button.primary').click();assert.match(await p.locator('.expBudget').innerText(),/15%/);
 await p.locator('#fpNavtask').click();await p.locator('#fpDone0').click();assert.match(await p.locator('#fpPage .packtop').innerText(),/1개 준비 완료/);
 await p.locator('#fpNavreservation').click();assert.match(await p.locator('#fpPage').innerText(),/테스트 항공편/);
 await p.locator('#fpMore').click();assert.equal(await p.locator('#fpSettingsDelete').count(),0);await p.locator('#fpSettingsEdit').click();await p.locator('#fpMetaForm [name=name]').fill('고베 테스트 여행 수정');await p.locator('#fpMetaForm button.primary').click();await p.locator('#fpPage .hero h1').filter({hasText:'고베 테스트 여행 수정'}).waitFor();await p.locator('#fpMore').click();await p.locator('#fpSettingsTrips').click();assert.equal(await p.locator('#fpSwitchNew,#fpSwitchImport').count(),0);await p.locator('#modal button').filter({hasText:'LA & Las Vegas'}).click();await p.locator('#legacyTrip .hero').waitFor({state:'visible'});assert.match(await p.locator('#legacyTrip #city').innerText(),/Los Angeles|Las Vegas|Joshua Tree|Grand Canyon/);
 await p.reload();await p.locator('#legacyTrip .hero').waitFor({state:'visible'});
 const state=await p.evaluate(()=>JSON.parse(localStorage.getItem('family-west-2026-2')));assert.equal(state.extraTrips.length,1);assert.ok(state.events.length>0);assert.ok(state.extraTrips[0].entries.some(e=>e.name==='여권'&&e.done));assert.deepEqual(errors,[]);
 // LA uses the same wallet and retains its existing records.
 await p.locator('#legacyTrip #nav [data-a=journal]').click();await p.locator('#laExpenseRoot .expRow').filter({hasText:'기존 원화 경비'}).waitFor();assert.match(await p.locator('#laExpenseRoot .expHero').innerText(),/2,365,100/);assert.equal(await p.locator('#laExpenseRoot [data-exp-currency=ALL]').getAttribute('aria-pressed'),'true');await p.locator('#laExpenseRoot .expRow').filter({hasText:'기존 원화 경비'}).click();await p.locator('#expForm [name=date]').fill('2026-11-15');await p.locator('#expForm [name=category][value=교통]').evaluate(x=>x.click());await p.locator('#expForm [name=payment]').selectOption('카드');await p.locator('#expForm button.primary').click();await p.locator('#laExpenseRoot .expPhase').filter({hasText:'여행 전 결제'}).waitFor();assert.match(await p.locator('#laExpenseRoot .expRow').filter({hasText:'기존 원화 경비'}).innerText(),/교통 · 카드/);await p.locator('#laExpenseRoot #expAdd').click();await p.locator('#expForm [name=amount]').fill('12.5');await p.locator('#expForm [name=name]').fill('LA 테스트 경비');await p.locator('#expForm button.primary').click();await p.locator('#laExpenseRoot .expRow').filter({hasText:'LA 테스트 경비'}).waitFor();assert.match(await p.locator('#laExpenseRoot .expHero').innerText(),/12.50/);assert.match(await p.locator('#laExpenseRoot .expHero').innerText(),/2,365,100/);assert.equal(await p.locator('#laExpenseRoot .expRow').count(),2);await p.locator('#laExpenseRoot [data-exp-currency=KRW]').click();assert.equal(await p.locator('#laExpenseRoot .expRow').count(),1);await p.locator('#laExpenseRoot [data-exp-currency=ALL]').click();
 // Both the LA and generic trip editing controls remain available.
 await p.locator('#legacyTrip #more').click();assert.equal(await p.locator('#modal [data-a=fpImport]').count(),0);assert.equal(await p.locator('#modal [data-a=fpLegacyMeta]').count(),1);await p.locator('#modal [data-a=close]').click();
 await p.locator('#legacyTrip #nav [data-a=pack]').click();await p.locator('#legacyTrip [data-a=packadd]').click();
 await p.locator('#taskform [name=name]').fill('자동테스트 준비물');await p.locator('#taskform button.primary').click();
 await p.waitForFunction(()=>document.querySelector('#familySyncStatus')?.textContent.includes('동기화 완료'),{},{timeout:30000});
 assert.equal(remote.data.extraTrips.length,1);assert.ok(remote.data.tasks.some(x=>x.name==='자동테스트 준비물'));assert.ok(remote.data.journal.some(x=>x.name==='LA 테스트 경비'));assert.ok(remote.data.journal.some(x=>x.name==='기존 원화 경비'&&x.date==='2026-11-15'&&x.payment==='카드'&&x.category==='교통'));assert.ok(remote.data.extraTrips[0].entries.some(x=>x.name==='테스트 점심'&&x.link_id==='chat-fixture-0'));assert.ok(remote.revision>=2);
 const second=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,serviceWorkers:'block'});await second.route('**/*',intercept);const p2=await second.newPage();
 await p2.addInitScript(()=>sessionStorage.setItem('footprints-session-key-v1','mock-family-key-for-test-only-12345'));
 await p2.goto('http://127.0.0.1:8765/#trip/'+remote.data.extraTrips[0].id+'/event');
 await p2.locator('#fpDailyMap .atlasScene').waitFor({state:'visible'});await p2.locator('#fpPage .hero.hasPhoto').waitFor({state:'visible'});assert.match(await p2.locator('#fpPage .hero h1').innerText(),/고베 테스트 여행/);
 const downloaded=await p2.evaluate(()=>JSON.parse(localStorage.getItem('family-west-2026-2')));assert.ok(downloaded.extraTrips[0].entries.some(e=>e.kind==='task'&&e.done));assert.equal(downloaded.events.length,state.events.length);await second.close();
 console.log('Mobile smoke test passed: chat-created trip sync, no manual trip controls, LA packing add, images, map, edits and two-device sync');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
