'use strict';
// Shared markup: both the original itinerary and every new trip use these components.
const fpUI=(()=>{
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function nav(items,active){return items.map(x=>'<button type="button" '+x.attrs+' '+(x.key===active?'aria-current="page"':'')+'>'+x.icon+esc(x.label)+(x.pending?'<span class="dot"></span>':'')+'</button>').join('')}
 function dates(items){return '<div class="dates" aria-label="날짜 선택">'+items.map(x=>'<button type="button" '+x.attrs+' class="date '+(x.active?'active':'')+'" aria-pressed="'+!!x.active+'"><span>'+esc(x.weekday)+'</span><b>'+esc(x.label)+'</b>'+(x.pending?'<i></i>':'')+'</button>').join('')+'</div>'}
 function tick({done,attrs,label,icon}){return '<button class="tick '+(done?'done':'')+'" '+attrs+' aria-pressed="'+!!done+'" aria-label="'+esc(label)+'"><span>'+icon+'</span></button>'}
 function stop(x){return (x.leg||'')+'<div class="stop '+(x.done?'checked':'')+'"><time>'+esc(x.time)+'</time><span class="node"></span><article>'+x.photo+'<div class="stopText"><div class="cap"><b class="mobileTime">'+esc(x.time)+'</b><span class="label '+esc(x.categoryCode)+'">'+esc(x.category)+'</span>'+(x.badges||'')+'</div><button class="stopTitle" '+x.titleAttrs+'>'+esc(x.name)+'</button><p>'+esc(x.note)+'</p>'+(x.extra||'')+'<div class="cardActions">'+x.actions+'</div></div>'+x.tick+'</article></div>'}
 function progress({icon,done,total,title='전체 방문 기록'}){return '<section class="panel progress"><div class="panelhead"><h3>'+icon+esc(title)+'</h3><b>'+done+' / '+total+'</b></div><progress aria-label="'+esc(title)+'" value="'+done+'" max="'+Math.max(1,total)+'"></progress></section>'}
 function task({done,tick,title,edit}){return '<div class="task '+(done?'checked':'')+'">'+tick+title+edit+'</div>'}
 return {nav,dates,tick,stop,progress,task};
})();
if(typeof module!=='undefined')module.exports=fpUI;
