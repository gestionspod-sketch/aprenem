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

/* =====================================================================
   2 · POTÈNCIES I ARREL QUADRADA
   ===================================================================== */
T('mt_potencies',[
 `${H('Què és i per a què serveix')}Una <b>potència</b> és una manera curta d'escriure una multiplicació de factors iguals: 5 × 5 × 5 = ${P(5,3)}. Serveix, per exemple, per comptar les rajoles d'un pati quadrat de 5 × 5 rajoles (${P(5,2)} = 25) o els cubets d'una capsa cúbica de 2 × 2 × 2 (${P(2,3)} = 8).`,
 `${H('Parts i com es llegeix')}La <b>base</b> és el nombre que es repeteix i l'<b>exponent</b> (el petit de dalt) diu quantes vegades es repeteix. ${P(5,2)} es llegeix «cinc al quadrat»; ${P(2,3)}, «dos al cub»; ${P(3,4)}, «tres elevat a quatre».`,
 `${H('Com es calcula, pas a pas')}${ol(['Escriu la base tantes vegades com diu l\'exponent.','Multiplica de dos en dos fins al final.'])}<br>Exemples: ${P(2,5)} = 2 × 2 × 2 × 2 × 2 = <b>32</b> · ${P(4,3)} = 4 × 4 × 4 = <b>64</b> · ${P(3,4)} = 3 × 3 × 3 × 3 = 9 × 9 = <b>81</b>. I al revés: 7 × 7 × 7 × 7 = ${P(7,4)}.`,
 `${H('Quadrats i cubs que convé saber')}`+tb(['n','1','2','3','4','5','6','7','8','9','10','11','12'],[['n²','1','4','9','16','25','36','49','64','81','100','121','144'],['n³','1','8','27','64','125','','','','','1.000','','']]),
 `${H('Casos especials')}${ul([`Exponent 1: el resultat és la base. ${P(9,1)} = 9.`,`Exponent 0: el resultat és 1. ${P(5,0)} = 1.`,`Base 1: sempre dona 1. ${P(1,8)} = 1.`,`Base 0 (amb exponent 1 o més): sempre dona 0. ${P(0,4)} = 0.`,`Base 10: és un 1 seguit de tants zeros com diu l'exponent. ${P(10,3)} = 1.000.`])}`,
 `${H('Errors típics')}L'error més freqüent és <b>multiplicar la base per l'exponent</b>: ${P(5,3)} no és ${no('5 × 3 = 15')}, és 5 × 5 × 5 = <b>125</b>. ${P(2,3)} no és ${no('6')}, és <b>8</b>. Tampoc no és el mateix ${P(2,3)} = 8 que ${P(3,2)} = 9: l'ordre importa.`,
 `${H('Truc per comprovar')}Quan l'exponent puja 1, el resultat es multiplica per la base: ${P(3,4)} = ${P(3,3)} × 3 = 27 × 3 = 81. Així pots comprovar una potència a partir de l'anterior. I recorda: les potències creixen molt de pressa!`]);

T('mt_pot10',[
 `${H('Què és i per a què serveix')}Les <b>potències de 10</b> serveixen per escriure nombres molt grans de manera curta. Els científics les fan servir sovint: la distància de la Terra al Sol és d'uns 150.000.000 km, que es pot escriure 15 × ${P(10,7)} km.`,
 `${H('La regla')}L'exponent diu <b>quants zeros</b> hi ha darrere l'1:`+tb(['Potència','Nombre','Es diu'],[[P(10,1),'10','deu'],[P(10,2),'100','cent'],[P(10,3),'1.000','mil'],[P(10,4),'10.000','deu mil'],[P(10,5),'100.000','cent mil'],[P(10,6),'1.000.000','un milió']])+`Per multiplicar un nombre per una potència de 10, hi afegim tants zeros com indica l'exponent: 7 × ${P(10,4)} = 70.000; 25 × ${P(10,3)} = 25.000. Si el nombre té coma, la correm cap a la dreta: 3,5 × ${P(10,2)} = 350.`,
 `${H('Descomposició, pas a pas')}${ol(['Mira la posició de cada xifra (unitats, desenes, centenes...).','Escriu cada xifra multiplicada per la seva potència de 10: desenes × 10, centenes × '+P(10,2)+', milers × '+P(10,3)+'...','Les unitats s\'escriuen soles i les xifres que són 0 no s\'escriuen.'])}`,
 `${H('Exemples resolts')}${ul([`5.302 = 5 × ${P(10,3)} + 3 × ${P(10,2)} + 2`,`48.070 = 4 × ${P(10,4)} + 8 × ${P(10,3)} + 7 × 10`,`2.006.400 = 2 × ${P(10,6)} + 6 × ${P(10,3)} + 4 × ${P(10,2)}`,`I al revés: 3 × ${P(10,5)} + 9 × ${P(10,2)} + 1 = 300.000 + 900 + 1 = <b>300.901</b>`])}`,
 `${H('Casos especials')}${P(10,1)} és 10, i per això a la descomposició escrivim simplement «7 × 10». ${P(10,0)} = 1 (cap zero). A vegades el nombre que multiplica la potència té més d'una xifra: 25 × ${P(10,3)} = 25.000.`,
 `${H('Errors típics')}Confondre ${P(10,3)} amb ${no('10 × 3 = 30')}: és <b>1.000</b>. Comptar malament els zeros. Escriure també les xifres que són 0 a la descomposició (no cal: 0 × ${P(10,2)} = 0). I a l'hora de recompondre, oblidar els zeros del mig: 3 × ${P(10,5)} + 9 × ${P(10,2)} no és ${no('3.900')}.`,
 `${H('Truc per comprovar')}Torna a sumar la descomposició: has d'obtenir el nombre de partida. I l'exponent més gran sempre és <b>el nombre de xifres menys 1</b>: 5.302 té 4 xifres, per tant comença amb ${P(10,3)}.`]);

T('mt_arrels',[
 `${H('Què és i per a què serveix')}L'<b>arrel quadrada</b> és l'operació contrària d'elevar al quadrat. Si un jardí quadrat fa 49 m², quant fa cada costat? 7 m, perquè 7 × 7 = 49. Ho escrivim així: ${RT(49)} = 7. El nombre de dins (49) es diu <b>radicand</b>.`,
 `${H('Com es calcula, pas a pas')}${ol(['Pensa quin nombre, multiplicat per ell mateix, dona el radicand.','Ajuda\'t de la taula dels quadrats.','Comprova-ho elevant el resultat al quadrat.'])}`+tb(['n','1','2','3','4','5','6','7','8','9','10','11','12','13','14','15'],[['n²','1','4','9','16','25','36','49','64','81','100','121','144','169','196','225']])+`Aquests nombres, que tenen arrel exacta, es diuen <b>quadrats perfectes</b>.`,
 `${H('Exemples resolts')}${ul([`${RT(81)} = 9, perquè ${P(9,2)} = 81.`,`${RT(144)} = 12, perquè ${P(12,2)} = 144.`,`${RT(400)} = 20, perquè ${P(20,2)} = 400. Truc: ${RT(4)} = 2 i, per cada dos zeros del radicand, un zero a l'arrel. Així ${RT('2.500')} = 50.`])}`,
 `${H('Arrel entera i residu')}Si el nombre no és un quadrat perfecte, busquem l'<b>arrel entera</b>: el nombre més gran que, elevat al quadrat, no passa del radicand. El que sobra és el <b>residu</b>.<br>${ul([`${RT(30)}: ${P(5,2)} = 25 encara hi cap, però ${P(6,2)} = 36 ja passa de 30. Arrel entera <b>5</b>, residu 30 − 25 = <b>5</b>.`,`${RT(90)}: ${P(9,2)} = 81 i ${P(10,2)} = 100. Arrel entera <b>9</b>, residu 90 − 81 = <b>9</b>.`])}`,
 `${H('Casos especials')}${RT(1)} = 1 i ${RT(0)} = 0. Cada quadrat perfecte és l'àrea d'un quadrat i la seva arrel és el costat: per això es diu arrel «quadrada».`,
 `${H('Errors típics')}L'arrel quadrada <b>no és la meitat</b>: ${RT(16)} = 4, no ${no('8')}. Un altre error és donar una arrel entera massa petita: si dius que ${RT(30)} és 4 amb residu 14, t'has quedat curt, perquè ${P(5,2)} = 25 també hi cabia.`,
 `${H('Truc per comprovar')}Fes la prova: arrel × arrel + residu = radicand (5 × 5 + 5 = 30). I el residu mai no pot ser més gran que el doble de l'arrel: si l'arrel és 5, el residu ha de ser 10 o menys.`]);

/* =====================================================================
   3 · MÚLTIPLES I DIVISORS
   ===================================================================== */
T('mt_multiples',[
 `${H('Què és i per a què serveix')}Si un autobús passa cada 6 minuts, passarà als minuts 0, 6, 12, 18, 24...: són els <b>múltiples de 6</b>. Si vols repartir 12 galetes en grups iguals sense que en sobri cap, pots fer grups d'1, 2, 3, 4, 6 o 12: són els <b>divisors de 12</b>.`,
 `${H('Com es troben, pas a pas')}<b>Múltiples:</b> multiplica el nombre per 0, 1, 2, 3, 4... (és la seva taula de multiplicar). N'hi ha <b>infinits</b>.<br><b>Divisors:</b>${ol(['Divideix el nombre entre 1, 2, 3, 4...','Cada divisió exacta et dona una parella de divisors: el divisor i el quocient.','Atura\'t quan les parelles comencin a repetir-se.'])}`,
 `${H('Exemples resolts')}${ul(['Divisors de 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Per tant: <b>1, 2, 3, 4, 6, 9, 12, 18 i 36</b> (el 5 no, perquè 36 : 5 no és exacta).','És 84 múltiple de 7? 84 : 7 = 12 i el residu és 0 → <b>sí</b>.','És 50 múltiple de 6? 50 : 6 = 8 i sobren 2 → <b>no</b>.'])}`,
 `${H('Casos especials')}${ul(['El 0 és múltiple de tots els nombres (0 × 6 = 0).','Cada nombre és múltiple i divisor d\'ell mateix.','L\'1 és divisor de tots els nombres.','Un nombre té infinits múltiples però només uns quants divisors.','Els nombres que només tenen dos divisors (l\'1 i ells mateixos) són els <b>nombres primers</b>.'])}`,
 `${H('Errors típics')}Confondre múltiple i divisor. Els <b>múltiples</b> són iguals o més grans que el nombre (llevat del 0); els <b>divisors</b> són iguals o més petits. Per tant, «6 és divisor de 3» és fals: 6 és múltiple de 3. Un altre error és oblidar l'1 i el mateix nombre a la llista de divisors, o deixar-se el company d'una parella.`,
 `${H('Truc per comprovar')}Aquestes tres frases volen dir el mateix: «24 és múltiple de 8», «8 és divisor de 24» i «24 és divisible per 8». Per revisar una llista de divisors, mira que vagin en parelles que multiplicades donin el nombre. Si en queda un sol al mig (com el 6 de 36), el nombre és un quadrat perfecte.`]);

T('mt_criteris',[
 `${H('Què és i per a què serveix')}Els <b>criteris de divisibilitat</b> diuen si un nombre es pot dividir exactament per un altre <b>sense fer la divisió</b>. Per exemple, si 312 alumnes han de fer grups de 3, mira: 3 + 1 + 2 = 6, que és múltiple de 3. Per tant, sí que surten grups exactes.`,
 `${H('Les regles')}`+tb(['Divisible per','Si...','Exemple'],[['2','acaba en 0, 2, 4, 6 o 8','358'],['3','la suma de les xifres és múltiple de 3','471 (4 + 7 + 1 = 12)'],['4','les dues últimes xifres formen un múltiple de 4','1.316 (16)'],['5','acaba en 0 o en 5','935'],['6','és divisible per 2 i per 3 alhora','534'],['9','la suma de les xifres és múltiple de 9','738 (7 + 3 + 8 = 18)'],['10','acaba en 0','2.470']]),
 `${H('Exemples resolts')}${ul(['738: acaba en 8 → divisible per 2. Les xifres sumen 18 → divisible per 3 i per 9. No acaba en 0 ni en 5 → no ho és per 5 ni per 10.','4.215: acaba en 5 → divisible per 5, però no per 2. Les xifres sumen 12 → divisible per 3, però no per 9.','1.260: acaba en 0 → divisible per 2, per 5 i per 10. Les xifres sumen 9 → divisible per 3 i per 9.'])}`,
 `${H('Casos especials')}${ul(['Si la suma de les xifres és gran, torna a sumar-ne les xifres: 98.784 → 9 + 8 + 7 + 8 + 4 = 36 → 3 + 6 = 9. És divisible per 9 (i per 3).','Si un nombre és divisible per 9, també ho és per 3. Al revés no sempre: 12 és divisible per 3 però no per 9.','Si acaba en 0, és divisible per 2, per 5 i per 10 alhora.'])}`,
 `${H('Errors típics')}Per al 3, <b>mirar només l'última xifra</b>: 13 acaba en 3 i no és múltiple de 3, i 27 acaba en 7 i sí que ho és. Per al 2 o el 5, sumar les xifres (no cal: només es mira l'última). I confondre «acaba en 5» amb «les xifres sumen 5».`,
 `${H('Truc per comprovar')}Recorda-ho així: <b>el 2, el 5 i el 10 miren l'última xifra; el 3 i el 9 sumen totes les xifres</b>. Si dubtes, fes la divisió amb la calculadora mental o en paper: el residu ha de ser 0.`]);

T('mt_mcm_mcd',[
 `${H('Què és i per a què serveix')}El <b>mínim comú múltiple (m.c.m.)</b> és el múltiple comú més petit de dos nombres (sense comptar el 0). Si un far fa llum cada 4 segons i un altre cada 6, tornaran a coincidir al cap de 12 segons: m.c.m.(4, 6) = 12. El <b>màxim comú divisor (m.c.d.)</b> és el divisor comú més gran. Si vols tallar dues cintes de 12 cm i 18 cm en trossos iguals tan llargs com es pugui, faràs trossos de 6 cm: m.c.d.(12, 18) = 6.`,
 `${H('Mètode 1: amb llistes')}${ol(['Per al m.c.m.: escriu els múltiples de cada nombre fins que en trobis un de comú. El primer que surt a les dues llistes és el m.c.m.','Per al m.c.d.: escriu tots els divisors de cada nombre i tria el més gran que surti a les dues llistes.'])}`,
 `${H('Mètode 2: amb factors primers')}${ol(['Descompon cada nombre en factors primers.','m.c.m.: agafa <b>tots</b> els factors (comuns i no comuns) amb l\'exponent <b>més gran</b>.','m.c.d.: agafa <b>només els comuns</b> amb l\'exponent <b>més petit</b>.'])}`,
 `${H('Exemples resolts')}${ul(['m.c.m.(6, 8): múltiples de 6 → 6, 12, 18, <b>24</b>; de 8 → 8, 16, <b>24</b>. m.c.m. = <b>24</b>.','m.c.d.(24, 36): divisors de 24 → 1, 2, 3, 4, 6, 8, 12, 24; de 36 → 1, 2, 3, 4, 6, 9, 12, 18, 36. m.c.d. = <b>12</b>.',`Amb factors: 24 = ${P(2,3)} × 3 i 36 = ${P(2,2)} × ${P(3,2)}. m.c.d. = ${P(2,2)} × 3 = <b>12</b>; m.c.m. = ${P(2,3)} × ${P(3,2)} = 8 × 9 = <b>72</b>.`])}`,
 `${H('Casos especials')}${ul(['Si un nombre és múltiple de l\'altre, el m.c.m. és el gran i el m.c.d. és el petit: m.c.m.(5, 15) = 15 i m.c.d.(5, 15) = 5.','Si no tenen cap divisor comú llevat de l\'1, el m.c.d. és 1 i el m.c.m. és el producte: m.c.d.(8, 9) = 1 i m.c.m.(8, 9) = 72.','També es pot fer amb tres nombres: m.c.m.(2, 3, 4) = 12.'])}`,
 `${H('Errors típics')}Confondre'ls. Recorda: el <b>m.c.m. és igual o més gran</b> que el nombre més gran, i el <b>m.c.d. és igual o més petit</b> que el nombre més petit. Als problemes: «cada quant tornen a coincidir?» → m.c.m.; «trossos o grups iguals, tan grans com es pugui, sense que sobri res» → m.c.d.`,
 `${H('Truc per comprovar')}El m.c.m. s'ha de poder dividir exactament pels dos nombres (24 : 6 = 4 i 24 : 8 = 3). El m.c.d. ha de dividir exactament els dos nombres (24 : 12 = 2 i 36 : 12 = 3). A més, per a dos nombres, m.c.m. × m.c.d. = el producte dels dos. Amb 6 i 8: m.c.m. = 24, m.c.d. = 2 i 24 × 2 = 48 = 6 × 8.`]);

T('mt_primers',[
 `${H('Què és i per a què serveix')}Un nombre és <b>primer</b> si només té dos divisors: l'1 i ell mateix. Si tens 7 cadires, només les pots posar en 1 fila de 7 o en 7 files d'1: el 7 és primer. Amb 12 cadires pots fer 2 files de 6 o 3 files de 4: el 12 és <b>compost</b>. Els primers són com les peces bàsiques: tots els altres nombres es fan multiplicant primers.`,
 `${H('Els primers més petits que 50')}2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43 i 47.<br>Per saber si un nombre és primer, prova de dividir-lo entre 2, 3, 5, 7, 11... Si cap divisió no és exacta, és primer. Pots aturar-te quan el divisor, multiplicat per ell mateix, passi del nombre. Exemple: 53 no és divisible per 2, 3, 5 ni 7, i 8 × 8 = 64 ja passa de 53. Per tant, 53 és primer.`,
 `${H('Descompondre en factors primers, pas a pas')}${ol(['Divideix el nombre entre el primer més petit possible (2, 3, 5, 7...).','Torna a dividir el quocient, i així fins que arribis a 1.','Escriu el nombre com la multiplicació de tots els divisors que has fet servir.'])}`+tb(['Nombre','Primer'],[['84','2'],['42','2'],['21','3'],['7','7'],['1','']])+`84 = 2 × 2 × 3 × 7 = ${P(2,2)} × 3 × 7.`,
 `${H('Més exemples')}${ul([`60 : 2 = 30 → 30 : 2 = 15 → 15 : 3 = 5 → 5 : 5 = 1. Per tant, 60 = ${P(2,2)} × 3 × 5.`,`90 : 2 = 45 → 45 : 3 = 15 → 15 : 3 = 5 → 5 : 5 = 1. Per tant, 90 = 2 × ${P(3,2)} × 5.`])}`,
 `${H('Casos especials')}${ul(['L\'1 no és ni primer ni compost (només té un divisor).','El 2 és l\'únic primer parell.','Un nombre primer es descompon en ell mateix: 13 = 13.','Cap nombre més gran que 5 acabat en 0, 2, 4, 5, 6 o 8 no és primer.'])}`,
 `${H('Errors típics')}Pensar que tots els senars són primers: 9, 15, 21, 27, 33, 35, 39, 45 i 49 no ho són. Dir que l'1 és primer. I a la descomposició, dividir per un nombre que no és primer (per exemple per 4): cal dividir per 2 i després per 2 una altra vegada.`,
 `${H('Truc per comprovar')}Multiplica tots els factors: has de tornar a obtenir el nombre (2 × 2 × 3 × 7 = 84). Revisa també que tots els factors siguin primers.`]);

/* =====================================================================
   4 · FRACCIONS
   ===================================================================== */
T('frac_de_nombre',[
 `${H('Què és i per a què serveix')}Una fracció indica una part d'un total. A ${F(3,4)}, el <b>denominador</b> (4) diu en quantes parts iguals dividim el total i el <b>numerador</b> (3) diu quantes parts n'agafam. Calcular la fracció d'un nombre serveix per respondre preguntes com «si ${F(2,5)} dels 30 alumnes vénen en bicicleta, quants són?».`,
 `${H('Com es fa, pas a pas')}${ol(['<b>Divideix</b> el nombre entre el denominador: així saps quant val cada part.','<b>Multiplica</b> el resultat pel numerador: així agafes les parts que et diuen.'])}`,
 `${H('Exemples resolts')}${ul([`${F(3,4)} de 20 → 20 : 4 = 5 → 5 × 3 = <b>15</b>`,`${F(2,5)} de 30 → 30 : 5 = 6 → 6 × 2 = <b>12</b> alumnes`,`${F(5,8)} de 48 → 48 : 8 = 6 → 6 × 5 = <b>30</b>`,`${F(7,10)} de 250 → 250 : 10 = 25 → 25 × 7 = <b>175</b>`])}`,
 `${H('Casos especials')}${ul([`Si el numerador és 1, només cal dividir: ${F(1,3)} de 27 = 9.`,`Si numerador i denominador són iguals, és el total: ${F(4,4)} de 20 = 20.`,`Si el numerador és més gran, el resultat és més que el total: ${F(5,4)} de 20 = 25.`,`«Quant en queda?»: si gastes ${F(3,4)} de 20 €, en queda ${F(1,4)}, és a dir, 5 €.`,`Al revés, si saps la part: si ${F(3,5)} d'un nombre són 12, aleshores ${F(1,5)} és 12 : 3 = 4 i el total és 4 × 5 = <b>20</b>.`])}`,
 `${H('Errors típics')}<b>Només dividir</b> i oblidar multiplicar: ${F(3,4)} de 20 no és ${no('5')}. <b>Només multiplicar</b>: tampoc no és ${no('60')}. I dividir pel numerador en lloc del denominador.`,
 `${H('Truc per comprovar')}Si la fracció és més petita que 1, el resultat ha de ser més petit que el total. Compara-ho també amb la meitat: ${F(3,4)} és més que la meitat, i la meitat de 20 és 10. Per tant, el resultat ha de ser més que 10: 15 té sentit. També pots multiplicar primer i dividir després: 20 × 3 = 60 → 60 : 4 = 15.`]);

T('mt_simplificar',[
 `${H('Què és i per a què serveix')}<b>Simplificar</b> una fracció és escriure-la amb nombres més petits sense canviar la quantitat. Si d'una pizza tallada en 8 trossos te'n menges 6, has menjat ${F(6,8)}, que és el mateix que ${F(3,4)}. Amb nombres petits és més fàcil entendre i comparar.`,
 `${H('Com es fa, pas a pas')}${ol(['Busca un nombre que divideixi alhora el numerador i el denominador (prova amb 2, 3, 5... i fes servir els criteris de divisibilitat).','Divideix tots dos entre aquest nombre.','Repeteix-ho fins que no es pugui dividir més: tens la <b>fracció irreductible</b>.'])}<br>Per fer-ho d'un sol cop, divideix tots dos entre el seu <b>màxim comú divisor</b>.`,
 `${H('Exemples resolts')}${ul([`${F(12,18)} → dividim entre 2 → ${F(6,9)} → dividim entre 3 → <b>${F(2,3)}</b>`,`${F(30,45)} → m.c.d.(30, 45) = 15 → <b>${F(2,3)}</b>`,`${F(40,100)} → dividim entre 20 → <b>${F(2,5)}</b>`,`${F(21,28)} → dividim entre 7 → <b>${F(3,4)}</b>`])}`,
 `${H('Casos especials')}${ul([`Si numerador i denominador no tenen cap divisor comú (llevat de l'1), la fracció ja és irreductible: ${F(7,9)}.`,`Si són iguals, la fracció val 1: ${F(8,8)} = 1.`,`Si el denominador divideix el numerador, surt un nombre enter: ${F(18,6)} = 3.`,`Si el numerador divideix el denominador, surt una fracció amb numerador 1: ${F(5,20)} = ${F(1,4)}.`])}`,
 `${H('Errors típics')}<b>Restar</b> el mateix nombre a dalt i a baix: ${F(12,18)} no és ${no(F(10,16))}, perquè restar no manté la quantitat. Dividir només el numerador o només el denominador. I aturar-se abans d'hora: ${F(6,9)} encara es pot simplificar entre 3.`,
 `${H('Truc per comprovar')}Dues fraccions són equivalents si els <b>productes en creu</b> són iguals: ${F(12,18)} i ${F(2,3)} → 12 × 3 = 36 i 18 × 2 = 36. Per saber si ja has acabat, mira si numerador i denominador encara són tots dos parells, acaben tots dos en 0 o 5, o les seves xifres sumen un múltiple de 3.`]);

T('frac_equiv',[
 `${H('Què és i per a què serveix')}Dues fraccions són <b>equivalents</b> si representen la mateixa quantitat, encara que s'escriguin amb nombres diferents. Mitja hora és ${F(1,2)} d'hora, que és el mateix que ${F(2,4)} o ${F(30,60)} d'hora. Mira les barres: ${F(1,2)}, ${F(2,4)} i ${F(4,8)} pinten la mateixa part.`+bars([[2,[[1,C.l]]],[4,[[2,C.l]]],[8,[[4,C.l]]]]),
 `${H('La regla')}Per trobar una fracció equivalent, <b>multiplica o divideix</b> el numerador i el denominador <b>pel mateix nombre</b> (que no sigui 0). Si multiplicam, diem que <b>amplificam</b>; si dividim, que <b>simplificam</b>. Cada fracció té infinites fraccions equivalents.`,
 `${H('Com es completa, pas a pas')}${ol(['Compara els dos denominadors (o els dos numeradors) i troba per quin nombre s\'ha multiplicat o dividit.','Fes el mateix amb l\'altre terme.'])}`,
 `${H('Exemples resolts')}${ul([`${F(3,5)} = ${F(6,10)} = ${F(9,15)} = ${F(12,20)} (multiplicam per 2, per 3, per 4)`,`${F(2,3)} = ${F('?',12)}: 3 × 4 = 12, per tant 2 × 4 = <b>8</b> → ${F(8,12)}`,`${F(15,25)} = ${F(3,'?')}: 15 : 5 = 3, per tant 25 : 5 = <b>5</b> → ${F(3,5)}`])}`,
 `${H('Saber si dues fraccions són equivalents')}Multiplica en creu. Si els dos productes són iguals, són equivalents. ${F(4,6)} i ${F(6,9)}: 4 × 9 = 36 i 6 × 6 = 36 → <b>sí</b>. ${F(3,4)} i ${F(5,6)}: 3 × 6 = 18 i 4 × 5 = 20 → <b>no</b>.`,
 `${H('Errors típics')}<b>Sumar</b> el mateix nombre a dalt i a baix: ${F(1,2)} no és equivalent a ${no(F(2,3))}. A ${F(2,3)} = ${F('?',12)}, la resposta no és ${no('11')} (sumar 9), sinó 8 (multiplicar per 4). I multiplicar només el denominador.`,
 `${H('Truc per comprovar')}Simplifica la fracció nova: has de tornar a la de partida (${F(8,12)} → dividint entre 4 → ${F(2,3)}). O fes els productes en creu.`]);

T('mt_frac_comparar',[
 `${H('Què és i per a què serveix')}Comparar fraccions serveix per saber, per exemple, qui ha menjat més pastís: qui se n'ha menjat ${F(3,8)} o qui se n'ha menjat ${F(2,5)}? Per comparar bé, les parts han de ser de la mateixa mida.`,
 `${H('Com es fa, segons el cas')}${ol([`<b>Mateix denominador:</b> és més gran la que té el numerador més gran. ${F(5,8)} ${GT} ${F(3,8)}.`,`<b>Mateix numerador:</b> és més gran la que té el denominador més petit, perquè les parts són més grans. ${F(2,3)} ${GT} ${F(2,5)}.`,`<b>Tot diferent:</b> redueix-les a comú denominador i compara els numeradors.`])}`+bars([[3,[[2,C.l]]],[5,[[2,C.o]]]])+`La barra lila és ${F(2,3)} i la taronja, ${F(2,5)}: els terços són més grans que els cinquens.`,
 `${H('Exemples resolts')}${ul([`${F(3,4)} i ${F(5,6)} → m.c.m.(4, 6) = 12 → ${F(9,12)} i ${F(10,12)}. Per tant, ${F(3,4)} ${LT} ${F(5,6)}.`,`${F(3,8)} i ${F(2,5)} → m.c.m.(8, 5) = 40 → ${F(15,40)} i ${F(16,40)}. Per tant, ${F(2,5)} és més gran.`,`Ordenar ${F(1,2)}, ${F(2,3)} i ${F(3,4)} → ${F(6,12)}, ${F(8,12)} i ${F(9,12)} → ${F(1,2)} ${LT} ${F(2,3)} ${LT} ${F(3,4)}.`])}`,
 `${H('Casos especials')}${ul([`Compara amb la meitat: ${F(3,7)} és menys de la meitat (la meitat de 7 és 3,5) i ${F(5,9)} és més de la meitat. Per tant, ${F(5,9)} ${GT} ${F(3,7)} sense fer cap càlcul.`,`Si el numerador és més gran que el denominador, la fracció és més gran que 1: ${F(7,4)} ${GT} 1.`,`També pots passar-les a decimal: ${F(3,4)} = 0,75 i ${F(4,5)} = 0,8, per tant ${F(4,5)} és més gran.`])}`,
 `${H('Errors típics')}Pensar que un denominador més gran fa la fracció més gran: ${F(1,8)} és <b>més petit</b> que ${F(1,3)} (un vuitè de pizza és un tros més petit que un terç). I comparar només els numeradors quan els denominadors són diferents.`,
 `${H('Truc per comprovar')}Multiplica en creu: per comparar ${F(3,4)} i ${F(5,6)}, fes 3 × 6 = 18 i 5 × 4 = 20. El producte més gran és el del costat de la fracció més gran: ${F(5,6)}.`]);

T('mt_comu_den',[
 `${H('Què és i per a què serveix')}Per comparar, sumar o restar fraccions, les parts han de ser de la mateixa mida. <b>Reduir a comú denominador</b> és canviar les fraccions per unes d'equivalents que tenguin el mateix denominador. Per exemple, mitja hora i un terç d'hora es poden comparar en sisens d'hora: ${F(3,6)} i ${F(2,6)}.`,
 `${H('Com es fa, pas a pas')}${ol(['Calcula el <b>m.c.m. dels denominadors</b>: serà el denominador comú.','Divideix el m.c.m. entre cada denominador per saber per quant l\'has de multiplicar.','Multiplica el numerador i el denominador de cada fracció per aquest nombre.'])}`,
 `${H('Exemples resolts')}${ul([`${F(3,4)} i ${F(5,6)} → m.c.m. = 12 → ${F(9,12)} (× 3) i ${F(10,12)} (× 2)`,`${F(1,6)} i ${F(3,8)} → m.c.m. = 24 → ${F(4,24)} (× 4) i ${F(9,24)} (× 3)`,`${F(2,3)}, ${F(1,4)} i ${F(5,6)} → m.c.m. = 12 → ${F(8,12)}, ${F(3,12)} i ${F(10,12)}`])}`,
 `${H('Casos especials')}${ul([`Si un denominador és múltiple de l'altre, el més gran ja serveix: ${F(1,3)} i ${F(5,9)} → ${F(3,9)} i ${F(5,9)}.`,`Si els denominadors no tenen cap divisor comú, el m.c.m. és el seu producte: ${F(2,5)} i ${F(1,3)} → ${F(6,15)} i ${F(5,15)}.`,'També funciona qualsevol múltiple comú (per exemple, el producte dels denominadors), però amb el m.c.m. els nombres són més petits.'])}`,
 `${H('Errors típics')}Canviar el denominador i deixar igual el numerador: ${F(3,4)} no és ${no(F(3,12))}. Si el denominador s'ha multiplicat per 3, el numerador també: ${F(9,12)}. Tampoc no es pot sumar el mateix nombre a dalt i a baix.`,
 `${H('Truc per comprovar')}Simplifica cada fracció nova: has de tornar a la de partida (${F(9,12)} → dividint entre 3 → ${F(3,4)}). I comprova que tots els denominadors nous siguin iguals.`]);

T('frac_suma_igual',[
 `${H('Què és i per a què serveix')}Si et menges ${F(2,8)} d'una pizza i el teu germà se'n menja ${F(3,8)}, entre tots dos us n'heu menjat ${F(5,8)}. Quan les fraccions tenen el <b>mateix denominador</b>, les parts són de la mateixa mida i es poden sumar directament.`+bars([[8,[[2,C.o],[3,C.l]]]]),
 `${H('La regla, pas a pas')}${ol(['Comprova que els denominadors són iguals.','Suma (o resta) els <b>numeradors</b>.','Deixa el <b>mateix denominador</b>.','Simplifica el resultat si es pot.'])}`,
 `${H('Exemples resolts')}${ul([`${F(2,7)} + ${F(3,7)} = <b>${F(5,7)}</b>`,`${F(7,9)} − ${F(4,9)} = ${F(3,9)} = <b>${F(1,3)}</b>`,`${F(3,10)} + ${F(5,10)} + ${F(1,10)} = <b>${F(9,10)}</b>`,`${F(5,6)} + ${F(4,6)} = ${F(9,6)} = <b>${F(3,2)}</b>, que és 1 i ${F(1,2)}`])}`,
 `${H('Casos especials')}${ul([`Si el resultat té el numerador igual al denominador, val 1: ${F(3,5)} + ${F(2,5)} = ${F(5,5)} = 1.`,`Si el numerador és més gran que el denominador, la fracció és més gran que 1 (fracció impròpia). La pots escriure com a nombre mixt: ${F(9,4)} = 2 i ${F(1,4)}.`,`Per restar d'1, escriu l'1 com a fracció: 1 − ${F(3,8)} = ${F(8,8)} − ${F(3,8)} = ${F(5,8)}.`])}`,
 `${H('Errors típics')}<b>Sumar els denominadors</b>: ${F(2,7)} + ${F(3,7)} no és ${no(F(5,14))}. Fixa't que ${F(5,14)} seria menys que ${F(3,7)} tot sol: no té sentit! El denominador diu en quantes parts està dividida la unitat, i això no canvia en sumar.`,
 `${H('Truc per comprovar')}Llegeix la fracció com si fos una cosa: «2 setens + 3 setens = 5 setens», igual que 2 pomes + 3 pomes = 5 pomes. Els setens no es tornen catorzens!`]);

T('frac_suma_dif',[
 `${H('Què és i per a què serveix')}Si poses ${F(1,2)} litre de llet i ${F(1,3)} de litre de suc en una gerra, quant hi ha? Mitjos i terços són trossos de mida diferent, i no es poden sumar directament. Primer els hem de convertir en trossos iguals: sisens.`+bars([[2,[[1,C.o]]],[3,[[1,C.l]]],[6,[[3,C.o],[2,C.l]]]])+`${F(1,2)} = ${F(3,6)} i ${F(1,3)} = ${F(2,6)}. Junts fan ${F(5,6)}.`,
 `${H('Com es fa, pas a pas')}${ol(['Calcula el m.c.m. dels denominadors.','Converteix cada fracció en una d\'equivalent amb aquest denominador.','Suma els numeradors i deixa el denominador comú.','Simplifica el resultat si es pot.'])}`,
 `${H('Exemples resolts')}${ul([`${F(1,2)} + ${F(1,3)} = ${F(3,6)} + ${F(2,6)} = <b>${F(5,6)}</b>`,`${F(2,3)} + ${F(1,4)} = ${F(8,12)} + ${F(3,12)} = <b>${F(11,12)}</b>`,`${F(5,6)} + ${F(3,4)} = ${F(10,12)} + ${F(9,12)} = ${F(19,12)} = <b>1 i ${F(7,12)}</b>`,`${F(1,6)} + ${F(1,3)} = ${F(1,6)} + ${F(2,6)} = ${F(3,6)} = <b>${F(1,2)}</b>`])}`,
 `${H('Casos especials')}${ul([`Si un denominador és múltiple de l'altre, només cal canviar una fracció (com a ${F(1,6)} + ${F(1,3)}).`,`Per sumar un nombre enter i una fracció, escriu l'enter com a fracció: 2 + ${F(3,5)} = ${F(10,5)} + ${F(3,5)} = ${F(13,5)}.`,`Amb tres fraccions es fa igual, amb el m.c.m. dels tres denominadors.`])}`,
 `${H('Errors típics')}Sumar numeradors i denominadors: ${F(1,2)} + ${F(1,3)} no és ${no(F(2,5))}. ${F(2,5)} és menys que ${F(1,2)}: sumant no pot sortir menys! Un altre error és canviar el denominador i oblidar canviar el numerador.`,
 `${H('Truc per comprovar')}El resultat d'una suma ha de ser més gran que cada fracció. Estima amb decimals: ${F(1,2)} = 0,5 i ${F(1,3)} és gairebé 0,33. Junts, una mica més de 0,8. I ${F(5,6)} també és una mica més de 0,8.`]);

T('mt_frac_resta',[
 `${H('Què és i per a què serveix')}Si tenies ${F(3,4)} d'un pastís i te'n menges ${F(1,6)}, quant en queda? Per restar fraccions amb denominadors diferents, primer les convertim en trossos de la mateixa mida, com a la suma.`,
 `${H('Com es fa, pas a pas')}${ol(['Calcula el m.c.m. dels denominadors.','Converteix cada fracció en una d\'equivalent amb aquest denominador.','Resta els numeradors. El denominador <b>no es resta</b>.','Simplifica el resultat si es pot.'])}`,
 `${H('Exemples resolts')}${ul([`${F(3,4)} − ${F(1,6)} = ${F(9,12)} − ${F(2,12)} = <b>${F(7,12)}</b>`,`${F(5,6)} − ${F(1,2)} = ${F(5,6)} − ${F(3,6)} = ${F(2,6)} = <b>${F(1,3)}</b>`,`${F(7,8)} − ${F(2,3)} = ${F(21,24)} − ${F(16,24)} = <b>${F(5,24)}</b>`])}`,
 `${H('Casos especials')}${ul([`Un nombre enter menys una fracció: 2 − ${F(3,5)} = ${F(10,5)} − ${F(3,5)} = <b>${F(7,5)}</b>. I 1 − ${F(2,7)} = ${F(5,7)}.`,`Problemes de «quina part queda»: si gastes ${F(1,3)} dels diners en llibres i ${F(1,4)} en roba, has gastat ${F(4,12)} + ${F(3,12)} = ${F(7,12)}. Et queda 1 − ${F(7,12)} = <b>${F(5,12)}</b>.`,`La primera fracció ha de ser més gran que la segona; si són iguals, el resultat és 0.`])}`,
 `${H('Errors típics')}Restar també els denominadors: ${F(5,6)} − ${F(1,2)} no és ${no(F(4,4))}. Fixa't que ${F(4,4)} = 1 i, en canvi, ${F(5,6)} ja és menys que 1: restant no pot sortir més! I oblidar convertir el numerador quan canvies el denominador.`,
 `${H('Truc per comprovar')}Fes la prova de la resta sumant: resultat + el que has restat = la primera fracció. ${F(7,12)} + ${F(2,12)} = ${F(9,12)} = ${F(3,4)}. És correcte.`]);

/* =====================================================================
   5 · NOMBRES DECIMALS
   ===================================================================== */
T('mt_frac_dec',[
 `${H('Què és i per a què serveix')}Les fraccions i els nombres decimals són dues maneres d'escriure la mateixa quantitat. Un quart d'euro és ${F(1,4)} €, que és 0,25 €. Recorda que <b>una fracció és una divisió</b>: ${F(3,4)} = 3 : 4 = 0,75.`,
 `${H('Les posicions decimals')}Després de la coma venen les <b>dècimes</b> (${F(1,10)} = 0,1), les <b>centèsimes</b> (${F(1,100)} = 0,01) i les <b>mil·lèsimes</b> (${F(1,1000)} = 0,001).`+tb(['U','','d','c','m'],[['4',',','7','2','5']])+`4,725 són 4 unitats, 7 dècimes, 2 centèsimes i 5 mil·lèsimes. Es llegeix «quatre coma set-cents vint-i-cinc» o «quatre unitats i set-centes vint-i-cinc mil·lèsimes».`,
 `${H('De fracció a decimal, pas a pas')}${ol(['Si el denominador és 10, 100 o 1.000, escriu el numerador i deixa tantes xifres decimals com zeros té el denominador: '+F(7,10)+' = 0,7; '+F(23,100)+' = 0,23; '+F(5,1000)+' = 0,005.','Si no, divideix el numerador entre el denominador (afegint zeros després de la coma): '+F(7,8)+' = 7 : 8 = 0,875.','Una altra manera: busca una fracció equivalent amb denominador 10 o 100: '+F(3,5)+' = '+F(6,10)+' = 0,6 i '+F(9,20)+' = '+F(45,100)+' = 0,45.'])}`,
 `${H('De decimal a fracció')}Escriu el nombre sense coma a dalt i, a baix, un 1 amb tants zeros com xifres decimals. Després simplifica: 0,35 = ${F(35,100)} = <b>${F(7,20)}</b>; 1,2 = ${F(12,10)} = <b>${F(6,5)}</b>; 0,125 = ${F(125,1000)} = <b>${F(1,8)}</b>.`,
 `${H('Equivalències que convé saber')}`+tb(['Fracció',F(1,2),F(1,4),F(3,4),F(1,5),F(1,8),F(1,10),F(1,20),F(1,100)],[['Decimal','0,5','0,25','0,75','0,2','0,125','0,1','0,05','0,01']]),
 `${H('Casos especials')}Algunes divisions no s'acaben mai: ${F(1,3)} = 0,333... i ${F(2,3)} = 0,666... (són decimals <b>periòdics</b>). Si la fracció és més gran que 1, el decimal també: ${F(7,4)} = 1,75. Els zeros a la dreta de l'última xifra decimal no canvien res: 0,5 = 0,50 = 0,500.`,
 `${H('Errors típics')}Escriure ${F(3,4)} com ${no('3,4')}: la ratlla de la fracció no és una coma! Escriure ${F(7,100)} com ${no('0,7')}: com que 100 té dos zeros, calen dues xifres decimals: <b>0,07</b>.`,
 `${H('Truc per comprovar')}El nombre de xifres decimals ha de coincidir amb els zeros del denominador (10, 100, 1.000). I si la fracció és més petita que 1, el decimal ha de començar per «0,».`]);

T('mt_dec_ordre',[
 `${H('Què és i per a què serveix')}Comparar decimals serveix per saber qui ha guanyat una cursa (12,35 s o 12,4 s?), quin producte és més barat o qui ha saltat més lluny.`,
 `${H('Com es fa, pas a pas')}${ol(['Compara la <b>part entera</b>. Si és diferent, ja està: 7,1 '+GT+' 6,95.','Si és igual, compara les <b>dècimes</b>.','Si són iguals, compara les <b>centèsimes</b>, i després les <b>mil·lèsimes</b>.','Si t\'ajuda, afegeix zeros a la dreta perquè tots tenguin les mateixes xifres decimals.'])}`,
 `${H('Exemples resolts')}${ul([`3,7 i 3,65 → 3,70 i 3,65 → 3,7 ${GT} 3,65.`,`0,09 i 0,1 → 0,09 i 0,10 → 0,1 és més gran.`,`Cursa: 12,35 s i 12,4 s → 12,35 i 12,40 → guanya qui ha fet <b>12,35 s</b> (menys temps).`,`Ordenar 2,5; 2,05; 2,55 i 2,505 → 2,500; 2,050; 2,550; 2,505 → 2,05 ${LT} 2,5 ${LT} 2,505 ${LT} 2,55.`])}`,
 `${H('Casos especials')}Entre dos decimals sempre n'hi ha d'altres: entre 2,3 i 2,4 hi ha 2,31; 2,35; 2,399... (infinits!). Els zeros <b>de la dreta</b> no canvien el valor (0,5 = 0,50), però els zeros <b>de just després de la coma</b> sí: 0,5 no és el mateix que 0,05. A la recta numèrica, el nombre més gran és el que queda més a la dreta.`,
 `${H('Errors típics')}Pensar que un decimal és més gran perquè té <b>més xifres</b>: 2,125 no és més gran que 2,3. Mirar la part decimal com si fos un nombre enter (125 és més que 3, però 0,125 és menys que 0,3).`,
 `${H('Truc per comprovar')}Pensa en diners: 2,3 € són 2 euros i 30 cèntims, i 2,125 € són 2 euros i poc més de 12 cèntims. Clarament, 2,3 € és més.`]);

T('decimals',[
 `${H('Què és i per a què serveix')}Sumam i restam decimals cada vegada que pagam o miram el canvi: una revista d'1,80 € i un suc de 2,35 €, quant costen junts? La coma separa la part entera de la part decimal.`,
 `${H('Com es fa, pas a pas')}${ol(['Col·loca els nombres un davall l\'altre amb les <b>comes alineades</b>: unitats davall unitats, dècimes davall dècimes...','Si un nombre té menys xifres decimals, afegeix-hi <b>zeros</b> a la dreta.','Suma o resta com si fossin nombres naturals.','Posa la coma al resultat, a la mateixa columna.'])}`,
 `${H('Exemples resolts')}<br>${col('2,35','+','1,80','4,15')}${col('12,40','−','3,75','8,65')}${col('7,00','−','2,36','4,64')}<br>Fixa't que 1,8 s'escriu 1,80; 12,4 s'escriu 12,40; i el 7 s'escriu 7,00.`,
 `${H('Casos especials')}Un nombre enter també té coma, encara que no la veguem: 7 = 7,00. Amb diners, sempre s'escriuen dues xifres decimals (4,5 € = 4,50 €). Es poden sumar més de dos nombres de la mateixa manera: 1,5 + 0,25 + 3 = 1,50 + 0,25 + 3,00 = 4,75.`,
 `${H('Errors típics')}Alinear els nombres per la dreta, com amb els naturals: 2,35 + 1,8 no és ${no('2,53')}. Oblidar la coma al resultat. A la resta 7 − 2,36, no posar els zeros i restar només 7 − 2.`,
 `${H('Truc per comprovar')}<b>Estima</b> amb nombres rodons: 2,35 + 1,8 és gairebé 2 + 2 = 4, i 4,15 hi és a prop. A la resta, comprova sumant: 8,65 + 3,75 = 12,40.`]);

T('mt_dec_mult',[
 `${H('Què és i per a què serveix')}Si un quilo de pomes costa 1,45 € i en compres 3 kg, pagues 1,45 × 3 = 4,35 €. Multiplicar decimals serveix per calcular preus, mesures i àrees.`,
 `${H('Per 10, 100 o 1.000')}Corre la coma <b>1, 2 o 3 llocs cap a la dreta</b> (tants com zeros). Si falten xifres, hi posam zeros: 3,45 × 100 = 345; 0,7 × 1.000 = 700; 5,2 × 10 = 52.`,
 `${H('Dos nombres qualssevol, pas a pas')}${ol(['Multiplica com si no hi hagués comes.','Compta les xifres decimals de <b>tots dos</b> factors i suma-les.','Al resultat, posa la coma deixant aquest nombre de xifres a la dreta.'])}`,
 `${H('Exemples resolts')}${ul(['2,4 × 1,3 → 24 × 13 = 312. Hi ha 1 + 1 = 2 xifres decimals → <b>3,12</b>','1,45 × 3 → 145 × 3 = 435. Hi ha 2 xifres decimals → <b>4,35</b>','0,25 × 0,4 → 25 × 4 = 100. Hi ha 2 + 1 = 3 xifres decimals → 0,100 = <b>0,1</b>'])}`,
 `${H('Casos especials')}${ul(['Si falten xifres per posar la coma, afegeix zeros a l\'esquerra: 0,3 × 0,2 → 3 × 2 = 6 → calen 2 decimals → <b>0,06</b>.','Multiplicar per 0,1 és com dividir entre 10, i per 0,01 com dividir entre 100: 56 × 0,1 = 5,6.','Multiplicar per un nombre més petit que 1 fa el resultat <b>més petit</b>: 8 × 0,5 = 4 (la meitat).'])}`,
 `${H('Errors típics')}Posar la coma comptant només els decimals d'un factor: 2,4 × 1,3 no és ${no('31,2')}. A 0,3 × 0,2, escriure ${no('0,6')} (calen dues xifres decimals). I alinear les comes com a la suma: a la multiplicació no cal.`,
 `${H('Truc per comprovar')}Estima: 2,4 × 1,3 és més que 2 × 1 = 2 i menys que 3 × 2 = 6. Per tant, 3,12 té sentit, però 31,2 o 0,312 no.`]);

T('mt_dec_div',[
 `${H('Què és i per a què serveix')}Si tres amics paguen a parts iguals un regal de 7,50 €, cadascú posa 7,50 : 3 = 2,50 €. Dividir decimals serveix per repartir diners i mesures, o per saber quantes vegades hi cap una quantitat.`,
 `${H('Els quatre casos, pas a pas')}${ol(['<b>Entre 10, 100 o 1.000:</b> corre la coma 1, 2 o 3 llocs cap a l\'esquerra: 45,6 : 100 = 0,456; 3 : 1.000 = 0,003.','<b>Decimal entre natural:</b> divideix normalment i, quan baixis la primera xifra decimal, posa la coma al quocient.','<b>Natural entre natural amb residu:</b> posa una coma al quocient, afegeix un 0 al residu i continua dividint.','<b>Divisor decimal:</b> multiplica el dividend i el divisor per 10, 100... fins que el divisor no tengui coma. Després divideix.'])}`,
 `${H('Exemples resolts')}${ul(['9,36 : 3 → 9 : 3 = 3; baixam el 3 (primera xifra decimal) i posam la coma al quocient; 3 : 3 = 1; 6 : 3 = 2 → <b>3,12</b>','7 : 4 → 1 i sobren 3; posam coma i un zero: 30 : 4 = 7 i sobren 2; 20 : 4 = 5 → <b>1,75</b>','4,5 : 0,15 → multiplicam tots dos per 100 → 450 : 15 = <b>30</b>','6 : 0,5 → multiplicam per 10 → 60 : 5 = <b>12</b> (en 6 hi caben 12 mitges)'])}`,
 `${H('Casos especials')}${ul(['Si el dividend és més petit que el divisor, el quocient comença per 0: 2,4 : 6 = <b>0,4</b>.','Algunes divisions no s\'acaben mai: 10 : 3 = 3,333... Llavors aproximam, per exemple a les centèsimes: 3,33.','Dividir entre un nombre més petit que 1 fa el resultat <b>més gran</b>: 6 : 0,5 = 12.'])}`,
 `${H('Errors típics')}Oblidar posar la coma al quocient: 9,36 : 3 no és ${no('312')}. Multiplicar per 10 o 100 només el divisor: 4,5 : 0,15 no es pot convertir en ${no('4,5 : 15')}; cal fer 450 : 15.`,
 `${H('Truc per comprovar')}Multiplica el quocient pel divisor: ha de sortir el dividend. 3,12 × 3 = 9,36 i 30 × 0,15 = 4,5. És correcte.`]);

/* =====================================================================
   6 · PROPORCIONALITAT I PERCENTATGES
   ===================================================================== */
T('mt_proporcio',[
 `${H('Què és i per a què serveix')}Dues magnituds són <b>directament proporcionals</b> si, quan una es multiplica per 2, per 3..., l'altra també es multiplica per 2, per 3... Per exemple, els quilos de pomes i el que pagues:`+tb(['Quilos','1','2','3','4','5'],[['Preu (€)','2,10','4,20','6,30','8,40','10,50']])+`Si divideixes el preu entre els quilos, sempre surt el mateix (2,10): és la <b>constant de proporcionalitat</b>.`,
 `${H('Mètode 1: reducció a la unitat')}${ol(['Calcula quant val <b>una</b> unitat (divideix).','Multiplica pel nombre d\'unitats que et demanen.'])}<br>3 kg costen 6,30 €. 1 kg costa 6,30 : 3 = 2,10 €. 5 kg costen 2,10 × 5 = <b>10,50 €</b>.`,
 `${H('Mètode 2: regla de tres')}Escriu les dades en dues files i multiplica en creu: si 3 kg → 6,30 €, aleshores 5 kg → 6,30 × 5 : 3 = <b>10,50 €</b>. Multiplicam els dos nombres que van en creu i dividim entre el que queda.`,
 `${H('Més exemples')}${ul(['Una recepta per a 4 persones porta 300 g de farina. Per a 6 persones: 300 : 4 = 75 g per persona → 75 × 6 = <b>450 g</b>.','Un cotxe fa 160 km en 2 hores, sempre a la mateixa velocitat. En 5 hores: 160 : 2 = 80 km cada hora → 80 × 5 = <b>400 km</b>.'])}`,
 `${H('Casos especials: quan NO és proporcional')}${ul(['L\'edat i l\'altura: als 6 anys no fas la meitat que als 12.','Un taxi que cobra 3 € per pujar més 1 € per quilòmetre: 1 km costa 4 € i 2 km costen 5 €, no 8 €.','Si 2 pintors pinten una paret en 6 dies, 4 pintors la pinten en 3 dies: quan una magnitud augmenta, l\'altra disminueix. Això és proporcionalitat <b>inversa</b> i no es resol igual.'])}<br>Per saber si una taula és directament proporcional, divideix cada parella de nombres: ha de sortir sempre el mateix.`,
 `${H('Errors típics')}<b>Sumar</b> en lloc de multiplicar: si 3 kg costen 6 €, 4 kg no costen ${no('7 €')} (sumant 1), sinó 8 €. A la regla de tres, dividir entre el nombre equivocat.`,
 `${H('Truc per comprovar')}Pensa si el resultat ha de ser més gran o més petit: 5 kg han de costar més que 3 kg. I divideix el resultat entre les unitats: 10,50 : 5 = 2,10, el mateix preu per quilo que abans.`]);

T('percentatges',[
 `${H('Què és i per a què serveix')}El <b>percentatge</b> (%) vol dir «de cada 100». El 25 % vol dir 25 de cada 100: a la quadrícula hi ha 25 quadrets pintats de 100.`+grid(25)+`Els percentatges surten a les rebaixes (−20 %), a la bateria del mòbil (75 %) o a les notícies (el 60 % de la població).`,
 `${H('Com es calcula, pas a pas')}Per calcular el p % d'un nombre:${ol(['Multiplica el nombre pel percentatge.','Divideix el resultat entre 100.'])}<br>Un percentatge és una fracció amb denominador 100: 25 % = ${F(25,100)} = ${F(1,4)}.`,
 `${H('Exemples resolts')}${ul(['20 % de 50 → 50 × 20 = 1.000 → 1.000 : 100 = <b>10</b>','15 % de 80 → 80 × 15 = 1.200 → 1.200 : 100 = <b>12</b>','35 % de 240 → 240 × 35 = 8.400 → 8.400 : 100 = <b>84</b>'])}`,
 `${H('Percentatges fàcils')}`+tb(['Percentatge','Vol dir','Es calcula'],[['100 %','tot','el mateix nombre'],['50 %','la meitat','dividir entre 2'],['25 %','la quarta part','dividir entre 4'],['75 %','tres quartes parts','dividir entre 4 i multiplicar per 3'],['20 %','la cinquena part','dividir entre 5'],['10 %','la desena part','dividir entre 10'],['1 %','la centèsima part','dividir entre 100']]),
 `${H('Casos especials')}${ul(['Combina percentatges fàcils: 15 % de 80 = 10 % (8) + 5 % (la meitat de 8, que és 4) = 12.','Pot haver-hi més del 100 %: el 150 % de 40 és 60.','Quin percentatge és? Divideix la part entre el total i multiplica per 100: 12 de 48 → 12 : 48 = 0,25 → <b>25 %</b>.'])}`,
 `${H('Errors típics')}Dividir el nombre entre el percentatge (50 : 20). Pensar que el 20 % de 50 és 20. Confondre el 5 % amb el 50 %.`,
 `${H('Truc per comprovar')}Compara amb la meitat i la quarta part. El 35 % de 240 ha de ser menys de la meitat (120) i més de la quarta part (60). 84 hi encaixa.`]);

T('mt_fdp',[
 `${H('Què és i per a què serveix')}Una mateixa quantitat es pot escriure de tres maneres: com a <b>fracció</b>, com a <b>decimal</b> i com a <b>percentatge</b>. «La meitat de la classe» és ${F(1,2)} de la classe, 0,5 de la classe o el 50 % de la classe. Saber passar d'una a l'altra ajuda a comparar i a calcular.`,
 `${H('Com es passa d\'una a l\'altra')}${ol([`<b>Fracció → decimal:</b> divideix el numerador entre el denominador. ${F(3,4)} = 3 : 4 = 0,75.`,`<b>Decimal → percentatge:</b> multiplica per 100. 0,75 → 75 %.`,`<b>Percentatge → decimal:</b> divideix entre 100. 8 % → 0,08.`,`<b>Percentatge → fracció:</b> posa'l damunt 100 i simplifica. 40 % = ${F(40,100)} = ${F(2,5)}.`,`<b>Fracció → percentatge:</b> busca una equivalent amb denominador 100. ${F(3,5)} = ${F(60,100)} = 60 %.`])}`,
 `${H('Exemples resolts')}${ul([`${F(3,4)} = 0,75 = 75 %`,`${F(2,5)} = 0,4 = 40 %`,`0,08 = 8 % = ${F(8,100)} = ${F(2,25)}`,`35 % = 0,35 = ${F(35,100)} = ${F(7,20)}`])}`,
 `${H('Equivalències que convé saber')}`+tb(['Fracció',F(1,2),F(1,4),F(3,4),F(1,5),F(1,10),F(1,100),'1'],[['Decimal','0,5','0,25','0,75','0,2','0,1','0,01','1'],['Percentatge','50 %','25 %','75 %','20 %','10 %','1 %','100 %']]),
 `${H('Casos especials')}${ul([`${F(1,3)} = 0,333... que és aproximadament el 33 % (no és exacte).`,`Més d'1 vol dir més del 100 %: 1,5 = 150 % = ${F(3,2)}.`,`Mig per cent: 0,5 % = 0,005.`])}`,
 `${H('Errors típics')}Dir que 0,5 és el ${no('5 %')}: és el <b>50 %</b>. Dir que 0,08 és el ${no('80 %')}: és el <b>8 %</b>. Escriure ${F(1,4)} com ${no('0,4')} o ${no('4 %')}: és 0,25 i 25 %.`,
 `${H('Truc per comprovar')}Les dues primeres xifres decimals són el percentatge: 0,37 → 37 %. Si només n'hi ha una, afegeix un zero: 0,4 = 0,40 → 40 %.`]);

T('mt_descomptes',[
 `${H('Què és i per a què serveix')}A les botigues, el preu canvia amb percentatges. Un <b>descompte</b> (rebaixa) fa baixar el preu; un <b>augment</b>, com l'IVA (un impost que a Espanya sol ser del 21 %), el fa pujar.`,
 `${H('Com es calcula, pas a pas')}${ol(['Calcula el percentatge del preu (preu × percentatge : 100).','Si és un <b>descompte</b>, resta\'l del preu. Si és un <b>augment</b>, suma\'l.'])}`,
 `${H('Exemples resolts')}${ul(['Uns pantalons de 60 € amb un 25 % de descompte: 25 % de 60 = 15 € → 60 − 15 = <b>45 €</b>.','Un joc de 40 € més el 21 % d\'IVA: 21 % de 40 = 8,40 € → 40 + 8,40 = <b>48,40 €</b>.','Una bicicleta de 250 € puja un 10 %: 10 % de 250 = 25 € → 250 + 25 = <b>275 €</b>.'])}`,
 `${H('Mètode ràpid')}Si et descompten el 15 %, pagues el 85 % (100 − 15). Una jaqueta de 80 € amb un 15 % de descompte: 80 × 85 : 100 = <b>68 €</b>. Ho pots comprovar: el 15 % de 80 és 12, i 80 − 12 = 68.`,
 `${H('Casos especials')}${ul(['Quin descompte m\'han fet? Divideix el descompte entre el preu inicial i multiplica per 100: 12 € de descompte sobre 48 € → 12 : 48 × 100 = <b>25 %</b>.','Dos descomptes seguits no se sumen: 100 € amb un 20 % fan 80 €, i un altre 10 % sobre 80 € fa 72 € (no 70 €).'])}`,
 `${H('Errors típics')}Donar el descompte com si fos el preu final (respondre 15 € en lloc de 45 €). Restar el percentatge com si fossin euros: 60 € amb un 25 % de descompte no és ${no('60 − 25 = 35 €')}. I a l'augment, calcular el 21 % però oblidar sumar-lo.`,
 `${H('Truc per comprovar')}Amb un descompte, el preu final ha de ser <b>més petit</b>; amb un augment, <b>més gran</b>. I preu final + descompte = preu inicial: 45 + 15 = 60.`]);

T('mt_escales',[
 `${H('Què és i per a què serveix')}Els mapes i els plànols són dibuixos de la realitat fets més petits. L'<b>escala</b> diu quantes vegades s'ha fet més petit. L'escala 1 : 50.000 vol dir que 1 cm del mapa són 50.000 cm a la realitat (500 m). Pot ser <b>numèrica</b> (1 : 50.000) o <b>gràfica</b> (un segment que indica quants km representa).`,
 `${H('Com es fa, pas a pas')}${ol(['Mesura la distància al mapa en centímetres.','Multiplica-la pel nombre de l\'escala: distància real = distància al mapa × escala.','Passa el resultat a una unitat còmoda: de cm a m divideix entre 100; de cm a km, entre 100.000.'])}`,
 `${H('Exemples resolts')}${ul(['Mapa a escala 1 : 200.000. Dues ciutats estan a 3 cm → 3 × 200.000 = 600.000 cm = <b>6 km</b>.','Plànol d\'una casa a escala 1 : 100. Una habitació fa 4 cm → 4 × 100 = 400 cm = <b>4 m</b>.','Al revés: a escala 1 : 50.000, quants cm són 2 km? 2 km = 200.000 cm → 200.000 : 50.000 = <b>4 cm</b>.'])}`,
 `${H('Casos especials')}${ul(['Escala gràfica: si un segment de 2 cm diu «10 km», cada centímetre del mapa són 5 km.','Escala d\'ampliació: 2 : 1 vol dir que el dibuix és el doble de gran que la realitat (per dibuixar una formiga, per exemple).','Com més gran és el nombre de l\'escala, més petit surt tot i menys detalls hi ha: un mapa a 1 : 1.000.000 mostra un país; un a 1 : 1.000, un barri.'])}`,
 `${H('Errors típics')}Oblidar canviar les unitats: 600.000 cm no són ${no('600.000 km')}. Multiplicar quan cal dividir (quan passes de la realitat al mapa). Confondre centímetres i metres.`,
 `${H('Truc per comprovar')}Per passar de cm a km es lleven 5 zeros (km, hm, dam, m, dm, cm: són 5 graons). I mira si el resultat és raonable: una habitació de 40 m o un poble a 6.000 km no tenen sentit!`]);

})();
