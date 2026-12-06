/* Words world for Climb: skills, word lists and question makers. Plain browser script, no dependencies.
   window.makeWords({U,pick,shuffle,r}) returns {SK, ORDER, MODULES}. Every question is a tap-the-answer question
   (pictures or words) so it works for non-readers. Emoji are all from Unicode 12 or older. */
window.makeWords=function(H){
const {pick,shuffle,r}=H;
const sum=a=>a.reduce((x,y)=>x+y,0);
const uniq=a=>[...new Set(a)];

/* ---------------- pictures: word -> emoji (only words with one obvious picture) ---------------- */
const PIC={
 cat:'🐱',hat:'🎩',bat:'🦇',map:'🗺️',bag:'👜',van:'🚐',ant:'🐜',cap:'🧢',rat:'🐀',
 bed:'🛏️',web:'🕸️',pen:'🖊️',leg:'🦵',egg:'🥚',net:'🥅',ten:'🔟',
 pig:'🐷',pin:'📌',six:'6️⃣',
 dog:'🐶',fox:'🦊',box:'📦',
 bug:'🐛',sun:'☀️',bus:'🚌',nut:'🥜',hug:'🤗',
 ship:'🚢',shell:'🐚',fish:'🐟',sheep:'🐑',chick:'🐥',cheese:'🧀',chair:'🪑',bath:'🛁',teeth:'🦷',whale:'🐳',
 frog:'🐸',crab:'🦀',drum:'🥁',flag:'🏁',snail:'🐌',star:'⭐',tree:'🌳',plant:'🌱',spider:'🕷️',cloud:'☁️',grapes:'🍇',truck:'🚚',train:'🚂',
 cake:'🎂',snake:'🐍',plane:'✈️',kite:'🪁',bike:'🚲',five:'5️⃣',rose:'🌹',nose:'👃',bone:'🦴',
 bee:'🐝',feet:'🦶',leaf:'🍃',rain:'🌧️',coat:'🧥',goat:'🐐',boat:'⛵',moon:'🌙',spoon:'🥄',boot:'👢',cow:'🐄',owl:'🦉',clown:'🤡',mouse:'🐭',house:'🏠',toy:'🧸',
 car:'🚗',shark:'🦈',fork:'🍴',corn:'🌽',horse:'🐴',bird:'🐦',shirt:'👕',turtle:'🐢',
 key:'🔑',dish:'🍽️',
 apple:'🍎',banana:'🍌',pear:'🍐',lemon:'🍋',strawberry:'🍓',carrot:'🥕',pizza:'🍕',bread:'🍞',milk:'🥛',
 lion:'🦁',tiger:'🐯',zebra:'🦓',monkey:'🐵',elephant:'🐘',rabbit:'🐰',duck:'🦆',camel:'🐫',
 sock:'🧦',shoe:'👟',glove:'🧤',dress:'👗',
 ball:'⚽',gift:'🎁',door:'🚪',watch:'⌚',
 drumset:'🥁',hand:'✋',eye:'👁️',ear:'👂',
};
const pic=w=>PIC[w];
const has=w=>PIC[w]!==undefined;

/* ---------------- question makers ---------------- */
function picQ(q,ans,distractors,o={}){
  const set=[ans];const n=o.n||3;
  for(const d of shuffle(distractors.slice())){if(set.length>=n)break;if(!set.includes(d)&&pic(d)!==pic(ans))set.push(d)}
  const oh={},lab={};set.forEach(w=>{oh[w]=`<span class="em">${pic(w)}</span>`;lab[w]=w});
  return{q,a:ans,opts:shuffle(set),oh,lab,vis:o.vis||'',say:o.say||q,hear:true};
}
function txtQ(q,ans,distractors,o={}){
  const set=[ans];const n=o.n||4;
  for(const d of shuffle(distractors.slice())){if(set.length>=n)break;if(!set.includes(d))set.push(d)}
  return{q,a:ans,opts:shuffle(set),vis:o.vis||'',say:o.say||q,hear:o.hear!==false,lab:o.lab};
}
const big=t=>`<div class="wordbig">${t}</div>`;
const bigPic=w=>`<div class="picbig">${pic(w)}</div>`;
const passage=t=>`<div class="passage">${t}</div>`;
const SAYS=t=>t.replace(/___/g,'blank');

/* ---------------- sound families (rhymes) ---------------- */
const RHY={at:['cat','hat','bat','rat'],ee:['bee','tree','key'],ar:['star','car'],oat:['goat','boat','coat'],ox:['fox','box'],ake:['cake','snake'],oon:['moon','spoon'],ain:['train','rain','plane'],ouse:['mouse','house'],ish:['fish','dish'],ug:['bug','hug'],og:['dog','frog'],ell:['shell','bell'] };
delete RHY.ell;
const RHYK=Object.keys(RHY);
const famOf={};RHYK.forEach(k=>RHY[k].forEach(w=>famOf[w]=k));
function rhyme(){
  const k=pick(RHYK.filter(k=>RHY[k].length>=2));const [t,a]=shuffle(RHY[k].slice()).slice(0,2);
  const others=RHYK.filter(x=>x!==k).flatMap(x=>RHY[x]);
  const q=picQ(`Which one rhymes with ${t}?`,a,others,{say:`Which one rhymes with ${t}?`,vis:bigPic(t)});q._m={kind:'rhyme',t,k};return q;
}

/* ---------------- word families ---------------- */
const FAMP={at:['cat','hat','bat','rat'],ap:['map','cap'],ox:['fox','box'],ug:['bug','hug'],og:['dog','frog']};
function famK(){const k=pick(Object.keys(FAMP));const [t,a]=shuffle(FAMP[k].slice()).slice(0,2);
  const others=Object.keys(FAMP).filter(x=>x!==k).flatMap(x=>FAMP[x]).concat(['sun','pig','bed','egg','bus']);
  const q=picQ(`Which one ends with "${k}", like ${t}?`,a,others,{say:`${t}. ${k}. Which one ends with ${k}, like ${t}?`,vis:bigPic(t)});q._m={kind:'famK',k};return q}
const FAMT={at:['cat','hat','bat','mat','sat','rat'],an:['can','fan','man','pan','ran','van'],ap:['cap','map','nap','tap','lap'],ig:['big','dig','pig','wig','fig'],in:['pin','win','fin','tin','bin'],
 op:['hop','mop','top','pop','stop'],ot:['hot','pot','dot','not','got'],ug:['bug','hug','mug','rug','dug'],un:['bun','fun','run','sun'],et:['net','pet','wet','jet','get'],en:['hen','pen','ten','men'],
 ell:['bell','fell','tell','well','shell'],ill:['hill','fill','will','pill'],ake:['cake','lake','make','take','bake'],ight:['light','night','right','might','fight']};
function famread(){const ks=Object.keys(FAMT),k=pick(ks);
  if(Math.random()<.5){const a=pick(FAMT[k]);const ds=ks.filter(x=>x!==k).flatMap(x=>FAMT[x]);
    const q=txtQ(`Which word is in the -${k} family?`,a,ds,{n:4,say:`Which word is in the ${k} family?`});q._m={kind:'famread',k};return q}
  const [w,a]=shuffle(FAMT[k].filter(x=>x.length===k.length+1)).slice(0,2);if(!w||!a)return famread();
  const ds=uniq([a[0]+w.slice(1).split('').reverse().join(''),...ks.filter(x=>x!==k).map(x=>a[0]+x),w]).filter(x=>x!==a);
  const q=txtQ(`Change the ${w[0]} in ${w} to ${a[0]}`,a,ds,{n:4,say:`Start with ${w}. Change the first sound to ${a[0]}. What word do you make?`,vis:big(w)});q._m={kind:'famread',k};return q}

/* ---------------- grammar: pronouns, end marks and commas, subjects and predicates, adverbs ---------------- */
const PRON=[['Sam','ran to the park.','He'],['Mom','made pancakes.','She'],['The dog','wagged its tail.','It'],['Ben and Ava','played tag.','They'],['My sister','likes to draw.','She'],['Dad','fixed the bike.','He'],
 ['The ball','rolled away.','It'],['The kids','ate lunch.','They'],['Grandpa','told a story.','He'],['Tessa and I','read a book.','We'],['Lily','jumped high.','She'],['The cars','went fast.','They']];
function pron(){const [s,rest,a]=pick(PRON);const q=txtQ(`Which word can take the place of "${s}"?`,a,['He','She','It','They','We'].filter(x=>x!==a),{n:4,say:`${s} ${rest} Which word can take the place of ${s}?`,vis:passage(`<u>${s}</u> ${rest}`)});q._m={kind:'pron'};return q}
const MARK=[['Wow, look at that rainbow','!'],['Watch out for the ball','!'],['We won the game','!'],['Where is my hat','?'],['Can I have a snack','?'],['What time is it','?'],['The cat is asleep','.'],['I like to read books','.'],['We went to the store','.'],['Ouch, that hurts','!'],['Do you like pizza','?'],['My shoes are blue','.']];
const COMMA=[['We need eggs, milk, and bread.',['We need eggs milk, and bread.','We, need eggs milk and bread.','We need, eggs, milk and bread.']],
 ['I saw a cat, a dog, and a bird.',['I saw a cat a dog, and a bird.','I saw, a cat a dog and a bird.','I, saw a cat, a dog and a bird.']],
 ['Yes, I can help you.',['Yes I, can help you.','Yes I can, help you.','Yes I can help, you.']],
 ['We ate on May 4, 2026.',['We ate on May, 4 2026.','We, ate on May 4 2026.','We ate, on May 4 2026.']],
 ['My bag has pens, paper, and glue.',['My bag has pens paper, and glue.','My, bag has pens paper and glue.','My bag, has pens paper and glue.']]];
function punct2(){if(Math.random()<.6){const [s,a]=pick(MARK);const q=txtQ(`Which mark goes at the end?`,a,['.','?','!'].filter(x=>x!==a),{n:3,say:`${s}. Which mark goes at the end? A period, a question mark, or an exclamation point?`,vis:passage(s+' ___'),lab:{'.':'period','?':'question mark','!':'exclamation point'}});q._m={kind:'punct2'};return q}
  const [a,ds]=pick(COMMA);const q=txtQ('Which one has the commas in the right places?',a,ds,{n:4,say:'Which sentence has the commas in the right places?'});q._m={kind:'comma'};return q}
const SP=[['The big dog','barked at the mailman.'],['My little brother','fell asleep in the car.'],['Three birds','sat on the fence.'],['Our teacher','read us a funny story.'],['The tall giraffe','ate leaves from the tree.'],
 ['A red balloon','floated into the sky.'],['The happy kids','ran onto the playground.'],['Grandma','baked cookies for us.'],['The yellow school bus','stopped at the corner.'],['My best friend','came to my party.']];
function subjpred(){const [s,p]=pick(SP),wantS=Math.random()<.5,a=wantS?s:p,other=wantS?p:s;const words=(s+' '+p).replace('.','').split(' ');
  const sw=s.split(' '),pw=p.replace('.','').split(' ');const cross=sw[sw.length-1]+' '+pw[0];  /* wrong answers never sit inside the right one */
  const ds=wantS?[p,cross,pw.slice(-2).join(' ')]:[s,s+' '+pw[0],cross];
  const q=txtQ(wantS?'Which part is the subject (who or what)?':'Which part is the predicate (what they do)?',a,ds,{n:4,say:`${s} ${p} ${wantS?'Which part is the subject? It tells who or what.':'Which part is the predicate? It tells what they do.'}`,vis:passage(s+' '+p)});q._m={kind:'subjpred'};return q}
const ADV=[['The turtle walked slowly to the pond.','slowly'],['She sang loudly in the shower.','loudly'],['The kids played happily outside.','happily'],['He quickly ate his lunch.','quickly'],['The baby slept quietly.','quietly'],
 ['We carefully crossed the street.','carefully'],['The rabbit hopped quickly away.','quickly'],['Dad gently held the bird.','gently'],['The wind blew softly.','softly'],['I will finish my homework soon.','soon']];
function adverb(){const [s,a]=pick(ADV);const ws=s.replace('.','').split(' ').filter(w=>w!==a&&w.length>2&&!/^(The|the|and|his|her)$/.test(w));
  const q=txtQ('Which word is an adverb (tells how or when)?',a,shuffle(ws).slice(0,3),{n:4,say:`${s} Which word tells how or when?`,vis:passage(s)});q._m={kind:'adverb'};return q}

/* ---------------- reading smarts: fact or opinion, cause and effect ---------------- */
const FO=[['Dogs have four legs.','Fact'],['Dogs are the best pets.','Opinion'],['The sun is a star.','Fact'],['Summer is the most fun season.','Opinion'],['Ohio is a state.','Fact'],['Pizza tastes better than tacos.','Opinion'],
 ['A week has seven days.','Fact'],['Math is the easiest subject.','Opinion'],['Ice melts when it gets warm.','Fact'],['Blue is the prettiest color.','Opinion'],['Birds have feathers.','Fact'],['Cats are cuter than dogs.','Opinion'],
 ['Water freezes when it gets very cold.','Fact'],['Recess should be longer.','Opinion'],['Spiders have eight legs.','Fact'],['Rainy days are boring.','Opinion']];
function factop(){const [s,a]=pick(FO);const q=txtQ('Is this a fact or an opinion?',a,[a==='Fact'?'Opinion':'Fact'],{n:2,say:`${s} Is this a fact, something you can check, or an opinion, what someone thinks?`,vis:passage(s)});q._m={kind:'factop'};return q}
const CE=[['It rained all day,','so the soccer game was canceled.','Why was the game canceled?','It rained all day.',['The players were tired.','It was too hot.','The ball was lost.']],
 ['Mia forgot her coat,','so she was cold at recess.','Why was Mia cold?','She forgot her coat.',['She ran too fast.','She ate ice cream.','It was summer.']],
 ['The plant did not get water,','so its leaves turned brown.','What happened because the plant did not get water?','Its leaves turned brown.',['It grew taller.','It got new flowers.','It turned blue.']],
 ['Leo practiced every day,','so he got better at piano.','Why did Leo get better at piano?','He practiced every day.',['He got a new piano.','He watched TV.','He went to bed early.']],
 ['The ice cream sat in the sun,','so it melted.','What happened because the ice cream sat in the sun?','It melted.',['It froze.','It got bigger.','It turned to chocolate.']],
 ['The baby was hungry,','so she started to cry.','Why did the baby cry?','She was hungry.',['She was sleepy.','She saw a dog.','She wanted a toy.']],
 ['We left the door open,','so the cat ran outside.','Why did the cat get outside?','We left the door open.',['The cat was hungry.','It was raining.','The window broke.']]];
function cause(){const [c,e,q0,a,ds]=pick(CE);const q=txtQ(q0,a,ds,{n:4,say:`${c} ${e} ${q0}`,vis:passage(c+' '+e)});q._m={kind:'cause'};return q}

/* ---------------- syllables ---------------- */
const SYL={cat:1,dog:1,sun:1,tree:1,fish:1,ball:1,tiger:2,rabbit:2,spider:2,pizza:2,monkey:2,apple:2,table:2,pencil:2,flower:2,banana:3,elephant:3,butterfly:3,dinosaur:3,strawberry:3,umbrella:3,tomato:3,computer:3,watermelon:4,alligator:4,caterpillar:4,helicopter:4,refrigerator:5};
function syll(){const w=pick(Object.keys(SYL));
  const q=txtQ(`How many claps in ${w}?`,String(SYL[w]),['1','2','3','4'],{n:4,say:`Clap the parts of the word ${w}. How many claps?`,vis:big(w)});q.opts=['1','2','3','4'];if(SYL[w]===5){return syll()}return q}

/* ---------------- first sounds ---------------- */
const INIT={b:['bee','bus','bat','bed','ball','boat','bug','bird'],d:['dog','drum','duck','door','dish'],f:['fish','fox','five','feet','fork'],g:['goat','grapes','gift'],h:['hat','hug','horse','house','hand'],l:['leg','leaf','lion','lemon'],m:['map','moon','mouse','milk','monkey'],n:['net','nut','nose'],p:['pig','pin','pizza','pen','pear','plane','plant'],r:['rat','rose','rain','car'].filter(w=>w!=='car'),s:['sun','sock','snake','star','spider','spoon','six','sheep'].filter(w=>!['sheep'].includes(w)),t:['ten','tree','train','tiger','truck'],w:['web','watch','whale'],z:['zebra'],k:['cat','cup','cake','key','kite','camel','corn','cow','cap'],j:['jet'].filter(()=>false)};
INIT.k=INIT.k.filter(has);
const initOf={};Object.keys(INIT).forEach(g=>INIT[g].forEach(w=>{if(has(w))initOf[w]=g}));
const INITK=Object.keys(INIT).filter(g=>INIT[g].filter(has).length>=2);
function begin(){
  const g=pick(INITK),ws=INIT[g].filter(has);const [t,a]=shuffle(ws.slice()).slice(0,2);
  const others=INITK.filter(x=>x!==g).flatMap(x=>INIT[x].filter(has));
  const q=picQ(`Which one starts like ${t}?`,a,others,{say:`Which one starts with the same sound as ${t}?`,vis:bigPic(t)});q._m={kind:'begin',g};return q;
}
/* letter on a picture: "starts with the letter B" */
function letterpic(){
  const g=pick(INITK.filter(g=>g!=='k'));const ws=INIT[g].filter(has);const a=pick(ws);const L=a[0];
  const others=INITK.filter(x=>x!==g&&x!=='k').flatMap(x=>INIT[x].filter(has)).filter(w=>w[0]!==L);
  const q=picQ(`Which one starts with ${L.toUpperCase()}?`,a,others,{say:`Which one starts with the letter ${L.toUpperCase()}?`,vis:big(L.toUpperCase()+' '+L)});q._m={kind:'letterpic',L};return q;
}
/* letter recognition */
const CONF={b:['d','p','q'],d:['b','p','q'],p:['q','b','d'],q:['p','g','d'],m:['n','w','u'],n:['m','u','h'],u:['n','v','w'],w:['m','v','u'],s:['z','c','e'],c:['o','e','s'],e:['c','o','a'],a:['o','e','u'],o:['a','c','e'],g:['q','y','j'],h:['n','b','k'],i:['j','t','f'],j:['i','g','y'],k:['h','x','y'],l:['t','f','k'],r:['n','h','f'],t:['f','l','i'],v:['u','w','y'],x:['k','y','z'],y:['v','g','j'],z:['s','x','n'],f:['t','l','r']};
const LET='abcdefghijklmnopqrstuvwxyz'.split('');
function letter(){const L=pick(LET);const cands=CONF[L];
  const q=txtQ(`Find the letter ${L.toUpperCase()}`,L.toUpperCase(),cands.map(x=>x.toUpperCase()),{n:4,say:`Tap the letter ${L.toUpperCase()}.`});q._m={kind:'letter',L};return q}
function lcase(){const L=pick(LET);const up=Math.random()<.5;
  const a=up?L.toUpperCase():L;const ds=CONF[L].map(x=>up?x.toUpperCase():x);
  const q=txtQ(up?`Which little letter goes with ${L.toUpperCase()}?`:`Which big letter goes with ${L}?`,up?L:L.toUpperCase(),up?CONF[L]:CONF[L].map(x=>x.toUpperCase()),{n:4,say:up?`Which little letter goes with the big letter ${L.toUpperCase()}?`:`Which big letter goes with the little letter ${L}?`,vis:big(a)});q._m={kind:'case'};return q}

/* ---------------- short-vowel words ---------------- */
const CVC={
 a:'bad bag bat cab cap cat dad fan gap ham hat jam lap map mat nap pan rag ran rat sad sat tap van wag'.split(' '),
 e:'bed beg den get hen jet leg men net peg pen pet red set ten vet web wet'.split(' '),
 i:'bib big bin bit did dig dim dip fig fin fit hid him hip hit jig kid kit lid lip mix pig pin pit rip sit six tip wig win zip'.split(' '),
 o:'box cot dog dot fox got hop hot job log mop nod not pop pot rob rod sob top'.split(' '),
 u:'bug bus but cub cup cut dug fun gum hug hut jug mud mug nut pup rug run sun tub'.split(' ')};
const CVCALL=uniq(Object.values(CVC).flat());
const CVCPIC=CVCALL.filter(has);
const ham=(a,b)=>a.length===b.length?sum([...a].map((c,i)=>c!==b[i]?1:0)):9;
function near(w,pool,k=3){
  let c=pool.filter(x=>x!==w&&ham(x,w)===1);
  if(c.length<k)c=c.concat(pool.filter(x=>x!==w&&ham(x,w)===2&&!c.includes(x)));
  return shuffle(c).slice(0,k);
}
function cvcpic(){const w=pick(CVCPIC);const q=picQ('Which picture is this word?',w,CVCPIC,{n:3,say:'Read the word. Which picture is it?',vis:big(w)});q._m={kind:'cvcpic'};return q}
function cvctxt(){const w=pick(CVCALL);
  const q=txtQ(`Tap the word: ${w}`,w,near(w,CVCALL,3),{n:4,say:`Tap the word ${w}.`});q._m={kind:'cvctxt'};return q}
function missing(){const w=pick(CVCPIC.filter(w=>w.length===3));const v=[...w].findIndex(c=>'aeiou'.includes(c));
  const vis=bigPic(w)+big([...w].map((c,i)=>i===v?'_':c).join(' '));
  const q=txtQ('Which letter is missing?',w[v],'aeiou'.split('').filter(x=>x!==w[v]),{n:4,say:'Which letter is missing?',vis});q._m={kind:'missing'};return q}
/* spelling by picture with made-up misspellings (never real alternates) */
const SUBS=[['ee','ea'],['ea','ee'],['ai','ay'],['oa','ow'],['sh','ch'],['ch','sh'],['th','ch'],['wh','w'],['ck','k'],['ar','er'],['or','ar'],['ir','er'],['ur','er'],['oo','ou'],['ou','ow'],['ow','ou'],['oy','oi'],['igh','ie'],['ph','f']];
function misspell(w,n=3){
  const out=new Set();
  for(const [a,b] of shuffle(SUBS.slice())){const i=w.indexOf(a);if(i>=0)out.add(w.slice(0,i)+b+w.slice(i+a.length))}
  const vs=[...w].map((c,i)=>'aeiou'.includes(c)?i:-1).filter(i=>i>=0);
  for(const i of shuffle(vs.slice()))for(const v of shuffle('aeiou'.split('')))if(v!==w[i])out.add(w.slice(0,i)+v+w.slice(i+1));
  if(w.endsWith('e'))out.add(w.slice(0,-1));else out.add(w+'e');
  out.delete(w);return shuffle([...out]).slice(0,n);
}
function spellOf(list,label,n=4){return function(){const w=pick(list);
  const q=txtQ('How do you spell it?',w,misspell(w,3),{n,say:'How do you spell it?',vis:bigPic(w)});q._m={kind:label};return q}}
const cvcspell=spellOf(CVCPIC,'cvcspell');

/* ---------------- letter teams ---------------- */
const DIG=['ship','shell','fish','sheep','chick','cheese','chair','bath','teeth','whale'];
const BLEND=['frog','crab','drum','flag','snail','star','tree','plant','spider','cloud','grapes','truck','train'];
const SILE=['cake','snake','whale','plane','kite','bike','five','rose','nose','bone'];
const VTEAM=['tree','bee','sheep','teeth','feet','leaf','rain','train','snail','coat','goat','boat','moon','spoon','boot','cow','owl','clown','mouse','cloud','house','toy'];
const RCON=['car','star','shark','fork','corn','horse','bird','shirt','turtle'];
const readPic=(list,label,n=3)=>function(){const w=pick(list);const q=picQ('Which picture is this word?',w,list.concat(CVCPIC),{n,say:'Read the word. Which picture is it?',vis:big(w)});q._m={kind:label};return q};
const digread=readPic(DIG,'digread'),blendread=readPic(BLEND,'blendread'),silentread=readPic(SILE,'silentread'),vtread=readPic(VTEAM,'vtread'),rcread=readPic(RCON,'rcread');
const digspell=spellOf(DIG,'digspell'),blendspell=spellOf(BLEND,'blendspell'),vtspell=spellOf(VTEAM.concat(RCON),'vtspell');
const PAIRS=[['cap','cape'],['tap','tape'],['mad','made'],['hat','hate'],['can','cane'],['pin','pine'],['kit','kite'],['bit','bite'],['rid','ride'],['hop','hope'],['not','note'],['cub','cube'],['tub','tube'],['cut','cute'],['fin','fine'],['rob','robe'],['slid','slide'],['mat','mate'],['rat','rate'],['dim','dime']];
function silentpair(){const p=pick(PAIRS),w=pick(p),o=p[0]===w?p[1]:p[0];
  const extra=shuffle(PAIRS.flat().filter(x=>!p.includes(x))).slice(0,2);
  const q=txtQ(`Tap the word: ${w}`,w,[o].concat(extra),{n:4,say:`Tap the word ${w}.`});q._m={kind:'silentpair'};return q}

/* ---------------- heart (sight) words ---------------- */
const HOMO=[['there','their'],['to','too','two'],['your'],['one','won'],['would','wood'],['through','threw'],['where','wear'],['which','witch'],['be','bee'],['by','buy','bye'],['no','know'],['for','four'],['write','right'],['see','sea'],['here','hear']];
const homoG=w=>HOMO.find(g=>g.includes(w))||[w];
const S1='the a I to and is you we my see like go look can he she me am it in at on up'.split(' ');
const S2='was are said have they from of one do were what when your there come some want where who how'.split(' ');
const S3='because people again through would could should thought which their great every many these those friend'.split(' ');
const S4='together enough though although another beautiful different important question special surprise through thought whole machine'.split(' ');
const SIGHTALL=uniq(S1.concat(S2,S3,S4));
function sight(list){return function(){const w=pick(list);
  const sims=SIGHTALL.filter(x=>x!==w&&!homoG(w).includes(x)&&(x[0]===w[0]||ham(x,w)<=2||x.length===w.length));
  const pool=sims.length>=3?sims:SIGHTALL.filter(x=>x!==w&&!homoG(w).includes(x));
  const q=txtQ(`Tap the word: ${w}`,w,pool,{n:4,say:`Tap the word ${w}.`});q._m={kind:'sight'};return q}}

/* ---------------- sentences and grammar ---------------- */
const SENT=['The dog ran fast.','My cat sat on the mat.','We like to play.','I see a big tree.','She has a red hat.','The sun is hot.','He can jump high.','Birds fly in the sky.','Mom made a cake.','The frog is green.','We went to the park.','Dad reads a book.','The fish swims in the pond.','I love my puppy.','It is time for bed.','They ate lunch outside.'];
function caps(){const s=pick(SENT);const w=s.split(' ');
  const bad1=s[0].toLowerCase()+s.slice(1);
  const bad2=s.slice(0,-1);
  const i=r(1,w.length-1);const bad3=w.map((x,k)=>k===i?x[0].toUpperCase()+x.slice(1):x).join(' ');
  const bad4=bad1.slice(0,-1);
  const q=txtQ('Which sentence is written right?',s,uniq([bad1,bad2,bad3,bad4]).filter(x=>x!==s),{n:3,say:'Which sentence is written the right way, with a capital letter and a period?'});q._m={kind:'caps'};return q}
const STAT=['The sky is blue','I like pizza','My dad has a car','We play ball','The cat is asleep','Birds can fly','It is a sunny day','She reads a book'];
const QUES=['What is your name','Where is my hat','Can you help me','Who is at the door','How old are you','Do you like dogs','Why is the sky blue','Is it time to eat'];
function endmark(){const isQ=Math.random()<.5;const s=pick(isQ?QUES:STAT);
  const q=txtQ(`${s} ___`,isQ?'?':'.',[isQ?'.':'?'],{n:2,say:`${s}. What goes at the end, a period or a question mark?`});q.opts=shuffle(['.','?']);q.lab={'.':'period','?':'question mark'};q._m={kind:'endmark',isQ};return q}
const CLOZE=[
 ['You wear a ___ on your head.','hat',['shoe','sock','glove']],['A ___ barks.','dog',['cat','cow','pig']],['A ___ gives us milk.','cow',['hen','pig','duck']],['We drink ___.','milk',['rocks','shoes','cars']],
 ['A bird can ___.','fly',['swim','bark','roar']],['A fish can ___.','swim',['fly','knock','type']],['You ride a ___ to school.','bus',['nest','pond','cloud']],['We sleep in a ___.','bed',['sink','tree','boat']],
 ['The ___ shines in the day.','sun',['moon','star','owl']],['The ___ comes out at night.','moon',['sun','rain','kite']],['You eat soup with a ___.','spoon',['fork','shoe','hat']],['We use a ___ to write.','pen',['cup','bed','sock']],
 ['A bee makes ___.','honey',['bread','milk','soup']],['You wear ___ on your feet.','socks',['hats','gloves','coats']],['Fish live in ___.','water',['trees','beds','cars']],['A baby cow is a ___.','calf',['cub','kid','chick']],
 ['We ___ with our eyes.','see',['hear','taste','smell']],['We ___ with our ears.','hear',['see','smell','taste']],['It is cold, so I put on my ___.','coat',['shorts','sandals','swimsuit']],['The opposite of up is ___.','down',['over','in','on']],
 ['A ___ has wings and a beak.','bird',['dog','fish','frog']],['We ___ a cake in the oven.','bake',['jump','sing','swim']],['The baby is ___ in the crib.','sleeping',['running','flying','swimming']],['I brush my ___ every day.','teeth',['eyes','knees','ears']],
 ['A ___ has four legs and goes moo.','cow',['bird','fish','snake']],['Rain falls from a ___.','cloud',['rock','shoe','plate']],['You can read a ___.','book',['rock','nose','cloud']],['She ___ the ball to her friend.','threw',['ate','slept','hid']]];
function cloze(){const [s,a,d]=pick(CLOZE);const q=txtQ(s,a,d,{n:4,say:SAYS(s)+' Which word fits?'});q._m={kind:'cloze'};return q}
/* categories */
const CAT={animal:['cat','dog','pig','bee','fish','frog','lion','tiger','zebra','monkey','elephant','rabbit','duck','sheep','goat','cow','horse','turtle'],fruit:['apple','banana','pear','lemon','strawberry','grapes'],vehicle:['bus','car','train','plane','truck','boat','bike','van'],clothes:['hat','sock','shoe','glove','dress','shirt','coat','cap','boot'],food:['apple','banana','pizza','bread','milk','cheese','carrot','corn','cake'],'body part':['leg','hand','eye','ear','nose','feet','teeth']};
const CATN={animal:'an animal',fruit:'a fruit',vehicle:'a vehicle',clothes:'something you wear','body part':'a body part',food:'food'};
function category(){const k=pick(Object.keys(CAT).filter(k=>k!=='food'));const a=pick(CAT[k].filter(has));
  const others=Object.keys(CAT).filter(x=>x!==k&&x!=='food').flatMap(x=>CAT[x]).filter(w=>has(w)&&!CAT[k].includes(w)&&!(k==='fruit'&&CAT.food.includes(w)));
  const q=picQ(`Which one is ${CATN[k]}?`,a,others,{n:3,say:`Which one is ${CATN[k]}?`});q._m={kind:'category',k};return q}
const COMP=[['sun','flower','sunflower'],['rain','bow','rainbow'],['cup','cake','cupcake'],['butter','fly','butterfly'],['foot','ball','football'],['snow','man','snowman'],['star','fish','starfish'],['tooth','brush','toothbrush'],['sail','boat','sailboat'],['pan','cake','pancake'],['bed','room','bedroom'],['door','bell','doorbell'],['fire','fly','firefly'],['play','ground','playground'],['moon','light','moonlight'],['air','plane','airplane'],['base','ball','baseball'],['bath','tub','bathtub'],['book','case','bookcase'],['hair','brush','hairbrush'],['sand','castle','sandcastle'],['gold','fish','goldfish']];
const OKC=new Set(COMP.map(x=>x[2]).concat(['sunlight','starlight','firelight','bathroom','playroom','sunfish','sailfish','bedtime','airport','footprint','handball','playtime','bathtime','moonbeam']));
function compound(){const [a,b,c]=pick(COMP);const ds=shuffle(COMP.filter(x=>x[1]!==b&&x[0]!==a&&!OKC.has(a+x[1])).map(x=>x[1])).slice(0,3);
  const q=txtQ(`${a} + ___ = ${c}`,b,ds,{n:4,say:`What word goes with ${a} to make ${c}?`});q._m={kind:'compound'};return q}

/* plurals */
const PL1=[['cat','cats'],['dog','dogs'],['hat','hats'],['pig','pigs'],['bed','beds'],['cup','cups'],['frog','frogs'],['book','books'],['tree','trees'],['star','stars']];
const PL2=[['box','boxes'],['fox','foxes'],['dish','dishes'],['bus','buses'],['bench','benches'],['brush','brushes'],['glass','glasses'],['wish','wishes'],['dress','dresses']];
const PL3=[['baby','babies'],['puppy','puppies'],['story','stories'],['lady','ladies'],['fly','flies'],['city','cities'],['berry','berries']];
const PLI=[['mouse','mice'],['foot','feet'],['child','children'],['tooth','teeth'],['man','men'],['goose','geese'],['woman','women'],['leaf','leaves'],['wolf','wolves']];
function plural(list,label){return function(){const [s,p]=pick(list);
  const wrong=uniq([s+'s',s+'es',s+'ies',s.replace(/y$/,'s'),s+'en',s,s.replace(/f$/,'s')]).filter(x=>x!==p);
  const q=txtQ(`One ${s}. Two ___`,p,wrong,{n:4,say:`One ${s}. Two what?`});q._m={kind:label};return q}}
/* past tense */
const PAST=[['jump','jumped'],['walk','walked'],['play','played'],['clap','clapped'],['help','helped'],['hop','hopped'],['bake','baked'],['smile','smiled'],['run','ran'],['eat','ate'],['go','went'],['see','saw'],['sit','sat'],['give','gave'],['swim','swam'],['make','made'],['come','came'],['take','took'],['write','wrote'],['fly','flew'],['sing','sang'],['draw','drew'],['ride','rode'],['grow','grew'],['find','found']];
function past(){const [p,d]=pick(PAST);
  const wrong=uniq([p+'ed',p+'d',p+'s',p+'ing',p.replace(/e$/,'')+'ed',p+p[p.length-1]+'ed']).filter(x=>x!==d);
  const q=txtQ(`Today I ${p}. Yesterday I ___`,d,wrong,{n:4,say:`Today I ${p}. Yesterday I what?`});q._m={kind:'past'};return q}
/* contractions */
const CON=[['do not',"don't"],['is not',"isn't"],['I am',"I'm"],['it is',"it's"],['we are',"we're"],['they are',"they're"],['I will',"I'll"],['can not',"can't"],['she is',"she's"],['he is',"he's"],['let us',"let's"],['did not',"didn't"],['that is',"that's"],['you are',"you're"],['would not',"wouldn't"],['was not',"wasn't"],['I have',"I've"],['we will',"we'll"]];
function contract(){const [l,c]=pick(CON);const raw=c.replace("'",'');
  const ci=c.indexOf("'");const bad=[raw,c.slice(0,ci-1)+"'"+c.slice(ci-1,ci)+c.slice(ci+1),c.slice(0,ci)+c.slice(ci+1)+"'"].filter(x=>x!==c&&x!==raw||x===raw);
  const others=CON.map(x=>x[1]).filter(x=>x!==c);
  const q=txtQ(`Short way to say: ${l}`,c,uniq([raw].concat(shuffle(others).slice(0,2))),{n:4,say:`What is the short way to say ${l}?`});q._m={kind:'contract'};return q}
/* opposites and same-meaning */
const ANT=[['hot','cold','t'],['big','small','s'],['up','down','d'],['happy','sad','e'],['fast','slow','v'],['open','close','a'],['day','night','l'],['full','empty','q'],['new','old','a2'],['wet','dry','w'],['in','out','p'],['push','pull','m'],['loud','quiet','n'],['clean','dirty','c'],['yes','no','y'],['begin','end','b'],['good','bad','g'],['stop','go','o'],['tall','short','h'],['hard','soft','k']].filter(x=>!['new','hard'].includes(x[0]));
const ANTX={tall:['small','big','long'],big:['tall','short','large'],small:['short','tall','tiny'],short:['small','big','tall']};
function antonym(){const [a,b]=pick(ANT);
  const ds=shuffle(ANT.flatMap(x=>[x[0],x[1]]).filter(x=>x!==a&&x!==b&&!(ANTX[a]||[]).includes(x))).slice(0,3);
  const q=txtQ(`What is the opposite of ${a}?`,b,ds,{n:4,say:`What is the opposite of ${a}?`});q._m={kind:'antonym',a,b};return q}
const SYN=[['big','large'],['small','tiny'],['happy','glad'],['fast','quick'],['begin','start'],['shout','yell'],['close','shut'],['pretty','beautiful'],['smart','clever'],['jump','leap'],['mad','angry'],['tired','sleepy'],['kid','child'],['nice','kind'],['rock','stone'],['sad','unhappy'],['little','small'],['look','see']];
function synonym(){const [a,b]=pick(SYN);
  const bad=new Set([a,b]);SYN.forEach(x=>{if(x[0]===a||x[1]===a||x[0]===b||x[1]===b){bad.add(x[0]);bad.add(x[1])}});
  const ds=shuffle(SYN.flatMap(x=>x).filter(x=>!bad.has(x))).slice(0,3);
  const q=txtQ(`Which word means the same as ${a}?`,b,ds,{n:4,say:`Which word means almost the same as ${a}?`});q._m={kind:'synonym',a,b};return q}
/* prefixes and suffixes */
const PRE=[['un','lock','unlock'],['un','happy','unhappy'],['un','kind','unkind'],['un','fair','unfair'],['un','tie','untie'],['un','safe','unsafe'],['re','do','redo'],['re','play','replay'],['re','read','reread'],['re','write','rewrite'],['re','fill','refill'],['re','build','rebuild'],['re','make','remake']];
function prefix(){const [p,b,w]=pick(PRE);
  const q=txtQ(`Add ${p}- to ${b}`,w,[b+p,p+p+b,b.slice(0,-1)+p+b.slice(-1),(p==='un'?'re':'un')+b].filter(x=>x!==w),{n:4,say:`Add ${p} to the front of ${b}. What new word do you make?`});q._m={kind:'prefix'};return q}
const PREM={un:'not',re:'again'};
function prefixmean(){const [p,b,w]=pick(PRE);const a=PREM[p]==='not'?`not ${b}`:`${b} again`;
  const ds=PREM[p]==='not'?[`${b} again`,`${b} more`,`${b} now`]:[`not ${b}`,`${b} more`,`${b} now`];
  const q=txtQ(`What does ${w} mean?`,a,ds,{n:4,say:`What does ${w} mean?`});q._m={kind:'prefixmean'};return q}
const SUF=[['ing','jump','jumping'],['ing','play','playing'],['ing','make','making'],['ing','run','running'],['ing','sit','sitting'],['ing','bake','baking'],['ed','look','looked'],['ed','help','helped'],['ed','hop','hopped'],['ed','smile','smiled'],['ful','help','helpful'],['ful','care','careful'],['ful','joy','joyful'],['less','help','helpless'],['less','care','careless'],['ly','slow','slowly'],['ly','quick','quickly'],['ly','sad','sadly'],['er','fast','faster'],['er','tall','taller'],['est','fast','fastest'],['est','tall','tallest'],['er','big','bigger'],['est','big','biggest']];
function suffix(){const [s,b,w]=pick(SUF);
  const base=b.endsWith('e')?b.slice(0,-1):b;
  const wr=uniq([b+s,base+s,b+b[b.length-1]+s,b+'-'+s,b+s+s[s.length-1]]).filter(x=>x!==w);
  const q=txtQ(`Add -${s} to ${b}`,w,wr,{n:4,say:`Add ${s} to the end of ${b}. What new word do you make?`});q._m={kind:'suffix'};return q}
/* homophones */
const HP=[['I can ___ a bird in the tree.','see',['sea']],['We swim in the ___.','sea',['see']],['Can you ___ me?','hear',['here']],['Come ___ and sit down.','here',['hear']],['I ___ with my pencil.','write',['right']],['Turn ___ at the corner.','right',['write']],['I ___ the answer.','knew',['new']],['I got a ___ toy.','new',['knew']],['I do ___ like peas.','not',['knot']],['The ___ is in the sky.','sun',['son']],['He is my ___.','son',['sun']],['The dog wagged its ___.','tail',['tale']],['Mom read a ___ to us.','tale',['tail']],['The sky is ___.','blue',['blew']],['The wind ___ hard.','blew',['blue']],['We eat ___ for dinner.','meat',['meet']],['Nice to ___ you.','meet',['meat']],['I ate a ___.','pear',['pair','pare']],['I got a ___ of socks.','pair',['pear','pare']],['The ___ ran through the woods.','deer',['dear']],['___ Grandma, I love you.','Dear',['Deer']],['We ___ to the store.','went',['wind']],['She ___ the race.','won',['one']],['I have ___ dog.','one',['won']],['It is time to ___ the boat.','sail',['sale']],['The shirt is on ___.','sale',['sail']],['I need ___ pencils.','two',['to','too']],['I want to go ___.','too',['to','two']],['We ___ to school.','walk',['work']],['The ___ is 60 minutes.','hour',['our']],['This is ___ house.','our',['hour']]].filter(x=>x[0]!=='I do ___ like peas.'&&x[0]!=='We ___ to the store.'&&x[0]!=='We ___ to school.');
function homophone(){const [s,a,d]=pick(HP);const q=txtQ(s,a,d,{n:d.length+1,say:SAYS(s)+' Which word fits?'});q._m={kind:'homophone'};return q}
/* parts of speech */
const POS={noun:['dog','tree','book','house','girl','city','pencil','teacher'],verb:['run','jump','swim','eat','sing','read','climb','write'],adjective:['big','red','soft','happy','cold','tiny','loud','shiny']};
const POSN={noun:'a noun (a person, place or thing)',verb:'a verb (an action word)',adjective:'an adjective (a describing word)'};
function pos(){const k=pick(Object.keys(POS));const a=pick(POS[k]);const ds=Object.keys(POS).filter(x=>x!==k).flatMap(x=>POS[x]);
  const q=txtQ(`Which word is ${POSN[k]}?`,a,ds,{n:4,say:`Which word is ${POSN[k]}?`});q._m={kind:'pos',k};return q}
/* many syllables, text */
function multi(){const n=pick([1,2,3,4]);const ws=Object.keys(SYL);const a=pick(ws.filter(w=>SYL[w]===n));
  const ds=ws.filter(w=>SYL[w]!==n);const q=txtQ(`Which word has ${n} part${n>1?'s':''} (claps)?`,a,ds,{n:4,say:`Which word has ${n} claps?`});q._m={kind:'multi',n};return q}

/* ---------------- short stories with questions ---------------- */
const P1=[
 ['Sam has a red kite. It is windy. Sam runs fast.','What does Sam have?','a red kite',['a blue ball','a green hat','a brown dog']],
 ['Sam has a red kite. It is windy. Sam runs fast.','What is the weather?','windy',['rainy','snowy','hot']],
 ['Pam has a cat. The cat is big and fat. The cat naps on a mat.','Where does the cat nap?','on a mat',['in a box','on a bed','in a tree']],
 ['Pam has a cat. The cat is big and fat. The cat naps on a mat.','What does the cat do?','naps',['runs','swims','sings']],
 ['Ben and Tim go to the pond. They see a duck. The duck says quack.','Who goes to the pond?','Ben and Tim',['Ben and Pam','Tim and Sam','a duck']],
 ['Ben and Tim go to the pond. They see a duck. The duck says quack.','What do they see?','a duck',['a frog','a fish','a cat']],
 ['Mom bakes a cake. It is for Dad. Dad is six.','Who is the cake for?','Dad',['Mom','Sam','the dog']],
 ['Mom bakes a cake. It is for Dad. Dad is six.','What does Mom bake?','a cake',['a pie','bread','a cookie']],
 ['Jen has a pet frog. The frog is green. It can hop and swim.','What color is the frog?','green',['red','blue','brown']],
 ['I see a big bus. The bus is yellow. Kids sit on the bus.','What color is the bus?','yellow',['red','blue','green']]];
const P2=[
 ['Mia went to the park with her dog. The dog chased a ball. Mia laughed and threw it again.','Where did Mia go?','to the park',['to the store','to school','to the beach']],
 ['Mia went to the park with her dog. The dog chased a ball. Mia laughed and threw it again.','What did the dog chase?','a ball',['a cat','a bird','a stick']],
 ['Mia went to the park with her dog. The dog chased a ball. Mia laughed and threw it again.','How did Mia feel?','happy',['sad','scared','sleepy']],
 ['It was cold outside. Leo put on his coat, hat, and gloves. Then he ran out to play in the snow.','Why did Leo put on a coat?','It was cold.',['It was hot.','He was sleepy.','It was night.']],
 ['It was cold outside. Leo put on his coat, hat, and gloves. Then he ran out to play in the snow.','What did Leo play in?','snow',['sand','water','leaves']],
 ['A little seed sat in the dirt. Rain fell on it. The sun warmed it. Soon a green plant grew.','What did the seed need to grow?','rain and sun',['candy','toys','wind only']],
 ['A little seed sat in the dirt. Rain fell on it. The sun warmed it. Soon a green plant grew.','What grew from the seed?','a plant',['a rock','a fish','a house']],
 ['Dan lost his hat at the zoo. He looked by the lions and the zebras. A kind lady found it by the monkeys.','What did Dan lose?','his hat',['his shoe','his dog','his ball']],
 ['Dan lost his hat at the zoo. He looked by the lions and the zebras. A kind lady found it by the monkeys.','Who found the hat?','a kind lady',['a lion','Dan','a zebra']],
 ['Ann and her brother made a fort with blankets. They put pillows inside. Then they read books with a flashlight.','What did they use to make the fort?','blankets',['wood','rocks','boxes']]];
const P3=[
 ['Every morning, Grandpa feeds the birds in his yard. He fills the feeder with seeds. Soon the yard is full of chirping, and Grandpa smiles.','Why does Grandpa fill the feeder?','to feed the birds',['to clean the yard','to scare the birds','to plant a garden']],
 ['Every morning, Grandpa feeds the birds in his yard. He fills the feeder with seeds. Soon the yard is full of chirping, and Grandpa smiles.','How does Grandpa feel?','happy',['angry','bored','scared']],
 ['Nora wanted to ride her bike without training wheels. She fell down two times. Her knee hurt, but she got back up. On the third try, she rode all the way down the street.','What kind of person is Nora?','determined, she keeps trying',['lazy','mean','shy']],
 ['Nora wanted to ride her bike without training wheels. She fell down two times. Her knee hurt, but she got back up. On the third try, she rode all the way down the street.','What happened on the third try?','She rode down the street.',['She fell again.','She gave up.','She lost her bike.']],
 ['The clouds turned dark and the wind began to blow. Papa said we should go inside. A moment later, big drops of rain hit the window.','What was about to happen?','a storm',['a party','a nap','a game']],
 ['The clouds turned dark and the wind began to blow. Papa said we should go inside. A moment later, big drops of rain hit the window.','Why did Papa say to go inside?','It was going to rain.',['It was bedtime.','It was too hot.','He was hungry.']],
 ['Bees are busy insects. They fly from flower to flower to collect nectar. Back at the hive, they turn the nectar into honey.','What do bees turn nectar into?','honey',['sugar','water','wax only']],
 ['Bees are busy insects. They fly from flower to flower to collect nectar. Back at the hive, they turn the nectar into honey.','Where do bees collect nectar?','from flowers',['from trees only','from rocks','from clouds']],
 ['Theo opened his lunch box and frowned. Inside was only an apple. He had wanted a sandwich. Then he found a note from Mom that said, "Look under the apple." Underneath was a sandwich!','Why did Theo frown?','He saw only an apple.',['He was full.','He lost his lunch.','He did not like Mom.']],
 ['Theo opened his lunch box and frowned. Inside was only an apple. He had wanted a sandwich. Then he found a note from Mom that said, "Look under the apple." Underneath was a sandwich!','Where was the sandwich?','under the apple',['in his bag','on the table','at school']]];
function story(bank,label){return function(){const [t,q0,a,d]=pick(bank);
  const q=txtQ(q0,a,d,{n:4,say:`${t} ${q0}`,vis:passage(t)});q._m={kind:label};return q}}

/* ---------------- the ladder ---------------- */
const S=(id,g,n,f)=>({id,g,n,f});
const SK=[
 S('w_rhyme','K','Rhymes',rhyme),
 S('w_famK','K','Word families',famK),
 S('w_syll','K','Count the claps',syll),
 S('w_letter','K','Find the letter',letter),
 S('w_letterpic','K','Letters and pictures',letterpic),
 S('w_begin','K','First sounds',begin),
 S('w_case','K','Big and little letters',lcase),
 S('w_cvcpic','K','Read short words',cvcpic),
 S('w_sight1','K','Heart words 1',sight(S1)),
 S('w_missing','K','Missing letter',missing),
 S('w_cvctxt','K','Pick the word',cvctxt),
 S('w_cvcspell','K','Spell short words',cvcspell),
 S('w_cat','1','Sorting words',category),
 S('w_famread','1','Read word families',famread),
 S('w_digread','1','Letter teams: sh ch th wh',digread),
 S('w_digspell','1','Spell letter teams',digspell),
 S('w_blendread','1','Blends',blendread),
 S('w_blendspell','1','Spell blends',blendspell),
 S('w_sight2','1','Heart words 2',sight(S2)),
 S('w_silentread','1','Silent e',silentread),
 S('w_silentpair','1','Silent e pairs',silentpair),
 S('w_vtread','1','Vowel teams',vtread),
 S('w_plural1','1','More than one',plural(PL1.concat(PL2),'plural1')),
 S('w_caps','1','Capital letters',caps),
 S('w_endmark','1','Periods and question marks',endmark),
 S('w_cloze','1','Finish the sentence',cloze),
 S('w_compound','1','Put words together',compound),
 S('w_story1','1','Short stories',story(P1,'story1')),
 S('w_rcread','2','Bossy r',rcread),
 S('w_vtspell','2','Spell vowel teams',vtspell),
 S('w_sight3','2','Heart words 3',sight(S3)),
 S('w_past','2','Yesterday',past),
 S('w_contract','2','Short ways to say it',contract),
 S('w_ant','2','Opposites',antonym),
 S('w_syn','2','Same meaning',synonym),
 S('w_prefix','2','Word beginnings',prefix),
 S('w_suffix','2','Word endings',suffix),
 S('w_pron','2','Pronouns',pron),
 S('w_punct2','2','! and commas',punct2),
 S('w_factop','2','Fact or opinion',factop),
 S('w_cause','2','Cause and effect',cause),
 S('w_story2','2','Stories',story(P2,'story2')),
 S('w_plural2','3','Tricky plurals',plural(PL3.concat(PLI),'plural2')),
 S('w_homo','3','Words that sound alike',homophone),
 S('w_sight4','3','Heart words 4',sight(S4)),
 S('w_prefixmean','3','What prefixes mean',prefixmean),
 S('w_pos','3','Nouns, verbs and describing words',pos),
 S('w_multi','3','Long words',multi),
 S('w_subjpred','3','Subjects and predicates',subjpred),
 S('w_adverb','3','Adverbs',adverb),
 S('w_story3','3','Longer stories',story(P3,'story3')),
];
const ORDER=SK.map(s=>s.id);
const MODULES=[
 {id:'wsounds',n:'Sounds & Rhymes',gl:'♪',gr:'K',ids:['w_rhyme','w_syll','w_begin']},
 {id:'wletters',n:'Letters',gl:'Aa',gr:'K',ids:['w_letter','w_letterpic','w_case']},
 {id:'wcvc',n:'Reading Short Words',gl:'cat',gr:'K',ids:['w_cvcpic','w_missing','w_cvctxt','w_cvcspell']},
 {id:'wteams',n:'Letter Teams',gl:'sh',gr:'1–2',ids:['w_digread','w_digspell','w_blendread','w_blendspell','w_silentread','w_silentpair','w_vtread','w_rcread','w_vtspell']},
 {id:'wfam',n:'Word Families',gl:'-at',gr:'K–1',ids:['w_famK','w_famread']},
 {id:'wheart',n:'Heart Words',gl:'the',gr:'K–3',ids:['w_sight1','w_sight2','w_sight3','w_sight4']},
 {id:'wsent',n:'Sentences',gl:'. ?',gr:'1',ids:['w_caps','w_endmark','w_cloze']},
 {id:'wwork',n:'Word Work',gl:'+ing',gr:'1–3',ids:['w_plural1','w_compound','w_past','w_contract','w_prefix','w_suffix','w_plural2','w_prefixmean','w_pos','w_multi']},
 {id:'wmean',n:'Word Meanings',gl:'≈',gr:'1–3',ids:['w_cat','w_ant','w_syn','w_homo']},
 {id:'wgram',n:'Grammar',gl:'He!',gr:'2–3',ids:['w_pron','w_punct2','w_subjpred','w_adverb']},
 {id:'wsmart',n:'Reading Smarts',gl:'🤔',gr:'2',ids:['w_factop','w_cause']},
 {id:'wread',n:'Stories',gl:'📖',gr:'1–3',ids:['w_story1','w_story2','w_story3']},
];
return{SK,ORDER,MODULES,PIC};
};
if(typeof module!=='undefined')module.exports=window.makeWords;
