/* Cross-device sync. Runs before the app, after merge.js. Keeps localStorage and the Cloudflare database in step.
   Only the players that changed here are sent, so a device never pushes an old copy of somebody else. */
(function(){
  var me=document.currentScript,K=me.getAttribute('data-key'),U='/api/sync';
  if(!/workers\.dev$/.test(location.hostname)&&location.hostname!=='localhost')return;
  var orig=Storage.prototype.setItem,timer=null,ack={},ackTop='',ver='',sending=false;
  function read(){try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}}
  function top(o){var t={};for(var k in o)if(k!=='players')t[k]=o[k];return t}
  function ackAll(o){ack={};(o&&o.players||[]).forEach(function(p){ack[p.id]=JSON.stringify(p)});ackTop=JSON.stringify(top(o||{}))}
  function dirty(o){return (o&&o.players||[]).filter(function(p){return ack[p.id]!==JSON.stringify(p)})}
  function mark(o){orig.call(localStorage,K+'.unsent',JSON.stringify(dirty(o).map(function(p){return p.id})))}
  /* the saved copy, with players that have nothing unsent replaced by the server's */
  function combine(srv,loc,unsent){if(!srv)return loc;if(!loc)return srv;
    var l=top(loc);l.players=(loc.players||[]).filter(function(p){return !unsent||unsent.indexOf(p.id)>=0||!(srv.players||[]).some(function(q){return q.id===p.id||q.name===p.name})});
    return bcMerge(srv,l)}
  function later(ms){clearTimeout(timer);timer=setTimeout(push,ms)}
  async function push(leaving){clearTimeout(timer);timer=null;var o=read();if(!o)return;if(sending&&leaving!==true)return later(400);
    var d=dirty(o),t=JSON.stringify(top(o));if(!d.length&&t===ackTop)return;
    var sent=d.map(function(p){return [p.id,JSON.stringify(p)]}),b=top(o);b.players=d;b=JSON.stringify(b);sending=true;
    /* keepalive only when leaving: browsers refuse keepalive requests over 64 KB */
    try{var r=await fetch(U,{method:'PUT',body:b,keepalive:leaving===true&&b.length<60000,headers:{'content-type':'application/json'}});
      if(!r.ok)throw r.status;sent.forEach(function(s){ack[s[0]]=s[1]});ackTop=t;mark(read())}
    catch(e){if(!timer)later(5000)}
    sending=false}
  /* Ask the server for news. Returns the merged family record, or null when nothing changed. */
  async function pull(){var r=await fetch(U+'?v='+encodeURIComponent(ver),{cache:'no-store'});if(!r.ok)return null;var j=await r.json();if(j.same||!j.data)return null;
    var loc=read(),un=dirty(loc).map(function(p){return p.id}),m=combine(j.data,loc,un),s=JSON.stringify(m);ver=j.v||'';ackAll(j.data);
    if(s===JSON.stringify(loc))return null;orig.call(localStorage,K,s);mark(m);if(dirty(m).length)later(300);return m}
  try{
    var x=new XMLHttpRequest();x.open('GET',U,false);x.send();
    if(x.status===200){var j=JSON.parse(x.responseText),loc=read(),un=null;try{un=JSON.parse(localStorage.getItem(K+'.unsent'))}catch(e){}
      var m=combine(j.data,loc,un);ver=j.v||'';ackAll(j.data);if(m){orig.call(localStorage,K,JSON.stringify(m));mark(m);later(500)}}
  }catch(e){}
  Storage.prototype.setItem=function(k,v){orig.call(this,k,v);if(k===K&&this===localStorage){try{mark(JSON.parse(v))}catch(e){}later(1000)}};
  window.bcSync={push:push,pull:pull};
  var hiddenAt=0;
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){hiddenAt=Date.now();if(timer)push(true)}
    else if(hiddenAt&&Date.now()-hiddenAt>600000)location.reload();
  });
  window.addEventListener('pagehide',function(){if(timer)push(true)});window.addEventListener('online',function(){later(300)});
})();
