/* Cross-device sync. Runs before the app. Keeps localStorage and the Cloudflare database in step (higher star count wins per kid). */
(function(){
  var me=document.currentScript,K=me.getAttribute('data-key'),KIND=me.getAttribute('data-kind');
  if(!/workers\.dev$/.test(location.hostname)&&location.hostname!=='localhost')return;
  function merge(a,b){a=a||{};b=b||{};var o;
    if(KIND==='habla'){o={};for(var k in a)o[k]=a[k];for(k in b){if(!o[k]||((b[k]&&b[k].stars)||0)>((o[k]&&o[k].stars)||0))o[k]=b[k];}return o;}
    o={};for(var f in a)o[f]=a[f];for(f in b)o[f]=b[f];
    for(f in a)if(f.indexOf('college_')===0&&Math.abs(a[f])>Math.abs(o[f]||0))o[f]=a[f]; /* latest on/off choice wins */
    for(f in a)if(f.indexOf('w_')===0&&a[f]&&(!o[f]||a[f].t>o[f].t))o[f]=a[f]; /* a K-12 player's subjects: latest choice wins */
    var gone=(a.gone||[]).concat((b.gone||[]).filter(function(g){return (a.gone||[]).indexOf(g)<0}));o.gone=gone;
    o.players=(a.players||[]).filter(function(x){return gone.indexOf(x.id)<0});
    (b.players||[]).forEach(function(q){if(gone.indexOf(q.id)>=0)return;var i=-1;o.players.forEach(function(x,j){if(x.id===q.id||x.name===q.name)i=j});if(i<0)o.players.push(q);else if((q.stars||0)>=(o.players[i].stars||0))o.players[i]=q;});return o;}
  var orig=Storage.prototype.setItem,timer=null,ready=false;
  function push(){clearTimeout(timer);try{fetch('/api/sync',{method:'PUT',body:localStorage.getItem(K)||'{}',keepalive:true,headers:{'content-type':'application/json'}})}catch(e){}}
  try{
    var x=new XMLHttpRequest();x.open('GET','/api/sync',false);x.send();
    if(x.status===200){
      var srv=JSON.parse(x.responseText).data,loc=null;try{loc=JSON.parse(localStorage.getItem(K))}catch(e){}
      var m=srv?merge(srv,loc):loc;
      if(m){orig.call(localStorage,K,JSON.stringify(m));if(!srv||JSON.stringify(m)!==JSON.stringify(srv))setTimeout(push,500);}
      ready=true;
    }
  }catch(e){}
  if(!ready)return; /* if the server can't be reached, behave like before (local only) */
  Storage.prototype.setItem=function(k,v){orig.call(this,k,v);if(k===K){clearTimeout(timer);timer=setTimeout(push,1500)}};
  var hiddenAt=0;
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){hiddenAt=Date.now();if(timer)push();}
    else if(hiddenAt&&Date.now()-hiddenAt>600000){location.reload();}
  });
  window.addEventListener('pagehide',function(){if(timer)push()});
})();
