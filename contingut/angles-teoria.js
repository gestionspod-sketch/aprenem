/* Aprenem - ANGLÈS: teoria ampliada dels temes de 6è (lliçó «Aprendre»)
   Part de l'app d'estudi. Vegeu CLAUDE.md per a l'estructura i les normes.

   Per què: la teoria de cada tema eren 3-4 frases i, per estudiar un examen, l'infant havia de
   preguntar-ho tot a la IA. Aquí cada tema té una lliçó completa (5-8 paràgrafs): què és, la regla,
   exemples amb traducció, casos especials, errors típics i un truc per recordar-ho.

   Aquest arxiu es carrega després de la resta d'arxius d'anglès i NOMÉS substitueix `teoria`
   (no toca generadors, respostes ni errors típics). La teoria curta que hi ha als altres arxius
   queda substituïda per la d'aquí.
   - Vocabulari: les paraules surten de la llista del tema (`SK[k].words`, la mateixa dels
     exercicis), agrupades per temes. Les que no són a cap grup surten a «Altres paraules».
   - Làmines: la taula numerada surt de la làmina (`ELAM[id].parts`).

   Continguts: segueixen l'ordre de les unitats de «Guess What! 6» (Cambridge) i els sabers bàsics
   del 3r cicle (Decret 31/2022, Illes Balears; RD 157/2022). Tots els textos i exemples són
   originals: del llibre només se'n segueixen els continguts. */
(()=>{
// ---------- ajudes ----------
// Posa la teoria d'un tema (si existeix)
const T=(k,ps)=>{if(SK[k])SK[k].teoria=ps};
// Taula dins un contenidor amb desplaçament horitzontal. Els espais entre cel·les fan que
// «Llegeix-m'ho» (que treu les etiquetes) no enganxi les paraules.
const tb=(h,rows)=>`<div class="tablewrap"><table class="mini"> <tr>${h.map(x=>` <th>${x}</th>`).join('')} </tr>${rows.map(r=>` <tr>${r.map(x=>` <td>${x}</td>`).join('')} </tr>`).join('')} </table></div>`;
// Títol curt d'un paràgraf (el <br> fa una pausa a «Llegeix-m'ho»)
const H=s=>`<b>${s}</b><br>`;
// Exemple en anglès amb la traducció al costat
const ex=(en,ca)=>`<i>${en}</i> <span class="muted">(${ca})</span>`;
const exs=a=>a.map(([en,ca])=>ex(en,ca)).join('<br>');
// No: forma incorrecta ratllada
const no=s=>`<s>${s}</s>`;
// Taula de vocabulari agrupada a partir de les paraules del tema
const vocTb=(k,grups)=>{const W=(SK[k]&&SK[k].words)||[],used=new Set(),rows=[];
 const row=w=>[`${w.em?w.em+' ':''}<b>${esc(w.alts.join(' / '))}</b>`,esc(w.ca.join(' / '))];
 for(const[g,ens]of grups){const ws=ens.map(e=>W.find(w=>!used.has(w)&&w.alts.includes(e))).filter(Boolean);
  if(!ws.length)continue;ws.forEach(w=>used.add(w));rows.push([`<b>${g}</b>`,''],...ws.map(row))}
 const rest=W.filter(w=>!used.has(w));if(rest.length)rows.push(['<b>Altres paraules</b>',''],...rest.map(row));
 return tb(['Anglès','Català'],rows)};
// Taula numerada d'una làmina
const lamTb=id=>{const L=typeof ELAM!=='undefined'&&ELAM[id];if(!L)return'';
 return tb(['Núm.','Anglès','Català'],Object.values(L.parts).sort((a,b)=>a.n-b.n).map(r=>[r.n,`${r.em?r.em+' ':''}<b>${esc(r.en.split('|').join(' / '))}</b>`,r.ca.split('|').join(' / ')]))};
const TRUC_VOC='Llegeix la paraula en veu alta, tapa-la i escriu-la. Després destapa-la i comprova lletra per lletra. Fes-ho amb 5 paraules cada dia, no amb totes de cop.';

/* =====================================================================
   WELCOME · Seasons and weather (estacions, temps, passat)
   ===================================================================== */
T('en_voc_seasons',[
 H('Per a què serveix')+'Amb aquest vocabulari pots dir en quina estació som, quin temps fa i explicar fenòmens del temps, també en passat: '+ex('Last winter there was a big storm.','L\'hivern passat hi va haver una gran tempesta.'),
 H('Les paraules, agrupades')+vocTb('en_voc_seasons',[['Les estacions',['spring','summer','autumn','winter']],['Quin temps fa',['sunny','cloudy','windy','foggy','freezing']],['Fenòmens del temps',['storm','thunder','lightning','rainbow','hail','hurricane','monsoon','heatwave','drought','flood']],['Coses de l\'hivern',['snowman']]]),
 H('Frases per parlar del temps')+exs([['What\'s the weather like?','Quin temps fa?'],['It\'s sunny and hot.','Fa sol i calor.'],['It\'s raining. / It\'s snowing.','Plou. / Neva.'],['In autumn it\'s often windy.','A la tardor sovint fa vent.'],['Yesterday it was foggy.','Ahir feia boira.']]),
 H('Com es forma')+'Per dir el temps que fa, en anglès sempre començam amb <b>It\'s</b> (It is) + adjectiu: <i>It\'s cloudy</i>. Molts adjectius del temps es fan afegint <b>-y</b> al nom: sun → sun<b>ny</b> (dobla la n), cloud → cloud<b>y</b>, wind → wind<b>y</b>, fog → fog<b>gy</b> (dobla la g). Amb les estacions diem <b>in</b>: <i>in summer, in winter</i>.',
 H('Compte!')+'En anglès americà, la tardor és <b>fall</b>; en anglès britànic, <b>autumn</b> (la n final no sona). <b>Thunder</b> és el soroll (el tro) i <b>lightning</b> és la llum (el llamp). No confonguis <b>lightning</b> (llamp) amb <i>lighting</i> (il·luminació).',
 H('Errors típics')+'No diguis '+no('Is sunny')+': falta <b>it</b> → <i>It\'s sunny</i>. No diguis '+no('in the summer')+' quan parles en general: millor <i>in summer</i>. Les estacions s\'escriuen amb minúscula: <i>spring</i>, no '+no('Spring')+' (al contrari dels dies i els mesos).',
 H('Truc')+TRUC_VOC+' Per a les estacions, pensa en l\'ordre de l\'any escolar: <i>autumn, winter, spring, summer</i>.']);

T('en_was',[
 H('Què és')+'<b>Was</b> i <b>were</b> són el passat del verb <b>to be</b> (ser / estar). Serveixen per dir com era una cosa o on era algú en el passat: '+ex('I was at the beach yesterday.','Ahir era a la platja.'),
 H('La forma')+tb(['Persona','Afirmativa','Negativa','Pregunta'],[['I','I <b>was</b>','I <b>wasn\'t</b>','<b>Was</b> I...?'],['he / she / it','she <b>was</b>','she <b>wasn\'t</b>','<b>Was</b> she...?'],['you','you <b>were</b>','you <b>weren\'t</b>','<b>Were</b> you...?'],['we','we <b>were</b>','we <b>weren\'t</b>','<b>Were</b> we...?'],['they','they <b>were</b>','they <b>weren\'t</b>','<b>Were</b> they...?']])+'<b>wasn\'t</b> = was not · <b>weren\'t</b> = were not.',
 H('Exemples')+exs([['It was very cold last night.','Ahir vespre feia molt de fred.'],['We were tired after the trip.','Estàvem cansats després del viatge.'],['My grandparents were farmers.','Els meus padrins eren pagesos.'],['The film wasn\'t very good.','La pel·lícula no era gaire bona.'],['Were you at school on Monday? — Yes, I was.','Eres a l\'escola dilluns? — Sí.'],['Where was your dog? — It was in the garden.','On era el teu ca? — Era al jardí.']]),
 H('Respostes curtes')+'A les preguntes amb was / were responem repetint el verb: <i>Was it sunny? — Yes, it <b>was</b>. / No, it <b>wasn\'t</b>.</i> · <i>Were they happy? — Yes, they <b>were</b>. / No, they <b>weren\'t</b>.</i> Per preguntar més coses, posam la paraula interrogativa davant: <i><b>Where were</b> you? <b>How was</b> the party?</i>',
 H('Errors típics')+'Amb <b>you</b> sempre és <b>were</b>, encara que sigui una sola persona: <i>you were</i>, mai '+no('you was')+'. Amb un nom en plural, també <b>were</b>: <i>My friends were...</i> A la pregunta, was / were va <b>davant</b> del subjecte: <i>Was he...?</i>, no '+no('He was...?')+'. I no posis «did»: mai '+no('Did you were...?')+'.',
 H('Truc')+'Pensa en el present: <b>am</b> i <b>is</b> → <b>was</b> · <b>are</b> → <b>were</b>. Si en present dius «are», en passat dius «were».']);

T('en_there',[
 H('Què és')+'<b>There is / there are</b> vol dir «<b>hi ha</b>». En passat, <b>there was / there were</b> vol dir «<b>hi havia</b>» o «<b>hi va haver</b>». Serveix per dir què hi ha (o què hi havia) en un lloc.',
 H('La forma')+tb(['','Una cosa (singular)','Més d\'una (plural)'],[['Present (hi ha)','there <b>is</b> / there\'s','there <b>are</b>'],['Passat (hi havia)','there <b>was</b>','there <b>were</b>'],['Negativa present','there <b>isn\'t</b>','there <b>aren\'t</b>'],['Negativa passat','there <b>wasn\'t</b>','there <b>weren\'t</b>'],['Pregunta','<b>Is</b> there...? / <b>Was</b> there...?','<b>Are</b> there...? / <b>Were</b> there...?']]),
 H('Exemples')+exs([['There\'s a rainbow in the sky.','Hi ha un arc de Sant Martí al cel.'],['There are two tents in the field.','Hi ha dues tendes al camp.'],['There was a big storm last night.','Ahir vespre hi va haver una gran tempesta.'],['There were lots of people at the beach.','Hi havia molta gent a la platja.'],['A hundred years ago there weren\'t any cars here.','Fa cent anys aquí no hi havia cotxes.'],['Was there any snow? — Yes, there was.','Hi havia neu? — Sí, n\'hi havia.']]),
 H('Com triar')+'Mira la paraula que ve <b>darrere</b>: si és una cosa sola (<i>a storm, a lake</i>) o una cosa que no es compta (<i>snow, water</i>) → <b>is / was</b>. Si són moltes (<i>two tents, lots of people</i>) → <b>are / were</b>. A la negativa i a la pregunta, en plural fem servir <b>any</b>: <i>There weren\'t <b>any</b> clouds. Were there <b>any</b> children?</i>',
 H('Errors típics')+'En català diem «hi ha» per a tot, però en anglès canvia: mai '+no('there is two dogs')+' → <i>there <b>are</b> two dogs</i>. No diguis '+no('there was many people')+' → <i>there <b>were</b> lots of people</i>. I no facis servir «have» per dir «hi ha»: mai '+no('it has a park')+' → <i>there\'s a park</i>.',
 H('Truc')+'<b>there\'s</b> i <b>was</b> acaben en <b>-s</b> com les paraules en singular de la frase; <b>are</b> i <b>were</b> van amb el plural. Respostes curtes: <i>Yes, there is / was. No, there aren\'t / weren\'t.</i>']);

T('en_reg_past',[
 H('Què és')+'El <b>past simple</b> serveix per explicar coses que van passar i ja s\'han acabat: <i>ahir, la setmana passada, l\'any 2020</i>. Els verbs <b>regulars</b> fan el passat afegint <b>-ed</b>: '+ex('I played football yesterday.','Ahir vaig jugar a futbol.'),
 H('Regles d\'ortografia')+tb(['El verb acaba en...','Què fem','Exemples'],[['la majoria','+ <b>-ed</b>','play → play<b>ed</b>, watch → watch<b>ed</b>, visit → visit<b>ed</b>'],['<b>-e</b>','només + <b>-d</b>','like → like<b>d</b>, dance → dance<b>d</b>, live → live<b>d</b>'],['consonant + <b>y</b>','y → <b>-ied</b>','study → stud<b>ied</b>, cry → cr<b>ied</b>, carry → carr<b>ied</b>'],['vocal + <b>y</b>','+ <b>-ed</b> (la y es queda)','play → play<b>ed</b>, enjoy → enjoy<b>ed</b>, stay → stay<b>ed</b>'],['una vocal + una consonant (verb curt)','doblam la consonant + <b>-ed</b>','stop → sto<b>pp</b>ed, plan → pla<b>nn</b>ed, drop → dro<b>pp</b>ed']]),
 H('Exemples')+exs([['We camped near the river.','Vàrem acampar a prop del riu.'],['She studied for the test.','Va estudiar per a l\'examen.'],['It rained all weekend.','Va ploure tot el cap de setmana.'],['The bus stopped in front of the school.','L\'autobús es va aturar davant l\'escola.'],['They tidied their rooms.','Varen endreçar les habitacions.'],['I liked the film a lot.','La pel·lícula em va agradar molt.']]),
 H('Igual per a tothom')+'El passat és el mateix per a totes les persones: <i>I played, you played, she played, they played</i>. No hi ha cap -s per a he / she / it: mai '+no('she playeds')+'.',
 H('Com sona la -ed')+'De vegades sona /t/ (<i>watched, stopped</i>), de vegades /d/ (<i>played, rained</i>) i només sona /id/ (com una síl·laba més) quan el verb acaba en <b>t</b> o <b>d</b>: <i>wanted, visited, needed</i>. Per escriure-ho, però, sempre és <b>-ed</b>.',
 H('Errors típics')+'No oblidis la -ed quan parles del passat: '+no('Yesterday I play')+' → <i>Yesterday I play<b>ed</b></i>. Compte amb la y: '+no('studyed')+' → <i>stud<b>ied</b></i>, però '+no('plaied')+' → <i>play<b>ed</b></i>. I no posis -ed als irregulars: mai '+no('goed')+' ni '+no('buyed')+'.',
 H('Truc')+'Mira la lletra <b>abans</b> de la y: si és consonant (stu<b>d</b>y) → -ied; si és vocal (pl<b>a</b>y) → -ed. Paraules pista del passat: <i>yesterday, last week, last summer, ago, in 2019</i>.']);

T('en_irr_past',[
 H('Què és')+'Els verbs <b>irregulars</b> no fan el passat amb -ed: cada un té una forma pròpia que cal aprendre de memòria. Són pocs, però són els verbs que més es fan servir: '+ex('I went to the beach and I swam.','Vaig anar a la platja i vaig nedar.'),
 H('Els més freqüents')+tb(['Verb','Passat','Català'],[['go','<b>went</b>','anar'],['have','<b>had</b>','tenir, prendre'],['see','<b>saw</b>','veure'],['eat','<b>ate</b>','menjar'],['make','<b>made</b>','fer, fabricar'],['get','<b>got</b>','aconseguir, arribar'],['take','<b>took</b>','agafar, dur'],['come','<b>came</b>','venir'],['buy','<b>bought</b>','comprar'],['write','<b>wrote</b>','escriure'],['swim','<b>swam</b>','nedar'],['do','<b>did</b>','fer']]),
 H('Exemples')+exs([['We had pizza for dinner.','Vàrem sopar pizza.'],['She saw a dolphin.','Va veure un dofí.'],['I bought a new rucksack.','Vaig comprar una motxilla nova.'],['They came to my party.','Varen venir a la meva festa.'],['He wrote a letter to his grandma.','Va escriure una carta a la seva padrina.'],['The film began at six.','La pel·lícula va començar a les sis.']]),
 H('Aprèn-los per famílies')+'<b>-ought / -aught</b>: buy → bought, bring → brought, think → thought, catch → caught, teach → taught.<br><b>i → a</b>: sing → sang, drink → drank, swim → swam, begin → began, ring → rang.<br><b>Iguals que el verb</b>: put → put, cut → cut, let → let, hit → hit.<br><b>-ew</b>: fly → flew, grow → grew, know → knew, draw → drew, throw → threw.<br><b>Acaben en -t</b>: sleep → slept, feel → felt, leave → left, lose → lost, send → sent.',
 H('Errors típics')+'No els facis regulars: mai '+no('goed')+', '+no('eated')+', '+no('buyed')+' ni '+no('swimmed')+'. Tampoc hi afegeixis -ed: '+no('wented')+'. El passat irregular també és igual per a totes les persones: <i>I went, she went, they went</i>.',
 H('Truc')+'Fes targetes: a una cara el verb (<i>go</i>) i a l\'altra el passat (<i>went</i>). Aprèn-ne 5 cada dia i digues-los en veu alta com una cançó: <i>go-went, see-saw, eat-ate</i>. Els tens tots a la <b>Taula de verbs</b> de la pàgina d\'Anglès.']);

T('en_past',[
 H('Què és')+'El <b>past simple</b> serveix per explicar coses acabades del passat: el que vares fer ahir, les vacances, un conte, la història. És el temps verbal de les narracions: '+ex('Last summer we went to Menorca.','L\'estiu passat vàrem anar a Menorca.'),
 H('La forma')+'Afirmativa: subjecte + <b>verb en passat</b>. Els regulars afegeixen <b>-ed</b> (play → played) i els irregulars tenen una forma pròpia (go → went). És igual per a totes les persones.'+tb(['','Regular','Irregular'],[['I','I <b>visited</b> my aunt.','I <b>saw</b> a film.'],['she','She <b>visited</b> her aunt.','She <b>saw</b> a film.'],['they','They <b>visited</b> their aunt.','They <b>saw</b> a film.']]),
 H('Exemples')+exs([['Yesterday I cleaned my room.','Ahir vaig netejar la meva habitació.'],['We went camping last weekend.','El cap de setmana passat vàrem anar d\'acampada.'],['My sister bought a new bike.','La meva germana es va comprar una bici nova.'],['It snowed a lot last winter.','L\'hivern passat va nevar molt.'],['The children played in the park and then they had lunch.','Els infants varen jugar al parc i després varen dinar.'],['Christopher Columbus arrived in America in 1492.','Cristòfor Colom va arribar a Amèrica el 1492.']]),
 H('Paraules pista')+'Si a la frase hi ha alguna d\'aquestes paraules, gairebé segur que va en past simple: <b>yesterday</b> (ahir), <b>last</b> night / week / year (passat), <b>two days ago</b> (fa dos dies), <b>in 2010</b>, <b>when I was little</b> (quan era petit). <b>Ago</b> va darrere: <i>three years <b>ago</b></i> (fa tres anys).',
 H('Ortografia (regulars)')+'like → like<b>d</b> · study → stud<b>ied</b> · play → play<b>ed</b> · stop → sto<b>pp</b>ed.',
 H('Errors típics')+'No barregis el present i el passat a la mateixa història: '+no('Yesterday I go')+' → <i>Yesterday I <b>went</b></i>. No posis -s al passat: '+no('she wents')+'. No facis regulars els irregulars: '+no('runned')+' → <i>ran</i>.',
 H('Truc')+'Quan llegeixis o escriguis una història, subratlla els verbs: si parla del passat, tots han d\'anar en passat. Per als irregulars, mira la <b>Taula de verbs</b>.']);

T('en_past_neg',[
 H('Què és')+'Per dir que una cosa <b>no</b> va passar o per <b>preguntar</b> sobre el passat, el past simple fa servir l\'auxiliar <b>did</b> (didn\'t a la negativa). I aleshores el verb principal torna a l\'<b>infinitiu</b>.',
 H('La forma')+tb(['','Forma','Exemple'],[['Afirmativa','subjecte + verb en passat','She <b>went</b> to the park.'],['Negativa','subjecte + <b>didn\'t</b> + infinitiu','She <b>didn\'t go</b> to the park.'],['Pregunta','<b>Did</b> + subjecte + infinitiu...?','<b>Did</b> she <b>go</b> to the park?'],['Resposta curta','Yes, ... <b>did</b>. / No, ... <b>didn\'t</b>.','Yes, she did. / No, she didn\'t.'],['Pregunta amb wh-','wh- + <b>did</b> + subjecte + infinitiu...?','<b>Where did</b> she <b>go</b>?']])+'<b>didn\'t</b> = did not. És igual per a totes les persones.',
 H('Exemples')+exs([['I didn\'t see the rainbow.','No vaig veure l\'arc de Sant Martí.'],['We didn\'t have a torch.','No teníem llanterna.'],['It didn\'t rain yesterday.','Ahir no va ploure.'],['Did you like the film? — Yes, I did.','T\'agradà la pel·lícula? — Sí.'],['Did they win the match? — No, they didn\'t.','Varen guanyar el partit? — No.'],['What did you eat? — I ate a sandwich.','Què vares menjar? — Vaig menjar un entrepà.']]),
 H('Casos especials')+'El verb <b>to be</b> no fa servir did: <i>I <b>wasn\'t</b> tired. <b>Were</b> you at home?</i> (mai '+no('didn\'t was')+'). Amb <b>could</b> tampoc: <i>I couldn\'t swim.</i> I a la resposta curta no repetim el verb principal: <i>Yes, I did</i>, no '+no('Yes, I went')+'.',
 H('Errors típics')+'L\'error més típic: posar el passat dues vegades. <b>Did</b> ja diu que és passat, així que el verb va en infinitiu. Mai '+no('didn\'t went')+' → <i>didn\'t <b>go</b></i>. Mai '+no('Did you saw...?')+' → <i>Did you <b>see</b>...?</i> Mai '+no('didn\'t played')+' → <i>didn\'t <b>play</b></i>.',
 H('Truc')+'<b>Només un passat per frase.</b> Si ja hi ha <i>did</i> o <i>didn\'t</i>, el verb es queda net, com al diccionari: <i>did ... go, did ... eat, didn\'t ... buy</i>.']);

/* =====================================================================
   UNIT 1 · Camping (d'acampada)
   ===================================================================== */
T('en_voc_camping',[
 H('Per a què serveix')+'Amb aquestes paraules pots preparar la motxilla per anar d\'acampada i explicar què vares fer: '+ex('Don\'t forget your sleeping bag and a torch!','No t\'oblidis el sac de dormir i una llanterna!'),
 H('Les paraules, agrupades')+vocTb('en_voc_camping',[['Per dormir',['tent','sleeping bag','blanket','campsite']],['A la motxilla',['rucksack','water bottle','torch','map','compass','penknife','matches']],['Per menjar',['bowl','cup','plate','campfire']],['Per cuidar-te',['first aid kit','sun cream','insect repellent']]]),
 H('Frases útils')+exs([['We put up the tent.','Vàrem muntar la tenda.'],['I need my torch. It\'s dark!','Necessit la llanterna. És fosc!'],['Let\'s light a campfire.','Encenguem una foguera.'],['Use the compass to find the way.','Fes servir la brúixola per trobar el camí.'],['Have you got the first aid kit?','Tens la farmaciola?']]),
 H('Paraules compostes')+'Moltes paraules d\'acampada són dues paraules juntes. En anglès, la paraula important va al <b>final</b>: <i>sleeping <b>bag</b></i> (un sac per dormir), <i>water <b>bottle</b></i> (una botella per a l\'aigua), <i>camp<b>fire</b></i> (un foc de campament). En català, l\'ordre és al revés.',
 H('Compte!')+'<b>Torch</b> és anglès britànic; als Estats Units diuen <b>flashlight</b>. El mateix amb <b>rucksack</b> i <b>backpack</b> (motxilla). <b>Matches</b> (llumins) gairebé sempre va en plural, i <b>a match</b> també vol dir «un partit». <b>Campsite</b> és el càmping (el lloc); <i>camping</i> és l\'activitat.',
 H('Errors típics')+'No diguis '+no('bag sleeping')+': el nom principal va al final → <i>sleeping bag</i>. No escriguis '+no('compas')+' → <i>compa<b>ss</b></i> (dues s). I <b>first aid kit</b> s\'escriu amb <i>aid</i> (ajuda), no '+no('first aids kit')+'.',
 H('Truc')+TRUC_VOC+' Imagina que fas la motxilla de veres: digues en veu alta cada cosa que hi poses, en anglès.']);

T('en_verb_to',[
 H('Què és')+'Quan un verb en porta un altre darrere, molts cops el segon va amb <b>to</b> + infinitiu. En català diem «vull <b>anar</b>», i en anglès «I want <b>to go</b>».',
 H('La forma')+'<b>verb 1 + to + verb 2 (infinitiu)</b>'+tb(['Verb','Català','Exemple'],[['want to','voler','I <b>want to go</b> camping.'],['need to','necessitar, haver de','We <b>need to buy</b> matches.'],['try to','intentar','He <b>tried to light</b> the fire.'],['decide to','decidir','They <b>decided to stay</b>.'],['learn to','aprendre a','She <b>learnt to swim</b>.'],['forget to','oblidar-se de','I <b>forgot to bring</b> my torch.'],['hope to','esperar','We <b>hope to see</b> a deer.'],['would like to','m\'agradaria','I\'<b>d like to sleep</b> in a tent.']]),
 H('Exemples')+exs([['I want to learn to dive.','Vull aprendre a bussejar.'],['We tried to find the river.','Vàrem intentar trobar el riu.'],['She doesn\'t want to sleep outside.','No vol dormir a fora.'],['Do you want to come?','Vols venir?'],['They forgot to close the tent.','Es varen oblidar de tancar la tenda.'],['I need to go to the toilet.','Necessit anar al lavabo.']]),
 H('Com canvia el temps')+'Només el <b>primer verb</b> canvia de temps; el de darrere de <b>to</b> sempre queda en infinitiu: <i>She <b>wants</b> to go</i> (present) · <i>She <b>wanted</b> to go</i> (passat) · <i>She <b>didn\'t want</b> to go</i> (negativa) · <i><b>Does</b> she <b>want</b> to go?</i> (pregunta).',
 H('Ask / tell + persona + to')+'Per demanar o dir a algú que faci una cosa: <i>Mum <b>asked me to help</b>.</i> (La mare em va demanar que l\'ajudàs.) · <i>The teacher <b>told us to be</b> quiet.</i> (El mestre ens va dir que féssim silenci.)',
 H('Errors típics')+'No t\'oblidis el <b>to</b>: '+no('I want go')+' → <i>I want <b>to</b> go</i>. El verb de darrere no porta -s ni -ed: '+no('she wants to goes')+', '+no('I tried to lighted')+'. Però amb <b>can, must, should</b> no hi ha to: <i>I can go</i>, no '+no('I can to go')+'.',
 H('Truc')+'Pensa en «<b>to</b>» com un pont entre dos verbs: el primer canvia, el segon es queda quiet a l\'altra banda del pont.']);

T('en_irr_inf',[
 H('Per a què serveix')+'Quan llegim un text en passat trobam formes com <i>bought, went, caught</i>. Per entendre-les i trobar-les al diccionari, hem de saber <b>de quin verb venen</b> (l\'infinitiu): '+ex('Yesterday I bought a map.','Ahir vaig comprar un mapa.')+' → <i>bought</i> ve de <b>buy</b>.',
 H('Les tres formes')+'Cada verb té tres formes: infinitiu (el del diccionari), passat i participi. Al diccionari i a la Taula de verbs, el verb surt sempre en <b>infinitiu</b>.'+tb(['Passat','Infinitiu','Català'],[['went','<b>go</b>','anar'],['saw','<b>see</b>','veure'],['brought','<b>bring</b>','dur, portar'],['caught','<b>catch</b>','agafar, atrapar'],['left','<b>leave</b>','partir, deixar'],['found','<b>find</b>','trobar'],['slept','<b>sleep</b>','dormir'],['ran','<b>run</b>','córrer']]),
 H('Exemples')+exs([['We slept in a tent.','Vàrem dormir en una tenda. (slept → sleep)'],['He caught a fish.','Va agafar un peix. (caught → catch)'],['They found a cave.','Varen trobar una cova. (found → find)'],['She took some photos.','Va fer unes fotos. (took → take)'],['I lost my compass.','Vaig perdre la brúixola. (lost → lose)']]),
 H('Parelles que s\'assemblen')+'Compte amb els verbs que es poden confondre: <b>thought</b> (think, pensar) / <b>taught</b> (teach, ensenyar) / <b>brought</b> (bring, dur) / <b>bought</b> (buy, comprar). <b>Left</b> ve de <i>leave</i> (partir), no de «left» (esquerra). <b>Felt</b> ve de <i>feel</i> (sentir-se) i <b>fell</b> de <i>fall</i> (caure).',
 H('Errors típics')+'No treguis l\'infinitiu llevant lletres a l\'atzar: <i>bought</i> no ve de '+no('bough')+' sinó de <b>buy</b>. I recorda que a les negatives i preguntes es fa servir l\'infinitiu: <i>I didn\'t <b>find</b></i>, no '+no('didn\'t found')+'.',
 H('Truc')+'Digues els verbs en parelles de memòria, de les dues bandes: <i>go-went, went-go</i>. Quan dubtis, busca la forma a la columna del passat de la <b>Taula de verbs</b> i mira a quina fila és.']);

/* =====================================================================
   UNIT 2 · Talent show (espectacle de talents)
   ===================================================================== */
T('en_voc_talent',[
 H('Per a què serveix')+'Per dir què sap fer cadascú i parlar d\'un concurs o un espectacle: '+ex('My cousin can juggle and tell jokes.','El meu cosí sap fer malabars i contar acudits.'),
 H('Les paraules, agrupades')+vocTb('en_voc_talent',[['Talents (accions)',['juggle','do cartwheels','do acrobatics','do tricks','make sculptures','paint portraits','play instruments','street dance','read poetry','tell jokes','sing','act','practise']],['L\'espectacle',['stage','audience','competition','prize','winner']]]),
 H('Frases útils')+exs([['What can you do? — I can do magic tricks.','Què saps fer? — Sé fer trucs de màgia.'],['She\'s good at painting portraits.','Pinta molt bé retrats.'],['He practises every day.','Practica cada dia.'],['The audience clapped a lot.','El públic va aplaudir molt.'],['Who won the prize?','Qui va guanyar el premi?']]),
 H('Verbs que van junts')+'Fixa\'t quin verb va amb cada activitat: <b>do</b> cartwheels / acrobatics / tricks · <b>make</b> sculptures · <b>paint</b> portraits · <b>play</b> instruments · <b>tell</b> jokes · <b>read</b> poetry. Aprèn-les com un bloc.',
 H('Compte!')+'En anglès britànic, el verb és <b>practise</b> (amb s) i el nom <b>practice</b> (amb c). Als Estats Units ho escriuen tot amb c. <b>Audience</b> és el públic (un grup), i va en singular: <i>The audience <b>was</b> great.</i>',
 H('Errors típics')+'No diguis '+no('make jokes')+' → <i><b>tell</b> jokes</i>. No diguis '+no('do sculptures')+' → <i><b>make</b> sculptures</i>. <b>Juggle</b> s\'escriu amb doble g.',
 H('Truc')+TRUC_VOC+' Imagina\'t presentant el concurs: <i>And now... Laura can juggle!</i>']);

T('en_better_at',[
 H('Què és')+'Per dir que algú fa bé (o malament) una activitat fem servir <b>good at / bad at</b>. Com que <b>good</b> i <b>bad</b> són irregulars, per comparar diem <b>better at</b> (millor) i <b>the best at</b> (el millor).',
 H('La forma')+tb(['Adjectiu','Comparatiu (+ than)','Superlatiu'],[['good (bo)','<b>better</b> (millor)','<b>the best</b> (el millor)'],['bad (dolent)','<b>worse</b> (pitjor)','<b>the worst</b> (el pitjor)']])+'<b>be + good at + verb -ing</b> (o un nom): <i>I\'m good at <b>drawing</b>. I\'m good at <b>maths</b>.</i>',
 H('Exemples')+exs([['I\'m good at singing.','Cant bé. / Se\'m dona bé cantar.'],['My brother is bad at telling jokes.','El meu germà conta malament els acudits.'],['Lucy is better at juggling than me.','La Lucy fa malabars millor que jo.'],['I\'m worse at dancing than my sister.','Ballo pitjor que la meva germana.'],['Who is the best at acting?','Qui és el millor actuant?'],['Tom is the worst at cooking in my family.','En Tom és el que cuina pitjor de la família.']]),
 H('Ortografia de -ing')+'Darrere de <b>at</b>, el verb porta <b>-ing</b>: sing → sing<b>ing</b> · dance → danc<b>ing</b> (perd la e) · swim → swi<b>mm</b>ing (dobla la consonant) · juggle → juggl<b>ing</b>.',
 H('Errors típics')+'Mai '+no('gooder')+' ni '+no('more good')+' → <i>better</i>. Mai '+no('the goodest')+' → <i>the best</i>. Mai '+no('badder')+' → <i>worse</i>. No diguis '+no('good in')+' → <i>good <b>at</b></i>. I darrere at, -ing: '+no('good at sing')+' → <i>good at sing<b>ing</b></i>.',
 H('Truc')+'Recorda la família: <b>good – better – the best</b> i <b>bad – worse – the worst</b>. El comparatiu va amb <b>than</b> (que) i el superlatiu, amb <b>the</b>.']);

T('en_compar',[
 H('Què és')+'El <b>comparatiu</b> serveix per comparar <b>dues</b> coses o persones. Sempre va seguit de <b>than</b> (que): '+ex('A dog is bigger than a cat.','Un ca és més gros que un moix.'),
 H('La regla')+tb(['Adjectiu','Com es fa','Exemples'],[['curt (1 síl·laba)','+ <b>-er</b>','tall → tall<b>er</b>, fast → fast<b>er</b>, old → old<b>er</b>'],['acaba en -e','+ <b>-r</b>','nice → nice<b>r</b>, large → large<b>r</b>'],['vocal + consonant','dobla + <b>-er</b>','big → bi<b>gg</b>er, hot → ho<b>tt</b>er, thin → thi<b>nn</b>er'],['acaba en -y','y → <b>-ier</b>','happy → happ<b>ier</b>, easy → eas<b>ier</b>, funny → funn<b>ier</b>'],['llarg (2-3 síl·labes o més)','<b>more</b> + adjectiu','more beautiful, more expensive, more interesting'],['irregulars','forma pròpia','good → <b>better</b>, bad → <b>worse</b>, far → <b>further</b>']]),
 H('Exemples')+exs([['My brother is taller than me.','El meu germà és més alt que jo.'],['Today is hotter than yesterday.','Avui fa més calor que ahir.'],['Maths is easier than English for me.','Per a mi, les mates són més fàcils que l\'anglès.'],['This film is more interesting than that one.','Aquesta pel·lícula és més interessant que aquella.'],['Your idea is better than mine.','La teva idea és millor que la meva.']]),
 H('Altres maneres de comparar')+'<b>as ... as</b> = tan ... com: <i>I\'m <b>as tall as</b> my sister.</i> (Som tan alt com la meva germana.) · <b>not as ... as</b> = no tan ... com: <i>A cat is <b>not as big as</b> a horse.</i>',
 H('Errors típics')+'No posis les dues coses: mai '+no('more bigger')+' → <i>bigger</i>. No diguis '+no('beautifuller')+' → <i>more beautiful</i>. No confonguis <b>than</b> (que) amb <b>then</b> (després): '+no('taller then')+' → <i>taller <b>than</b></i>.',
 H('Truc')+'Compta les síl·labes: una síl·laba → <b>-er</b>; tres o més → <b>more</b>. Les de dues acabades en -y fan <b>-ier</b> (happy, easy, busy).']);

T('en_super',[
 H('Què és')+'El <b>superlatiu</b> diu quin és el número u d\'un grup (el més alt, el més ràpid, el millor). Sempre porta <b>the</b> davant: '+ex('The cheetah is the fastest animal in the world.','El guepard és l\'animal més ràpid del món.'),
 H('La regla')+tb(['Adjectiu','Comparatiu','Superlatiu'],[['curt: tall','tall<b>er</b>','<b>the</b> tall<b>est</b>'],['acaba en -e: nice','nice<b>r</b>','<b>the</b> nice<b>st</b>'],['vocal + consonant: big','bi<b>gg</b>er','<b>the</b> bi<b>gg</b>est'],['acaba en -y: funny','funn<b>ier</b>','<b>the</b> funn<b>iest</b>'],['llarg: beautiful','more beautiful','<b>the most</b> beautiful'],['good','better','<b>the best</b>'],['bad','worse','<b>the worst</b>']]),
 H('Exemples')+exs([['Mount Everest is the highest mountain in the world.','L\'Everest és la muntanya més alta del món.'],['Laura is the youngest in my class.','La Laura és la més jove de la classe.'],['It was the best day of my life!','Va ser el millor dia de la meva vida!'],['This is the most expensive restaurant in town.','Aquest és el restaurant més car del poble.'],['Who is the funniest person in your family?','Qui és la persona més divertida de la teva família?']]),
 H('In o of?')+'Darrere del superlatiu, per dir el grup: <b>in</b> + un lloc o un grup (<i>in the world, in my class, in the family</i>) i <b>of</b> + un període o un nombre (<i>of the year, of my life, of the three</i>).',
 H('Comparatiu o superlatiu?')+'Dues coses → comparatiu + than: <i>A dog is <b>bigger than</b> a cat.</i> Tres o més → superlatiu amb the: <i>The whale is <b>the biggest</b> animal.</i>',
 H('Errors típics')+'No t\'oblidis el <b>the</b>: '+no('She is tallest')+' → <i>She is <b>the</b> tallest</i>. No posis dues vegades: '+no('the most biggest')+' → <i>the biggest</i>. No diguis '+no('the goodest')+' → <i>the best</i>.',
 H('Truc')+'<b>-er</b> per a dos, <b>-est</b> per al número u. I el número u sempre porta <b>the</b>, com una medalla d\'or.']);

/* =====================================================================
   UNIT 3 · International food (menjar del món)
   ===================================================================== */
T('en_voc_dishes',[
 H('Per a què serveix')+'Per parlar de plats de diferents països, de com són de gust i d\'una recepta: '+ex('Noodles are from China. This curry is very spicy!','Els fideus són de la Xina. Aquest curri pica molt!'),
 H('Les paraules, agrupades')+vocTb('en_voc_dishes',[['Plats del món',['curry','dumplings','fish and chips','kebabs','noodles','rice and beans','stew']],['De quin gust és',['spicy','sweet','salty','sour','delicious','disgusting']],['Coberts',['fork','knife','spoon','chopsticks']],['A la cuina',['recipe','cook','taste']]]),
 H('Frases útils')+exs([['What\'s your favourite dish?','Quin és el teu plat preferit?'],['Fish and chips is from the UK.','El peix amb patates és del Regne Unit.'],['It tastes sweet.','Té gust dolç.'],['In Japan people eat with chopsticks.','Al Japó la gent menja amb bastonets.'],['Can I taste it?','El puc tastar?']]),
 H('Paraules iguals o semblants')+'Moltes paraules de plats es diuen gairebé igual en català: <i>paella, sushi, tacos, pizza, curry</i>. En canvi, els gustos són molt diferents: <b>spicy / hot</b> (picant), <b>salty</b> (salat), <b>sour</b> (agre).',
 H('Compte!')+'<b>Knife</b> (ganivet) té una k que no sona, i el plural és <b>knives</b>. <b>Hot</b> vol dir calent, però també picant. <b>Cook</b> és cuinar i també cuiner. <b>Taste</b> és tastar i també gust.',
 H('Errors típics')+'No diguis '+no('It\'s very salt')+' → <i>It\'s very <b>salty</b></i> (salt és la sal). No escriguis '+no('delicius')+' → <i>delic<b>ious</b></i>. <b>Chopsticks</b> va en plural: <i>a pair of chopsticks</i>.',
 H('Truc')+TRUC_VOC+' Fes el menú d\'un restaurant imaginari amb plats de quatre països.']);

T('en_want_obj',[
 H('Què és')+'Per dir que volem que <b>una altra persona</b> faci una cosa, en anglès no diem «want that». Fem servir <b>want + persona + to + verb</b>: '+ex('My mum wants me to help in the kitchen.','La mare vol que l\'ajudi a la cuina.'),
 H('La forma')+'<b>want / ask / tell + pronom complement + to + verb</b>'+tb(['Subjecte','Complement'],[['I','<b>me</b>'],['you','<b>you</b>'],['he','<b>him</b>'],['she','<b>her</b>'],['it','<b>it</b>'],['we','<b>us</b>'],['they','<b>them</b>']]),
 H('Exemples')+exs([['I want you to try this curry.','Vull que tastis aquest curri.'],['The chef wants us to wash our hands.','El cuiner vol que ens rentem les mans.'],['Dad asked me to set the table.','El pare em va demanar que parés la taula.'],['The teacher told them to be quiet.','El mestre els va dir que fessin silenci.'],['Do you want me to cook?','Vols que cuini jo?'],['She doesn\'t want him to eat the cake.','No vol que ell es mengi el pastís.']]),
 H('Want, ask i tell')+'<b>want</b> (voler que) · <b>ask</b> (demanar que, amb amabilitat) · <b>tell</b> (dir que, és més una ordre). En negativa, el <b>not</b> va davant del to: <i>She told me <b>not to</b> touch it.</i> (Em va dir que no ho toqués.)',
 H('Errors típics')+'Mai '+no('I want that you help me')+' → <i>I want <b>you to</b> help me</i>. Fes servir el pronom complement: '+no('She wants I to go')+' → <i>She wants <b>me</b> to go</i>. No t\'oblidis el to: '+no('He wants me help')+' → <i>He wants me <b>to</b> help</i>.',
 H('Truc')+'L\'ordre és sempre el mateix: <b>qui vol + a qui + to + què</b>. <i>Mum (qui) wants me (a qui) to cook (què).</i>']);

T('en_purpose',[
 H('Què és')+'Per explicar <b>per a què</b> fem una cosa (la finalitat), en anglès posam <b>to + verb</b>: '+ex('I went to the shop to buy some rice.','Vaig anar a la botiga per comprar arròs.'),
 H('La forma')+'<b>acció + to + verb (infinitiu)</b>. On en català diem «per + verb», en anglès diem «to + verb».'+tb(['Català','Anglès'],[['per comprar','<b>to buy</b>'],['per aprendre','<b>to learn</b>'],['per veure','<b>to see</b>'],['per no fer tard','<b>not to be</b> late']]),
 H('Exemples')+exs([['We use a knife to cut the bread.','Feim servir un ganivet per tallar el pa.'],['She went to Italy to learn to cook pasta.','Va anar a Itàlia per aprendre a cuinar pasta.'],['I got up early to make breakfast.','Em vaig aixecar d\'hora per fer el berenar.'],['He saved money to buy a bike.','Va estalviar doblers per comprar una bici.'],['Why did you go to the market? — To buy fruit.','Per què vares anar al mercat? — Per comprar fruita.']]),
 H('Respondre a «Why?»')+'A una pregunta amb <b>Why...?</b> (per què) podem respondre només amb <b>To + verb</b>: <i>Why are you here? — <b>To see</b> you!</i> També podem respondre amb <b>because</b> (perquè): <i>Because I wanted to see you.</i>',
 H('For + nom')+'Amb un <b>nom</b> sí que fem servir <b>for</b>: <i>I went to the shop <b>for</b> some bread.</i> · <i>This knife is <b>for</b> cutting meat.</i> (for + verb -ing, quan expliquem per a què serveix un objecte).',
 H('Errors típics')+'És un error molt típic dir '+no('for buy')+' o '+no('for to buy')+'. Recorda: «per + verb» → <b>to</b> + verb: <i>I came <b>to</b> help</i>.',
 H('Truc')+'Si darrere de «per» hi ha un <b>verb</b>, en anglès posa <b>to</b>. Si hi ha una <b>cosa</b>, posa <b>for</b>.']);

T('en_voc_food',[
 H('Per a què serveix')+'Per anar a comprar, fer una llista de la compra i dir quantitats: '+ex('Can I have a bottle of water and a slice of bread, please?','Em pot donar una botella d\'aigua i una llesca de pa, per favor?'),
 H('Les paraules, agrupades')+vocTb('en_voc_food',[['Aliments bàsics',['rice','meat','chicken','vegetables','salt','sugar','honey','butter','flour','oil']],['Fruita i verdura',['onion','lettuce','grapes','peach','pear','lemon','pineapple','watermelon']],['Menjars i begudes',['juice','soup','sandwich','biscuits']],['Envasos i quantitats',['a bottle of','a glass of','a piece of','a slice of','a bowl of','a packet of','a can of']]]),
 H('Com es diuen les quantitats')+'Moltes coses no es poden comptar (<i>water, bread, rice, butter</i>). Per dir-ne una quantitat fem servir un envàs o una porció + <b>of</b>: <i>a <b>bottle of</b> water, a <b>slice of</b> bread, a <b>packet of</b> rice, two <b>glasses of</b> juice, a <b>bowl of</b> soup, a <b>piece of</b> cake</i>.',
 H('Frases útils')+exs([['We need some flour and two eggs.','Necessitam farina i dos ous.'],['I\'d like a glass of orange juice.','Voldria un tassó de suc de taronja.'],['There\'s a can of tomatoes in the cupboard.','Hi ha una llauna de tomàtigues a l\'armari.'],['How much sugar do we need?','Quant de sucre necessitam?'],['Two pieces of pizza, please.','Dos trossos de pizza, per favor.']]),
 H('Compte!')+'<b>Vegetables</b> i <b>grapes</b> normalment van en plural (<i>I like grapes</i>). <b>Biscuits</b> és britànic; als Estats Units diuen <b>cookies</b>. <b>Can</b> (llauna) també és el verb «poder»; en britànic també es diu <b>tin</b>.',
 H('Errors típics')+'No posis plural als noms que no es compten: '+no('breads')+', '+no('rices')+' → <i>some bread, two slices of bread</i>. En plural, canvia l\'envàs: <i>two bottle<b>s</b> of water</i>, no '+no('two bottle of waters')+'.',
 H('Truc')+TRUC_VOC+' Fes la llista de la compra de casa teva en anglès, amb quantitats: <i>a packet of rice, two bottles of milk...</i>']);

T('en_quant',[
 H('Què és')+'Hi ha noms que es poden <b>comptar</b> (<i>an apple, two apples</i>) i noms que <b>no</b> es poden comptar (<i>milk, water, bread, rice, money, sugar</i>). Segons el tipus de nom fem servir <b>some / any</b> i <b>much / many</b>.',
 H('Some i any')+tb(['','Comptables (plural)','No comptables'],[['Afirmativa: <b>some</b> (uns, una mica de)','There are <b>some</b> apples.','There is <b>some</b> milk.'],['Negativa: <b>any</b> (cap, gens de)','There aren\'t <b>any</b> apples.','There isn\'t <b>any</b> milk.'],['Pregunta: <b>any</b>','Are there <b>any</b> apples?','Is there <b>any</b> milk?']]),
 H('Much, many i a lot of')+tb(['','Comptables','No comptables'],[['Molts / molt','<b>many</b> apples','<b>much</b> milk'],['Quants? / Quant?','<b>How many</b> apples?','<b>How much</b> milk?'],['Frases afirmatives','<b>a lot of</b> apples','<b>a lot of</b> milk']])+'<b>Much</b> i <b>many</b> s\'usen sobretot a les negatives i a les preguntes. A les afirmatives és més natural <b>a lot of</b> (o <i>lots of</i>).',
 H('Exemples')+exs([['We need some eggs for the cake.','Necessitam ous per al pastís.'],['There isn\'t any sugar left.','No queda gens de sucre.'],['Have you got any brothers?','Tens germans?'],['How many people are coming?','Quantes persones vénen?'],['How much water do you drink?','Quanta aigua beus?'],['I don\'t eat much meat, but I eat a lot of vegetables.','No menj gaire carn, però menj moltes verdures.']]),
 H('Casos especials')+'Per oferir o demanar coses amb amabilitat, fem servir <b>some</b> a la pregunta: <i>Would you like <b>some</b> juice?</i> · <i>Can I have <b>some</b> water?</i> <b>Money</b> no es compta: <i>How <b>much</b> money?</i> <b>People</b> és plural: <i>How <b>many</b> people?</i>',
 H('Errors típics')+'No diguis '+no('How many money')+' → <i>How <b>much</b> money</i>. No diguis '+no('There aren\'t some')+' → <i>There aren\'t <b>any</b></i>. No posis plural als no comptables: '+no('some breads')+' → <i>some bread</i>.',
 H('Truc')+'Si pots posar un número davant (<i>two apples</i>) → <b>many</b>. Si no pots (<i>two milks</i> no!) → <b>much</b>. I <b>any</b> va amb «no» i amb «?».']);

/* =====================================================================
   UNIT 4 · Music (música)
   ===================================================================== */
T('en_voc_instruments',[
 H('Per a què serveix')+'Per parlar dels instruments, de qui els toca i de com sonen: '+ex('My brother plays the drums very loudly.','El meu germà toca la bateria molt fort.'),
 H('Les paraules, agrupades')+vocTb('en_voc_instruments',[['Instruments de corda',['guitar','electric guitar','violin','cello','harp']],['Instruments de vent',['flute','recorder','saxophone','trumpet','trombone']],['Percussió i teclat',['drums','cymbals','tambourine','keyboard']],['La música i els músics',['orchestra','band','composer','string','loud','quiet']]]),
 H('Frases útils')+exs([['I play the guitar.','Toco la guitarra.'],['Can you play the violin?','Saps tocar el violí?'],['She\'s in a band.','És en un grup de música.'],['The orchestra played very quietly.','L\'orquestra va tocar molt fluix.'],['Turn it down! It\'s too loud.','Abaixa-ho! És massa fort.']]),
 H('Play the + instrument')+'Amb els instruments diem <b>play the</b> + instrument: <i>play <b>the</b> piano, play <b>the</b> drums</i>. Amb els esports, en canvi, no hi ha <i>the</i>: <i>play football</i>. Per dir qui toca, sovint s\'afegeix <b>-ist</b> o <b>-er</b>: <i>guitar<b>ist</b>, violin<b>ist</b>, pian<b>ist</b>, drumm<b>er</b>, trumpet<b>er</b></i>.',
 H('Compte!')+'<b>Recorder</b> és la flauta dolça (la de l\'escola) i <b>flute</b> és la flauta travessera. <b>Drums</b> (bateria) va en plural. <b>Keyboard</b> és el teclat (de música o d\'ordinador). <b>Loud</b> vol dir fort (de volum) i <b>quiet</b>, fluix o silenciós.',
 H('Errors típics')+'No t\'oblidis el <b>the</b>: '+no('I play guitar')+' és americà; a l\'escola diem <i>I play <b>the</b> guitar</i>. No diguis '+no('I touch the piano')+': «tocar» un instrument és <b>play</b>. <b>Violin</b> s\'escriu amb una sola l.',
 H('Truc')+TRUC_VOC+' Escolta una cançó i digues en anglès quins instruments sents.']);

T('en_adverbs',[
 H('Què és')+'Els <b>adjectius</b> diuen com és una cosa o una persona: <i>a <b>beautiful</b> song</i>. Els <b>adverbis de manera</b> diuen <b>com es fa</b> una acció: <i>she sings <b>beautifully</b></i>. En català, molts acaben en <b>-ment</b> (lentament) i en anglès, en <b>-ly</b>.',
 H('Com es formen')+tb(['Adjectiu','Regla','Adverbi'],[['slow, quiet, loud, careful','+ <b>-ly</b>','slow<b>ly</b>, quiet<b>ly</b>, loud<b>ly</b>, careful<b>ly</b>'],['easy, happy, noisy','y → <b>-ily</b>','eas<b>ily</b>, happ<b>ily</b>, nois<b>ily</b>'],['gentle, terrible','-le → <b>-ly</b>','gent<b>ly</b>, terrib<b>ly</b>'],['good','irregular','<b>well</b>'],['fast, hard, late, early','igual que l\'adjectiu','fast, hard, late, early']]),
 H('Exemples')+exs([['He plays the piano beautifully.','Toca el piano molt bé (de manera preciosa).'],['Please speak quietly.','Parla fluix, per favor.'],['She dances well.','Balla bé.'],['The drummer played very loudly.','El bateria va tocar molt fort.'],['Read the instructions carefully.','Llegeix les instruccions amb compte.'],['They ran fast.','Varen córrer molt.']]),
 H('On van')+'L\'adverbi va <b>darrere del verb</b>, o darrere del complement si n\'hi ha: <i>She sings <b>well</b>.</i> · <i>She plays the violin <b>well</b>.</i> (mai entre el verb i el complement: '+no('She plays well the violin')+').',
 H('Comparar adverbis')+'Per comparar com fan una cosa dues persones: adverbis en -ly → <b>more ... than</b>: <i>Ana sings <b>more beautifully than</b> me.</i> Els curts com <i>fast, hard</i> → <b>-er than</b>: <i>He runs <b>faster than</b> me.</i> I <b>well → better</b>: <i>She dances <b>better than</b> me.</i>',
 H('Errors típics')+'L\'error més típic: '+no('goodly')+' o '+no('She sings good')+' → <i>She sings <b>well</b></i>. No posis -ly a <i>fast</i> o <i>hard</i>: '+no('fastly')+'. Compte: <b>hardly</b> vol dir «gairebé no», no «molt fort». I l\'adjectiu va amb noms: <i>a <b>slow</b> song</i>, no '+no('a slowly song')+'.',
 H('Truc')+'Pregunta-te: parlo d\'una <b>cosa</b> (com és?) → adjectiu. Parlo d\'una <b>acció</b> (com es fa?) → adverbi. I recorda: <b>good</b> és com és; <b>well</b> és com es fa.']);

/* =====================================================================
   UNIT 5 · Now and then (abans i ara)
   ===================================================================== */
T('en_voc_media',[
 H('Per a què serveix')+'Per comparar com ens comunicàvem i ens informàvem abans i com ho feim ara: '+ex('My grandparents wrote letters. Now we send text messages.','Els meus padrins escrivien cartes. Ara enviam missatges.'),
 H('Les paraules, agrupades')+vocTb('en_voc_media',[['Abans',['letter','envelope','stamp','typewriter','newspaper','magazine','dictionary','encyclopedia','radio','television','phone call']],['Ara',['email','text message','e-book','website','online game','video call','search']]]),
 H('Frases útils')+exs([['In the past, people wrote letters.','Antigament, la gent escrivia cartes.'],['Now we can make video calls.','Ara podem fer videotrucades.'],['I read the news on a website.','Llegeixo les notícies en una pàgina web.'],['My grandma still reads the newspaper.','La meva padrina encara llegeix el diari.'],['Search for it online.','Cerca-ho a internet.']]),
 H('Abans i ara')+'Per comparar, fem servir <b>in the past / years ago</b> (abans, fa anys) amb el passat, i <b>now / nowadays / today</b> (ara, avui dia) amb el present: <i>Years ago people <b>listened</b> to the radio. Nowadays we <b>watch</b> videos online.</i>',
 H('Compte!')+'<b>Letter</b> vol dir carta i també lletra (de l\'alfabet). <b>Stamp</b> és el segell de correus. <b>Text</b> pot ser un nom (un missatge) i un verb: <i>Text me!</i> (Envia\'m un missatge!). <b>E-mail</b> i <b>e-book</b> es poden escriure amb guió o sense.',
 H('Errors típics')+'No escriguis '+no('enciclopedy')+' → <i>encyclop<b>e</b>dia</i>. No diguis '+no('send a letter by email')+' si és un correu electrònic: <i>send an email</i>. <b>News</b> (notícies) va en singular: <i>The news <b>is</b> on.</i>',
 H('Truc')+TRUC_VOC+' Fes dues columnes, «Then» i «Now», i posa cada paraula a la seva.']);

T('en_could',[
 H('Què és')+'<b>Could / couldn\'t</b> és el passat de <b>can / can\'t</b>. Serveix per dir el que <b>sabíem</b> o <b>podíem</b> fer abans: '+ex('When I was four, I could swim.','Quan tenia quatre anys, ja sabia nedar.'),
 H('La forma')+tb(['','Present','Passat'],[['Afirmativa','I <b>can</b> ride a bike.','I <b>could</b> ride a bike.'],['Negativa','She <b>can\'t</b> read.','She <b>couldn\'t</b> read.'],['Pregunta','<b>Can</b> you swim?','<b>Could</b> you swim?'],['Resposta curta','Yes, I can. / No, I can\'t.','Yes, I could. / No, I couldn\'t.']])+'És igual per a totes les persones, i el verb de darrere va en <b>infinitiu sense to</b>.',
 H('Exemples')+exs([['My grandad could fix radios.','El meu padrí sabia arreglar ràdios.'],['I couldn\'t read when I was three.','No sabia llegir quan tenia tres anys.'],['Fifty years ago people couldn\'t send emails.','Fa cinquanta anys la gent no podia enviar correus.'],['Could you speak English when you were six? — No, I couldn\'t.','Sabies parlar anglès quan tenies sis anys? — No.'],['We couldn\'t go out because it was raining.','No vàrem poder sortir perquè plovia.']]),
 H('Dos significats')+'<b>Could</b> vol dir «sabia fer» (habilitat: <i>I could swim</i>) i també «vaig poder / podia» (possibilitat: <i>We couldn\'t go out</i>). A més, <i>Could you...?</i> serveix per demanar coses amb molta educació: <i><b>Could</b> you help me, please?</i>',
 H('Errors típics')+'El verb de darrere va net: mai '+no('she could reads')+', '+no('I could to swim')+' ni '+no('I could swam')+'. No facis servir did: mai '+no('I didn\'t could')+' → <i>I couldn\'t</i>. I a la pregunta, could va primer: <i>Could you...?</i>',
 H('Truc')+'<b>can → could</b>, <b>can\'t → couldn\'t</b>. La <b>l</b> de could no sona: es pronuncia com «cud».']);

T('en_voc_tech',[
 H('Per a què serveix')+'Per parlar dels aparells que fem servir cada dia i dels grans invents: '+ex('Alexander Graham Bell invented the telephone.','Alexander Graham Bell va inventar el telèfon.'),
 H('Les paraules, agrupades')+vocTb('en_voc_tech',[['Aparells',['mobile phone','tablet','laptop','camera','printer','headphones','telescope','light bulb','wheel']],['Parts i accessoris',['screen','keyboard','battery','charger']],['A internet',['website','email','password','download','print','video game']],['Invents',['invent','invention','inventor']]]),
 H('Frases útils')+exs([['My battery is low. Where\'s the charger?','Tinc poca bateria. On és el carregador?'],['Don\'t tell anyone your password.','No diguis a ningú la teva contrasenya.'],['Can I print this page?','Puc imprimir aquesta pàgina?'],['Who invented the light bulb?','Qui va inventar la bombeta?'],['The wheel is a very old invention.','La roda és un invent molt antic.']]),
 H('Família de paraules')+'Del verb <b>invent</b> (inventar) surten <b>invention</b> (un invent) i <b>inventor</b> (qui inventa). Passa igual amb altres verbs: <i>print → printer</i> (impressora), <i>paint → painter</i>, <i>play → player</i>. La terminació <b>-er / -or</b> vol dir «qui fa» o «la màquina que fa».',
 H('Compte!')+'<b>Mobile phone</b> és britànic; als Estats Units diuen <b>cell phone</b>. <b>Laptop</b> és l\'ordinador portàtil (<i>lap</i> = la falda). <b>Headphones</b> sempre va en plural. Per dir qui va inventar una cosa fem servir el passat: <i>invent<b>ed</b></i>.',
 H('Errors típics')+'No confonguis '+no('an invent')+' → <i>an <b>invention</b></i> (invent és el verb). No escriguis '+no('pasword')+' → <i>pa<b>ss</b>word</i>. No diguis '+no('discharge an app')+' → <i><b>download</b> an app</i>.',
 H('Truc')+TRUC_VOC+' Mira al teu voltant a casa i digues el nom en anglès de cada aparell que vegis.']);

/* =====================================================================
   UNIT 6 · The environment (el medi ambient)
   ===================================================================== */
T('en_voc_energy',[
 H('Per a què serveix')+'Per dir de què estan fetes les coses, com reciclar-les i com estalviar energia: '+ex('This bottle is made of glass. We should use solar power.','Aquesta botella és de vidre. Hauríem de fer servir energia solar.'),
 H('Les paraules, agrupades')+vocTb('en_voc_energy',[['Materials',['glass','plastic','cardboard','aluminium','wood','metal']],['Energia',['electricity','solar power','wind power','water']],['Les tres erres i el reciclatge',['reduce','reuse','recycle','bin','waste']],['Cuidar el planeta',['turn off','save energy','pollution']]]),
 H('Frases útils')+exs([['What\'s it made of? — It\'s made of cardboard.','De què és? — És de cartró.'],['Put the plastic in the yellow bin.','Posa el plàstic al contenidor groc.'],['Turn off the lights when you leave.','Apaga els llums quan surtis.'],['We can reuse this jar.','Podem reutilitzar aquest pot.'],['Wind power is clean energy.','L\'energia eòlica és una energia neta.']]),
 H('Made of')+'Per dir el material fem servir <b>be made of</b> + material: <i>The table <b>is made of</b> wood.</i> També podem posar el material davant del nom, com un adjectiu: <i>a <b>glass</b> bottle, a <b>plastic</b> bag, a <b>wooden</b> box</i>.',
 H('Compte!')+'<b>Glass</b> vol dir vidre i també tassó. En britànic s\'escriu <b>aluminium</b> i en americà <b>aluminum</b>. Els materials no es compten: <i>some plastic</i>, no '+no('a plastic')+' (llevat que diguis <i>a plastic bag</i>). <b>Turn off / switch off</b> = apagar; <b>turn on / switch on</b> = encendre.',
 H('Errors típics')+'No diguis '+no('made by wood')+' → <i>made <b>of</b> wood</i>. No diguis '+no('close the light')+' → <i><b>turn off</b> the light</i>. No escriguis '+no('reciclate')+' → <i>recycle</i>.',
 H('Truc')+TRUC_VOC+' Recorda les tres erres en ordre: <b>reduce, reuse, recycle</b>.']);

T('en_should',[
 H('Què és')+'Fem servir <b>should</b> (hauria de) i <b>shouldn\'t</b> (no hauria de) per donar <b>consells</b> o dir el que està bé o malament fer: '+ex('We should recycle paper.','Hauríem de reciclar el paper.'),
 H('La forma')+tb(['','Forma','Exemple'],[['Afirmativa','subjecte + <b>should</b> + verb','You <b>should</b> walk to school.'],['Negativa','subjecte + <b>shouldn\'t</b> + verb','We <b>shouldn\'t</b> waste water.'],['Pregunta','<b>Should</b> + subjecte + verb...?','<b>Should</b> I turn off the tap?'],['Resposta curta','Yes, ... should. / No, ... shouldn\'t.','Yes, you should.'],['Pregunta amb wh-','wh- + <b>should</b> + subjecte + verb?','<b>What should</b> we do?']])+'<b>shouldn\'t</b> = should not. És igual per a totes les persones.',
 H('Exemples')+exs([['You should turn off the lights.','Hauries d\'apagar els llums.'],['We shouldn\'t throw rubbish on the beach.','No hauríem de tirar fems a la platja.'],['People should use public transport.','La gent hauria d\'anar en transport públic.'],['You shouldn\'t leave the TV on.','No hauries de deixar la tele encesa.'],['What should we do to save energy? — We should use less electricity.','Què hauríem de fer per estalviar energia? — Hauríem de gastar menys electricitat.'],['You look tired. You should go to bed.','Fas cara de cansat. Hauries d\'anar a dormir.']]),
 H('Should o must?')+'<b>Should</b> és un consell (és bona idea). <b>Must</b> és una obligació o una norma (s\'ha de fer per força): <i>You <b>should</b> eat fruit.</i> (és un consell) · <i>You <b>must</b> stop at a red light.</i> (és obligatori).',
 H('Errors típics')+'El verb de darrere va net: mai '+no('should to recycle')+', '+no('she shoulds')+' ni '+no('he should recycles')+'. No facis servir do: mai '+no('Do we should...?')+' ni '+no('don\'t should')+' → <i>Should we...? / shouldn\'t</i>.',
 H('Truc')+'Should = «el meu consell és...». La <b>l</b> no sona: es pronuncia «xud». Per fer una llista de consells per al planeta, comença cada frase amb <i>We should...</i> o <i>We shouldn\'t...</i>']);

T('en_modal',[
 H('Què és')+'<b>Can, could, must</b> i <b>should</b> són verbs <b>modals</b>: verbs especials que es posen davant d\'un altre verb per afegir-hi una idea (saber fer, poder, haver de, aconsellar).',
 H('Per a què serveix cada un')+tb(['Modal','Serveix per...','Exemple'],[['<b>can / can\'t</b>','saber fer, poder, demanar permís','I <b>can</b> swim. <b>Can</b> I go out?'],['<b>could / couldn\'t</b>','saber fer o poder, en el passat','I <b>could</b> read when I was five.'],['<b>must / mustn\'t</b>','obligació / prohibició (norma)','You <b>must</b> wear a helmet. You <b>mustn\'t</b> run.'],['<b>should / shouldn\'t</b>','consell','You <b>should</b> drink water.']]),
 H('Les regles dels modals')+'1. El verb de darrere va en <b>infinitiu sense to</b>: <i>She can <b>swim</b>.</i><br>2. Són <b>iguals per a totes les persones</b> (sense -s): <i>I can, he can, they can.</i><br>3. La negativa es fa afegint <b>not / n\'t</b>: <i>can\'t, couldn\'t, mustn\'t, shouldn\'t</i>.<br>4. A la pregunta, el modal va <b>primer</b>: <i>Can you...? Should I...?</i> (sense do / does / did).',
 H('Exemples')+exs([['Penguins can\'t fly.','Els pingüins no poden volar.'],['You must do your homework.','Has de fer els deures.'],['You mustn\'t touch the paintings.','No pots tocar els quadres (està prohibit).'],['We should help at home.','Hauríem d\'ajudar a casa.'],['Could you see the stars last night?','Vares poder veure les estrelles ahir vespre?']]),
 H('Compte!')+'<b>Mustn\'t</b> vol dir «està prohibit». Si una cosa <b>no cal</b> fer-la, diem <b>don\'t have to</b>: <i>You <b>mustn\'t</b> shout.</i> (no pots cridar) · <i>You <b>don\'t have to</b> come.</i> (no cal que vinguis). <b>Can\'t</b> s\'escriu també <b>cannot</b>, tot junt.',
 H('Errors típics')+'Mai '+no('can swims')+', '+no('can to swim')+' ni '+no('must to go')+'. Mai '+no('Do you can...?')+' → <i>Can you...?</i> Mai '+no('He musts')+' → <i>He must</i>.',
 H('Truc')+'Ordena\'ls de més suau a més fort: <b>should</b> (un consell) → <b>must</b> (una norma). I recorda que tots els modals funcionen igual: modal + verb net.']);

T('en_voc_nature',[
 H('Per a què serveix')+'Per parlar dels paisatges, del temps i de com cuidar el planeta: '+ex('We must protect endangered animals.','Hem de protegir els animals en perill d\'extinció.'),
 H('Les paraules, agrupades')+vocTb('en_voc_nature',[['Paisatges',['forest','desert','river','lake','island','cave','volcano','waterfall','ocean','coast','hill','valley']],['El temps',['storm','wind','fog','thunder','lightning']],['Cuidar el planeta',['rubbish','recycle','pollution','save','protect','glass','plastic bag','endangered animals']]]),
 H('Frases útils')+exs([['There\'s a waterfall in the forest.','Hi ha una cascada al bosc.'],['Majorca is an island.','Mallorca és una illa.'],['Don\'t drop litter!','No tiris fems!'],['Plastic bags are bad for the ocean.','Les bosses de plàstic són dolentes per a l\'oceà.'],['Pandas are endangered animals.','Els pandes són animals en perill d\'extinció.']]),
 H('Noms amb the')+'Els noms propis de rius, mars i oceans porten <b>the</b>: <i>the Ebro, the Mediterranean Sea, the Atlantic Ocean</i>. Els llacs i les muntanyes soles, no: <i>Lake Como, Mount Everest</i>.',
 H('Compte!')+'<b>Island</b> té una s que no sona («ailand»). <b>Rubbish</b> és britànic; als Estats Units diuen <b>trash</b> o <b>garbage</b>; <b>litter</b> és el fem que es tira a terra. <b>Save</b> vol dir estalviar (energia, aigua) i també salvar.',
 H('Errors típics')+'No escriguis '+no('iland')+' → <i>i<b>s</b>land</i>. No diguis '+no('a rubbish')+': rubbish no es compta → <i>some rubbish, a piece of rubbish</i>. No confonguis <b>desert</b> (desert) amb <i>dessert</i> (postres, amb dues s).',
 H('Truc')+TRUC_VOC+' Pensa en un mapa de Mallorca o de Menorca i digues en anglès què hi veus: <i>coast, hills, a cave...</i>']);

/* =====================================================================
   UNIT 7 · Space (l'espai)
   ===================================================================== */
T('en_voc_space',[
 H('Per a què serveix')+'Per parlar de l\'espai, dels planetes i dels viatges espacials: '+ex('Astronauts live on the space station.','Els astronautes viuen a l\'estació espacial.'),
 H('Les paraules, agrupades')+vocTb('en_voc_space',[['El sistema solar',['the sun','Earth','the moon','Mars','Jupiter','planets','stars','space','orbit','gravity']],['Viatjar a l\'espai',['astronaut','rocket','spacecraft','space station','space laboratory','spacesuit','land']],['Ciència-ficció',['alien']]]),
 H('Frases útils')+exs([['The Earth goes round the sun.','La Terra gira al voltant del Sol.'],['Mars is called the red planet.','A Mart li diuen el planeta vermell.'],['The rocket is going to take off.','El coet s\'enlairarà.'],['Astronauts wear spacesuits.','Els astronautes porten vestits espacials.'],['There\'s no gravity in space.','A l\'espai no hi ha gravetat.']]),
 H('Amb the o sense?')+'Diem <b>the sun</b>, <b>the moon</b> i <b>the Earth</b> (amb the, perquè només n\'hi ha un), però els noms dels planetes no porten the: <i>Mars, Jupiter, Venus</i>. <b>Space</b> (l\'espai) tampoc: <i>in space</i>, no '+no('in the space')+'. Els noms dels planetes s\'escriuen amb majúscula.',
 H('Compte!')+'<b>Land</b> vol dir aterrar (i també terra, el sòl). El contrari és <b>take off</b> (enlairar-se). <b>Spacecraft</b> no canvia en plural: <i>two spacecraft</i>. <b>Alien</b> vol dir extraterrestre.',
 H('Errors típics')+'No diguis '+no('in the space')+' → <i>in space</i>. No escriguis '+no('astronaute')+' → <i>astronaut</i>. No diguis '+no('the Mars')+' → <i>Mars</i>.',
 H('Truc')+TRUC_VOC+' Recorda l\'ordre dels planetes amb una frase: <i>My Very Easy Method Just Speeds Up Naming</i> (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune).']);

T('en_going',[
 H('Què és')+'Fem servir <b>be going to + verb</b> per parlar de <b>plans</b> i intencions: coses que ja hem decidit fer en el futur: '+ex('Next summer I\'m going to visit London.','L\'estiu que ve aniré a Londres (ja ho tenc decidit).'),
 H('La forma')+tb(['Persona','Afirmativa','Negativa','Pregunta'],[['I','I\'<b>m going to</b> play','I\'<b>m not going to</b> play','<b>Am</b> I <b>going to</b> play?'],['he / she / it','she\'<b>s going to</b> play','she <b>isn\'t going to</b> play','<b>Is</b> she <b>going to</b> play?'],['you / we / they','they\'<b>re going to</b> play','they <b>aren\'t going to</b> play','<b>Are</b> they <b>going to</b> play?']])+'Respostes curtes: <i>Yes, I am. / No, I\'m not. · Yes, she is. / No, she isn\'t.</i>',
 H('Exemples')+exs([['We\'re going to watch the rocket launch.','Mirarem l\'enlairament del coet.'],['My sister is going to be an astronaut.','La meva germana serà astronauta (és el seu pla).'],['I\'m not going to go to bed late.','No aniré a dormir tard.'],['Are you going to come to the party? — Yes, I am.','Vendràs a la festa? — Sí.'],['What are you going to do this weekend?','Què faràs aquest cap de setmana?'],['Look at those clouds! It\'s going to rain.','Mira aquells núvols! Plourà.']]),
 H('Paraules pista')+'<b>tomorrow</b> (demà), <b>next</b> week / month / year (que ve), <b>this</b> weekend / summer (aquest), <b>tonight</b> (aquest vespre), <b>soon</b> (aviat), <b>in the future</b>. També el fem servir quan <b>veiem</b> que una cosa passarà ara mateix: <i>Be careful! You\'re going to fall!</i>',
 H('Errors típics')+'No t\'oblidis el verb be: '+no('I going to play')+' → <i>I<b>\'m</b> going to play</i>. El verb de darrere va net: '+no('she\'s going to plays')+'. No oblidis el to: '+no('I\'m going play')+'. A la pregunta, be va primer: <i><b>Are</b> you going to...?</i>',
 H('Truc')+'Pensa que és el present continuous de <i>go</i> + <b>to</b> + verb: <i>I am going to + verb</i>. Si pots dir «tenc pensat...», fes servir <i>going to</i>.']);

T('en_will',[
 H('Què és')+'Fem servir <b>will + verb</b> per fer <b>prediccions</b>: dir el que pensam que passarà en el futur, sense que estigui decidit: '+ex('In 2050 people will live on Mars.','L\'any 2050 la gent viurà a Mart.'),
 H('La forma')+tb(['','Forma','Exemple'],[['Afirmativa','subjecte + <b>will</b> (\'ll) + verb','Robots <b>will</b> clean our houses.'],['Negativa','subjecte + <b>won\'t</b> + verb','We <b>won\'t</b> use petrol cars.'],['Pregunta','<b>Will</b> + subjecte + verb...?','<b>Will</b> it rain tomorrow?'],['Resposta curta','Yes, ... will. / No, ... won\'t.','Yes, it will. / No, it won\'t.']])+'<b>won\'t</b> = will not. <b>I\'ll</b> = I will. És igual per a totes les persones.',
 H('Exemples')+exs([['I think it will be sunny tomorrow.','Crec que demà farà sol.'],['Cars will fly in the future.','En el futur els cotxes volaran.'],['People won\'t need keys.','La gent no necessitarà claus.'],['Will we travel to other planets? — Yes, we will.','Viatjarem a altres planetes? — Sí.'],['I\'m sure you\'ll pass the exam.','Segur que aprovaràs l\'examen.'],['Maybe there will be cities under the sea.','Potser hi haurà ciutats davall la mar.']]),
 H('Will o going to?')+'<b>Going to</b> = un pla ja decidit: <i>I\'m going to visit my aunt on Saturday.</i> <b>Will</b> = una predicció o una opinió sobre el futur: <i>I think robots will teach in schools.</i> Paraules que solen anar amb will: <b>I think, I\'m sure, maybe, probably, in the future, in 2100</b>. També fem servir will quan decidim una cosa en aquell moment: <i>I\'m thirsty. — I\'ll get you some water.</i>',
 H('Errors típics')+'El verb de darrere va net: mai '+no('will goes')+', '+no('will to go')+' ni '+no('will went')+'. La negativa és <b>won\'t</b>, no '+no('willn\'t')+'. No facis servir do: mai '+no('Do you will...?')+' → <i>Will you...?</i>',
 H('Truc')+'<b>Will</b> és com una bola de vidre d\'endeví: serveix per endevinar el futur. <b>Going to</b> és com una agenda: hi apuntes els plans.']);

/* =====================================================================
   UNIT 8 · Celebrations (les festes)
   ===================================================================== */
T('en_voc_parade',[
 H('Per a què serveix')+'Per parlar de festes, carnavals, aniversaris i desfilades: '+ex('The children who wore dragon costumes danced in the parade.','Els infants que duien disfresses de drac varen ballar a la desfilada.'),
 H('Les paraules, agrupades')+vocTb('en_voc_parade',[['Festes',['carnival','parade','float','funfair','fireworks','celebrate','decorations']],['Disfresses i personatges',['costume','mask','clown','pirate','dragon','witch','ghost','wizard','dancer','musician']],['Aniversaris',['balloon','present','candles']]]),
 H('Frases útils')+exs([['What are you going to wear for carnival?','Què et posaràs per carnaval?'],['I\'m going to dress up as a pirate.','Em disfressaré de pirata.'],['We watched the fireworks from the beach.','Vàrem mirar els focs artificials des de la platja.'],['Blow out the candles!','Bufa les espelmes!'],['The floats were amazing.','Les carrosses eren increïbles.']]),
 H('Dress up as')+'Per dir de què et disfresses: <b>dress up as</b> + personatge: <i>She dressed up <b>as</b> a witch.</i> Per dir què porta algú: <b>wear</b> (passat <i>wore</i>): <i>He <b>wore</b> a clown costume.</i>',
 H('Compte!')+'<b>Costume</b> és la disfressa (no «costum», que és <i>custom</i>). <b>Fireworks</b> sempre va en plural. <b>Present</b> és un regal (també es diu <b>gift</b>) i també vol dir «present» (ara). <b>Fair</b> o <b>funfair</b> és la fira amb atraccions.',
 H('Errors típics')+'No diguis '+no('disguise of pirate')+' → <i>a pirate costume</i> o <i>dressed up as a pirate</i>. No escriguis '+no('carnaval')+' → <i>carn<b>i</b>val</i>. <b>Wizard</b> és un mag (de contes); un mag que fa trucs és un <i>magician</i>.',
 H('Truc')+TRUC_VOC+' Descriu la darrera festa del teu poble en tres frases: què hi havia, qui hi anava i de què anaven disfressats.']);

T('en_relative',[
 H('Què és')+'Els <b>pronoms relatius</b> uneixen dues idees en una sola frase i expliquen de <b>qui</b>, de <b>què</b> o de <b>quin lloc</b> parlam. En català fem servir «que» o «on».',
 H('La regla')+tb(['Relatiu','Per a...','Exemple'],[['<b>who</b>','persones','A clown is a person <b>who</b> makes people laugh.'],['<b>which</b>','coses i animals','This is the costume <b>which</b> I wore.'],['<b>where</b>','llocs','That\'s the square <b>where</b> the parade starts.'],['<b>that</b>','persones i coses (més informal)','The girl <b>that</b> won is my cousin.']]),
 H('Exemples')+exs([['A musician is someone who plays music.','Un músic és algú que toca música.'],['I\'ve got a mask which glows in the dark.','Tenc una màscara que brilla a les fosques.'],['This is the street where I live.','Aquest és el carrer on visc.'],['The boy who won the prize is in my class.','El nin que va guanyar el premi és a la meva classe.'],['A dragon is an animal which breathes fire.','Un drac és un animal que treu foc.'],['That\'s the park where we had the party.','Aquest és el parc on vàrem fer la festa.']]),
 H('Definicions')+'Els relatius van molt bé per fer <b>definicions</b>, com un diccionari: <i>A <b>baker</b> is a person <b>who</b> makes bread.</i> · <i>A <b>fridge</b> is a machine <b>which</b> keeps food cold.</i> · <i>A <b>library</b> is a place <b>where</b> you can read books.</i>',
 H('Errors típics')+'No facis servir <b>which</b> per a persones: '+no('the girl which won')+' → <i>the girl <b>who</b> won</i>. No facis servir <b>who</b> per a coses: '+no('the mask who I made')+' → <i>the mask <b>which</b> I made</i>. Per als llocs, <b>where</b>, no '+no('which')+'. I no posis «what» com a relatiu: '+no('the costume what I wore')+'.',
 H('Truc')+'Pregunta-te: és una persona? → <b>who</b> («qui»). És una cosa o un animal? → <b>which</b>. És un lloc? → <b>where</b> («on»).']);

/* =====================================================================
   UNIT 9 · Get it right! (evita els errors típics)
   ===================================================================== */
T('en_word_order',[
 H('Què és')+'En anglès, l\'ordre de les paraules és molt important i sovint és diferent del català. En aquest tema repassam tres casos que fan equivocar molt: l\'ordre dels <b>adjectius</b>, on va <b>enough</b> i on va <b>very much</b>.',
 H('Els adjectius van davant')+'En anglès, l\'adjectiu va <b>davant</b> del nom i <b>no porta plural</b>: <i>a <b>red</b> umbrella</i> (un paraigua vermell) · <i>two <b>red</b> umbrellas</i> (no '+no('reds umbrellas')+').',
 H('L\'ordre de diversos adjectius')+tb(['1 Opinió','2 Mida','3 Edat','4 Forma','5 Color','6 Origen','7 Material','Nom'],[['beautiful','big','old','round','red','Spanish','wooden','guitar'],['nice','small','new','square','blue','Italian','plastic','box']])+exs([['a lovely little dog','un ca petit preciós'],['a big old house','una casa gran i vella'],['a beautiful old Spanish guitar','una guitarra espanyola vella i preciosa'],['a small round plastic table','una tauleta rodona de plàstic']]),
 H('Enough')+'<b>Enough</b> (prou, suficient) va <b>darrere</b> de l\'adjectiu: <i>big <b>enough</b></i>, <i>old <b>enough</b></i>. Però <b>davant</b> d\'un nom: <i><b>enough</b> money</i>.<br>'+exs([['This tent isn\'t big enough for four people.','Aquesta tenda no és prou gran per a quatre persones.'],['I\'m not old enough to drive.','No som prou gran per conduir.'],['We haven\'t got enough chairs.','No tenim prou cadires.']]),
 H('Very much')+'<b>Very much</b> (molt) va <b>al final</b> de la frase, darrere del que t\'agrada: <i>I like rock music <b>very much</b>.</i> · <i>Thank you <b>very much</b>.</i> Mai entre el verb i el complement.',
 H('Errors típics')+'Mai '+no('a umbrella red')+' → <i>a red umbrella</i>. Mai '+no('enough big')+' → <i>big enough</i>. Mai '+no('I like very much rock music')+' → <i>I like rock music very much</i>. Recorda també <b>a</b> / <b>an</b>: davant d\'un so de vocal, <b>an</b> (<i>an old house</i>).',
 H('Truc')+'Per a l\'ordre dels adjectius, recorda: <b>O-M-E-F-C-O-M</b> (Opinió, Mida, Edat, Forma, Color, Origen, Material). L\'opinió sempre va primer, i el material just abans del nom.']);

/* =====================================================================
   UNIT 10 · Everyday English (l'anglès de cada dia)
   ===================================================================== */
T('en_functions',[
 H('Per a què serveix')+'Hi ha frases que es fan servir cada dia: per saludar, presentar-se, demanar ajuda a classe o comprar. Aprèn-les senceres, com si fossin una sola paraula.',
 H('Les frases, per situacions')+tb(['Situació','En anglès','En català'],[['Saludar','Hello! · Hi! · Good morning!','Hola! · Bon dia!'],['Acomiadar-se','Goodbye! · Bye! · See you tomorrow!','Adéu! · Fins demà!'],['Presentar-se','What\'s your name? — I\'m Laia.','Com et dius? — Som la Laia.'],['Presentar algú','This is my friend Pau. — Nice to meet you.','Aquest és el meu amic Pau. — Encantat.'],['Preguntar com està','How are you? — I\'m fine, thanks. And you?','Com estàs? — Bé, gràcies. I tu?'],['Edat i origen','How old are you? — I\'m eleven. · Where are you from? — I\'m from Majorca.','Quants d\'anys tens? — En tenc onze. · D\'on ets? — Som de Mallorca.']]),
 H('A classe')+tb(['En anglès','En català'],[['Can you repeat that, please?','Ho pots repetir, per favor?'],['How do you spell it?','Com s\'escriu?'],['What does «shy» mean?','Què vol dir «shy»?'],['How do you say «gat» in English?','Com es diu «gat» en anglès?'],['I don\'t understand.','No ho entenc.'],['Can I go to the toilet, please?','Puc anar al lavabo, per favor?'],['Sorry, I\'m late.','Perdó, faig tard.']]),
 H('A una botiga i amb cortesia')+exs([['I\'d like a bottle of water, please.','Voldria una botella d\'aigua, per favor.'],['How much is it? — It\'s two euros.','Quant costa? — Són dos euros.'],['Thank you! — You\'re welcome.','Gràcies! — De res.'],['Excuse me, where\'s the station?','Perdoni, on és l\'estació?'],['Happy birthday! · Have a nice weekend!','Per molts d\'anys! · Bon cap de setmana!']]),
 H('Compte!')+'<b>Excuse me</b> serveix per cridar l\'atenció o per passar (perdoni); <b>Sorry</b> serveix per demanar perdó quan has fet una cosa malament. <b>How are you?</b> pregunta com estàs; <b>How old are you?</b> pregunta l\'edat. Per dir l\'edat fem servir <b>be</b>: <i>I <b>am</b> eleven.</i>',
 H('Errors típics')+'Mai '+no('I have eleven years')+' → <i>I\'m eleven (years old)</i>. Mai '+no('How do you call?')+' → <i>What\'s your name?</i> Mai '+no('What means shy?')+' → <i>What does shy mean?</i> I no t\'oblidis de dir <b>please</b> i <b>thank you</b>: en anglès es diuen molt més que en català.',
 H('Truc')+'Tria tres frases de classe i fes-les servir de veres a la propera classe d\'anglès. Les frases que es fan servir es recorden soles.']);

T('en_time',[
 H('Per a què serveix')+'Per preguntar i dir l\'hora, i per dir a quina hora fas les coses. Per preguntar: <i>What time is it?</i> o <i>What\'s the time?</i> Responem: <i>It\'s ...</i>',
 H('La regla')+tb(['Hora','Es diu','Truc'],[['3:00','It\'s three <b>o\'clock</b>','hora en punt'],['3:15','It\'s (a) <b>quarter past</b> three','i quart'],['3:30','It\'s <b>half past</b> three','i mitja'],['3:45','It\'s (a) <b>quarter to</b> four','falten quinze minuts per a les 4'],['3:10','It\'s ten <b>past</b> three','de 1 a 30 minuts: past + aquesta hora'],['3:40','It\'s twenty <b>to</b> four','de 31 a 59 minuts: to + l\'hora següent']]),
 H('Com es fa, pas a pas')+'1. Mira els minuts. Si són 30 o menys, diem <b>minuts + past + l\'hora</b>: 7:20 → <i>twenty past seven</i>.<br>2. Si són més de 30, comptam els minuts que <b>falten</b> per a l\'hora següent i diem <b>minuts + to + l\'hora següent</b>: 7:50 → falten 10 → <i>ten to eight</i>.<br>3. 15 minuts és <b>a quarter</b> i 30 minuts és <b>half</b>.',
 H('Exemples')+exs([['It\'s five past nine. (9:05)','Són les nou i cinc.'],['It\'s twenty-five past two. (2:25)','Són les dues i vint-i-cinc.'],['It\'s half past six. (6:30)','Són les sis i mitja.'],['It\'s a quarter to twelve. (11:45)','Són tres quarts de dotze.'],['It\'s five to one. (12:55)','És la una menys cinc.']]),
 H('A quina hora?')+'Per dir <b>a</b> quina hora, fem servir <b>at</b>: <i>School starts <b>at</b> nine o\'clock.</i> · <i>What time do you get up? — <b>At</b> half past seven.</i> També es pot dir com al rellotge digital: <i>seven thirty, nine fifteen</i>. Al matí, <b>a.m.</b>, i a la tarda i al vespre, <b>p.m.</b>: <i>4 p.m.</i> = les quatre de la tarda.',
 H('Errors típics')+'No diguis '+no('half past four')+' per a les 3:30! En català diem «dos quarts de quatre», però en anglès es diu <i>half past <b>three</b></i> (passada la mitja de les tres). Amb <b>to</b> diem l\'hora <b>següent</b>: 4:45 → <i>a quarter to <b>five</b></i>. <b>O\'clock</b> només amb les hores en punt.',
 H('Truc')+'Imagina el rellotge partit per la meitat: a la banda dreta (de 0 a 30) les hores <b>passen</b> (<i>past</i>); a la banda esquerra (de 30 a 60) <b>anam cap a</b> l\'hora següent (<i>to</i>).']);

T('en_dates',[
 H('Per a què serveix')+'Per dir dies, mesos i dates: el teu aniversari, quan és una festa o un examen.',
 H('Dies i mesos')+tb(['Dies de la setmana','Mesos'],[['Monday (dilluns)','January (gener) · July (juliol)'],['Tuesday (dimarts)','February (febrer) · August (agost)'],['Wednesday (dimecres)','March (març) · September (setembre)'],['Thursday (dijous)','April (abril) · October (octubre)'],['Friday (divendres)','May (maig) · November (novembre)'],['Saturday (dissabte)','June (juny) · December (desembre)'],['Sunday (diumenge)','']])+'En anglès, els dies i els mesos s\'escriuen sempre amb <b>majúscula</b>.',
 H('Els ordinals')+'Per a les dates fem servir els <b>ordinals</b> (primer, segon...). La majoria acaben en <b>-th</b>, però n\'hi ha tres d\'especials i les seves desenes:'+tb(['Número','Ordinal','Abreujat'],[['1','<b>first</b>','1st'],['2','<b>second</b>','2nd'],['3','<b>third</b>','3rd'],['4, 5, 6...','fourth, <b>fifth</b>, sixth...','4th, 5th, 6th'],['12, 20','<b>twelfth</b>, <b>twentieth</b>','12th, 20th'],['21, 22, 23','twenty-<b>first</b>, twenty-<b>second</b>, twenty-<b>third</b>','21st, 22nd, 23rd'],['31','thirty-<b>first</b>','31st']]),
 H('Com es diu una data')+'Escrivim <i>12th May</i> (britànic) o <i>May 12th</i> (americà) i ho llegim <i>the twelfth of May</i> o <i>May the twelfth</i>.<br>'+exs([['My birthday is on the 3rd of June.','El meu aniversari és el 3 de juny.'],['Christmas Day is on the 25th of December.','El dia de Nadal és el 25 de desembre.'],['When is your birthday? — It\'s on the 21st of March.','Quan és el teu aniversari? — És el 21 de març.']]),
 H('Preposicions de temps')+'<b>on</b> + dia o data: <i>on Monday, on the 5th of May</i> · <b>in</b> + mes, estació o any: <i>in May, in summer, in 2025</i>. Els anys es llegeixen de dos en dos: <i>2014 = twenty fourteen</i>.',
 H('Errors típics')+'No escriguis els dies i els mesos amb minúscula: '+no('monday')+' → <i>Monday</i>. Compte amb l\'ortografia: <i>We<b>dnes</b>day</i>, <i>Feb<b>r</b>uary</i>, <i>fif<b>th</b></i> (no '+no('fiveth')+'), <i>twel<b>f</b>th</i> (no '+no('twelveth')+'), <i>nin<b>th</b></i> (sense e). No diguis '+no('in Monday')+' → <i><b>on</b> Monday</i>.',
 H('Truc')+'Mira les dues darreres lletres del número escrit: one → fir<b>st</b>, two → seco<b>nd</b>, three → thi<b>rd</b>. Totes les altres, <b>th</b>.']);

T('en_imperative',[
 H('Què és')+'L\'<b>imperatiu</b> serveix per donar instruccions, normes, consells o indicacions per anar a un lloc. Comença directament amb el <b>verb</b>, sense subjecte: '+ex('Open your books.','Obriu els llibres.'),
 H('La forma')+tb(['','Forma','Exemple'],[['Afirmativa','verb (infinitiu)','<b>Sit</b> down. <b>Listen</b> carefully.'],['Negativa','<b>Don\'t</b> + verb','<b>Don\'t run</b> in the corridor.'],['Amb amabilitat','<b>please</b> + imperatiu','<b>Please</b> close the door.'],['Proposta (fem-ho!)','<b>Let\'s</b> + verb','<b>Let\'s go</b> to the beach!']])+'És igual si parles a una persona o a moltes.',
 H('Exemples')+exs([['Wash your hands before lunch.','Renta\'t les mans abans de dinar.'],['Don\'t forget your homework.','No t\'oblidis els deures.'],['Be quiet, please.','Fes silenci, per favor.'],['Don\'t be late!','No facis tard!'],['Mix the flour and the eggs.','Mescla la farina i els ous.'],['Let\'s play a game!','Juguem a un joc!']]),
 H('Indicacions per anar a un lloc')+tb(['En anglès','En català'],[['Go straight on','Ves tot recte'],['Turn left / right','Gira a l\'esquerra / dreta'],['Take the first street on the right','Agafa el primer carrer a la dreta'],['Cross the street','Travessa el carrer'],['Stop at the traffic lights','Atura\'t als semàfors'],['It\'s on your left','És a la teva esquerra']]),
 H('On el trobaràs')+'A les receptes (<i>Cut, mix, bake</i>), a les normes (<i>Don\'t touch</i>), als jocs (<i>Roll the dice</i>), a classe (<i>Read, write, match</i>) i als exercicis del llibre.',
 H('Errors típics')+'No posis subjecte: '+no('You open the door')+' és una afirmació, no una ordre → <i>Open the door</i>. La negativa és sempre amb <b>don\'t</b>: '+no('No run!')+' o '+no('Not run!')+' → <i>Don\'t run!</i> Amb be, també: <i>Don\'t <b>be</b> late</i>, no '+no('Don\'t late')+'.',
 H('Truc')+'L\'imperatiu és el verb tal com surt al diccionari, posat al principi. Per fer-lo amable, afegeix-hi <b>please</b>.']);

T('en_voc_daily',[
 H('Per a què serveix')+'Per explicar què fas cada dia, des que t\'aixeques fins que te\'n vas a dormir: '+ex('I get up at seven, I have a shower and I have breakfast.','M\'aixec a les set, em dutx i bereno.'),
 H('Les paraules, agrupades')+vocTb('en_voc_daily',[['Al matí',['wake up','get up','have a shower','have a bath','get dressed','brush my teeth','make my bed','have breakfast','catch the bus','go to school']],['Al migdia i a la tarda',['have lunch','go home','do homework','walk the dog','tidy my room','watch TV']],['Al vespre',['set the table','have dinner','wash the dishes','go to bed']]]),
 H('Com es diu amb he / she')+'Amb <b>he, she, it</b>, el verb porta <b>-s</b>: <i>I get up → She get<b>s</b> up</i> · <i>I have → She <b>has</b></i> · <i>I go → She go<b>es</b></i> · <i>I brush → She brush<b>es</b></i> · <i>I do → She do<b>es</b></i> · <i>I watch → She watch<b>es</b></i>.',
 H('Frases útils')+exs([['What time do you get up? — At half past seven.','A quina hora t\'aixeques? — A les set i mitja.'],['My brother walks the dog after school.','El meu germà passeja el ca després de l\'escola.'],['I always brush my teeth after dinner.','Sempre em rent les dents després de sopar.'],['We have lunch at school.','Dinam a l\'escola.'],['On Saturdays I tidy my room.','Els dissabtes endreç l\'habitació.']]),
 H('Have per als menjars')+'Per als menjars no diem «eat», sinó <b>have</b>: <i>have breakfast</i> (berenar / esmorzar), <i>have lunch</i> (dinar), <i>have dinner</i> (sopar). També <i>have a shower</i> (dutxar-se). Sense <i>the</i>: '+no('have the breakfast')+'.',
 H('Errors típics')+'No t\'oblidis la -s amb he / she: '+no('She get up at eight')+' → <i>She get<b>s</b> up</i>. No diguis '+no('I do my bed')+' → <i>I <b>make</b> my bed</i>. No diguis '+no('I go to the bed')+' → <i>I go to bed</i>. <b>Wake up</b> és despertar-se; <b>get up</b> és aixecar-se del llit.',
 H('Truc')+TRUC_VOC+' Explica en veu alta el teu dia, de matí a vespre, amb les paraules <i>first, then, after that, finally</i>.']);

/* =====================================================================
   UNIT 11 · Me and the world (jo, la família i el món)
   ===================================================================== */
T('en_voc_family',[
 H('Per a què serveix')+'Per presentar la teva família i explicar qui és qui: '+ex('My mum\'s sister is my aunt. Her children are my cousins.','La germana de la mare és la meva tia. Els seus fills són els meus cosins.'),
 H('Les paraules, agrupades')+vocTb('en_voc_family',[['La família de casa',['mother','father','parents','brother','sister','twins','only child','baby','stepmother']],['Els padrins i els néts',['grandmother','grandfather','grandparents','grandson','granddaughter']],['Altres familiars',['uncle','aunt','cousin','nephew','niece']],['Fills i parella',['son','daughter','children','husband','wife']]]),
 H('Parelles home / dona')+tb(['Home','Dona','Plural (tots dos)'],[['father (dad)','mother (mum)','parents'],['brother','sister','brothers and sisters'],['grandfather','grandmother','grandparents'],['son','daughter','children'],['uncle','aunt','uncles and aunts'],['nephew','niece','—'],['husband','wife','—']])+'<b>Cousin</b> és igual per a nins i nines.',
 H('De qui és? (\'s)')+'Per dir de qui és una cosa o una persona, posam <b>\'s</b> darrere del nom de la persona: <i>my brother<b>\'s</b> bike</i> (la bici del meu germà) · <i>Laura<b>\'s</b> dad</i> (el pare de la Laura). Amb un plural acabat en -s, només l\'apòstrof: <i>my parents<b>\'</b> car</i>.',
 H('Frases útils')+exs([['Have you got any brothers or sisters? — Yes, I\'ve got one sister.','Tens germans? — Sí, tenc una germana.'],['I\'m an only child.','Som fill únic.'],['My grandparents live in Sóller.','Els meus padrins viuen a Sóller.'],['This is my cousin Marc. He\'s my uncle\'s son.','Aquest és el meu cosí Marc. És el fill del meu oncle.']]),
 H('Errors típics')+'<b>Parents</b> vol dir pare i mare, no «parents» (familiars), que en anglès és <i>relatives</i>. No diguis '+no('my brother\'s')+' quan vols dir «els meus germans» → <i>my brothers</i>. <b>Children</b> ja és plural: no '+no('childrens')+'. I no confonguis '+no('the bike of my brother')+' → <i>my brother\'s bike</i>.',
 H('Truc')+TRUC_VOC+' Dibuixa el teu arbre genealògic i escriu el nom en anglès de cada relació: <i>grandma, uncle, cousin...</i>']);

const countriesTb=(()=>{const t=((SK.en_voc_countries&&SK.en_voc_countries.teoria)||[]).find(x=>/<table/.test(x));return t?`<div class="tablewrap">${t.replace(/></g,'> <')}</div>`:''})();
T('en_voc_countries',[
 H('Per a què serveix')+'Per dir d\'on és algú, quina llengua parla i parlar dels països del món: '+ex('I\'m from Spain. I\'m Spanish.','Som d\'Espanya. Som espanyol.'),
 H('Països i nacionalitats')+countriesTb,
 H('País o nacionalitat?')+'Amb el <b>país</b> fem servir <b>from</b>: <i>I\'m <b>from</b> Italy.</i> La <b>nacionalitat</b> va sola, com un adjectiu: <i>I\'m <b>Italian</b>.</i> · <i>an <b>Italian</b> pizza</i>. Moltes llengües es diuen igual que la nacionalitat: <i>She speaks <b>French</b>. He speaks <b>Chinese</b>.</i>',
 H('Les terminacions')+'Les nacionalitats solen acabar en: <b>-an / -ian</b> (American, Italian, Brazilian, Canadian) · <b>-ish</b> (Spanish, English, Irish, British) · <b>-ese</b> (Chinese, Japanese, Portuguese). N\'hi ha d\'especials: <i>France → French</i>, <i>Greece → Greek</i>, <i>Wales → Welsh</i>.',
 H('Exemples')+exs([['Where are you from? — I\'m from Majorca.','D\'on ets? — Som de Mallorca.'],['My friend Yuki is Japanese.','La meva amiga Yuki és japonesa.'],['They speak Portuguese in Brazil.','Al Brasil parlen portuguès.'],['Paella is a Spanish dish.','La paella és un plat espanyol.']]),
 H('On es parla anglès')+'Es parla anglès al Regne Unit (Anglaterra, Escòcia, Gal·les i Irlanda del Nord), a Irlanda, als Estats Units, al Canadà, a Austràlia, a Nova Zelanda i a molts altres països. <b>British</b> vol dir del Regne Unit; <b>English</b>, d\'Anglaterra (i la llengua).',
 H('Errors típics')+'En anglès, països, nacionalitats i llengües van <b>sempre amb majúscula</b>: '+no('spanish')+' → <i>Spanish</i>. No diguis '+no('I\'m from Spanish')+' → <i>I\'m from <b>Spain</b></i>. Alguns països porten <b>the</b>: <i>the USA, the UK</i>.',
 H('Truc')+'Aprèn-los en parelles, país + nacionalitat: <i>Spain-Spanish, France-French, China-Chinese</i>. Mira un mapa i digues d\'on són els teus esportistes o cantants preferits.']);

T('en_like_ing',[
 H('Què és')+'Per parlar dels teus <b>gustos</b> fem servir <b>like, love, enjoy, hate, don\'t mind</b> seguits d\'un verb amb <b>-ing</b>: '+ex('I love dancing.','M\'encanta ballar.'),
 H('Del que més al que menys')+tb(['Frase','Vol dir'],[['I love ... 😍','M\'encanta'],['I really like / I enjoy ... 😀','M\'agrada molt / gaudeixo'],['I like ... 🙂','M\'agrada'],['I don\'t mind ... 😐','No em fa res, no m\'importa'],['I don\'t like ... 🙁','No m\'agrada'],['I hate ... 😠','Odii, no suport']]),
 H('Exemples')+exs([['I like reading comics.','M\'agrada llegir còmics.'],['She hates getting up early.','No suporta aixecar-se d\'hora.'],['We enjoy going to the beach.','Gaudim anant a la platja.'],['My dad doesn\'t mind cooking.','Al meu pare no li fa res cuinar.'],['Do you like swimming? — Yes, I do.','T\'agrada nedar? — Sí.'],['What do you like doing at the weekend?','Què t\'agrada fer el cap de setmana?']]),
 H('Ortografia de -ing')+tb(['El verb acaba en...','Què fem','Exemples'],[['la majoria','+ <b>-ing</b>','read → read<b>ing</b>, play → play<b>ing</b>'],['<b>-e</b>','perd la e','dance → danc<b>ing</b>, ride → rid<b>ing</b>'],['una vocal + una consonant','dobla la consonant','swim → swi<b>mm</b>ing, run → ru<b>nn</b>ing, get → ge<b>tt</b>ing'],['<b>-ie</b>','ie → <b>y</b>','lie → l<b>y</b>ing']]),
 H('Amb he / she / it')+'El verb de gust porta <b>-s</b> i la negativa és amb <b>doesn\'t</b>: <i>She <b>likes</b> reading. He <b>doesn\'t like</b> cooking. <b>Does</b> she <b>like</b> dancing?</i> Amb <i>like, love</i> i <i>hate</i> també es pot dir «to + verb» (<i>I like to read</i>), però amb <b>enjoy</b> i <b>don\'t mind</b>, sempre -ing.',
 H('Errors típics')+'No diguis '+no('I like read')+' → <i>I like read<b>ing</b></i>. No diguis '+no('I enjoy to swim')+' → <i>I enjoy swimm<b>ing</b></i>. Compte amb '+no('danceing')+' → <i>dancing</i>, i '+no('swiming')+' → <i>swi<b>mm</b>ing</i>. Per dir «m\'agrada» no diguis '+no('me like')+' → <i><b>I</b> like</i>.',
 H('Truc')+'Darrere d\'un verb de gust, l\'altre verb porta <b>-ing</b>, com si fos el nom d\'una activitat: <i>swimming, reading, dancing</i>.']);

T('en_connect',[
 H('Què és')+'Els <b>connectors</b> són paraules que uneixen dues idees. Fan que les frases siguin més llargues, més clares i més ben fetes, sobretot quan escrius un text.',
 H('Els cinc connectors bàsics')+tb(['Connector','Per a...','Exemple'],[['<b>and</b> (i)','afegir una idea','I\'ve got a brother <b>and</b> a sister.'],['<b>but</b> (però)','dir una cosa contrària','I like cats <b>but</b> I don\'t like dogs.'],['<b>or</b> (o)','triar entre dues coses','Do you want tea <b>or</b> juice?'],['<b>because</b> (perquè)','dir la causa','I\'m happy <b>because</b> it\'s Friday.'],['<b>so</b> (així que, per això)','dir la conseqüència','It was late, <b>so</b> I went to bed.']]),
 H('Exemples')+exs([['It was sunny, so we went to the beach.','Feia sol, així que vàrem anar a la platja.'],['I didn\'t go out because I was ill.','No vaig sortir perquè estava malalt.'],['She can sing but she can\'t dance.','Sap cantar però no sap ballar.'],['We can play football or go swimming.','Podem jugar a futbol o anar a nedar.'],['I opened the door and the cat came in.','Vaig obrir la porta i el moix va entrar.']]),
 H('Connectors per ordenar')+'Per explicar una història o una recepta en ordre: <b>first</b> (primer), <b>then</b> (després), <b>next</b> (a continuació), <b>after that</b> (després d\'això), <b>finally</b> (finalment): <i>First I had breakfast, then I brushed my teeth and finally I went to school.</i>',
 H('Compte!')+'A les llistes de més de dues coses, <b>and</b> va només abans de la darrera: <i>apples, pears <b>and</b> bananas</i>. Davant de <b>so</b> i de <b>but</b> sovint posam una coma. <b>Because</b> respon a una pregunta amb <i>Why?</i>: <i>Why are you tired? — <b>Because</b> I went to bed late.</i>',
 H('Errors típics')+'No confonguis <b>because</b> i <b>so</b>: '+no('I was tired, because I went to bed')+' → <i>I was tired, <b>so</b> I went to bed</i>. No escriguis '+no('becouse')+' → <i>bec<b>au</b>se</i>. I no repeteixis «and» a cada paraula: '+no('apples and pears and bananas')+'.',
 H('Truc')+'<b>because</b> mira enrere: explica <b>per què</b> ha passat. <b>so</b> mira endavant: explica <b>què passa després</b>.']);

/* =====================================================================
   UNIT 12 · Picture dictionary (làmines)
   ===================================================================== */
const LAM_TRUC='Mira la làmina, toca cada número i digues la paraula en veu alta. Després tapa les paraules (botó «Sense noms» de la làmina) i prova de dir-les totes.';
T('en_lam_house',[
 H('Per a què serveix')+'Per descriure casa teva: quines habitacions té i què hi ha a cada una: '+ex('There are three bedrooms. The sofa is in the living room.','Hi ha tres dormitoris. El sofà és a la sala d\'estar.'),
 H('Les paraules de la làmina')+lamTb('house'),
 H('Habitacions i coses')+'<b>Habitacions</b>: bedroom (dormitori), bathroom (bany), kitchen (cuina), living room (sala d\'estar), garden (jardí). <b>Mobles i coses</b>: bed, sofa, table, chair, fridge, bath, shower, toilet, clock, picture. <b>Fora</b>: roof (teulada), chimney (xemeneia), door, window, tree, flowers.',
 H('Frases útils')+exs([['There\'s a fridge in the kitchen.','Hi ha una gelera a la cuina.'],['There are two windows in my bedroom.','Hi ha dues finestres a la meva habitació.'],['The clock is on the wall.','El rellotge és a la paret.'],['Is there a garden? — Yes, there is.','Hi ha jardí? — Sí.']]),
 H('Compte!')+'Per dir què hi ha, fem servir <b>there is / there are</b>. Per dir a quina habitació és una cosa, <b>in</b>: <i>in the kitchen</i>. <b>Bath</b> és la banyera i <b>bathroom</b>, la cambra de bany. <b>Picture</b> és un quadre o una foto.',
 H('Errors típics')+'No diguis '+no('in the kitchen there is two chairs')+' → <i>there <b>are</b> two chairs</i>. No diguis '+no('living')+' sol: és <i>living <b>room</b></i>. No escriguis '+no('kitchin')+' → <i>kitch<b>e</b>n</i>.',
 H('Truc')+LAM_TRUC+' Després passeja per casa teva i digues en anglès el nom de cada cosa.']);

T('en_lam_town',[
 H('Per a què serveix')+'Per dir quins llocs hi ha al teu poble o ciutat i on són: '+ex('The bank is next to the school.','El banc és al costat de l\'escola.'),
 H('Les paraules de la làmina')+lamTb('town'),
 H('Llocs, carrer i transport')+'<b>Edificis</b>: school, hospital, library, bank, post office, supermarket, cinema, restaurant, hotel, church, museum. <b>Al carrer</b>: park, road, zebra crossing, traffic lights, bus stop, fountain. <b>Transport</b>: bus, car, bike.',
 H('Dir on és')+tb(['Preposició','Català','Exemple'],[['<b>next to</b>','al costat de','The bank is next to the school.'],['<b>opposite</b>','davant de (a l\'altra banda)','The hospital is opposite the park.'],['<b>between</b>','entre','The café is between the bank and the hotel.'],['<b>behind</b>','darrere de','The car park is behind the museum.'],['<b>in front of</b>','davant de','The bus stop is in front of the library.'],['<b>on the corner</b>','a la cantonada','The church is on the corner.']]),
 H('Frases útils')+exs([['Excuse me, where\'s the post office?','Perdoni, on és l\'oficina de correus?'],['Go straight on and turn left.','Ves tot recte i gira a l\'esquerra.'],['Cross at the zebra crossing.','Travessa pel pas de vianants.'],['Is there a cinema near here?','Hi ha un cinema per aquí a prop?']]),
 H('Errors típics')+'No diguis '+no('library')+' per dir llibreria (botiga): <b>library</b> és la <b>biblioteca</b>; la llibreria és <i>bookshop</i>. No diguis '+no('next the school')+' → <i>next <b>to</b> the school</i>. Davant d\'<b>opposite</b> no hi posis «of»: '+no('opposite of the park')+'.',
 H('Truc')+LAM_TRUC+' Després dibuixa el plànol del teu carrer i escriu-hi els llocs en anglès.']);

T('en_lam_body',[
 H('Per a què serveix')+'Per anomenar les parts del cos, descriure persones i dir què et fa mal: '+ex('She\'s got long hair. My knee hurts.','Té els cabells llargs. Em fa mal el genoll.'),
 H('Les paraules de la làmina')+lamTb('body'),
 H('Cap i cos')+'<b>Cap</b>: hair, head, eye, ear, nose, mouth, neck. <b>Braços i mans</b>: shoulder, arm, elbow, hand, fingers. <b>Cames i peus</b>: leg, knee, foot, toes. <b>Al mig</b>: stomach (panxa).',
 H('Plurals especials')+'La majoria fan el plural amb -s (<i>eyes, ears, hands</i>), però n\'hi ha d\'irregulars: one <b>foot</b> → two <b>feet</b> · one <b>tooth</b> → two <b>teeth</b>. <b>Hair</b> (cabells) va en singular: <i>Her hair <b>is</b> long.</i>',
 H('Frases útils')+exs([['He\'s got blue eyes and short hair.','Té els ulls blaus i els cabells curts.'],['My stomach hurts. / I\'ve got a stomachache.','Em fa mal la panxa.'],['Touch your toes!','Toca\'t els dits dels peus!'],['Wash your hands.','Renta\'t les mans.']]),
 H('Errors típics')+'Mai '+no('foots')+' ni '+no('tooths')+' → <i>feet, teeth</i>. No diguis '+no('She has long hairs')+' → <i>She\'s got long hair</i>. En anglès, amb les parts del cos fem servir el possessiu: <i>I brushed <b>my</b> teeth</i>, no '+no('I brushed the teeth')+'.',
 H('Truc')+LAM_TRUC+' Juga a «Simon says»: <i>Simon says touch your nose!</i>']);

T('en_lam_clothes',[
 H('Per a què serveix')+'Per dir què portes, què et poses segons el temps i descriure la roba: '+ex('I\'m wearing a red T-shirt and jeans.','Duc una camiseta vermella i uns texans.'),
 H('Les paraules de la làmina')+lamTb('clothes'),
 H('Per a cada temps')+'<b>Quan fa fred</b>: coat, scarf, gloves, hat, boots. <b>Quan fa calor</b>: T-shirt, shorts, swimsuit, cap, sunglasses, sandals. <b>Cada dia</b>: shirt, jeans, dress, socks, shoes, trainers. <b>Complements</b>: glasses, watch, bag.',
 H('Sempre en plural')+'Algunes peces són «dobles» i sempre van en plural: <b>jeans, trousers, shorts, glasses, sunglasses</b>. Per això diem <i>My jeans <b>are</b> new</i> i, per comptar-les, <i>a pair of jeans</i> (uns texans). Les sabates, els mitjons i els guants també van en parelles: <i>a pair of shoes / socks / gloves</i>.',
 H('Frases útils')+exs([['What are you wearing today?','Què duus avui?'],['Put on your coat. It\'s cold!','Posa\'t l\'abric. Fa fred!'],['Take off your shoes, please.','Lleva\'t les sabates, per favor.'],['I need a new pair of trainers.','Necessit unes sabatilles d\'esport noves.']]),
 H('Errors típics')+'Per dir el que duus ara, present continuous: <i>I<b>\'m wearing</b></i>, no '+no('I wear')+'. Mai '+no('a jean')+' ni '+no('my jeans is')+' → <i>my jeans are</i>. L\'adjectiu va davant: <i>a <b>red</b> T-shirt</i>, no '+no('a T-shirt red')+'.',
 H('Truc')+LAM_TRUC+' Cada matí, digues en anglès què et poses: <i>Today I\'m wearing...</i>']);

T('en_lam_weather',[
 H('Per a què serveix')+'Per dir quin temps fa i fer el «parte» del temps: '+ex('What\'s the weather like? — It\'s sunny.','Quin temps fa? — Fa sol.'),
 H('Les paraules de la làmina')+lamTb('weather'),
 H('Nom i adjectiu')+'Moltes paraules del temps tenen un <b>nom</b> i un <b>adjectiu</b> que acaba en <b>-y</b>: sun → sunn<b>y</b> · cloud → cloud<b>y</b> · rain → rain<b>y</b> · snow → snow<b>y</b> · wind → wind<b>y</b> · storm → storm<b>y</b> · fog → fogg<b>y</b>. Amb l\'adjectiu diem <i>It\'s sunny</i>.',
 H('Ara mateix')+'Per dir el que està passant ara, fem servir el present continuous: <i>It\'s raining.</i> (Plou.) · <i>It\'s snowing.</i> (Neva.) · <i>The sun is shining.</i> (Fa sol.) Per a la temperatura: <i>It\'s hot / warm / cold. It\'s 25 degrees.</i>',
 H('Exemples')+exs([['It\'s cloudy and windy today.','Avui està ennuvolat i fa vent.'],['Take an umbrella. It\'s raining.','Agafa un paraigua. Plou.'],['Yesterday it was stormy.','Ahir hi havia tempesta.'],['In winter it\'s cold and sometimes it\'s snowy.','A l\'hivern fa fred i de vegades neva.']]),
 H('Errors típics')+'Sempre amb <b>it</b>: '+no('Is sunny')+' → <i>It\'s sunny</i>. No diguis '+no('It\'s sun')+' → <i>It\'s sunn<b>y</b></i>. No diguis '+no('It does sun')+' («fa sol») → <i>It\'s sunny</i>. I en passat: <i>It <b>was</b> cold</i>.',
 H('Truc')+LAM_TRUC+' Cada matí mira per la finestra i digues el temps en anglès: <i>Today it\'s...</i>']);

/* =====================================================================
   UNIT 13 · Review: the present (repàs: el present)
   ===================================================================== */
T('en_be',[
 H('Què és')+'<b>To be</b> (ser / estar) i <b>have got</b> (tenir) són els dos verbs més importants de l\'anglès. Serveixen per presentar-te, descriure persones i coses i dir què tens.',
 H('To be')+tb(['Persona','Afirmativa','Negativa','Pregunta'],[['I','I <b>am</b> (I\'m)','I\'<b>m not</b>','<b>Am</b> I...?'],['he / she / it','she <b>is</b> (she\'s)','she <b>isn\'t</b>','<b>Is</b> she...?'],['you / we / they','they <b>are</b> (they\'re)','they <b>aren\'t</b>','<b>Are</b> they...?']]),
 H('Have got')+tb(['Persona','Afirmativa','Negativa','Pregunta'],[['I / you / we / they','I <b>have got</b> (I\'ve got)','I <b>haven\'t got</b>','<b>Have</b> you <b>got</b>...?'],['he / she / it','she <b>has got</b> (she\'s got)','she <b>hasn\'t got</b>','<b>Has</b> she <b>got</b>...?']])+'Respostes curtes: <i>Yes, I have. / No, I haven\'t. · Yes, she has. / No, she hasn\'t.</i>',
 H('Exemples')+exs([['I\'m eleven and I\'m from Palma.','Tenc onze anys i som de Palma.'],['She\'s my best friend.','És la meva millor amiga.'],['We aren\'t tired.','No estam cansats.'],['Are you hungry? — Yes, I am.','Tens fam? — Sí.'],['He\'s got two brothers.','Té dos germans.'],['Have you got a pet? — No, I haven\'t.','Tens mascota? — No.']]),
 H('Compte!')+'En anglès, moltes coses que en català diem amb «tenir» es diuen amb <b>be</b>: l\'edat (<i>I\'m eleven</i>), la fam (<i>I\'m hungry</i>), la set (<i>I\'m thirsty</i>), la por (<i>I\'m scared</i>), el fred i la calor (<i>I\'m cold / hot</i>). Compte amb <b>\'s</b>: pot ser <i>is</i> (<i>she\'s happy</i>) o <i>has</i> (<i>she\'s got a dog</i>).',
 H('Errors típics')+'Mai '+no('I have eleven years')+' → <i>I\'m eleven</i>. Mai '+no('He have got')+' → <i>He <b>has</b> got</i>. Mai '+no('She is have a cat')+' → <i>She has got a cat</i>. A la pregunta, el verb va primer: <i><b>Are</b> you...? <b>Has</b> he got...?</i>',
 H('Truc')+'<b>be</b>: am – is – are (com dius qui ets i com estàs). <b>have got</b>: have – has (el que tens). Amb he / she / it, la lletra <b>s</b>: <i>is, has</i>.']);

T('en_present',[
 H('Què és')+'El <b>present simple</b> serveix per parlar de coses que fem <b>habitualment</b> (rutines), de gustos i de coses que sempre són veritat: '+ex('I play football every Saturday.','Jug a futbol cada dissabte.'),
 H('La forma')+'És igual que l\'infinitiu, però amb <b>he, she, it</b> (o un nom com <i>Tom</i> o <i>my sister</i>) el verb porta <b>-s</b>.'+tb(['Persona','Verb'],[['I / you / we / they','play, read, watch'],['he / she / it','play<b>s</b>, read<b>s</b>, watch<b>es</b>']]),
 H('Regles d\'ortografia (he / she / it)')+tb(['El verb acaba en...','Què fem','Exemples'],[['la majoria','+ <b>-s</b>','play → play<b>s</b>, eat → eat<b>s</b>'],['-s, -sh, -ch, -x, -o','+ <b>-es</b>','watch → watch<b>es</b>, go → go<b>es</b>, wash → wash<b>es</b>, do → do<b>es</b>'],['consonant + y','y → <b>-ies</b>','study → stud<b>ies</b>, fly → fl<b>ies</b>'],['vocal + y','+ <b>-s</b>','play → play<b>s</b>, buy → buy<b>s</b>'],['have','irregular','<b>has</b>']]),
 H('Exemples')+exs([['My dad works in a hospital.','El meu pare fa feina en un hospital.'],['We go to school by bus.','Anam a l\'escola amb autobús.'],['She watches TV after dinner.','Mira la tele després de sopar.'],['The sun rises in the east.','El sol surt per l\'est.'],['My brother studies a lot.','El meu germà estudia molt.'],['Cats like fish.','Als moixos els agrada el peix.']]),
 H('Paraules pista')+'<b>every</b> day / week (cada), <b>on</b> Mondays (els dilluns), <b>at</b> the weekend, <b>once / twice a week</b> (una / dues vegades per setmana) i els adverbis de freqüència: <i>always, usually, often, sometimes, never</i>.',
 H('Errors típics')+'L\'error més freqüent: oblidar la -s. '+no('She play tennis')+' → <i>She play<b>s</b> tennis</i>. I posar-la on no toca: '+no('I plays')+', '+no('They goes')+'. Compte: '+no('studys')+' → <i>stud<b>ies</b></i> i '+no('gos')+' → <i>go<b>es</b></i>.',
 H('Truc')+'<b>He, she, it: la -s s\'emporta!</b> Si el subjecte és una sola persona o cosa (que no siguis tu ni jo), el verb porta -s.']);

T('en_pres_neg',[
 H('Què és')+'Per fer la <b>negativa</b> i les <b>preguntes</b> del present simple necessitam l\'auxiliar <b>do / does</b>. És una paraula que no es tradueix, però que és obligatòria.',
 H('La forma')+tb(['','I / you / we / they','he / she / it'],[['Afirmativa','I <b>like</b> fish.','She <b>likes</b> fish.'],['Negativa','I <b>don\'t like</b> fish.','She <b>doesn\'t like</b> fish.'],['Pregunta','<b>Do</b> you <b>like</b> fish?','<b>Does</b> she <b>like</b> fish?'],['Resposta curta','Yes, I <b>do</b>. / No, I <b>don\'t</b>.','Yes, she <b>does</b>. / No, she <b>doesn\'t</b>.'],['Pregunta amb wh-','<b>Where do</b> you live?','<b>Where does</b> she live?']])+'<b>don\'t</b> = do not · <b>doesn\'t</b> = does not.',
 H('Exemples')+exs([['We don\'t have school on Saturdays.','Els dissabtes no tenim escola.'],['My cat doesn\'t eat vegetables.','El meu moix no menja verdures.'],['Do you play an instrument? — Yes, I do.','Toques algun instrument? — Sí.'],['Does Tom live near here? — No, he doesn\'t.','En Tom viu per aquí a prop? — No.'],['What time does the film start?','A quina hora comença la pel·lícula?'],['How do you go to school?','Com vas a l\'escola?']]),
 H('On va la -s?')+'Amb he / she / it, la <b>-s</b> passa a l\'auxiliar: <i>does, doesn\'t</i>. Per això el verb principal ja no la porta: <i>She play<b>s</b></i> → <i>She does<b>n\'t</b> play</i> → <i>Does she play?</i>',
 H('Casos especials')+'El verb <b>be</b> no fa servir do: <i>I\'m not tired. Is she happy?</i> (mai '+no('Do you are...?')+'). Els modals tampoc: <i>She can\'t swim. Can you dance?</i>',
 H('Errors típics')+'Mai '+no('She doesn\'t plays')+' → <i>She doesn\'t <b>play</b></i>. Mai '+no('Does he likes...?')+' → <i>Does he <b>like</b>...?</i> Mai '+no('She don\'t')+' → <i>She <b>doesn\'t</b></i>. Mai '+no('You like pizza?')+' sense do → <i><b>Do</b> you like pizza?</i>',
 H('Truc')+'<b>Només una -s per frase.</b> Si ja hi ha <i>does</i> o <i>doesn\'t</i>, el verb va net.']);

T('en_freq',[
 H('Què és')+'Els <b>adverbis de freqüència</b> diuen <b>quantes vegades</b> fem una cosa. Van molt bé amb el present simple per parlar de rutines: '+ex('I always have breakfast.','Sempre bereno.'),
 H('Del 100 % al 0 %')+tb(['Adverbi','Català',''],[['<b>always</b>','sempre','100 %'],['<b>usually</b>','normalment','90 %'],['<b>often</b>','sovint','70 %'],['<b>sometimes</b>','de vegades','50 %'],['<b>hardly ever</b>','gairebé mai','10 %'],['<b>never</b>','mai','0 %']]),
 H('On van')+'<b>Davant</b> del verb principal: <i>I <b>often</b> play tennis.</i> · <i>She <b>never</b> eats meat.</i><br>Però <b>darrere</b> de am / is / are: <i>She is <b>never</b> late.</i> · <i>We are <b>usually</b> happy.</i><br>A la negativa, darrere de don\'t / doesn\'t: <i>I don\'t <b>often</b> watch TV.</i>',
 H('Exemples')+exs([['My dad usually cooks dinner.','Normalment el meu pare fa el sopar.'],['I sometimes walk to school.','De vegades vaig a peu a l\'escola.'],['It\'s often windy in autumn.','A la tardor sovint fa vent.'],['We hardly ever go to the cinema.','Gairebé mai no anam al cinema.'],['He is always tired on Mondays.','Els dilluns sempre està cansat.']]),
 H('How often?')+'Per preguntar amb quina freqüència: <b>How often</b> do you...? Responem amb un adverbi o amb una expressió: <b>once</b> a week (un cop per setmana), <b>twice</b> a month (dos cops al mes), <b>three times</b> a year, <b>every</b> day. Aquestes expressions van al <b>final</b>: <i>I go swimming <b>twice a week</b>.</i>',
 H('Errors típics')+'<b>Never</b> ja és negatiu: mai '+no('I don\'t never')+' → <i>I never...</i> No el posis darrere del verb: '+no('I play often tennis')+' → <i>I <b>often</b> play tennis</i>. Però amb be, darrere: '+no('She never is late')+' → <i>She is <b>never</b> late</i>.',
 H('Truc')+'Davant de l\'<b>acció</b>, darrere del verb <b>be</b>. Pensa en una escala: <i>always</i> a dalt de tot i <i>never</i> a baix.']);

T('en_cont',[
 H('Què és')+'El <b>present continuous</b> serveix per dir el que està passant <b>ara mateix</b>, en aquest moment: '+ex('Look! It\'s raining.','Mira! Està plovent.'),
 H('La forma')+'<b>am / is / are + verb -ing</b>'+tb(['Persona','Afirmativa','Negativa','Pregunta'],[['I','I\'<b>m</b> read<b>ing</b>','I\'<b>m not</b> reading','<b>Am</b> I reading?'],['he / she / it','she\'<b>s</b> play<b>ing</b>','she <b>isn\'t</b> playing','<b>Is</b> she playing?'],['you / we / they','they\'<b>re</b> swimm<b>ing</b>','they <b>aren\'t</b> swimming','<b>Are</b> they swimming?']])+'Respostes curtes: <i>Yes, she is. / No, she isn\'t.</i>',
 H('Ortografia de -ing')+'La majoria: + <b>-ing</b> (read → read<b>ing</b>) · acaben en <b>-e</b>: perden la e (write → writ<b>ing</b>, dance → danc<b>ing</b>) · una vocal + una consonant: doblen (swim → swi<b>mm</b>ing, run → ru<b>nn</b>ing, sit → si<b>tt</b>ing) · <b>-ie</b> → <b>-ying</b> (lie → l<b>y</b>ing).',
 H('Exemples')+exs([['I\'m doing my homework.','Estic fent els deures.'],['The children are playing in the garden.','Els infants juguen al jardí.'],['She isn\'t sleeping. She\'s reading.','No dorm. Està llegint.'],['What are you doing? — I\'m cooking.','Què fas? — Cuin.'],['Is it snowing? — Yes, it is.','Neva? — Sí.']]),
 H('Paraules pista')+'<b>now</b> (ara), <b>right now</b> (ara mateix), <b>at the moment</b> (en aquest moment), <b>today</b>, <b>Look!</b> (mira!), <b>Listen!</b> (escolta!).',
 H('Errors típics')+'No t\'oblidis el verb be: '+no('I reading')+' → <i>I<b>\'m</b> reading</i>. No t\'oblidis la -ing: '+no('She is play')+' → <i>She is play<b>ing</b></i>. Compte amb l\'ortografia: '+no('writeing')+' → <i>writing</i>, '+no('swiming')+' → <i>swimming</i>.',
 H('Truc')+'Pensa en una foto o un vídeo en directe: el que veus que passa, ho dius amb <b>am / is / are + -ing</b>.']);

T('en_simple_cont',[
 H('Què és')+'L\'anglès té dos presents. El <b>present simple</b> parla del que fem <b>habitualment</b>; el <b>present continuous</b>, del que passa <b>ara mateix</b>. En català moltes vegades diem el mateix («jug»), però en anglès s\'han de triar.',
 H('Com triar')+tb(['','Present simple','Present continuous'],[['Quan?','sempre, cada dia, de vegades (hàbit)','ara mateix (en aquest moment)'],['Forma','play / play<b>s</b>','am / is / are + play<b>ing</b>'],['Negativa','don\'t / doesn\'t play','\'m not / isn\'t / aren\'t playing'],['Pregunta','Do / Does ... play?','Am / Is / Are ... playing?'],['Paraules pista','every day, usually, always, on Mondays, twice a week','now, right now, at the moment, today, Look!, Listen!']]),
 H('Exemples')+exs([['She plays tennis every Saturday.','Juga a tennis cada dissabte. (hàbit)'],['Look! She\'s playing tennis now.','Mira! Ara juga a tennis. (ara)'],['I usually walk to school, but today I\'m going by bus.','Normalment vaig a peu a l\'escola, però avui hi vaig amb autobús.'],['My dad cooks every day. Now he\'s cooking pasta.','El meu pare cuina cada dia. Ara fa pasta.'],['What do you do at the weekend? — I visit my grandma.','Què fas els caps de setmana? — Visit la padrina.'],['What are you doing? — I\'m watching a film.','Què fas (ara)? — Mir una pel·lícula.']]),
 H('Verbs que no van amb -ing')+'Alguns verbs gairebé mai van en continuous, encara que parlin d\'ara: <b>like, love, hate, want, need, know, understand, believe</b>: <i>I <b>want</b> an ice cream now</i>, no '+no('I\'m wanting')+'. · <i>Do you <b>understand</b>?</i>, no '+no('Are you understanding?')+'.',
 H('Errors típics')+'No facis servir el continuous per a rutines: '+no('I\'m going to school every day')+' → <i>I <b>go</b> to school every day</i>. Ni el simple per a ara: '+no('Look! It rains')+' → <i>Look! It<b>\'s raining</b></i>.',
 H('Truc')+'Busca les paraules pista. Si hi ha <i>every, usually, always...</i> → simple. Si hi ha <i>now, Look!, at the moment...</i> → continuous.']);

T('en_voc_feel',[
 H('Per a què serveix')+'Per dir com et sents (emocions) i per descriure com és una persona (personalitat): '+ex('I\'m tired, but my sister is very excited.','Estic cansat, però la meva germana està molt emocionada.'),
 H('Les paraules, agrupades')+vocTb('en_voc_feel',[['Com et sents (emocions)',['happy','sad','angry','scared','bored','tired','excited','worried','nervous','surprised','proud']],['Com tens el cos',['hungry','thirsty']],['Com és algú (personalitat)',['friendly','kind','shy','lazy','clever','funny','brave','polite','rude','generous','hard-working']]]),
 H('Frases útils')+exs([['How are you feeling? — I\'m a bit nervous.','Com et trobes? — Estic una mica nerviós.'],['Why are you sad?','Per què estàs trist?'],['My teacher is very kind.','El meu mestre és molt amable.'],['I\'m scared of spiders.','Em fan por les aranyes.'],['She\'s good at maths. She\'s very clever.','Se li donen bé les mates. És molt llesta.']]),
 H('Com es diu')+'Les emocions i la personalitat es diuen amb <b>be</b>: <i>I <b>am</b> hungry</i> (tenc fam), <i>He <b>is</b> brave</i> (és valent). Per graduar-les: <i><b>a bit</b> tired</i> (una mica), <i><b>very</b> tired</i> (molt), <i><b>really</b> tired</i> (moltíssim). I els contraris: <i>polite ↔ rude, lazy ↔ hard-working, happy ↔ sad</i>.',
 H('Compte!')+'<b>Bored</b> (avorrit, que s\'avorreix) no és el mateix que <i>boring</i> (avorrit, que fa avorrir): <i>I\'m bored because the film is boring.</i> Igual amb <b>excited / exciting</b> i <b>surprised / surprising</b>. <b>Funny</b> vol dir divertit (que fa riure).',
 H('Errors típics')+'Mai '+no('I have hungry')+' → <i>I\'m hungry</i>. Mai '+no('I have fear')+' → <i>I\'m scared</i>. No diguis '+no('I\'m boring')+' si vols dir que t\'avorreixes → <i>I\'m bored</i>. Els adjectius no porten plural: <i>they are happy</i>, no '+no('happys')+'.',
 H('Truc')+TRUC_VOC+' Cada vespre, escriu una frase de com t\'has sentit: <i>Today I was happy because...</i>']);

T('en_voc_jobs',[
 H('Per a què serveix')+'Per dir què fa cadascú i on fa feina: '+ex('She\'s a vet. She works in an animal hospital.','És veterinària. Fa feina en un hospital d\'animals.'),
 H('Les paraules, agrupades')+vocTb('en_voc_jobs',[['Salut',['doctor','nurse','dentist','vet']],['Seguretat',['firefighter','police officer']],['Botigues, restaurants i serveis',['waiter','cook','shop assistant','hairdresser','postman']],['Fer feina amb les mans',['farmer','builder','mechanic','fisherman']],['Ciència, art i comunicació',['teacher','scientist','engineer','artist','singer','journalist','lawyer','pilot']]]),
 H('Com es diu')+'Per dir la feina d\'algú fem servir <b>a / an</b> davant: <i>He\'s <b>a</b> pilot. She\'s <b>an</b> engineer.</i> Per preguntar: <i><b>What does</b> your mum <b>do</b>? — She\'s a nurse.</i> Per dir on: <i>He <b>works in</b> a restaurant.</i>',
 H('Frases útils')+exs([['What do you want to be? — I want to be a scientist.','Què vols ser? — Vull ser científica.'],['A farmer works on a farm.','Un pagès fa feina en una granja.'],['A firefighter puts out fires.','Un bomber apaga focs.'],['My uncle is a builder.','El meu oncle és paleta.']]),
 H('Paraules sense gènere')+'Avui la majoria de feines es diuen igual per a homes i dones: <i>firefighter</i> (millor que <i>fireman</i>), <i>police officer</i>, <i>postal worker</i>. Algunes feines acaben en <b>-er / -or / -ist</b>, que vol dir «qui fa»: <i>teach<b>er</b>, act<b>or</b>, art<b>ist</b>, scient<b>ist</b></i>.',
 H('Errors típics')+'No t\'oblidis de l\'article: '+no('She is doctor')+' → <i>She is <b>a</b> doctor</i>. Davant de vocal, <b>an</b>: <i>an artist, an engineer</i>. <b>Cook</b> és cuiner (i cuinar); <i>cooker</i> és la cuina (l\'aparell)!',
 H('Truc')+TRUC_VOC+' Pensa en les persones que coneixes i digues la seva feina en anglès: <i>My aunt is a...</i>']);


})();
