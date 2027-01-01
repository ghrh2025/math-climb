/* College mode content. Plain browser script; the page reads window.COLLEGE.
   mc:   question | right | wrong | wrong | wrong | why
   type: prompt | answer (alternatives split by /) | why          -> typed answer
   vocab: foreign = English = sounds like (optional)               -> taught first, then asked in harder ways
   gen:  functions that build a fresh problem: {q, num, why, tol?} -> typed number
   Item keys come from the text, so editing a line restarts only that line's progress. */
(function(){
const r=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,pick=a=>a[Math.floor(Math.random()*a.length)];
const f=(x,d=2)=>String(+x.toFixed(d)),money=x=>'$'+x.toLocaleString('en-US',{maximumFractionDigits:2});
const lines=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean).map(x=>x.split('|').map(y=>y.trim()));
const mc=s=>lines(s).map(p=>({t:'mc',q:p[0],a:p[1],w:p.slice(2,5),why:p[5]}));
const type=s=>lines(s).map(p=>({t:'type',q:p[0],a:p[1].split('/').map(x=>x.trim()),why:p[2]||''}));
const vocab=s=>s.trim().split('\n').map(x=>x.split('=').map(y=>y.trim())).map(p=>({t:'vocab',f:p[0],e:p[1],h:p[2]||''}));
const gen=o=>Object.keys(o).map(k=>({t:'gen',id:k,make:o[k]}));
const sg=n=>n<0?`− ${-n}`:`+ ${n}`,neg=n=>String(n).replace('-','−');
const fact=n=>n<2?1:n*fact(n-1),C=(n,k)=>Math.round(fact(n)/fact(k)/fact(n-k));

/* ================= ENGLISH ================= */
const english={id:'en',n:'English',ic:'✒️',c:'#8A3FA0',units:[
{id:'usage',n:'Usage and mechanics',items:mc(`
Which sentence is correct?|Neither of the reports was finished on time.|Neither of the reports were finished on time.|Neither of the report was finished on time.|Neither of the reports have been finished on time.|"Neither" is the subject and it is singular. "Of the reports" doesn't change that.
Which sentence is correct?|Give the draft to whoever asks first.|Give the draft to whomever asks first.|Give the draft to whomsoever asks first.|Give the draft to who asks first.|The pronoun is the subject of "asks," so it takes the subject form. The whole clause is the object of "to."
Which sentence has a dangling modifier?|Walking to class, the rain started.|Walking to class, I got caught in the rain.|As I walked to class, the rain started.|The rain started while I walked to class.|The opening phrase has to describe the subject that follows it. Rain wasn't walking to class.
Which sentence uses the subjunctive correctly?|The board insists that he resign.|The board insists that he resigns.|The board insists that he resigned tomorrow.|The board insists that he will resigns.|Demands and recommendations take the bare verb: insists that he resign.
Which sentence is punctuated correctly?|The data were clear; the committee ignored them.|The data were clear, the committee ignored them.|The data were clear; and the committee, ignored them.|The data were clear the committee ignored them.|A semicolon can join two independent clauses. A comma alone makes a comma splice.
Which sentence is parallel?|She likes to plan, to draft, and to revise.|She likes planning, drafting, and to revise.|She likes to plan, drafting, and revision.|She likes planning, to draft, and to revise.|Items in a series should share one grammatical form.
Choose the correct word: The new policy will ___ every department.|affect|effect|effectuate on|affection|Affect is usually the verb and effect the noun. "To effect" means to bring about.
Which sentence is correct?|The criteria are listed on page two.|The criteria is listed on page two.|The criterias are listed on page two.|The criterion are listed on page two.|Criteria is plural. The singular is criterion.
Which sentence means that only some of the students, the ones who studied, passed?|The students who studied passed.|The students, who studied, passed.|The students, who studied passed.|The students who studied, passed.|No commas makes the clause restrictive, so it limits which students. Commas would mean all of them studied.
Choose the correct word: Her argument ___ that the author was biased.|implied|inferred|insinuated of|deferred|Speakers and texts imply. Readers and listeners infer.
`)},
{id:'vocab',n:'Vocabulary',items:mc(`
What does "obdurate" mean?|stubbornly unyielding|easily confused|openly generous|briefly visible|From Latin durus, hard. The same root gives you durable and duress.
What does "laconic" mean?|using very few words|sadly nostalgic|slow to anger|lacking in color|From Laconia, home of the Spartans, who were famous for terse replies.
What does "equivocate" mean?|to use vague language to avoid committing|to treat two sides equally|to speak loudly and at length|to calculate precisely|Literally "equal voice": wording that could be heard two ways.
What does "perfunctory" mean?|done with little care or interest|done with great ceremony|done in advance|done in secret|A perfunctory review goes through the motions.
What does "sanguine" mean?|optimistic|bloodthirsty|exhausted|suspicious|From Latin for blood. Medieval medicine tied an excess of blood to a cheerful temperament.
What does "ameliorate" mean?|to make better|to make worse|to combine|to delay|From Latin melior, better. The opposite is exacerbate.
What does "tendentious" mean?|promoting a particular point of view|tending toward laziness|sensitive to touch|lasting a long time|Often used of writing that argues a cause while claiming to be neutral.
What does "disinterested" mean in careful usage?|impartial|bored|hostile|uninformed|A judge should be disinterested, never uninterested.
What does "inchoate" mean?|just begun and not fully formed|impossible to understand|openly angry|made of many parts|An inchoate idea is still taking shape. It is not a synonym for incoherent.
What does "pellucid" mean?|clear and easy to understand|dim and gloomy|poisonous|sticky|From Latin per + lucere, to shine through.
`)},
{id:'rhetoric',n:'Rhetorical devices',items:mc(`
"We shall fight on the beaches, we shall fight on the landing grounds" is an example of what?|anaphora|epistrophe|litotes|zeugma|Anaphora repeats words at the start of successive clauses. Epistrophe repeats them at the end.
"Ask not what your country can do for you; ask what you can do for your country" is an example of what?|chiasmus|synecdoche|hyperbole|onomatopoeia|The second half reverses the first: country/you, you/country.
"That's not a bad idea," meaning it's a good one, is an example of what?|litotes|paradox|apostrophe|metonymy|Litotes affirms something by denying its opposite.
"The White House announced a new policy" is an example of what?|metonymy|simile|personification|oxymoron|Metonymy swaps in something associated. Synecdoche uses a part for the whole, as in "all hands."
"She broke his car and his heart" is an example of what?|zeugma|anaphora|allusion|euphemism|One verb governs two objects in different senses.
A speaker opens with her twenty years as an ER nurse. What appeal is this?|ethos|pathos|logos|kairos|Ethos is credibility. Pathos is emotion, logos is reasoning, kairos is timing.
"Now is the time. If we wait until spring, the chance is gone." Which appeal is strongest?|kairos|ethos|logos|bathos|Kairos argues from the opportune moment.
"I won't even mention my opponent's bankruptcy" is an example of what?|apophasis|antithesis|asyndeton|epiphora|Apophasis raises a subject by claiming not to raise it.
"I came, I saw, I conquered" leaves out conjunctions. What is that called?|asyndeton|polysyndeton|ellipsis|hypotaxis|Asyndeton drops conjunctions for speed. Polysyndeton piles them on.
In Toulmin's model, what links the evidence to the claim?|the warrant|the qualifier|the rebuttal|the backing|The warrant is the assumption, often unstated, that makes the evidence count. Backing supports the warrant.
`)},
{id:'logic',n:'Arguments and fallacies',items:mc(`
"You can't trust her tax plan. She's been divorced twice." Which fallacy?|ad hominem|straw man|slippery slope|false cause|It attacks the person instead of the plan.
"Sales rose after we changed the logo, so the logo raised sales." Which fallacy?|post hoc ergo propter hoc|circular reasoning|appeal to authority|equivocation|One event following another doesn't show the first caused the second.
"Either we cut this program or the college closes." Which fallacy?|false dilemma|red herring|tu quoque|hasty generalization|It presents two options when others exist.
"He wants lower defense spending, so he wants us defenseless." Which fallacy?|straw man|begging the question|bandwagon|false analogy|It replaces the real position with an extreme one that is easier to attack.
"The book is trustworthy because it says it is." Which fallacy?|circular reasoning|false dilemma|appeal to pity|composition|The conclusion is hiding in the premise. This is also called begging the question.
"All A are B. All C are B. So all C are A." What is wrong?|The middle term is undistributed.|The premises contradict each other.|It affirms the antecedent.|Nothing; it is valid.|Cats and dogs are both animals, which doesn't make cats dogs.
"If it rains, the game is canceled. The game was canceled, so it rained." What is this?|affirming the consequent|modus ponens|modus tollens|denying the antecedent|The game could have been canceled for another reason.
Which argument form is always valid?|If P then Q. Not Q. Therefore not P.|If P then Q. Q. Therefore P.|If P then Q. Not P. Therefore not Q.|P or Q. P. Therefore not Q.|This is modus tollens. "P or Q. P. Therefore not Q" fails because "or" allows both.
What makes an argument sound?|It is valid and its premises are true.|It is persuasive to experts.|Its conclusion is true.|It has more than one premise.|Validity is about form. Soundness adds true premises.
"You smoke too, so your warning about smoking is wrong." Which fallacy?|tu quoque|false cause|equivocation|appeal to tradition|Hypocrisy doesn't make the claim false.
`)},
{id:'style',n:'Style and concision',items:mc(`
Which version is the most direct?|We decided to delay the launch.|A decision was made by us to delay the launch.|The decision that was made was to delay the launch.|There was a decision to effect a delay of the launch.|Put the actor in the subject and the action in the verb.
Which word in this sentence is a nominalization? "The committee conducted an investigation of the claim."|investigation|committee|conducted|claim|A nominalization is a verb or adjective turned into a noun. "The committee investigated the claim" is shorter and clearer.
Which phrase can "due to the fact that" almost always become?|because|although|in order to|provided that|Five words doing the work of one.
When is the passive voice the better choice?|When the actor is unknown or doesn't matter|When you want to sound academic|When the sentence is short|Whenever you write in the past tense|"The samples were stored at 4°C" is fine, because nobody cares who opened the refrigerator.
Which revision removes the redundancy in "past history and future plans"?|history and plans|past history and plans|history and future plans|past events of history and plans|History is already past and plans are already about the future.
In a well-built sentence, where does the most important new information usually go?|at the end|in the middle|right after the first comma|inside parentheses|Readers give natural stress to the end. Start with what they already know.
Which is the strongest thesis?|Remote work widened the pay gap because it hid junior staff from promotion.|This paper is about remote work.|Remote work has many pros and cons.|Remote work is a very interesting topic.|A thesis makes a specific claim that someone could disagree with, and says why.
What is wrong with "The report was very unique"?|Unique doesn't take degrees.|Unique needs a hyphen.|Very should follow unique.|Report can't be unique.|In formal usage, something is one of a kind or it isn't.
What does "omit needless words" come from?|The Elements of Style|The Chicago Manual of Style|Politics and the English Language|On Writing Well|It's Strunk's rule, carried on by E. B. White. Orwell and Zinsser gave similar advice.
Which transition signals a concession?|Admittedly|Therefore|Likewise|Specifically|A concession grants the other side a point before you answer it.
`)},
{id:'lit',n:'Literature',items:mc(`
What is free indirect discourse?|Third-person narration that takes on a character's voice|A character speaking aloud alone on stage|A narrator addressing the reader|Dialogue without quotation marks|Jane Austen made it famous: the narrator's grammar, the character's thoughts.
How many lines does a sonnet have?|14|12|16|10|Shakespearean sonnets end in a couplet. Petrarchan ones split into an octave and a sestet.
What is the meter of "Shall I compare thee to a summer's day?"|iambic pentameter|trochaic tetrameter|dactylic hexameter|anapestic trimeter|Five unstressed-stressed feet.
Who wrote "Beloved"?|Toni Morrison|Alice Walker|Zora Neale Hurston|Maya Angelou|Published in 1987, it won the 1988 Pulitzer Prize.
What is an unreliable narrator?|One whose account the reader has reason to doubt|One who dies before the end|One who knows every character's thoughts|One who is never named|Humbert Humbert and Stevens the butler are standard examples.
Which novel opens with "Call me Ishmael"?|Moby-Dick|Heart of Darkness|The Scarlet Letter|Treasure Island|Melville, 1851.
What does "in medias res" mean?|starting in the middle of the action|ending without a resolution|telling a story inside a story|repeating an image throughout|The Iliad and the Odyssey both do it.
Dramatic irony happens when|the audience knows something a character doesn't|a character says the opposite of what they mean|the ending surprises everyone|two characters share one name|We know Juliet is alive. Romeo doesn't.
Who wrote "Mrs Dalloway"?|Virginia Woolf|E. M. Forster|Katherine Mansfield|Edith Wharton|Published in 1925, it takes place over a single day in London.
What is a bildungsroman?|a coming-of-age novel|a novel in letters|a satire of chivalry|a novel based on real people|Great Expectations and Jane Eyre are examples. A novel in letters is epistolary.
`)}]};

/* ================= MATH ================= */
const math={id:'ma',n:'Math',ic:'∑',c:'#1F6FB8',units:[
{id:'func',n:'Functions and logs',items:[...gen({
 logval(){const b=pick([2,3,5,10]),k=r(2,b===2?7:4);return{q:`log base ${b} of ${b**k} = ?`,num:k,why:`${b} to the power ${k} is ${b**k}.`}},
 logsum(){const b=pick([2,3,6,10]),k=r(2,3),t=b**k,d=pick([2,3,4,5,6,8,9].filter(x=>t%x===0&&t/x>1).concat(b));return{q:`log base ${b} of ${d}, plus log base ${b} of ${t/d}. Total?`,num:k,why:`Adding logs multiplies the insides: ${d} × ${t/d} = ${t} = ${b}^${k}.`}},
 compose(){const a=r(2,5),b=r(-6,6)||1,c=r(1,4),x=r(1,5);return{q:`f(x) = ${a}x ${sg(b)} and g(x) = x² ${sg(c)}. Find f(g(${x})).`,num:a*(x*x+c)+b,why:`g(${x}) = ${x*x+c}, then f(${x*x+c}) = ${a*(x*x+c)+b}.`}},
 doubling(){const t=pick([3,4,5,6]),k=r(2,5),p=pick([100,200,500]);return{q:`A population of ${p} doubles every ${t} years. How big is it after ${t*k} years?`,num:p*2**k,why:`That is ${k} doublings: ${p} × 2^${k}.`}}}),
...mc(`
What is the domain of ln(x − 3)?|x > 3|x ≥ 3|x > 0|all real numbers|The inside of a log must be strictly positive.
Which function is its own inverse?|f(x) = 1/x|f(x) = x²|f(x) = 2x|f(x) = x + 1|Apply 1/x twice and you're back at x.
ln(a) − ln(b) equals|ln(a/b)|ln(a − b)|ln(a)/ln(b)|ln(ab)|Subtracting logs divides the insides.
What is sin²θ + cos²θ?|1|0|tan²θ|2 sinθ cosθ|The Pythagorean identity. 2 sinθ cosθ is sin 2θ.
Which graph transformation is f(x − 2)?|shift right 2|shift left 2|shift up 2|shift down 2|x has to be 2 larger to give the same output.
Which is an odd function?|x³ − x|x² + 1|cos x|e^x|Odd means f(−x) = −f(x).
`)]},
{id:'limits',n:'Limits and continuity',items:[...gen({
 factor(){const a=r(2,12);return{q:`Limit as x → ${a} of (x² − ${a*a}) / (x − ${a})`,num:2*a,why:`Factor the top: (x − ${a})(x + ${a}). Cancel, then plug in: ${a} + ${a}.`}},
 sinlim(){const b=pick([1,2,4,5]),a=b*r(2,4)+pick([0,b]);return{q:`Limit as x → 0 of sin(${a}x) / ${b===1?'':b}x`,num:a/b,why:`sin(u)/u → 1, so this goes to ${a}/${b} = ${a/b}.`}},
 inf(){const b=r(2,5),a=b*r(2,6),c=r(1,9),d=r(1,9);return{q:`Limit as x → ∞ of (${a}x² + ${c}x) / (${b}x² + ${d})`,num:a/b,why:`Same degree top and bottom, so only the leading coefficients matter: ${a}/${b}.`}}}),
...mc(`
What does L'Hôpital's rule require?|a 0/0 or ∞/∞ form|a finite denominator|a polynomial on top|a two-sided infinite limit|Otherwise differentiating top and bottom gives a wrong answer.
f is continuous at a when|the limit at a exists and equals f(a)|f(a) is defined|the limit at a exists|f is differentiable near a|All three parts matter: f(a) exists, the limit exists, and they agree.
Which function is continuous but not differentiable at 0?|∣x∣|x²|sin x|1/x|There's a corner at 0. 1/x isn't even continuous there.
The limit as n → ∞ of (1 + 1/n)^n is|e|1|∞|0|This is one definition of e, and the root of continuous compounding.
f is continuous on [0, 1], f(0) = −2, f(1) = 5. What is guaranteed?|f has a zero in (0, 1)|f is increasing|f has exactly one zero|f(1/2) = 1.5|That's the Intermediate Value Theorem. It promises at least one zero.
What does the squeeze theorem need?|two bounding functions with the same limit|a function that is differentiable|two functions that never cross|a bounded domain|If both bounds go to L, whatever is trapped between them goes to L.
The limit as x → 0 of sin(1/x) is|does not exist|0|1|∞|It keeps oscillating between −1 and 1.
`)]},
{id:'deriv',n:'Derivatives',items:[...gen({
 power(){const a=r(2,6),n=r(2,4),b=r(-9,9)||2,c=r(1,3);return{q:`f(x) = ${a}x^${n} ${sg(b)}x. Find f′(${c}).`,num:a*n*c**(n-1)+b,why:`f′(x) = ${a*n}x${n>2?'^'+(n-1):''} ${sg(b)}. Plug in ${c}.`}},
 prod(){const a=r(2,7),b=r(1,6),c=r(2,5);return{q:`f(x) = (${a}x + ${b})e^(${c}x). Find f′(0).`,num:a+b*c,why:`Product rule: ${a}e^(${c}x) + ${c}(${a}x + ${b})e^(${c}x). At 0 that's ${a} + ${b*c}.`}},
 chain(){const a=r(2,4),b=r(1,5),n=r(2,3);return{q:`f(x) = (${a}x + ${b})^${n}. Find f′(1).`,num:n*(a+b)**(n-1)*a,why:`Chain rule: ${n}(${a}x + ${b})${n>2?'^'+(n-1):''} · ${a}, at x = 1.`}},
 optimize(){const a=r(1,3),m=r(2,9);return{q:`Profit is P(x) = ${2*a*m}x − ${a===1?'':a}x². Which x maximizes it?`,num:m,why:`P′(x) = ${2*a*m} − ${2*a}x = 0 at x = ${m}, and P″ is negative.`}}}),
...mc(`
What is the derivative of ln x?|1/x|e^x|x ln x|−1/x²|Valid for x > 0.
What is the derivative of tan x?|sec²x|−csc²x|sec x tan x|cot x|Use the quotient rule on sin x / cos x.
If f′(c) = 0 and f″(c) > 0, then c is a|local minimum|local maximum|inflection point|zero of f|Flat and curving upward: the bottom of a bowl.
What does the Mean Value Theorem say about a smooth trip averaging 60 mph?|At some instant you went exactly 60.|You never went over 60.|You went 60 most of the time.|Your top speed was 120.|Somewhere the instantaneous rate equals the average rate.
What is the derivative of x^x for x > 0?|x^x (ln x + 1)|x · x^(x−1)|x^x ln x|x^(x+1)|Take logs first: y = x^x, ln y = x ln x, then differentiate.
What is d/dx of arctan x?|1/(1 + x²)|1/√(1 − x²)|sec²x|−1/(1 + x²)|1/√(1 − x²) goes with arcsin.
`)]},
{id:'integ',n:'Integrals',items:[...gen({
 poly(){const a=3*r(1,3),b=r(1,8),c=r(1,4);return{q:`∫ from 0 to ${c} of (${a}x² + ${b}) dx`,num:a/3*c**3+b*c,why:`Antiderivative: ${a/3===1?'':a/3}x³ + ${b}x. At ${c} it's ${a/3*c**3+b*c}, at 0 it's 0.`}},
 recip(){const a=r(2,9),k=r(2,5);return{q:`∫ from 1 to e^${k} of ${a}/x dx`,num:a*k,why:`${a} ln x from 1 to e^${k} is ${a} × ${k}.`}},
 avg(){const a=2*r(1,5),c=r(2,8);return{q:`What is the average value of f(x) = ${a}x on [0, ${c}]?`,num:a*c/2,why:`The integral is ${a/2} · ${c}² = ${a/2*c*c}. Divide by the width, ${c}.`}},
 series(){const n=r(2,5),a=r(1,4)*(n-1);return{q:`Sum the infinite series ${a} + ${a}/${n} + ${a}/${n*n} + …`,num:a*n/(n-1),why:`Geometric with ratio 1/${n}: ${a} ÷ (1 − 1/${n}).`}}}),
...mc(`
What is ∫ x e^x dx?|x e^x − e^x + C|x e^x + C|x²e^x/2 + C|e^x + C|Integration by parts with u = x, dv = e^x dx.
What is ∫ cos(2x) dx?|sin(2x)/2 + C|2 sin(2x) + C|−sin(2x)/2 + C|sin(2x) + C|Undo the chain rule by dividing by 2.
Which substitution solves ∫ 2x·√(x² + 1) dx?|u = x² + 1|u = 2x|u = √x|u = x|du = 2x dx is sitting right there.
The improper integral of 1/x² from 1 to ∞ is|1|∞|0|1/2|−1/x goes from −1 to 0. The integral of 1/x diverges.
The Fundamental Theorem of Calculus says d/dx of ∫ from a to x of f(t) dt is|f(x)|F(x) − F(a)|f(x) − f(a)|f′(x)|Differentiation undoes integration for continuous f.
Which series diverges?|the sum of 1/n|the sum of 1/n²|the sum of 1/2^n|the sum of 1/n!|The harmonic series grows without bound, very slowly.
`)]},
{id:'linalg',n:'Linear algebra',items:[...gen({
 det2(){const a=r(-5,6),b=r(-5,6),c=r(-5,6),d=r(-5,6);return{q:`Determinant of [[${neg(a)}, ${neg(b)}], [${neg(c)}, ${neg(d)}]] (rows listed in order)`,num:a*d-b*c,why:`ad − bc = ${neg(a*d)} − (${neg(b*c)}).`}},
 dot(){const v=[r(-4,5),r(-4,5),r(-4,5)],w=[r(-4,5),r(-4,5),r(-4,5)];return{q:`Dot product of (${v.map(neg).join(', ')}) and (${w.map(neg).join(', ')})`,num:v.reduce((s,x,i)=>s+x*w[i],0),why:`Multiply matching entries and add: ${v.map((x,i)=>neg(x*w[i])).join(' + ')}.`}},
 eig(){const a=r(1,8),b=r(1,6);return{q:`What is the larger eigenvalue of [[${a}, ${b}], [${b}, ${a}]]?`,num:a+b,why:`The vector (1, 1) gets scaled by ${a} + ${b}. The other eigenvalue is ${a} − ${b}.`}},
 rank(){const m=r(3,7),n=m+r(1,4),k=r(1,m);return{q:`A ${m} × ${n} matrix has rank ${k}. What is the dimension of its null space?`,num:n-k,why:`Rank plus nullity equals the number of columns: ${n} − ${k}.`}}}),
...mc(`
A square matrix is invertible exactly when|its determinant is not zero|its trace is not zero|it is symmetric|it has no zero entries|A zero determinant means it squashes space flat, and that can't be undone.
If Av = λv and v is not zero, v is|an eigenvector of A|orthogonal to A|in the null space of A|a unit vector|A only stretches v. It doesn't change its direction line.
Vectors are linearly independent when|only the zero combination gives zero|they are all perpendicular|none of them is zero|they have the same length|Perpendicular nonzero vectors are independent, but independent ones needn't be perpendicular.
Which is always true for invertible A and B?|(AB)⁻¹ = B⁻¹A⁻¹|(AB)⁻¹ = A⁻¹B⁻¹|AB = BA|det(A + B) = det A + det B|Undo the last step first, like socks and shoes.
Real symmetric matrices always have|real eigenvalues|positive eigenvalues|distinct eigenvalues|determinant 1|The spectral theorem. It's why principal components come out perpendicular.
A system with more unknowns than equations, if consistent, has|infinitely many solutions|exactly one solution|no solution|exactly two solutions|There's at least one free variable.
`)]},
{id:'disc',n:'Counting and proof',items:[...gen({
 choose(){const n=r(5,10),k=r(2,3);return{q:`How many ways can you choose a committee of ${k} from ${n} people?`,num:C(n,k),why:`${n} choose ${k}. Order doesn't matter.`}},
 perm(){const n=r(5,9);return{q:`${n} runners race. How many ways can gold, silver and bronze go?`,num:n*(n-1)*(n-2),why:`Order matters: ${n} × ${n-1} × ${n-2}.`}},
 mod(){const m=pick([5,10,11]),a=pick(m===10?[3,7]:[2,3,7]),e=r(10,40);let x=1;for(let i=0;i<e;i++)x=x*a%m;let o=1,y=a%m;while(y!==1){y=y*a%m;o++}return{q:`What is the remainder when ${a}^${e} is divided by ${m}?`,num:x,why:`Powers of ${a} repeat every ${o} steps mod ${m}, and ${e} leaves remainder ${e%o} mod ${o}.`}},
 handshake(){const n=r(8,25);return{q:`${n} people all shake hands once with each other. How many handshakes?`,num:n*(n-1)/2,why:`${n} × ${n-1} ÷ 2, since each handshake uses two people.`}}}),
...mc(`
What is the contrapositive of "If P, then Q"?|If not Q, then not P|If Q, then P|If not P, then not Q|P and not Q|It's logically equivalent to the original. The converse and inverse aren't.
How do you prove "All swans are white" false?|find one swan that isn't white|find many white swans|show most birds aren't white|show whiteness is undefined|One counterexample sinks a universal claim.
A proof by induction needs|a base case and an inductive step|two base cases|a contradiction|a finite set|Knock over the first domino, and show each one knocks over the next.
How many subsets does a set of n elements have?|2^n|n²|n!|2n|Each element is in or out.
The negation of "every student passed" is|at least one student did not pass|no student passed|every student failed|most students failed|Negating "for all" gives "there exists one that doesn't."
The standard proof that √2 is irrational works by|contradiction|induction|exhaustion|construction|Assume it's a fraction in lowest terms, then show both parts must be even.
`)]}]};

/* ================= STATISTICS ================= */
const stats={id:'st',n:'Statistics',ic:'σ',c:'#0F7A6C',units:[
{id:'dist',n:'Distributions',items:[...gen({
 z(){const m=r(50,120),s=pick([4,5,8,10]),k=pick([-2.5,-2,-1.5,-1,-.5,.5,1,1.5,2,2.5]);return{q:`Mean ${m}, standard deviation ${s}. What is the z-score of ${m+k*s}?`,num:k,why:`(${m+k*s} − ${m}) ÷ ${s}.`}},
 binmean(){const n=pick([20,40,50,100,200]),p=pick([.1,.2,.3,.4]);return{q:`X is binomial with n = ${n} and p = ${p}. What is its variance?`,num:n*p*(1-p),why:`np(1 − p) = ${n} × ${p} × ${f(1-p)}.`}},
 linvar(){const v=r(2,9),a=r(2,5),b=r(1,20);return{q:`Var(X) = ${v}. What is Var(${a}X + ${b})?`,num:a*a*v,why:`The ${b} just shifts. The ${a} gets squared: ${a*a} × ${v}.`}},
 sumsd(){const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]);return{q:`X and Y are independent with standard deviations ${a} and ${b}. What is the standard deviation of X − Y?`,num:c,why:`Variances add even for a difference: √(${a*a} + ${b*b}).`}}}),
...mc(`
In a right-skewed distribution, the mean is usually|greater than the median|less than the median|equal to the median|equal to the mode|The long tail drags the mean toward it. Think of income.
About what share of a normal distribution lies within 2 standard deviations?|95%|68%|99.7%|90%|68, 95, 99.7 for 1, 2 and 3.
Which distribution models the number of events in a fixed interval at a constant average rate?|Poisson|exponential|geometric|uniform|The exponential models the waiting time between those events.
What is special about a Poisson distribution's mean and variance?|They are equal.|The variance is always 1.|The mean is zero.|The variance is the mean squared.|Real counts often vary more than that, which is called overdispersion.
Which measure is resistant to outliers?|the interquartile range|the standard deviation|the mean|the range|The middle half doesn't care how far out the extremes sit.
The exponential distribution is memoryless. That means|past waiting doesn't change the expected wait ahead|its mean is always 1|its events are never independent|its observations can't be recorded|Among continuous distributions, only the exponential has this property.
`)]},
{id:'prob',n:'Probability and Bayes',items:[...gen({
 bayes(){const p=pick([.01,.02,.05,.1]),se=pick([.9,.95,.8]),fp=pick([.05,.1]);const a=p*se/(p*se+(1-p)*fp);return{q:`${f(p*100)}% of people have a condition. The test catches ${f(se*100)}% of cases and has a ${f(fp*100)}% false positive rate. Someone tests positive. What is the chance they have it, as a percent?`,num:a*100,tol:.6,unit:'%',why:`${f(p*se,4)} ÷ (${f(p*se,4)} + ${f((1-p)*fp,4)}) = ${f(a*100,1)}%. The base rate does most of the work.`}},
 union(){const a=r(3,6)*10,b=r(3,5)*10,c=r(1,2)*10;return{q:`P(A) = ${a/100}, P(B) = ${b/100}, P(A and B) = ${c/100}. Find P(A or B).`,num:(a+b-c)/100,why:`Add, then subtract the overlap once: ${a/100} + ${b/100} − ${c/100}.`}},
 atleast(){const n=r(2,4),p=pick([.5,.2,.1]);return{q:`Each of ${n} independent tries succeeds with probability ${p}. What is the probability of at least one success? (3 decimals)`,num:1-(1-p)**n,tol:.0015,why:`1 minus the chance of none: 1 − ${f(1-p)}^${n} = ${f(1-(1-p)**n,4)}.`}},
 ev(){const w=pick([10,20,50]),l=r(1,4),p=pick([.1,.2,.25]);return{q:`A bet pays ${money(w)} with probability ${p} and loses ${money(l)} otherwise. What is the expected value in dollars?`,num:w*p-l*(1-p),tol:.011,why:`${w} × ${p} − ${l} × ${f(1-p)} = ${f(w*p-l*(1-p))}.`}}}),
...mc(`
Events A and B, each with positive probability, are mutually exclusive. Are they independent?|No, never|Yes, always|Only if they're equally likely|Only if they cover everything|If A happens, B can't. That's strong dependence.
A fair coin lands heads five times in a row. The chance of heads next is|1/2|1/64|less than 1/2|more than 1/2|The coin has no memory. Expecting otherwise is the gambler's fallacy.
A and B can happen together. P(A∣B) equals P(B∣A) when|P(A) = P(B)|A and B are independent|always|never|By Bayes. Treating them as equal without that is the prosecutor's fallacy.
In the Monty Hall problem, switching wins with probability|2/3|1/2|1/3|3/4|Your first pick is wrong 2/3 of the time, and then switching wins.
Roughly how many people make a shared birthday more likely than not?|23|57|100|183|23 people make 253 pairs.
The law of large numbers says|the sample mean settles near the true mean as n grows|small samples balance out quickly|the data become normal as n grows|losses are followed by wins|"The data become normal" garbles the central limit theorem, which is about the mean, not the data.
`)]},
{id:'ci',n:'Estimation and intervals',items:[...gen({
 se(){const s=pick([10,12,15,20,24]),k=pick([2,4,5,6,10]);return{q:`A sample of ${k*k} has standard deviation ${s}. What is the standard error of the mean?`,num:s/k,tol:.006,why:`${s} ÷ √${k*k} = ${f(s/k)}.`}},
 moe(){const p=.5,n=pick([400,625,900,1600,2500]);const m=1.96*Math.sqrt(p*(1-p)/n)*100;return{q:`A poll of ${n} people finds 50% support. What is the 95% margin of error, in percentage points?`,num:m,tol:.15,why:`1.96 × √(0.25 ÷ ${n}) = ${f(m)} points. Quick check: 1/√n gives ${f(100/Math.sqrt(n),1)}.`}},
 need(){const k=pick([2,3,4]),n=pick([100,200,400]);return{q:`A sample of ${n} gives a certain margin of error. How many people do you need to cut it to 1/${k} of that size?`,num:n*k*k,why:`Error shrinks with √n, so you need ${k}² = ${k*k} times as many.`}},
 mid(){const m=r(20,80),e=r(2,9);return{q:`A 95% confidence interval for a mean runs from ${m-e} to ${m+e}. What is the margin of error?`,num:e,why:`Half the width. The sample mean is the center, ${m}.`}}}),
...mc(`
What does "95% confident" mean?|The method captures the true value in 95% of repeated samples.|There's a 95% chance the true mean is in this interval.|95% of the data lie in the interval.|95% of sample means equal the true mean.|The frequentist reading is about the procedure. A 95% chance for this one interval describes a Bayesian credible interval.
Raising confidence from 95% to 99% makes the interval|wider|narrower|the same|biased|More certainty costs precision.
Why divide by n − 1 in the sample variance?|to make it unbiased|to make it larger than the mean|to correct for outliers|to match the normal curve|Deviations from the sample mean run a little small, because the sample mean was fitted to the same data.
When do you use t instead of z for a mean?|when the population standard deviation is unknown|when the data are skewed|when n is over 30|when the sample is random|t has heavier tails to cover the extra uncertainty from estimating it.
The central limit theorem is about the distribution of|the sample mean|the raw data|the population|the residuals|With finite variance, sample means approach normal as n grows, even when the data aren't normal.
An estimator is consistent when|it converges to the true value as n grows|it is always unbiased|it gives the same answer every time|it has the smallest variance|A biased estimator can still be consistent if the bias fades.
`)]},
{id:'test',n:'Hypothesis testing',items:[...gen({
 tstat(){const m=r(50,90),d=pick([2,3,4,5]),k=pick([4,5,6]),se=pick([1,2]);return{q:`H₀: μ = ${m}. A sample of ${k*k} has mean ${m+d} and standard deviation ${k*se}. What is the t statistic?`,num:d/se,why:`Standard error is ${k*se} ÷ ${k} = ${se}. Then ${d} ÷ ${se}.`}},
 chi(){const e=pick([10,20,25,50]),d=pick([5,10]);return{q:`One cell in a chi-square test has observed ${e+d} and expected ${e}. What does it add to the statistic?`,num:d*d/e,tol:.006,why:`(O − E)² ÷ E = ${d*d} ÷ ${e}.`}},
 bonf(){const k=pick([5,10,20,25]);return{q:`You run ${k} tests and want an overall error rate of 0.05. What cutoff does Bonferroni give each test?`,num:.05/k,tol:.00001,why:`0.05 ÷ ${k}. Simple and conservative.`}},
 power(){const b=pick([10,15,20,25,30]);return{q:`A study has a ${b}% chance of missing a real effect of the size it was planned for. What is its power, as a percent?`,num:100-b,unit:'%',why:`Power is 1 − β.`}}}),
...mc(`
What is a p-value?|The chance of data at least this extreme if H₀ is true|The chance that H₀ is true|The chance the result was a fluke|The size of the effect|It assumes H₀, so it can't be the probability of H₀.
Rejecting a true null hypothesis is a|Type I error|Type II error|sampling error|specification error|A false alarm. Its rate is α.
Which change raises power?|a larger sample|a smaller α|a noisier measure|a smaller true effect|Raising α would too, at the cost of more false alarms.
p = 0.30. What can you conclude?|There isn't enough evidence to reject H₀.|H₀ is true.|There is no effect.|The effect is small.|Absence of evidence isn't evidence of absence, especially with a small sample.
With a million users, a 0.01% difference has p < 0.001. What should you ask next?|whether it's big enough to matter|whether to lower α|whether the test was one-sided|whether the null is true|Huge samples make trivial effects significant.
Which test compares means across four groups?|one-way ANOVA|paired t-test|chi-square test of independence|z-test for a proportion|It avoids running six separate t-tests and inflating the false alarm rate.
`)]},
{id:'reg',n:'Regression',items:[...gen({
 resid(){const a=r(5,20),b=r(2,6),x=r(3,10),e=pick([-4,-3,-2,2,3,5]);return{q:`The fitted line is ŷ = ${a} + ${b}x. A point has x = ${x} and y = ${a+b*x+e}. What is its residual?`,num:e,why:`Observed minus predicted: ${a+b*x+e} − ${a+b*x}.`}},
 slope(){const q=pick([.5,.6,.8,-.5,-.4]),sy=pick([10,20,30]),sx=pick([2,4,5]);return{q:`r = ${neg(q)}, the SD of y is ${sy}, and the SD of x is ${sx}. What is the slope of the regression of y on x?`,num:q*sy/sx,tol:.006,why:`r × SD(y) ÷ SD(x) = ${neg(q)} × ${sy} ÷ ${sx}.`}},
 r2(){const q=pick([.3,.4,.5,.6,.7,.8,.9]);return{q:`x and y have correlation ${q}. What percent of the variance in y does a simple linear regression on x explain?`,num:q*q*100,unit:'%',why:`R² = ${q}² = ${f(q*q)}.`}},
 dummy(){const n=r(3,7);return{q:`A categorical predictor has ${n} levels. How many dummy variables do you include alongside an intercept?`,num:n-1,why:`One level is the baseline. Including all ${n} makes them add up to the intercept column.`}}}),
...mc(`
What does multicollinearity do?|inflates the standard errors of coefficients|biases every coefficient|always lowers R²|makes residuals non-normal|The model can still predict well. It just can't tell which predictor deserves credit.
A residual plot fans out as fitted values grow. What is this?|heteroscedasticity|autocorrelation|multicollinearity|endogeneity|Coefficients stay unbiased, but the usual standard errors are wrong. Robust ones help.
A logistic regression coefficient of 0.69 means the odds, per unit of x,|about double|rise by 0.69|rise by 69%|fall by about half|e^0.69 ≈ 2. Coefficients are on the log-odds scale.
Omitting a variable biases a coefficient when the variable|affects y and is correlated with x|affects y only|is correlated with x only|has missing values|Both links are needed for the confounding path.
Why can't you compare R² to choose between nested models?|R² never falls when you add predictors.|R² needs normal errors.|R² only works for one predictor.|R² depends on the sample size only.|Use adjusted R², AIC, or cross-validation.
The children of very tall parents tend to be tall, but less so. This is|regression to the mean|selection bias|Simpson's paradox|overfitting|Galton noticed it, and it gave regression its name.
`)]},
{id:'design',n:'Study design and traps',items:mc(`
A treatment wins in every subgroup but loses overall. What is this?|Simpson's paradox|Berkson's paradox|regression to the mean|the ecological fallacy|The groups have different sizes and baselines. The 1973 Berkeley admissions data is a famous case.
What does random assignment buy you?|balance on confounders, on average|a sample that represents the population|a larger effect|normally distributed data|Random sampling is what makes a sample represent the population. They solve different problems.
Studying only companies that still exist to learn what makes companies last is|survivorship bias|recall bias|response bias|attrition by design|The failures did many of the same things. You just can't see them.
Checking an A/B test daily and stopping at the first p < 0.05|inflates the false positive rate|lowers the false positive rate|only affects power|is fine if n is large|Each peek is another chance at a false alarm. Fix n first or use a sequential method.
Concluding something about individuals from group averages is|the ecological fallacy|the gambler's fallacy|a Type II error|confirmation bias|A state-level correlation can even reverse at the person level.
A difference-in-differences study leans on which assumption?|parallel trends|random sampling|equal group means|normal errors|Without the treatment, both groups would have moved together.
What does blocking do in an experiment?|removes known variation from the comparison|hides treatment from subjects|raises the sample size|replaces randomization|Block what you can, randomize what you cannot.
What is overfitting?|modeling noise in the training data|using too few predictors|using too much data|ignoring outliers|It shows up as great training error and poor test error.
Online reviews skew to 1 and 5 stars largely because of|self-selection|measurement error|random sampling|regression to the mean|People with mild opinions rarely bother to write.
Testing 20 true null hypotheses at 0.05, how many false positives do you expect?|1|0|5|20|20 × 0.05. The chance of at least one is about 64%, which is why data dredging so often finds something.
`)}]};

/* ================= MARKETING ================= */
const mkt={id:'mk',n:'Marketing',ic:'📈',c:'#B8530F',units:[
{id:'stp',n:'Strategy and STP',items:mc(`
What does STP stand for?|segmentation, targeting, positioning|strategy, tactics, planning|sales, trade, promotion|segment, test, price|Divide the market, choose who to serve, then decide what to mean to them.
Which test asks whether a segment can be reached through available channels?|accessible|measurable|substantial|differentiable|The usual set is measurable, substantial, accessible, differentiable and actionable.
"Busy parents who want dinner solved, not cooked" is which kind of segmentation?|benefit|demographic|geographic|firmographic|It groups people by what they want from the product.
Selling existing products to new markets is which Ansoff strategy?|market development|market penetration|product development|diversification|New product plus new market is diversification, the riskiest box.
In the BCG matrix, a high-share business in a low-growth market is a|cash cow|star|question mark|dog|Cash cows fund the question marks.
Which is not one of Porter's five forces?|government regulation|threat of substitutes|buyer power|rivalry among competitors|The other two are supplier power and new entrants. Porter treats regulation as a factor acting through the forces.
A resource gives lasting advantage in the VRIO framework when it is valuable, rare, hard to imitate, and|the firm is organized to use it|very recently acquired|visible to customers|cheap to buy|A great patent does nothing for a firm that can't commercialize it.
Which belongs in a positioning statement?|target, frame of reference, point of difference, reason to believe|mission, vision, values, goals|product, price, place, promotion|strengths, weaknesses, opportunities, threats|For [target], [brand] is the [category] that [difference] because [proof].
What is a point of parity?|an association a brand needs just to be considered|a benefit no rival can claim|a price equal to the leader's|a feature customers ignore|A bank app has to be secure. Security alone won't win anyone over.
Levitt's "marketing myopia" warns companies against|defining themselves by product instead of customer need|spending too much on advertising|targeting too many segments|ignoring foreign markets|Railroads thought they were in the railroad business, not transportation.
`)},
{id:'cb',n:'Consumer behavior',items:mc(`
Losses hurt more than equal gains please. What is this called?|loss aversion|the endowment effect|the halo effect|cognitive dissonance|From Kahneman and Tversky's prospect theory. The endowment effect is often explained by it.
Adding a poor-value medium popcorn to push people to the large is|the decoy effect|the scarcity effect|the mere exposure effect|the bandwagon effect|The decoy is clearly worse than one option, which makes that one look better.
Second-guessing after buying a car is|post-purchase dissonance|selective attention|brand switching|choice overload|A reassuring follow-up message helps most right then.
In the elaboration likelihood model, a motivated and able buyer takes the|central route|peripheral route|habitual route|emotional route|They weigh the argument itself. Low-involvement buyers lean on cues such as celebrity or design.
Seeing "$89, was $140" makes $89 feel cheap. This is|anchoring|framing by gender|satiation|sunk cost|The first number sets the reference point.
In jobs-to-be-done thinking, customers "hire" a product to|make progress in a situation|signal their income|match their demographics|replace a brand they dislike|Christensen's commuters hired a milkshake for a long, dull drive.
What is the evoked set?|the brands that come to mind when considering a purchase|all brands in a category|brands a person refuses to buy|brands seen in ads that day|If you aren't in it, your price never gets compared.
Keeping a gym membership because you already paid for the year is driven by|the sunk cost fallacy|the default effect|social proof|reciprocity|Money already spent shouldn't affect the next choice.
Why does automatic enrollment raise 401(k) participation?|people stick with defaults|people love saving|it raises the return|it lowers taxes|Defaults win because opting out takes effort, and they look like advice.
Which comes first in the classic buying decision process?|problem recognition|information search|evaluation of alternatives|purchase|Marketing can trigger it by making the gap between now and ideal visible.
`)},
{id:'price',n:'Pricing',items:[...gen({
 be(){const c=r(5,20),p=c+pick([5,10,20,25]),u=r(4,20)*100;return{q:`Price ${money(p)}, variable cost ${money(c)}, fixed costs ${money(u*(p-c))}. How many units to break even?`,num:u,why:`Each unit contributes ${money(p-c)}. ${money(u*(p-c))} ÷ ${money(p-c)}.`}},
 margin(){const m=pick([25,50,100,60]);return{q:`A retailer marks up cost by ${m}%. What is the margin on selling price, as a percent?`,num:m/(100+m)*100,tol:.6,unit:'%',why:`Cost 100, price ${100+m}, so margin is ${m} ÷ ${100+m} = ${f(m/(100+m)*100,1)}%.`}},
 elas(){const p=pick([4,5,8,10]),e=pick([.5,1.5,2,2.5]);return{q:`Price goes up ${p}% and unit sales fall ${p*e}%. What is the price elasticity of demand? (include the sign)`,num:-e,why:`−${p*e}% ÷ ${p}% = −${e}. Demand is ${e>1?'elastic, so revenue falls':'inelastic, so revenue rises'}.`}},
 cut(){const m=pick([30,40,50,60]),d=pick([10,20]);return{q:`Your contribution margin is ${m}% of price. You cut price ${d}%. By what percent must unit sales rise to keep the same total contribution?`,num:d/(m-d)*100,tol:.6,unit:'%',why:`${d} ÷ (${m} − ${d}) = ${f(d/(m-d)*100,1)}%. Discounts cost more than they look.`}}}),
...mc(`
Setting a high launch price and lowering it over time is|price skimming|penetration pricing|predatory pricing|bundling|Best when early buyers care a lot and rivals can't copy fast.
Value-based pricing starts from|what the benefit is worth to the customer|unit cost plus a margin|the competitor's price|the sales target|Cost sets the floor, value sets the ceiling.
A cheap razor with expensive blades is|captive-product pricing|optional bundling|prestige pricing|loss aversion|Margin comes from the part you keep buying.
Which product likely has the least elastic demand?|insulin|one brand of cola|cruise vacations|restaurant desserts|Necessity, few substitutes, and no way to put it off.
A Veblen good is one where|demand rises as price rises|demand falls as income rises|price never changes|cost is zero|The high price is part of what people are buying.
Mixed bundling means|selling items both together and separately|selling items only together|mixing brands in one package|pricing by the hour|It captures people who want one item and people who value both.
`)]},
{id:'clv',n:'Customer math',items:[...gen({
 clv(){const m=pick([100,200,300,500]),[a,d]=pick([[.8,.1],[.75,.1],[.7,.1],[.6,.1],[.9,.1]]);const v=m*a/(1+d-a);return{q:`Annual margin per customer is ${money(m)}, retention is ${a*100}%, and the discount rate is ${d*100}%. Using CLV = m × r ÷ (1 + d − r), what is CLV in dollars?`,num:v,tol:Math.max(.6,v*.005),why:`${m} × ${a} ÷ ${f(1+d-a)} = ${money(+v.toFixed(2))}.`}},
 cac(){const n=r(2,9)*50,c=pick([40,60,80,120]);return{q:`You spend ${money(n*c)} on sales and marketing and win ${n} new customers. What is CAC in dollars?`,num:c,why:`${money(n*c)} ÷ ${n}.`}},
 payback(){const m=pick([20,25,40,50]),k=r(4,14);return{q:`CAC is ${money(m*k)} and each customer brings ${money(m)} of margin a month. How many months to pay back?`,num:k,why:`${money(m*k)} ÷ ${money(m)}. Use margin, not revenue.`}},
 life(){const c=pick([2,4,5,8,10,20]);return{q:`Monthly churn is ${c}%. What is the expected customer lifetime in months?`,num:100/c,why:`1 ÷ churn = 1 ÷ ${c/100}.`}}}),
...mc(`
Annual retention rises from 80% to 90%. Expected customer lifetime|doubles|rises 10%|rises 12.5%|triples|1/0.20 is 5 years and 1/0.10 is 10 years.
Why use margin rather than revenue in CLV?|Revenue ignores what it costs to serve the customer.|Revenue is harder to measure.|Margin is always larger.|Accounting rules require it.|A high-revenue customer can still lose you money.
A common rule of thumb for a healthy LTV to CAC ratio is about|3 to 1|1 to 1|10 to 1|1 to 3|Far above that can mean you're underinvesting in growth.
What does a cohort analysis show that an average hides?|whether newer customers behave differently from older ones|total revenue|market share|brand awareness|A steady average can hide newer groups that leave faster.
RFM stands for|recency, frequency, monetary value|reach, frequency, market|retention, funnel, margin|revenue, forecast, mix|Recency is often the strongest predictor of the three.
Net revenue retention above 100% means|existing customers grew more than churn took away|no customer left|new sales beat the plan|every customer renewed|Expansion outweighed cancellations and downgrades.
`)]},
{id:'metrics',n:'Research and metrics',items:[...gen({
 nps(){const p=r(35,65),d=r(10,30);return{q:`${p}% of customers are promoters and ${d}% are detractors. What is the Net Promoter Score?`,num:p-d,why:`${p} − ${d}. Passives (${100-p-d}%) count in the base but not the score.`}},
 roas(){const m=pick([20,25,40,50]);return{q:`Your margin before ads is ${m}% of revenue. What return on ad spend (revenue ÷ ad spend) breaks even?`,num:100/m,why:`1 ÷ ${m/100}. Below that, each ad dollar loses money.`}},
 cpa(){const cpc=pick([1,2,3,4]),cr=pick([2,4,5,10]);return{q:`Clicks cost ${money(cpc)} and ${cr}% of clicks convert. What is the cost per conversion in dollars?`,num:cpc/cr*100,why:`${money(cpc)} ÷ ${cr/100}.`}},
 cpm(){const c=pick([5,8,10,12,20]),i=r(2,9)*100000;return{q:`A campaign costs ${money(c*i/1000)} and gets ${i.toLocaleString('en-US')} impressions. What is the CPM in dollars?`,num:c,why:`Cost ÷ impressions × 1,000.`}}}),
...mc(`
Focus groups are best for|exploring how people think and talk|estimating market share|testing a price statistically|proving cause and effect|They generate hypotheses. Small, chatty and not representative.
"How satisfied were you with our excellent service?" is a|leading question|double-barreled question|closed question only|screening question|"Fast and friendly" would make it double-barreled.
What does conjoint analysis estimate?|how much each feature is worth to buyers|how many ads people remember|which channel converts|how loyal customers are|People trade off whole profiles, and the model backs out part-worths.
What's the cleanest way to measure whether ads caused sales?|a randomized holdout test|last-click attribution|a brand survey|comparing buyers who saw ads with those who didn't|People who see ads often were already likely to buy.
Last-click attribution tends to overcredit|branded search|television|sponsorships|word of mouth|It rewards the last touch, which often catches demand created somewhere else.
Which is secondary data?|Census figures|your own survey|your own interviews|your own store observations|Secondary means someone else collected it for another purpose.
`)]},
{id:'brand',n:'Brands, products and channels',items:mc(`
In Keller's brand equity pyramid, what sits at the bottom?|salience|resonance|judgments|imagery|People have to know you before they can feel anything about you.
Putting a known brand on a new category, like Dyson hair dryers, is a|brand extension|line extension|co-brand|private label|A new flavor or size in the same category is a line extension.
A new product takes sales from your own older one. This is|cannibalization|commoditization|dilution|channel conflict|It can still be smart if a rival would have taken those sales.
In which life cycle stage do sales peak and price competition bite?|maturity|introduction|growth|decline|Growth is fast rising sales. Maturity is where share has to come from rivals.
In Rogers' diffusion model, who comes right after innovators?|early adopters|early majority|late majority|laggards|Geoffrey Moore's chasm sits between them and the early majority.
A manufacturer promotes to shoppers so they ask stores for it. This is a|pull strategy|push strategy|skimming strategy|flanker strategy|Push aims incentives at the channel instead.
A brand opens its own web store and its dealers get angry. This is|vertical channel conflict|horizontal channel conflict|cannibalization by design|exclusive dealing|Different levels of one channel are fighting. Two dealers fighting is horizontal.
Stocking gum everywhere possible is|intensive distribution|selective distribution|exclusive distribution|direct distribution|It fits cheap, frequent, low-effort purchases.
Services are produced and consumed at once. This is called|inseparability|intangibility|perishability|heterogeneity|The four together set services apart from goods.
Byron Sharp's "How Brands Grow" argues growth comes mainly from|reaching more light buyers|deepening loyalty of heavy buyers|narrow targeting|price promotions|It leans on the double jeopardy pattern: small brands have fewer buyers who are also slightly less loyal.
`)}]};

/* ================= PSYCHOLOGY AND BEHAVIORAL SCIENCE ================= */
const psy={id:'ps',n:'Psychology and behavior',ic:'Ψ',c:'#A03A6B',units:[
{id:'learn',n:'Learning and conditioning',items:mc(`
In Pavlov's experiments, the food was the|unconditioned stimulus|conditioned stimulus|conditioned response|neutral stimulus|Food triggers salivation with no training. The bell had to be learned.
Taking away a chore because a child finished homework, so homework happens more, is|negative reinforcement|positive reinforcement|negative punishment|positive punishment|Negative means something is removed. Reinforcement means the behavior increases.
Taking away screen time so that hitting happens less is|negative punishment|negative reinforcement|positive punishment|extinction|Something is removed and the behavior decreases.
Slot machines pay out on which schedule?|variable ratio|fixed ratio|variable interval|fixed interval|Payoff comes after an unpredictable number of plays, which produces high, steady responding.
A paycheck every two weeks most resembles which schedule?|fixed interval|fixed ratio|variable ratio|variable interval|The textbook example, though strictly the reward should depend on a response made after the time is up.
Reinforcing closer and closer steps toward a target behavior is|shaping|chaining|modeling|priming|Skinner used it to teach pigeons surprisingly complex behavior.
When reinforcement stops, a behavior often gets worse before it fades. This is|an extinction burst|spontaneous recovery|stimulus generalization|habituation|It's why ignoring a tantrum can look like failure at first.
An extinguished response comes back after a rest. This is|spontaneous recovery|an extinction burst|higher-order conditioning|sensitization|Extinction suppresses the learning. It doesn't erase it.
Bandura's Bobo doll studies are evidence for|observational learning|latent learning|classical conditioning|insight learning|Children copied aggression they had only watched.
Tolman's rats learned a maze without reward and showed it once food appeared. This is|latent learning|shaping|learned helplessness|operant extinction|It suggested a cognitive map, not just a chain of reinforced turns.
`)},
{id:'cog',n:'Memory and thinking',items:mc(`
Miller's classic estimate of short-term memory span was about|7 items, plus or minus 2|3 items, plus or minus 1|12 items, plus or minus 3|20 items, plus or minus 5|Later work by Cowan puts it nearer 4 chunks when rehearsal is blocked.
Remembering the first items in a list best is the|primacy effect|recency effect|spacing effect|misinformation effect|Early items get more rehearsal. Together with recency it makes the serial position curve.
Memory for how to ride a bike is|procedural|episodic|semantic|declarative|It's a kind of implicit memory. You can do it without describing it.
Loftus and Palmer changed one verb, such as "smashed" or "hit," and changed|people's speed estimates|people's color memory|how many cars they saw|whether they recalled the film at all|The wording of a question can reshape what witnesses report.
Judging plane crashes as common because they come to mind easily is the|availability heuristic|representativeness heuristic|anchoring effect|framing effect|Ease of recall stands in for actual frequency.
In the Linda problem, people rate "bank teller and feminist" as likelier than "bank teller." This is the|conjunction fallacy|gambler's fallacy|base rate effect|hindsight bias|Two things together can't be more probable than one of them alone.
Looking mainly for evidence that supports what you already believe is|confirmation bias|hindsight bias|the halo effect|functional fixedness|Actively looking for disconfirming cases helps.
In Kahneman's terms, System 1 is|fast and automatic|slow and effortful|logical and verbal|found only in children|System 2 is the slow, effortful one.
Which study habit best builds long-term retention?|spaced self-testing|rereading|highlighting|one long cram session|The testing and spacing effects are among the most reliable findings in learning research.
Failing to see that a box could serve as a candle shelf is|functional fixedness|mental set only|an algorithm|belief perseverance|From Duncker's candle problem.
`)},
{id:'social',n:'Social psychology',items:mc(`
Explaining someone's lateness by laziness while ignoring traffic is the|fundamental attribution error|self-serving bias|just-world belief|false consensus effect|We overweight character and underweight the situation.
Asch's line studies were about|conformity|obedience|bystander inaction|persuasion|Many people went along with a plainly wrong group at least once.
In Milgram's best-known version, about what share went to the maximum shock?|65%|10%|35%|95%|26 of 40 participants. The number varied a lot across versions of the setup.
In Festinger and Carlsmith's study, who later rated the dull task as more enjoyable?|those paid $1 to say it was fun|those paid $20 to say it was fun|those paid nothing and not asked|those warned it was dull|With little outside justification, they shifted their attitude to reduce dissonance.
In the classic finding, a person is less likely to help when others are present. This is|the bystander effect|social facilitation|groupthink|deindividuation|Diffusion of responsibility is a main explanation. In real public emergencies, someone often does step in.
People pulling less hard on a rope as a team grows is|social loafing|social facilitation|group polarization|conformity|Making each person's effort visible reduces it.
After discussion, a mildly cautious group becomes very cautious. This is|group polarization|groupthink|minority influence|the contact effect|Discussion tends to push a group further in the direction it already leaned.
Agreeing to a small request makes a larger one easier to get. This is|foot in the door|door in the face|lowballing|the norm of reciprocity|Door in the face starts with a huge request and then backs down.
In Allport's contact hypothesis, prejudice falls most when groups|share goals and equal status|compete for a prize|meet briefly and often|avoid discussing differences|Cooperation and support from authorities are the other two conditions.
Believing far more people share your views than really do is the|false consensus effect|spotlight effect|self-serving bias|mere exposure effect|The spotlight effect is overestimating how much others notice you.
`)},
{id:'dev',n:'Development',items:mc(`
In Piaget's theory, object permanence develops during which stage?|sensorimotor|preoperational|concrete operational|formal operational|Birth to about 2. Later work finds signs of it earlier than Piaget thought.
A child says the taller glass has more water, though none was added. What is missing?|conservation|object permanence|attachment|abstract reasoning|Typical of the preoperational stage, roughly ages 2 to 7.
Vygotsky's zone of proximal development is what a child can do|with help but not yet alone|alone without any help|only after puberty|better than their peers|Scaffolding is support that is gradually taken away.
In the Strange Situation, a securely attached infant typically|is upset at separation and soothed on reunion|ignores the parent on return|clings and stays angry on return|shows no interest in exploring|Ainsworth's other original patterns are avoidant and ambivalent, also called resistant.
Harlow's infant monkeys spent most of their time with|the soft cloth mother|the wire mother with milk|other infant monkeys|neither mother|Contact comfort mattered more than food alone.
Erikson's central conflict in adolescence is|identity versus role confusion|trust versus mistrust|intimacy versus isolation|industry versus inferiority|Intimacy versus isolation follows in young adulthood.
Baumrind's authoritative parenting combines|high warmth and high expectations|low warmth and high control|high warmth and few limits|low warmth and few limits|High control with low warmth is authoritarian, one letter-swap away.
The false-belief (Sally-Anne) task tests|theory of mind|conservation|working memory span|moral reasoning|Many children pass at around 4.
A person who follows rules mainly to avoid being punished is at which Kohlberg level?|preconventional|conventional|postconventional|formal operational|Conventional reasoning looks to approval and social order.
Comparing 20, 40 and 60 year olds at one point in time is which design?|cross-sectional|longitudinal|sequential only|case study|Fast, but it mixes up age with generation, called a cohort effect.
`)},
{id:'change',n:'Motivation and behavior change',items:mc(`
In applied behavior analysis, ABC stands for|antecedent, behavior, consequence|attitude, belief, change|action, belief, cue|awareness, behavior, commitment|What came before, what happened, what followed.
Self-determination theory names three basic needs: autonomy, competence and|relatedness|achievement|safety|power|Deci and Ryan. Meeting all three supports intrinsic motivation.
Paying children for drawing they already loved made them draw less later. This is the|overjustification effect|Premack principle|Hawthorne effect|placebo effect|Expected rewards can crowd out intrinsic interest.
"Eat your peas, then you can go play" uses the|Premack principle|overjustification effect|Yerkes-Dodson law|law of large numbers|A preferred activity reinforces a less preferred one.
"If it's 7 a.m., then I'll put on my running shoes" is|an implementation intention|a stretch goal|a commitment device|a token economy|Gollwitzer's if-then plans tie the action to a cue.
In the stages of change model, someone thinking about quitting but not ready is in|contemplation|precontemplation|preparation|maintenance|Prochaska and DiClemente. Precontemplation means not considering it yet.
Bandura's self-efficacy is|belief that you can carry out a behavior|overall self-esteem|need for approval|actual skill level|It's specific to a task. You can have plenty for cooking and little for public speaking.
The Yerkes-Dodson law describes performance and arousal as|an inverted U|a straight rising line|a straight falling line|unrelated|Moderate arousal tends to be best, and harder tasks do better with less.
A nudge, as Thaler and Sunstein define it,|changes behavior without banning options|uses fines to change behavior|requires people to choose correctly|works only through education|Putting fruit at eye level is a nudge. Banning junk food isn't.
Motivational interviewing works mainly by|drawing out the person's own reasons to change|presenting strong evidence|warning about consequences|setting goals for the person|Miller and Rollnick. Arguing for change often makes people defend staying put.
`)},
{id:'brain',n:'Brain, mind and disorders',items:mc(`
Which structure is essential for forming new conscious memories?|hippocampus|cerebellum|medulla|thalamus|After losing much of his on both sides, patient H.M. couldn't form them.
Damage to Broca's area mainly impairs|producing speech|recognizing faces|hearing tones|balance|Wernicke's area is tied to understanding language.
The amygdala is most associated with|threat and emotional learning|balance and posture|vision|breathing|It's involved in positive emotion too, not only fear.
Which branch of the nervous system drives fight or flight?|sympathetic|parasympathetic|somatic|central|The parasympathetic branch settles the body back down.
What does an SSRI do?|slows the reuptake of serotonin|blocks all dopamine receptors|adds serotonin directly|speeds the breakdown of serotonin|More serotonin stays in the synapse. That doesn't show low serotonin causes depression.
What is the core idea of cognitive behavioral therapy?|Thoughts, feelings and behavior affect each other.|Dreams reveal hidden wishes.|Insight into childhood is required.|Only the environment matters.|Change the thinking or the behavior and the feelings can follow.
Exposure with response prevention is a leading therapy for|OCD|schizophrenia|dyslexia|narcolepsy|The person faces the trigger without doing the ritual.
Obsessions and compulsions differ because obsessions are|unwanted thoughts and compulsions are repeated acts|repeated acts and compulsions are unwanted thoughts|pleasant and compulsions are not|always about cleaning|Compulsions can also be mental acts, like silent counting.
Which Big Five trait best predicts job performance across many jobs?|conscientiousness|openness|extraversion|agreeableness|The relationship is modest but shows up consistently.
The biopsychosocial model says health problems arise from|biology, psychology and social context together|genes alone|stress alone|personal choices alone|George Engel proposed it in 1977 as a wider alternative to the biomedical model.
`)}]};

/* ================= SPANISH ================= */
const es={id:'es',n:'Español',ic:'Ñ',c:'#B3261E',lang:'es',strict:true,units:[
{id:'subj',n:'Subjuntivo',items:[...type(`
Dudo que ellos ___ (saber) la respuesta.|sepan|Doubt triggers the subjunctive. Saber is irregular: sepa.
Si yo ___ (tener) tiempo, iría contigo.|tuviera/tuviese|Hypothetical si-clauses take the imperfect subjunctive, with the conditional in the other half.
Ojalá que ___ (haber) café todavía.|haya/hubiera/hubiese|Haya if there may well be some. Hubiera also works, for a wish you doubt will come true.
Me pidió que le ___ (traer) el informe.|trajera/trajese|A past-tense request calls for the imperfect subjunctive.
Cuando ___ (llegar, tú) mañana, avísame.|llegues|Cuando plus a future event takes the subjunctive. Watch the g to gu spelling.
Buscamos a alguien que ___ (poder) traducir esto.|pueda|The person may not exist, so the clause is subjunctive.
Habla como si lo ___ (saber) todo.|supiera/supiese|Como si always takes a past subjunctive.
Si me lo hubieras dicho, te ___ (haber, yo) ayudado.|habría/hubiera/hubiese|The result can be habría or hubiera ayudado.
`),...mc(`
Which is correct?|No creo que venga.|No creo que viene.|No creo que vendría hoy mañana.|No creo que vino ayer mañana.|Negated belief takes the subjunctive. Creo que viene stays indicative.
"Aunque llueva, saldremos" means|Even if it rains, we'll go out.|Although it's raining, we'll go out.|Because it rains, we'll go out.|Unless it rains, we'll go out.|With the indicative, aunque llueve, the rain is a fact.
Which phrase always takes the subjunctive?|antes de que|desde que|ya que|puesto que|Whatever follows hasn't happened yet from that point of view.
`)]},
{id:'past',n:'Pretérito e imperfecto',items:[...type(`
Ayer nosotros ___ (andar) diez kilómetros.|anduvimos|Andar is irregular in the preterite: anduve. Andamos is a common slip.
De niño, yo ___ (ir) a la playa cada verano.|iba|A repeated past habit is imperfect.
Los ingenieros ___ (producir) un informe en 2019.|produjeron|Verbs in -ducir take -duj-, and lose the i: produjeron, not produjieron.
Mientras ella ___ (dormir), sonó el teléfono.|dormía|The background action is imperfect. The interruption is preterite.
Él ___ (pedir) la cuenta y se fue.|pidió|Stem-changing -ir verbs shift e to i in the third person.
Cuando llegamos, la película ya había ___ (empezar).|empezado|Pluperfect: había plus participle.
Yo ___ (buscar) las llaves por una hora.|busqué|c becomes qu before e to keep the sound.
Ellos ___ (leer) el contrato anoche.|leyeron|An unstressed i between vowels becomes y.
`),...mc(`
"Supe la verdad" is best translated as|I found out the truth.|I knew the truth.|I used to know the truth.|I would know the truth.|In the preterite, saber marks the moment of finding out.
"No quiso ayudar" usually means|He refused to help.|He didn't want to help, but did.|He couldn't help.|He forgot to help.|No quería ayudar only describes how he felt.
"Pudo abrir la puerta" implies|he managed to open it|he was allowed to but didn't|he was able to in general|he will be able to|Podía would leave open whether he did it.
`)]},
{id:'pairs',n:'Ser, estar, por, para',items:mc(`
La reunión ___ en el segundo piso.|es|está|hay|esta|Events take ser for location. Things and people take estar.
"Está listo" compared with "es listo" means|he's ready, not he's clever|he's clever, not he's ready|he's quick, not he's slow|there's no difference|Estar listo is ready, ser listo is clever.
Lo hizo ___ amor.|por|para|a|con el|Por gives the motive.
Necesito el informe ___ el viernes.|para|por|en|desde|A deadline takes para. Por el viernes would mean around or during it.
___ ser tan joven, sabe mucho.|Para|Por|De|En|Para marks the contrast with what you'd expect.
La sopa está rica. The use of estar here signals|a reaction to this particular soup|that soup is always delicious|a permanent trait|that the soup is expensive|Es rica would describe it in general, and of a person would mean wealthy.
Te cambio mi silla ___ la tuya.|por|para|a|de|Exchange takes por.
The principal wrote the letter: La carta fue escrita ___ la directora.|por|para|de|con|The agent in a true passive takes por. Para la directora would mean it was written for her.
Which is right for "He is dead"?|Está muerto.|Es muerto.|Fue muerte.|Ha muerte.|A resulting state takes estar, however permanent.
"Estoy por salir" in much of Latin America means|I'm about to leave|I'm for leaving early|I left already|I refuse to leave|Estar para salir is common for this in Spain, where estar por can mean being inclined to.
`)},
{id:'idiom',n:'Modismos y refranes',items:mc(`
"No tener pelos en la lengua" means|to speak bluntly|to have a sore throat|to be bald|to keep a secret|No hairs on the tongue, so nothing slows it down.
"Dar gato por liebre" means|to swindle someone|to work very fast|to be generous|to change the subject|Serving cat and calling it hare.
"Meter la pata" means|to put your foot in it|to run away|to insist|to help out|To blunder, usually socially.
"Más vale tarde que nunca" is closest to|Better late than never|The early bird gets the worm|Time is money|Haste makes waste|Vale más and más vale both work.
"Estar en las nubes" means|to be daydreaming|to be very happy|to be flying|to be rich|Closer to "head in the clouds" than "on cloud nine."
"Camarón que se duerme, se lo lleva la corriente" warns against|not paying attention|eating shellfish|swimming alone|working too much|The sleeping shrimp gets carried off. You snooze, you lose.
"Costar un ojo de la cara" means|to be very expensive|to be painful|to be ugly|to be risky|The English version uses an arm and a leg.
"Tomar el pelo" means|to pull someone's leg|to get a haircut|to pick a fight|to give up|Me estás tomando el pelo: you're kidding me.
"A lo hecho, pecho" is closest to|What's done is done|Strike while the iron is hot|Practice makes perfect|Chest out, shoulders back|Face up to what you've done.
"Ser uña y carne" describes two people who are|inseparable|enemies|cousins|opposites|Like fingernail and flesh.
`)},
{id:'false',n:'Falsos amigos y vocabulario',items:mc(`
"Actualmente" means|currently|actually|recently|really|Actually is en realidad or de hecho.
"Asistir a una reunión" means|to attend a meeting|to assist at a meeting|to insist on a meeting|to cancel a meeting|To assist is usually ayudar.
"Realizar" most often means|to carry out|to realize|to be realistic|to relax|To realize is darse cuenta de.
"Pretender" usually means|to intend or aim|to pretend|to prevent|to present|To pretend is fingir.
"Embarazada" means|pregnant|embarrassed|barren|crowded|Embarrassed is avergonzada, or apenada in some countries.
"Eventualmente" means|possibly, on occasion|eventually|finally|immediately|Eventually is con el tiempo or al final.
"Un compromiso" is|a commitment|a compromise|a comparison|a complaint|A compromise is un acuerdo mutuo or una solución intermedia.
"El aumento de la tasa de interés" refers to|a rise in the interest rate|a cup of interest|growing curiosity|a tax on savings|Tasa is a rate, taza is a cup.
"Contribuyente" on a government form means|taxpayer|contributor to a book|donor|partner|Common in tax and accounting Spanish.
"Desarrollar" means|to develop|to unroll a rug|to destroy|to discourage|The noun is desarrollo.
`)},
{id:'lit',n:'Literatura y lengua',items:mc(`
Who wrote "Cien años de soledad"?|Gabriel García Márquez|Mario Vargas Llosa|Julio Cortázar|Carlos Fuentes|Published in 1967. The Buendía family lives in Macondo.
"Rayuela" can be read in more than one order. Who wrote it?|Julio Cortázar|Jorge Luis Borges|Juan Rulfo|Ernesto Sabato|1963. The title means hopscotch.
Who wrote "Niebla" and called his novels "nivolas"?|Miguel de Unamuno|Pío Baroja|Benito Pérez Galdós|Azorín|In it, the character Augusto confronts his author.
Which work is usually called the first picaresque novel?|Lazarillo de Tormes|Don Quijote|La Celestina|El Buscón|Published anonymously, with the earliest known editions from 1554.
"Pedro Páramo" is by|Juan Rulfo|Octavio Paz|Rosario Castellanos|Mariano Azuela|1955. Juan Preciado goes to Comala to look for his father.
Who wrote "La casa de Bernarda Alba"?|Federico García Lorca|Antonio Buero Vallejo|Lope de Vega|Rafael Alberti|Finished in 1936, shortly before he was killed.
What is "voseo"?|using vos for the informal "you"|dropping the s at the end of words|pronouncing ll as y|using usted with family|Standard in Argentina and Uruguay and common in Central America: vos tenés.
"Seseo" means that|casa and caza sound the same|b and v sound the same|ll and y sound the same|final s disappears|It covers Latin America, the Canaries and part of Andalusia. When ll and y sound the same, that's yeísmo.
Many Spanish words starting with al-, like almohada and algodón, come from|Arabic|Basque|Greek|Visigothic|Al- is the Arabic article, left from nearly eight centuries of contact.
Which Chilean poet won the Nobel Prize in 1945?|Gabriela Mistral|Pablo Neruda|Nicanor Parra|Vicente Huidobro|The first Latin American author to win. Neruda won in 1971.
`)}]};

/* ================= PORTUGUESE (Brazil, from zero) ================= */
const pt={id:'pt',n:'Português',ic:'ã',c:'#1B7A3D',lang:'pt',units:[
{id:'hello',n:'1. First words',items:vocab(`oi=hi=oy
bom dia=good morning=bohn JEE-ah
boa tarde=good afternoon=BOH-ah TAR-jee
boa noite=good night=BOH-ah NOY-chee
tchau=bye=chow
por favor=please=por fah-VOR
obrigado=thank you (said by a man)=oh-bree-GAH-doo
obrigada=thank you (said by a woman)=oh-bree-GAH-dah
de nada=you're welcome=jee NAH-dah
sim=yes=seeng
não=no=nowng
desculpa=sorry=jees-KOOL-pah
tudo bem?=how's it going?=TOO-doo beng
até logo=see you later=ah-TEH LOH-goo`)},
{id:'sound',n:'2. How it sounds',items:mc(`
In most of Brazil, how does "de" sound in "de nada"?|jee|day|deh with a hard d|the|Before an i sound, d becomes j, as in jeep. Final unstressed e sounds like ee.
In most of Brazil, "noite" sounds like|NOY-chee|NOY-tay|NO-it|NOYT|Before an i sound, t becomes ch, as in cheese.
What does the tilde in "não" and "irmã" mark?|a nasal vowel|a stressed consonant|a silent letter|a question|Let some of the air out through your nose.
How does the R at the start of "Rio" sound in most of Brazil?|like an English h|like a rolled Spanish rr|like an English r|silent|HEE-oo. A double rr in the middle of a word sounds the same.
What does "ç" sound like in "coração"?|s|k|ch|sh|It appears only before a, o and u.
"Lh" in "filho" sounds closest to|the lli in million|a plain l|a plain h|the sh in shoe|FEE-lyoo.
"Nh" in "vinho" sounds closest to|the ny in canyon|a plain n|the ng in finger|a plain h|VEE-nyoo.
How does "Brasil" end in Brazilian speech?|with a w sound|with a clear l|with a z sound|with a nasal n|brah-ZEW. An l at the end of a syllable turns into w.
How is the final o in "obrigado" usually said?|oo|oh|aw|ah|A final unstressed o sounds like oo.
What does "ch" sound like in "chuva"?|sh|ch|k|h|SHOO-vah, rain.
`)},
{id:'people',n:'3. People and being',items:[...vocab(`eu=I=EH-oo
você=you=voh-SEH
ele=he=EH-lee
ela=she=EH-lah
nós=we=nohs
eles=they=EH-lees
a mãe=mother=ah myng
o pai=father=oo pie
o filho=son=oo FEE-lyoo
a filha=daughter=ah FEE-lyah
o irmão=brother=oo eer-MOWNG
a irmã=sister=ah eer-MAH
o amigo=friend=oo ah-MEE-goo`),...mc(`
Eu ___ professor.|sou|estou|é|está|Ser covers who and what you are: eu sou, você é, nós somos, eles são.
Ela ___ cansada hoje.|está|é|sou|são|Estar covers how you are right now: eu estou, ela está.
Nós ___ de Ohio.|somos|estamos|são|sou|Where you're from takes ser.
Onde você ___ agora?|está|é|são|sou|Where a person is right now takes estar.
"A gente" in everyday Brazilian speech means|we|the agent|the crowd|they|It takes the same verb form as ele: a gente é, a gente vai.
`)]},
{id:'food',n:'4. Food and numbers',items:vocab(`um=one=oong
dois=two=doys
três=three=trehs
quatro=four=KWAH-troo
cinco=five=SEENG-koo
seis=six=says
sete=seven=SEH-chee
oito=eight=OY-too
nove=nine=NOH-vee
dez=ten=dehs
a água=water=ah AH-gwah
o café=coffee=oo kah-FEH
o café da manhã=breakfast=oo kah-FEH dah mah-NYAH
o pão=bread=oo powng
o queijo=cheese=oo KAY-zhoo
o frango=chicken=oo FRUNG-goo
o arroz=rice=oo ah-HOHS
o feijão=beans=oo fay-ZHOWNG
a conta=the bill=ah KOHN-tah`)},
{id:'verbs',n:'5. Everyday verbs',items:[...vocab(`falar=to speak=fah-LAR
comer=to eat=koh-MEHR
beber=to drink=beh-BEHR
morar=to live (reside)=moh-RAR
trabalhar=to work=trah-bah-LYAR
gostar de=to like=gohs-TAR jee
querer=to want=keh-REHR
ter=to have=tehr
ir=to go=eer
fazer=to do or make=fah-ZEHR`),...type(`
Eu ___ (falar) inglês.|falo|-ar verbs: eu falo, você fala, nós falamos, eles falam.
Você ___ (comer) arroz?|come|-er verbs: eu como, você come, nós comemos, eles comem.
Eu ___ (ter) dois irmãos.|tenho|Irregular: eu tenho, você tem, nós temos, eles têm.
Nós ___ (morar) em Cincinnati.|moramos|Nós takes -amos for -ar verbs.
Eu ___ (querer) um café.|quero|Eu quero, você quer.
Eles ___ (trabalhar) hoje.|trabalham|Eles takes -am for -ar verbs.
Eu ___ (ir) para casa.|vou|Irregular: eu vou, você vai, nós vamos, eles vão.
O que você ___ (fazer)?|faz|Eu faço, você faz.
`),...mc(`
How do you say "I like coffee"?|Eu gosto de café.|Eu gosto café.|Me gosta café.|Eu gosto a café.|Gostar always needs de.
How do you say "I'm going to eat" (soon)?|Eu vou comer.|Eu vou a comer.|Eu ir comer.|Eu estou comer.|Ir plus the verb, with nothing between them.
`)]},
{id:'around',n:'6. Getting around',items:[...vocab(`onde=where=OHN-jee
quando=when=KWUN-doo
quanto custa?=how much is it?=KWUN-too KOOS-tah
por quê?=why?=por KEH
quem=who=keng
aqui=here=ah-KEE
à direita=to the right=ah jee-RAY-tah
à esquerda=to the left=ah ees-KEHR-dah
o banheiro=bathroom=oo bah-NYAY-roo
o ônibus=bus=oo OH-nee-boos
a rua=street=ah HOO-ah
hoje=today=OH-zhee
amanhã=tomorrow=ah-mah-NYAH
ontem=yesterday=OHN-teng
eu não entendo=I don't understand=EH-oo nowng en-TEN-doo`),...mc(`
How do you ask "Where is the bathroom?"|Onde fica o banheiro?|Quando é o banheiro?|Quem fica o banheiro?|Onde vai o banheiro?|Ficar is the usual verb for where a place is.
"No" in "no banco" means|in the|no|not|of the|em + o = no, and em + a = na.
"Eu moro no Brasil." What is "no" made of?|em + o|de + o|a + o|por + o|de + o gives do, a + o gives ao, por + o gives pelo.
`)]},
{id:'past',n:'7. Talking about the past',items:[...type(`
Ontem eu ___ (falar) com ele.|falei|-ar past: eu falei, você falou, nós falamos, eles falaram.
Você ___ (comer) o pão ontem?|comeu|-er past: eu comi, você comeu, eles comeram.
Eu ___ (ir) ao mercado ontem.|fui|Irregular: eu fui, você foi, nós fomos, eles foram.
Ontem ela ___ (fazer) o jantar.|fez|Eu fiz, ela fez, eles fizeram.
Eu ___ (ter) uma reunião ontem.|tive/tinha|Eu tive, você teve. Tinha also works, for a meeting that was on the calendar.
Ontem eles ___ (trabalhar) muito.|trabalharam|The past ends in -aram, the present in -am.
Nós ___ (comer) às oito ontem.|comemos|Same as the present for nós. Ontem tells you which.
Eu ___ (estar) em casa ontem.|estive/estava|Both work. Estava describes the scene, estive treats it as finished.
`),...mc(`
"Quando eu era criança, eu morava em Utah." The -ava ending shows|an ongoing or habitual past|a single finished event|the future|a command|Same split as "used to live" against "lived."
"Eu tinha comido" means|I had eaten|I have to eat|I was eating|I will have eaten|Tinha plus participle is the everyday pluperfect.
`)]},
{id:'traps',n:'8. Traps and real talk',items:mc(`
"Puxe" on a door means|pull|push|closed|open|It sounds like push. That's empurre.
"Eu te ligo" means|I'll call you.|I like you.|I'll tie you up.|I'll lie to you.|Ligar is also to turn on, as in ligar a luz.
"Pois não?" from a shop clerk means|Can I help you?|Of course not?|Isn't that so?|Are you lost?|It has a "no" in it and still means yes, how can I help.
"Saudade" is|a longing for someone or something missing|good health|a farewell party|loneliness in a crowd|Estou com saudade de você: I miss you.
"Legal" in casual speech means|cool|lawful only|boring|official|Que legal! How cool!
"Esquisito" means|strange|exquisite|delicious|expensive|A trap if you know Spanish too, where it means delicious.
"Polvo" on a Brazilian menu is|octopus|dust|chicken|pork|In Spanish polvo is dust. Portuguese for dust is pó.
"Eu nasci em 1985." "Nasci" means|I was born|I nursed|I fell asleep|I moved|From nascer.
"Fique à vontade" means|make yourself at home|stay over there|try your best|hurry up|Literally "stay at will."
"Dar um jeito" means|to find a way|to give a gift|to tell a joke|to take a nap|The jeitinho is a famous Brazilian knack for working around obstacles.
`)}]};

window.COLLEGE=[english,math,stats,mkt,psy,es,pt];
/* Shared with accounting.js and more.js, which load after this file. */
window.COLLEGE_KIT={r,pick,f,lines,mc,type,vocab,gen,sg,neg,C};
})();
