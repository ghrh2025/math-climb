/* College mode: more questions for the units in data.js. Same formats. add('subject.unit', items) puts them after the originals. */
(function(){
const {r,pick,f,mc,type,vocab,gen,sg,neg,C}=window.COLLEGE_KIT,gcd=(a,b)=>b?gcd(b,a%b):a;
const add=(k,...l)=>{const [s,u]=k.split('.');window.COLLEGE.find(x=>x.id===s).units.find(x=>x.id===u).items.push(...l.flat())};

/* ================= ENGLISH ================= */
add('en.usage',mc(`
Which sentence is correct?|Between you and me, the plan is weak.|Between you and I, the plan is weak.|Between yourself and I, the plan is weak.|Between we two, the plan is weak.|"Between" is a preposition, so it takes the object form, me.
Which sentence is correct?|There are fewer errors in this draft.|There are less errors in this draft.|There is fewer errors in this draft.|There are lesser errors in this draft than words.|Use fewer for things you count and less for amounts.
Choose the correct form: If I ___ you, I would call first.|were|was being|am|have been|The subjunctive "were" marks a situation that isn't real.
Which sentence is correct?|The committee's report lost its footnotes.|The committee's report lost it's footnotes.|The committees report lost its footnotes.|The committees report lost its' footnotes.|"Its" is possessive. "It's" only ever means it is or it has.
Which sentence is punctuated correctly?|We visited Paris, Texas; Rome, Georgia; and Athens, Ohio.|We visited Paris, Texas, Rome, Georgia, and Athens, Ohio.|We visited Paris Texas; Rome Georgia; and Athens Ohio.|We visited: Paris, Texas, Rome; Georgia and Athens, Ohio.|Semicolons separate items that already contain commas.
Choose the correct word: The speech was meant to ___ a response.|elicit|illicit|solicitate|allicit|Elicit means to draw out. Illicit means illegal.
Which sentence is correct?|I have lain on the couch all day.|I have laid on the couch all day.|I have lied on the couch all day.|I have lay on the couch all day.|Lie, lay, lain means to recline. Lay, laid, laid needs an object.
Which hyphenation is correct?|a well-known author who is well known in Ohio|a well known author who is well-known in Ohio|a well-known author who is well-known-in Ohio|a wellknown author who is well known in Ohio|Hyphenate a compound modifier before the noun, usually not after it.
What does a colon need in front of it in formal prose?|a complete sentence|a verb|a list|a quotation mark|"The kit includes: a pen" breaks the rule, because "The kit includes" isn't complete.
`));
add('en.vocab',mc(`
What does "fastidious" mean?|very attentive to detail|moving quickly|easily angered|stubbornly loyal|A fastidious editor notices a missing comma. It has nothing to do with "fast."
What does "ephemeral" mean?|lasting a very short time|ghostly and frightening|extremely valuable|found everywhere|From Greek for "lasting only a day."
What does "obsequious" mean?|overly eager to please|hard to see|related to funerals|strictly honest|It describes flattery that has lost its dignity.
What does "prosaic" mean?|ordinary and unimaginative|written in verse|highly persuasive|in favor of something|From prose, as opposed to poetry.
What does "recalcitrant" mean?|stubbornly resisting authority|slowly healing|rich in minerals|easily remembered|From Latin for "kicking back," like a mule.
What does "mitigate" mean?|to make less severe|to argue against|to move elsewhere|to measure|Mitigate takes an object. "Militate against" is the phrase that means to work against.
What does "garrulous" mean?|talking too much|brightly colored|heavily guarded|quick to fight|Its opposite is taciturn or laconic.
What does "specious" mean?|seeming right but actually false|unusually roomy|unique to one species|worth very little|A specious argument looks good until you press on it.
What does "intransigent" mean?|refusing to compromise|passing quickly|traveling abroad|without an object|The root is Latin for coming to an agreement, with "in" for not.
What does "enervate" mean?|to weaken or drain of energy|to excite|to annoy|to strengthen|It sounds like "energize" but means nearly the opposite.
`));
add('en.rhetoric',mc(`
"All hands on deck" is an example of what?|synecdoche|simile|litotes|anaphora|A part, the hands, stands for the whole sailor.
"Jumbo shrimp" is an example of what?|oxymoron|chiasmus|zeugma|apostrophe|An oxymoron packs a contradiction into two words.
"I've told you a million times" is an example of what?|hyperbole|understatement|metonymy|ellipsis|Deliberate exaggeration that nobody takes literally.
"O Death, where is thy sting?" addresses an abstraction. What is that called?|apostrophe|allusion|epistrophe|irony|The speaker turns to someone absent or something that can't answer.
"Of the people, by the people, for the people" repeats an ending. What is that?|epistrophe|anaphora|asyndeton|litotes|Epistrophe puts the repetition at the end of each phrase.
"We ate and danced and sang and laughed and slept" is an example of what?|polysyndeton|asyndeton|parataxis without verbs|antithesis|Extra conjunctions slow the pace and pile up the items.
"It was the best of times, it was the worst of times" relies on what?|antithesis|synecdoche|apophasis|onomatopoeia|Opposing ideas sit in matching grammatical forms.
A speaker cites survey data and explains the sample. Which appeal is this?|logos|pathos|kairos|mythos|Evidence and reasoning are the heart of logos.
A concession followed by a rebuttal mainly builds|credibility with skeptical readers|suspense|comic relief|a formal definition|Admitting the best point against you shows you've thought about it.
`));
add('en.logic',mc(`
"If we allow one late paper, soon nobody will meet any deadline." Which fallacy?|slippery slope|ad hominem|equivocation|appeal to ignorance|It assumes a chain of events without showing any link.
"Nobody has proved ghosts aren't real, so they exist." Which fallacy?|appeal to ignorance|false cause|straw man|tu quoque|A lack of disproof isn't proof.
"Two rude drivers had Ohio plates, so Ohioans drive badly." Which fallacy?|hasty generalization|false dilemma|circular reasoning|red herring|Two cases are far too few.
"We've always done it this way." Which fallacy is lurking?|appeal to tradition|appeal to pity|composition|post hoc|Age alone doesn't make a practice right.
"Every player is a star, so the team must be great." Which fallacy?|composition|division|ad hominem|bandwagon|What holds for the parts may not hold for the whole.
"A famous actor recommends this vitamin." Which fallacy?|appeal to unqualified authority|begging the question|false analogy|slippery slope|Fame isn't expertise in nutrition.
"Feathers are light. What is light can't be dark. So feathers can't be dark." Which fallacy?|equivocation|false cause|appeal to emotion|hasty generalization|The word "light" changes meaning halfway through.
An inductive argument is best judged as|strong or weak|valid or invalid|true or false|sound or complete|Induction makes a conclusion likely. Validity belongs to deduction.
"If P then Q. P. Therefore Q." What is this form called?|modus ponens|modus tollens|affirming the consequent|disjunctive syllogism|It is valid whatever P and Q say.
`));
add('en.style',mc(`
Which version cuts the most without losing meaning?|She can solve it.|She has the ability to solve it.|She is in possession of the ability to solve it.|She is able to be capable of solving it.|"Has the ability to" is just "can."
Which sentence puts the action in a verb?|The team analyzed the results.|The team performed an analysis of the results.|An analysis of the results was performed.|There was analysis of the results by the team.|Real actions belong in verbs, not in nouns propped up by "performed."
Which opening word signals contrast?|However|Moreover|Therefore|Similarly|Moreover adds, therefore concludes, similarly compares.
"In order to" can usually shrink to|to|for|so as|because|Keep the longer form only when "to" alone would be unclear.
What does "show, don't tell" ask a writer to do?|give concrete detail the reader can interpret|add illustrations|explain the theme directly|write in the present tense|"Her hands shook" does more than "She was nervous."
Which is the most specific claim?|Enrollment fell 12% after tuition rose in 2019.|Enrollment changed a lot over time.|Tuition has many effects on enrollment.|Enrollment is an important issue.|Numbers, causes and dates give a reader something to test.
Old information first, new information last. What does this pattern improve?|flow between sentences|spelling|word variety|paragraph length|Each sentence picks up where the last one ended.
Which hedge is doing useful work?|The drug may cause drowsiness.|I kind of think it is sort of true.|It is basically, in essence, finished.|It could perhaps possibly be argued that it may help.|One honest qualifier tells the reader how sure you are. A stack of them hides.
What is a comma splice?|two complete sentences joined by only a comma|a comma before "and" in a list|a missing comma after an introduction|a comma inside quotation marks|Fix it with a period, a semicolon, or a comma plus a conjunction.
`));
add('en.lit',mc(`
Who wrote "Invisible Man" (1952)?|Ralph Ellison|H. G. Wells|James Baldwin|Richard Wright|Wells wrote "The Invisible Man," with a "the," in 1897.
"Things Fall Apart" is by|Chinua Achebe|Wole Soyinka|Ngũgĩ wa Thiong'o|V. S. Naipaul|The title comes from a line by W. B. Yeats.
In tragedy, hamartia is the hero's|error or flaw|final speech|noble birth|faithful servant|Aristotle's term is closer to "mistake" than to "moral flaw."
What is a villanelle known for?|two repeating refrain lines|having no rhyme|being 14 lines long|telling a long heroic story|It has 19 lines. "Do not go gentle into that good night" is the famous example.
Who wrote "Pride and Prejudice"?|Jane Austen|Charlotte Brontë|George Eliot|Mary Shelley|Published in 1813, credited only to "the author of Sense and Sensibility."
What is blank verse?|unrhymed iambic pentameter|poetry with no meter|a poem with missing lines|rhymed couplets|Free verse is the kind with no fixed meter. "Paradise Lost" is in blank verse.
Who wrote "The Great Gatsby"?|F. Scott Fitzgerald|Ernest Hemingway|John Steinbeck|William Faulkner|Nick Carraway, the narrator, is part of why it works.
What is a foil in literature?|a character who contrasts with another|a surprise ending|a hidden narrator|a false clue|The contrast sharpens our view of the main character.
Magical realism treats the impossible as|ordinary|a dream|a trick|a danger to be explained|Gabriel García Márquez reports miracles in a flat, factual voice.
`));

/* ================= MATH ================= */
add('ma.func',gen({
 quad(){const a=r(-6,6),b=a+r(1,7),B=-(a+b),c=a*b;return{q:`x² ${B===0?'':sg(B)+'x '}${c===0?'':sg(c)+' '}= 0. What is the larger solution?`.replace(/ 1x/,' x'),num:b,why:`The two solutions are ${neg(a)} and ${neg(b)}. They add to ${neg(a+b)} and multiply to ${neg(c)}.`}},
 expo(){const b=pick([2,3,5]),k=r(2,4),a=r(1,5);return{q:`Solve ${b}^(x + ${a}) = ${b**(k+a)>9999?b**k:b**(k+a)}.`,num:b**(k+a)>9999?k-a:k,why:`Write the right side as ${b}^${b**(k+a)>9999?k:k+a}, then match the exponents.`}},
 arith(){const a=r(1,9),d=r(2,6),n=pick([10,20,30]);return{q:`An arithmetic sequence starts ${a}, ${a+d}, ${a+2*d}. What is term number ${n}?`,num:a+d*(n-1),why:`Start plus ${n-1} steps: ${a} + ${n-1} × ${d}.`}}}),
mc(`
What is the range of f(x) = e^x?|y > 0|all real numbers|y ≥ 0|y > 1|It gets as close to 0 as you like but never touches it.
How are the graphs of a function and its inverse related?|reflected across y = x|reflected across the x-axis|shifted up 1|perpendicular at the origin|Swapping x and y swaps inputs and outputs.
What is the period of sin(2x)?|π|2π|4π|π/2|The 2 makes it cycle twice as fast, so divide 2π by 2.
What does ln(1) equal?|0|1|e|undefined|e raised to 0 is 1.
What is cos(π)?|−1|0|1|1/2|π radians is half a turn, which lands at (−1, 0).
Which grows fastest as x gets large?|2^x|x^100|100x|ln(x)|Any exponential with base above 1 eventually beats any power.
`));
add('ma.limits',gen({
 conj(){const a=r(2,9);return{q:`Limit as x → ${a*a} of (√x − ${a}) / (x − ${a*a}). Give a fraction or decimal.`,num:1/(2*a),why:`The bottom factors as (√x − ${a})(√x + ${a}). Cancel, then plug in: 1/(${a} + ${a}).`}},
 piece(){const a=r(1,5),m=r(2,5),b=r(1,9);return{q:`f(x) = ${m}x + ${b} for x < ${a}, and f(x) = k for x ≥ ${a}. Which k makes f continuous?`,num:m*a+b,why:`Match the left-hand limit: ${m} × ${a} + ${b}.`}},
 cosl(){const a=pick([2,4,6,8]);return{q:`Limit as x → 0 of (1 − cos(${a}x)) / x²`,num:a*a/2,why:`1 − cos(u) is about u²/2 near 0, and u is ${a}x. That gives ${a*a}/2.`}}}),
mc(`
The limit as x → ∞ of (ln x) / x is|0|1|∞|e|Logs grow more slowly than any power of x.
The limit as x → 0 from the right of 1/x is|∞|0|−∞|1|From the left it goes to −∞, so the two-sided limit doesn't exist.
A removable discontinuity is|a hole that redefining one point would fix|a jump|a vertical asymptote|a corner|The limit exists. The function just has the wrong value, or no value, there.
In the epsilon-delta definition, delta controls|how close x is to a|how close f(x) is to L|the slope|the size of the domain|Someone picks epsilon for the output. You answer with a delta for the input.
If a function is differentiable at a point, it must be|continuous there|increasing there|a polynomial|positive there|The reverse fails: |x| is continuous at 0 but has a corner.
`.replace('|x|','∣x∣')));
add('ma.deriv',gen({
 tangent(){const a=r(1,4),b=r(1,6),c=r(1,4);return{q:`What is the slope of the tangent to y = ${a}x² + ${b}x at x = ${c}?`,num:2*a*c+b,why:`y′ = ${2*a}x + ${b}. At ${c} that's ${2*a} × ${c} + ${b}.`}},
 quot(){const a=r(2,9),b=r(1,5);return{q:`f(x) = ${a}x / (x + ${b}). Find f′(0).`,num:a/b,why:`Quotient rule: (${a}(x + ${b}) − ${a}x) / (x + ${b})². At 0 that's ${a*b}/${b*b}.`}},
 second(){const a=r(1,4),b=r(2,6),c=r(1,4);return{q:`f(x) = ${a}x³ − ${b}x². Find f″(${c}).`,num:6*a*c-2*b,why:`f″(x) = ${6*a}x − ${2*b}. At ${c} that's ${6*a*c} − ${2*b}.`}},
 speed(){const a=r(2,6),t=r(1,5),b=r(1,9);return{q:`Position is s(t) = ${a}t² + ${b}t meters. How fast is it moving at t = ${t} seconds, in meters per second?`,num:2*a*t+b,why:`Velocity is the derivative, ${2*a}t + ${b}. At ${t} that's ${2*a*t} + ${b}.`}}}),
mc(`
What is the derivative of cos x?|−sin x|sin x|−cos x|sec x|Cosine starts at its peak, so it can only go down from there.
What is the derivative of 2^x?|2^x ln 2|x 2^(x−1)|2^x|2^x / ln 2|The power rule doesn't apply when x is in the exponent.
The product rule says (fg)′ equals|f′g + fg′|f′g′|f′g − fg′|f′ + g′|Each factor takes a turn changing while the other holds still.
If f″ changes sign at a point where f is continuous, that point is|an inflection point|a local maximum|a discontinuity|a root|The curve switches between bending up and bending down.
A ladder slides down a wall. Finding how fast the top falls is which kind of problem?|related rates|optimization|linear approximation|integration by parts|Differentiate the relationship between the sides with respect to time.
`));
add('ma.integ',gen({
 area(){const a=r(2,8)*1;return{q:`What is the area between y = ${a}x and y = x² from x = 0 to x = ${a}? Give a fraction or decimal.`,num:a**3/6,why:`Integrate ${a}x − x² to get ${a**3}/2 − ${a**3}/3.`}},
 expi(){const k=r(2,6),a=k*r(1,5);return{q:`∫ from 0 to ∞ of ${a}e^(−${k}x) dx`,num:a/k,why:`The antiderivative is −${a/k===1?'':a/k}e^(−${k}x), which runs from −${a/k} up to 0.`}},
 dist(){const a=r(2,8),t=r(2,6);return{q:`Velocity is v(t) = ${2*a}t meters per second. How far does it travel from t = 0 to t = ${t}?`,num:a*t*t,why:`Integrate to get ${a}t², then plug in ${t}.`}},
 sinint(){const a=r(2,12);return{q:`∫ from 0 to π of ${a} sin x dx`,num:2*a,why:`One arch of sin x has area 2, so this is ${a} × 2.`}}}),
mc(`
What is ∫ 1/(1 + x²) dx?|arctan x + C|ln(1 + x²) + C|arcsin x + C|−1/(1 + x²) + C|It reverses the derivative of arctan.
What is the integral of an odd function from −3 to 3?|0|twice the integral from 0 to 3|3|undefined|The two halves cancel exactly.
The disk method finds volume by adding up|circular slices|thin cylinders|triangles|surface patches|The shell method is the one that uses thin cylinders.
For which p does ∫ from 1 to ∞ of 1/x^p dx converge?|p > 1|p ≥ 1|p < 1|all p|At p = 1 you get ln x, which grows forever.
What does the ratio test conclude when the limit equals 1?|nothing|convergence|divergence|absolute convergence|Both 1/n and 1/n² give 1, and only one of them converges.
What is the Taylor series of e^x at 0?|1 + x + x²/2! + x³/3! + …|x − x³/3! + x^5/5! − …|1 + x + x² + x³ + …|1 − x²/2! + x^4/4! − …|Every derivative of e^x at 0 is 1, so the coefficients are 1/n!.
`));
add('ma.linalg',gen({
 norm(){const [a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[7,24,25],[9,12,15]]);return{q:`What is the length of the vector (${a}, ${neg(-b)})?`,num:c,why:`√(${a*a} + ${b*b}).`}},
 trace(){const a=r(-5,9),b=r(1,9),c=r(1,9),d=r(-5,9);return{q:`What is the sum of the eigenvalues of [[${neg(a)}, ${b}], [${c}, ${neg(d)}]]?`,num:a+d,why:`The eigenvalues add up to the trace, the sum of the diagonal.`}},
 solve(){const x=r(1,7),y=r(1,7),a=r(1,4),b=r(1,4);return{q:`x + y = ${x+y} and ${a+b}x + ${b}y = ${(a+b)*x+b*y}. What is x?`,num:x,why:`Subtract ${b} times the first equation from the second: ${a}x = ${a*x}.`.replace('1x =','x =')}},
 detk(){const k=r(2,4),d=r(2,6);return{q:`A is a 3 × 3 matrix with determinant ${d}. What is the determinant of ${k}A?`,num:k**3*d,why:`Each of the 3 rows picks up a factor of ${k}: ${k}^3 × ${d}.`}}}),
mc(`
Two nonzero vectors have dot product 0. They are|perpendicular|parallel|equal|unit vectors|The dot product is the product of lengths times the cosine of the angle.
Swapping two rows of a matrix does what to its determinant?|flips the sign|doubles it|leaves it alone|makes it 0|Adding a multiple of one row to another is the move that changes nothing.
What is the dimension of the column space called?|the rank|the nullity|the trace|the determinant|It always equals the dimension of the row space too.
An orthogonal matrix Q satisfies|QᵀQ = I|Q² = 0|Q = −Qᵀ|det Q = 0|Its inverse is just its transpose, and it preserves length.
A 3 × 5 matrix times a 5 × 2 matrix is|3 × 2|5 × 5|2 × 3|undefined|The inner sizes must match. The outer sizes give the answer.
If 0 is an eigenvalue of A, then A is|not invertible|the identity|symmetric|diagonal|Some nonzero vector gets sent to 0, so the map can't be undone.
`));
add('ma.disc',gen({
 gcdq(){const g=pick([4,6,8,9,12,14,15]);let a,b;do{a=r(2,9);b=r(2,9)}while(a===b||gcd(a,b)>1);return{q:`What is the greatest common divisor of ${g*a} and ${g*b}?`,num:g,why:`${g*a} = ${g} × ${a} and ${g*b} = ${g} × ${b}, and ${a} and ${b} share no factors.`}},
 incl(){const a=r(20,50),b=r(20,50),c=r(5,15);return{q:`${a} students take math, ${b} take biology and ${c} take both. How many take at least one?`,num:a+b-c,why:`Subtract the overlap once: ${a} + ${b} − ${c}.`}},
 bin(){const n=r(9,62);return{q:`What is the binary number ${n.toString(2)} in base 10?`,num:n,why:`Add the place values: ${[...n.toString(2)].map((d,i,l)=>+d?2**(l.length-1-i):0).filter(Boolean).join(' + ')}.`}},
 words(){const [w,n]=pick([['LEVEL',30],['BOOK',12],['OHIO',12],['ALASKA',120],['COFFEE',180],['BANANA',60]]);return{q:`How many different ways can you arrange the letters in ${w}?`,num:n,why:`Take ${w.length}! and divide by the factorial of each repeated letter's count.`}}}),
mc(`
13 people are in a room. What must be true?|Two share a birth month.|Two share a birthday.|Someone was born in June.|Two are the same age.|With 12 months and 13 people, the pigeonhole principle forces a repeat.
"P or Q" is false exactly when|both are false|either is false|both are true|P is false|In logic, "or" allows both.
A relation that is reflexive, symmetric and transitive is|an equivalence relation|a function|a partial order|a bijection|It splits a set into groups with no overlap.
How many edges does a tree with n vertices have?|n − 1|n|n + 1|2n|One edge fewer breaks it apart. One more makes a loop.
Which set is uncountable?|the real numbers|the integers|the rational numbers|the prime numbers|Cantor's diagonal argument builds a real number missing from any list.
The negation of "there exists an x with P(x)" is|for all x, P(x) is false|for all x, P(x) is true|there exists an x where P(x) is false|there is exactly one x with P(x)|Flip the quantifier, then negate the statement.
`));

/* ================= STATISTICS ================= */
add('st.dist',gen({
 binex(){const n=pick([20,40,50,80,100]),p=pick([.1,.2,.25,.3,.5,.6]);return{q:`A free throw shooter makes ${Math.round(p*100)}% of shots and takes ${n}. How many makes do you expect?`,num:n*p,why:`The binomial mean is np = ${n} × ${p}.`}},
 raw(){const m=r(50,110),s=pick([4,5,8,10,12]),k=pick([-2,-1.5,-1,1,1.5,2]);return{q:`Mean ${m}, standard deviation ${s}. What value has a z-score of ${neg(k)}?`,num:m+k*s,why:`Mean plus z times the standard deviation: ${m} + (${neg(k)}) × ${s}.`}},
 unif(){const a=r(0,10),b=a+r(2,15)*2;return{q:`X is uniform between ${a} and ${b}. What is its mean?`,num:(a+b)/2,why:`The midpoint: (${a} + ${b}) ÷ 2.`}},
 iqr(){const q=r(20,50),d=r(4,15)*2;return{q:`The first quartile is ${q} and the third is ${q+d}. Above what value does the 1.5 × IQR rule flag an outlier?`,num:q+d+1.5*d,why:`Third quartile plus 1.5 times the IQR: ${q+d} + 1.5 × ${d}.`}}}),
mc(`
Every value in a data set is raised by 10. The standard deviation|stays the same|rises by 10|rises by √10|doubles|Shifting everything together doesn't change the spread.
What does the geometric distribution count?|trials until the first success|successes in n trials|events per hour|time between events|The binomial fixes the number of trials. The geometric waits for a success.
The sum of two independent normal variables is|normal|uniform|exponential|chi-square|The means add and the variances add.
Which shape does the distribution of household income usually have?|right-skewed|left-skewed|symmetric|uniform|A few very large incomes stretch the right tail, so report the median.
For a continuous variable, P(X = 5 exactly) is|0|the height of the density at 5|0.5|undefined|Probability is area, and a single point has no width.
Chebyshev's inequality applies to|any distribution with finite variance|only normal distributions|only samples over 30|only symmetric distributions|It guarantees at least 75% of values lie within 2 standard deviations.
`));
add('st.prob',gen({
 cond(){const b=pick([.2,.25,.4,.5,.8]),k=pick([.1,.2,.3,.5,.6]);return{q:`P(A and B) = ${f(b*k,3)} and P(B) = ${b}. What is P(A∣B)?`,num:k,why:`Divide the joint probability by P(B): ${f(b*k,3)} ÷ ${b}.`}},
 ind(){const a=pick([.2,.3,.5,.6,.7]),b=pick([.1,.4,.5,.9]);return{q:`A and B are independent with P(A) = ${a} and P(B) = ${b}. What is P(A and B)?`,num:a*b,why:`Independence lets you multiply: ${a} × ${b}.`}},
 hyper(){const g=r(3,6),b=r(2,5);return{q:`A bag has ${g} green and ${b} blue marbles. You draw two without replacement. What is the chance both are green? (Fraction or 2 decimals)`,num:g*(g-1)/((g+b)*(g+b-1)),why:`${g}/${g+b} × ${g-1}/${g+b-1}.`}},
 dice(){const s=r(3,11),n=6-Math.abs(7-s);return{q:`You roll two fair dice. What is the chance the total is ${s}? (Fraction or 2 decimals)`,num:n/36,why:`${n} of the 36 equally likely rolls add to ${s}.`}},
 total(){const a=pick([.2,.3,.4,.6]),x=pick([.1,.5,.8]),y=pick([.2,.4,.9]);return{q:`${Math.round(a*100)}% of customers are new. New ones buy ${Math.round(x*100)}% of the time and the rest buy ${Math.round(y*100)}% of the time. What percent of all customers buy?`,num:(a*x+(1-a)*y)*100,unit:'%',why:`Weight each rate by its share: ${f(a*x,3)} + ${f((1-a)*y,3)} = ${f(a*x+(1-a)*y,3)}.`}}}),
mc(`
Mutually exclusive events|can't happen together|are always independent|always add to 1|must be equally likely|If one happening rules out the other, they are as dependent as it gets.
A rare disease and an accurate test: most positives can still be false because|healthy people vastly outnumber sick ones|the test is broken|patients lie|accuracy falls over time|A small error rate on a huge group swamps the true cases.
"P(evidence given innocent) is tiny, so the defendant is probably guilty." What is this error?|the prosecutor's fallacy|the gambler's fallacy|survivorship bias|Simpson's paradox|It swaps P(evidence∣innocent) for P(innocent∣evidence).
In Bayes' rule, the prior is|what you believed before the evidence|the final answer|the likelihood of the data|the sample size|Prior times likelihood, rescaled, gives the posterior.
An expected value of $2.40 per ticket means|the long-run average per ticket|what each ticket pays|the most common payout|the largest payout|You may never see $2.40 on any single ticket.
`));
add('st.ci',gen({
 upper(){const m=r(40,90),s=r(1,6);return{q:`A sample mean is ${m} with standard error ${s}. What is the upper end of the 95% interval, using z = 1.96?`,num:m+1.96*s,why:`Mean plus 1.96 standard errors: ${m} + 1.96 × ${s}.`}},
 sep(){const n=pick([100,400,900]),p=pick([.2,.5,.8]);return{q:`A sample of ${n} has a proportion of ${p}. What is its standard error? (3 decimals)`,num:Math.sqrt(p*(1-p)/n),tol:.0006,why:`√(p(1 − p) ÷ n) = √(${f(p*(1-p),2)} ÷ ${n}).`}},
 pooled(){const a=r(1,4)*3,b=a/3*4;return{q:`Two independent estimates have standard errors ${a} and ${b}. What is the standard error of their difference?`,num:a/3*5,why:`Square, add, take the root: √(${a*a} + ${b*b}).`}}}),
mc(`
What does the bootstrap do?|resamples the data to estimate uncertainty|doubles the sample size|removes outliers|tests for normality|Draw many samples from your own data, with replacement, and see how the estimate varies.
Bias in an estimator is|its average error over many samples|its spread|the size of one sample's error|rounding error|Variance is the spread. Mean squared error combines both.
To halve a margin of error you need|4 times the sample|2 times the sample|half the sample|√2 times the sample|Error shrinks with the square root of the sample size.
Two 95% intervals overlap a little. Is the difference between the means significant at 5%?|It can be. Check the interval for the difference.|Never.|Always.|Only if the samples are equal in size.|The overlap check is too strict. The direct comparison is the right one.
A huge sample chosen badly gives|a precise wrong answer|an unbiased answer|a wide interval|a useless p-value only|More data shrinks random error, never selection bias.
A maximum likelihood estimate is the parameter value that|makes the observed data most probable|is most probable given no data|minimizes the sample size|equals the sample median|It treats the data as fixed and varies the parameter.
`));
add('st.test',gen({
 ztest(){const n=pick([25,36,64,100]),s=Math.sqrt(n)*r(1,4),m=r(50,90),k=pick([1,1.5,2,2.5,3]),se=s/Math.sqrt(n);return{q:`H₀: μ = ${m}. Known σ = ${s}, n = ${n}, and the sample mean is ${f(m+k*se,2)}. What is the z statistic?`,num:k,why:`Standard error is ${s} ÷ √${n} = ${se}. Then ${f(k*se,2)} ÷ ${se}.`}},
 dfq(){const a=r(2,5),b=r(2,6);return{q:`A chi-square test of independence uses a table with ${a} rows and ${b} columns. How many degrees of freedom?`,num:(a-1)*(b-1),why:`(Rows − 1) × (columns − 1) = ${a-1} × ${b-1}.`}},
 cohen(){const s=pick([4,5,8,10,20]),d=pick([.2,.5,.8,1]);return{q:`Two groups differ by ${f(s*d,1)} points and the pooled standard deviation is ${s}. What is Cohen's d?`,num:d,why:`The difference in standard deviation units: ${f(s*d,1)} ÷ ${s}.`}}}),
mc(`
Failing to detect a real effect is a|Type II error|Type I error|standard error|sampling frame error|Its probability is β, and power is 1 − β.
When should you use a paired t-test?|the same people are measured twice|two unrelated groups are compared|there are three groups|the data are categories|Pairing removes the differences between people from the noise.
What does a 0.05 significance level promise?|At most 5% false alarms when the null is true.|95% of findings are true.|A 5% chance the null is true.|The effect is at least 5%.|It describes the procedure when there is nothing to find.
Trying many analyses and reporting the one with p < 0.05 is called|p-hacking|bootstrapping|blinding|cross-validation|Preregistering the analysis is the standard defense.
The 95% interval for a difference runs from 1.2 to 4.8. The two-sided p-value is|below 0.05|above 0.05|exactly 0.05|impossible to judge|The interval leaves out 0, so the test at 5% rejects.
Which test fits ranks or badly skewed data from two groups?|Mann-Whitney U|paired t-test|chi-square goodness of fit|Pearson correlation|It compares the groups without assuming a normal shape.
`));
add('st.reg',gen({
 pred(){const a=r(5,40),b=r(2,9),x=r(3,15);return{q:`The fitted line is ŷ = ${a} + ${b}x. What does it predict at x = ${x}?`,num:a+b*x,why:`Plug in: ${a} + ${b} × ${x}.`}},
 inter(){const a=r(2,20),b=r(1,3),t=r(1,4),c=r(2,9);return{q:`ŷ = ${a} + ${c}x + ${b}z + ${t}xz. When z = 2, what is the slope of x?`,num:c+2*t,why:`The interaction adds ${t} for each unit of z: ${c} + ${t} × 2.`}},
 ssr(){const t=r(4,20)*50,k=pick([.2,.4,.5,.6,.75,.8]);return{q:`Total sum of squares is ${t} and residual sum of squares is ${f(t*(1-k))}. What is R²?`,num:k,why:`1 minus the unexplained share: 1 − ${f(t*(1-k))} ÷ ${t}.`}}}),
mc(`
Least squares picks the line that minimizes|the sum of squared vertical distances|the largest error|the number of points off the line|horizontal distances|Squaring punishes big misses more, which is why outliers pull so hard.
A point with an unusual x value has high|leverage|variance inflation|residual by definition|kurtosis|It becomes influential when its y value also breaks the pattern.
Predicting far outside the range of your data is called|extrapolation|interpolation|imputation|regularization|The line may be fine where you have data and nonsense beyond it.
In log(y) = a + 0.05x, one more unit of x goes with y rising by about|5%|0.05 units|50%|e units|Small coefficients on a log scale read as percents.
Lasso differs from ridge because lasso can|set coefficients exactly to zero|handle only one predictor|ignore the outcome|remove the need for data|That makes it a variable selection tool as well as a shrinkage one.
A confounder is a variable that|affects both the cause and the outcome|sits between cause and effect|is affected by the outcome only|has missing values|A mediator is the one in between, and adjusting for it can hide the effect you want.
`));
add('st.design',mc(`
Double blind means|neither participants nor evaluators know who got what|two groups are studied|the study is run twice|results are hidden from the public|It keeps expectations from leaking into the results.
Dividing a population into groups and sampling from each is|stratified sampling|cluster sampling|convenience sampling|snowball sampling|Cluster sampling picks whole groups at random and leaves others out.
Patients who get sicker drop out of a trial. The danger is|attrition bias|recall bias|a placebo effect|blocking|The people left look healthier than the group really was.
Asking people with an illness to recall past diet risks|recall bias|regression to the mean|random error only|leading the null|Sick people search their memories harder than healthy ones.
What does intention-to-treat analysis do?|keeps everyone in the group they were assigned to|drops people who didn't comply|counts only completed treatment|compares volunteers with non-volunteers|It protects the balance that randomization created.
The Hawthorne effect is when people|change because they're being watched|forget instructions|drop out early|guess the hypothesis and quit|Measured improvement may come from the attention and not the change.
Training accuracy is 99% and test accuracy is 70%. What happened?|overfitting|underfitting|data leakage into the test set|perfect calibration|The model memorized noise it won't see again.
Ice cream sales and drownings rise together. The best explanation is|hot weather drives both|ice cream causes drowning|drowning causes sales|pure coincidence|Temperature is the lurking variable.
Why use a control group?|to show what would have happened anyway|to increase the sample|to please reviewers|to avoid randomizing|Without one, natural recovery looks like a cure.
`));

/* ================= MARKETING ================= */
add('mk.stp',mc(`
Grouping customers by lifestyle and values is which segmentation?|psychographic|demographic|geographic|behavioral|Behavioral segmentation uses what people do: usage, loyalty, occasions.
Selling one product to everyone with one message is|undifferentiated marketing|niche marketing|micromarketing|differentiated marketing|It can work when needs barely vary.
In the Ansoff matrix, which move is riskiest?|diversification|market penetration|product development|market development|New product and new market at once means nothing you know carries over.
A perceptual map shows|how customers see brands on key attributes|where stores are located|a brand's ad budget|sales by region|Empty space on the map may be an opportunity, or a place nobody wants to be.
In SWOT, which two are internal?|strengths and weaknesses|opportunities and threats|strengths and opportunities|weaknesses and threats|Opportunities and threats come from the market around you.
Porter's three generic strategies are cost leadership, differentiation and|focus|innovation|expansion|integration|Focus means serving a narrow segment, by cost or by difference.
A point of difference should be|relevant, distinctive and believable|shared by all competitors|the lowest price|hard for customers to notice|If rivals can claim it too, it is a point of parity.
A high-growth business with low share in the BCG matrix is a|question mark|star|cash cow|dog|It needs cash, and may or may not become a star.
Blue ocean strategy is about|creating demand in space nobody is contesting|winning price wars|copying the leader|moving production overseas|Rivals become less relevant because you changed the game.
`));
add('mk.cb',mc(`
People judge a wine as tasting better when told it costs more. This shows|price as a signal of quality|loss aversion|the decoy effect|cognitive dissonance|Expectations shape the experience itself.
"Only 2 rooms left" relies on|scarcity|reciprocity|authority|consistency|Cialdini's list also includes social proof, liking and unity.
Free samples in a grocery store lean on|reciprocity|scarcity|anchoring|framing|A small gift creates a small sense of debt.
"95% lean" sells better than "5% fat." This is|framing|priming|satisficing|habituation|Same fact, different reference point.
People value a mug more once they own it. This is|the endowment effect|the mere exposure effect|the halo effect|hyperbolic discounting|Giving it up feels like a loss.
A shopper picks the first option that's good enough. Herbert Simon called this|satisficing|maximizing|anchoring|elaborating|Time and attention are limited, so "best" often isn't worth the search.
Liking a song more after hearing it several times is|the mere exposure effect|the decoy effect|the peak-end rule|reactance|Familiarity alone can build preference.
The peak-end rule says people remember an experience mostly by|its most intense moment and its end|its average|its length|its beginning|It's why a good checkout matters so much.
Buying toothpaste usually involves|habit with little involvement|extensive research|group decision making|high perceived risk|Low-involvement purchases reward easy recognition and shelf presence.
`));
add('mk.price',gen({
 markup(){const c=r(2,20)*5,m=pick([20,25,40,50,60,100]);return{q:`A product costs $${c} and you use a ${m}% markup on cost. What is the price?`,num:c*(1+m/100),why:`Cost plus ${m}% of cost: ${c} + ${f(c*m/100)}.`}},
 revch(){const p=pick([10,20,25,40]),q=r(2,9)*100,d=pick([10,20]),g=pick([5,10,30,40]);return{q:`You sell ${q} units at $${p}. Cutting price ${d}% raises units ${g}%. What is the new revenue?`,num:p*(1-d/100)*q*(1+g/100),why:`New price × new units: ${f(p*(1-d/100))} × ${f(q*(1+g/100))}.`}},
 chan(){const p=pick([20,40,50,80,100]),m=pick([20,25,30,40,50]);return{q:`A retailer wants a ${m}% margin on a $${p} retail price. What is the most it can pay you?`,num:p*(1-m/100),why:`Margin is taken from the selling price: ${p} × ${f(1-m/100)}.`}}}),
mc(`
Demand is inelastic. Raising price will|raise revenue|lower revenue|leave revenue unchanged|raise units sold|Quantity falls by a smaller percent than price rises.
Charging students less than other adults is|price discrimination|penetration pricing|dynamic bundling|cost-plus pricing|It works when groups differ in willingness to pay and can't resell.
Launching at a low price to win share fast is|penetration pricing|skimming|prestige pricing|parity pricing|It suits price-sensitive markets where scale cuts cost.
Airlines changing fares by the hour is|dynamic pricing|captive pricing|everyday low pricing|odd pricing|Price follows demand and how many seats are left.
What is the main weakness of cost-plus pricing?|It ignores what customers would pay.|It is hard to calculate.|It always loses money.|It requires a survey.|It can leave money on the table, or price you out.
$9.99 works better than $10 mainly because people|read the left digit first|like paying with coins|distrust round numbers|expect tax to be included|The effect is strongest when the left digit changes.
`));
add('mk.clv',gen({
 churn(){const n=r(4,40)*50,k=pick([2,4,5,6,8,10]);return{q:`You start the month with ${n} customers and lose ${n*k/100}. What is monthly churn?`,num:k,unit:'%',why:`Customers lost ÷ customers at the start.`}},
 ratio(){const c=r(5,30)*10,k=pick([2,2.5,3,4,5]);return{q:`Lifetime value is $${c*k} and acquisition cost is $${c}. What is the LTV to CAC ratio?`,num:k,why:`${c*k} ÷ ${c}.`}},
 arpu(){const u=r(2,20)*100,a=r(8,60);return{q:`Monthly revenue is $${(u*a).toLocaleString('en-US')} from ${u} users. What is average revenue per user?`,num:a,why:`Revenue ÷ users.`}},
 nrr(){const s=r(5,20)*1000,e=r(5,20)*50,c=r(2,9)*50;return{q:`Recurring revenue starts at $${s.toLocaleString('en-US')}. Upgrades add $${e} and cancellations remove $${c}. What is net revenue retention, as a percent?`,num:(s+e-c)/s*100,unit:'%',why:`(Start + upgrades − cancellations) ÷ start. New customers don't count.`}}}),
mc(`
Why can cutting churn beat adding customers?|The gain compounds across every future cohort.|New customers never buy twice.|Churn has no cost.|Ads stop working after a year.|It also lifts what you can afford to spend on acquisition.
Discounting future margins in CLV accounts for|money later being worth less than money now|inflation in ad prices|customers getting older|sales tax|A dollar three years out is worth less than one today.
Blended CAC can mislead because it|mixes free and paid customers|counts only paid ads|ignores revenue|is always too high|Paid CAC by channel shows what the next customer really costs.
Firing some customers makes sense when|serving them costs more than they bring in|they complain once|they're new|they use discounts|Check first whether a price change or a cheaper service level would fix it.
Gross revenue retention can never exceed|100%|50%|the growth rate|net revenue retention minus 1|It leaves out upgrades, so it only measures what you lose.
`));
add('mk.metrics',gen({
 ctr(){const i=r(5,60)*1000,k=pick([.5,1,1.5,2,3,4]);return{q:`An ad gets ${(i*k/100).toLocaleString('en-US')} clicks from ${i.toLocaleString('en-US')} impressions. What is the click-through rate?`,num:k,unit:'%',why:`Clicks ÷ impressions.`}},
 conv(){const v=r(4,40)*100,k=pick([1,2,2.5,3,4,5]);return{q:`${v} visitors produce ${f(v*k/100)} orders. What is the conversion rate?`,num:k,unit:'%',why:`Orders ÷ visitors.`}},
 share(){const t=r(2,20)*1000000,k=pick([5,8,12,15,20,25]);return{q:`Your sales are $${(t*k/100).toLocaleString('en-US')} in a $${t.toLocaleString('en-US')} market. What is your market share?`,num:k,unit:'%',why:`Your sales ÷ total market sales.`}},
 lift(){const c=pick([2,4,5,8,10]),k=pick([5,10,20,25,50]);return{q:`The control converts at ${c}% and the test at ${f(c*(1+k/100),2)}%. What is the relative lift?`,num:k,unit:'%',why:`The change ÷ the control rate. Relative lift sounds bigger than the absolute change in points.`}}}),
mc(`
A question that asks about two things at once is|double-barreled|leading|open-ended|a Likert item|"Was the staff fast and friendly?" can't be answered if only one is true.
Which method is best for learning why people leave a page?|watching users and asking them|a larger ad budget|a census|a price increase|Analytics shows where. Interviews and sessions show why.
Aided recall asks people|whether they recognize a brand from a list|to name brands unprompted|how often they buy|to rate an ad|Unaided recall is harder and a better sign of a strong brand.
Response rate to a survey is 3%. The biggest worry is|the 97% may differ from the 3%|the survey is too short|the margin of error is zero|too many people answered|Nonresponse bias doesn't shrink with a bigger mailing.
A vanity metric is one that|looks good but doesn't guide a decision|is expensive to collect|measures beauty brands|falls every quarter|Total followers can rise while sales fall.
`));
add('mk.brand',mc(`
A store's own label is called a|private label|co-brand|line extension|licensed brand|Kirkland at Costco is a famous one.
Two brands on one product, such as an airline credit card, is|co-branding|cannibalization|private labeling|rebranding|Each lends the other its customers and credibility.
New flavors of an existing snack are|a line extension|a brand extension|diversification|a brand revival|A brand extension carries the name into a different category.
A house of brands strategy means|each product has its own brand identity|one name covers everything|stores sell only one brand|brands are leased|Procter & Gamble is the classic case. A branded house, like FedEx, uses one name.
The service quality gap that customers feel most is between|what they expected and what they perceived|two competitors|price and cost|managers and staff pay|SERVQUAL measures it on reliability, responsiveness, assurance, empathy and tangibles.
Selling in a few chosen outlets per market is|selective distribution|intensive distribution|exclusive distribution|direct distribution|It balances reach with control over how the product is shown.
A brand mantra is mainly for|guiding people inside the company|customers to repeat|legal protection|search ads|A few words that say what the brand should and shouldn't do.
In which life cycle stage does competition push hardest on share?|maturity|introduction|development|launch|Growth has to come from rivals once the market stops expanding.
Customers ask dealers for a product because of TV ads. The manufacturer is using|pull|push|exclusive dealing|channel conflict|Push works the other way, giving the trade reasons to sell it.
`));

/* ================= PSYCHOLOGY ================= */
add('ps.learn',mc(`
A child bitten by one dog fears all dogs. This is|stimulus generalization|discrimination|extinction|shaping|Discrimination is learning to respond to one and not the other.
Getting sick after oysters and avoiding them for years is|conditioned taste aversion|negative punishment|habituation|latent learning|It can form in one trial, even hours later.
In Pavlov's work, salivating to the bell alone is the|conditioned response|unconditioned response|unconditioned stimulus|neutral stimulus|Same behavior, new trigger.
Money is which kind of reinforcer?|secondary|primary|negative|intermittent|It has value only because it is tied to other things.
A fishing trip pays off after an unpredictable amount of time. Which schedule?|variable interval|fixed ratio|variable ratio|fixed interval|Time, not the number of casts, decides. It produces slow, steady responding.
Paid for every 10 parts made. Which schedule?|fixed ratio|variable ratio|fixed interval|variable interval|Expect a burst of work and a short pause after each payoff.
Little Albert was conditioned by|Watson and Rayner|Skinner|Pavlov|Bandura|The 1920 study would fail any ethics review today.
Giving tokens that can be traded for privileges is|a token economy|flooding|counterconditioning|modeling|It is common in classrooms and treatment programs.
Learned helplessness, in Seligman's early studies, came from|shocks the animals couldn't control|too much reward|social isolation|lack of sleep|Later the animals didn't try to escape even when they could.
`));
add('ps.cog',mc(`
Old phone numbers make a new one hard to remember. This is|proactive interference|retroactive interference|decay|encoding failure|Old blocks new. Retroactive is new blocking old.
Memory for your tenth birthday is|episodic|semantic|procedural|iconic|Semantic memory is facts without the scene.
Grouping 2-0-2-6 into one year is|chunking|priming|rehearsal|transfer|It stretches short-term memory by making each item bigger.
Estimating from a first number you heard is|anchoring|framing|availability|representativeness|Even a random number can pull an estimate toward it.
"I knew it all along" describes|hindsight bias|the planning fallacy|self-serving bias|the spotlight effect|Outcomes feel obvious once you know them.
Projects nearly always take longer than planned. This is|the planning fallacy|the sunk cost effect|change blindness|belief perseverance|Ask how long similar projects really took.
Missing a gorilla while counting basketball passes shows|inattentional blindness|color blindness|the Stroop effect|sensory adaptation|We see far less than we think when attention is elsewhere.
Naming the ink color of the word "blue" printed in red is slow because of|the Stroop effect|the serial position effect|priming of color|working memory decay|Reading is automatic and gets in the way.
Who ran the first famous forgetting-curve studies, on himself?|Hermann Ebbinghaus|William James|George Miller|Frederic Bartlett|He memorized nonsense syllables and tracked how fast they faded.
`));
add('ps.social',mc(`
Taking credit for wins and blaming luck for losses is|self-serving bias|the halo effect|groupthink|deindividuation|It protects self-esteem at the cost of learning.
Cyclists ride faster against others than alone. This is|social facilitation|social loafing|conformity|obedience|It helps on well-practiced tasks and hurts on hard new ones.
A cohesive group hides doubts to keep the peace. Janis called this|groupthink|group polarization|diffusion of responsibility|the false consensus effect|Assigning a devil's advocate is one defense.
Asking for something huge, then settling for less, is|door in the face|foot in the door|lowballing|the bait and switch|The smaller request looks like a concession.
Believing attractive people are also kind and smart is|the halo effect|the bystander effect|attribution error|priming|One good trait spills over onto the rest.
Students told at random that they'd bloom did better because teachers expected it. This is|the Pygmalion effect|the Hawthorne effect|stereotype threat|the sleeper effect|Rosenthal and Jacobson reported it in 1968. Later effects were smaller.
Cognitive dissonance is discomfort from|holding beliefs and actions that clash|being in a crowd|too many choices|forgetting|People often change the belief, because the action is already done.
The Stanford prison study is now criticized mainly because|guards were coached and the design was weak|it had too many participants|it was never published|it studied real prisoners|It's better taught as a lesson in research problems.
Performing worse when reminded of a negative stereotype about your group is|stereotype threat|ingroup bias|social identity|scapegoating|Replications have been mixed, so the size of the effect is debated.
`));
add('ps.dev',mc(`
Fitting a zebra into your idea of "horse" is which Piaget process?|assimilation|accommodation|conservation|equilibration failure|Accommodation is changing the idea to make room for zebras.
Abstract, hypothetical thinking arrives in which Piaget stage?|formal operational|concrete operational|preoperational|sensorimotor|It starts around age 11 or 12, though not for everyone or everything.
Erikson's first crisis, in infancy, is|trust versus mistrust|autonomy versus shame|initiative versus guilt|industry versus inferiority|It turns on whether care is dependable.
Permissive parents are|warm with few demands|cold with many demands|cold with few demands|warm with high expectations|Cold with few demands is neglectful. Cold with many is authoritarian.
Scaffolding means|giving support that fades as skill grows|testing without help|praising every attempt|grouping by age|It's the practical side of Vygotsky's zone of proximal development.
Following the same people for 30 years is which design?|longitudinal|cross-sectional|experimental|archival|It shows real change, but it's slow and people drop out.
Which intelligence tends to hold up best with age?|crystallized|fluid|spatial speed|working memory|Vocabulary and knowledge last. Speed and novel reasoning fade earlier.
A 2-year-old says "I goed." This shows|she has learned a rule and overapplies it|a language disorder|imitation of adults|a hearing problem|No adult says "goed," so she must be building grammar herself.
Ainsworth's "insecure avoidant" infants at reunion tend to|ignore the caregiver|cling and resist|smile and settle quickly|fall asleep|Clinging while resisting comfort is the anxious or resistant pattern.
`));
add('ps.change',mc(`
Reading because you love it is which motivation?|intrinsic|extrinsic|amotivation|introjected|The activity is its own reward.
Maslow's hierarchy puts what at the base?|physiological needs|belonging|esteem|safety|The pyramid is famous, but evidence for a strict order is thin.
Putting fruit at eye level in a cafeteria is|changing the choice architecture|a mandate|a financial incentive|a fear appeal|The options stay the same. The easy one changes.
Attaching a new habit to an existing one is called|habit stacking|flooding|spacing|reframing|"After I pour coffee, I'll floss" gives the habit a built-in cue.
In the COM-B model, behavior needs capability, opportunity and|motivation|money|memory|maturity|Diagnose which one is missing before picking a fix.
"I already ran, so I can have cake" shows|moral licensing|loss aversion|self-monitoring|goal gradient|Doing good can feel like permission to do less.
Effort rises as you near the end of a punch card. This is|the goal gradient effect|the overjustification effect|reactance|the ceiling effect|A card that starts with two free stamps gets finished more often.
Being told "you can't have that" and wanting it more is|reactance|compliance|habituation|priming|Threatened freedom pushes back, so offer choices.
A commitment device works by|limiting your future options|rewarding you later|hiding information|lowering the goal|Automatic savings keep future you from spending it.
`));
add('ps.brain',mc(`
Which lobe handles vision?|occipital|frontal|temporal|parietal|It sits at the back of the head, far from the eyes.
Planning and impulse control rely most on the|prefrontal cortex|cerebellum|brainstem|occipital lobe|It is among the last areas to mature, in the mid-20s.
Loss of dopamine-producing cells in the substantia nigra causes|Parkinson's disease|Alzheimer's disease|epilepsy|multiple sclerosis|Movement symptoms appear after much of the supply is gone.
Wernicke's aphasia typically leaves speech|fluent but lacking sense|slow and halting|completely absent|normal with poor hearing|Broca's aphasia is the halting one, with better comprehension.
The fatty sheath that speeds up nerve signals is|myelin|dopamine|the synapse|cortisol|Multiple sclerosis damages it.
Which neurotransmitter is the brain's main inhibitory one?|GABA|glutamate|dopamine|acetylcholine|Glutamate is the main excitatory one.
Hallucinations and delusions are called which symptoms of schizophrenia?|positive|negative|cognitive|residual only|Positive means something added. Flat emotion and withdrawal are negative symptoms.
Vivid dreaming is most common in|REM sleep|stage 1 sleep|deep slow-wave sleep|the minutes before sleep|The body is largely paralyzed then, which keeps you from acting dreams out.
Neuroplasticity means the brain|changes with experience|stops developing at 5|uses only 10% of itself|heals every injury|The 10% claim is a myth.
`));

/* ================= ESPAÑOL ================= */
add('es.subj',type(`
Espero que ustedes ___ (venir) temprano.|vengan|Hope about someone else takes the subjunctive. Venir builds on vengo.
Es necesario que tú ___ (hacer) la tarea.|hagas|Impersonal expressions of necessity trigger it.
Te llamo para que lo ___ (saber, tú).|sepas|"Para que" always takes the subjunctive.
Me alegra que ___ (estar, tú) aquí.|estés|Emotion about a fact still takes the subjunctive, and the accent matters.
No había nadie que me ___ (entender).|entendiera / entendiese|A nonexistent person in the past calls for the imperfect subjunctive.
Si ___ (ser, yo) rico, viajaría más.|fuera / fuese|An unreal "if" takes the imperfect subjunctive, never the conditional.
Quizás ___ (llover) mañana. (subjuntivo)|llueva|Quizás allows either mood. The subjunctive shows more doubt.
Me sorprende que no ___ (haber, él) llegado todavía.|haya|Present perfect subjunctive: haya plus the participle.
`),mc(`
Which sentence is correct?|Creo que tiene razón.|Creo que tenga razón.|No creo que tiene razón.|Dudo que tiene razón.|Believing takes the indicative. Not believing and doubting take the subjunctive.
"Cuando llegué, comimos" uses the indicative because|the event already happened|cuando never takes the subjunctive|it is a question|the subject changes|With a future event, it would be "cuando llegue."
`));
add('es.past',type(`
Nosotros ___ (decir) la verdad ayer.|dijimos|Decir has the irregular stem dij-.
Yo no ___ (saber) qué hacer cuando era joven.|sabía|Ongoing knowledge in the past is imperfect.
Anoche ___ (haber) un accidente en la esquina.|hubo|Haber for "there was" is always singular, and a finished event takes the preterite.
¿Qué hora ___ (ser) cuando llegaste?|era|Telling time in the past uses the imperfect.
Ella ___ (poner) los libros en la mesa y salió.|puso|Irregular stem pus-, with no accent.
Ustedes ya habían ___ (ver) esa película.|visto|Ver has an irregular participle.
Todos los veranos, mis abuelos nos ___ (visitar).|visitaban|A repeated habit takes the imperfect.
Yo ___ (empezar) el curso la semana pasada.|empecé|The z becomes c before e.
`),mc(`
"Conocí a mi esposa en 2012" means|I met my wife in 2012.|I knew my wife in 2012.|I used to know my wife.|I recognized my wife in 2012.|In the preterite, conocer marks the moment you met.
"Iba a llamarte" means|I was going to call you.|I went to call you.|I called you often.|I will call you.|Imperfect of ir plus a plus an infinitive gives an unfinished plan.
`));
add('es.pairs',mc(`
Mi hermana ___ médica.|es|está|hace|tiene|Professions take ser.
La puerta ___ abierta.|está|es|hay|tiene|A state resulting from an action takes estar.
Gracias ___ la ayuda.|por|para|de|a|Thanks go with the cause, so por.
Salimos ___ Madrid mañana.|para|por|a causa de|entre|Para marks a destination. "Por Madrid" would mean through Madrid.
Caminamos ___ el parque dos horas.|por|para|hacia|sobre de|Movement through or around a place takes por.
"Es aburrido" and "está aburrido" mean|he is boring, and he is bored|he is bored, and he is boring|the same thing|he is tired, and he is boring|Ser gives a trait, estar a state.
Estudia ___ ser abogada.|para|por|de|con|Purpose before an infinitive takes para.
¿Cuánto pagaste ___ el carro?|por|para|de|en|An exchange of money for a thing takes por.
"Saber" and "conocer": ___ a Juan desde niño.|Conozco|Sé|Sepo|Conoce|People and places take conocer. Facts and skills take saber.
`));
add('es.idiom',mc(`
"Echar de menos" means|to miss someone|to throw away|to subtract|to ignore|In much of Latin America people say "extrañar."
"No hay mal que por bien no venga" is closest to|Every cloud has a silver lining.|Haste makes waste.|The early bird gets the worm.|Practice makes perfect.|Literally, there's no bad that doesn't come for good.
"Ponerse las pilas" means|to get moving and focus|to change batteries|to get angry|to get dressed up|Literally, to put your batteries in.
"Estar entre la espada y la pared" means|to be between a rock and a hard place|to be well protected|to be in a duel|to be undecided about decor|Between the sword and the wall.
"Dar en el clavo" means|to hit the nail on the head|to hurt yourself|to hammer something|to give up|You've got it exactly right.
"Más vale pájaro en mano que cien volando" is closest to|A bird in the hand is worth two in the bush.|Birds of a feather flock together.|Kill two birds with one stone.|The early bird gets the worm.|Spanish makes the odds worse: one against a hundred.
"Hacer la vista gorda" means|to turn a blind eye|to stare|to gain weight|to need glasses|To pretend not to notice.
"Ser pan comido" means|to be a piece of cake|to be stale|to be poor|to be very hungry|It was already eaten, that's how easy it was.
"Quien mucho abarca, poco aprieta" warns against|taking on too much|spending too little|trusting strangers|eating too fast|Hold too much and you grip none of it well.
`));
add('es.false',mc(`
"Constipado" in Spain means|having a cold|constipated|confused|crowded|In parts of Latin America it can mean constipated, so be careful.
"Éxito" means|success|exit|excitement|exile|The exit is "la salida."
"Sensible" means|sensitive|sensible|sensory|sensational|Sensible in the English sense is "sensato."
"Librería" is|a bookstore|a library|a bookshelf only|a notebook|The library is "la biblioteca."
"Molestar" means|to bother|to molest|to melt|to mix|"No molestar" hangs on hotel doors.
"Recordar" means|to remember or remind|to record|to cut again|to agree|To record is "grabar."
"Largo" means|long|large|wide|late|Large is "grande."
"Decepción" means|disappointment|deception|reception|decision|Deception is "engaño."
"Carpeta" usually means|a folder|a carpet|a carpenter|a tent|The carpet is "la alfombra."
`));
add('es.lit',mc(`
Who wrote "Don Quijote"?|Miguel de Cervantes|Lope de Vega|Francisco de Quevedo|Calderón de la Barca|The first part came out in 1605, the second in 1615.
"La casa de los espíritus" is by|Isabel Allende|Laura Esquivel|Elena Poniatowska|Rosario Castellanos|It began as a letter to her dying grandfather.
Who wrote "Ficciones," with "La biblioteca de Babel"?|Jorge Luis Borges|Julio Cortázar|Ernesto Sábato|Adolfo Bioy Casares|The library holds every possible book.
Sor Juana Inés de la Cruz lived in colonial|Mexico|Peru|Argentina|Cuba|She defended a woman's right to study in her "Respuesta" of 1691.
"Veinte poemas de amor y una canción desesperada" is by|Pablo Neruda|César Vallejo|Octavio Paz|Rubén Darío|He published it at 19.
Modernismo in Spanish poetry is most tied to|Rubén Darío|Federico García Lorca|Antonio Machado|Nicolás Guillén|The Nicaraguan's "Azul..." appeared in 1888.
"La vida es sueño" is a play by|Calderón de la Barca|Tirso de Molina|Lope de Vega|José Zorrilla|Segismundo, locked away since birth, wonders what is real.
In "vosotros habláis," vosotros is used mainly in|Spain|Mexico|Argentina|Colombia|Latin America uses ustedes for both formal and informal.
A word stressed on the next-to-last syllable is|llana|aguda|esdrújula|átona|Aguda stresses the last syllable. Esdrújulas always carry a written accent.
`));

/* ================= PORTUGUÊS ================= */
add('pt.hello',vocab(`com licença=excuse me=kohn lee-SEN-sah
prazer=nice to meet you=prah-ZEHR
bem-vindo=welcome=behn-VEEN-doo
até amanhã=see you tomorrow=ah-TEH ah-mahn-YAH
tudo bom=all good=TOO-doo bohn
saúde=bless you, or cheers=sah-OO-jee
boa sorte=good luck=BOH-ah SOR-chee
parabéns=congratulations=pah-rah-BEHNS`));
add('pt.sound',mc(`
In most of Brazil, "tia" sounds like|CHEE-ah|TEE-ah|SEE-ah|THEE-ah|T before an "ee" sound turns into ch.
How does a double "rr," as in "carro," sound in Brazil?|like an English h|like a Spanish trill|like w|it is silent|"Carro" is close to KAH-hoo.
A single r between vowels, as in "caro," sounds like|the quick tt in American "butter"|an English h|a long trill|the r in "red"|So "caro" (expensive) and "carro" (car) are different words.
How does s sound between vowels, as in "casa"?|z|s|sh|silent|Write "ss" to keep the s sound, as in "passo."
"Ão," as in "pão," is closest to|a nasal "ow"|"ay-oh"|"ah-no"|a long "oh"|Say "ow" and let it go through your nose.
The letter x in "xícara" sounds like|sh|ks|z|h|X is the trickiest letter. In "táxi" it is ks.
What does the accent in "avó" and "avô" change?|the vowel, and the meaning|only the spelling|the stress|nothing in speech|Avó is grandmother, with an open o. Avô is grandfather.
How does "gente" begin?|like the s in "measure"|like g in "go"|like j in "jam" only|like h|The final e sounds like "ee," which softens the t to ch.
`));
add('pt.people',vocab(`o marido=husband=oo mah-REE-doo
a esposa=wife=ah es-POH-zah
a criança=child=ah kree-AHN-sah
o avô=grandfather=oo ah-VOH
a avó=grandmother=ah ah-VAW
o professor=teacher (man)=oo proh-feh-SOHR`),mc(`
Eu ___ com fome.|estou|sou|tenho de|faço|"Estar com" plus a noun covers hunger, thirst, cold and fear.
Ela ___ brasileira.|é|está|tem|fica|Nationality is permanent, so ser.
Eles ___ em casa agora.|estão|são|têm|é|Location of people takes estar.
"Minha filha tem cinco anos" means|My daughter is five years old.|My daughter has five years left.|My daughters are five.|My son is five.|Portuguese "has" years, like Spanish.
"Meu" becomes "minha" when|the noun is feminine|the speaker is a woman|the noun is plural|it follows a verb|It agrees with the thing owned, not the owner.
`));
add('pt.food',vocab(`a carne=meat=ah KAR-nee
o peixe=fish=oo PAY-shee
a fruta=fruit=ah FROO-tah
o leite=milk=oo LAY-chee
o açúcar=sugar=oo ah-SOO-kar
o almoço=lunch=oo ow-MOH-soo
o jantar=dinner=oo zhahn-TAR
a cerveja=beer=ah ser-VEH-zhah
o suco=juice=oo SOO-koo
vinte=twenty=VEEN-chee
cem=one hundred=sayn`));
add('pt.verbs',vocab(`poder=to be able to=poh-DEHR
saber=to know (a fact)=sah-BEHR
ver=to see=vehr
dormir=to sleep=dor-MEER
comprar=to buy=kohm-PRAR
abrir=to open=ah-BREER`),type(`
Eu não ___ (poder) ir hoje.|posso|Poder is irregular only for eu in the present: posso, pode.
Eu ___ (saber) a resposta.|sei|Sei is irregular: eu sei, você sabe.
Nós ___ (abrir) a porta.|abrimos|Regular -ir verbs take -imos.
Você ___ (ver) o carro?|vê|Ver gives vejo, vê, vemos, veem.
Eu ___ (dormir) oito horas.|durmo|The o becomes u for eu only.
Ela ___ (gostar) de música.|gosta|Gostar always needs de.
`),mc(`
"Estou comendo" means|I'm eating.|I ate.|I eat every day.|I want to eat.|Estar plus the -ndo form is the Brazilian present progressive.
"Preciso de ajuda" means|I need help.|I give help.|I helped.|I want to help.|Precisar takes de before a noun.
`));
add('pt.around',vocab(`o aeroporto=airport=oo ah-eh-roh-POR-too
a praia=beach=ah PRY-ah
o hospital=hospital=oo ohs-pee-TOW
a loja=store=ah LAW-zhah
perto=near=PEHR-too
longe=far=LOHN-zhee
em frente=straight ahead=ehn FREHN-chee
agora=now=ah-GAW-rah
a farmácia=pharmacy=ah far-MAH-see-ah`),mc(`
How do you ask "How much does this cost?"|Quanto custa isto?|Quando custa isto?|Como custa isto?|Quem custa isto?|Quanto is how much. Quando is when.
"Vire à direita" means|Turn right.|Turn left.|Go straight.|Turn around.|Direita is right, esquerda is left.
"Da," as in "perto da praia," is made of|de + a|em + a|por + a|a + a|De joins the article: do, da, dos, das.
"Que horas são?" asks|What time is it?|What day is it?|Where are you?|How many hours?|Answer with "são" for two and up, and "é uma hora" for one.
`));
add('pt.past',type(`
Eu ___ (comprar) um carro ontem.|comprei|Regular -ar verbs take -ei for eu.
Ela ___ (abrir) a janela.|abriu|Regular -ir verbs take -iu.
Nós ___ (ir) à praia no sábado.|fomos|Ir and ser share the same past forms.
Eles ___ (dizer) a verdade.|disseram|Dizer has the irregular stem diss-.
Eu ___ (ver) o filme ontem.|vi|Ver: vi, viu, vimos, viram.
Você ___ (poder) dormir?|pôde|The circumflex separates the past pôde from the present pode.
Quando eu era criança, eu ___ (morar) em Utah.|morava|A background state in the past takes the imperfect, -ava.
Ela ___ (vir) de ônibus ontem.|veio|Vir: vim, veio, viemos, vieram.
`));
add('pt.traps',mc(`
"Empurre" on a door means|push|pull|closed|open|Puxe is pull, and sounds like "push." It gets everyone.
"Apelido" means|nickname|last name|appeal|apartment|The surname is "sobrenome." In Spanish, apellido is the surname.
"Assistir ao jogo" means|to watch the game|to assist the team|to play the game|to attend to an injury|Informally many people drop the a.
"Parentes" are|relatives|parents|brackets|partners|Parents are "pais."
"Propina" in Brazil is|a bribe|a tip|a property|a proposal|A tip is "gorjeta." In Spanish, propina is a tip, so watch out.
"Beleza!" as a casual reply means|great, all good|you're beautiful|be careful|goodbye forever|Often shortened to "blz" in texts.
"Ficar com saudade" means|to start missing someone|to stay healthy|to stay with a friend|to be jealous|Ficar often means to become.
"Cadê?" means|where is it?|how much?|who is it?|what time?|A casual version of "onde está?"
"Trem" in Minas Gerais can mean|pretty much any thing|only a train|a tram ticket|a storm|The local all-purpose word, like "thingy."
`));
})();
