/* home with wallets, add/edit sheet, transfers, undo, filters, backup */
var xf={q:'',w:'',c:''},xs={},xlast=null,xut=0,WT=['cash','ewallet','bank','other'];
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-cash" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="12" cy="12" r="2.5"/></symbol><symbol id="i-ewallet" viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></symbol><symbol id="i-bank" viewBox="0 0 24 24"><path d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></symbol><symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol><symbol id="i-in" viewBox="0 0 24 24"><path d="M12 5v10M8 11l4 4 4-4M5 19h14"/></symbol><symbol id="i-swap" viewBox="0 0 24 24"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></symbol></svg><div id="xs" class="shade" hidden></div><div id="xu" class="undo" hidden></div>');
function wby(id){return S.wal.filter(function(w){return w.id===id})[0]}
function wn(id){var w=wby(id);return w?w.name:''}
function wic(w){return I(WT.indexOf(w.type)>-1&&w.type!=='other'?w.type:'other')}
function wbal(w){var b=+w.open||0;S.exp.forEach(function(e){if(e.w===w.id)b+=e.type==='i'?+e.amt:-e.amt});
 Object.keys(S.months).forEach(function(k){var m=S.months[k];if(m.received&&m.aw===w.id)b+=+m.allowance||0});
 S.tr.forEach(function(t){if(t.to===w.id)b+=+t.amt;if(t.from===w.id)b-=+t.amt});S.adj.forEach(function(a){if(a.w===w.id)b+=+a.amt});return b}
function wsp(w){return sum(inMonth(allSp().filter(function(e){return e.w===w.id}),ym))}
function wopts(sel,none){return(none?'<option value="">no wallet</option>':'')+S.wal.map(function(w){return'<option value="'+w.id+'"'+(w.id===sel?' selected':'')+'>'+esc(w.name)+'</option>'}).join('')}
function fab(){return'<button class="fab" data-x="fab" aria-label="add entry">'+I('plus')+'</button>'}
function xitems(){var r=[];allSp().forEach(function(e){r.push({k:'e',id:e.id,date:e.date,amt:+e.amt,note:e.note,cat:e.cat||'other',w:e.w||''})});
 S.exp.filter(function(e){return e.type==='i'}).forEach(function(e){r.push({k:'i',id:e.id,date:e.date,amt:+e.amt,note:e.note||'income',cat:'',w:e.w||''})});
 S.tr.forEach(function(t){r.push({k:'t',id:t.id,date:t.date,amt:+t.amt,note:'transfer',cat:'',w:t.from,w2:t.to})});
 return inMonth(r,ym).sort(function(a,b){return a.date<b.date?1:-1})}
function xrow(r){var nm=r.k==='t'?wn(r.w)+' to '+wn(r.w2):(r.note||'spent');
 return'<button class="it rw" data-x="edit" data-id="'+r.id+'"><span><span class="ic">'+(r.k==='e'?ic(r.cat):I(r.k==='i'?'in':'swap'))+'</span>'+esc(nm)+'<div class="sub">'+r.date+(r.k!=='t'&&r.w?', '+esc(wn(r.w)):'')+'</div></span><span class="num">'+(r.k==='i'?'+':r.k==='e'?'-':'')+money(r.amt)+'</span></button>'}
function viewHome(){var m=S.months[ym]||blank(),al=+m.allowance||0,sp=sum(inMonth(allSp(),ym)),t=0,d=new Date(),cur=ym===ymOf(d),dim=new Date(+ym.slice(0,4),+ym.slice(5),0).getDate(),dl=cur?dim-d.getDate()+1:dim,
 inc=sum(inMonth(S.exp.filter(function(e){return e.type==='i'}),ym))+(m.received?al:0),left=al-sp,rc=xitems().slice(0,5);
 S.wal.forEach(function(w){t+=wbal(w)});
 return nav()+hero(S.wal.length?'ok':'none','all wallets',t,S.wal.length?(al?(left>=0?money(left)+' left this month.':'over by '+money(-left)+'.'):'set this month\'s allowance below.'):'add your first wallet to start.')+
 '<div class="lbl">wallets</div><div class="wg">'+S.wal.map(function(w){return'<div class="w" role="button" tabindex="0" data-x="wal" data-id="'+w.id+'"><div class="wh">'+wic(w)+'<span>'+esc(w.name)+'</span></div><div class="big num">'+money(wbal(w))+'</div><div class="sub">spent '+money(wsp(w))+' this month</div><button class="ghost fx" data-x="fix" data-id="'+w.id+'">fix balance</button></div>'}).join('')+'<button class="w add" data-x="addw">'+I('plus')+'add wallet</button></div>'+
 '<div class="card"><b>allowance this month</b><div class="fields"><div><div class="lbl">amount</div><input type="number" inputmode="decimal" id="hAl" value="'+(al||'')+'" placeholder="0"></div>'+
 (m.received?'<div><div class="lbl">received into</div><div class="num">'+esc(wn(m.aw)||'no wallet')+'</div></div>':'<div><div class="lbl">into wallet</div><select id="hAw">'+wopts('',1)+'</select></div>')+'</div>'+
 '<div class="btns"><button data-x="recv">'+(m.received?'undo received':'mark received')+'</button></div>'+
 (al?'<div class="bar"><i style="width:'+Math.min(100,Math.round(sp/al*100))+'%"></i></div><div class="sub">spent '+money(sp)+' of '+money(al)+(left>0?', about '+money(left/dl)+' a day left':'')+'</div>':'')+
 '<div class="two"><div><div class="lbl">income</div><div class="num">+'+money(inc)+'</div></div><div><div class="lbl">expenses</div><div class="num">-'+money(sp)+'</div></div></div></div>'+
 '<div class="card"><div class="row"><b>recent</b><button class="ghost" data-act="tab" data-id="expenses">see all</button></div>'+(rc.map(xrow).join('')||'<div class="empty">nothing yet. tap the + button.</div>')+'</div>'+fab()}
function xfilter(){return'<div class="card"><div class="fields"><div><div class="lbl">search</div><input type="search" id="xq" value="'+esc(xf.q)+'" placeholder="note or category"></div><div><div class="lbl">wallet</div><select id="xfw"><option value="">all</option>'+wopts(xf.w)+'</select></div><div><div class="lbl">category</div><select id="xfc"><option value="">all</option>'+XC.map(function(c){return'<option'+(c===xf.c?' selected':'')+'>'+c+'</option>'}).join('')+'</select></div></div></div>'}
function xlist(){var q=xf.q.toLowerCase(),r=xitems().filter(function(i){return(!xf.w||i.w===xf.w||i.w2===xf.w)&&(!xf.c||i.cat===xf.c)&&(!q||(i.note+' '+i.cat+' '+wn(i.w)).toLowerCase().indexOf(q)>-1)});
 return'<div class="card"><div class="lbl">'+I('expenses')+'this month, '+r.length+' entries</div>'+(r.slice(0,60).map(xrow).join('')||'<div class="empty">nothing here.</div>')+'</div>'}
VIEWS.spend=viewHome;
var pv=VIEWS.profile;VIEWS.profile=function(){return pv()+'<div class="card"><b>'+I('download')+'backup</b><div class="sub">saves everything in one file. restoring replaces what is on this phone.</div><div class="btns"><button data-x="bk">save backup</button><button data-x="rs">restore from file</button></div><input type="file" id="xRest" accept=".json,application/json" hidden></div>'};
function xfind(id){var r=null;S.exp.concat(S.tr).forEach(function(e){if(e.id===id)r=e});Object.keys(S.months).forEach(function(k){S.months[k].spends.forEach(function(e){if(e.id===id)r=e})});return r}
function xrm(id){var r=null,k;if(!id)return r;
 S.exp=S.exp.filter(function(e){if(e.id===id){r={k:'exp',it:e};return false}return true});
 S.tr=S.tr.filter(function(e){if(e.id===id){r={k:'tr',it:e};return false}return true});
 for(k in S.months)S.months[k].spends=S.months[k].spends.filter(function(e){if(e.id===id){r={k:'sp',it:e,m:k};return false}return true});return r}
function xnote(msg,undo){var e=document.getElementById('xu');e.innerHTML='<span>'+esc(msg)+'</span>'+(undo?'<button data-x="undo">undo</button>':'');e.hidden=false;clearTimeout(xut);xut=setTimeout(function(){e.hidden=true},7000)}
function xclose(){var e=document.getElementById('xs');e.hidden=true;e.innerHTML='';xs={}}
function xshow(){var s=xs,v=s.v||{},it=s.item||{},t=s.t,h,w=t==='fix'?wby(s.id):null,e=document.getElementById('xs');
 if(t==='w'||t==='fix'){
  h='<b>'+(w?'fix balance':'add wallet')+'</b><div class="lbl">name</div><input id="sN" value="'+esc(w?w.name:'')+'" placeholder="gcash, cash, my bank">'+
  (w?'':'<div class="lbl">type</div><div class="chips">'+WT.map(function(k){return'<button class="chip'+(k===s.wt?' sel':'')+'" data-x="wtype" data-id="'+k+'">'+I(k==='other'?'other':k)+k+'</button>'}).join('')+'</div>')+
  '<div class="lbl">'+(w?'what is really in it now':'what is in it now')+'</div><input type="number" inputmode="decimal" id="sA" value="'+(w?wbal(w):'')+'" placeholder="0">'+
  '<div class="btns"><button class="sel" data-x="ssave">save</button><button data-x="sclose">cancel</button>'+(w&&!S.exp.some(function(x){return x.w===w.id})&&!S.tr.some(function(x){return x.from===w.id||x.to===w.id})&&!S.adj.some(function(x){return x.w===w.id})?'<button data-x="wdel">delete wallet</button>':'')+'</div>'
 }else{
  h='<div class="chips">'+[['e','expense'],['i','income'],['t','transfer']].map(function(k){return'<button class="chip'+(t===k[0]?' sel':'')+'" data-x="stype" data-id="'+k[0]+'">'+k[1]+'</button>'}).join('')+'</div>'+
  '<div class="fields"><div><div class="lbl">amount</div><input type="number" inputmode="decimal" id="sA" value="'+(v.a!=null?v.a:(it.amt||''))+'" placeholder="0"></div><div><div class="lbl">date</div><input type="date" id="sD" value="'+(v.d||it.date||dstr(new Date()))+'"></div></div>'+
  (t==='t'?'<div class="fields"><div><div class="lbl">from</div><select id="sW">'+wopts(v.w||it.from)+'</select></div><div><div class="lbl">to</div><select id="sW2">'+wopts(v.w2||it.to)+'</select></div></div>':'<div class="lbl">wallet</div><select id="sW">'+wopts(v.w!=null?v.w:it.w,1)+'</select>')+
  (t==='e'?'<div class="lbl">category</div><div class="chips">'+['auto'].concat(XC).map(function(c){return'<button class="chip'+((c==='auto'?'':c)===xsel?' sel':'')+'" data-x="cat" data-id="'+c+'">'+I(c)+c+'</button>'}).join('')+'</div>':'')+
  '<div class="lbl">note</div><input type="text" id="sN" value="'+esc(v.n!=null?v.n:(it.note||''))+'" placeholder="what for">'+
  '<div class="btns"><button class="sel" data-x="ssave">save</button><button data-x="sclose">cancel</button>'+(s.id?'<button data-x="sdel">delete</button>':'')+'</div>'}
 e.hidden=false;e.innerHTML='<div class="pnl">'+h+'</div>'}
function xsave(){var t=xs.t,n=parseFloat(val('sA')),nt=val('sN'),d=val('sD')||dstr(new Date()),w;
 if(t==='w'){if(!nt)return false;S.wal.push({id:uid(),name:nt,type:xs.wt||'cash',open:isNaN(n)?0:n})}
 else if(t==='fix'){w=wby(xs.id);if(nt)w.name=nt;if(!isNaN(n)&&Math.abs(n-wbal(w))>0.004)S.adj.push({id:uid(),date:dstr(new Date()),w:w.id,amt:n-wbal(w)})}
 else if(t==='t'){var f=val('sW'),to=val('sW2');if(!f||!to||f===to||!(n>0))return false;xrm(xs.id);S.tr.push({id:xs.id||uid(),date:d,amt:n,from:f,to:to,note:nt})}
 else{if(!(n>0))return false;xrm(xs.id);S.exp.push({id:xs.id||uid(),amt:n,date:d,cat:t==='e'?(xsel||xcat(nt)):'',note:nt,type:t,w:val('sW'),src:'m'})}
 return true}
document.addEventListener('click',function(e){
 if(e.target.id==='xs'){xclose();return}
 var b=e.target.closest('[data-x]');if(!b)return;var a=b.dataset.x,id=b.dataset.id,m,r;
 if(a==='fab'){xs={t:'e'};xsel='';xshow();return}
 if(a==='addw'){xs={t:'w',wt:'cash'};xshow();return}
 if(a==='fix'){xs={t:'fix',id:id};xshow();return}
 if(a==='wal'){xf.w=id;tab='expenses';render();window.scrollTo(0,0);return}
 if(a==='stype'){xs.v={a:val('sA'),d:val('sD'),n:val('sN'),w:val('sW'),w2:val('sW2')};xs.t=id;xshow();return}
 if(a==='wtype'){xs.wt=id;document.querySelectorAll('[data-x=wtype]').forEach(function(c){c.classList.toggle('sel',c.dataset.id===id)});return}
 if(a==='sclose'){xclose();return}
 if(a==='edit'){r=xfind(id);if(!r)return;xs={t:r.from?'t':r.type==='i'?'i':'e',id:id,item:r};xsel=r.cat||'';xshow();return}
 if(a==='ssave'){if(!xsave())return;xclose()}
 else if(a==='sdel'){xlast=xrm(xs.id);xclose();xnote('deleted',1)}
 else if(a==='wdel'){S.wal=S.wal.filter(function(w){return w.id!==xs.id});if(xf.w===xs.id)xf.w='';xclose()}
 else if(a==='undo'){r=xlast;if(!r)return;if(r.k==='exp')S.exp.push(r.it);else if(r.k==='tr')S.tr.push(r.it);else if(r.k==='sp')S.months[r.m].spends.push(r.it);else if(r.k==='sv')S.saves=S.saves.filter(function(x){return x.id!==r.it});else if(r.k==='all')S=norm(JSON.parse(r.it));xlast=null;document.getElementById('xu').hidden=true}
 else if(a==='recv'){m=S.months[ym]||(S.months[ym]=blank());if(m.received){m.received=false;m.aw=''}else{m.allowance=parseFloat(val('hAl'))||m.allowance;if(!(m.allowance>0))return;m.aw=val('hAw');m.received=true}}
 else if(a==='bk'){var l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));l.download='allowance-diary-backup-'+dstr(new Date())+'.json';document.body.appendChild(l);l.click();l.remove();return}
 else if(a==='rs'){document.getElementById('xRest').click();return}
 else return;
 persist();render()});
document.addEventListener('change',function(e){var t=e.target,r;
 if(t.id==='hAl'){var m=S.months[ym]||(S.months[ym]=blank());m.allowance=parseFloat(t.value)||0;persist()}
 else if(t.id==='xq'||t.id==='xfw'||t.id==='xfc'){xf.q=val('xq');xf.w=val('xfw');xf.c=val('xfc');render()}
 else if(t.id==='xRest'&&t.files[0]){r=new FileReader();r.onload=function(){try{var o=JSON.parse(String(r.result));if(!o||typeof o!=='object'||!o.months)throw 0;xlast={k:'all',it:JSON.stringify(S)};S=norm(o);persist();render();xnote('restored',1)}catch(x){xnote('that file is not a backup')}};r.readAsText(t.files[0]);t.value=''}});
var xtt=0,_r=render;
function xtipHide(){var e=document.getElementById('xt');clearTimeout(xtt);if(e){e.classList.remove('on');setTimeout(function(){e.remove()},300)}}
function xtip(){if(S.tip||authOpen||tab!=='spend'||!document.querySelector('.fab'))return;S.tip=1;persist();
 var e=document.createElement('div');e.id='xt';e.className='tip';e.setAttribute('role','status');e.innerHTML='spent something? tap <b>+</b> to write it down.<small>tap anywhere to close</small>';
 document.body.appendChild(e);requestAnimationFrame(function(){e.classList.add('on')});xtt=setTimeout(xtipHide,8000)}
render=function(){_r.apply(this,arguments);xtip()};
document.addEventListener('click',function(){if(document.getElementById('xt'))xtipHide()},true);
render();
