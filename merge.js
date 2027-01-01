/* One merge rule, used by the server (src/worker.js) and every device (sync.js), so they can never disagree.
   a = the copy already held, b = the one coming in. Neither side can undo a finished day, a streak or stars. */
(function(G){
  function later(x,y,k){if(!x)return y;if(!y)return x;var i=x[k]||'',j=y[k]||'';return i===j?((y.n||0)>=(x.n||0)?y:x):j>i?y:x}
  function uniq(l){return l.filter(function(v,i){return l.indexOf(v)===i})}
  function player(a,b){
    var w=(b.stars||0)>=(a.stars||0)?b:a,o={};for(var k in w)o[k]=w[k];
    if((a.pathDone||'')>(o.pathDone||''))o.pathDone=a.pathDone;if((b.pathDone||'')>(o.pathDone||''))o.pathDone=b.pathDone;
    var sd=later(a.sd,b.sd,'last');if(sd){o.sd={};for(k in sd)o.sd[k]=sd[k];o.sd.best=Math.max((a.sd||{}).best||0,(b.sd||{}).best||0)}
    if(a.wk&&b.wk){if(a.wk.s===b.wk.s){var d=uniq((a.wk.d||[]).concat(b.wk.d||[])).sort(function(x,y){return x-y});o.wk={s:a.wk.s,d:d,chest:!!(a.wk.chest||b.wk.chest)}}else o.wk=a.wk.s>b.wk.s?a.wk:b.wk}
    else if(a.wk||b.wk)o.wk=a.wk||b.wk;
    if(a.fzd||b.fzd)o.fzd=uniq((a.fzd||[]).concat(b.fzd||[])).sort(function(x,y){return x-y}).slice(-14);
    var x=a.pp,y=b.pp;if(x||y){o.pp=!x?y:!y?x:x.d!==y.d?(x.d>y.d?x:y):(x.r||'').length>(y.r||'').length?x:y;if(o.pathDone&&o.pathDone>=o.pp.d)delete o.pp} /* place in today's path: the furthest one */
    if(a.chests||b.chests)o.chests=Math.max(a.chests||0,b.chests||0);
    return o}
  G.bcMerge=function(a,b){
    a=a&&typeof a==='object'?a:{};b=b&&typeof b==='object'?b:{};var o={},k;for(k in a)o[k]=a[k];for(k in b)o[k]=b[k];
    for(k in a){
      if(k.indexOf('college_')===0&&Math.abs(a[k])>Math.abs(o[k]||0))o[k]=a[k]; /* K-12 or College: the latest choice wins */
      if(k.indexOf('w_')===0&&a[k]&&(!o[k]||a[k].t>o[k].t))o[k]=a[k]}            /* subjects: the latest choice wins */
    var f=later(a.fam,b.fam,'last');if(f)o.fam=f;
    var gone=uniq((a.gone||[]).concat(b.gone||[]));o.gone=gone; /* removed players stay removed */
    o.players=(a.players||[]).filter(function(x){return gone.indexOf(x.id)<0});
    (b.players||[]).forEach(function(q){if(!q||gone.indexOf(q.id)>=0)return;var i=-1;o.players.forEach(function(x,j){if(x.id===q.id||x.name===q.name)i=j});
      if(i<0){if(!q.only)o.players.push(q)}
      else if(q.only){if((q.pathDone||'')>(o.players[i].pathDone||'')){var c={};for(var z in o.players[i])c[z]=o.players[i][z];c.pathDone=q.pathDone;o.players[i]=c}} /* "only": just the finished day, from college mode */
      else o.players[i]=player(o.players[i],q)});
    return o}
})(typeof globalThis!=='undefined'?globalThis:window);
