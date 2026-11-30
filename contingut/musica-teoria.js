/* Aprenem - MÚSICA: teoria ampliada dels temes de 6è (lliçó «Aprendre»)
   Part de l'app d'estudi. Vegeu CLAUDE.md per a l'estructura i les normes.

   Per què: la teoria de cada tema eren 3-4 frases i, per estudiar un examen, l'infant havia de
   preguntar-ho tot a la IA. Aquí cada tema té una lliçó completa (5-8 paràgrafs): què és, les idees
   clau, el vocabulari, taules, exemples, les confusions típiques i un truc per recordar-ho.

   Aquest arxiu es carrega al final del bloc de Música d'index.html i NOMÉS substitueix `teoria` dels
   temes de Música de Primària (mu_*). No toca generadors, respostes, figures `fig` ni errors típics.
   Els temes de Llenguatge musical d'elementals (lm_*) no es toquen.
   - «Llegeix-m'ho» llegeix el text sense etiquetes (`plain`, programa/nucli.js). Per això els dibuixos
     (pentagrames, figures, reguladors...) són SVG sense cap <text>: la veu no els llegeix. Les xifres
     dels compassos es dibuixen amb traços, no amb lletra.
   - Els símbols ♯ ♭ ♮ van sempre acompanyats del seu nom (do♯, do sostingut) perquè la veu els digui.
   - Alguns temes tenen botons «▶ Escolta» (muSndBtn, contingut/musica.js) per sentir l'exemple.
   - Taules de 2-3 columnes com a màxim: al mòbil la bombolla de l'òliba és estreta.

   Fonts dels continguts:
   - Decret 31/2022, d'1 d'agost, currículum de l'educació primària a les Illes Balears, àrea d'Educació
     Artística, 3r cicle (sabers bàsics de música: el so i les seves qualitats; la veu i els instruments;
     llenguatge musical; tempo i dinàmica; forma; patrimoni musical de les Illes Balears).
   - Reial decret 157/2022 (ensenyaments mínims de Primària), annex II, Educació Artística.
   - Estructura habitual dels llibres de Música de 6è (Santillana, Vicens Vives, Anaya, Cruïlla) i
     teoria general del llenguatge musical (figures, compassos simples, intervals, escala major).
   - Classificació d'instruments de Hornbostel i Sachs (1914). Plantilla habitual de l'orquestra simfònica.
   - Música tradicional: Cançoner popular de Mallorca (Rafel Ginard), declaració de la UNESCO del Cant de
     la Sibil·la (2010) i informació divulgativa del Consell de Mallorca i del Consell d'Eivissa.
   Tots els textos i exemples són originals: dels llibres només se'n segueixen els continguts. */
(()=>{
// ---------- ajudes (les mateixes que matematiques-teoria.js) ----------
const T=(k,ps)=>{if(SK[k])SK[k].teoria=ps};
const H=s=>`<b>${s}</b><br>`;
const ol=a=>a.map((s,i)=>`${i+1}. ${s}`).join('<br>');
const ul=a=>a.map(s=>`• ${s}`).join('<br>');
const no=s=>`<s>${s}</s>`;
const tb=(h,rows)=>`<div class="tablewrap"><table class="mini"> <tr>${h.map(x=>` <th>${x}</th>`).join('')} </tr>${rows.map(r=>` <tr>${r.map(x=>` <td style="text-align:center">${x}</td>`).join('')} </tr>`).join('')} </table></div>`;
const C={l:'#8B6CF0',lv:'#E3D9FD',o:'#F2853A',p:'#FDE3B8',t:'#1E1B3A',m:'#D4F1E4',c:'#D6E8FD',r:'#FBDDEB'};
const svgW=(w,h,inner,max)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px 0" aria-hidden="true">${inner}</svg> `;

// ---------- pentagrames (fan servir muStaff de contingut/musica.js) ----------
// Xifres del compàs dibuixades amb traços (2, 3 i 4), perquè la veu no les llegeixi
const DIG={2:'M2 6C2 0 12 0 12 6C12 10 2 14 2 19H12',3:'M2 3C5 0 12 1 11 6C10 9 7 10 5 10C8 10 12 11 12 15C12 20 4 21 2 17',4:'M10 19V1L1 14H13'};
const tsSVG=(a,b,x)=>`<g fill="none" stroke="${MU_COL}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path transform="translate(${x-7} 33)" d="${DIG[a]}"/><path transform="translate(${x-7} 57)" d="${DIG[b]}"/></g>`;
// Pentagrama sense cap text. o.ts:'3/4' dibuixa el compàs amb traços.
const st=(items,o={})=>{let s=muStaff(items,{...o,aria:''});
 if(o.ts){const[a,b]=o.ts.split('/');s=s.replace(/<g font-family="Georgia[\s\S]*?<\/g>/,tsSVG(a,b,(o.clef===false?14:50)+8))}
 return s.replace(/role="img" aria-label=""/,'aria-hidden="true"').replace(/width="(\d+)"/,(m,w)=>`width="${Math.min(+w,o.max||420)}"`)+' '};
// Notes seguides (posicions: 0 = do greu, 2 = mi 1a línia, 4 = sol 2a línia... 12 = la agut)
const notes=(ps,o={})=>st(ps.map(p=>typeof p==='object'?p:{n:p,d:o.d||'n',w:o.w||34}),o);
// Botó per escoltar notes seguides (p = posició, acc = alteració)
const play=(ps,label,{dur=.55,gap=.6,vol}={})=>muSndBtn(ps.map((p,i)=>{const[n,a]=Array.isArray(p)?p:[p,0];return{at:i*gap,f:muFreq(n,a),dur,vol}}),label);

/* =====================================================================
   1 · EL SO I LES SEVES QUALITATS
   ===================================================================== */
T('mu_qualitats',[
 `${H('Què és el so')}El <b>so</b> és una <b>vibració</b>. Quan picam un tambor, la pell es mou endavant i enrere molt de pressa; aquest moviment empeny l'aire, l'aire empeny l'aire del costat... i la vibració arriba fins a les nostres <b>orelles</b>. Per això a l'espai, on no hi ha aire, no se sent res. El so viatja per l'aire a uns <b>340 metres per segon</b>: molt més lent que la llum (per això primer veim el llamp i després sentim el tro).`,
 `${H('El silenci')}El <b>silenci</b> és l'absència de so. En música és tan important com el so: els silencis separen les frases, deixen respirar els cantants i creen sorpresa. A la partitura també s'escriuen i també es compten.`,
 `${H('Les quatre qualitats')}Tots els sons tenen quatre qualitats. Cada una respon una pregunta diferent:`+
  tb(['Qualitat','Pregunta'],[['<b>Altura</b>','És agut o greu?'],['<b>Durada</b>','És llarg o curt?'],['<b>Intensitat</b>','És fort o fluix?'],['<b>Timbre</b>','Qui o què sona?']]),
 `${H('Altura i durada')}L'<b>altura</b> depèn de la rapidesa de la vibració (la <b>freqüència</b>): com més vibracions per segon, més <b>agut</b> és el so. Un ocell fa sons aguts; un camió o un contrabaix, sons greus. La <b>durada</b> és el temps que dura el so: un cop de picarol és curt; una nota de violí aguantada pot ser molt llarga.`+
  play([0,7],'Escolta un so greu i un d\'agut',{dur:.8,gap:1}),
 `${H('Intensitat i timbre')}La <b>intensitat</b> depèn de la força de la vibració: un so <b>fort</b> o un so <b>fluix</b> (no confonguis fort amb agut!). Es mesura en <b>decibels</b> (dB), i els sons molt forts poden fer mal a l'oïda. El <b>timbre</b> és el «color» del so: és el que ens permet reconèixer la veu d'un amic pel telèfon o distingir una flauta d'una trompeta encara que toquin la mateixa nota.`+
  muSndBtn([{at:0,f:muFreq(4),dur:.8,vol:.05},{at:1,f:muFreq(4),dur:.8,vol:.4}],'Escolta un so fluix i un de fort'),
 `${H('Com s\'escriuen a la partitura')}${ul(['L\'altura, amb les <b>notes</b> (do, re, mi...) i el lloc on es posen al pentagrama.','La durada, amb les <b>figures</b> (rodona, blanca, negra...).','La intensitat, amb els signes de <b>dinàmica</b> (p, f, crescendo...).','El timbre, amb el nom de l\'<b>instrument</b> o la veu que ha de tocar.'])}`,
 `${H('Confusions típiques')}${ul([`Dir que un so és «alt» quan volem dir fort. En música, <b>alt</b> vol dir <b>agut</b>; si volem dir que sona molt, deim <b>fort</b>. Baixar el volum de la ràdio no és fer-la ${no('més greu')}, és fer-la més fluixa.`,'Pensar que els sons greus són sempre forts: un contrabaix pot tocar molt fluix, i un xiulet molt fort.'])}`,
 `${H('Truc per recordar-ho')}Recorda la paraula inventada <b>ADIT</b>: <b>A</b>ltura (agut/greu), <b>D</b>urada (llarg/curt), <b>I</b>ntensitat (fort/fluix), <b>T</b>imbre (qui sona). Cada qualitat té la seva parella de paraules: si te les saps, ja ho tens.`]);

T('mu_escolta',[
 `${H('Què treballam')}En aquest tema entrenam l'<b>orella</b>: escoltam dos o més sons i descobrim quin és més agut, quin dura més o quin sona més fort. Pots pitjar <b>▶ Escolta</b> totes les vegades que vulguis abans de respondre: escoltar bé no és fer trampa, és la feina d'un músic.`,
 `${H('Escoltar l\'altura')}Imagina una <b>escala de mà</b>: els sons <b>aguts</b> són a dalt i els <b>greus</b>, a baix. Quan sentis dos sons, pregunta't: «el segon puja o baixa?». Si et costa, canta'ls fluix amb la boca tancada: notaràs que per fer el so agut la gola es tensa una mica.`+
  play([0,2,4,7],'Escolta com puja',{dur:.45,gap:.5})+' '+play([7,4,2,0],'Escolta com baixa',{dur:.45,gap:.5}),
 `${H('Escoltar la durada')}Per saber quant dura un so, compta el <b>pols</b>: els clics regulars, com les passes quan camines o el tic-tac d'un rellotge. Compta «1, 2, 3, 4» mentre sona la nota i atura't quan s'acaba.`+
  tb(['Dura...','Figura'],[['1 pols','negra'],['2 polsos','blanca'],['3 polsos','blanca amb puntet'],['4 polsos','rodona']]),
 `${H('Escoltar la intensitat')}Fixa't en la <b>força</b> del so, no en l'altura: una nota molt aguda pot ser fluixa, i una de greu pot ser fortíssima. Les paraules són <b>fort</b> i <b>fluix</b> (en música, <i>forte</i> i <i>piano</i>).`,
 `${H('Com escoltar bé, pas a pas')}${ol(['Llegeix què et demanen: altura, durada o intensitat?','Escolta-ho una vegada sencer, sense respondre.','Escolta-ho una altra vegada fixant-te només en allò que et demanen.','Si és durada, compta els polsos amb el dit damunt la taula.','Respon i, si dubtes, torna-ho a escoltar.'])}`,
 `${H('Confusions típiques')}${ul(['Confondre <b>agut</b> amb <b>fort</b>: un xiulet fluix continua sent agut.','Començar a comptar tard: el primer pols és el moment en què <b>comença</b> la nota, i es compta «1».','Respondre abans que acabi el so: espera el final!'])}`,
 `${H('Truc per recordar-ho')}Mou la mà mentre escoltes: amunt i avall per a l'altura, oberta o tancada per a la intensitat, i un toc per a cada pols per a la durada. El cos ajuda l'orella.`]);

/* =====================================================================
   2 · EL PENTAGRAMA I LES NOTES
   ===================================================================== */
T('mu_notes',[
 `${H('Què és el pentagrama')}La música s'escriu damunt el <b>pentagrama</b>: <b>cinc línies</b> i <b>quatre espais</b> (penta vol dir cinc). Les línies i els espais es compten sempre <b>de baix a dalt</b>: la línia de baix és la primera i la de dalt, la cinquena. Com més amunt és una nota, més aguda sona.`+notes([2,3,4,5,6,7,8,9,10],{max:400}),
 `${H('La clau de sol')}Al principi del pentagrama hi ha una <b>clau</b>. La més usada és la <b>clau de sol</b>: el seu caragol comença a la <b>segona línia</b> i ens diu que en aquesta línia hi ha la nota <b>sol</b>. A partir del sol, podem trobar totes les altres notes pujant o baixant.`,
 `${H('Les set notes')}Només hi ha <b>set noms</b> de notes, que es repeteixen: <b>do, re, mi, fa, sol, la, si</b>. Després del si torna a venir el do, però més agut.`,
 `${H('Notes a les línies i als espais')}`+tb(['Lloc','Notes (de baix a dalt)'],[['5 línies','<b>mi, sol, si, re, fa</b>'],['4 espais','<b>fa, la, do, mi</b>']])+
  `Una nota és en una línia quan la línia li <b>travessa el cap</b>; és en un espai quan el cap queda <b>entre dues línies</b>.`+notes([2,4,6,8,10],{max:300}),
 `${H('Línies addicionals')}Quan una nota és més greu o més aguda que el pentagrama, s'escriu amb <b>línies addicionals</b>: unes línies curtes només per a aquella nota. El <b>do greu</b> (el do central del piano) té una línia addicional per davall; el <b>re</b> és just davall la primera línia, sense línia addicional. Per damunt, el <b>sol</b> és just damunt la cinquena línia i el <b>la agut</b> té una línia addicional.`+notes([0,1,11,12],{max:260}),
 `${H('Confusions típiques')}${ul(['Comptar les línies de dalt a baix: es compten <b>de baix a dalt</b>.','Confondre una línia amb l\'espai del costat: mira si la línia travessa el cap de la nota.',`Pensar que la nota de la primera línia és ${no('do')}: és <b>mi</b>. El do greu és a la línia addicional de davall.`])}`,
 `${H('Truc per recordar-ho')}Les línies van saltant una nota: mi, (fa), sol, (la), si, (do), re, (mi), fa. Les notes que salten són justament les dels espais: <b>fa, la, do, mi</b>, que es diuen com una sola paraula, «falladomi». I si dubtes, parteix de la segona línia (sol, la de la clau) i compta pujant o baixant.`]);

T('mu_ordre',[
 `${H('Una sèrie que es repeteix')}Les notes van sempre en el mateix ordre, com els dies de la setmana. <b>Pujant</b> (cap a l'agut): do, re, mi, fa, sol, la, si, do... <b>Baixant</b> (cap al greu): do, si, la, sol, fa, mi, re, do... Després de si torna a venir do, i abans de do hi ha si.`+play([0,1,2,3,4,5,6,7],'Escolta les notes pujant',{dur:.4,gap:.45}),
 `${H('Al pentagrama: línia, espai, línia...')}Cada nota nova va <b>alternant línia i espai</b>. Si una nota és en una línia, la següent (pujant) és a l'espai de just damunt; i la següent, a la línia de damunt. Notes <b>seguides</b> o <b>conjuntes</b> són les que van una darrere l'altra: do-re, mi-fa, sol-la.`+notes([2,3,4,5,6,7,8],{max:320}),
 `${H('Comptar passes')}Moltes preguntes demanen quina nota hi ha unes quantes passes més amunt o més avall. Cada passa és anar a la nota del costat. La nota de sortida <b>no</b> compta com a passa:`+
  `<br>${ul(['2 passes amunt de do → re (1), mi (2) → <b>mi</b>.','3 passes avall de sol → fa (1), mi (2), re (3) → <b>re</b>.','2 passes amunt de si → do (1), re (2) → <b>re</b>.'])}`,
 `${H('Nota anterior i posterior')}La nota <b>posterior</b> (o següent) és la que ve just després pujant; l'<b>anterior</b> és la que ve just abans. La posterior de mi és fa; l'anterior de do és si. Al pentagrama, la posterior és un lloc més amunt (de línia a espai o d'espai a línia).`,
 `${H('Confusions típiques')}${ul([`Comptar la nota de sortida com a passa: 2 passes amunt de do no és ${no('re')}, és <b>mi</b>.`,'Oblidar que l\'ordre és circular: després de si no s\'acaba, torna a començar per do.','Saltar-se una nota quan es compta baixant (sobretot entre do i si).'])}`,
 `${H('Truc per recordar-ho')}Escriu les notes en cercle, com un rellotge: do, re, mi, fa, sol, la, si... i torna a do. Pujar és girar en un sentit i baixar, en l'altre. Assenyala amb el dit i compta les passes en veu alta.`]);

/* =====================================================================
   3 · FIGURES I SILENCIS
   ===================================================================== */
T('mu_figures',[
 `${H('Què són les figures')}Les <b>figures</b> són els signes que indiquen quant <b>dura</b> un so. El lloc on les posam al pentagrama diu l'altura (quina nota és) i la forma de la figura diu la durada (quant de temps sona).`,
 `${H('Les parts d\'una figura')}${ul(['El <b>cap</b>: la rodoneta, que pot ser <b>blanca</b> (buida) o <b>negra</b> (plena).','La <b>plica</b>: el pal vertical. Si el cap és a la meitat de baix del pentagrama va cap amunt, a la dreta; si és a dalt, va cap avall, a l\'esquerra.','El <b>corxet</b>: la bandereta que penja de la plica.'])}`,
 `${H('Les cinc figures')}De la més llarga a la més curta:`+notes([{n:5,d:'r',w:46},{n:5,d:'b',w:46},{n:4,d:'n',w:46},{n:4,d:'c',w:46},{n:4,d:'s',w:46}],{clef:false,max:300})+
  tb(['Figura','Com és'],[['<b>Rodona</b>','cap blanc, sense plica'],['<b>Blanca</b>','cap blanc amb plica'],['<b>Negra</b>','cap negre amb plica'],['<b>Corxera</b>','cap negre, plica i 1 corxet'],['<b>Semicorxera</b>','cap negre, plica i 2 corxets']]),
 `${H('Les barres')}Quan hi ha dues corxeres o més seguides, sovint els corxets s'uneixen amb una <b>barra</b> recta: així es llegeixen més fàcilment. Una barra vol dir corxeres; dues barres, semicorxeres. Compten igual que si estiguessin soltes.`,
 `${H('Confusions típiques')}${ul([`Confondre la <b>blanca</b> amb la <b>negra</b>: les dues tenen plica; només canvia el color del cap.`,`Confondre la <b>rodona</b> amb la <b>blanca</b>: la rodona no té plica.`,`Comptar malament els corxets: un corxet és corxera; dos corxets, semicorxera (${no('tres corxets')} seria una figura encara més curta, la fusa).`])}`,
 `${H('Truc per recordar-ho')}Com més «coses» té una figura, més curta és: la rodona és només un cap; la blanca hi afegeix la plica; la negra pinta el cap; la corxera hi posa un corxet i la semicorxera, dos. Cada cosa nova li treu la meitat del temps.`]);

T('mu_durades',[
 `${H('El temps')}Per mesurar la durada de les figures usam el <b>temps</b> (o pols), com si fossin les passes d'un rellotge. Normalment, la <b>negra</b> val <b>1 temps</b>, i les altres figures valen més o menys a partir d'ella.`,
 `${H('Quant val cada figura')}`+tb(['Figura','Temps'],[['Rodona','<b>4</b>'],['Blanca','<b>2</b>'],['Negra','<b>1</b>'],['Corxera','<b>½</b> (mig temps)'],['Semicorxera','<b>¼</b> (un quart de temps)']])+`Pots escriure mig temps com <b>1/2</b> o <b>0,5</b>, i un quart, com <b>1/4</b> o <b>0,25</b>.`,
 `${H('Cada figura val el doble que la següent')}1 rodona = 2 blanques = 4 negres = 8 corxeres = 16 semicorxeres. Per tant, una blanca dura el mateix que 2 negres, i una negra, el mateix que 2 corxeres o 4 semicorxeres.`+
  notes([{n:5,d:'b',w:52},{gap:10},{n:4,d:'n',w:34},{n:4,d:'n',w:34}],{clef:false,max:220}),
 `${H('El puntet')}Un <b>puntet</b> a la dreta d'una figura li afegeix <b>la meitat del seu valor</b>.`+
  tb(['Figura amb puntet','Temps'],[['Rodona amb puntet','4 + 2 = <b>6</b>'],['Blanca amb puntet','2 + 1 = <b>3</b>'],['Negra amb puntet','1 + ½ = <b>1 i ½</b>'],['Corxera amb puntet','½ + ¼ = <b>¾</b>']])+
  notes([{n:5,d:'b',dot:true,w:50},{n:4,d:'n',dot:true,w:50}],{clef:false,max:180}),
 `${H('Sumar durades')}Per saber quant dura un grup de figures, suma els temps de cada una. Exemple: blanca + negra + corxera + corxera = 2 + 1 + ½ + ½ = <b>4 temps</b>. Truc: dues corxeres sumen 1 temps, i quatre semicorxeres també.`,
 `${H('Confusions típiques')}${ul([`Girar els valors: la rodona és la més <b>llarga</b> (4 temps), no la més curta.`,`Pensar que el puntet suma sempre 1 temps: a la negra li suma només mig temps. Negra amb puntet no és ${no('2')}, és <b>1 i ½</b>.`,`Pensar que el puntet dobla la figura: blanca amb puntet no és ${no('4')}, és <b>3</b>.`])}`,
 `${H('Truc per recordar-ho')}Pensa en una pizza: la rodona és la pizza sencera (4 trossos), la blanca és mitja pizza (2), la negra un quart (1 tros), la corxera mig tros i la semicorxera un quart de tros. I el puntet és «afegir-hi la meitat del que ja tens».`]);

T('mu_silencis',[
 `${H('Què són els silencis')}Els <b>silencis</b> indiquen quant de temps <b>no sona</b> res. Cada figura té el seu silenci, que dura <b>exactament el mateix</b>: el silenci de negra dura 1 temps, com la negra. Durant un silenci el músic no toca, però continua comptant!`,
 `${H('Els cinc silencis')}D'esquerra a dreta: silenci de rodona, de blanca, de negra, de corxera i de semicorxera.`+notes([{r:'r',w:46},{r:'b',w:46},{r:'n',w:46},{r:'c',w:46},{r:'s',w:46}],{clef:false,max:300})+
  tb(['Silenci de...','Temps'],[['rodona','4'],['blanca','2'],['negra','1'],['corxera','½'],['semicorxera','¼']]),
 `${H('Com són')}${ul(['<b>Rodona</b>: un rectangle negre que <b>penja</b> de la quarta línia.','<b>Blanca</b>: un rectangle negre <b>assegut</b> damunt la tercera línia.','<b>Negra</b>: una línia en ziga-zaga, com un llamp.','<b>Corxera</b>: una línia inclinada amb un punt (com un 7).','<b>Semicorxera</b>: igual, però amb dos punts.'])}`,
 `${H('Silenci de rodona o de blanca?')}Són els que es confonen més, perquè els dos són un rectangle. Mira on és: si <b>penja</b> d'una línia (a sota), és de rodona (4 temps); si està <b>assegut</b> damunt una línia (a sobre), és de blanca (2 temps). A més, el silenci de rodona serveix per indicar un <b>compàs sencer</b> sense sons, sigui quin sigui el compàs.`,
 `${H('Comptar amb silencis')}Els silencis també ocupen temps dins el compàs. Exemple: negra + silenci de negra + blanca = 1 + 1 + 2 = <b>4 temps</b>. Els silencis també poden dur puntet: silenci de blanca amb puntet = 3 temps.`,
 `${H('Confusions típiques')}${ul([`Oblidar-se de comptar els silencis quan se sumen els temps d'un compàs.`,`Confondre el silenci de rodona amb el de blanca (mira si penja o seu).`,`Confondre el silenci de negra (ziga-zaga) amb el de corxera (amb un punt).`])}`,
 `${H('Truc per recordar-ho')}La rodona «pesa» més (4 temps), per això el seu silenci és tan pesat que <b>penja</b> de la línia; el de blanca és més lleuger i s'hi pot <b>asseure</b> a damunt. I com més punts té un silenci, més curt és, com passa amb els corxets.`]);

/* =====================================================================
   4 · EL COMPÀS
   ===================================================================== */
T('mu_compas',[
 `${H('Què és el compàs')}La música es divideix en trossos petits que tenen el mateix nombre de temps: els <b>compassos</b>. Els separam amb <b>línies divisòries</b> (unes línies verticals) i al final de la peça hi ha una <b>doble barra</b> final. Així és més fàcil llegir, comptar i tocar junts.`,
 `${H('La xifra del compàs')}Al principi de la partitura, després de la clau, hi ha dos números un damunt l'altre. El número de <b>dalt</b> diu <b>quants temps</b> té cada compàs. El número de <b>baix</b> diu quina figura val un temps: el <b>4</b> vol dir que el temps és una <b>negra</b>. Aquest exemple és en tres per quatre: cada compàs té 3 temps de negra.`+
  st([{n:4,d:'b',w:52},{n:5,d:'n',w:34},{bar:1},{n:6,d:'n',w:34},{n:7,d:'n',w:34},{n:8,d:'n',w:34},{bar:1},{n:4,d:'b',dot:true,w:58},{end:1}],{ts:'3/4',max:420}),
 `${H('Els tres compassos més habituals')}`+tb(['Compàs','Sona com...'],[['<b>2/4</b> · binari · 2 temps','una marxa: <b>U</b>-dos'],['<b>3/4</b> · ternari · 3 temps','un vals: <b>U</b>-dos-tres'],['<b>4/4</b> · quaternari · 4 temps','moltes cançons pop']]),
 `${H('Temps forts i febles')}El <b>primer temps</b> de cada compàs és el <b>fort</b>: és el que s'accentua, el que marcaríem amb un cop de peu. Els altres són <b>febles</b>. En el 4/4, el tercer temps és una mica fort (<b>semifort</b>). Si escoltes una cançó i comptes «U-dos-tres, U-dos-tres», és un 3/4; si comptes «U-dos, U-dos», és un 2/4.`,
 `${H('Com saber el compàs, pas a pas')}${ol(['Agafa un compàs (entre dues línies divisòries).','Suma els temps de totes les figures i silencis que hi ha.','El resultat és el número de dalt: si sumen 3, és un 3/4.'])}Exemple: negra + negra + blanca = 1 + 1 + 2 = 4 → compàs de <b>4/4</b>.`,
 `${H('Quina figura omple un compàs sencer?')}En 2/4, una <b>blanca</b> (2 temps). En 3/4, una <b>blanca amb puntet</b> (3 temps). En 4/4, una <b>rodona</b> (4 temps).`,
 `${H('Confusions típiques')}${ul([`Llegir el número de baix com els temps: en 3/4 hi ha ${no('4')} <b>3</b> temps; el 4 només diu que el temps és una negra.`,`Oblidar comptar els silencis quan sumes un compàs.`,`Pensar que tots els compassos s'han d'omplir amb la mateixa figura: es pot omplir amb qualsevol combinació que sumi els temps.`])}`,
 `${H('Truc per recordar-ho')}El número de dalt és el «quants» (quants temps); el de baix és el «quin» (quina figura és el temps). Dalt = quants, baix = quin.`]);

T('mu_completar',[
 `${H('La norma del compàs')}Cada compàs ha de tenir <b>exactament</b> els temps que indica la xifra del principi: ni un més ni un menys. Si en un 4/4 només hi ha 3 temps escrits, el compàs és incomplet, i hi falta 1 temps.`,
 `${H('Com es completa, pas a pas')}${ol(['Mira el compàs: quants temps ha de tenir? (el número de dalt)','Suma els temps de les figures i els silencis que ja hi ha.','Resta: temps del compàs − temps que ja hi ha = temps que falten.','Busca una figura (o un silenci) que valgui exactament el que falta.'])}`,
 `${H('Exemples resolts')}${ul(['4/4 amb blanca + negra: 2 + 1 = 3. Falta 4 − 3 = <b>1 temps</b> → una <b>negra</b> (o un silenci de negra).','3/4 amb negra + corxera: 1 + ½ = 1 i ½. Falta 3 − 1 i ½ = <b>1 i ½</b> → una <b>negra amb puntet</b>.','2/4 amb corxera + corxera: ½ + ½ = 1. Falta <b>1 temps</b> → una <b>negra</b>.','4/4 amb una blanca: falta <b>2 temps</b> → una <b>blanca</b>, o dues negres.'])}`,
 `${H('Les figures que hi poden anar')}`+tb(['Falta...','Hi pots posar'],[['¼','semicorxera'],['½','corxera'],['1','negra'],['1 i ½','negra amb puntet'],['2','blanca'],['3','blanca amb puntet'],['4','rodona']]),
 `${H('Més d\'una solució')}Sovint hi ha diverses maneres correctes de completar un compàs: si falten 2 temps, hi pot anar una blanca, dues negres, una negra i dues corxeres... Si et demanen <b>una sola figura</b>, busca la que val exactament el que falta.`,
 `${H('Confusions típiques')}${ul([`Respondre el total del compàs o el que ja hi ha, en lloc del que <b>falta</b>: a un 4/4 amb 3 temps no hi falten ${no('4')} ni ${no('3')}, hi falta <b>1</b>.`,'Oblidar el puntet quan falten 3 temps o 1 i ½.','Oblidar sumar els silencis que ja hi ha.'])}`,
 `${H('Truc per recordar-ho')}Pensa en una capsa d'ous: el compàs és la capsa i té forats fixos. Compta els forats plens i omple els buits, ni més ni menys. Quan acabis, torna a sumar tot el compàs: ha de donar el número de dalt.`]);

/* =====================================================================
   5 · INTERVALS I ALTERACIONS
   ===================================================================== */
T('mu_intervals',[
 `${H('Què és un interval')}Un <b>interval</b> és la <b>distància</b> entre dues notes. Es mesura comptant les notes que hi ha de la primera a la darrera, <b>totes dues incloses</b>. Per exemple, de do a mi: do (1), re (2), mi (3) → és una <b>tercera</b>.`+
  notes([{n:0,d:'r',hi:1,w:40},{n:1,d:'r',w:40},{n:2,d:'r',hi:1,w:40}],{max:240}),
 `${H('Els noms dels intervals')}`+tb(['Interval','Exemple'],[['2a · <b>segona</b>','do-re'],['3a · <b>tercera</b>','do-mi'],['4a · <b>quarta</b>','do-fa'],['5a · <b>quinta</b>','do-sol'],['6a · <b>sexta</b>','do-la'],['7a · <b>sèptima</b>','do-si'],['8a · <b>octava</b>','do-do agut']])+
  `L'<b>octava</b> va d'una nota a la mateixa nota més aguda: sonen tan semblants que tenen el mateix nom. Si les dues notes són la mateixa, es diu <b>uníson</b>.`,
 `${H('Com es compta, pas a pas')}${ol(['Escriu el nom de la primera nota.','Escriu les notes seguides fins a arribar a la segona (pujant o baixant, segons on sigui).','Compta-les totes, també la primera i la darrera.','El número que t\'ha sortit és l\'interval.'])}`,
 `${H('Exemples resolts')}${ul(['De re a la (pujant): re, mi, fa, sol, la → 5 notes → <b>quinta</b>.','De sol a do agut: sol, la, si, do → 4 notes → <b>quarta</b>.','De mi a do (baixant): mi, re, do → 3 notes → <b>tercera descendent</b>.','De fa a fa agut: 8 notes → <b>octava</b>.'])}`,
 `${H('Ascendent o descendent, melòdic o harmònic')}Si la segona nota és més aguda, l'interval és <b>ascendent</b>; si és més greu, és <b>descendent</b>. Si les dues notes sonen <b>una després de l'altra</b>, és un interval <b>melòdic</b>; si sonen <b>alhora</b> (una damunt l'altra), és <b>harmònic</b>.`+
  notes([{n:0,d:'r',w:40},{n:4,d:'r',w:60},{n:0,d:'r',w:.01},{n:4,d:'r',w:40}],{max:240})+play([0,4],'Escolta una quinta',{dur:.7,gap:.8}),
 `${H('Al pentagrama')}Hi ha un truc visual: si les dues notes són a <b>línies</b> seguides (o a espais seguits), l'interval és una <b>tercera</b>; si una és a una línia i l'altra a l'espai de just damunt, és una <b>segona</b>. Les quintes van de línia a línia saltant-ne una (o d'espai a espai saltant-ne un).`,
 `${H('Confusions típiques')}${ul([`No comptar la primera nota: de do a mi no és ${no('una segona')} (re, mi), és una <b>tercera</b> (do, re, mi).`,'Comptar les passes en lloc de les notes: les passes sempre donen un número de menys.','Confondre la direcció: mira quina nota és més amunt al pentagrama.'])}`,
 `${H('Truc per recordar-ho')}Compta amb els dits: posa un dit per a cada nota, des de la primera fins a la darrera. Quants dits tens aixecats? Aquest és l'interval. De do a sol: do, re, mi, fa, sol → 5 dits → quinta.`]);

T('mu_alteracions',[
 `${H('Què són les alteracions')}Les <b>alteracions</b> són signes que es posen <b>davant</b> d'una nota (a l'esquerra, a la mateixa línia o espai) per canviar-ne una mica l'altura. Amb les set notes només no n'hi ha prou per fer tota la música: les alteracions ens donen les notes «del mig».`,
 `${H('Les tres alteracions')}`+tb(['Signe','Què fa'],[['<span style="font-size:1.4em">♯</span> <b>sostingut</b>','<b>puja</b> mig to'],['<span style="font-size:1.4em">♭</span> <b>bemoll</b>','<b>baixa</b> mig to'],['<span style="font-size:1.4em">♮</span> <b>becaire</b>','<b>anul·la</b> l\'alteració']])+
  `D'esquerra a dreta: fa sostingut, si bemoll i fa becaire (torna a ser fa natural).`+notes([{n:3,d:'r',acc:1,w:46},{n:6,d:'r',acc:-1,w:46},{n:3,d:'r',acc:2,w:46}],{max:280}),
 `${H('Tons i semitons')}El <b>semitò</b> (o mig to) és la distància més petita entre dues notes en la nostra música. Un <b>to</b> són <b>dos semitons</b>. Al piano, d'una tecla a la del costat (blanca o negra) hi ha un semitò. Entre do i re hi ha un to, perquè al mig hi ha una tecla negra: do♯ (do sostingut), que és la mateixa tecla que re♭ (re bemoll).`+
  play([[0,0],[0,1],[1,0]],'Escolta do, do sostingut i re',{dur:.5,gap:.6}),
 `${H('Els semitons naturals')}Entre <b>mi i fa</b> i entre <b>si i do</b> només hi ha un <b>semitò</b>, sense cap alteració: per això al piano no hi ha tecla negra entre aquestes notes. Entre totes les altres notes seguides hi ha un to. Per tant, mi♯ (mi sostingut) sona com fa, i do♭ (do bemoll) sona com si.`,
 `${H('Quant de temps dura una alteració')}Una alteració escrita davant d'una nota afecta aquesta nota i <b>totes les que són al mateix lloc fins al final del compàs</b>. Al compàs següent, la nota torna a ser natural, si no s'hi torna a escriure l'alteració. Si hi ha un <b>becaire</b> dins el mateix compàs, l'alteració s'anul·la des d'allà.`,
 `${H('L\'armadura')}Quan una alteració s'ha d'aplicar a tota la peça, s'escriu una sola vegada al principi, just després de la clau: és l'<b>armadura</b>. Si a l'armadura hi ha un fa♯ (fa sostingut), tots els fa de la peça són sostinguts.`,
 `${H('Confusions típiques')}${ul([`Girar-les: el sostingut <b>puja</b> i el bemoll <b>baixa</b>, i no ${no('al revés')}.`,'Escriure l\'alteració darrere la nota: va sempre <b>davant</b>, encara que en parlar la diguem després (do sostingut).','Oblidar dir l\'alteració quan es llegeix la nota.','Pensar que entre mi i fa hi ha una nota negra al piano.'])}`,
 `${H('Truc per recordar-ho')}El <b>sostingut</b> sembla una escala per pujar (♯): et <b>sosté</b> amunt. El <b>bemoll</b> (♭) sembla una b petita que pesa i fa <b>baixar</b>. I el becaire és el que «ho deixa com era».`]);

/* =====================================================================
   6 · L'ESCALA
   ===================================================================== */
T('mu_escala',[
 `${H('Què és una escala')}Una <b>escala</b> és una sèrie de notes <b>seguides</b>, pujant o baixant, que comença i acaba amb la mateixa nota (a una octava de distància). L'escala més senzilla és la de <b>do major</b>: do, re, mi, fa, sol, la, si, do. Només fa servir les tecles blanques del piano.`+
  notes([{n:0,d:'r',w:34},{n:1,d:'r',w:34},{n:2,d:'r',hi:1,w:34},{n:3,d:'r',hi:1,w:34},{n:4,d:'r',w:34},{n:5,d:'r',w:34},{n:6,d:'r',hi:1,w:34},{n:7,d:'r',hi:1,w:34}],{max:380})+
  play([0,1,2,3,4,5,6,7],'Escolta l\'escala de do',{dur:.42,gap:.45}),
 `${H('Els graus')}Cada nota de l'escala és un <b>grau</b> i es numera amb <b>números romans</b>:`+
  tb(['Grau','Nota'],[['I','do'],['II','re'],['III','mi'],['IV','fa'],['V','sol'],['VI','la'],['VII','si']])+
  `El primer grau, la nota que dona nom a l'escala, és la <b>tònica</b>: és la nota on la música «descansa» i sona acabada.`,
 `${H('Tons i semitons de l\'escala major')}Entre les notes de l'escala hi ha <b>tons</b> (T) i <b>semitons</b> (S) en aquest ordre: <b>T T S T T T S</b>.`+
  tb(['De...','Distància'],[['do-re','to'],['re-mi','to'],['mi-fa','<b>semitò</b>'],['fa-sol','to'],['sol-la','to'],['la-si','to'],['si-do','<b>semitò</b>']])+
  `En total, l'escala major té <b>5 tons i 2 semitons</b>. Al dibuix de més amunt, els dos semitons (mi-fa i si-do) estan marcats en taronja.`,
 `${H('Per què és tan important')}Totes les escales <b>majors</b> segueixen el mateix ordre T T S T T T S, comencin per la nota que comencin. Si començam per sol, per mantenir l'ordre ens cal un fa♯ (fa sostingut): sol, la, si, do, re, mi, fa♯, sol. Per això cada escala major té les seves alteracions.`,
 `${H('Escala ascendent i descendent')}Pujant (do, re, mi... do) és <b>ascendent</b>; baixant (do, si, la... do) és <b>descendent</b>. Baixant, els semitons són entre do-si i fa-mi.`,
 `${H('Confusions típiques')}${ul([`Girar els números: l'escala major té 5 tons i 2 semitons, no ${no('2 tons i 5 semitons')}.`,'Comptar notes en lloc de distàncies: l\'escala té 8 notes (amb el do agut) però 7 distàncies.','Posar els semitons a llocs equivocats: sempre són mi-fa i si-do.'])}`,
 `${H('Truc per recordar-ho')}Canta l'escala i fixa't que a mi-fa i a si-do el pas és més curtet. L'ordre T T S T T T S es pot recordar així: «dos tons i mig, tres tons i mig».`]);

/* =====================================================================
   7 · TEMPO I DINÀMICA
   ===================================================================== */
T('mu_tempo',[
 `${H('Què és el tempo')}El <b>tempo</b> (o moviment) és la <b>velocitat</b> d'una peça musical: si s'ha de tocar a poc a poc o de pressa. S'indica al principi de la partitura, damunt el pentagrama, amb paraules <b>italianes</b>, perquè molts músics dels segles passats eren italians i les seves partitures es van fer servir arreu.`,
 `${H('Els termes, de més lent a més ràpid')}`+tb(['Terme','Significat'],[['<b>Largo</b>','molt lent, ample'],['<b>Lento</b>','lent'],['<b>Adagio</b>','lent i tranquil'],['<b>Andante</b>','al pas d\'una persona que camina'],['<b>Moderato</b>','moderat'],['<b>Allegro</b>','ràpid i alegre'],['<b>Presto</b>','molt ràpid']]),
 `${H('Canvis de tempo')}De vegades la velocitat canvia dins la mateixa peça:${ul(['<b>Accelerando</b> (accel.): cada vegada més ràpid.','<b>Ritardando</b> (rit.): cada vegada més lent, sovint al final.','<b>A tempo</b>: torna a la velocitat d\'abans.'])}`,
 `${H('El metrònom')}El <b>metrònom</b> és un aparell que marca el pols amb clics regulars. La velocitat es diu en <b>pulsacions per minut</b>: «negra = 60» vol dir 60 negres per minut, és a dir, un temps cada segon (com el rellotge). «Negra = 120» és el doble de ràpid: dos temps cada segon.`,
 `${H('Exemples')}Una cançó de bressol sol ser <b>lenta</b> (adagio o andante), perquè ha de fer dormir. Una marxa per caminar és <b>andante</b> o <b>moderato</b>. Una peça per ballar molt animada pot ser <b>allegro</b> o <b>presto</b>.`+
  play([0,2,4,2,0],'Escolta-ho lent',{dur:.8,gap:.9})+' '+play([0,2,4,2,0],'Escolta-ho ràpid',{dur:.2,gap:.22}),
 `${H('Confusions típiques')}${ul([`Confondre tempo amb dinàmica: el tempo diu si és <b>ràpid o lent</b>, no si és fort o fluix. Allegro no vol dir ${no('fort')}.`,'Pensar que andante és ràpid: és un pas tranquil, el de caminar.','Girar l\'ordre d\'adagio i allegro: adagio és lent, allegro és ràpid.'])}`,
 `${H('Truc per recordar-ho')}<b>Allegro</b> sona com «alegre»: les coses alegres són ràpides i saltironejants. <b>Andante</b> ve de l'italià <i>andare</i>, que vol dir caminar. <b>Presto</b> vol dir «aviat», de pressa. I <b>Largo</b>, llarg, molt a poc a poc.`]);

// Reguladors (crescendo i diminuendo) dibuixats sense text
const hair=svgW(300,40,`<path d="M10 20L130 6M10 20L130 34" fill="none" stroke="${C.l}" stroke-width="3" stroke-linecap="round"/><path d="M170 6L290 20L170 34" fill="none" stroke="${C.o}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,300);
T('mu_dinamica',[
 `${H('Què és la dinàmica')}La <b>dinàmica</b> indica la <b>intensitat</b> amb què s'ha de tocar o cantar: fort o fluix. Igual que el tempo, s'escriu amb paraules <b>italianes</b>, però com que surten molt sovint, s'<b>abreugen</b> amb lletres que es posen davall el pentagrama.`,
 `${H('Els matisos, de més fluix a més fort')}`+tb(['Signe','Vol dir'],[['<b>pp</b> · pianissimo','molt fluix'],['<b>p</b> · piano','fluix'],['<b>mp</b> · mezzopiano','mig fluix'],['<b>mf</b> · mezzoforte','mig fort'],['<b>f</b> · forte','fort'],['<b>ff</b> · fortissimo','molt fort']]),
 `${H('Els reguladors')}Per canviar la intensitat a poc a poc s'usen els <b>reguladors</b>, que semblen un angle obert. Si s'obre cap a la dreta, és un <b>crescendo</b> (cada vegada més fort); si es tanca, és un <b>diminuendo</b> (cada vegada més fluix). També es poden escriure amb paraules: <i>cresc.</i> i <i>dim.</i>`+hair+`A l'esquerra, un crescendo; a la dreta, un diminuendo.`,
 `${H('Un exemple')}Una cançó pot començar <b>p</b> (fluix), fer un <b>crescendo</b> fins al <b>f</b> (fort) a la tornada, i acabar amb un <b>diminuendo</b> fins al <b>pp</b>. Els canvis de dinàmica donen <b>expressió</b> a la música: sense ells, sonaria plana i avorrida.`+
  muSndBtn([.04,.1,.2,.32,.42].map((v,i)=>({at:i*.5,f:muFreq(4),dur:.45,vol:v})),'Escolta un crescendo'),
 `${H('Fort no és ràpid ni agut')}La dinàmica només parla de la <b>intensitat</b>. Una peça pot ser lenta i forte, o ràpida i piano. I una nota greu pot ser pianissimo.`,
 `${H('Confusions típiques')}${ul([`Pensar que <i>piano</i> vol dir el piano instrument: aquí vol dir <b>fluix</b>. I <i>forte</i> vol dir <b>fort</b>, no ${no('ràpid')}.`,'Confondre mp i mf: el que mana és la segona lletra (p = fluix, f = fort); la m (mezzo) vol dir «mig».','Girar els reguladors: si s\'obre, creix; si es tanca, decreix.'])}`,
 `${H('Truc per recordar-ho')}El piano instrument es diu així perquè va ser un dels primers teclats que podien tocar <b>piano</b> (fluix) i <b>forte</b> (fort) segons la força dels dits: el seu nom complet era <i>pianoforte</i>. I el regulador és com una boca: com més oberta, més fort crida.`]);

/* =====================================================================
   8 · ELS INSTRUMENTS I L'ORQUESTRA
   ===================================================================== */
T('mu_families',[
 `${H('Com es classifiquen')}Els instruments s'agrupen en <b>famílies</b> segons <b>com produeixen el so</b>, no segons el material de què estan fets. La pregunta clau és: <b>què vibra?</b> Una corda, l'aire de dins un tub o l'instrument mateix quan el picam?`,
 `${H('Corda')}El so el fan unes <b>cordes</b> tibants que vibren. Segons com les fem vibrar:`+
  `<br>${ul(['<b>Corda fregada</b> (amb un arc): violí, viola, violoncel, contrabaix.','<b>Corda pinçada</b> (amb els dits o una pua): guitarra, arpa, bandúrria.','<b>Corda percudida</b> (amb martellets): piano.'])}`,
 `${H('Vent')}El so el fa l'<b>aire</b> que bufam i que vibra dins un tub. Com més llarg és el tub, més greu sona.`+
  `<br>${ul(['<b>Vent fusta</b>: l\'aire xoca amb un <b>bisell</b> (flauta dolça, flauta travessera) o fa vibrar una <b>canya</b> simple (clarinet, saxòfon) o doble (oboè, fagot).','<b>Vent metall</b>: vibren els <b>llavis</b> dins el broquet (trompeta, trombó, trompa, tuba).'])}`,
 `${H('Percussió')}El so es fa <b>picant</b>, sacsejant o fregant l'instrument.<br>${ul(['<b>Afinada</b>: fa notes concretes, i s\'hi poden tocar melodies: xilòfon, metal·lòfon, timbals, campanes tubulars.','<b>No afinada</b>: fa sons sense una nota concreta: bombo, caixa, plats, triangle, pandereta, maraques, castanyoles.'])}`,
 `${H('Altres famílies')}Els instruments <b>electrònics</b> (sintetitzador, teclat electrònic) produeixen el so amb corrent elèctric i se senten per uns altaveus. Els científics també fan servir una altra classificació, segons què vibra: <b>cordòfons</b> (cordes), <b>aeròfons</b> (aire), <b>membranòfons</b> (una pell o membrana, com el tambor), <b>idiòfons</b> (el cos de l'instrument, com el triangle) i <b>electròfons</b>.`,
 `${H('Confusions típiques')}${ul([`La <b>flauta travessera</b> i el <b>saxòfon</b> són de metall, però són de <b>vent fusta</b>: la flauta perquè l'aire xoca amb un bisell, i el saxòfon perquè té una canya. No són ${no('vent metall')}.`,'El <b>piano</b> té tecles, però és de <b>corda percudida</b>: dins hi ha cordes que piquen uns martellets.','Els <b>timbals</b> són de percussió, però <b>afinada</b>: fan notes.'])}`,
 `${H('Truc per recordar-ho')}Davant un instrument, fes-te tres preguntes. Té cordes? → corda (i com les faig sonar?). Hi bufo? → vent (vibren els llavis? → metall; si no, fusta). Si no, el pic o el sacsejo → percussió (fa notes? → afinada).`]);

T('mu_orquestra',[
 `${H('Què és una orquestra simfònica')}Una <b>orquestra simfònica</b> és un grup gran de músics, normalment entre <b>60 i 100</b>, que toquen junts instruments de les quatre famílies: <b>corda</b>, <b>vent fusta</b>, <b>vent metall</b> i <b>percussió</b>. Toca simfonies, concerts, música de pel·lícules...`,
 `${H('Els grups i els seus instruments')}${ul(['<b>Corda</b>: violins primers, violins segons, violes, violoncels i contrabaixos. És el grup amb <b>més músics</b>.','<b>Vent fusta</b>: flautes, oboès, clarinets i fagots.','<b>Vent metall</b>: trompes, trompetes, trombons i tuba.','<b>Percussió</b>: timbals, bombo, caixa, plats, triangle, xilòfon...','De vegades també hi ha <b>arpa</b> o <b>piano</b>.'])}`,
 `${H('On seu cada grup')}Els músics se situen en semicercle davant el director. La <b>corda</b> és davant de tot; el <b>vent fusta</b>, al centre; el <b>vent metall</b>, darrere; i la <b>percussió</b>, al fons. Els instruments que sonen més fort van més enrere, perquè no tapin els altres.`,
 `${H('El director i el concertino')}El <b>director</b> no toca cap instrument: amb la <b>batuta</b> (un bastonet) i les mans marca el tempo, les entrades i la dinàmica. Llegeix la <b>partitura general</b>, on hi ha les parts de tots els instruments. El <b>concertino</b> és el primer violí: seu a l'esquerra del director, toca els solos de violí i dirigeix l'afinació de l'orquestra, que comença amb el <b>la</b> que dona l'oboè.`,
 `${H('Altres agrupacions')}${ul(['<b>Orquestra de cambra</b>: més petita, d\'uns 15 a 40 músics.','<b>Banda de música</b>: vent i percussió, sense violins. Molts pobles de les Illes Balears tenen banda de música.','<b>Grup de cambra</b>: pocs músics (duo, trio, quartet de corda...).'])}`,
 `${H('Confusions típiques')}${ul([`Pensar que la percussió va davant perquè «es veu més»: va al <b>fons</b>, perquè sona molt fort.`,`Confondre el <b>concertino</b> amb el ${no('director')}: el concertino és un violinista.`,'Confondre la viola amb el violí: la viola és una mica més gran i sona més greu.'])}`,
 `${H('Truc per recordar-ho')}Ordena l'orquestra del so més suau (davant) al més fort (darrere): corda, fusta, metall, percussió. Mira el plànol i toca cada grup a la làmina per saber-ne més.`]);

/* =====================================================================
   9 · LA VEU
   ===================================================================== */
T('mu_veus',[
 `${H('Com es produeix la veu')}La veu és l'instrument que tots duim a dins. L'aire surt dels <b>pulmons</b> empès pel <b>diafragma</b>, passa per la <b>laringe</b> i fa vibrar les <b>cordes vocals</b>. Després, la boca, el nas i la gola (els <b>ressonadors</b>) fan el so més fort i li donen el timbre de cada persona.`,
 `${H('Les veus adultes')}De més aguda a més greu:`+tb(['Dona','Home'],[['<b>soprano</b>','<b>tenor</b>'],['<b>mezzo­soprano</b>','<b>baríton</b>'],['<b>contralt</b>','<b>baix</b>']])+`La més aguda de totes és la soprano, i la més greu, el baix.`,
 `${H('La veu dels infants')}Els infants tenen la <b>veu blanca</b>: aguda i semblant en nens i nenes. A l'<b>adolescència</b> la laringe creix i la veu es fa més greu: és la <b>muda de la veu</b>. Als nois es nota molt (la veu baixa gairebé una octava i, mentre canvia, de vegades «s'escapa»); a les noies, molt menys.`,
 `${H('Les agrupacions vocals')}`+tb(['Cantants','Nom'],[['1','<b>solista</b>'],['2','<b>duo</b>'],['3','<b>trio</b>'],['4','<b>quartet</b>'],['5','<b>quintet</b>'],['molts','<b>cor</b> (o coral)']])+
  `Un <b>cor mixt</b> té veus de dona i d'home (soprano, contralt, tenor i baix). Un <b>cor de veus blanques</b> és d'infants. Cantar sense cap instrument és cantar <b>a cappella</b>.`,
 `${H('Cuidar la veu')}Per cantar bé: respira amb la panxa (el diafragma), no cridis, beu aigua i no forcis la veu quan estiguis refredat. La veu també es cansa, com les cames després de córrer.`,
 `${H('Confusions típiques')}${ul([`Pensar que el <b>tenor</b> és la veu més greu d'home: és la més <b>aguda</b>. La més greu és el <b>baix</b>.`,`Confondre la <b>contralt</b> amb la ${no('soprano')}: la contralt és la veu de dona més greu.`,'Pensar que a cappella vol dir cantar fluix: vol dir cantar <b>sense instruments</b>.'])}`,
 `${H('Truc per recordar-ho')}Les veus de dona i d'home van en paral·lel: soprano i tenor (les agudes), mezzosoprano i baríton (les del mig), contralt i baix (les greus). I per a les agrupacions, fixa't en el número: duo (2, com «dos»), trio (3, com «tres»), quartet (4, com «quatre»), quintet (5, com «cinc»).`]);

/* =====================================================================
   10 · LA FORMA MUSICAL
   ===================================================================== */
// Blocs de colors per a les formes (A lila, B taronja, C verd), sense lletres
const FC={A:C.l,B:C.o,C:'#3FB57F'};
const formSVG=rows=>{let s='';rows.forEach((r,i)=>[...r].forEach((k,j)=>{s+=`<rect x="${4+j*58}" y="${4+i*40}" width="52" height="30" rx="9" fill="${FC[k]}"/>`}));return svgW(300,rows.length*40+4,s,300)};
T('mu_forma',[
 `${H('Què és la forma')}La <b>forma</b> és com està organitzada una peça musical: quines parts té i en quin ordre van. És com l'estructura d'un conte (principi, nus i final). Cada part s'anomena amb una <b>lletra</b> majúscula: la primera és <b>A</b>; si ve una part nova, és <b>B</b>; si torna la primera, tornam a posar <b>A</b>.`,
 `${H('Les formes més habituals')}`+tb(['Forma','Lletres'],[['<b>Binària</b>','A B'],['<b>Ternària</b>','A B A'],['<b>Rondó</b>','A B A C A...']])+
  `Al dibuix, cada color és una part: lila la A, taronja la B i verd la C. A dalt, la binària; al mig, la ternària; a baix, el rondó.`+formSVG(['AB','ABA','ABACA']),
 `${H('Binària, ternària i rondó')}${ul(['<b>Binària (A B)</b>: dues parts diferents, com una pregunta i una resposta.','<b>Ternària (A B A)</b>: la primera part torna al final, i això ens fa sentir que la peça s\'acaba.','<b>Rondó (A B A C A)</b>: una part, la <b>tornada</b> (A), es repeteix sempre igual, i entre tornada i tornada hi ha parts noves (les <b>estrofes</b> o episodis). Moltes cançons funcionen així. La famosa peça per a piano <i>Per a Elisa</i>, de Beethoven, té forma de rondó.'])}`,
 `${H('Altres formes')}${ul(['<b>Cànon</b>: totes les veus canten la <b>mateixa melodia</b>, però cada una comença més tard, com si s\'empaitassin. <i>Frère Jacques</i> es canta sovint en cànon.','<b>Tema amb variacions</b> (A A′ A″...): primer sona el tema i després es repeteix amb canvis de ritme, de velocitat o d\'instrument. Mozart en va fer unes de molt conegudes sobre la melodia que coneixem com «Estrelleta, on ets?».','<b>Ostinato</b>: un ritme o una melodia curta que es repeteix sense parar mentre sona la resta. El <i>Bolero</i> de Ravel té un ritme de caixa que no s\'atura mai.'])}`,
 `${H('Com descobrir la forma, pas a pas')}${ol(['Escolta la peça sencera.','Posa una A a la primera part.','Cada vegada que comença una part, pregunta\'t: «és com una que ja he sentit?». Si ho és, posa-hi la mateixa lletra; si no, la lletra següent.','Escriu totes les lletres en ordre: ABA, ABACA...'])}`,
 `${H('Confusions típiques')}${ul([`Posar una lletra nova a una part que es repeteix: si torna la A, és <b>A</b> un altre cop, no ${no('C')}.`,'Confondre ternària i rondó: a la ternària la A surt 2 vegades; al rondó, 3 o més, amb parts diferents entremig.','Oblidar comptar la primera i la darrera A quan se sumen les repeticions.'])}`,
 `${H('Truc per recordar-ho')}<b>Bi</b>nària = <b>2</b> parts (com bicicleta, 2 rodes); <b>ter</b>nària = <b>3</b> parts (com tercer); i el <b>rondó</b> fa voltes i voltes i sempre torna a la A, com una roda.`]);

/* =====================================================================
   11 · MÚSICA TRADICIONAL DE LES ILLES BALEARS
   ===================================================================== */
T('mu_tradicio',[
 `${H('Què és la música tradicional')}La <b>música tradicional</b> (o popular) és la que ha passat de pares a fills durant segles, sovint <b>d'oïda</b>, sense escriure-la. Acompanya les festes, la feina del camp, els balls i les celebracions religioses. A les Illes Balears és molt viva: es toca per <b>Sant Antoni</b>, per <b>Sant Joan</b>, a les festes patronals de cada poble i a les ballades a la plaça.`,
 `${H('Els balls')}${ul(['A <b>Mallorca</b>, el <b>ball de bot</b>, en parelles, amb diferents tipus: <b>mateixes</b>, <b>jotes</b>, <b>fandangos</b> i <b>boleros</b>. També es balla a Menorca.','A <b>Eivissa i Formentera</b>, el <b>ball pagès</b>: l\'home bota i fa sonar unes castanyoles grosses, mentre la dona fa passes petites i ràpides amb els ulls baixos.','A <b>Menorca</b>, el <b>jaleo</b>, que es balla a les festes de Sant Joan de Ciutadella, entre la gent i els cavalls.'])}`,
 `${H('Els instruments')}`+tb(['Instrument','Família'],[['<b>xeremia</b> (sac de pell amb tubs)','vent'],['<b>flabiol</b> (flauta petita)','vent'],['<b>tamborí</b>','percussió'],['<b>ximbomba</b>','percussió (es frega)'],['<b>castanyetes</b>','percussió'],['<b>guitarra</b>','corda pinçada']])+
  `Els <b>xeremiers</b> van en parella: un toca la xeremia, i l'altre el flabiol i el tamborí alhora. La <b>ximbomba</b> sona fregant una canya clavada a una pell, i acompanya les cançons de Nadal i de Sant Antoni.`,
 `${H('Eivissa i Formentera')}La música pagesa eivissenca té instruments propis: la <b>flaüta</b> (una flauta llarga) i el <b>tambor</b>, que toca la mateixa persona; les <b>castanyoles</b> grosses, i l'<b>espasí</b>, una peça de metall que es pica i que fa un so brillant.`,
 `${H('Cançons i patrimoni')}${ul(['El <b>Cant de la Sibil·la</b> es canta la nit de Nadal a les esglésies de Mallorca. Des del <b>2010</b> és <b>Patrimoni Cultural Immaterial de la Humanitat</b> (UNESCO).','Les <b>gloses</b> són versos, sovint improvisats, que diuen els <b>glosadors</b>, moltes vegades en forma de diàleg o de competició enginyosa.','El pare <b>Rafel Ginard</b> va recollir milers de cançons populars al <b>Cançoner popular de Mallorca</b>, perquè no es perdessin.','<b>La Balanguera</b> és l\'himne oficial de Mallorca: la música és d\'<b>Amadeu Vives</b> i la lletra, de <b>Joan Alcover</b>.'])}`,
 `${H('Confusions típiques')}${ul([`Pensar que la xeremia és un instrument de corda o de percussió: és de <b>vent</b> (s'hi bufa per omplir el sac).`,`Dir que el ball pagès és ${no('de Mallorca')}: és d'<b>Eivissa i Formentera</b>. El de Mallorca és el <b>ball de bot</b>.`,'Pensar que la música tradicional és només del passat: avui hi ha moltes escoles de ball de bot i de xeremiers, i grups que la toquen amb instruments moderns.'])}`,
 `${H('Truc per recordar-ho')}Associa cada illa a una imatge: <b>Mallorca</b> = xeremies i ball de bot; <b>Menorca</b> = jaleo i cavalls de Sant Joan; <b>Eivissa i Formentera</b> = flaüta, tambor i castanyoles grosses. I la nit de Nadal, la Sibil·la.`]);

})();
