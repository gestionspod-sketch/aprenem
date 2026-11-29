/* Aprenem - MATEMÀTIQUES: teoria ampliada dels temes de 6è (lliçó «Aprendre»)
   Part de l'app d'estudi. Vegeu CLAUDE.md per a l'estructura i les normes.

   Per què: la teoria de cada tema eren 3-4 frases i, per estudiar un examen, l'infant havia de
   preguntar-ho tot a la IA. Aquí cada tema té una lliçó completa (5-8 paràgrafs): què és i per a
   què serveix, el procediment pas a pas, exemples resolts, casos especials, errors típics i un truc
   per comprovar el resultat.

   Aquest arxiu es carrega després de la resta d'arxius de matemàtiques i NOMÉS substitueix `teoria`
   (no toca generadors, respostes, figures `fig` ni errors típics).
   - «Llegeix-m'ho» llegeix el text sense etiquetes (`plain`, programa/nucli.js): les fraccions F(n,d)
     es llegeixen «n sobre d». Per als símbols que la veu no sabria llegir (potències, arrels, < i >)
     hi ha un text amagat (`hidden`) amb la lectura, i el símbol es dibuixa amb un SVG sense text.
   - Les figures que s'hi afegeixen són SVG sense text (la veu no les llegeix) i s'adapten al mòbil.

   Continguts: segueixen l'ordre de les unitats de «Practica Mat 6» (Vicens Vives, Illes Balears) i
   els sabers bàsics del 3r cicle (Decret 31/2022, Illes Balears; RD 157/2022). Tots els textos i
   exemples són originals: del llibre només se'n segueixen els continguts. Tots els càlculs dels
   exemples estan comprovats. */
(()=>{
// ---------- ajudes ----------
// Posa la teoria d'un tema (si existeix)
const T=(k,ps)=>{if(SK[k])SK[k].teoria=ps};
// Títol curt d'un paràgraf (el <br> fa una pausa a «Llegeix-m'ho»)
const H=s=>`<b>${s}</b><br>`;
// Llistes: numerada i amb punts
const ol=a=>a.map((s,i)=>`${i+1}. ${s}`).join('<br>');
const ul=a=>a.map(s=>`• ${s}`).join('<br>');
// Forma incorrecta ratllada
const no=s=>`<s>${s}</s>`;
// Taula dins un contenidor amb desplaçament horitzontal (els espais separen les cel·les a la veu)
const tb=(h,rows)=>`<div class="tablewrap"><table class="mini"> <tr>${h.map(x=>` <th>${x}</th>`).join('')} </tr>${rows.map(r=>` <tr>${r.map(x=>` <td style="text-align:center">${x}</td>`).join('')} </tr>`).join('')} </table></div>`;
// Potència: es veu 5³ i es llegeix «5 elevat a 3»
const P=(b,e)=>`${b}<sup><span hidden> elevat a </span>${e}</sup>`;
// Símbols dibuixats (sense text) amb la lectura amagada
const sv=(vb,w,d,read)=>`<span hidden> ${read} </span><svg viewBox="${vb}" width="${w}" height="0.8em" style="vertical-align:-0.05em;margin:0 2px" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LT=sv('0 0 10 12','0.65em','M9 1 L1 6 L9 11','és més petit que');
const GT=sv('0 0 10 12','0.65em','M1 1 L9 6 L1 11','és més gran que');
// Arrel quadrada: es veu √49 i es llegeix «arrel quadrada de 49»
const RT=n=>`<span hidden> arrel quadrada de </span><span style="white-space:nowrap"><svg viewBox="0 0 12 20" width="0.62em" height="1.15em" style="vertical-align:-0.25em" aria-hidden="true"><path d="M1 12 L4 10 L7 18 L11.5 1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg><span style="border-top:1.6px solid currentColor;padding:0 2px">${n}</span></span>`;
// Operació en columna (suma, resta, multiplicació): la veu llegeix «a + b = r»
const col=(a,op,b,r)=>`<span style="display:inline-block;font-family:ui-monospace,Consolas,monospace;text-align:right;margin:6px 18px 6px 0;vertical-align:top;line-height:1.45"><span style="display:block">${a}</span><span style="display:block">${op} ${b}</span><span style="display:block;border-top:2px solid currentColor"><span hidden> = </span>${r}</span></span>`;
// Colors del disseny Suau
const C={l:'#8B6CF0',lv:'#E3D9FD',o:'#F2853A',p:'#FDE3B8',t:'#1E1B3A',m:'#D4F1E4'};
const svgW=(w,h,inner,max)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${max}px;height:auto;display:block;margin:8px 0" aria-hidden="true">${inner}</svg>`;
// Barres de fracció. Cada fila: [parts, [[quantes, color], ...]]
const bars=(rows,max=300)=>{const W=300,h=24,g=10;let s='';
 rows.forEach(([d,segs],i)=>{const y=2+i*(h+g),fills=[];segs.forEach(([q,c])=>{for(let k=0;k<q;k++)fills.push(c)});
  for(let j=0;j<d;j++)s+=`<rect x="${(2+j*W/d).toFixed(1)}" y="${y}" width="${(W/d).toFixed(1)}" height="${h}" fill="${fills[j]||'#fff'}" stroke="${C.t}" stroke-width="1.5"/>`});
 return svgW(304,rows.length*(h+g)-g+4,s,max)};
// Quadrícula de 100 quadrets amb n pintats (percentatges)
const grid=n=>{let s='';for(let i=0;i<100;i++){const x=2+(i%10)*16,y=2+Math.floor(i/10)*16;s+=`<rect x="${x}" y="${y}" width="16" height="16" fill="${i<n?C.l:'#fff'}" stroke="${C.t}" stroke-width="1"/>`}return svgW(164,164,s,160)};

/* =====================================================================
   1 · NOMBRES NATURALS I OPERACIONS
   ===================================================================== */
T('mt_grans',[
 `${H('Què són i per a què serveixen')}Els nombres grans serveixen per comptar quantitats enormes: les persones que viuen a les Illes Balears (més d'un milió), els quilòmetres que hi ha de la Terra al Sol (uns 150 milions) o els euros que costa construir un hospital.`,
 `${H('Classes i ordres')}Les xifres s'agrupen en <b>classes</b> de tres: la classe de les unitats, la dels milers i la dels milions. Cada posició val <b>10 vegades més</b> que la de la seva dreta. Mira on és cada xifra del nombre 3.472.105:`+
  tb(['CMi','DMi','UMi','CM','DM','UM','C','D','U'],[['','','3','4','7','2','1','0','5']])+
  `UMi = unitats de milió · CM = centenes de miler · DM = desenes de miler · UM = unitats de miler. Recorda: 1 milió = 1.000 milers = 1.000.000 unitats.`,
 `${H('Com es llegeix, pas a pas')}${ol(['Separa les xifres en grups de tres començant per la dreta (amb un punt): 25008300 → 25.008.300.','Llegeix cada grup com un nombre de tres xifres i afegeix-hi el nom de la classe: «milions» o «mil».','Els grups que són 000 no es llegeixen.'])}`,
 `${H('Exemples resolts')}${ul(['25.008.300 → vint-i-cinc milions vuit mil tres-cents.','7.040.016 → set milions quaranta mil setze.','«Dos milions cinc-cents mil trenta» → 2.500.030 (a cada posició buida hi va un 0).','El valor del 8 a 5.836.214 és 800.000, perquè és a les centenes de miler.','Descomposició: 5.836.214 = 5.000.000 + 800.000 + 30.000 + 6.000 + 200 + 10 + 4.'])}`,
 `${H('Comparar nombres grans')}Si tenen <b>xifres diferents</b>, és més gran el que en té més: 1.000.000 ${GT} 999.999. Si en tenen <b>les mateixes</b>, comparam xifra a xifra començant per l'esquerra: 4.265.000 ${GT} 4.256.000, perquè les dues primeres xifres són iguals i a la tercera 6 és més que 5.`,
 `${H('Casos especials')}En català, <b>mil milions</b> és 1.000.000.000 (9 zeros). Un <b>bilió</b> és un milió de milions: 1.000.000.000.000 (12 zeros). Compte: el <i>billion</i> anglès vol dir mil milions, no un bilió!`,
 `${H('Errors típics')}El més freqüent és <b>oblidar els zeros</b>: «tres milions vint mil» no és ${no('320.000')} ni ${no('3.20.000')}, sinó <b>3.020.000</b>. Un altre error és confondre la xifra amb el seu valor: al nombre 2.700.000, el 7 no val 7, val 700.000.`,
 `${H('Truc per comprovar')}Compta les xifres: un nombre de milions en té 7, 8 o 9. Si escrius «tres milions...» i et surten 6 xifres, t'has deixat algun zero. Fes-ho també al revés: llegeix en veu alta el nombre que has escrit i mira si diu el mateix.`]);

T('mt_aprox',[
 `${H('Què és i per a què serveix')}<b>Arrodonir</b> és canviar un nombre per un altre de més senzill que hi és a prop. Ho feim cada dia: si una cosa costa 19,95 €, deim que costa «uns 20 €». També serveix per <b>estimar</b> un resultat abans de calcular-lo: 498 + 307 és més o menys 500 + 300 = 800.`,
 `${H('Com es fa, pas a pas')}${ol(['Marca la xifra de la posició a la qual has d\'arrodonir (per exemple, les centenes).','Mira la xifra que hi ha <b>just a la seva dreta</b>.','Si és 0, 1, 2, 3 o 4, la xifra marcada <b>es queda igual</b>. Si és 5, 6, 7, 8 o 9, la xifra marcada <b>augmenta 1</b>.','Totes les xifres de la dreta es converteixen en zeros (si són enters) o desapareixen (si són decimals).'])}`,
 `${H('Exemples resolts')}${ul(['4.762 a les centenes: la xifra marcada és el 7 i a la dreta hi ha un 6 → 4.800.','38.415 als milers: la xifra marcada és el 8 i a la dreta hi ha un 4 → 38.000.','2,368 a les centèsimes: la xifra marcada és el 6 i a la dreta hi ha un 8 → 2,37.','3,141 a les dècimes: la xifra marcada és l\'1 i a la dreta hi ha un 4 → 3,1.'])}`,
 `${H('Casos especials')}Si la xifra marcada és un <b>9</b> i ha d'augmentar, es converteix en 0 i se'n porta una a l'esquerra: 2.961 a les centenes → 3.000; 4,97 a les dècimes → 5,0 (és a dir, 5). No és el mateix arrodonir que <b>truncar</b>: truncar és tallar sense mirar la xifra següent (4.762 truncat a les centenes és 4.700).`,
 `${H('Errors típics')}Mirar una xifra que no toca: només compta la de <b>just a la dreta</b>. 3.449 arrodonit a les centenes és 3.400 (mira el 4, no el 9 del final!). Un altre error és esborrar les xifres en lloc de posar zeros: 4.762 arrodonit a les centenes no és ${no('48')}, és 4.800.`,
 `${H('Truc per comprovar')}Pensa entre quins dos nombres «rodons» és el teu i quin és el més proper: 4.762 és entre 4.700 i 4.800, i és més a prop de 4.800. El nombre arrodonit sempre ha de ser a prop de l'original.`]);

T('mt_combinades',[
 `${H('Què és i per a què serveix')}Quan una expressió té diverses operacions, cal seguir un <b>ordre</b> (la jerarquia de les operacions) perquè tothom obtengui el mateix resultat. Exemple de la vida real: compres unes crispetes de 4 € i 3 entrades de 8 €. Pagues 4 + 3 × 8 = 4 + 24 = <b>28 €</b>, no (4 + 3) × 8 = 56 €.`,
 `${H('L\'ordre, pas a pas')}${ol(['Les operacions de dins els <b>parèntesis</b>.','Les <b>potències</b> i les arrels (si n\'hi ha).','Les <b>multiplicacions i divisions</b>, d\'esquerra a dreta.','Les <b>sumes i restes</b>, d\'esquerra a dreta.'])}`,
 `${H('Exemples resolts')}${ul(['20 − 4 × 3 + 2 = 20 − 12 + 2 = 8 + 2 = <b>10</b>','(15 − 5) : 2 + 3 × 4 = 10 : 2 + 12 = 5 + 12 = <b>17</b>','36 : 4 × 3 = 9 × 3 = <b>27</b> (d\'esquerra a dreta: primer la divisió perquè és a l\'esquerra)',`2 + ${P(3,2)} × 2 = 2 + 9 × 2 = 2 + 18 = <b>20</b>`])}`,
 `${H('Casos especials')}Si hi ha parèntesis dins d'altres parèntesis (o claudàtors [ ]), començam pels de dins: 2 × [10 − (3 + 4)] = 2 × [10 − 7] = 2 × 3 = <b>6</b>. Amb restes seguides, sempre d'esquerra a dreta: 20 − 5 − 3 = 15 − 3 = 12 (no 20 − 2 = 18).`,
 `${H('Errors típics')}El més comú és fer-ho tot d'esquerra a dreta sense pensar: 5 + 3 × 4 no és ${no('32')}, és 5 + 12 = <b>17</b>. Un altre error és fer la multiplicació abans que la divisió quan la divisió és primer: 36 : 4 × 3 no és ${no('36 : 12 = 3')}.`,
 `${H('Truc per comprovar')}Abans de començar, <b>subratlla</b> les multiplicacions i divisions. Després escriu cada passa en una línia nova, copiant tot el que encara no has calculat. A cada línia hi ha d'haver una operació menys.`]);

T('divisions',[
 `${H('Què és i per a què serveix')}Dividir és <b>repartir en parts iguals</b> o saber quantes vegades cap un nombre dins un altre. Si repartim 157 cromos entre 6 amics, en toquen 26 a cadascú i en sobra 1. Les parts de la divisió són: <b>dividend</b> (157, el que repartim), <b>divisor</b> (6, entre quants), <b>quocient</b> (26, quant toca a cadascú) i <b>residu</b> (1, el que sobra).`,
 `${H('Com es fa, pas a pas')}${ol(['Agafa les primeres xifres del dividend: tantes com calgui perquè el nombre sigui igual o més gran que el divisor.','Busca quantes vegades hi cap el divisor i escriu-ho al quocient.','Multiplica i resta.','Baixa la xifra següent i torna a començar.','Quan ja no queden xifres per baixar, el que queda és el residu.'])}`,
 `${H('Exemples resolts')}${ul(['845 : 5 → 8 : 5 = 1 i sobren 3; baixam el 4: 34 : 5 = 6 i sobren 4; baixam el 5: 45 : 5 = 9 i sobren 0. Quocient <b>169</b>, residu 0.','1.372 : 12 → 13 : 12 = 1 i sobra 1; 17 : 12 = 1 i sobren 5; 52 : 12 = 4 i sobren 4. Quocient <b>114</b>, residu <b>4</b>.','2.415 : 23 → 24 : 23 = 1 i sobra 1; baixam l\'1: 11 : 23 no hi cap, escrivim un <b>0</b> al quocient; baixam el 5: 115 : 23 = 5. Quocient <b>105</b>, residu 0.'])}`,
 `${H('Casos especials')}${ul(['Si el residu és 0, la divisió és <b>exacta</b>; si no, és <b>entera</b>.','Si en baixar una xifra el divisor no hi cap, cal posar un <b>0 al quocient</b> (com a 2.415 : 23).','Per dividir entre 10, 100 o 1.000 un nombre acabat en zeros, en llevam tants zeros com tengui el divisor: 4.500 : 100 = 45.','Si multiplicam o dividim el dividend i el divisor pel mateix nombre, el quocient no canvia: 80 : 20 = 8 : 2 = 4.','Amb divisors de dues xifres, estima tapant les unitats: per saber quantes vegades cap 23 a 115, pensa 11 : 2, que és més o menys 5.'])}`,
 `${H('Errors típics')}Deixar un <b>residu més gran que el divisor</b>: si sobren 7 i divideixes entre 6, encara n'hi cabia un més! I oblidar el 0 del quocient: 2.415 : 23 no és ${no('15')}, és 105.`,
 `${H('Truc per comprovar')}Fes la <b>prova de la divisió</b>: divisor × quocient + residu = dividend. Per als cromos: 6 × 26 + 1 = 157. És correcte. I recorda que el residu sempre ha de ser més petit que el divisor.`]);

T('mt_problemes',[
 `${H('Què és i per a què serveix')}Els problemes de la vida real gairebé mai es resolen amb una sola operació. Per organitzar una excursió, una festa o una compra cal fer diversos càlculs encadenats. L'important és <b>entendre la situació</b> abans de calcular.`,
 `${H('El mètode, pas a pas')}${ol(['<b>Llegeix</b> amb calma i digues amb les teves paraules què et pregunten.','<b>Busca les dades</b> que necessites (a vegades n\'hi ha que sobren).','<b>Fes un pla</b>: «Què puc saber primer amb aquestes dades?».','<b>Calcula</b> pas a pas i escriu què vol dir cada resultat.','<b>Respon</b> amb una frase completa i amb les unitats (€, km, alumnes...).'])}`,
 `${H('Exemples resolts')}${ul(['Una escola compra 12 caixes de 24 llapis i les reparteix entre 8 classes. Primer: total de llapis → 12 × 24 = 288. Després: 288 : 8 = 36. <b>Cada classe rep 36 llapis.</b>','La Marta té 50 €. Compra 3 llibres de 12 € i una motxilla de 9 €. Gasta 3 × 12 + 9 = 36 + 9 = 45 €. Li sobren 50 − 45 = <b>5 €</b>.','Un tren té 6 vagons de 48 places i hi pugen 215 persones. Places: 6 × 48 = 288. Places buides: 288 − 215 = <b>73</b>.'])}`,
 `${H('Paraules que donen pistes')}«En total», «entre tots» → sumar o multiplicar. «Quant sobra», «quants més», «quant falta» → restar. «Cada», «repartir», «a parts iguals» → dividir (o multiplicar si saps el que val cada un). «El doble», «vegades» → multiplicar. Però compte: les paraules ajuden, no manen. Sempre has de pensar què passa.`,
 `${H('Errors típics')}Respondre la <b>pregunta intermèdia</b> en lloc de la final (dir que la Marta té 45 € quan això és el que gasta). Oblidar les unitats. Triar l'operació només per una paraula: «en té 5 més que jo» pot voler dir que has de restar per saber quants en tens tu.`,
 `${H('Truc per comprovar')}<b>Estima</b> abans de calcular (3 llibres d'uns 12 € són uns 36 €) i mira si el resultat s'hi assembla. Després fes el camí al revés: si li sobren 5 € i n'ha gastat 45, en tenia 5 + 45 = 50. És correcte.`]);

})();
