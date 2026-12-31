/* High school math for Brain Climb (grades 9 to 12). Plain browser script.
   window.makeMathHS({r,pick,shuffle,fm,sup,fracS,vis}) returns {SK, MODULES}. Every question builds itself, so numbers change each time.
   The wrong answers are the usual mistakes (flipped sign, forgot to square, swapped sine and cosine), then near misses. */
window.makeMathHS=function(H){
const {r,pick,shuffle,fm,sup,fracS}=H,rt=H.rt;
const uniq=a=>[...new Set(a)];
/* text answer: right one, then likely mistakes in order of preference */
function T(q,a,w,o={}){a=String(a);const l=uniq(w.map(String)).filter(x=>x!==a).slice(0,3);
  /* still short of three? nudge the first number in the answer */
  for(const k of [1,2,3,-1]){if(l.length>=3||!/\d/.test(a))break;const v=a.replace(/\d+/,x=>+x+k);if(v!==a&&!l.includes(v)&&!/\/0/.test(v))l.push(v)}
  return{q,a,opts:shuffle([a,...l]),vis:o.vis||'',say:o.say||''}}
/* whole-number answer: likely mistakes first, then near misses fill the gaps */
function I(q,a,w=[],o={}){const s=o.step||1,l=uniq([...w,a+s,a-s,a+2*s,a-2*s,a+3*s]).filter(x=>x!==a&&Number.isFinite(x)&&(o.neg||a<0||x>=0));return T(q+'',(o.pre||'')+fm(a)+(o.post||''),l.map(x=>(o.pre||'')+fm(x)+(o.post||'')),o)}
/* multiple-choice bank: question|answer|wrong|wrong|wrong */
const bank=s=>{const L=s.trim().split('\n').map(x=>x.split('|').map(y=>y.trim()));return()=>{const [q,a,...w]=pick(L);return T(q,a,shuffle(w))}};
const nz=(a,b)=>{let x;do x=r(a,b);while(!x);return x};
const sg=n=>n<0?`− ${-n}`:`+ ${n}`;
const cx=(k,v='x')=>k===1?v:k===-1?'−'+v:fm(k)+v; /* coefficient times variable */
const tm=(k,v='x')=>k<0?`− ${k===-1?'':-k}${v}`:`+ ${k===1?'':k}${v}`; /* same, as a following term */
const quad=(b,c,a=1)=>`${cx(a,'x²')}${b?' '+tm(b):''}${c?' '+sg(c):''}`;
const lin=(m,b)=>`${cx(m)}${b?' '+sg(b):''}`;
const par=n=>n<0?`(${fm(n)})`:String(n);
const rad=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return n===1?String(k):(k===1?'':k)+'√'+n};
const fact=n=>n<2?1:n*fact(n-1),C=(n,k)=>Math.round(fact(n)/fact(k)/fact(n-k));
const big=x=>Number(x).toLocaleString('en-US');
const S=(id,g,n,f)=>({id,g,n,f});

/* ---------- 9th: Algebra 1 ---------- */
const g9=[
S('h_multi','9','Equations with parentheses',()=>{const a=r(2,6),x=nz(-6,9),b=nz(-7,7),c=a*(x+b);return I(`${a}(x ${sg(b)}) = ${fm(c)}. x = ?`,x,[c/a+b,c-a*b,-x].filter(Number.isInteger),{neg:1})}),
S('h_literal','9','Solve for a letter',bank(`
Solve d = rt for t.|t = d/r|t = dr|t = r/d|t = d − r
Solve P = 2l + 2w for l.|l = (P − 2w)/2|l = P − 2w|l = P/2 + w|l = 2P − w
Solve A = bh/2 for h.|h = 2A/b|h = A/2b|h = Ab/2|h = 2Ab
Solve y = mx + b for x.|x = (y − b)/m|x = y/m − b|x = (y + b)/m|x = m(y − b)
Solve V = lwh for w.|w = V/(lh)|w = Vlh|w = V − lh|w = lh/V
Solve C = 2πr for r.|r = C/(2π)|r = 2πC|r = C − 2π|r = Cπ/2
Solve I = Prt for P.|P = I/(rt)|P = Irt|P = I − rt|P = rt/I
Solve ax + b = c for x.|x = (c − b)/a|x = c/a − b|x = (c + b)/a|x = a(c − b)
Solve F = ma for a.|a = F/m|a = Fm|a = m/F|a = F − m
Solve x + y = 10 for y.|y = 10 − x|y = 10 + x|y = x − 10|y = 10x
Solve 3x + y = 7 for y.|y = 7 − 3x|y = 7 + 3x|y = 3x − 7|y = 7/3 − x
Solve A = (a + b)/2 for b.|b = 2A − a|b = 2A + a|b = A − 2a|b = A/2 − a`)),
S('h_ineq','9','Inequalities that flip',()=>{const a=r(2,7),x=nz(-6,8),b=r(1,9),gt=Math.random()<.5,s=gt?'>':'<',o=gt?'<':'>';return T(`Solve: −${a}x + ${b} ${s} ${fm(-a*x+b)}`,`x ${o} ${fm(x)}`,[`x ${s} ${fm(x)}`,`x ${o} ${fm(-x)}`,`x ${s} ${fm(-x)}`])}),
S('h_stdslope','9','Slope from standard form',()=>{const b=r(2,6),a=nz(-9,9),c=b*nz(-5,5);return T(`What is the slope of ${cx(a)} + ${b}y = ${fm(c)}?`,fracS(-a,b),[fracS(a,b),fracS(-b,a),fracS(b,a),fracS(c,b)])}),
S('h_ptline','9','Equation of a line',()=>{const m=nz(-4,5),x=nz(-4,5),b=nz(-7,8),y=m*x+b;return T(`A line has slope ${fm(m)} and goes through (${fm(x)}, ${fm(y)}). What is its equation?`,`y = ${lin(m,b)}`,[`y = ${lin(m,y)}`,`y = ${lin(m,-b)}`,`y = ${lin(-m,b)}`,`y = ${lin(m,b+1)}`])}),
S('h_perp','9','Parallel and perpendicular',()=>{const n=nz(-5,5),d=r(2,6),p=Math.random()<.35,b=nz(-6,6),m=fracS(n,d);return p?T(`What is the slope of a line parallel to y = ${m==='1'?'':m==='−1'?'−':m.includes('/')?`(${m})`:m}x ${sg(b)}?`,m,[fracS(-n,d),fracS(-d,n),fracS(d,n),fm(b)]):T(`What is the slope of a line perpendicular to y = ${m==='1'?'':m==='−1'?'−':m.includes('/')?`(${m})`:m}x ${sg(b)}?`,fracS(-d,n),[fracS(d,n),fracS(-n,d),m,fm(b)])}),
S('h_elim','9','Systems by elimination',()=>{const x=nz(-5,7),y=nz(-5,7),a=r(2,5),b=r(1,4),c=r(1,4);return I(`${a}x + ${b===1?'':b}y = ${fm(a*x+b*y)} and ${c===1?'':c}x − ${b===1?'':b}y = ${fm(c*x-b*y)}. x = ?`,x,[y,-x],{neg:1})}),
S('h_polyadd','9','Add and subtract polynomials',()=>{const a=r(2,7),b=nz(-6,6),c=r(1,5),d=nz(-6,6),add=Math.random()<.5,s=add?1:-1;let A=a+s*c,B=b+s*d;if(!A||!B)return g9.find(k=>k.id==='h_polyadd').f();return T(`(${quad(b,0,a)}) ${add?'+':'−'} (${quad(d,0,c)})`,quad(B,0,A),[quad(b-s*d||1,0,A),quad(B,0,a-s*c||1),quad(-B,0,A),`${fm(A+B)}x³`])}),
S('h_foil','9','Multiply binomials',()=>{const a=nz(-8,8);let b=nz(-8,8);if(a+b===0)b=a;return T(`(x ${sg(a)})(x ${sg(b)})`,quad(a+b,a*b),[quad(a*b,a+b),quad(0,a*b),quad(a+b,-a*b),quad(-(a+b),a*b),quad(a+b+1,a*b)])}),
S('h_factor','9','Factor trinomials',()=>{const a=nz(-8,8);let b=nz(-8,8);if(a+b===0)b=a;const F=(p,q)=>{[p,q]=[p,q].sort((m,n)=>n-m);return`(x ${sg(p)})(x ${sg(q)})`};return T(`Factor ${quad(a+b,a*b)}`,F(a,b),[F(-a,-b),F(a,-b),F(-a,b),F(a+1,b-1||1),F(a+b,1)])}),
S('h_quadzero','9','Solve by factoring',()=>{let a=nz(-7,7),b=nz(-7,7);while(b===a||b===-a)b=nz(-7,7);const Z=(p,q)=>{[p,q]=[p,q].sort((m,n)=>m-n);return`x = ${fm(p)} or x = ${fm(q)}`};return T(`${quad(-(a+b),a*b)} = 0`,Z(a,b),[Z(-a,-b),Z(-a,b),Z(a,-b)])}),
S('h_disc','9','How many solutions?',()=>{const a=r(1,3),k=pick([0,1,2]);let b,c,D,g=0;do{b=k===1?2*r(1,4)*(a===1?1:a):r(1,8);c=k===1?b*b/(4*a):nz(-6,9);D=b*b-4*a*c;g++}while((k===0?D>=0:k===1?D!==0:D<=0)&&g<400);const n=D>0?'Two real solutions':D===0?'One real solution':'No real solutions';return T(`How many real solutions? ${quad(b,c,a)} = 0`,n,['Two real solutions','One real solution','No real solutions'].filter(x=>x!==n),{say:'How many real solutions does it have? Check b squared minus 4 a c.'})}),
S('h_vertex','9','Vertex of a parabola',()=>{const h=nz(-6,6),k=nz(-8,8),a=pick([1,2,3,-1,-2]);return T(`What is the vertex of y = ${a===1?'':a===-1?'−':fm(a)}(x ${sg(-h)})² ${sg(k)}?`,`(${fm(h)}, ${fm(k)})`,[`(${fm(-h)}, ${fm(k)})`,`(${fm(h)}, ${fm(-k)})`,`(${fm(-h)}, ${fm(-k)})`])}),
S('h_expgrow','9','Growth and decay',()=>{if(Math.random()<.5){const p=pick([100,200,500,1000]),k=r(2,4),b=pick([2,3]);return I(`${big(p)} bacteria ${b===2?'double':'triple'} every hour. How many after ${k} hours?`,p*b**k,[p*b*k,p*b**(k-1),p*b**(k+1),p+b*k],{step:p})}const p=pick([3,5,8,12,20,25]),up=Math.random()<.5;return T(`y = 400(${up?(1+p/100).toFixed(2):(1-p/100).toFixed(2)})^x. What is happening each step?`,`${up?'Growing':'Shrinking'} ${p}%`,[`${up?'Shrinking':'Growing'} ${p}%`,`${up?'Growing':'Shrinking'} ${100-p}%`,`Growing ${100+p}%`])}),
S('h_simprad','9','Simplify radicals',()=>{const k=r(2,7),n=pick([2,3,5,6,7]);return T(`Simplify √${k*k*n}`,rad(k*k*n),[`${n}√${k}`,`${k*k}√${n}`,`${k}√${n+1}`,`${k*n}`])}),
S('h_arith','9','Arithmetic sequences',()=>{const a=r(-8,15),d=nz(-6,9),n=r(8,25);return I(`${[0,1,2,3].map(i=>fm(a+i*d)).join(', ')}, … What is term ${n}?`,a+(n-1)*d,[a+n*d,n*d,a+(n-2)*d],{neg:1,step:Math.abs(d)})}),
S('h_twoway','9','Two-way tables',()=>{const a=r(5,20),b=r(5,20),c=r(5,20),d=r(5,20);const tb=`<table style="border-collapse:collapse;margin:0 auto;font-size:1.15rem">${[['','Dog','Cat'],['Kids',a,b],['Adults',c,d]].map((R,i)=>`<tr>${R.map((x,j)=>`<t${i&&j?'d':'h'} style="border:2px solid var(--line);padding:8px 16px">${x}</t${i&&j?'d':'h'}>`).join('')}</tr>`).join('')}</table>`;
 return Math.random()<.5?T('Of the kids, what fraction picked dog?',`${a}/${a+b}`,[`${a}/${a+c}`,`${a}/${a+b+c+d}`,`${a}/${b}`],{vis:tb}):T('Of everyone who picked cat, what fraction are adults?',`${d}/${b+d}`,[`${d}/${c+d}`,`${d}/${a+b+c+d}`,`${b}/${b+d}`],{vis:tb})}),
];

/* ---------- 10th: Geometry ---------- */
const TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]];
const g10=[
S('h_parallel','10','Angles and parallel lines',()=>{const a=r(35,145);const [n,v]=pick([['alternate interior',a],['corresponding',a],['same-side interior',180-a],['alternate exterior',a]]);return T(`Two parallel lines are cut by a third line. One angle is ${a}°. Its ${n} angle is?`,`${v}°`,[`${180-v===v?v+10:180-v}°`,`${Math.abs(90-a)||45}°`,`${v+10}°`])}),
S('h_similar','10','Similar triangles',()=>{const k=r(2,5),a=r(3,9);let b=r(3,12);while(b===a)b=r(3,12);return I(`Two triangles are similar. ${a} matches ${a*k}. What does ${b} match?`,b*k,[b+a*k-a,a*k+b,b*(k+1)],{step:k})}),
S('h_congr','10','Proving triangles congruent',bank(`
Which of these does NOT prove two triangles congruent?|AAA|SSS|SAS|ASA
Two sides and the angle between them match. Which rule is it?|SAS|SSA|ASA|AAS
Two angles and the side between them match. Which rule is it?|ASA|AAS|SAS|SSS
All three sides match. Which rule is it?|SSS|AAA|SAS|ASA
Two angles and a side that is not between them match. Which rule is it?|AAS|ASA|SSA|SAS
Right triangles with equal hypotenuses and one equal leg are congruent by|HL|AAA|SSA|ASA
Matching all three angles proves triangles are|similar|congruent|equal in area|right triangles
Why can't you use SSA?|two different triangles can fit|the angles never match|the sides are too long|it only works for squares
Once two triangles are congruent, their matching parts are|congruent|only similar|perpendicular|parallel
Triangle ABC ≅ triangle DEF. Which side matches AB?|DE|EF|DF|FE
Triangle ABC ≅ triangle DEF. Which angle matches C?|F|D|E|B
In an isosceles triangle, the angles across from the equal sides are|equal|supplementary|right angles|always 60°`)),
S('h_special','10','Special right triangles',()=>{const s=r(2,9);const [q,a,w]=pick([[`45-45-90 triangle, legs ${s}. Hypotenuse?`,`${s}√2`,[`${2*s}`,`${s}√3`,`${s}`]],[`30-60-90 triangle, short leg ${s}. Hypotenuse?`,`${2*s}`,[`${s}√3`,`${s}√2`,`${3*s}`]],[`30-60-90 triangle, short leg ${s}. Long leg?`,`${s}√3`,[`${2*s}`,`${s}√2`,`${3*s}`]],[`30-60-90 triangle, hypotenuse ${2*s}. Short leg?`,`${s}`,[`${s}√3`,`${2*s}√3`,`${s}√2`]]]);return T(q,a,w)}),
S('h_trig','10','Sine, cosine, tangent',()=>{const [a,b,c]=pick(TRI),f=pick(['sin','cos','tan']);const v={sin:`${b}/${c}`,cos:`${a}/${c}`,tan:`${b}/${a}`};return T(`The angle x is at the bottom right. ${f} x = ?`,v[f],[...Object.values(v).filter(x=>x!==v[f]),f==='tan'?`${a}/${b}`:`${c}/${f==='sin'?b:a}`],{vis:rt(a,b,c),say:`What is the ${{sin:'sine',cos:'cosine',tan:'tangent'}[f]} of the angle at the bottom right?`})}),
S('h_trigpick','10','Which ratio do you use?',bank(`
You know the angle and the hypotenuse. You want the opposite side.|sine|cosine|tangent|none of these
You know the angle and the hypotenuse. You want the adjacent side.|cosine|sine|tangent|none of these
You know the angle and the adjacent side. You want the opposite side.|tangent|sine|cosine|none of these
A ladder leans on a wall. You know its length and its angle with the ground. How high does it reach?|sine|cosine|tangent|none of these
You stand 50 feet from a tree and know the angle up to its top. How tall is it?|tangent|sine|cosine|none of these
A ramp's length and its angle with the ground are known. How far does it run along the ground?|cosine|sine|tangent|none of these
Opposite over hypotenuse is|sine|cosine|tangent|the slope
Adjacent over hypotenuse is|cosine|sine|tangent|the slope
Opposite over adjacent is|tangent|sine|cosine|the hypotenuse
sin 30° equals|1/2|√3/2|√2/2|1
cos 60° equals|1/2|√3/2|√2/2|0
tan 45° equals|1|0|1/2|√3
sin 40° equals the cosine of which angle?|50°|40°|140°|90°`)),
S('h_midpt','10','Midpoint',()=>{const x=r(-5,6),y=r(-5,6),dx=nz(-4,4),dy=nz(-4,4),P=(a,b)=>`(${fm(a)}, ${fm(b)})`;return T(`Midpoint of ${P(x-dx,y-dy)} and ${P(x+dx,y+dy)}?`,P(x,y),[P(2*x||1,2*y),P(dx,dy),P(y,x),P(x+1,y),P(x,y-1)])}),
S('h_dist','10','Distance between points',()=>{const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[4,3,5],[8,6,10]]),x=r(-3,4),y=r(-3,4);return I(`Distance from (${fm(x)}, ${fm(y)}) to (${fm(x+a)}, ${fm(y+b)})?`,c,[a+b,Math.abs(a-b),c*c])}),
S('h_polyang','10','Angles in polygons',()=>{const [n,m]=pick([['quadrilateral',4],['pentagon',5],['hexagon',6],['octagon',8],['nonagon',9],['decagon',10]]);return Math.random()<.5?I(`Interior angles of a ${n} add up to?`,(m-2)*180,[m*180,(m-1)*180,360],{post:'°',step:90}):I(`Each angle of a regular ${n}?`,(m-2)*180/m,[360/m,180/m,(m-1)*180/m].filter(Number.isInteger),{post:'°',step:15})}),
S('h_circang','10','Angles in circles',()=>{const a=2*r(15,80);const [q,v,w]=pick([[`An arc is ${a}°. What is the inscribed angle that opens to it?`,a/2,[a,180-a/2,2*a]],[`An inscribed angle is ${a/2}°. What is its arc?`,a,[a/2,180-a/2,360-a]],[`An arc is ${a}°. What is its central angle?`,a,[a/2,180-a/2,360-a]]]);return I(q,v,w,{post:'°',step:10})}),
S('h_sector','10','Arcs and sectors',()=>{const d=pick([90,60,120,180,45]),k=360/d,R=k*r(1,3);if(Math.random()<.5)return T(`Circle with radius ${R}. Length of a ${d}° arc?`,`${2*R/k}π`.replace(/^1π/,'π'),[`${R*R/k}π`,`${2*R}π`,`${R/k}π`.replace(/^1π/,'π'),`${4*R/k}π`]);return T(`Circle with radius ${R}. Area of a ${d}° slice?`,`${R*R/k}π`.replace(/^1π/,'π'),[`${2*R/k}π`.replace(/^1π/,'π'),`${R*R}π`,`${2*R*R/k}π`,`${R*R/k+1}π`])}),
S('h_volcone','10','Cones, pyramids, spheres',()=>{const k=r(0,2);if(k===0){const R=r(1,5),h=3*r(1,5),v=R*R*h/3;return T(`Cone: r = ${R}, h = ${h}. Volume?`,`${v}π`,[`${3*v}π`,`${2*v}π`,`${v+R}π`])}if(k===1){const b=r(2,7),h=3*r(1,5),v=b*b*h/3;return I(`Pyramid with a ${b} by ${b} base, height ${h}. Volume?`,v,[3*v,b*h,v*2])}const R=3*r(1,3),v=4*R**3/3;return T(`Sphere with r = ${R}. Volume?`,`${v}π`,[`${4*R*R}π`,`${R**3}π`,`${4*R**3}π`])}),
S('h_surf','10','Surface area',()=>{if(Math.random()<.5){const a=r(2,8),b=r(2,8),c=r(2,8);return I(`Box: ${a} by ${b} by ${c}. Surface area?`,2*(a*b+b*c+a*c),[a*b*c,a*b+b*c+a*c,2*(a+b+c)],{step:4})}const R=r(1,6),h=r(2,9),v=2*R*R+2*R*h;return T(`Closed can: r = ${R}, h = ${h}. Surface area?`,`${v}π`,[`${2*R*h}π`,`${R*R*h}π`,`${v+R}π`,`${R*R+2*R*h}π`])}),
S('h_rigid','10','Reflect and rotate',()=>{const x=nz(-7,7);let y=nz(-7,7);if(Math.abs(y)===Math.abs(x))y+=y>0?1:-1;const P=(a,b)=>`(${fm(a)}, ${fm(b)})`,all=[P(x,-y),P(-x,y),P(-x,-y),P(y,x),P(-y,x),P(y,-x)];const [n,v]=pick([['reflected over the x-axis',P(x,-y)],['reflected over the y-axis',P(-x,y)],['rotated 180° about the origin',P(-x,-y)],['reflected over y = x',P(y,x)],['rotated 90° counterclockwise about the origin',P(-y,x)]]);return T(`${P(x,y)} is ${n}. Where does it land?`,v,shuffle(all.filter(q=>q!==v)))}),
S('h_circeq','10','Equation of a circle',()=>{const h=nz(-6,6),k=nz(-6,6),R=r(2,9),E=(a,b,c)=>`(x ${sg(-a)})² + (y ${sg(-b)})² = ${c}`;return Math.random()<.5?T(`Circle centered at (${fm(h)}, ${fm(k)}) with radius ${R}. Equation?`,E(h,k,R*R),[E(-h,-k,R*R),E(h,k,R),E(-h,k,R*R),E(h,k,2*R)]):T(`What are the center and radius of ${E(h,k,R*R)}?`,`(${fm(h)}, ${fm(k)}), r = ${R}`,[`(${fm(-h)}, ${fm(-k)}), r = ${R}`,`(${fm(h)}, ${fm(k)}), r = ${R*R}`,`(${fm(-h)}, ${fm(-k)}), r = ${R*R}`])}),
];

/* ---------- 11th: Algebra 2 ---------- */
const cplx=(a,b)=>`${a?fm(a):''}${b?(a?` ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}i`:`${b===1?'':b===-1?'−':fm(b)}i`):''}`||'0';
const g11=[
S('h_complex','11','Complex numbers',()=>{const a=nz(-6,6),b=nz(-6,6),c=nz(-6,6),d=nz(-6,6);const k=r(0,2);if(k===0){const p=r(2,40),v=['1','i','−1','−i'];return T(`i${sup(p)} = ?`,v[p%4],v)}if(k===1)return T(`(${cplx(a,b)}) + (${cplx(c,d)})`,cplx(a+c,b+d),[cplx(a+c,b-d||1),cplx(a-c||1,b+d),cplx(a+d,b+c),cplx(a+c+1,b+d)]);return T(`(${cplx(a,b)})(${cplx(c,d)})`,cplx(a*c-b*d,a*d+b*c),[cplx(a*c+b*d,a*d+b*c),cplx(a*c,b*d),cplx(a*c-b*d,a*d-b*c),cplx(a*c-b*d+1,a*d+b*c)])}),
S('h_ratexp','11','Fraction exponents',()=>{const [b,n,m]=pick([[2,3,2],[3,3,2],[2,4,3],[3,4,3],[3,2,3],[2,2,3],[4,2,3],[5,2,3],[2,5,2],[2,5,3],[2,3,4],[5,3,2],[10,3,2],[2,3,1],[3,4,1],[5,3,1]]),B=b**n,neg=Math.random()<.3,v=b**m;return neg?T(`${B}^(−${m}/${n})`,`1/${v}`,[fm(-v),String(v),`1/${B}`,`1/${v*b}`]):I(`${B}^(${m}/${n})`,v,[b,Number.isInteger(B*m/n)?B*m/n:v+b,v*b],{step:b})}),
S('h_log','11','Logarithms',()=>{const b=pick([2,3,4,5,10]),k=r(1,b===2?8:b===10?5:4),x=b**k;if(Math.random()<.65)return I(`log base ${b} of ${big(x)}`,k,[x/b,k+1,k-1]);return T(`Which says the same thing as log base ${b} of ${big(x)} = ${k}?`,`${b}^${k} = ${big(x)}`,[`${k}^${b} = ${big(x)}`,`${big(x)}^${k} = ${b}`,`${b} × ${k} = ${big(x)}`])}),
S('h_logrule','11','Log rules',()=>{const a=r(2,9),b=r(2,9),n=r(2,5);const [q,v,w]=pick([[`log ${a} + log ${b}`,`log ${a*b}`,[`log ${a+b}`,`log ${a} × log ${b}`,`log (${a}/${b})`]],[`log ${a*b} − log ${b}`,`log ${a}`,[`log ${a*b-b}`,`log ${a*b*b}`,`log ${a*b} ÷ log ${b}`]],[`${n} log ${a}`,`log ${a**n}`,[`log ${a*n}`,`log ${a+n}`,`(log ${a})${sup(n)}`]],[`ln(e${sup(n)})`,`${n}`,[`e${sup(n)}`,`${n}e`,'1']]]);return T(`${q} = ?`,v,w)}),
S('h_expeq','11','Exponential equations',()=>{const b=pick([2,3,5]),x=r(1,4),c=r(1,3);return Math.random()<.5?I(`${b}^(x + ${c}) = ${b**(x+c)}. x = ?`,x,[x+c,x+2*c]):I(`${b}^(2x) = ${b**(2*x)}. x = ?`,x,[2*x,4*x,b**x])}),
S('h_remain','11','Remainder theorem',()=>{const a=nz(-3,3),b=nz(-5,5),c=nz(-6,6);const v=a*a+b*a+c;return I(`What is the remainder when ${quad(b,c)} is divided by (x ${sg(-a)})?`,v,[a*a-b*a+c,c,-v],{neg:1})}),
S('h_compose','11','Function composition',()=>{const a=r(2,5),b=nz(-6,6),x=nz(-4,5),fg=Math.random()<.5;const f=t=>a*t+b,g=t=>t*t;const v=fg?f(g(x)):g(f(x));return I(`f(x) = ${lin(a,b)} and g(x) = x². ${fg?`f(g(${fm(x)}))`:`g(f(${fm(x)}))`} = ?`,v,[fg?g(f(x)):f(g(x)),f(x)*g(x),f(x)+g(x)],{neg:1})}),
S('h_inverse','11','Inverse functions',()=>{const a=r(2,9),b=nz(-9,9);const o=b<0?`x + ${-b}`:`x − ${b}`,p=b<0?`x − ${-b}`:`x + ${b}`;return T(`What is the inverse of f(x) = ${lin(a,b)}?`,`(${o})/${a}`,[`(${p})/${a}`,`x/${a} ${sg(-b)}`,`${a}x ${sg(-b)}`,`1/(${lin(a,b)})`])}),
S('h_domain','11','What x cannot be',()=>{const a=nz(-9,9);let b=nz(-9,9);while(b===a||b===-a)b=nz(-9,9);const k=r(0,1);return k?T(`Which value of x is not allowed in (x ${sg(-b)})/(x ${sg(-a)})?`,fm(a),[fm(b),fm(-a),fm(-b),'0']):T(`What is the domain of √(x ${sg(-a)})?`,`x ≥ ${fm(a)}`,[`x ≤ ${fm(a)}`,`x ≥ ${fm(-a)}`,`x > ${fm(a)}`,'all real numbers'])}),
S('h_ratsimp','11','Simplify rational expressions',()=>{const a=nz(-8,8);let b=nz(-8,8);while(a+b===0||a===b)b=nz(-8,8);return T(`Simplify (${quad(a+b,a*b)}) / (x ${sg(a)})`,`x ${sg(b)}`,[`x ${sg(a)}`,`x ${sg(-b)}`,`x ${sg(a*b)}`,`x ${sg(a+b)}`])}),
S('h_radeq','11','Radical equations',()=>{const s=r(2,9),b=nz(-9,12);return I(`√(x ${sg(b)}) = ${s}. x = ?`,s*s-b,[s*s+b,s-b,2*s-b],{neg:1})}),
S('h_abseq','11','Absolute value equations',()=>{const c=nz(-8,8),d=r(1,9),Z=(p,q)=>{[p,q]=[p,q].sort((m,n)=>m-n);return p===q?`x = ${fm(p)}`:`x = ${fm(p)} or ${fm(q)}`};return T(`|x ${sg(-c)}| = ${d}`,Z(c-d,c+d),[`x = ${fm(c+d)}`,Z(-c-d,-c+d),Z(-d,d),`x = ${fm(c-d)}`])}),
S('h_geoseq','11','Geometric sequences',()=>{const a=r(1,5),q=pick([2,3,-2,4]),n=r(5,7);return I(`${[0,1,2,3].map(i=>fm(a*q**i)).join(', ')}, … What is term ${n}?`,a*q**(n-1),[a*q**n,a*q**(n-2),-a*q**(n-1),a+(n-1)*q],{neg:1,step:Math.abs(q)})}),
S('h_series','11','Adding up a series',()=>{if(Math.random()<.5){const n=pick([10,20,30,50,100]);return I(`1 + 2 + 3 + … + ${n} = ?`,n*(n+1)/2,[n*n/2,n*(n-1)/2,n*n],{step:n})}const a=r(1,4),q=pick([2,3]),n=r(4,6);return I(`Add the first ${n} terms: ${a} + ${a*q} + ${a*q*q} + …`,a*(q**n-1)/(q-1),[a*q**n,a*q**(n-1),a*(q**(n-1)-1)/(q-1)],{step:a})}),
S('h_endbeh','11','Polynomial graphs',()=>{const d=r(2,7),a=nz(-4,4);const e=d%2===0,k=e?(a>0?'both ends up':'both ends down'):(a>0?'left end down, right end up':'left end up, right end down');return Math.random()<.65?T(`What do the ends of y = ${cx(a,'x'+sup(d))} do?`,k,['both ends up','both ends down','left end down, right end up','left end up, right end down'].filter(x=>x!==k)):I(`At most, how many turning points can a degree ${d} polynomial have?`,d-1,[d,d+1])}),
S('h_empirical','11','The normal curve',()=>{const m=10*r(5,12),s=pick([5,10,15]);const [q,a]=pick([[`between ${m-s} and ${m+s}`,'68%'],[`between ${m-2*s} and ${m+2*s}`,'95%'],[`between ${m-3*s} and ${m+3*s}`,'99.7%'],[`above ${m}`,'50%'],[`above ${m+s}`,'16%'],[`above ${m+2*s}`,'2.5%']]);return T(`Scores are normal with mean ${m} and standard deviation ${s}. About what share is ${q}?`,a,shuffle(['68%','95%','99.7%','50%','16%','2.5%'].filter(x=>x!==a)))}),
S('h_count','11','Permutations and combinations',()=>{const n=r(4,9),k=r(2,3);return Math.random()<.5?I(`Choose ${k} of ${n} people for a team. How many ways?`,C(n,k),[fact(n)/fact(n-k),n*k,C(n,k-1)]):I(`${n} runners. How many ways to fill the top ${k} places in order?`,fact(n)/fact(n-k),[C(n,k),n**k,n*k],{step:n})}),
];

/* ---------- 12th: Precalculus, statistics and money ---------- */
const UC=[[0,'0','1','0'],[30,'1/2','√3/2','√3/3'],[45,'√2/2','√2/2','1'],[60,'√3/2','1/2','√3'],[90,'1','0','undefined'],[120,'√3/2','−1/2','−√3'],[135,'√2/2','−√2/2','−1'],[150,'1/2','−√3/2','−√3/3'],[180,'0','−1','0'],[210,'−1/2','−√3/2','√3/3'],[225,'−√2/2','−√2/2','1'],[240,'−√3/2','−1/2','√3'],[270,'−1','0','undefined'],[300,'−√3/2','1/2','−√3'],[315,'−√2/2','√2/2','−1'],[330,'−1/2','√3/2','−√3/3']];
const flip=s=>s==='0'||s==='undefined'?s:s[0]==='−'?s.slice(1):'−'+s;
const piS=d=>{const s=fracS(d,180);if(s==='1')return'π';if(!s.includes('/'))return s+'π';const [n,m]=s.split('/');return`${n==='1'?'':n}π/${m}`};
const g12=[
S('h_radian','12','Degrees and radians',()=>{const d=pick([30,45,60,90,120,135,150,180,210,225,240,270,300,315,330,360]);const oth=shuffle([30,45,60,90,120,135,150,180,210,225,240,270,300,315,330].filter(x=>x!==d));return Math.random()<.5?T(`${d}° in radians?`,piS(d),oth.map(piS)):T(`${piS(d)} radians in degrees?`,d+'°',oth.map(x=>x+'°'))}),
S('h_unitc','12','The unit circle',()=>{const [d,s,c,t]=pick(UC),k=r(0,2),v=[s,c,t][k];return T(`${['sin','cos','tan'][k]} ${d}° = ?`,v,[flip(v),...shuffle([s,c,flip(s),flip(c)]),'1','0','1/2','√3/2'])}),
S('h_ident','12','Trig identities',bank(`
sin²x + cos²x = ?|1|0|tan²x|2
sin x / cos x = ?|tan x|cot x|sec x|1
1 / cos x = ?|sec x|csc x|cot x|tan x
1 / sin x = ?|csc x|sec x|cot x|cos x
1 + tan²x = ?|sec²x|csc²x|1|cot²x
1 + cot²x = ?|csc²x|sec²x|tan²x|1
sin 2x = ?|2 sin x cos x|2 sin x|sin²x − cos²x|sin²x
cos 2x = ?|cos²x − sin²x|2 cos x|2 sin x cos x|cos²x + sin²x
1 − sin²x = ?|cos²x|tan²x|−cos²x|sin²x
sin(−x) = ?|−sin x|sin x|cos x|−cos x
cos(−x) = ?|cos x|−cos x|sin x|−sin x
sin(90° − x) = ?|cos x|sin x|−cos x|tan x
tan x · cos x = ?|sin x|cos x|1|sec x`)),
S('h_wave','12','Amplitude and period',()=>{const a=r(2,7),b=pick([1,2,3,4,6]),f=pick(['sin','cos']);const y=`y = ${pick(['','−'])}${a} ${f}(${b===1?'':b}x)`;if(Math.random()<.45)return I(`What is the amplitude of ${y}?`,a,[b,2*a,-a]);const p=piS(360/b);return T(`What is the period of ${y}?`,p,[`${b===1?4:2*b}π`,piS(180/b),`${a}π`,'2π','π'])}),
S('h_lawcos','12','Law of sines or cosines?',bank(`
You know all three sides and want an angle. Which law starts it?|law of cosines|law of sines|Pythagorean theorem|either one
You know two sides and the angle between them. Which law starts it?|law of cosines|law of sines|Pythagorean theorem|either one
You know two angles and one side. Which law starts it?|law of sines|law of cosines|Pythagorean theorem|either one
The law of cosines becomes the Pythagorean theorem when the angle is|90°|60°|45°|180°
c² = a² + b² − 2ab cos C uses angle C, which is|between a and b|across from a|across from b|always 90°
The law of sines says a / sin A equals|b / sin B|sin B / b|a sin B|b sin B
Sides 3 and 4 with a 60° angle between them. The third side squared is?|13|25|37|7
Sides 5 and 8 with a 60° angle between them. The third side is?|7|√89|√129|13
Sides 2 and 3 with a 60° angle between them. The third side squared is?|7|13|19|1
Which case can give two different triangles?|two sides and an angle not between them|three sides|two sides and the angle between them|two angles and a side
Sides 3 and 5 with a 120° angle between them. The third side is?|7|√19|√34|8`)),
S('h_vector','12','Vectors',()=>{const [a,b,c]=pick(TRI.concat([[6,8,10],[9,12,15]])),k=r(0,2);if(k===0)return I(`How long is the vector ⟨${fm(a*pick([1,-1]))}, ${fm(b*pick([1,-1]))}⟩?`,c,[a+b,Math.abs(a-b),a*b]);const u=[nz(-6,6),nz(-6,6)],v=[nz(-6,6),nz(-6,6)],V=(x,y)=>`⟨${fm(x)}, ${fm(y)}⟩`;if(k===1)return T(`${V(...u)} + ${V(...v)}`,V(u[0]+v[0],u[1]+v[1]),[V(u[0]-v[0],u[1]-v[1]),V(u[0]*v[0],u[1]*v[1]),V(u[0]+v[1],u[1]+v[0]),V(u[0]+v[0]+1,u[1]+v[1])]);const d=u[0]*v[0]+u[1]*v[1];return I(`Dot product: ${V(...u)} · ${V(...v)}`,d,[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0],u[0]*v[1]-u[1]*v[0]],{neg:1})}),
S('h_matrix','12','Matrices',()=>{const [a,b,c,d]=[r(-4,6),r(-4,6),r(-4,6),r(-4,6)];const M=(...m)=>`[${fm(m[0])} ${fm(m[1])}; ${fm(m[2])} ${fm(m[3])}]`;const mv=`<table style="margin:0 auto;border-left:3px solid;border-right:3px solid;border-radius:8px;font-size:1.5rem;font-weight:700"><tr><td style="padding:6px 16px">${fm(a)}</td><td style="padding:6px 16px">${fm(b)}</td></tr><tr><td style="padding:6px 16px">${fm(c)}</td><td style="padding:6px 16px">${fm(d)}</td></tr></table>`;if(Math.random()<.6)return I('What is the determinant?',a*d-b*c,[a*d+b*c,a*c-b*d,a+d],{neg:1,vis:mv});const m=r(2,4),n=r(2,5),p=r(2,5);return T(`A ${m} × ${n} matrix times a ${n} × ${p} matrix gives what size?`,`${m} × ${p}`,[`${n} × ${n}`,`${p} × ${m}`,`${m} × ${n}`,`${n} × ${p}`,'It can\'t be done'])}),
S('h_conic','12','Conic sections',bank(`
x² + y² = 25 is a|circle|parabola|ellipse|hyperbola
x²/9 + y²/4 = 1 is|an ellipse|a circle|a hyperbola|a parabola
x²/9 − y²/4 = 1 is|a hyperbola|an ellipse|a circle|a parabola
y = 2x² − 3 is|a parabola|a circle|an ellipse|a hyperbola
x = y² + 1 is|a parabola opening right|a parabola opening up|a circle|a hyperbola
4x² + 4y² = 36 is|a circle with radius 3|a circle with radius 6|an ellipse|a hyperbola
y²/16 − x²/9 = 1 opens|up and down|left and right|only up|only right
How long is the longest axis of x²/25 + y²/9 = 1?|10|5|25|6
An ellipse has how many foci?|2|1|0|4
All points the same distance from one point make|a circle|an ellipse|a parabola|a line
All points the same distance from a point and a line make|a parabola|a circle|an ellipse|a hyperbola
The path of a thrown ball is closest to|a parabola|a hyperbola|a circle|a straight line`)),
S('h_limit','12','A first look at limits',()=>{const a=r(2,9),k=r(0,2);if(k===0)return I(`As x gets close to ${a}, (x² − ${a*a})/(x − ${a}) gets close to?`,2*a,[0,a,a*a]);if(k===1){const m=r(2,5),b=r(1,8);return I(`As x gets close to ${a}, ${m}x + ${b} gets close to?`,m*a+b,[m+b,m*a,a+b])}const n=r(1,6),d=r(2,7);return T(`As x gets huge, (${cx(n)} + 5)/(${d}x − 1) gets close to?`,fracS(n,d),['0',fm(n),'−5','it grows forever'])}),
S('h_ev','12','Expected value',()=>{const n=pick([4,5,10,20]),w=n*r(1,4),c=r(1,4),v=w/n-c;return T(`A ticket costs $${c}. You have a 1 in ${n} chance to win $${w}. On average, what do you gain or lose per ticket?`,v===0?'You break even':`You ${v>0?'gain':'lose'} $${Math.abs(v)}`,[v===0?'You gain $1':`You ${v>0?'lose':'gain'} $${Math.abs(v)}`,`You gain $${w-c}`,v===0?'You lose $1':'You break even',`You lose $${c+Math.abs(v)+1}`])}),
S('h_binom','12','Binomial basics',()=>{const p=pick([.1,.2,.25,.4,.5]),n=pick([20,40,60,100]);if(Math.random()<.5)return I(`You try ${n} times with a ${p*100}% chance each time. How many successes do you expect?`,n*p,[n*(1-p),n/2,n*p/2].filter(Number.isInteger),{});const k=r(3,5),h=r(1,k-1);return T(`Flip a fair coin ${k} times. What is the chance of exactly ${h} head${h>1?'s':''}?`,`${C(k,h)}/${2**k}`,[[1,2**k],[h,k],[C(k,h),2*k],[1,2],[h,2**k],[k-1,2*k]].filter(([n,d])=>n*2**k!==C(k,h)*d).map(([n,d])=>`${n}/${d}`),{})}),
S('h_zscore','12','Z-scores',()=>{const m=10*r(5,12),s=pick([5,8,10]),z=pick([-2,-1.5,-1,-.5,.5,1,1.5,2,2.5]),x=m+z*s;return T(`Mean ${m}, standard deviation ${s}. What is the z-score of ${x}?`,fm(z),[fm(-z),fm(z*s),fm(z+1===0?3:z+1),fm(z*2)])}),
S('h_compound','12','Compound interest',()=>{const P=pick([1000,2000,5000,10000]),i=pick([5,10,20]),y=pick([2,3]),v=P*(1+i/100)**y,F=x=>'$'+big(Math.round(x*100)/100);return T(`${F(P)} grows ${i}% a year for ${y} years. How much is it?`,F(v),[F(P*(1+i*y/100)),F(P*(1+i/100)**(y-1)),F(v+P*i/100)])}),
S('h_loan','12','Money in real life',bank(`
The rule of 72 estimates how long money takes to|double|triple|disappear|earn 72%
At 6% a year, money doubles in about how many years?|12|6|24|72
At 8% a year, money doubles in about how many years?|9|8|16|72
Which costs the most in total interest on the same loan?|a longer loan at the same rate|a shorter loan at the same rate|paying extra each month|a bigger down payment
APR on a credit card tells you|the yearly cost of borrowing|your credit limit|your minimum payment|your reward points
Paying only the minimum on a credit card means you will|pay much more interest|pay no interest|pay it off fastest|raise your limit
Gross pay minus taxes and deductions is|net pay|base pay|overtime|a bonus
A 401(k) match from your employer is|extra money added to your savings|a loan from your job|a tax you pay|a kind of insurance
Your income moves into the 22% tax bracket. What gets taxed at 22%?|only the dollars in that bracket|all your income|half your income|only your savings
A deductible is what you pay|before insurance starts paying|every month for insurance|after insurance pays|only when you cancel
Which usually hurts a credit score most?|missing payments|checking your own score|having a job change|paying early
Diversifying investments mainly lowers|risk from any one company|your taxes to zero|the price of stocks|your income`)),
];
const SK=[...g9,...g10,...g11,...g12],ids=(...l)=>l.map(x=>'h_'+x);
const MODULES=[
{id:'halg1',n:'Algebra 1: Lines',gl:'y=mx+b',gr:'9th',ids:ids('multi','literal','ineq','stdslope','ptline','perp','elim')},
{id:'hquad',n:'Quadratics',gl:'x²',gr:'9th',ids:ids('polyadd','foil','factor','quadzero','disc','vertex','simprad')},
{id:'hgeo',n:'Geometry Proofs',gl:'≅',gr:'10th',ids:ids('parallel','similar','congr','polyang','midpt','dist','rigid')},
{id:'htrig',n:'Trigonometry',gl:'sin',gr:'10th–12th',ids:ids('special','trig','trigpick','radian','unitc','ident','wave','lawcos')},
{id:'hcirc',n:'Circles & Solids',gl:'πr²',gr:'10th',ids:ids('circang','sector','circeq','volcone','surf')},
{id:'halg2',n:'Algebra 2',gl:'√x',gr:'11th',ids:ids('complex','ratexp','domain','ratsimp','radeq','abseq','remain','endbeh')},
{id:'hfun',n:'Functions & Logs',gl:'log',gr:'9th–11th',ids:ids('expgrow','log','logrule','expeq','compose','inverse')},
{id:'hseq',n:'Sequences & Series',gl:'Σ',gr:'9th–11th',ids:ids('arith','geoseq','series')},
{id:'hpre',n:'Precalculus',gl:'lim',gr:'12th',ids:ids('vector','matrix','conic','limit')},
{id:'hstat',n:'Statistics',gl:'σ',gr:'9th–12th',ids:ids('twoway','empirical','count','ev','binom','zscore')},
{id:'hmoney',n:'Money & Interest',gl:'$',gr:'12th',ids:ids('compound','loan')}];
return{SK,MODULES};
};
