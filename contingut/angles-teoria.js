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

})();
