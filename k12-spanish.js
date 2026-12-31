/* Español, grades 4 to 12, for Brain Climb. Plain browser script. window.makeSpanishHS({pick,shuffle}) returns {topics, SK, MODULES}.
   topics: word lists that use the app's teach-first cards. Everything else is grammar that builds itself from a small verb engine, or a bank
   of fill-ins:  sentence with ___ | right | wrong | wrong | wrong | English hint */
window.makeSpanishHS=function(H){
const {pick,shuffle}=H;
const hint=t=>`<div class="hintline">${t}</div>`,big=t=>`<div class="wordbig">${t}</div>`;
const rows=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const uniq=a=>[...new Set(a)];
const Q=(q,a,w,o={})=>({q,a,opts:shuffle([a,...uniq(w).filter(x=>x!==a).slice(0,3)]),say:o.say||'',vis:o.vis||'',es:o.es||undefined,esAfter:o.after||undefined});
const fill=(s,eng)=>{const L=rows(s).map(x=>x.split('|').map(y=>y.trim()));return()=>{const [q,a,b,c,d,en]=pick(L);return Q(q,a,[b,c,d],{vis:en?hint(en):'',after:eng?undefined:q.includes('___')?q.replace('___',a).replace(/ \(.*?\)/g,''):a})}};
const sents=s=>{const L=rows(s).map(x=>x.split('=').map(y=>y.trim()));return()=>{const [es,en]=pick(L),o=i=>shuffle(L.filter(x=>x[0]!==es)).slice(0,3).map(x=>x[i]);
  return Math.random()<.5?Q('What does it mean?',en,o(1),{vis:big(es),es}):Q('How do you say it in Spanish?',es,o(0),{vis:big(en),after:es})}};

/* ---------- verb engine: order is yo, tú, él/ella, nosotros, ellos ---------- */
const WHO=[['yo',0],['tú',1],['él',2],['ella',2],['usted',2],['nosotros',3],['ellos',4],['ustedes',4]];
const END={pres:{ar:['o','as','a','amos','an'],er:['o','es','e','emos','en'],ir:['o','es','e','imos','en']},
 pret:{ar:['é','aste','ó','amos','aron'],er:['í','iste','ió','imos','ieron'],ir:['í','iste','ió','imos','ieron']},
 imp:{ar:['aba','abas','aba','ábamos','aban'],er:['ía','ías','ía','íamos','ían'],ir:['ía','ías','ía','íamos','ían']},
 fut:['é','ás','á','emos','án'],cond:['ía','ías','ía','íamos','ían'],
 sub:{ar:['e','es','e','emos','en'],er:['a','as','a','amos','an'],ir:['a','as','a','amos','an']}};
const kind=v=>v.slice(-2),stem=v=>v.slice(0,-2);
const reg=(v,t)=>t==='fut'||t==='cond'?END[t].map(e=>v+e):END[t][kind(v)].map(e=>stem(v)+e);
const IRR={
 pres:{ser:'soy eres es somos son',estar:'estoy estás está estamos están',ir:'voy vas va vamos van',tener:'tengo tienes tiene tenemos tienen',hacer:'hago haces hace hacemos hacen',poder:'puedo puedes puede podemos pueden',querer:'quiero quieres quiere queremos quieren',
  pensar:'pienso piensas piensa pensamos piensan',empezar:'empiezo empiezas empieza empezamos empiezan',dormir:'duermo duermes duerme dormimos duermen',volver:'vuelvo vuelves vuelve volvemos vuelven',almorzar:'almuerzo almuerzas almuerza almorzamos almuerzan',pedir:'pido pides pide pedimos piden',servir:'sirvo sirves sirve servimos sirven',jugar:'juego juegas juega jugamos juegan',entender:'entiendo entiendes entiende entendemos entienden',
  salir:'salgo sales sale salimos salen',poner:'pongo pones pone ponemos ponen',decir:'digo dices dice decimos dicen',traer:'traigo traes trae traemos traen',conocer:'conozco conoces conoce conocemos conocen',saber:'sé sabes sabe sabemos saben',ver:'veo ves ve vemos ven',dar:'doy das da damos dan',venir:'vengo vienes viene venimos vienen'},
 pret:{ser:'fui fuiste fue fuimos fueron',ir:'fui fuiste fue fuimos fueron',tener:'tuve tuviste tuvo tuvimos tuvieron',estar:'estuve estuviste estuvo estuvimos estuvieron',hacer:'hice hiciste hizo hicimos hicieron',decir:'dije dijiste dijo dijimos dijeron',poder:'pude pudiste pudo pudimos pudieron',poner:'puse pusiste puso pusimos pusieron',querer:'quise quisiste quiso quisimos quisieron',venir:'vine viniste vino vinimos vinieron',traer:'traje trajiste trajo trajimos trajeron',dar:'di diste dio dimos dieron',saber:'supe supiste supo supimos supieron',ver:'vi viste vio vimos vieron',
  llegar:'llegué llegaste llegó llegamos llegaron',buscar:'busqué buscaste buscó buscamos buscaron',empezar:'empecé empezaste empezó empezamos empezaron',leer:'leí leíste leyó leímos leyeron',pedir:'pedí pediste pidió pedimos pidieron',dormir:'dormí dormiste durmió dormimos durmieron'},
 imp:{ser:'era eras era éramos eran',ir:'iba ibas iba íbamos iban',ver:'veía veías veía veíamos veían'},
 stemF:{tener:'tendr',poder:'podr',hacer:'har',decir:'dir',salir:'saldr',venir:'vendr',poner:'pondr',saber:'sabr',querer:'querr'},
 sub:{ser:'sea seas sea seamos sean',estar:'esté estés esté estemos estén',ir:'vaya vayas vaya vayamos vayan',tener:'tenga tengas tenga tengamos tengan',hacer:'haga hagas haga hagamos hagan',poder:'pueda puedas pueda podamos puedan',decir:'diga digas diga digamos digan',venir:'venga vengas venga vengamos vengan',saber:'sepa sepas sepa sepamos sepan',dar:'dé des dé demos den',llegar:'llegue llegues llegue lleguemos lleguen',dormir:'duerma duermas duerma durmamos duerman',salir:'salga salgas salga salgamos salgan'}};
const conj=(v,t)=>{if((t==='fut'||t==='cond')&&IRR.stemF[v])return END[t].map(e=>IRR.stemF[v]+e);const x=IRR[t]&&IRR[t][v];return x?x.split(' '):reg(v,t)};
/* past subjunctive comes from the ellos preterite: hablaron, hablara */
const psub=v=>{const s=conj(v,'pret')[4].slice(0,-3);const acc=s.replace(/([aeé])$/,m=>({a:'á',e:'é',é:'é'}[m]));return[s+'ra',s+'ras',s+'ra',acc+'ramos',s+'ran']};
const form=(v,t)=>t==='psub'?psub(v):conj(v,t);
/* verb = English = something to follow it */
const VB={};rows(`
hablar=to speak=español
trabajar=to work=mucho
estudiar=to study=para el examen
caminar=to walk=al parque
cocinar=to cook=la cena
escuchar=to listen to=música
comprar=to buy=pan
bailar=to dance=en la fiesta
comer=to eat=con la familia
beber=to drink=agua
correr=to run=en el parque
aprender=to learn=inglés
vender=to sell=la casa
vivir=to live=en Ohio
escribir=to write=una carta
abrir=to open=la puerta
recibir=to receive=un regalo
subir=to go up=la escalera
ser=to be (who, what)=amable
estar=to be (how, where)=en casa
ir=to go=a la escuela
tener=to have=un perro
hacer=to do or make=la tarea
poder=to be able to=nadar
querer=to want=más tiempo
pensar=to think=en el futuro
empezar=to start=temprano
dormir=to sleep=ocho horas
volver=to return=a casa
almorzar=to have lunch=a las doce
pedir=to ask for=la cuenta
servir=to serve=la comida
jugar=to play=al fútbol
entender=to understand=la pregunta
salir=to go out=con amigos
poner=to put=la mesa
decir=to say=la verdad
traer=to bring=el postre
conocer=to know (a person)=a Marta
saber=to know (a fact)=la respuesta
ver=to see=una película
dar=to give=las gracias
venir=to come=a la fiesta
llegar=to arrive=tarde
buscar=to look for=las llaves
leer=to read=el periódico`).forEach(x=>{const [v,en,t]=x.split('=');VB[v]={en,t}});
const NAME={pres:'present',pret:'preterite (finished past)',imp:'imperfect (used to, was)',fut:'future (will)',cond:'conditional (would)',sub:'present subjunctive',psub:'past subjunctive'};
const verbs=(list,t,others,lead)=>{const V=list.split(' ');return()=>{const v=pick(V),[p,i]=pick(WHO),F=form(v,t),a=F[i],L=lead?pick(lead)+' ':'';
  const w=[...shuffle(others.map(o=>form(v,o)[i])),...shuffle(F)];const q=`${L}${p} ___ ${VB[v].t}`;
  return Q(q[0].toUpperCase()+q.slice(1),a,w,{vis:hint(`${v}: ${VB[v].en} · ${NAME[t]}`),after:`${L}${p} ${a} ${VB[v].t}`})}};
const SK=[],S=(id,g,n,f)=>SK.push({id:'y_'+id,g,n,f});

/* ---------- 4th ---------- */
const topics={};const T=(id,g,n,s)=>{topics[id]={name:n,icon:'',words:rows(s).map(x=>{const [es,en]=x.split('=').map(y=>y.trim());return{en,es,hint:'',img:'',alt:[]}})};SK.push({id:'s_'+id,g,n,topic:id})};
T('school4','4','At school',`
la escuela=the school
el libro=the book
el lápiz=the pencil
el cuaderno=the notebook
la maestra=the teacher
la clase=the class
la tarea=the homework
el recreo=recess
la pregunta=the question
la respuesta=the answer
el examen=the test
la biblioteca=the library`);
T('town4','4','Around town',`
la tienda=the store
el mercado=the market
el banco=the bank
el parque=the park
la calle=the street
el hospital=the hospital
el cine=the movie theater
la iglesia=the church
el restaurante=the restaurant
el museo=the museum
la farmacia=the pharmacy
la esquina=the corner`);
S('pres4','4','Present tense: regular verbs',verbs('hablar trabajar estudiar caminar cocinar escuchar comprar bailar comer beber correr aprender vender vivir escribir abrir recibir subir','pres',['pret'],0));
S('adj4','4','Adjectives that match',fill(`
La casa es ___.|blanca|blanco|blancas|blancos|The house is white.
Los perros son ___.|pequeños|pequeñas|pequeño|pequeña|The dogs are small.
Mi hermana es ___.|alta|alto|altos|altas|My sister is tall.
Las flores son ___.|rojas|rojos|roja|rojo|The flowers are red.
El niño está ___.|cansado|cansada|cansados|cansadas|The boy is tired.
Unas camisas ___.|nuevas|nuevos|nueva|nuevo|Some new shirts.
El libro es ___.|interesante|interesantes|interesanta|interesanto|The book is interesting.
Mis amigos son ___.|simpáticos|simpáticas|simpático|simpática|My friends are nice.
La sopa está ___.|caliente|calientes|calienta|caliento|The soup is hot.
Tengo dos gatos ___.|negros|negro|negras|negra|I have two black cats.
Es una pregunta ___.|difícil|difíciles|difícila|difícilo|It's a hard question.
Los exámenes son ___.|fáciles|fácil|fácilas|fácilos|The tests are easy.`));
S('gust4','4','Me gusta, me gustan',fill(`
Me ___ el chocolate.|gusta|gustan|gusto|gustas|I like chocolate.
Me ___ los perros.|gustan|gusta|gusto|gustamos|I like dogs.
¿Te ___ bailar?|gusta|gustan|gustas|gusto|Do you like to dance?
A Leo le ___ las manzanas.|gustan|gusta|gusto|gustas|Leo likes apples.
A nosotros nos ___ la música.|gusta|gustan|gustamos|gusto|We like the music.
A mí ___ gusta leer.|me|te|le|yo|I like to read.
A ti ___ gustan los gatos.|te|me|tú|le|You like cats.
A Ana ___ gusta el helado.|le|la|me|se|Ana likes ice cream.
A mis padres ___ gusta el café.|les|le|los|nos|My parents like coffee.
A nosotros ___ gustan las películas.|nos|les|me|nosotros|We like movies.
No ___ gusta la lluvia. (I)|me|yo|mi|te|I don't like the rain.
Me ___ correr y nadar.|gusta|gustan|gusto|gustar|I like to run and swim.`));
S('sent4','4','Sentences 4',sents(`
Voy a la biblioteca con mi hermana.=I'm going to the library with my sister.
La tienda está cerca del parque.=The store is near the park.
Tengo mucha tarea hoy.=I have a lot of homework today.
Mi maestra es muy simpática.=My teacher is very nice.
¿Dónde está el museo?=Where is the museum?
Necesito un lápiz y un cuaderno.=I need a pencil and a notebook.
Comemos juntos los domingos.=We eat together on Sundays.
Hace frío en el invierno.=It is cold in the winter.
Mis abuelos viven en otra ciudad.=My grandparents live in another city.
El perro duerme debajo de la mesa.=The dog sleeps under the table.`));

/* ---------- 5th ---------- */
T('hobby5','5','Sports and hobbies',`
nadar=to swim
dibujar=to draw
cantar=to sing
pintar=to paint
montar en bicicleta=to ride a bike
tocar la guitarra=to play the guitar
el partido=the game (match)
el equipo=the team
ganar=to win
perder=to lose
la pelota=the ball
los videojuegos=video games`);
T('rest5','5','At a restaurant',`
el menú=the menu
la cuenta=the bill
el mesero=the waiter
la bebida=the drink
el postre=the dessert
el almuerzo=lunch
la cena=dinner
el desayuno=breakfast
la cuchara=the spoon
el tenedor=the fork
el cuchillo=the knife
delicioso=delicious`);
S('stem5','5','Stem-changing verbs',verbs('poder querer pensar empezar dormir volver almorzar pedir servir jugar entender','pres',['pret'],0));
S('ira5','5','Going to: ir a',fill(`
Yo ___ a estudiar.|voy|vas|va|vamos|I'm going to study.
¿Tú ___ a comer?|vas|voy|va|van|Are you going to eat?
Ella ___ a cantar.|va|vas|van|voy|She is going to sing.
Nosotros ___ a jugar.|vamos|van|va|voy|We are going to play.
Ellos ___ a nadar.|van|vamos|va|vas|They are going to swim.
Voy ___ comprar pan.|a|de|en|por|I'm going to buy bread.
Mañana va a ___.|llover|llueve|llovió|lloviendo|It is going to rain tomorrow.
Vamos a ___ una película.|ver|vemos|vimos|viendo|We are going to watch a movie.
Mi mamá y yo ___ a cocinar.|vamos|van|voy|va|My mom and I are going to cook.
Usted ___ a ganar.|va|vas|voy|van|You (formal) are going to win.
¿Qué vas a ___?|hacer|haces|hiciste|haciendo|What are you going to do?`));
S('time5','5','Telling time',fill(`
1:00|Es la una.|Son la una.|Son las una.|Es las una.|1:00
2:15|Son las dos y cuarto.|Son las dos y media.|Es la dos y cuarto.|Son las dos menos cuarto.|2:15
3:30|Son las tres y media.|Son las tres y cuarto.|Es las tres y media.|Son las cuatro y media.|3:30
4:45|Son las cinco menos cuarto.|Son las cuatro menos cuarto.|Son las cinco y cuarto.|Es la cinco menos cuarto.|4:45
12:00 at night|Es medianoche.|Es mediodía.|Es la doce.|Son la medianoche.|Midnight
12:00 in the day|Es mediodía.|Es medianoche.|Es la doce.|Son mediodía.|Noon
9:10|Son las nueve y diez.|Son las diez y nueve.|Es la nueve y diez.|Son las nueve menos diez.|9:10
7:50|Son las ocho menos diez.|Son las siete menos diez.|Son las ocho y diez.|Es la ocho menos diez.|7:50
At six in the morning|a las seis de la mañana|a las seis de la noche|son las seis en la mañana|a la seis de la mañana|6 a.m.
At eight at night|a las ocho de la noche|a las ocho de la mañana|a la ocho de la noche|son las ocho por noche|8 p.m.
1:30|Es la una y media.|Son las una y media.|Es la una y cuarto.|Son la una y media.|1:30`));
S('poss5','5','My, your, our',fill(`
___ perro es café. (my)|Mi|Mis|Me|Mío|My dog is brown.
___ libros están aquí. (my)|Mis|Mi|Me|Míos|My books are here.
¿Dónde está ___ mochila? (your, a friend)|tu|tú|tus|su|Where is your backpack?
___ casa es grande. (our)|Nuestra|Nuestro|Nuestros|Nos|Our house is big.
___ primos viven lejos. (our)|Nuestros|Nuestras|Nuestro|Nuestra|Our cousins live far away.
Ana quiere a ___ gato. (her)|su|sus|tu|la|Ana loves her cat.
Ellos venden ___ carros. (their)|sus|su|tus|los|They sell their cars.
___ zapatos están sucios. (your, a friend)|Tus|Tu|Tú|Sus|Your shoes are dirty.
Es el libro ___ Marta.|de|a|su|en|It's Marta's book.
Es la casa ___ profesor.|del|de|de la|al|It's the teacher's house.
___ abuela cocina bien. (his)|Su|Sus|Tu|Él|His grandmother cooks well.`));
S('sent5','5','Sentences 5',sents(`
¿Me trae la cuenta, por favor?=Can you bring me the bill, please?
Quiero pedir la sopa y una ensalada.=I want to order the soup and a salad.
Nuestro equipo ganó el partido.=Our team won the game.
Me gusta montar en bicicleta por la tarde.=I like to ride my bike in the afternoon.
El partido empieza a las siete.=The game starts at seven.
No puedo salir porque tengo que estudiar.=I can't go out because I have to study.
¿Qué quieres hacer mañana?=What do you want to do tomorrow?
Vamos a visitar a mis primos.=We are going to visit my cousins.
Ella toca la guitarra muy bien.=She plays the guitar very well.
Almorzamos en casa todos los días.=We eat lunch at home every day.`));

/* ---------- 6th ---------- */
T('health6','6','Body and health',`
el dolor=pain
la fiebre=a fever
la tos=a cough
el resfriado=a cold
la medicina=medicine
el médico=the doctor
enfermo=sick
sano=healthy
la garganta=the throat
el estómago=the stomach
la espalda=the back
descansar=to rest`);
T('travel6','6','Travel',`
el viaje=the trip
el boleto=the ticket
la maleta=the suitcase
el aeropuerto=the airport
el pasaporte=the passport
la llegada=the arrival
la salida=the exit or departure
el vuelo=the flight
quedarse=to stay
el mapa=the map
la aduana=customs
perdido=lost`);
S('prog6','6','Happening now: estar + -ando',fill(`
Estoy ___ un libro. (leer)|leyendo|leando|leiendo|leer|I am reading a book.
Ella está ___. (hablar)|hablando|hablendo|habla|hablar|She is talking.
Estamos ___. (comer)|comiendo|comando|comemos|comer|We are eating.
Los niños están ___. (dormir)|durmiendo|dormiendo|dormando|duermen|The children are sleeping.
¿Qué estás ___? (hacer)|haciendo|haceando|haces|hacer|What are you doing?
Yo ___ cocinando.|estoy|soy|está|es|I am cooking.
Ellos ___ jugando afuera.|están|son|está|estamos|They are playing outside.
Está ___ mucho. (llover)|lloviendo|llovando|llueve|llover|It is raining a lot.
Mamá está ___ una carta. (escribir)|escribiendo|escribando|escribe|escribir|Mom is writing a letter.
Estamos ___ música. (escuchar)|escuchando|escuchiendo|escuchamos|escuchar|We are listening to music.
Él está ___ ayuda. (pedir)|pidiendo|pediendo|pedando|pide|He is asking for help.`));
S('irrpres6','6','Irregular yo and friends',verbs('salir poner decir traer conocer saber ver dar hacer tener ir estar ser','pres',['pret'],0));
S('dobj6','6','It and them: lo, la, los, las',fill(`
¿El libro? ___ tengo.|Lo|La|Los|Le|The book? I have it.
¿La carta? ___ escribo hoy.|La|Lo|Las|Le|The letter? I'm writing it today.
¿Los boletos? ___ compré ayer.|Los|Las|Lo|Les|The tickets? I bought them yesterday.
¿Las llaves? No ___ veo.|las|los|la|les|The keys? I don't see them.
¿A María? ___ conozco bien.|La|Lo|Le|Las|María? I know her well.
¿A mi papá? ___ llamo cada día.|Lo|La|Me|Los|My dad? I call him every day.
Voy a comprar___. (el pan)|lo|la|los|le|I'm going to buy it. (the bread)
Quiero ver___. (la película)|la|lo|las|le|I want to see it. (the movie)
Mi abuela ___ quiere mucho. (me)|me|mi|yo|te|My grandma loves me a lot.
¿___ ayudas? (us)|Nos|Nosotros|Les|Me|Will you help us?
No ___ entiendo. (you, a friend)|te|tú|ti|lo|I don't understand you.`));
S('tenex6','6','Tener expressions',fill(`
I'm hungry.|Tengo hambre.|Estoy hambre.|Soy hambre.|Hago hambre.
I'm thirsty.|Tengo sed.|Estoy sed.|Tengo sueño.|Soy sed.
I'm cold.|Tengo frío.|Soy frío.|Hace frío.|Tengo calor.
I'm sleepy.|Tengo sueño.|Tengo sed.|Soy sueño.|Hago sueño.
I'm in a hurry.|Tengo prisa.|Estoy prisa.|Tengo miedo.|Hago prisa.
I'm scared.|Tengo miedo.|Soy miedo.|Tengo prisa.|Estoy miedo.
You're right.|Tienes razón.|Eres razón.|Estás razón.|Tienes suerte.
She's lucky.|Tiene suerte.|Es suerte.|Tiene razón.|Está suerte.
I'm twelve years old.|Tengo doce años.|Soy doce años.|Estoy doce años.|Hago doce años.
I have to study.|Tengo que estudiar.|Tengo estudiar.|Tengo a estudiar.|Tengo de estudiar.
My head hurts.|Me duele la cabeza.|Mi cabeza es dolor.|Yo duelo la cabeza.|Me duelen la cabeza.
I feel like eating.|Tengo ganas de comer.|Tengo gana comer.|Estoy ganas de comer.|Tengo que comer.`));
S('sent6','6','Sentences 6',sents(`
Me duele la garganta y tengo fiebre.=My throat hurts and I have a fever.
Nuestro vuelo sale a las ocho.=Our flight leaves at eight.
Perdí mi maleta en el aeropuerto.=I lost my suitcase at the airport.
Tienes que descansar y beber agua.=You have to rest and drink water.
Estoy buscando la salida.=I am looking for the exit.
¿Cuánto cuesta el boleto de tren?=How much does the train ticket cost?
Nos quedamos en un hotel cerca de la playa.=We are staying at a hotel near the beach.
Siempre salgo de casa a las siete.=I always leave the house at seven.
Los conozco desde hace muchos años.=I have known them for many years.
Está lloviendo y no traje paraguas.=It's raining and I didn't bring an umbrella.`));

/* ---------- 7th ---------- */
T('routine7','7','Daily routine',`
despertarse=to wake up
levantarse=to get up
ducharse=to take a shower
vestirse=to get dressed
cepillarse los dientes=to brush your teeth
acostarse=to go to bed
dormirse=to fall asleep
peinarse=to comb your hair
lavarse las manos=to wash your hands
sentarse=to sit down
irse=to leave
relajarse=to relax`);
T('chores7','7','Around the house',`
barrer=to sweep
lavar los platos=to wash the dishes
sacar la basura=to take out the trash
hacer la cama=to make the bed
poner la mesa=to set the table
limpiar=to clean
planchar=to iron
la lavadora=the washing machine
la escoba=the broom
el jabón=the soap
el polvo=the dust
regar las plantas=to water the plants`);
S('pret7','7','Past tense: regular preterite',verbs('hablar trabajar estudiar caminar cocinar escuchar comprar bailar comer beber correr aprender vender vivir escribir abrir recibir','pret',['pres','imp'],['Ayer','Anoche','El lunes']));
S('irrpret7','7','Past tense: irregular',verbs('ser ir tener estar hacer decir poder poner venir traer dar ver','pret',['pres','imp'],['Ayer','Anoche']));
S('refl7','7','Reflexive verbs',fill(`
Yo ___ levanto a las seis.|me|se|te|mi|I get up at six.
¿A qué hora ___ acuestas?|te|se|me|tú|What time do you go to bed?
Mi hermana ___ peina.|se|la|me|su|My sister combs her hair.
Nosotros ___ lavamos las manos.|nos|se|nosotros|les|We wash our hands.
Los niños ___ duermen tarde.|se|los|les|nos|The kids fall asleep late.
Voy a duchar___.|me|se|te|yo|I'm going to take a shower.
Ella se ___ temprano. (despertar)|despierta|desperta|despierto|despiertan|She wakes up early.
Yo me ___ en la silla. (sentar)|siento|sento|sienta|sentar|I sit in the chair.
Me lavo ___ manos.|las|mis|los|sus|I wash my hands.
Ayer me ___ a las nueve. (acostar)|acosté|acuesto|acostó|acuesta|Yesterday I went to bed at nine.
Él ___ viste rápido.|se|le|lo|su|He gets dressed fast.`));
S('comp7','7','More than, less than, the best',fill(`
Ana es ___ alta que Leo.|más|muy|tan|mucho|Ana is taller than Leo.
Este libro es más interesante ___ ese.|que|de|como|a|This book is more interesting than that one.
Mi carro es ___ rápido como el tuyo.|tan|más|tanto|menos|My car is as fast as yours.
Tengo ___ libros como tú.|tantos|tan|tantas|más|I have as many books as you.
Ella es la más alta ___ la clase.|de|que|en|a|She is the tallest in the class.
Esta pizza es ___ que esa. (better)|mejor|más bueno|bien|más bien|This pizza is better than that one.
Mi hermano es ___ que yo. (older)|mayor|más grande de|viejo|más mayor|My brother is older than I am.
Hoy es ___ que ayer. (worse)|peor|más mal|malo|menor|Today is worse than yesterday.
Hay más ___ cien personas.|de|que|como|a|There are more than one hundred people.
Es el ___ día de mi vida. (best)|mejor|más bueno|bien|mayor|It's the best day of my life.
La sopa está ___. (extremely good)|buenísima|más buena que|buenísimo|bien|The soup is extremely good.`));
S('sent7','7','Sentences 7',sents(`
Ayer fuimos al cine con mis primos.=Yesterday we went to the movies with my cousins.
Me levanté tarde y perdí el autobús.=I got up late and missed the bus.
¿Qué hiciste el fin de semana?=What did you do this weekend?
Mi hermano sacó la basura anoche.=My brother took out the trash last night.
Tuve que limpiar mi cuarto.=I had to clean my room.
Ella es más paciente que yo.=She is more patient than I am.
Compré un regalo para mi mamá.=I bought a gift for my mom.
Nos acostamos temprano los domingos.=We go to bed early on Sundays.
No pude terminar la tarea.=I couldn't finish the homework.
Fue el mejor viaje de mi vida.=It was the best trip of my life.`));

/* ---------- 8th ---------- */
T('env8','8','Nature and the environment',`
el medio ambiente=the environment
la contaminación=pollution
reciclar=to recycle
la basura=the trash
la selva=the jungle
el desierto=the desert
la tierra=the earth or soil
la sequía=the drought
proteger=to protect
el bosque=the forest
la energía=energy
el clima=the climate`);
T('tech8','8','Technology',`
la computadora=the computer
la pantalla=the screen
el teclado=the keyboard
la contraseña=the password
descargar=to download
el archivo=the file
la red=the network
el correo electrónico=email
borrar=to delete
guardar=to save
enviar=to send
apagar=to turn off`);
S('impf8','8','Used to: the imperfect',verbs('hablar trabajar estudiar caminar cocinar escuchar comer correr aprender vivir escribir ser ir ver tener jugar dormir','imp',['pres','pret'],['Antes','En esa época','Cada verano']));
S('pvi8','8','Preterite or imperfect?',fill(`
Cuando era niño, ___ al parque cada día.|iba|fui|voy|iré|When I was a kid, I used to go to the park every day.
Ayer ___ una pizza entera. (I)|comí|comía|como|comeré|Yesterday I ate a whole pizza.
___ las tres cuando llegó. |Eran|Fueron|Son|Serán|It was three o'clock when he arrived.
Mientras yo ___, sonó el teléfono.|cocinaba|cociné|cocino|cocinaré|While I was cooking, the phone rang.
De repente, ___ un ruido. (I)|oí|oía|oigo|oiré|Suddenly, I heard a noise.
Mi abuela ___ el pelo negro.|tenía|tuvo|tendrá|tener|My grandmother had black hair.
El sábado pasado ___ a Marta. (we)|vimos|veíamos|vemos|veremos|Last Saturday we saw Marta.
Siempre ___ juntos los domingos. (we)|comíamos|comimos|comeremos|comido|We always used to eat together on Sundays.
Hacía sol y los pájaros ___.|cantaban|cantaron|cantan|cantarán|It was sunny and the birds were singing.
La guerra ___ tres años.|duró|duraba|dura|durará|The war lasted three years.
Ella ___ diez años cuando se mudó.|tenía|tuvo|tiene|era|She was ten when she moved.
Una vez ___ un premio. (I)|gané|ganaba|gano|ganar|One time I won a prize.`));
S('iobj8','8','To me, to him: le, les, se lo',fill(`
___ doy el libro a Ana.|Le|La|Lo|Les|I give the book to Ana.
___ escribo a mis abuelos.|Les|Los|Le|Las|I write to my grandparents.
¿___ prestas tu lápiz? (to me)|Me|Mi|Yo|Se|Will you lend me your pencil?
Mi tía ___ mandó una carta. (to us)|nos|nosotros|les|los|My aunt sent us a letter.
¿El libro? ___ lo di a Leo.|Se|Le|Les|La|The book? I gave it to Leo.
¿La carta? Te ___ mando mañana.|la|lo|le|se|The letter? I'll send it to you tomorrow.
¿Los boletos? Me ___ dio ella.|los|las|les|le|The tickets? She gave them to me.
Voy a decir___ la verdad. (to him)|le|lo|la|se|I'm going to tell him the truth.
No ___ digas nada a ellos.|les|los|le|se|Don't tell them anything.
¿Las fotos? Se ___ mostré a mi mamá.|las|los|les|la|The photos? I showed them to my mom.
¿Quién ___ compró eso? (for you)|te|tú|ti|se|Who bought that for you?`));
S('sest8','8','Ser or estar?',fill(`
La fiesta ___ en mi casa.|es|está|son|están|The party is at my house.
Mi casa ___ en Ohio.|está|es|son|eres|My house is in Ohio.
Hoy ___ lunes.|es|está|son|hay|Today is Monday.
La puerta ___ abierta.|está|es|son|ser|The door is open.
Mis padres ___ médicos.|son|están|es|está|My parents are doctors.
La sopa ___ fría.|está|es|son|ser|The soup is cold.
El anillo ___ de oro.|es|está|son|tiene|The ring is made of gold.
Nosotros ___ aburridos hoy.|estamos|somos|están|son|We are bored today.
Ella ___ muy inteligente.|es|está|son|tiene|She is very smart.
¿De dónde ___ tú?|eres|estás|es|está|Where are you from?
Mi tía ___ embarazada.|está|es|son|tiene|My aunt is pregnant.
Los platos ___ sucios.|están|son|es|está|The dishes are dirty.`));
S('sent8','8','Sentences 8',sents(`
Cuando era pequeño, vivía en el campo.=When I was little, I lived in the country.
Debemos proteger el medio ambiente.=We should protect the environment.
Olvidé mi contraseña otra vez.=I forgot my password again.
Mi abuelo siempre contaba historias.=My grandfather always used to tell stories.
Le mandé un correo electrónico a mi maestra.=I sent an email to my teacher.
Estaba lloviendo cuando salimos.=It was raining when we left.
¿Me puedes ayudar con la computadora?=Can you help me with the computer?
No hay mucha agua por la sequía.=There isn't much water because of the drought.
Apaga la luz antes de salir.=Turn off the light before you leave.
Se lo expliqué dos veces.=I explained it to him twice.`));

/* ---------- 9th ---------- */
T('work9','9','Jobs and work',`
el empleo=the job
el jefe=the boss
la entrevista=the interview
el sueldo=the salary
la empresa=the company
el horario=the schedule
contratar=to hire
renunciar=to quit
el abogado=the lawyer
el ingeniero=the engineer
la reunión=the meeting
la carrera=the career or degree`);
T('direct9','9','Directions and the city',`
derecho=straight ahead
a la derecha=to the right
a la izquierda=to the left
doblar=to turn
cruzar=to cross
la cuadra=the block
el semáforo=the traffic light
el puente=the bridge
la parada=the bus stop
lejos=far
cerca=near
el edificio=the building`);
S('cmd9','9','Commands',fill(`
___ la puerta, por favor. (abrir, to a friend)|Abre|Abres|Abra|Abrir|Open the door, please.
___ aquí. (venir, to a friend)|Ven|Viene|Vienes|Venga|Come here.
No ___ tarde. (llegar, to a friend)|llegues|llegas|llega|llegar|Don't arrive late.
___ la verdad. (decir, to a friend)|Di|Dices|Diga|Dice|Tell the truth.
No ___ eso. (hacer, to a friend)|hagas|haces|haz|hacer|Don't do that.
___ la tarea. (hacer, to a friend)|Haz|Haces|Haga|Hace|Do your homework.
___ usted a la derecha. (doblar)|Doble|Dobla|Doblas|Doblar|Turn right.
No ___ en la calle. (jugar, to several kids)|jueguen|juegan|juega|jugar|Don't play in the street.
___ paciencia. (tener, to a friend)|Ten|Tienes|Tenga|Tiene|Be patient.
___ la mesa. (poner, to a friend)|Pon|Pones|Ponga|Pone|Set the table.
___ más despacio, señor. (hablar)|Hable|Habla|Hablas|Hablar|Speak more slowly, sir.
¡___ a comer! (let's)|Vamos|Van|Vayan|Ir|Let's eat!`));
S('fut9','9','The future: will',verbs('hablar trabajar viajar estudiar comprar comer aprender vivir ser estar ir tener hacer poder salir venir poner decir'.replace('viajar ',''),'fut',['pres','cond'],['Mañana','El próximo año']));
S('ppa9','9','Por or para?',fill(`
Este regalo es ___ ti.|para|por|de|a|This gift is for you.
Gracias ___ la ayuda.|por|para|de|en|Thanks for the help.
Estudio ___ ser médico.|para|por|a|de|I'm studying to be a doctor.
Caminamos ___ el parque.|por|para|de|a que|We walked through the park.
La tarea es ___ el lunes.|para|por|en|de|The homework is due Monday.
Pagué diez dólares ___ el libro.|por|para|de|con|I paid ten dollars for the book.
Salimos ___ México mañana.|para|por|de que|a por|We leave for Mexico tomorrow.
Viajamos ___ avión.|por|para|a|de|We travel by plane.
Trabajo ___ una empresa grande.|para|por|de|a|I work for a big company.
Estudié ___ tres horas.|por|para|desde|de|I studied for three hours.
Lo hice ___ mi familia. (for their sake)|por|de|a|desde|I did it for my family.
___ mí, es fácil. (in my opinion)|Para|Por|De|A|For me, it's easy.`));
S('sent9','9','Sentences 9',sents(`
Doble a la derecha en el semáforo.=Turn right at the traffic light.
Tengo una entrevista de trabajo mañana.=I have a job interview tomorrow.
Algún día viajaré por todo el mundo.=Someday I will travel all over the world.
No te preocupes, todo saldrá bien.=Don't worry, everything will turn out fine.
La parada del autobús está a dos cuadras.=The bus stop is two blocks away.
Gracias por venir a la reunión.=Thank you for coming to the meeting.
Mi jefa me dio el día libre.=My boss gave me the day off.
Siga derecho hasta llegar al puente.=Go straight until you get to the bridge.
¿A qué te quieres dedicar?=What do you want to do for a living?
Estudiaré ingeniería en la universidad.=I will study engineering in college.`));

/* ---------- 10th ---------- */
T('rel10','10','Feelings and relationships',`
la amistad=friendship
confiar en=to trust
enojarse=to get angry
llevarse bien=to get along well
extrañar=to miss someone
orgulloso=proud
celoso=jealous
apoyar=to support
discutir=to argue
la confianza=trust
el consejo=advice
perdonar=to forgive`);
T('news10','10','News and community',`
la noticia=the news item
el gobierno=the government
la ley=the law
el ciudadano=the citizen
votar=to vote
las elecciones=the election
el derecho=the right
la salud=health
la vivienda=housing
la pobreza=poverty
el periodista=the journalist
el crecimiento=growth`);
S('cond10','10','The conditional: would',verbs('hablar trabajar estudiar comprar comer aprender vivir ser estar ir tener hacer poder salir venir decir','cond',['fut','imp'],['En ese caso','Con más tiempo']));
S('perf10','10','Have done: he + -ado',fill(`
Yo ___ comido.|he|ha|has|tengo|I have eaten.
¿Tú ___ estado en México?|has|he|ha|tienes|Have you been to Mexico?
Ella ha ___ una carta. (escribir)|escrito|escribido|escribado|escribió|She has written a letter.
Nosotros ___ terminado.|hemos|han|habemos|tenemos|We have finished.
Ellos han ___ la película. (ver)|visto|veído|vido|vieron|They have seen the movie.
He ___ la tarea. (hacer)|hecho|hacido|haciendo|hizo|I have done the homework.
¿Has ___ la verdad? (decir)|dicho|decido|dijo|diciendo|Have you told the truth?
Se ha ___ la ventana. (romper)|roto|rompido|rompió|rompiendo|The window has broken.
Nunca he ___ a Perú. (ir)|ido|yendo|fui|iro|I have never gone to Peru.
Todavía no han ___. (volver)|vuelto|volvido|volvieron|volviendo|They haven't come back yet.
Mi papá ha ___ la mesa. (poner)|puesto|ponido|puso|poniendo|My dad has set the table.
La tienda ha ___ temprano. (abrir)|abierto|abrido|abrió|abriendo|The store has opened early.`));
S('subj10','10','Subjunctive forms',verbs('hablar trabajar estudiar comer aprender vivir escribir ser estar ir tener hacer poder decir venir saber llegar dormir salir','sub',['pres','fut'],['Quiero que','Es importante que','Espero que']));
S('when10','10','When do you use the subjunctive?',fill(`
Quiero que tú ___. (venir)|vengas|vienes|venir|vendrás|I want you to come.
Espero que ___ bien. (estar, you)|estés|estás|estar|estabas|I hope you're well.
Creo que ella ___ razón. (tener)|tiene|tenga|tener|tuviera|I think she is right.
No creo que ___ verdad. (ser)|sea|es|ser|será|I don't think it's true.
Es verdad que él ___ aquí. (vivir)|vive|viva|vivir|viviera|It's true that he lives here.
Es posible que ___ mañana. (llover)|llueva|llueve|llover|lloverá|It's possible it will rain tomorrow.
Me alegro de que ___ aquí. (estar, you)|estés|estás|estar|estarás|I'm glad you are here.
Sé que tú ___ cocinar. (poder)|puedes|puedas|poder|pudieras|I know you can cook.
Te recomiendo que ___ este libro. (leer)|leas|lees|leer|leerás|I recommend that you read this book.
Dudo que ellos ___ a tiempo. (llegar)|lleguen|llegan|llegar|llegarán|I doubt they'll arrive on time.
Quiero ___ médico. (ser, me)|ser|sea|soy|seré|I want to be a doctor.
Ojalá que ___ sol. (hacer)|haga|hace|hacer|hará|I hope it's sunny.`));
S('sent10','10','Sentences 10',sents(`
Me llevo muy bien con mis hermanos.=I get along very well with my siblings.
¿Qué harías con un millón de dólares?=What would you do with a million dollars?
Nunca he probado el pescado crudo.=I have never tried raw fish.
Espero que te guste el regalo.=I hope you like the gift.
Es importante que todos voten.=It's important that everyone vote.
Te extraño mucho desde que te mudaste.=I've missed you a lot since you moved.
Quiero que me digas la verdad.=I want you to tell me the truth.
Estoy orgulloso de lo que has logrado.=I'm proud of what you have achieved.
Me gustaría hablar con el gerente.=I would like to speak with the manager.
El gobierno aprobó una nueva ley.=The government passed a new law.`));

/* ---------- 11th ---------- */
T('money11','11','Money and business',`
los impuestos=taxes
el préstamo=the loan
la deuda=debt
ahorrar=to save money
invertir=to invest
la ganancia=profit
la pérdida=loss
el presupuesto=the budget
la factura=the invoice
el cliente=the client
la tasa de interés=the interest rate
el contador=the accountant`);
T('society11','11','Society and culture',`
la costumbre=the custom
la frontera=the border
el idioma=the language
la herencia=the inheritance or heritage
el siglo=the century
la guerra=war
la paz=peace
la igualdad=equality
el pueblo=the town or the people
la creencia=the belief
la libertad=freedom
el desarrollo=development`);
S('plup11','11','Had done: the pluperfect',fill(`
Cuando llegué, ellos ya ___ salido.|habían|han|hubieron|tenían|When I arrived, they had already left.
Yo nunca ___ visto la nieve.|había|he estado|hube|tenía|I had never seen snow.
Ella ya había ___ la cena. (hacer)|hecho|hacido|haciendo|hizo|She had already made dinner.
Nosotros no ___ comido todavía.|habíamos|hemos sido|hubimos|teníamos|We hadn't eaten yet.
¿Tú ___ estado allí antes?|habías|has sido|hubiste|tenías|Had you been there before?
Me dijo que lo había ___. (escribir)|escrito|escribido|escribió|escribiendo|He told me he had written it.
La clase ya había ___. (empezar)|empezado|empezó|empezando|empiezado|Class had already started.
Encontré las llaves que había ___. (perder)|perdido|pierdo|perdí|perdiendo|I found the keys I had lost.
Ya ___ cerrado la tienda cuando fuimos.|habían|han|tenían|eran|They had already closed the store when we went.
No sabía que tú ya ___ vuelto.|habías|has sido|habrías|eras|I didn't know you had already come back.
Él había ___ la carta en la mesa. (poner)|puesto|ponido|puso|poniendo|He had put the letter on the table.`));
S('psub11','11','Past subjunctive forms',verbs('hablar trabajar estudiar comer aprender vivir ser ir tener hacer poder decir venir saber estar','psub',['pret','sub'],['Quería que','Ojalá que']));
S('si11','11','If clauses',fill(`
Si tengo tiempo, ___ contigo. (ir)|iré|fuera|iba|fuese|If I have time, I'll go with you.
Si ___ dinero, compraría un barco. (tener)|tuviera|tengo|tendría|tendré|If I had money, I would buy a boat.
Si yo ___ tú, estudiaría más. (ser)|fuera|soy|sería|seré|If I were you, I would study more.
Si llueve, no ___. (salir, we)|saldremos|saldríamos|saliéramos|salgamos|If it rains, we won't go out.
Si lo hubiera sabido, te ___ llamado.|habría|había|haya|he|If I had known, I would have called you.
Si pudiera, ___ por el mundo. (viajar)|viajaría|viajaré|viajo|viajara|If I could, I would travel the world.
Si me ___, te ayudo. (llamar, you)|llamas|llames|llamaras|llamarías|If you call me, I'll help you.
Habla como si lo ___ todo. (saber)|supiera|sabe|sabrá|sabría|He talks as if he knew everything.
Si ganáramos, ___ felices. (estar)|estaríamos|estaremos|estamos|estuvimos|If we won, we would be happy.
Si hubieras ___, habrías visto a Ana. (venir)|venido|viniste|vienes|viniendo|If you had come, you would have seen Ana.
Si ___ más, tendrías energía. (dormir, you)|durmieras|duermes|dormirías|dormirás|If you slept more, you would have energy.`));
S('conn11','11','Subjunctive after connectors',fill(`
Te llamo cuando ___. (llegar, I)|llegue|llego|llegaré|llegué|I'll call you when I arrive.
Lo explico para que lo ___. (entender, you)|entiendas|entiendes|entender|entenderás|I explain it so that you understand it.
Salgamos antes de que ___. (llover)|llueva|llueve|llover|llovió|Let's leave before it rains.
No iré a menos que tú ___. (ir)|vayas|vas|ir|irás|I won't go unless you go.
Cuando era niño, siempre ___ temprano. (levantarse)|me levantaba|me levante|me levantara|me levantaré|When I was a kid, I always got up early.
Busco un empleado que ___ francés. (hablar)|hable|habla|hablar|hablará|I'm looking for an employee who speaks French. (any one)
Conozco a alguien que ___ francés. (hablar)|habla|hable|hablar|hablara|I know someone who speaks French.
No hay nadie que ___ ayudarme. (poder)|pueda|puede|poder|podrá|There is no one who can help me.
Hasta que no ___, no sales. (terminar, you)|termines|terminas|terminar|terminarás|Until you finish, you're not going out.
Después de ___, lavamos los platos. (comer)|comer|comemos|comamos|comiendo|After eating, we wash the dishes.
Aunque ___ mañana, iremos. (even if it rains)|llueva|llueve|llovió|llover|Even if it rains tomorrow, we'll go.
En cuanto lo ___, te aviso. (saber, I)|sepa|sé|sabré|supe|As soon as I know, I'll tell you.`));
S('sent11','11','Sentences 11',sents(`
Si tuviera más tiempo, aprendería a pintar.=If I had more time, I would learn to paint.
Los impuestos subieron este año.=Taxes went up this year.
Ya habíamos cenado cuando llamaste.=We had already had dinner when you called.
Mis padres querían que yo fuera abogado.=My parents wanted me to be a lawyer.
Hay que ahorrar antes de invertir.=You have to save before you invest.
Avísame en cuanto llegues a casa.=Let me know as soon as you get home.
Cada pueblo tiene sus propias costumbres.=Every town has its own customs.
No conozco a nadie que baile mejor.=I don't know anyone who dances better.
Me pidió que le prestara dinero.=He asked me to lend him money.
La empresa tuvo ganancias por primera vez.=The company made a profit for the first time.`));

/* ---------- 12th ---------- */
T('abs12','12','Ideas and arguments',`
el argumento=the argument or plot
el propósito=the purpose
la desventaja=the disadvantage
el desafío=the challenge
lograr=to achieve
rechazar=to reject
sugerir=to suggest
la prueba=the proof or test
el conocimiento=knowledge
la meta=the goal
el riesgo=the risk
el esfuerzo=the effort`);
T('conn12','12','Connecting words',`
sin embargo=however
por lo tanto=therefore
además=besides; also
aunque=although
mientras=while
en cambio=on the other hand
a pesar de=in spite of
de hecho=in fact
por ejemplo=for example
al principio=at first
por fin=finally
ya que=since; because`);
S('se12','12','Se and the passive',fill(`
Aquí ___ español.|se habla|se hablan|habla se|es hablado|Spanish is spoken here.
Se ___ casas. (vender)|venden|vende|vendo|vendemos|Houses for sale.
No ___ fumar.|se puede|puede se|se pueden|se poder|Smoking is not allowed.
El libro fue ___ por Cervantes. (escribir)|escrito|escrita|escribido|escribió|The book was written by Cervantes.
Las cartas fueron ___ ayer. (enviar)|enviadas|enviados|enviada|enviaron|The letters were sent yesterday.
¿Cómo ___ dice "tree"?|se|le|lo|es|How do you say "tree"?
Se me ___ las llaves. (olvidar)|olvidaron|olvidó|olvidé|olvidan ayer|I forgot the keys. (they slipped my mind)
Se me ___ el vaso. (caer)|cayó|cayeron|caí|caigo|I dropped the glass. (by accident)
La casa fue ___ en 1920. (construir)|construida|construido|construyó|construidas|The house was built in 1920.
Se ___ que es muy rico. (decir)|dice|dicen|digo|decir|They say he is very rich.
Se necesitan ___. (cooks)|cocineros|cocinero|cocinar|cocina|Cooks needed.`));
S('rel12','12','Que, quien, lo que, cuyo',fill(`
El hombre ___ vive allí es mi tío.|que|quien|lo que|cuyo|The man who lives there is my uncle.
No entiendo ___ dices.|lo que|que|quien|el que|I don't understand what you're saying.
La mujer con ___ hablé es médica.|quien|que|cual|cuya|The woman I spoke with is a doctor.
El autor, ___ libros son famosos, vive aquí.|cuyos|cuyo|que|quienes|The author, whose books are famous, lives here.
___ más me gusta es la playa.|Lo que|Que|El que|Quien|What I like most is the beach.
Es el pueblo ___ nací.|donde|que|cual|adonde|It's the town where I was born.
La razón por ___ me fui es simple.|la que|lo que|que|cuya|The reason why I left is simple.
Una niña ___ madre es actriz.|cuya|cuyo|que|quien|A girl whose mother is an actress.
Mis primos, ___ viven en Texas, vienen hoy.|quienes|quien|lo que|cuyos|My cousins, who live in Texas, are coming today.
Llegó tarde, ___ me molestó.|lo cual|el cual|que|quien|He arrived late, which bothered me.
Dame el libro ___ está en la mesa.|que|quien|lo que|cual|Give me the book that is on the table.`));
S('idiom12','12','Idioms and sayings',fill(`
"Estar en las nubes" means|to be daydreaming|to be very tall|to be flying|to be rich
"Costar un ojo de la cara" means|to be very expensive|to hurt your eye|to be ugly|to be on sale
"Meter la pata" means|to make an embarrassing mistake|to kick a ball|to walk fast|to help out
"Tomar el pelo" means|to tease someone|to get a haircut|to comb your hair|to be bald
"Más vale tarde que nunca" means|better late than never|never be late|time is money|the early bird wins
"No hay mal que por bien no venga" is close to|every cloud has a silver lining|no pain, no gain|bad luck comes in threes|good things take time
"Echar de menos" means|to miss someone|to throw less|to subtract|to spill
"Ser pan comido" means|to be very easy|to be hungry|to be stale|to be a baker
"Dar en el clavo" means|to get it exactly right|to hammer a nail badly|to give up|to break something
"El que madruga, Dios lo ayuda" is close to|the early bird gets the worm|better late than never|look before you leap|haste makes waste
"Ponerse las pilas" means|to get moving and work hard|to change batteries only|to fall asleep|to get dressed up
"De tal palo, tal astilla" is close to|like father, like son|a stitch in time saves nine|all that glitters is not gold|two heads are better than one`,1));
S('false12','12','False friends',fill(`
"Embarazada" means|pregnant|embarrassed|bored|tired
"Éxito" means|success|exit|excitement|exam
"Librería" means|bookstore|library|liberty|label
"Actualmente" means|currently|actually|recently|finally
"Asistir a clase" means|to attend class|to help in class|to skip class|to teach a class
"Sopa" means|soup|soap|sofa|sock
"Ropa" means|clothes|rope|soap|robe
"Carpeta" means|folder|carpet|car seat|carpenter
"Largo" means|long|large|late|loud
"Realizar" usually means|to carry out|to realize|to relax|to repeat
"Constipado" in Spain usually means|having a cold|constipated|confused|concerned
"Pariente" means|relative|parent|patient|partner
"Molestar" means|to bother|to attack|to melt|to mislead
"Recordar" means|to remember|to record|to write down|to report`,1));
S('sent12','12','Sentences 12',sents(`
A pesar de la lluvia, fuimos a caminar.=In spite of the rain, we went for a walk.
Logró su meta gracias a su esfuerzo.=She achieved her goal thanks to her effort.
Lo que dijiste me hizo pensar.=What you said made me think.
Sin embargo, no todos están de acuerdo.=However, not everyone agrees.
Vale la pena correr el riesgo.=It's worth taking the risk.
De haberlo sabido, no habría venido.=Had I known, I wouldn't have come.
Cuanto más leo, más aprendo.=The more I read, the more I learn.
Se dice que el dinero no compra la felicidad.=They say money doesn't buy happiness.
Por más que lo intento, no lo entiendo.=No matter how hard I try, I don't understand it.
El autor sugiere que el progreso tiene un precio.=The author suggests that progress has a price.`));

const M=(id,n,gl,gr,ids)=>({id,n,gl,gr,ids});
const MODULES=[
M('yvoc','More Words','🗣️','4th–12th',SK.filter(s=>s.topic).map(s=>s.id)),
M('ypres','Present Tense','hoy','4th–6th',['y_pres4','y_stem5','y_ira5','y_prog6','y_irrpres6']),
M('ypast','Past Tenses','ayer','7th–11th',['y_pret7','y_irrpret7','y_impf8','y_pvi8','y_perf10','y_plup11']),
M('yfut','Will, Would, Commands','¡Ven!','9th–10th',['y_cmd9','y_fut9','y_cond10']),
M('ysub','Subjunctive','ojalá','10th–11th',['y_subj10','y_when10','y_psub11','y_si11','y_conn11']),
M('ygram','Grammar 2','lo la','4th–12th',['y_adj4','y_gust4','y_time5','y_poss5','y_dobj6','y_tenex6','y_refl7','y_comp7','y_iobj8','y_sest8','y_ppa9','y_se12','y_rel12']),
M('yidi','Idioms & False Friends','😄','12th',['y_idiom12','y_false12']),
M('ysent','More Sentences','💬','4th–12th',SK.filter(s=>/^y_sent/.test(s.id)).map(s=>s.id))];
return{topics,SK,MODULES,_form:form,_verbs:Object.keys(VB)};
};
