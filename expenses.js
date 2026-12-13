/* expenses: add, csv import, auto categories, donut, subscriptions, streak, badges, csv export */
var IC_OK=['food','transport','bills','shopping','school','fun','health','other'],xsel='',XSP='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-home" viewBox="0 0 24 24"><path d=\'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z\'/></symbol><symbol id="i-expenses" viewBox="0 0 24 24"><path d=\'M6 3h12v18l-3-2-3 2-3-2-3 2z\'/><path d=\'M9 8h6M9 12h6\'/></symbol><symbol id="i-limits" viewBox="0 0 24 24"><circle cx=\'12\' cy=\'12\' r=\'8\'/><circle cx=\'12\' cy=\'12\' r=\'3.5\'/></symbol><symbol id="i-vault" viewBox="0 0 24 24"><path d=\'M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18\'/></symbol><symbol id="i-days" viewBox="0 0 24 24"><rect x=\'4\' y=\'5\' width=\'16\' height=\'15\' rx=\'2\'/><path d=\'M4 10h16M8 3v4M16 3v4\'/></symbol><symbol id="i-list" viewBox="0 0 24 24"><path d=\'M3 5h2l2 10h10l2-8H7\'/><circle cx=\'10\' cy=\'19\' r=\'1.3\'/><circle cx=\'17\' cy=\'19\' r=\'1.3\'/></symbol><symbol id="i-profile" viewBox="0 0 24 24"><circle cx=\'12\' cy=\'8\' r=\'4\'/><path d=\'M5 20c1-4 4-6 7-6s6 2 7 6\'/></symbol><symbol id="i-food" viewBox="0 0 24 24"><path d=\'M4 12h16a8 8 0 0 1-16 0z\'/><path d=\'M9 4c0 2 2 2 2 4M14 4c0 2 2 2 2 4\'/></symbol><symbol id="i-transport" viewBox="0 0 24 24"><rect x=\'4\' y=\'4\' width=\'16\' height=\'13\' rx=\'3\'/><path d=\'M4 11h16M7 17v3M17 17v3\'/><circle cx=\'8\' cy=\'14\' r=\'.6\'/><circle cx=\'16\' cy=\'14\' r=\'.6\'/></symbol><symbol id="i-bills" viewBox="0 0 24 24"><path d=\'M13 3 5 13h6l-1 8 8-11h-6z\'/></symbol><symbol id="i-shopping" viewBox="0 0 24 24"><path d=\'M5 8h14l-1 12H6z\'/><path d=\'M9 8V6a3 3 0 0 1 6 0v2\'/></symbol><symbol id="i-school" viewBox="0 0 24 24"><path d=\'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z\'/><path d=\'M8 7h7\'/></symbol><symbol id="i-fun" viewBox="0 0 24 24"><rect x=\'3\' y=\'8\' width=\'18\' height=\'9\' rx=\'4.5\'/><path d=\'M8 10.5v4M6 12.5h4\'/><circle cx=\'16\' cy=\'11.5\' r=\'.8\'/><circle cx=\'18\' cy=\'13.5\' r=\'.8\'/></symbol><symbol id="i-health" viewBox="0 0 24 24"><rect x=\'9\' y=\'3\' width=\'6\' height=\'18\' rx=\'2\'/><rect x=\'3\' y=\'9\' width=\'18\' height=\'6\' rx=\'2\'/></symbol><symbol id="i-other" viewBox="0 0 24 24"><circle cx=\'6\' cy=\'12\' r=\'1.3\'/><circle cx=\'12\' cy=\'12\' r=\'1.3\'/><circle cx=\'18\' cy=\'12\' r=\'1.3\'/></symbol><symbol id="i-auto" viewBox="0 0 24 24"><path d=\'M12 3v5M12 16v5M3 12h5M16 12h5M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18\'/></symbol><symbol id="i-pencil" viewBox="0 0 24 24"><path d=\'M4 20l1-5L16 4l4 4L9 19z\'/></symbol><symbol id="i-donut" viewBox="0 0 24 24"><circle cx=\'12\' cy=\'12\' r=\'8\'/><path d=\'M12 4v8h8\'/></symbol><symbol id="i-repeat" viewBox="0 0 24 24"><path d=\'M17 4l3 3-3 3M4 12V10a3 3 0 0 1 3-3h13M7 20l-3-3 3-3M20 12v2a3 3 0 0 1-3 3H4\'/></symbol><symbol id="i-flame" viewBox="0 0 24 24"><path d=\'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z\'/></symbol><symbol id="i-download" viewBox="0 0 24 24"><path d=\'M12 4v10M8 10l4 4 4-4M5 19h14\'/></symbol></svg>';
function I(n){return'<svg class="i" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
function ic(c){return I(c==='auto'||IC_OK.indexOf(c)>-1?c:'other')}
var XC=['food','transport','bills','shopping','school','fun','health','other'],xmsg='';
var XR=[['food',/jollibee|mcdo|mcdonald|kfc|chowking|greenwich|starbucks|coffee|cafe|milk ?tea|resto|food|grocery|supermarket|7-?eleven|ministop|lawson|bakery|pizza|burger|snack|canteen/],
['transport',/grab|angkas|jeep|\bbus\b|mrt|lrt|beep|fuel|petron|shell|caltex|\bgas\b|toll|taxi|fare|parking/],
['bills',/meralco|water|globe|smart|pldt|converge|internet|\bload\b|electric|rent|bill|dito/],
['shopping',/shopee|lazada|zalora|mall|uniqlo|watsons|store|shop|amazon/],
['school',/tuition|school|book|print|xerox|ballpen|notebook|project|uniform|exam/],
['fun',/netflix|spotify|youtube|disney|hbo|steam|game|mobile legends|roblox|movie|cinema|concert|arcade|prime video/],
['health',/pharmacy|mercury|clinic|hospital|doctor|dental|medicine|vitamin|gym/]];
function xcat(t){t=(t||'').toLowerCase();for(var i=0;i<XR.length;i++)if(XR[i][1].test(t))return XR[i][0];return'other'}
function xcsv(t){var r=[],w=[],c='',q=0,i,h,l=t.split('\n')[0],dl=l.split(';').length>l.split(',').length?';':',';
for(i=0;i<t.length;i++){h=t[i];
 if(q){if(h==='"'){if(t[i+1]==='"'){c+='"';i++}else q=0}else c+=h}
 else if(h==='"')q=1;else if(h===dl){w.push(c);c=''}
 else if(h==='\n'||h==='\r'){if(h==='\r'&&t[i+1]==='\n')i++;w.push(c);c='';if(w.some(function(x){return x.trim()}))r.push(w);w=[]}
 else c+=h}
w.push(c);if(w.some(function(x){return x.trim()}))r.push(w);return r}
function xnum(s){s=String(s||'').trim();var n=parseFloat(s.replace(/[^0-9.]/g,''));return isNaN(n)?0:(/^\(.*\)$|^-/.test(s)?-n:n)}
function xdate(s){s=String(s||'').trim();var m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/);
 if(m)return m[1]+'-'+pad(+m[2])+'-'+pad(+m[3]);
 m=s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/);
 if(m){var a=+m[1],b=+m[2],y=+m[3],mo=a,d=b;if(y<100)y+=2000;if(a>12){d=a;mo=b}return mo>12?'':y+'-'+pad(mo)+'-'+pad(d)}
 var z=new Date(s);return isNaN(z)?'':dstr(z)}
function ximport(txt){var R=xcsv(txt),h=-1,i,c={};
 for(i=0;i<Math.min(R.length,15);i++)if(R[i].length>1&&R[i].some(function(x){return/date/i.test(x)})){h=i;break}
 if(h<0)return'no date column found';
 R[h].forEach(function(x,j){x=x.toLowerCase();
  if(c.d==null&&/date/.test(x))c.d=j;else if(c.t==null&&/desc|detail|memo|narr|partic|payee|merchant|note|ref/.test(x))c.t=j;
  else if(c.db==null&&/debit|withdraw|paid out|money out/.test(x))c.db=j;else if(c.cr==null&&/credit|deposit|paid in|money in/.test(x))c.cr=j;
  else if(c.a==null&&/amount|value/.test(x))c.a=j});
 if(c.a==null&&c.db==null)return'no amount column found';
 var rows=R.slice(h+1),neg=c.a!=null&&rows.some(function(r){return xnum(r[c.a])<0}),add=0,skip=0,have={};
 S.exp.forEach(function(e){have[e.date+'|'+e.amt+'|'+e.note]=1});
 rows.forEach(function(r){var d=xdate(r[c.d]),a=c.db!=null?Math.abs(xnum(r[c.db])):xnum(r[c.a]);
  if(c.db==null)a=neg?(a<0?-a:0):Math.abs(a);
  var n=(r[c.t]||'').trim(),k=d+'|'+a+'|'+n;
  if(!d||!(a>0)||have[k]){skip++;return}have[k]=1;
  S.exp.push({id:uid(),amt:a,date:d,cat:xcat(n),note:n,src:'csv'});add++});
 return add+' imported, '+skip+' skipped'}
function xkey(n){return(n||'').toLowerCase().replace(/[0-9#*_\-\/.,]+/g,' ').replace(/\b(pos|debit|purchase|payment|online|card|ref|txn)\b/g,' ').trim().split(/\s+/).slice(0,2).join(' ')}
function xsubs(){var g={},o=[];allSp().forEach(function(e){var k=xkey(e.note);if(k.length>2)(g[k]=g[k]||[]).push(e)});
 Object.keys(g).forEach(function(k){var a=g[k].slice().sort(function(x,y){return x.date<y.date?-1:1}),n=a.length;if(n<2)return;
  var am=a.map(function(e){return+e.amt}).sort(function(x,y){return x-y}),md=am[Math.floor(n/2)];
  if(!am.every(function(x){return Math.abs(x-md)<=md*.15}))return;
  var gp=[],i;for(i=1;i<n;i++)gp.push((new Date(a[i].date+'T12:00:00')-new Date(a[i-1].date+'T12:00:00'))/864e5);
  gp.sort(function(x,y){return x-y});var m=gp[Math.floor(gp.length/2)],ev=m>=26&&m<=35?'monthly':(m>=6&&m<=8&&n>=3?'weekly':'');
  if(!ev)return;var last=a[n-1].date;
  o.push({k:k,name:a[n-1].note,amt:md,ev:ev,next:dstr(new Date(new Date(last+'T12:00:00').getTime()+m*864e5)),mo:ev==='weekly'?md*4.33:md})});
 return o}
function xstreak(){var s={},d=new Date(),n=0;allSp().forEach(function(e){s[e.date]=1});S.nos.forEach(function(x){s[x]=1});
 if(!s[dstr(d)])d.setDate(d.getDate()-1);while(s[dstr(d)]){n++;d.setDate(d.getDate()-1)}return n}
var XCOL=['var(--d1)','var(--d2)','var(--d3)','var(--d4)','var(--d5)','var(--d6)'];
function xdonut(a){var by={},t=0,C=2*Math.PI*40,o=0,sv='',lg='';
 a.forEach(function(s){var c=s.cat||'other';by[c]=(by[c]||0)+(+s.amt||0);t+=+s.amt||0});if(!t)return'';
 Object.keys(by).sort(function(x,y){return by[y]-by[x]}).forEach(function(k,i){var l=by[k]/t*C,col=XCOL[i%6];
  sv+='<circle cx="60" cy="60" r="40" fill="none" style="stroke:'+col+'" stroke-width="16" stroke-dasharray="'+l+' '+(C-l)+'" stroke-dashoffset="'+(-o)+'"/>';o+=l;
  lg+='<div class="it"><span><i class="sw" style="background:'+col+'"></i>'+esc(k)+'</span><span class="num">'+money(by[k])+' ('+Math.round(by[k]/t*100)+'%)</span></div>'});
 return'<div class="dn"><svg viewBox="0 0 120 120"><g transform="rotate(-90 60 60)">'+sv+'</g></svg></div>'+lg}
function viewExp(){var all=allSp(),ms=inMonth(all,ym),tot=sum(ms),sb=xsubs().filter(function(s){return S.subs[s.k]!=='no'}),st=xstreak(),sv=sum(S.saves)+sum(S.piggy),h,sm=0;
 var bd=[['first note',all.length>0],['importer',S.exp.some(function(e){return e.src==='csv'})],['7-day streak',st>=7],['sub spotter',Object.keys(S.subs).length>0],['saved ₱1,000',sv>=1000]];
 h=nav()+hero(tot>0?'ok':'none','spent in '+monthName(),tot,tot>0?'every peso noted.':'nothing logged yet.')+
 '<div class="card"><b>'+I('pencil')+'add expense</b><div class="fields"><div><div class="lbl">amount</div><input type="number" inputmode="decimal" id="xAmt" placeholder="0"></div><div><div class="lbl">date</div><input type="date" id="xDate" value="'+dstr(new Date())+'"></div><div><div class="lbl">note</div><input type="text" id="xNote" placeholder="what for"></div></div><div class="lbl">category</div><div class="chips">'+['auto'].concat(XC).map(function(c){return'<button class="chip'+((c==='auto'?'':c)===xsel?' sel':'')+'" data-x="cat" data-id="'+c+'">'+I(c)+c+'</button>'}).join('')+'</div><div class="btns"><button data-x="add">+ add</button></div></div>'+
 '<div class="card"><div class="lbl">'+I('donut')+'by category</div>'+(xdonut(ms)||'<div class="empty">nothing this month.</div>')+'</div>'+
 '<div class="card"><b>'+I('repeat')+'looks like subscriptions</b>'+(sb.length?sb.map(function(s){sm+=s.mo;var r=S.subs[s.k]==='keep';
  return'<div class="it"><span>'+esc(s.name)+'<span class="tag">'+s.ev+'</span><div class="sub">next about '+s.next+'</div></span><span class="num">'+money(s.amt)+'</span></div><div class="btns">'+(r?'<button data-x="unrev" data-id="'+esc(s.k)+'">kept ✓ undo</button>':'<button data-x="keep" data-id="'+esc(s.k)+'">keep</button><button data-x="no" data-id="'+esc(s.k)+'">not one</button>')+'</div>'}).join('')+'<div class="sub">about '+money(sm)+' a month</div>':'<div class="empty">none found yet. they show up after 2 similar payments.</div>')+'</div>'+
 '<div class="card"><div class="row"><b><span class="fire">'+I('flame')+'</span>streak</b><span class="num">'+st+' day'+(st==1?'':'s')+'</span></div><div class="sub">log an expense or mark a no-spend day to keep it going</div><div class="btns"><button data-x="nospend">no spend today</button></div><div class="bdgs">'+bd.map(function(b){return'<span class="bdg'+(b[1]?' on':'')+'">'+b[0]+'</span>'}).join('')+'</div></div>'+
 '<div class="card"><b>'+I('download')+'import and export</b><div class="sub">bank statement csv needs date, description and amount (or debit) columns</div><div class="btns"><button data-x="pick">import csv</button><button data-x="export">export all</button></div><input type="file" id="xFile" accept=".csv,text/csv,text/plain" hidden>'+(xmsg?'<div class="msg">'+esc(xmsg)+'</div>':'')+'</div>'+
 '<div class="card"><div class="lbl">'+I('expenses')+'this month</div>'+(ms.slice().sort(function(a,b){return a.date<b.date?1:-1}).slice(0,40).map(function(s){return'<div class="it"><span><span class="ic">'+ic(s.cat)+'</span>'+esc(s.note||'spent')+'<div class="sub">'+s.date+'</div></span><span>'+(s.src?'<select data-xcat="'+s.id+'">'+XC.map(function(c){return'<option'+(c===s.cat?' selected':'')+'>'+c+'</option>'}).join('')+'</select>':'<span class="tag">'+(s.cat||'other')+'</span>')+' <span class="num">'+money(s.amt)+'</span><button class="x" data-act="delSpend" data-id="'+s.id+'">✕</button></span></div>'}).join('')||'<div class="empty">empty.</div>')+'</div>';
 return h}
(function(){var o={},k;for(k in VIEWS){o[k]=VIEWS[k];if(k==='spend')o.expenses=viewExp}VIEWS=o})();
function xq(v){v=String(v==null?'':v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function xexport(){var r=[['type','date','amount','category','note']];
 S.exp.forEach(function(e){r.push(['expense',e.date,e.amt,e.cat,e.note])});
 Object.keys(S.months).forEach(function(k){var m=S.months[k];if(m.allowance)r.push(['allowance',k,m.allowance,'',m.received?'received':'not received']);(m.spends||[]).forEach(function(e){r.push(['expense',e.date,e.amt,e.cat||'other',e.note])})});
 S.saves.forEach(function(e){r.push(['saving',e.date,e.amt,'',e.note])});S.piggy.forEach(function(e){r.push(['piggy',e.date,e.amt,'',e.note])});
 S.bank.forEach(function(e){r.push(['bank '+e.type,e.date,e.amt,'',e.note])});S.list.forEach(function(e){r.push(['wishlist','',e.price,'',e.text+(e.done?' (bought)':'')])});
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+r.map(function(x){return x.map(xq).join(',')}).join('\r\n')],{type:'text/csv'}));
 a.download='allowance-diary-'+dstr(new Date())+'.csv';document.body.appendChild(a);a.click();a.remove()}
document.addEventListener('click',function(e){var b=e.target.closest('[data-x]');if(!b)return;var a=b.dataset.x,id=b.dataset.id,n,nt;
 if(a==='cat'){xsel=id==='auto'?'':id;document.querySelectorAll('.chip').forEach(function(c){c.classList.toggle('sel',c.dataset.id===id)});return}
 if(a==='add'){n=parseFloat(val('xAmt'));if(!(n>0))return;nt=val('xNote');S.exp.push({id:uid(),amt:n,date:val('xDate')||dstr(new Date()),cat:xsel||xcat(nt),note:nt,src:'m'})}
 else if(a==='keep'||a==='no')S.subs[id]=a;else if(a==='unrev')delete S.subs[id];
 else if(a==='nospend'){n=dstr(new Date());if(S.nos.indexOf(n)<0)S.nos.push(n)}
 else if(a==='export'){xexport();return}else if(a==='pick'){document.getElementById('xFile').click();return}
 persist();render()});
document.addEventListener('change',function(e){var t=e.target,r;
 if(t.id==='xFile'&&t.files[0]){r=new FileReader();r.onload=function(){xmsg=ximport(String(r.result));persist();render()};r.readAsText(t.files[0]);t.value=''}
 else if(t.dataset.xcat){S.exp.forEach(function(x){if(x.id===t.dataset.xcat)x.cat=t.value});persist();render()}});
render();

document.body.insertAdjacentHTML('afterbegin',XSP);
