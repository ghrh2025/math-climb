/* Words, grades 4 to 12, for Brain Climb. Plain browser script. window.makeWordsHS({pick,shuffle}) returns {SK, MODULES}.
   pairs:  term = meaning            asked both ways, wrong answers come from the same list
   bank:   question | right | wrong | wrong | wrong
   read:   passage lines start with ">", the questions under it use the bank format */
window.makeWordsHS=function(H){
const {pick,shuffle}=H;
const box=t=>`<div class="passage">${t}</div>`,big=t=>`<div class="wordbig">${t}</div>`;
const rows=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const Q=(q,a,w,vis,say)=>({q,a,opts:shuffle([a,...w]),vis:vis||'',say:say||q});
const three=(l,not)=>shuffle(l.filter(x=>x!==not)).slice(0,3);
const pairs=(s,ask1,ask2)=>{const L=rows(s).map(x=>x.split('=').map(y=>y.trim()));return()=>{const [t,d,ex]=pick(L);
  return Math.random()<.55?Q(ask1||'What does this word mean?',d,three(L.map(x=>x[1]),d),big(t)+(ex?`<div class="hintline">as in ${ex}</div>`:''),`${ask1?ask1:'What does this word mean?'} ${t}`):Q(`${ask2||'Which word means'} "${d}"?`,t,three(L.map(x=>x[0]),t))}};
const roots=s=>pairs(s,'What does this word part mean?','Which word part means');
const bank=s=>{const L=rows(s).map(x=>x.split('|').map(y=>y.trim()));return()=>{const [q,a,...w]=pick(L);return Q(q,a,w)}};
const read=s=>{let p='';const L=[];rows(s).forEach(x=>{if(x[0]==='>')p=x.slice(1).trim();else L.push([p,...x.split('|').map(y=>y.trim())])});return()=>{const [t,q,a,...w]=pick(L);return Q(q,a,w,box(t),`${t} ${q}`)}};
const SK=[],S=(id,g,n,f)=>SK.push({id:'x_'+id,g,n,f});

/* ================= 4th ================= */
S('v4','4','Vocabulary 4',pairs(`
ancient = very, very old
brief = lasting a short time
cautious = careful to avoid danger
examine = to look at closely
fragile = easy to break
generous = happy to share
enormous = extremely large
predict = to say what will happen next
scarce = hard to find because there is little
eager = very excited to do something
observe = to watch carefully
reluctant = not wanting to do something
essential = needed; very important
vanish = to disappear
sturdy = strong and hard to knock over
summarize = to tell the main points in a few words`));
S('aff4','4','Word parts 4',roots(`
un- = not = unhappy
re- = again = rewrite
pre- = before = preheat
mis- = wrongly = misspell
sub- = under = submarine
-less = without = fearless
-ful = full of = hopeful
-er = a person who = teacher
-able = can be done = washable
tele- = far away = telephone
micro- = very small = microscope
bi- = two = bicycle
tri- = three = triangle
inter- = between = international`));
S('conf4','4','Tricky word pairs',bank(`
The dog wagged ___ tail.|its|it's|its'|it is
___ going to the lake tomorrow.|They're|Their|There|Theirs
Put the books over ___.|there|their|they're|theirs
I have ___ many socks.|too|to|two|tow
___ backpack is this?|Whose|Who's|Whos|Whom's
You are taller ___ I am.|than|then|that|thin
We ate lunch, and ___ we played.|then|than|them|when
Please ___ my invitation.|accept|except|expect|excerpt
Everyone came ___ Leo.|except|accept|expect|exit
The rain will ___ our picnic.|affect|effect|effort|afford
Don't ___ your jacket on the bus.|lose|loose|loss|lost
My shoelace is ___.|loose|lose|loss|lost
I ___ have gone to bed earlier.|should|should of|shoulda of|shood
You ___ very kind.|are|our|hour|is`));
S('sent4','4','Sentences, fragments, run-ons',bank(`
Which one is a complete sentence?|The bell rang.|After the bell rang.|The loud bell.|Ringing all day.
Which one is a complete sentence?|My cousin sings.|My cousin, who sings.|Because my cousin sings.|Singing with my cousin.
Which one is a fragment?|Under the old bridge.|The bridge is old.|We sat under it.|Fish swim there.
Which one is a fragment?|When the snow melted.|The snow melted.|Flowers grew.|It got warm.
Which one is a run-on?|I was hungry I ate a snack.|I was hungry, so I ate.|I ate a snack.|Because I was hungry, I ate.
Which one is a run-on?|Ana runs fast she won the race.|Ana runs fast, and she won.|Ana won the race.|Since Ana runs fast, she won.
What fixes this run-on? "It was late we went home."|It was late, so we went home.|It was late we, went home.|It was, late we went home.|It was late went home.
What does every complete sentence need?|a subject and a verb|a comma|at least six words|an adjective
What is missing? "Ran to the store."|who did it|what they did|where they went|a period
What is missing? "My little brother and his friend."|what they did|who it is about|a capital letter|a comma
Which word joins two sentences correctly? "I wanted to go, ___ it rained."|but|if|with|very
Which word joins two sentences correctly? "We were cold, ___ we made cocoa."|so|or|nor|yet`));
S('fig4','4','Similes, metaphors, idioms',bank(`
"Her smile was as bright as the sun." This is a|simile|metaphor|idiom|fact
"The classroom was a zoo." This is a|metaphor|simile|rhyme|fact
"He runs like the wind." This is a|simile|metaphor|idiom|question
"It's raining cats and dogs" means|it is raining hard|pets are falling|it is sunny|the dogs are wet
"Break a leg!" means|good luck|be careful|get hurt|sit down
"Piece of cake" means|very easy|a dessert|very messy|a birthday
"Under the weather" means|feeling sick|outside|in the rain|very happy
"Spill the beans" means|tell a secret|make a mess|cook dinner|plant seeds
Which one is a simile?|Quiet as a mouse|The snow was a blanket|Time flies|My hands are ice
Which one is a metaphor?|My brother is a night owl.|My brother stays up late.|He is like an owl.|Owls sleep in the day.
"Her room is a disaster area" means her room is|very messy|on fire|very big|far away
What two words often signal a simile?|like or as|but or so|is or was|the or an`));
S('read4','4','Reading 4',read(`
> Honeybees dance to share news. When a bee finds good flowers, she flies home and wiggles in a special pattern. The direction of her dance tells the others which way to fly. The longer she wiggles, the farther away the flowers are.
What is this mostly about?|how bees tell each other where flowers are|why bees make honey|how flowers grow|why bees sting
What does a long wiggle mean?|the flowers are far away|the bee is tired|there is danger|the flowers are yellow
Why does the bee dance?|to share where the food is|to stay warm|to scare birds|to find a mate
> Maya stared at the diving board. Her knees shook. She thought about climbing back down, but her little brother was watching from the pool. Maya took a deep breath, walked to the edge, and jumped.
How did Maya feel at first?|scared|bored|angry|sleepy
Why did she decide to jump?|her brother was watching|she was pushed|the pool was closing|she was hot
Which word best describes Maya at the end?|brave|lazy|selfish|silly
> The Great Wall of China was not built all at once. Many rulers added to it over about two thousand years. Workers used whatever was nearby, such as stone in the mountains and packed earth in the plains.
Why are parts of the wall made of different things?|builders used what was close by|they ran out of money|animals ate the stone|one ruler liked dirt
How long did building take?|about two thousand years|one year|ten years|one hundred days
What does "ruler" mean here?|a leader|a measuring stick|a builder|a rule
> Sam wanted a dog. His mom said dogs were a lot of work. So Sam walked the neighbor's dog every morning for a month, even in the rain. One day he came home to find a leash on the table.
What will probably happen next?|Sam will get a dog|Sam will move away|the neighbor will get mad|it will snow
Why did Sam walk the neighbor's dog?|to show he could do the work|to earn a leash|to get out of school|to meet the neighbor
What is the lesson?|show you are ready by your actions|dogs hate rain|never ask for things|moms are always right`));

/* ================= 5th ================= */
S('v5','5','Vocabulary 5',pairs(`
abundant = more than enough
ambitious = wanting very much to succeed
consequence = something that happens as a result
hostile = unfriendly; ready to fight
conceal = to hide
durable = able to last a long time
exaggerate = to make something sound bigger than it is
persuade = to talk someone into something
drowsy = half asleep
accurate = exactly right
flexible = able to bend or change
hesitate = to pause before acting
inspire = to make someone want to do something
obstacle = something in the way
temporary = lasting only for a while
transform = to change completely`));
S('root5','5','Greek and Latin roots 1',roots(`
port = carry = transport
aud = hear = audience
vis = see = vision
graph = write = autograph
rupt = break = erupt
scope = look at = telescope
aqua = water = aquarium
bio = life = biology
geo = earth = geography
therm = heat = thermometer
struct = build = construct
dict = say = dictionary
photo = light = photograph
ped = foot = pedal
auto = self = automatic
tract = pull = tractor`));
S('verb5','5','Verb tenses and joiners',bank(`
By noon, we ___ all the cookies.|had eaten|have ate|had ate|eated
She ___ to that school for two years.|has gone|has went|have gone|gone
I ___ my homework before dinner yesterday.|did|done|have did|doed
They ___ a movie right now.|are watching|watched|had watched|watches
He has ___ that song before.|sung|sang|singed|sing
The bird has ___ away.|flown|flew|flied|fly
Tomorrow we ___ to the museum.|will go|went|have gone|goed
___ it was raining, we played outside.|Although|Because|So|Unless
We can go ___ pizza or tacos, but not both.|get either|get neither|get both|get nor
Neither Mia ___ Leo was late.|nor|or|and|but
Both the cat ___ the dog are asleep.|and|or|nor|but
I'll wait here ___ you come back.|until|although|because of|than
Which sentence switches tense by mistake?|She opened the door and walks in.|She opens the door and walks in.|She opened the door and walked in.|She will open the door and walk in.
Which is an interjection?|Ouch!|quickly|under|because`));
S('punc5','5','Commas and quotation marks',bank(`
Which one is right?|"Come here," said Dad.|"Come here", said Dad.|"Come here" said Dad.|Come here, "said Dad."
Which one is right?|Mia asked, "Where are you?"|Mia asked "Where are you?"|Mia asked, "Where are you"?|Mia asked, where are you?
Which one is right?|No, I haven't seen it.|No I haven't, seen it.|No I, haven't seen it.|No I haven't seen, it.
Which one is right?|After lunch, we went home.|After, lunch we went home.|After lunch we, went home.|After lunch we went, home.
Which one is right?|It's cold, isn't it?|It's cold isn't it?|It's, cold isn't it?|Its cold, isnt it?
Which one is right?|Steve, is that you?|Steve is that, you?|Steve is, that you?|Steve is that you.
How do you write a book title when typing?|in italics|in all capitals|with no capitals|in parentheses
How do you write a poem or song title?|in quotation marks|in italics|in parentheses|with a colon
Which one is right?|We packed tents, food, and maps.|We packed, tents, food and, maps.|We, packed tents food and maps.|We packed tents food, and maps.
Which one is right?|She lives in Dayton, Ohio.|She lives, in Dayton Ohio.|She, lives in Dayton Ohio.|She lives in Dayton Ohio,.
Which one is right?|the girls' coats (many girls)|the girl's coats (many girls)|the girls coats (many girls)|the girls coat's (many girls)
Which one is right?|the children's room|the childrens' room|the childrens room|the children room's`));
S('struct5','5','How texts are built',bank(`
"First, mix the flour. Next, add eggs. Last, bake." This text shows|steps in order|a comparison|a problem and solution|an opinion
"Frogs have smooth skin, while toads have bumpy skin." This text|compares two things|gives steps|tells a story|solves a problem
"The river was polluted. The town built a filter." This text shows|a problem and a solution|steps in order|a comparison|a description
"Because the dam broke, the valley flooded." This text shows|a cause and an effect|a comparison|steps in order|two opinions
Which word signals a contrast?|however|also|next|therefore
Which words signal a cause?|because of|in contrast|for example|finally
Which words signal an example?|for instance|on the other hand|as a result|meanwhile
What is a main idea?|what the text is mostly about|the first word|a small detail|the author's name
What do supporting details do?|back up the main idea|change the topic|end the text|name the author
A glossary is for|finding what words mean|finding page numbers|seeing pictures|learning about the author
An index is for|finding the page for a topic|reading a summary|learning word meanings|seeing chapter order
Where would you look for the order of chapters?|table of contents|index|glossary|back cover`));
S('read5','5','Reading 5',read(`
> In 1928, Alexander Fleming came back from vacation to a messy lab. Mold had grown on one of his dishes, and the bacteria around it had died. Instead of throwing the dish away, he studied it. That mold gave the world penicillin, a medicine that has saved millions of lives.
What made Fleming's discovery possible?|he paid attention to a mistake|he cleaned his lab|he took more vacations|he bought new dishes
What did the mold do?|killed bacteria|grew flowers|made him sick|cleaned the lab
Which word best describes Fleming?|curious|careless about science|afraid|greedy
> Grandpa's radio sat on the shelf, silent for years. Lena turned the dial. Nothing. She opened the back, blew out the dust, and pressed a loose wire into place. Suddenly, music filled the kitchen. Grandpa put down his cup and began to tap his foot.
How does Grandpa feel at the end?|happy|angry|confused|worried
What fixed the radio?|pressing a loose wire in place|new batteries|hitting it|a new dial
What does Grandpa tapping his foot show?|he is enjoying the music|he is in a hurry|his foot hurts|he wants quiet
> Some deserts are cold. Antarctica is the largest desert on Earth because almost no rain or snow falls there. What makes a place a desert is not heat. It is how little water comes down.
What makes a place a desert?|very little rain or snow|high heat|lots of sand|no animals
Why might this passage surprise readers?|many people think deserts are always hot|Antarctica has no ice|deserts have rivers|it snows every day there
What is the main idea?|deserts are defined by dryness, not heat|Antarctica is cold|sand is hot|snow is rare
> The town planned to cut down the old oak to widen the road. Priya, who was eleven, counted the birds that nested in it: fourteen pairs. She drew a map with the road curving gently around the tree. The mayor looked at it for a long time.
What is Priya trying to do?|save the tree|widen the road|become mayor|sell birds
How does she try to persuade the mayor?|with facts and a new plan|by yelling|by crying|by hiding the plans
What does "looked at it for a long time" suggest?|the mayor is thinking it over|the mayor is asleep|the map is blank|the mayor is mad`));

/* ================= 6th ================= */
S('v6','6','Vocabulary 6',pairs(`
adapt = to change to fit new conditions
analyze = to study the parts of something
contradict = to say the opposite of
diminish = to become smaller or less
evident = easy to see; clear
feasible = possible to do
imply = to hint without saying directly
novel = new and different
perceive = to notice through the senses
prominent = standing out; important
resilient = able to recover quickly
skeptical = doubtful; not easily convinced
tedious = long, slow and boring
vivid = bright and full of detail
benevolent = kind and helpful
trivial = of little importance`));
S('root6','6','Greek and Latin roots 2',roots(`
cred = believe = incredible
spect = look = inspect
scrib = write = describe
mort = death = mortal
phon = sound = symphony
chron = time = chronological
hydr = water = hydrate
bene = good = benefit
mal = bad = malfunction
micro = small = microchip
terr = land = territory
voc = voice or call = vocal
manu = hand = manual
ject = throw = eject
form = shape = transform
flex = bend = flexible`));
S('pron6','6','Pronoun problems',bank(`
Mom drove Jake and ___ to practice.|me|I|myself|mine
Jake and ___ went to practice.|I|me|myself|mine
This secret is between you and ___.|me|I|myself|we
___ students planned the party.|We|Us|Our|Them
The coach gave ___ players a pep talk.|us|we|our|ours
Each of the girls has ___ own locker.|her|their all|our|hers
Which sentence is clear?|Ana told Kim that Kim had won.|Ana told Kim that she had won.|She told her she won.|Ana told her she had.
I made the cake ___.|myself|my self|me|mine
He hurt ___ on the slide.|himself|hisself|him|he
Which word is an intensive pronoun? "The mayor herself answered."|herself|mayor|answered|The
The puppy is ___.|ours|our's|ours'|our
Someone left ___ umbrella.|their|there|they're|theirs`));
S('stype6','6','Simple, compound, complex',bank(`
"The dog barked." What kind of sentence?|simple|compound|complex|fragment
"The dog barked, and the cat ran." What kind?|compound|simple|complex|fragment
"When the dog barked, the cat ran." What kind?|complex|simple|compound|fragment
"Mia and Leo sang and danced." What kind?|simple|compound|complex|run-on
"I wanted to stay, but I had to go." What kind?|compound|simple|complex|fragment
"Because it was late, we left." What kind?|complex|compound|simple|fragment
Which clause can stand alone?|the bus was late|because the bus was late|when the bus was late|if the bus was late
Which clause cannot stand alone?|although she tried|she tried|she tried hard|she won
A compound sentence has two|independent clauses|dependent clauses|subjects only|commas
Which word starts a dependent clause?|since|and|or|but
Which one is punctuated correctly?|If it snows, we'll sled.|If it snows we'll, sled.|If, it snows we'll sled.|If it, snows we'll sled.
Combine: "He was tired. He kept running."|Although he was tired, he kept running.|He was tired he kept running.|He was tired, he kept running.|Because he was tired, he kept running.`));
S('fig6','6','Figurative language',bank(`
"The wind whispered through the trees." This is|personification|simile|hyperbole|onomatopoeia
"I've told you a million times." This is|hyperbole|simile|personification|alliteration
"Buzz, hiss, pop!" These are|onomatopoeia|similes|metaphors|idioms
"Peter Piper picked a peck." This is|alliteration|hyperbole|metaphor|personification
"Life is a roller coaster." This is|a metaphor|a simile|hyperbole|alliteration
"The alarm clock yelled at me." This is|personification|simile|alliteration|an idiom
"She sells seashells" repeats a beginning sound. This is|alliteration|onomatopoeia|hyperbole|a simile
"My backpack weighs a ton." This is|hyperbole|personification|alliteration|a fact
"Jumbo shrimp" puts opposites together. This is|an oxymoron|a simile|alliteration|personification
"The sun smiled down on us" means|it was a nice sunny day|the sun has a face|it was cloudy|it was night
"His words cut like a knife" means|his words hurt|he had a knife|he spoke quickly|he was cooking
Words that appeal to the five senses are called|imagery|dialogue|setting|plot`));
S('read6','6','Reading 6',read(`
> The octopus has no bones, so a fifty-pound octopus can squeeze through a hole the size of a quarter. Its arms hold most of its nerve cells, which means each arm can taste, touch, and even make simple decisions without waiting for the brain.
Why can an octopus fit through tiny holes?|it has no bones|it is always small|it has eight arms|it can shrink its brain
What is unusual about its arms?|they can act partly on their own|they have bones|they are blind|they cannot feel
Which title fits best?|A Body Built for Escape and Discovery|Why Fish Swim|Ocean Weather|How to Catch an Octopus
> Every day at lunch, Devon sat with the same four friends. On Tuesday he noticed the new kid eating alone, turning his sandwich around and around without taking a bite. Devon picked up his tray. "Where are you going?" his friends asked. He was already halfway there.
What can you infer about the new kid?|he feels nervous or lonely|he hates sandwiches|he is mad at Devon|he is not hungry because he ate
What does Devon's action show?|kindness|jealousy|boredom|anger
What is a theme of this story?|small actions can include someone|lunch is important|friends always agree|new kids are quiet
> Before clocks were common, factory towns in Britain hired "knocker-uppers." For a few pence a week, they walked the dark streets tapping on bedroom windows with long poles until the workers inside woke up. The job lasted into the twentieth century.
What was a knocker-upper's job?|waking people for work|washing windows|selling clocks|guarding streets
Why did the job disappear?|alarm clocks became common|people stopped working|windows were removed|poles got too expensive
What does "pence" most likely mean?|small coins|long poles|hours|windows
> Critics say school should start later because teens need more sleep. Supporters of the early bell point out that a later start pushes sports and jobs into the evening. In one district that moved its bell to 8:30, attendance went up, but so did the cost of buses.
What is the author doing?|showing both sides|arguing for one side|telling a story|giving instructions
Which detail supports a later start?|attendance went up|buses cost more|sports ran late|jobs moved to evening
Which detail is a drawback?|the cost of buses|attendance|more sleep|a bell`));

/* ================= 7th ================= */
S('v7','7','Vocabulary 7',pairs(`
adversary = an opponent or enemy
candid = honest and direct
coherent = logical and easy to follow
deter = to discourage from acting
eloquent = speaking in a moving, skillful way
frugal = careful with money
inevitable = certain to happen
meticulous = extremely careful about details
obsolete = out of date; no longer used
plausible = believable
refute = to prove wrong
subtle = not obvious; hard to notice
tentative = not certain; subject to change
unanimous = agreed on by everyone
versatile = able to do many things well
zealous = full of eager energy for a cause`));
S('root7','7','Greek and Latin roots 3',roots(`
anthrop = human = anthropology
dem = people = democracy
path = feeling = sympathy
poly = many = polygon
omni = all = omnivore
circum = around = circumference
contra = against = contradict
sequ = follow = sequence
vert = turn = convert
duc = lead = conduct
gen = birth or kind = generate
luc = light = lucid
morph = shape = metamorphosis
nov = new = innovate
pend = hang = suspend
tort = twist = distort`));
S('phr7','7','Phrases, clauses, modifiers',bank(`
"Running down the hall" is a|phrase|sentence|clause|run-on
"while I was running" is a|clause|phrase|sentence|noun
Which sentence has a misplaced modifier?|I saw a dog on the way home with three legs.|I saw a three-legged dog.|On the way home, I saw a dog.|The dog had three legs.
Which sentence has a dangling modifier?|Reading the book, the phone rang.|While I was reading, the phone rang.|The phone rang as I read.|I read until the phone rang.
Fix it: "Covered in cheese, Sam ate the pizza."|Sam ate the pizza covered in cheese.|Covered in cheese, the pizza ate Sam.|Sam, covered in cheese, ate the pizza.|The pizza, Sam ate covered in cheese.
"My uncle, a pilot, lives in Reno." What is "a pilot"?|an appositive|a verb|a clause|an adverb
"The girl in the red coat waved." What is "in the red coat"?|a prepositional phrase|a clause|a verb phrase|the subject
Which word begins a prepositional phrase?|beneath|quickly|although|jumped
Which commas are right?|a long, tiring day|a long tiring, day|a, long tiring day|a long tiring day,
Which needs no comma between the adjectives?|a small brown dog|a cold rainy night|a slow boring speech|a kind gentle man
"The car that hit us was blue." What does "that hit us" do?|tells which car|gives extra information|names the driver|shows an action by us
"I only ate one cookie" is clearer as|I ate only one cookie|Only I ate one cookie|I ate one only cookie|One cookie only I ate`));
S('tone7','7','Tone and connotation',bank(`
Which word is the most positive?|slender|skinny|scrawny|bony
Which word is the most negative?|stingy|thrifty|careful|economical
Which word is the most positive?|confident|arrogant|bossy|conceited
Which word is the most negative?|nosy|curious|interested|attentive
"Oh, great. Another flat tire." The tone is|sarcastic|joyful|proud|fearful
"We remember her gentle voice and miss her still." The tone is|sad and loving|angry|playful|sarcastic
"You must evacuate at once." The tone is|urgent|relaxed|humorous|dreamy
A word's dictionary meaning is its|denotation|connotation|tone|mood
The feeling a word carries is its|connotation|denotation|definition|spelling
The feeling a reader gets from a text is its|mood|plot|denotation|setting
Home and house differ mostly in|connotation|denotation|spelling|grammar
Which setting creates a tense mood?|a creaking attic at midnight|a sunny picnic|a busy bakery|a quiet library at noon`));
S('story7','7','Story elements and point of view',bank(`
"I slammed the door and ran." Which point of view?|first person|second person|third person limited|third person omniscient
"You open the door slowly." Which point of view?|second person|first person|third person limited|third person omniscient
A narrator who knows every character's thoughts is|omniscient|limited|first person|second person
A narrator who knows only one character's thoughts and uses "he" or "she" is|third person limited|omniscient|first person|second person
The turning point of a story is the|climax|exposition|resolution|theme
The part that introduces characters and setting is the|exposition|climax|falling action|resolution
A boy struggles against a blizzard. What conflict is it?|person against nature|person against self|person against person|person against society
A girl can't decide whether to tell the truth. What conflict is it?|person against self|person against nature|person against society|person against machine
The hero or main character is the|protagonist|antagonist|narrator|author
The force working against the main character is the|antagonist|protagonist|narrator|theme
Hints about what will happen later are|foreshadowing|flashback|dialogue|mood
A scene that jumps back in time is a|flashback|foreshadowing|climax|soliloquy
The message about life in a story is its|theme|plot|setting|summary`));
S('read7','7','Reading 7',read(`
> In 1858, a cable was laid across the Atlantic floor, and for the first time a message could cross the ocean in hours instead of days. The celebration was loud and short. The cable failed within weeks. Eight years and several broken cables later, a lasting line finally went live.
What is the author's main point?|great progress often follows failure|ocean cables were always a waste of money|ships are faster than wires|celebrations are a waste
What does "loud and short" suggest about the celebration?|people were excited, but success didn't last|nobody in either country noticed the cable at all|the cable was short|the party was indoors
How long did it take to get a lasting line after 1858?|about eight years|a few weeks|one day|fifty years
> Rosa told everyone she didn't care about the audition list. She also walked past the bulletin board six times before lunch.
What can you infer about Rosa?|she cares about the list|she is lost|she forgot about the list|she made the list
How does the author show this?|through her actions|by telling us directly|through a flashback|through another character's thoughts
What is this an example of?|a character's words and actions not matching|a narrator who knows what everyone is thinking|a problem and solution|a comparison
> Zoos once displayed animals in bare cages. Today many zoos design habitats, fund research, and breed endangered species. Opponents argue that even a good enclosure is still a cage. Both sides agree on one thing: wild places are shrinking.
On what do both sides agree?|wild places are shrinking|every zoo should be closed|cages are fine|breeding is wrong
What is the opponents' main argument?|captivity is still captivity|zoos cost cities too much money|research is useless|animals like cages
How has the purpose of zoos changed?|from display toward conservation|from research toward entertainment|from large to small|they have not changed
> The old lighthouse keeper polished the lamp every evening, though no ship had passed in nine years. "Someone might," he said when the children asked. On the first night of the storm, someone did.
Which word best describes the keeper?|faithful|foolish|lazy|bitter
What is a theme here?|steady duty matters even when it goes unnoticed|people should stop doing jobs nobody notices or needs|children ask too much|ships are unsafe
What happened on the night of the storm?|a ship came|the lamp broke|the keeper left|the children sailed`));

/* ================= 8th ================= */
S('v8','8','Vocabulary 8',pairs(`
ambiguous = having more than one possible meaning
arbitrary = based on chance or whim, not reason
condescending = acting superior to others
discrepancy = a difference between things that should match
exemplary = so good it can be a model
futile = having no useful result
gregarious = enjoying the company of others
impartial = not favoring either side
lethargic = slow and without energy
ominous = suggesting something bad will happen
pragmatic = practical and realistic
redundant = needlessly repeated
scrutinize = to examine very closely
tenacious = refusing to give up
undermine = to weaken little by little
volatile = likely to change suddenly`));
S('root8','8','Greek and Latin roots 4',roots(`
ambi = both = ambidextrous
ante = before = antecedent
belli = war = belligerent
clud = close = conclude
equi = equal = equidistant
fid = faith = fidelity
greg = group = congregate
log = word or study = dialogue
magn = great = magnify
neo = new = neonatal
pan = all = panorama
phil = love = philosophy
somn = sleep = insomnia
ten = hold = tenacious
vac = empty = vacuum
ver = truth = verify`));
S('voice8','8','Active, passive, verbals, mood',bank(`
Which sentence is in the active voice?|The chef burned the toast.|The toast was burned.|The toast was burned by the chef.|The toast had been burned.
Which sentence is in the passive voice?|The window was broken by the ball.|The ball broke the window.|The ball flew past.|The window broke the silence.
Make it active: "The song was sung by Mia."|Mia sang the song.|The song was sung.|Mia was singing by the song.|The song sang Mia.
"Swimming is fun." What is "swimming"?|a gerund|an infinitive|a participle|an adverb
"I want to swim." What is "to swim"?|an infinitive|a gerund|a participle|a preposition
"The swimming dog barked." What is "swimming"?|a participle|a gerund|an infinitive|a noun
"Close the door." What mood?|imperative|indicative|subjunctive|interrogative
"If I were taller, I'd dunk." What mood is "were"?|subjunctive|imperative|indicative|interrogative
"The store opens at nine." What mood?|indicative|imperative|subjunctive|conditional
If I ___ you, I would apologize.|were|was|am|be
When is passive voice useful?|when the doer is unknown|when you want fewer words|in every sentence|only in questions
Which sentence shifts voice awkwardly?|We hiked the trail, and lunch was eaten.|We hiked the trail and ate lunch.|We ate lunch on the trail.|The trail was hiked and lunch was eaten.`));
S('irony8','8','Irony, symbols, allusions',bank(`
A fire station burns down. This is|situational irony|verbal irony|dramatic irony|a simile
"Lovely weather," she said in the hurricane. This is|verbal irony|situational irony|dramatic irony|foreshadowing
We know the killer is in the closet, but the hero doesn't. This is|dramatic irony|verbal irony|situational irony|a flashback
A dove in a story often stands for|peace|anger|money|speed
Something that stands for a bigger idea is a|symbol|simile|setting|plot
"He met his Waterloo" refers to history to make a point. This is|an allusion|an idiom only|a simile|hyperbole
"She has the Midas touch" means|she succeeds at everything|she is cold|she steals gold|she is clumsy
"It's his Achilles' heel" means|his one weakness|his best skill|his injury|his shoe
"Opening Pandora's box" means|starting many troubles|getting a gift|finding treasure|keeping a secret
An idea that keeps coming back in a story is a|motif|climax|prologue|pun
"I used to be a banker, but I lost interest." This is a|pun|metaphor|symbol|flashback
A long comparison carried through a whole poem is|an extended metaphor|a couplet|a pun|an allusion`));
S('pers8','8','Persuasion and evidence',bank(`
"Four out of five dentists agree." What does this appeal to?|authority|fear|pity|humor
"Everyone is switching!" What technique is this?|bandwagon|testimonial|cause and effect|irony
"Don't let your family down." What does this appeal to?|emotion|statistics|logic|authority
A famous athlete sells cereal. What technique is this?|testimonial|bandwagon|statistics|counterclaim
Which is the strongest evidence that a park is popular?|a count of visitors each month|my friend likes it|it has nice trees|the sign says so
A claim is|a statement you try to prove|a kind of evidence|a question|a summary
A counterclaim is|the other side's argument|your best evidence|your conclusion|a repeated claim
Why mention a counterclaim?|to answer it and look fair|to fill space|to confuse readers|to change your mind
Which statement is a claim, not a fact?|Homework should be shorter.|School starts at 8:00.|The test has 20 questions.|Ohio has 88 counties.
Which source is most reliable for health facts?|a medical journal|an ad for vitamins|a random post|a movie
Loaded words are chosen to|stir up feelings|give exact numbers|define terms|be neutral
Bias means|leaning toward one side|being accurate|using numbers|being brief`));
S('read8','8','Reading 8',read(`
> For years the river was so polluted that it caught fire. The 1969 blaze on the Cuyahoga in Cleveland lasted less than half an hour, yet it became a national symbol. Within a few years, Congress passed the Clean Water Act. Today, more than seventy kinds of fish live there.
Why did a short fire matter so much?|it became a symbol that helped lead to new laws|it lasted for days|it burned the whole city|it killed all the fish
What does the last sentence show?|the river has recovered|fishing is illegal|the river still burns|laws do nothing
What is the author's purpose?|to show how a disaster led to change|to teach fishing|to blame Cleveland|to describe a boat trip
> "I'm not lost," my father said, passing the same red barn for the third time. My mother folded the map with great care and looked out the window at the red barn.
What is the irony?|he says he isn't lost, but he clearly is|the barn is red|the mother has a map|they are on vacation
What does the mother's silence suggest?|she knows and chooses not to argue|she is asleep|she agrees with him|she is lost too and scared
Which detail proves they are going in circles?|passing the same barn three times|the folded map|the window|the father's voice
> Memory is less like a video and more like a story we retell. Each time we recall an event, we rebuild it, and small changes slip in. This is why two honest witnesses can describe the same accident differently.
What comparison does the author reject?|memory as a video|memory as a story|witnesses as liars|accidents as memories
Why can honest witnesses disagree?|memories change as they are rebuilt|one is always lying|they saw different accidents|videos are blurry
What does "recall" mean here?|remember|cancel|return a product|repeat loudly
> The company's new policy was generous on paper: unlimited vacation. A year later, employees were taking fewer days off than before. With no set number, no one was sure how much was too much.
What is surprising about the result?|people took less time off|people took too much time|the policy was canceled|vacation got shorter by rule
Why did it happen?|no one knew what was acceptable|the company banned vacation|workers disliked travel|pay went down
What does "on paper" mean here?|in theory|in writing only|in a newspaper|on a list`));

/* ================= 9th ================= */
S('v9','9','Vocabulary 9',pairs(`
acquiesce = to accept without protest
alleviate = to make pain or trouble lighter
censure = harsh official criticism
cursory = quick and not thorough
debunk = to show that something is false
elusive = hard to find or catch
fortuitous = happening by lucky chance
incessant = never stopping
juxtapose = to place side by side for contrast
mitigate = to make less severe
nostalgia = a warm longing for the past
paradox = a statement that seems to contradict itself but may be true
rhetoric = the art of persuasive speaking and writing
superfluous = more than is needed
trepidation = fear about what may happen
vindicate = to clear of blame`));
S('punc9','9','Semicolons, colons, parallel form',bank(`
Which one is right?|I was tired; I went to bed.|I was tired; and went to bed.|I was; tired I went to bed.|I was tired: and I went to bed.
Which one is right?|Bring three things: a pen, paper, and lunch.|Bring: a pen, paper, and lunch.|Bring three things; a pen, paper, and lunch.|Bring three: things a pen, paper, and lunch.
Which one is right?|It rained; however, we played.|It rained, however, we played.|It rained however; we played.|It rained; however we, played.
A semicolon can join|two independent clauses|a word and a list|a subject and a verb|two adjectives
What comes before a colon that starts a list?|a complete sentence|a single verb|a comma|a preposition
Which one is parallel?|She likes hiking, swimming, and biking.|She likes hiking, to swim, and biking.|She likes to hike, swimming, and bikes.|She likes hikes, swimming, and to bike.
Which one is parallel?|He is smart, funny, and kind.|He is smart, funny, and has kindness.|He is smart, a comedian, and kind.|He is smart, funny, and being kind.
Which one is parallel?|not only fast but also cheap|not only fast but also it is cheap|not only is it fast but cheap also|not only fast but is cheap
A dash is often used to|mark a sudden break or emphasis|end a sentence|join two words into one|show possession
Which hyphen is right?|a well-known singer|a singer who is well-known-now|a well known-singer|a-well known singer
Which one is a comma splice?|The bus left, we ran after it.|The bus left, so we ran.|The bus left; we ran.|When the bus left, we ran.
Ellipses (...) in a quotation show that|words were left out|the speaker shouted|a list follows|the quote is over`));
S('poem9','9','Poetry and drama terms',bank(`
A group of lines in a poem is a|stanza|paragraph|chapter|scene
Two rhyming lines in a row are a|couplet|quatrain|sonnet|refrain
A four-line stanza is a|quatrain|couplet|haiku|sestet
A poem with no regular rhyme or rhythm is|free verse|a sonnet|a limerick|a ballad
A line that repeats through a poem is a|refrain|couplet|foot|title
When a line runs into the next with no pause, it is|enjambment|alliteration|a stanza|a rhyme
A character alone on stage speaking thoughts aloud gives a|soliloquy|dialogue|chorus|prologue
A comment to the audience that others on stage don't hear is an|aside|epilogue|allusion|act
"da-DUM da-DUM da-DUM" is which rhythm?|iambic|trochaic|free verse|dactylic
A Shakespearean sonnet has|14 lines|10 lines|12 lines|20 lines
A flaw that brings down a tragic hero is called|a tragic flaw|a subplot|comic relief|a chorus
Light moments in a serious play are|comic relief|tragic flaws|asides|stage directions
Repeated vowel sounds, as in "fleet feet sweep," are|assonance|onomatopoeia|enjambment|irony`));
S('arg9','9','Building an argument',bank(`
Which is a strong thesis?|Schools should teach budgeting because it prevents debt.|Budgeting is a topic.|This essay is about money.|Money is good and bad.
What should each body paragraph have?|one main point with support|every idea at once|only quotations|a new thesis
A sentence that introduces a paragraph's main idea is a|topic sentence|citation|hook only|counterclaim
What should follow a quotation?|an explanation of how it supports your point|another quotation that says about the same thing|the end of the essay|a new topic
Which transition adds a similar idea?|furthermore|nevertheless|in contrast|instead
Which transition shows a result?|consequently|similarly|for example|although
Which is relevant evidence that lunch is too short?|Students wait 15 minutes in line.|The cafeteria is blue.|Pizza is popular.|Lunch is at noon.
What makes a source credible?|the author's expertise and evidence|a modern website with bright pictures|many ads|strong opinions
Restating someone's idea in your own words is|paraphrasing|quoting|plagiarizing|citing
Using someone's words without credit is|plagiarism|paraphrase|summary|analysis
A good conclusion should|show why the argument matters|bring up a brand new topic to discuss|repeat the first line exactly|apologize
What do you do with a counterargument?|admit it, then answer it|ignore it so no one notices|repeat it twice|agree and stop`));
S('read9','9','Reading 9',read(`
> We like to say that the inventor works alone. The light bulb tells another story. Before Edison, more than twenty inventors had built some version of it. What Edison's team added was a filament that lasted and a system to deliver power. Invention, it turns out, is often the last step of a long relay.
What belief is the author challenging?|that inventors work alone|that light bulbs were ever useful|that bulbs are useful|that teams fail
What does the relay comparison suggest?|progress is passed from person to person|inventors compete to finish before each other|speed matters most|only the last runner counts
What did Edison's team contribute?|a lasting filament and a power system|the very first working idea for a light bulb|the relay race|electricity itself
> My grandmother kept the plastic on the good sofa for thirty years. We were never told what occasion it was waiting for. After the funeral, my aunt peeled the plastic back, and we all sat down on the bright, untouched blue.
What does the sofa symbolize?|life or joy put off for later|the family's great wealth and pride|bad taste|a love of blue
What is the tone of the ending?|bittersweet|comic|furious|indifferent
What theme does the passage suggest?|don't wait forever to use what matters|good furniture should always be kept covered|families argue|blue is best
> The study found that students who took notes by hand remembered concepts better than those who typed. The researchers suspected a reason: typists wrote down nearly every word, while hand writers had to choose what mattered.
What explains the result, according to the researchers?|writing by hand forces you to select ideas|typing is slower, so students miss the lecture|hand writers studied longer|laptops are distracting games
What is the independent variable?|how notes were taken|how much students remembered later|the number of words|the researchers
Which finding would weaken the explanation?|typists who summarized did just as poorly|hand writers in the study preferred using pens|typing is popular|the class was large
> The mayor called the vote "a victory for every citizen." Turnout had been eleven percent.
What effect does the second sentence have?|it undercuts the mayor's claim|it gives evidence for the mayor's claim|it changes the subject|it explains the vote
What is the author's attitude toward the mayor's statement?|doubtful|admiring|confused|grateful
What makes this passage effective?|a plain fact placed right after a grand claim|a long and emotional description of the voters|a rhyme|a personal story`));

/* ================= 10th ================= */
S('v10','10','Vocabulary 10',pairs(`
abstain = to choose not to do or vote
anomaly = something that doesn't fit the pattern
capricious = changing suddenly for no reason
conjecture = a guess based on little evidence
deride = to mock
enigma = a puzzle or mystery
exacerbate = to make worse
indifferent = having no interest or concern
innate = present from birth
lucid = clear and easy to understand
nuance = a small, subtle difference
pervasive = spread through every part
prudent = wise and careful about the future
reticent = not willing to speak freely
squander = to waste foolishly
vehement = showing strong feeling`));
S('use10','10','Who, whom, and agreement',bank(`
___ did you invite?|Whom|Who|Whose|Who's
___ is at the door?|Who|Whom|Whose|Whomever
The man ___ called left no name.|who|whom|which|whose
To ___ should I address this?|whom|who|whose|which
The list of names ___ on the desk.|is|are|were|have been
Neither the players nor the coach ___ happy.|was|were|are|have been
Everyone in the seats ___ standing.|is|are|were|have been
The news ___ good today.|is|are|were|have been
Mathematics ___ my favorite subject.|is|are|were|have been
There ___ three reasons for this.|are|is|was|has been
One of my friends ___ in Toledo.|lives|live|living|have lived
I feel ___ about the mistake.|bad|badly|worsely|baddest
She plays the piano ___.|well|good|goodly|best of
There are ___ cars on the road today.|fewer|less|lesser|least
Please ___ the book on the table.|lay|lie|laid|lain
I'm going to ___ down for a nap.|lie|lay|laid|lain`));
S('rhet10','10','Rhetorical appeals and devices',bank(`
"As a surgeon of thirty years, I can tell you..." Which appeal?|ethos|pathos|logos|irony
"Imagine your own child going hungry." Which appeal?|pathos|ethos|logos|satire
"Crashes fell 40% after the law passed." Which appeal?|logos|pathos|ethos|allusion
"I have a dream" repeated at the start of sentences is|anaphora|antithesis|irony|a pun
"It was the best of times, it was the worst of times" uses|antithesis|onomatopoeia|understatement|a pun
"Are we going to stand by and do nothing?" This is a|rhetorical question|counterclaim|statistic|definition
Calling a hurricane "a bit breezy" is|understatement|hyperbole|allusion|analogy
"A school without art is like a body without a heart." This is|an analogy|a statistic|an anecdote|a paradox
A short personal story used to make a point is an|anecdote|analogy|allusion|appendix
Using humor to criticize society is|satire|pathos|diction|syntax
An author's choice of words is|diction|syntax|tone|theme
The way words are arranged in sentences is|syntax|diction|connotation|imagery
Tone is the author's|attitude toward the subject|main argument|audience|evidence`));
S('fall10','10','Spot the fallacy',bank(`
"If we allow one late pass, soon no one will come on time." This is|slippery slope|ad hominem|bandwagon|circular reasoning
"You can't trust his plan. He failed gym." This is|ad hominem|slippery slope|false cause|bandwagon
"Everyone else has one, so I should too." This is|bandwagon|ad hominem|straw man|false dilemma
"Either you love this song or you hate music." This is|false dilemma|straw man|false cause|ad hominem
"I wore red socks and we won, so the socks did it." This is|false cause|circular reasoning|slippery slope|bandwagon
"I met two rude tourists. Tourists are rude." This is|hasty generalization|false dilemma|ad hominem|circular reasoning
"He's the best because no one is better." This is|circular reasoning|hasty generalization|bandwagon|straw man
"She wants fewer tests, so she wants kids to learn nothing." This is|a straw man|a false cause|bandwagon|circular reasoning
"Why worry about litter when there are wars?" This is|a red herring|a slippery slope|a hasty generalization|circular reasoning
"My favorite actor says this medicine works." This is|a weak appeal to authority|a straw man|a false dilemma|circular reasoning
A fallacy is|an error in reasoning|a false fact|an opinion|a type of evidence
Which claim avoids a fallacy?|Sales rose 5%, though we can't be sure why.|Sales rose, so the ad worked.|Everyone buys it.|Only fools disagree.`));
S('read10','10','Reading 10',read(`
> A paper map asks something of you. You must turn it, find yourself, and hold the whole region in mind. A phone asks only that you obey. We arrive sooner now, and we know less about where we have been.
What is the author's main claim?|convenience has cost us understanding of place|phones give worse directions than paper maps do|maps are easy|travel should be slower
What does "a phone asks only that you obey" imply?|we follow without thinking|phones are rude to their owners|maps give orders|drivers break laws
What is the tone?|thoughtful and a little regretful|excited and full of hope for technology|furious|technical
> The general's letters home never mentioned fear. They mentioned the food, the mud, and the price of boots. Only in the margins, where he thought no one would look, had he drawn the same small house again and again.
What do the drawings reveal?|his longing for home|his secret plan of attack|his skill as an architect|his boredom with food
How does the author develop the general's character?|by contrasting what he writes with what he draws|by quoting the soldiers and friends who knew him best|by listing his battles|by describing his face
What does "margins" suggest here?|what is hidden at the edges of what he says|the disputed borders between two warring countries|small profits|the end of the war
> When the price of a painkiller drug doubled, the company pointed to the cost of research. Records later showed the drug had been discovered at a public university, decades earlier, with public money.
What does the second sentence do?|gives evidence against the company's explanation|explains why the company needed to raise its price|changes topics|praises the university
What can you infer the author believes?|the price increase was not justified by research costs|public universities should stop doing drug research at all|universities overcharge|drugs should be banned
Which word best describes the author's approach?|letting facts make the criticism|calling the company insulting names|joking|storytelling
> "Not all those who are quiet have nothing to say," my teacher told the class, looking at no one in particular. I felt my ears go hot.
Why do the narrator's ears go hot?|the narrator knows the comment is about them|the narrator is angry at being yelled at in class|the teacher is yelling|the narrator is sick
What does "looking at no one in particular" suggest?|the teacher is being tactful|the teacher has lost track of the lesson|the class is empty|the teacher can't see
What is implied about the narrator?|they are quiet but have ideas|they talk too much during lessons|they dislike school|they are the teacher's child`));

/* ================= 11th ================= */
S('v11','11','Vocabulary 11',pairs(`
aberration = a departure from what is normal
ascetic = living with strict self-denial
bolster = to support or strengthen
capitulate = to give in; surrender
dogmatic = stating opinions as if they were facts
ephemeral = lasting a very short time
garrulous = talking too much about small things
hackneyed = overused and stale
impetuous = acting quickly without thought
magnanimous = generous and forgiving
obstinate = stubbornly refusing to change
placate = to calm someone's anger
precarious = dangerously unstable
spurious = false; not genuine
taciturn = saying very little by nature
ubiquitous = seeming to be everywhere`));
S('style11','11','Clear, concise writing',bank(`
Cut the clutter: "at this point in time"|now|at the present moment|during this time period|as of this point
Cut the clutter: "in the event that"|if|in case of the event|should the event occur that|whenever it is that
Cut the clutter: "a large number of"|many|a big number of|a numerous amount of|a great many number of
Which one is most concise?|She left early.|She made an early departure.|It was she who left early.|Her leaving was early.
Which phrase is redundant?|free gift|birthday gift|small gift|kind gift
Which phrase is redundant?|end result|good result|test result|final score
Which phrase is not redundant?|sharp knife|completely unanimous|past history|added bonus
Which verb is strongest?|sprinted|went fast|moved quickly|was running
Which sentence avoids a buried verb?|They decided to act.|They made a decision to act.|A decision was made.|There was a decision.
Which sentence is the most specific?|The hail dented forty cars.|The weather did damage.|Bad things happened.|The storm was very bad.
What is wrong with "The reason is because..."?|it is redundant|it is too short|it lacks a verb|it needs a comma
Why vary sentence length?|to control rhythm and emphasis|to reach a word count|to confuse readers|because short ones are wrong
Which opening should you cut?|It is important to note that|However,|In 1920,|After the vote,`));
S('amlit11','11','American literature',bank(`
Who wrote "The Great Gatsby"?|F. Scott Fitzgerald|Ernest Hemingway|John Steinbeck|William Faulkner
Who wrote "To Kill a Mockingbird"?|Harper Lee|Toni Morrison|Flannery O'Connor|Willa Cather
Who wrote "The Grapes of Wrath"?|John Steinbeck|Mark Twain|Jack London|F. Scott Fitzgerald
Who wrote "Adventures of Huckleberry Finn"?|Mark Twain|Nathaniel Hawthorne|Herman Melville|Henry James
Who wrote "The Scarlet Letter"?|Nathaniel Hawthorne|Edgar Allan Poe|Mark Twain|Washington Irving
Who wrote "The Raven"?|Edgar Allan Poe|Walt Whitman|Robert Frost|Emily Dickinson
Who wrote "The Road Not Taken"?|Robert Frost|Langston Hughes|Walt Whitman|Carl Sandburg
Who wrote "A Raisin in the Sun"?|Lorraine Hansberry|Arthur Miller|Tennessee Williams|August Wilson
Who wrote "Their Eyes Were Watching God"?|Zora Neale Hurston|Maya Angelou|Alice Walker|Gwendolyn Brooks
Who wrote "The Crucible"?|Arthur Miller|Eugene O'Neill|Thornton Wilder|Tennessee Williams
"The Crucible" uses the Salem witch trials to comment on|McCarthyism|the Civil War|the Great Depression|slavery
The green light in "The Great Gatsby" stands for|Gatsby's hopes and longing|money he owes|a traffic signal|jealousy of Tom's car
Which movement included Langston Hughes and Zora Neale Hurston?|the Harlem Renaissance|Transcendentalism|the Beat Generation|Puritanism
Emerson and Thoreau are linked to which movement?|Transcendentalism|Realism|the Harlem Renaissance|Modernism
Who wrote the long poem "Song of Myself"?|Walt Whitman|Emily Dickinson|Robert Frost|T. S. Eliot`));
S('src11','11','Sources and synthesis',bank(`
A diary written during a war is a|primary source|secondary source|encyclopedia|review
A textbook chapter about that war is a|secondary source|primary source|raw source|diary
Combining ideas from several sources into your own point is|synthesis|summary|quotation|bias
Two articles disagree. What should you do first?|check each one's evidence|trust whichever one is longer|ignore both|average them
"Correlation" means two things|move together|cause each other|are identical|are unrelated
Ice cream sales and drownings both rise in summer. What is the likely link?|hot weather affects both|eating ice cream causes drowning|drowning sells ice cream|there is no pattern at all
Who funded a study matters because|money can create bias|it changes how the math works|it is always free|it proves the result
A peer-reviewed article has been|checked by other experts|written by students|posted by friends|approved by voters
Which quotation is introduced well?|Lee argues that "courage" means acting anyway.|"Courage." Lee.|Lee, "courage" the.|"Courage" is a quote.
What does [sic] after a quoted word mean?|the error is in the original|the word is Latin|the quote is over|the writer is unsure
What do square brackets in a quotation show?|a word the writer added or changed|words left out|emphasis|the source's name
An annotated bibliography adds what to each source?|a short summary or evaluation|a photo of the author's desk or home|a full copy|a grade`));
S('read11','11','Reading 11',read(`
> It is tempting to treat history as a courtroom and ourselves as the judge. The verdicts come easily. But the dead cannot be cross-examined, and we, who sentence them, are leaving our own evidence behind for judges not yet born.
What is the author warning against?|judging the past with easy certainty|studying history without going to court|trusting courts|leaving evidence
What does "judges not yet born" refer to?|future generations|lawyers now in training|unborn criminals|historians of today
What device organizes the passage?|an extended metaphor|a list of historical facts|a flashback|a dialogue
> The committee praised the proposal's "boldness," its "ambition," and its "refusal to be constrained by precedent," and then, by a vote of nine to nothing, declined to fund it.
What is ironic here?|the praise hides a total rejection|the committee could not reach a decision|the plan was cheap|the committee was silent
How should the quoted phrases be read?|as polite ways to call it unrealistic|as sincere support for a promising idea|as insults to the reader|as the proposal's title
What does the vote count emphasize?|how complete the rejection was|how divided the committee members were|how large the plan was|how long it took
> Early critics dismissed the photographs as mere records, made by a machine and not an artist. By that reasoning, a piano sonata is made by a piano.
How does the author answer the critics?|with an analogy that exposes weak logic|with statistics about how many people own cameras|by agreeing|by quoting an artist
What assumption do the critics make?|using a machine removes the artist|all good art must be made with a machine|records are art|sonatas are easy
What does "mere" tell you about the critics' view?|they thought photographs were lesser|they admired photographs more than paintings|they were confused|they made photographs
> Between 1950 and 2000, the average new American home more than doubled in size while the average household shrank. We built more rooms for fewer people, and then rented storage units for what would not fit.
What contradiction does the author point out?|more space, yet still not enough|fewer homes built for many more people|small homes, large families|cheaper houses, higher rent
What is the author implying?|we fill whatever space we have|renting storage is usually a bargain|families are growing|homes are too small
What role do the dates play?|they show the trend is real and measurable|they set the scene for a story about one family|they confuse the reader|they introduce a character`));

/* ================= 12th ================= */
S('v12','12','Vocabulary 12',pairs(`
abstruse = hard to understand
assiduous = hardworking and steady
bombastic = using grand words with little meaning
circumspect = careful to consider every risk
didactic = meant to teach, often too much so
equanimity = calmness under pressure
esoteric = understood by only a few
fastidious = very hard to please; fussy
iconoclast = a person who attacks accepted beliefs
insidious = harmful in a slow, hidden way
mundane = ordinary and everyday
parsimonious = extremely unwilling to spend
quixotic = idealistic but not practical
recalcitrant = stubbornly resisting authority
soporific = causing sleep
venerate = to regard with deep respect`));
S('use12','12','Advanced usage',bank(`
The committee insisted that he ___ present.|be|is|was|will be
I would have gone if I ___ known.|had|would have|have|has
Which word means "to make something happen"?|effect|affect|infect|defect
Her remarks ___ his argument. (went well with)|complemented|complimented|completed to|complicated
The ___ reason we left was the noise.|principal|principle|principled|princely
He was honest as a matter of ___.|principle|principal|principles'|princeps
Which is correct?|The data suggest a trend.|The datas suggest a trend.|The data suggests' a trend.|The datum suggest a trend.
"e.g." means|for example|that is|and so on|compare
"i.e." means|that is|for example|and others|see above
Which is correct?|different from|different then|different as|differently of
Which is correct?|I couldn't care less.|I could care less.|I could careless.|I couldn't care fewer.
Which is correct?|for all intents and purposes|for all intensive purposes|for all intent purposes|for intensive purposes
Which is correct?|It piqued my interest.|It peaked my interest.|It peeked my interest.|It picked my interest.
Which is correct?|She has free rein.|She has free reign.|She has free rain.|She has freed rein.
Which is correct?|He should have called.|He should of called.|He should've of called.|He should had called.`));
S('wlit12','12','British and world literature',bank(`
Who wrote "Hamlet"?|William Shakespeare|Christopher Marlowe|John Milton|Ben Jonson
Who wrote "Pride and Prejudice"?|Jane Austen|Charlotte Brontë|George Eliot|Mary Shelley
Who wrote "Frankenstein"?|Mary Shelley|Bram Stoker|Emily Brontë|Percy Shelley
Who wrote "1984"?|George Orwell|Aldous Huxley|Ray Bradbury|H. G. Wells
Who wrote "Things Fall Apart"?|Chinua Achebe|Wole Soyinka|Chimamanda Ngozi Adichie|Ngũgĩ wa Thiong'o
Who wrote "The Odyssey"?|Homer|Virgil|Sophocles|Ovid
Who wrote "Oedipus Rex"?|Sophocles|Homer|Aristotle|Euripides
Who wrote "The Divine Comedy"?|Dante|Petrarch|Boccaccio|Virgil
Who wrote "Don Quixote"?|Miguel de Cervantes|Gabriel García Márquez|Lope de Vega|Jorge Luis Borges
Who wrote "The Canterbury Tales"?|Geoffrey Chaucer|William Shakespeare|John Donne|Edmund Spenser
Who wrote "Great Expectations"?|Charles Dickens|Thomas Hardy|Oscar Wilde|Jane Austen
Who wrote "Crime and Punishment"?|Fyodor Dostoevsky|Leo Tolstoy|Anton Chekhov|Nikolai Gogol
Who wrote "War and Peace"?|Leo Tolstoy|Fyodor Dostoevsky|Ivan Turgenev|Boris Pasternak
"To be, or not to be" comes from|Hamlet|Macbeth|Othello|King Lear
In "Macbeth," what is Macbeth's main flaw?|ambition|laziness|greed for food|shyness
A very controlled, unhappy society presented as perfect is a|dystopia|epic|satire|pastoral
Magical events told as ordinary life is called|magical realism|science fiction|Gothic horror|satire`));
S('res12','12','Research and citing sources',bank(`
In MLA style, what goes in the parentheses after a quote from a book?|author and page number|title and year|publisher and city|author and year only
In APA style, what goes in the parentheses for a paraphrase?|author and year|author and page only|title and page|publisher
MLA calls its source list|Works Cited|References|Bibliography Notes|Index
APA calls its source list|References|Works Cited|Footnotes|Sources Used
Which one needs a citation?|a statistic from a report|your own opinion|common knowledge|your own survey idea
Which one is common knowledge?|Paris is the capital of France.|40% of teens skip breakfast.|One critic's opinion|A study's results
A good research question is|focused and open to debate|answered by one word|as broad as possible|already settled
Which question is too broad?|What is wrong with society?|How did the 1918 flu change Ohio schools?|Do later start times raise attendance?|Why did this mill close in 1985?
"et al." in a citation means|and others|and also|the end|edited by
Long quotations are set off as|block quotations|footnotes|titles|captions
An abstract is|a short summary of a paper|a list of sources|the title page|the conclusion
Putting "climate AND Ohio" in a search gives|results with both terms|results with either term|results with neither|only maps`));
S('read12','12','Reading 12',read(`
> Expertise has a peculiar cost: it hides its own steps. The master can no longer say how she knows; she simply sees. This is why the best player is so often a poor coach, and why the struggling student may explain a problem to a classmate better than the professor can.
What is the "peculiar cost" of expertise?|experts lose sight of the steps they take|experts must spend a lot of money on training|experts are paid less|experts dislike teaching
Why might a struggling student explain better?|the steps are still visible to them|they know more about it than the professor|they talk longer|professors are unkind
What kind of reasoning does the author use?|a general claim supported by examples|a personal attack on bad teachers and coaches|a chronological story|a formal proof
> The museum's label described the mask as "acquired in 1897." It did not say from whom, or how, or whether anyone had been asked. Passive verbs are the curators' oldest friends.
What is the author criticizing?|vague wording that hides how objects were taken|labels that use poor grammar and are hard to read|ugly masks|museum prices
What does the last sentence suggest?|passive voice can hide responsibility|curators enjoy studying old-fashioned grammar|labels should be longer|verbs are friendly
What is the tone?|dry and critical|warm and full of admiration|playful and warm|neutral
> Free will, one philosopher joked, is something we have no choice but to believe in.
What makes this a paradox?|it says we are forced to believe we are free|it says philosophers are never allowed to tell jokes|it defines will|it proves freedom
What does the joke suggest?|belief in freedom may be unavoidable, true or not|philosophers have finally proved that everyone is free|choice is easy|free will is a law
Which reader would find it funniest?|someone who notices the contradiction|someone who already agrees with everything|someone who skips the word "but"|someone who dislikes logic
> The bridge failed not in a storm but on a mild Tuesday, under ordinary traffic. Investigators traced the collapse to a single plate, designed at half the needed thickness forty years before. Nothing had gone wrong that day. Everything had gone wrong long ago.
What is the main idea?|disasters can begin long before they appear|bridges should never be used during heavy storms|traffic is dangerous|Tuesday is unlucky
Why does the author stress the mild weather?|to rule out an obvious cause|to create a cheerful mood for readers|to describe the season|to blame the drivers
What is the effect of the last two sentences?|contrast that shifts blame to the past|a summary of how much traffic crossed that day|a call to action|a joke`));

const by=p=>SK.filter(s=>s.id.startsWith('x_'+p)).map(s=>s.id),M=(id,n,gl,gr,ids)=>({id,n,gl,gr,ids});
const MODULES=[
M('xvoc','Vocabulary','A–Z','4th–12th',by('v').filter(x=>/^x_v\d/.test(x))),
M('xroot','Word Parts & Roots','bio-','4th–8th',['x_aff4','x_root5','x_root6','x_root7','x_root8']),
M('xgram','Grammar & Usage','✎','4th–12th',['x_conf4','x_sent4','x_verb5','x_pron6','x_stype6','x_phr7','x_voice8','x_use10','x_use12']),
M('xpunc','Punctuation','; :','5th–9th',['x_punc5','x_punc9']),
M('xfig','Figurative Language','🎭','4th–8th',['x_fig4','x_fig6','x_tone7','x_irony8']),
M('xlit','Stories & Literature','📚','7th–12th',['x_story7','x_poem9','x_amlit11','x_wlit12']),
M('xarg','Arguments & Writing','💬','5th–12th',['x_struct5','x_pers8','x_arg9','x_rhet10','x_fall10','x_style11','x_src11','x_res12']),
M('xread','Reading','📖','4th–12th',by('read'))];
return{SK,MODULES};
};
