/* Places world for Brain Climb: US states, state capitals, countries, world capitals. Plain browser script; needs geo-data.js.
   Same idea as Español: a place is shown before it is asked, three new ones at a time, and a miss shows it again.
   Then it comes back on a widening schedule (1, 2, 4, 8, 16, 32 days) so it sticks. */
window.makeGeo=function(H){
const {pick,shuffle}=H,G=window.GEODATA,I=G.items,mem=H.mem,pre=H.pre;
const U={};G.units.forEach(u=>U[u.id]=u);
const isUS=u=>u.map==='us',kindOf=u=>isUS(u)?'state':'country';
const sayN=a=>I[a].s||I[a].n;
/* ---------- memory: one record per place and mode. t taught, s right in a row, d day last counted, re show again ---------- */
const GAP=[0,0,1,2,4,8,16,32];
const key=(m,a)=>m+':'+a;
const rec=(m,a)=>mem()[key(m,a)]||{t:0,s:0,d:0};
const dueIn=(m,a)=>{const x=rec(m,a);return (x.d||0)+GAP[Math.min(x.s,GAP.length-1)]-H.today()}; /* 0 or less = due */
let last='';
function choose(m,u){
  const re=u.ids.find(a=>rec(m,a).re);if(re)return{teach:re};
  const taught=u.ids.filter(a=>rec(m,a).t),learning=taught.filter(a=>rec(m,a).s<2);
  if(learning.length<3&&taught.length<u.ids.length)return{teach:u.ids.find(a=>!rec(m,a).t)};
  const not=l=>{const x=l.filter(a=>key(m,a)!==last);return x.length?x:l};
  if(learning.length&&Math.random()<.75)return{a:pick(not(learning)),taught};
  if(Math.random()<.3)return{a:pick(not(taught)),taught};
  return{a:pick(not(taught).sort((x,y)=>dueIn(m,x)-dueIn(m,y)).slice(0,3)),taught};
}
/* ---------- maps ---------- */
const area=p=>(p[3]-p[1])*(p[4]-p[2]);
const BIG={RUS:1}; /* runs off the map; do not let it stretch the view */
function view(u){
  const M=G.maps[u.map];let b=[1e9,1e9,-1e9,-1e9];
  u.ids.forEach(a=>{if(BIG[a])return;const p=M.p[a],c=M.c&&M.c[a];const q=p?p.slice(1):[c[0],c[1],c[0],c[1]];b=[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[2]),Math.max(b[3],q[3])]});
  let w=b[2]-b[0],h=b[3]-b[1];const pad=Math.max(w,h)*.12+8;let x=b[0]-pad,y=b[1]-pad;w+=2*pad;h+=2*pad;
  if(w<h*1.25){x-=(h*1.25-w)/2;w=h*1.25}if(h<w*.55){y-=(w*.55-h)/2;h=w*.55}
  return[x,y,w,h].map(Math.round);
}
const center=(M,a)=>{const p=M.p[a];return M.c&&M.c[a]&&!p?M.c[a]:[(p[1]+p[3])/2,(p[2]+p[4])/2]};
function mapSVG(u,o){ /* o.hi: place to light up. o.tap: places that can be tapped. o.full: whole map */
  const M=G.maps[u.map],V=o.full?[0,M.y||0,M.w,M.h]:view(u),r=Math.round(V[2]*(o.tap?.03:.026)*10)/10;
  const small=a=>!M.p[a]||Math.max(M.p[a][3]-M.p[a][1],M.p[a][4]-M.p[a][2])<V[2]*.06||!!o.tap&&area(M.p[a])<Math.pow(V[2]*.09,2);
  const tap=o.tap||[],on=a=>a===o.hi?'hi':tap.includes(a)?'tp':'';
  const att=a=>tap.includes(a)?` data-v="${I[a].n}"`:'';
  const seen=Object.keys(M.p).filter(a=>{const p=M.p[a];return p[3]>V[0]&&p[1]<V[0]+V[2]&&p[4]>V[1]&&p[2]<V[1]+V[3]||on(a)}).sort((a,b)=>area(M.p[b])-area(M.p[a]));
  let s=seen.map(a=>`<path d="${M.p[a][0]}" class="${on(a)}"${att(a)}/>`).join('');
  [o.hi,...tap].filter(a=>a&&small(a)).forEach(a=>{const c=center(M,a);s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" class="ring ${on(a)}"${att(a)}/>`});
  return `<svg class="gmap${o.tap?' tapmap':''}" viewBox="${V.join(' ')}" role="img" aria-label="Map">${s}</svg>`;
}
/* up to n places on the map that are far enough apart to tap */
function tapSet(u,a,n){
  const M=G.maps[u.map],V=view(u),min=V[2]*.075,out=[a];
  for(const b of shuffle(u.ids.slice())){if(out.length>=n)break;if(out.includes(b)||BIG[b])continue;const c=center(M,b);
    if(out.every(x=>{const k=center(M,x);return Math.hypot(k[0]-c[0],k[1]-c[1])>min}))out.push(b)}
  return out;
}
const hiMap=(u,a)=>mapSVG(u,{hi:a,full:isUS(u)});
const flag=a=>I[a].f?`<span class="gflag">${I[a].f}</span> `:'';
/* ---------- questions ---------- */
function others(m,u,a,taught,f,n){ /* wrong answers: places being learned first, then the unit, then the same part of the world */
  const o=[f(a)],near=G.units.filter(x=>x.map===u.map&&x!==u).flatMap(x=>x.ids);
  for(const l of [taught,u.ids,near])for(const b of shuffle(l.slice())){if(o.length>=n)return shuffle(o);if(!o.includes(f(b)))o.push(f(b))}
  return shuffle(o);
}
const fact=(m,a)=>m==='c'?`<b>${I[a].c}</b> is the capital of <b>${I[a].n}</b>`:`That is <b>${I[a].n}</b>`;
const factSay=(m,a)=>m==='c'?`${I[a].c} is the capital of ${sayN(a)}.`:`That is ${sayN(a)}.`;
function teachQ(m,u,a){
  const again=!!rec(m,a).re,x=I[a];
  return{geo:true,kind:'teach',wk:{topic:m,en:a},again,intro:m==='c'?'New capital!':'New place!',q:again?"Let's look again":m==='c'?'New capital!':'New place!',a:'__ok',opts:['__ok'],sayT:m==='c'?factSay(m,a):`This is ${sayN(a)}.`,vis:hiMap(u,a),
    vis2:m==='c'?`<div class="gname">★ ${x.c}</div><div class="hintline">is the capital of ${flag(a)}${x.n}</div>${x.x?`<div class="hintline gnote">${x.x}</div>`:''}`:`<div class="gname">${flag(a)}${x.n}</div>`};
}
function ask(m,id){
  const u=U[id],c=choose(m,u);if(c.teach)return teachQ(m,u,c.teach);
  const a=c.a,x=I[a],P0=pre(),n=P0?3:4,k=kindOf(u);last=key(m,a);
  const base={geo:true,wk:{topic:m,en:a},hear:P0,fbHtml:fact(m,a),fbSay:factSay(m,a)};
  if(m==='p'){
    const T=tapSet(u,a,4);
    if(T.length>=3&&Math.random()<.5)return Object.assign(base,{map:true,hear:false,pk:'tap'+a,q:`Tap ${x.n}`,say:`Find ${sayN(a)}. Tap it on the map.`,a:x.n,opts:T.map(b=>I[b].n),vis:mapSVG(u,{tap:T})});
    return Object.assign(base,{pk:'name'+a,q:`Which ${k} is this?`,say:`Which ${k} is this?`,a:x.n,opts:others(m,u,a,c.taught,b=>I[b].n,n),vis:hiMap(u,a)});
  }
  if(!P0&&Math.random()<.4)return Object.assign(base,{pk:'of'+a,q:`${x.c} is the capital of which ${k}?`,a:x.n,opts:others(m,u,a,c.taught,b=>I[b].n,n),vis:''});
  return Object.assign(base,{pk:'cap'+a,q:`What is the capital of ${x.n}?`,say:`What is the capital of ${sayN(a)}?`,a:x.c,opts:others(m,u,a,c.taught,b=>I[b].c,n),vis:hiMap(u,a)});
}
/* ---------- the app reports each answer; teach cards report as taught ---------- */
function mark(q,ok){
  const m=q.wk.topic,a=q.wk.en,M=mem(),x=M[key(m,a)]||(M[key(m,a)]={t:0,s:0,d:0}),day=H.today();
  if(q.kind==='teach'){x.t=1;delete x.re;return}
  if(!ok){x.s=0;x.d=day;x.re=1;return}
  if(x.s<2||dueIn(m,a)<=0){x.s++;x.d=day} /* extra practice on the same day does not push it further out */
}
const unitOf=id=>[id[1],U[id.slice(3)]];
/* a unit is learned once every place in it was right twice in a row */
function canMaster(id){const[m,u]=unitOf(id);return u.ids.every(a=>rec(m,a).t&&rec(m,a).s>=2)}
/* of the finished units, the one with the most places due for review today (null if nothing is due) */
function mostDue(ids){let b=null,bn=0;ids.forEach(id=>{const[m,u]=unitOf(id);const n=u.ids.filter(a=>dueIn(m,a)<=0).length;if(n>bn){bn=n;b=id}});return b}
/* ---------- ladder ---------- */
const us=G.units.filter(isUS),wo=G.units.filter(u=>!isUS(u));
const S=(m,u,g)=>({id:`g${m}_${u.id}`,g,n:u.n+(m==='c'?': capitals':''),f:()=>ask(m,u.id)});
const SK=[...us.map(u=>S('p',u,'1')),...us.map(u=>S('c',u,'2')),...wo.map(u=>S('p',u,'3')),...wo.map(u=>S('c',u,'4'))];
const ids=(m,l)=>l.map(u=>`g${m}_${u.id}`),cnt=l=>l.reduce((n,u)=>n+u.ids.length,0);
const MODULES=[{id:'gus',n:'States',gl:'🇺🇸',gr:'50 states',ids:ids('p',us)},{id:'guc',n:'State Capitals',gl:'★',gr:'50 capitals',ids:ids('c',us)}];
const CT=[['na','North America','🌎'],['sa','South America','🌎'],['eu','Europe','🌍'],['af','Africa','🌍'],['as','Asia','🌏'],['oc','Oceania','🌏']];
CT.forEach(([k,n,e])=>{const l=wo.filter(u=>u.map===k);MODULES.push({id:'gp'+k,n,gl:e,gr:cnt(l)+' countries',ids:ids('p',l)})});
CT.forEach(([k,n])=>{const l=wo.filter(u=>u.map===k);MODULES.push({id:'gc'+k,n:n+' Capitals',gl:'★',gr:cnt(l)+' capitals',ids:ids('c',l)})});
const BANDS={'1':['States','US'],'2':['Capitals','US'],'3':['Countries','world'],'4':['Capitals','world']};
return{key,hiMap,others,units:U,items:I,SK,MODULES,BANDS,mark,canMaster,mostDue,sayOf:t=>{const a=Object.keys(I).find(k=>I[k].n===t);return a?sayN(a):t}};
};
