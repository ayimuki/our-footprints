'use strict';
// The API URL is public routing information. The family key is never in source or URL.
(()=>{
const ENDPOINT='https://script.google.com/macros/s/AKfycbwpiwAJsz4q_QGUuqSE-V9Pdeof-T0TLB1cxLuqAMsSFjy13WRPkEeBQSMcPNqMMxyDkQ/exec';
const META='footprints-sync-v1',SESSION='footprints-session-key-v1';
let secret='',base=null,busy=false,remote=null,timer=null,paused=false,epoch=0,status='연결 안 됨';
const DEVICE='footprints-device-key-v1';
 function forgetKey(){try{localStorage.removeItem(DEVICE)}catch{}try{sessionStorage.removeItem(SESSION)}catch{}}
 function rememberKey(){if(!secret)return;try{localStorage.setItem(DEVICE,secret);sessionStorage.removeItem(SESSION)}catch{}}
 try{secret=localStorage.getItem(DEVICE)||sessionStorage.getItem(SESSION)||''}catch{try{secret=sessionStorage.getItem(SESSION)||''}catch{}}
 try{const m=JSON.parse(localStorage.getItem(META)||'null');if(m&&Number.isSafeInteger(m.revision)&&valid(m.data))base={...m,data:updateLaVegasBookings(m.data)}}catch{}
const same=(a,b)=>JSON.stringify({...a,stamp:0})===JSON.stringify({...b,stamp:0});
const dirty=()=>!base||!same(data,base.data);
const pristine=()=>!blocked&&!base&&same(data,initial());
const summary=d=>{const trips=(Array.isArray(d.extraTrips)?d.extraTrips:[]).filter(t=>t&&!t.deleted);const extra=trips.flatMap(t=>Array.isArray(t.entries)?t.entries:[]);const tasks=[...d.tasks,...extra.filter(e=>e.kind==='task')];const expenses=[...(d.journal||[]),...extra].filter(e=>e.kind==='expense');return (trips.length+1)+'개 여행 · 경비 '+expenses.length+'건 · 일정 '+(d.events.length+extra.filter(e=>e.kind==='event').length)+'개 · 준비물 '+tasks.filter(t=>t.done).length+'/'+tasks.length+' 완료'};
const setStatus=s=>{status=s;const el=$('#familySyncStatus');if(el)el.textContent='가족 동기화: '+s;const home=document.querySelector('#fpSyncStatus');if(home)home.textContent='가족 동기화: '+s;const el2=$('#syncMessage');if(el2)el2.textContent=s};
function persistBase(revision,snapshot){base={revision,data:structuredClone(snapshot)};try{localStorage.setItem(META,JSON.stringify(base));return true}catch{setStatus('동기화 기준 저장 실패 · 백업 필요');return false}}
function download(snapshot,name){const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)}
async function api(action,extra={}){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),25000);
 try{
  const response=await fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action,key:secret,...extra}),credentials:'omit',redirect:'follow',cache:'no-store',signal:controller.signal});
  if(!response.ok)throw Error('HTTP '+response.status);
  const r=await response.json();
  if(!r.ok)throw Error(r.error||'API_ERROR');
  if(!Number.isSafeInteger(r.revision)||r.revision<0)throw Error('INVALID_REVISION');
  if(action==='load'&&r.data!==null&&!valid(r.data))throw Error('INVALID_REMOTE_DATA');
  if(action==='load'&&((r.revision===0)!==(r.data===null)))throw Error('INVALID_REMOTE_STATE');
  if(action==='load'&&r.data)updateLaVegasBookings(r.data);
  return r;
 }finally{clearTimeout(timeout)}
}
function failure(e){
 const msg=String(e.message||'');
 if(msg==='UNAUTHORIZED'){secret='';forgetKey();paused=true;setStatus('비밀번호 오류 · 다시 연결')}
 else if(msg==='CONFLICT'){paused=true;setStatus('동시 수정 감지 · 설정에서 비교 필요')}
 else if(msg==='NOT_CONFIGURED'){paused=true;setStatus('서버 FAMILY_KEY 설정 필요')}
 else setStatus('연결 실패 · 로컬 기록 유지');
}
function installRemote(r){
 // A remote replacement is permitted only on a clean baseline or explicit choice.
 const old=structuredClone(data);
 try{localStorage.setItem(key,JSON.stringify(r.data))}catch{setStatus('로컬 저장 실패 · 원격본 적용하지 않음');return false}
 data=structuredClone(r.data);saved=true;blocked=false;undo=null;
 try{localStorage.setItem(META+'-previous',JSON.stringify(old))}catch{}
 persistBase(r.revision,data);remote=null;paused=false;render();setStatus('동기화 완료 · v'+r.revision+' · '+summary(data));return true
}
async function sync(){
 if(!secret||busy||paused||blocked||!navigator.onLine)return;
 if(md.open||mapSheet.open)return;
 busy=true;const run=epoch;
 try{
  setStatus('확인 중…');const r=await api('load');if(run!==epoch)return;
  rememberKey();remote=r;
  if(!base){
   if(r.data&&same(data,r.data)){persistBase(r.revision,data);remote=null;setStatus('동기화 완료 · v'+r.revision)}
   else if(r.data&&pristine()){installRemote(r)}
   else{paused=true;setStatus(r.data?'최초 연결 · 기록 선택 필요':'최초 연결 · 업로드 승인 필요')}
   return
  }
  if(r.revision!==base.revision){
   if(r.data&&same(data,r.data)){persistBase(r.revision,data);remote=null;setStatus('동기화 완료 · v'+r.revision);return}
   if(dirty()||md.open||mapSheet.open||!r.data){paused=true;setStatus('새 서버 기록 · 비교 필요');return}
   installRemote(r);return
  }
  if(!dirty()){remote=null;setStatus('동기화 완료 · v'+r.revision);return}
  const snapshot=structuredClone(data);
  const result=await api('save',{revision:r.revision,data:snapshot});if(run!==epoch)return;
  persistBase(result.revision,snapshot);remote=null;setStatus(dirty()?'변경사항 대기 중':'동기화 완료 · v'+result.revision);
 }catch(e){if(run===epoch)failure(e)}finally{busy=false;if(secret&&!paused&&dirty()&&status==='변경사항 대기 중')changed()}
}
function changed(){if(!secret)return;clearTimeout(timer);if(!paused){setStatus('로컬 저장 완료 · 동기화 대기');timer=setTimeout(sync,900)}}
async function inspect(){
 if(busy||!secret)return;busy=true;const run=epoch;
 try{setStatus('서버 확인 중…');const r=await api('load');if(run!==epoch)return;rememberKey();remote=r;
 if(r.data&&same(data,r.data)){persistBase(r.revision,data);remote=null;paused=false;setStatus('동기화 완료 · v'+r.revision)}
 else if(r.data&&!blocked&&(pristine()||(base&&!dirty()))){installRemote(r)}
 else if(base&&r.revision===base.revision){paused=false;setStatus('연결됨 · 변경사항 확인 대기')}
 else{paused=true;setStatus(r.data?'서버와 기기 기록 선택 필요':'서버가 비어 있음 · 최초 업로드 필요')}
 }catch(e){if(run===epoch)failure(e)}finally{busy=false;if($('#syncForm'))open()}
}
function open(){
 show('가족 동기화','<p class="meta">Google 스프레드시트는 비공개입니다. 인증에 성공한 가족 키는 이 브라우저에 저장되어 다음 접속 시 자동 연결됩니다. 개인 기기에서만 사용하세요. 주소나 GitHub에는 저장하지 않으며 연결 해제 시 삭제됩니다.</p><p id="syncMessage" role="status">'+esc(status)+'</p><form id="syncForm"><label>가족 전용 비밀번호<input type="password" name="familyKey" minlength="24" autocomplete="current-password" placeholder="'+(secret?'연결 중 · 변경 시 입력':'가족 키 입력')+'"></label><button class="primary wide">연결 / 서버 확인</button></form><div class="settings"><button id="syncCheck" type="button" class="outline">서버 기록 확인</button><button id="syncLocalBackup" type="button" class="outline">이 기기 기록 백업</button><button id="syncDisconnect" type="button" class="outline">연결 해제</button></div>'+(remote&&paused?'<section class="line"><b>기록 선택</b><p>서버 버전 '+remote.revision+' · '+(remote.data?esc(summary(remote.data)):'저장된 기록 없음')+'</p><p>이 기기: '+esc(summary(data))+'</p><p>기존 수정 기록은 자동으로 덮어쓰지 않습니다.</p>'+(remote.data?'<button id="syncPull" type="button" class="primary wide">서버 기록을 이 기기에 적용</button><button id="syncRemoteBackup" type="button" class="outline wide">서버 기록 백업</button>':'')+'<button id="syncPush" type="button" class="outline wide">이 기기 기록을 서버에 저장</button>'+'</section>':''));
 $('#syncForm').onsubmit=e=>{e.preventDefault();if(busy)return;const val=new FormData(e.target).get('familyKey').trim();if(val){forgetKey();secret=val;epoch++;paused=false;}if(!secret){setStatus('비밀번호를 입력하세요');return}inspect()};
 $('#syncCheck').onclick=()=>{if(secret)inspect();else setStatus('비밀번호를 입력하세요')};
 $('#syncLocalBackup').onclick=()=>download(data,'Our-Footprints-local.json');
 $('#syncDisconnect').onclick=()=>{epoch++;secret='';remote=null;paused=false;clearTimeout(timer);forgetKey();setStatus('연결 해제 · 로컬 기록 유지');open()};
 if($('#syncRemoteBackup'))$('#syncRemoteBackup').onclick=()=>download(remote.data,'Our-Footprints-server-v'+remote.revision+'.json');
 if($('#syncPull'))$('#syncPull').onclick=()=>{if(busy||!remote?.data)return;if(!confirm('현재 기기 기록이 서버 기록으로 바뀝니다. 백업을 내려받았나요?'))return;const r=remote;closeModal();installRemote(r)};
 if($('#syncPush'))$('#syncPush').onclick=async()=>{if(busy||!remote||!secret||blocked)return;if(!confirm('현재 기기 기록으로 서버의 새 버전을 저장할까요? 다른 기기의 변경은 이번 버전에 포함되지 않을 수 있습니다.'))return;busy=true;const run=epoch,snapshot=structuredClone(data),revision=remote.revision;try{const r=await api('save',{revision,data:snapshot});if(run!==epoch)return;persistBase(r.revision,snapshot);remote=null;paused=false;setStatus('동기화 완료 · v'+r.revision)}catch(e){if(run===epoch){remote=null;failure(e)}}finally{busy=false;if($('#syncForm'))open()}};
}
window.familySync={changed,open};
setInterval(sync,15000);window.addEventListener('online',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
if(secret){setStatus('연결 확인 대기');setTimeout(sync,500)}
})();
