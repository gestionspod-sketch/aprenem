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

/* =====================================================================
   7 · NOMBRES ENTERS
   ===================================================================== */
T('mt_enters',[
 `${H('Què són i per a què serveixen')}Els <b>nombres enters</b> són els positius (+1, +2, +3...), el 0 i els negatius (−1, −2, −3...). Els negatius serveixen per a coses que són «per davall» d'un punt de referència: 3 graus sota zero (−3 °C), la segona planta del soterrani (−2), un submarí a 200 m sota el nivell del mar (−200 m) o un deute de 5 € (−5 €).`,
 `${H('Com es representen a la recta, pas a pas')}${ol(['Dibuixa una recta i marca-hi el 0.','Marca les unitats sempre a la mateixa distància.','Els positius van a la <b>dreta</b> del 0 i els negatius, a l\'<b>esquerra</b>.'])}<br>Els positius es poden escriure sense el signe + (+5 = 5), però els negatius sempre porten el signe −. El 0 no és ni positiu ni negatiu.`,
 `${H('Comparar i ordenar')}A la recta, un nombre és <b>més gran com més a la dreta</b> és. Per tant:${ul([`Qualsevol positiu és més gran que qualsevol negatiu: +3 ${GT} −5.`,`El 0 és més gran que tots els negatius: 0 ${GT} −4.`,`Entre dos negatius, és més gran el que és més a prop del 0: −2 ${GT} −7.`])}Ordenats de més petit a més gran: −6, −1, 0, +2, +5.`,
 `${H('Valor absolut i oposat')}El <b>valor absolut</b> d'un enter és la seva distància al 0, sense signe: el valor absolut de −5 és 5, i el de +5 també. L'<b>oposat</b> d'un nombre és el que és a la mateixa distància del 0, a l'altre costat: l'oposat de −5 és +5, i l'oposat de +8 és −8.`,
 `${H('Casos especials')}Passar de les paraules als nombres: «guanyar 20 €» → +20; «2 graus sota zero» → −2; «pujar 3 pisos» → +3; «el segon soterrani» → −2. Entre els negatius, el que té el valor absolut més gran és el <b>més petit</b>: −10 ${LT} −2.`,
 `${H('Errors típics')}Pensar que −7 és més gran que −2 perquè 7 és més gran que 2. Amb els negatius passa al revés! Un altre error és oblidar el signe negatiu en escriure la resposta.`,
 `${H('Truc per comprovar')}Pensa en un termòmetre: a −7 °C fa més fred que a −2 °C, per tant −7 és més petit. O pensa en diners: deure 7 € és pitjor que deure'n 2.`]);

T('mt_enters_op',[
 `${H('Què és i per a què serveix')}Sumam i restam enters quan la temperatura puja o baixa, quan un ascensor es mou o quan guanyam i gastam diners. Si a primera hora fa −3 °C i la temperatura puja 5 graus, després fa (−3) + 5 = <b>+2 °C</b>.`,
 `${H('Les regles, pas a pas')}${ol(['<b>Mateix signe:</b> suma els valors absoluts i deixa el signe. (−3) + (−5) = −8.','<b>Signe diferent:</b> resta els valors absoluts (el gran menys el petit) i posa el signe del que té el valor absolut més gran. (−7) + 4 = −3; 9 + (−2) = 7.','<b>Restar és sumar l\'oposat:</b> 5 − (−3) = 5 + 3 = 8; −2 − 6 = −2 + (−6) = −8.'])}`,
 `${H('Exemples resolts')}${ul(['(−4) − (−9) = −4 + 9 = <b>5</b>','A les 7 h fa −4 °C i a les 13 h, 6 °C. Quants graus ha pujat? 6 − (−4) = 6 + 4 = <b>10 graus</b>.','Un ascensor és al pis −2 i puja 5 pisos: −2 + 5 = <b>3</b> (el tercer pis).'])}`,
 `${H('Casos especials')}${ul(['Un nombre més el seu oposat dona 0: (−6) + 6 = 0.','Sumar 0 no canvia res: (−4) + 0 = −4.','Amb moltes operacions, suma per una banda els positius i per l\'altra els negatius: 7 − 3 + 4 − 9 → positius: 7 + 4 = 11; negatius: 3 + 9 = 12 → 11 − 12 = <b>−1</b>.','A la recta: sumar un positiu és moure\'s cap a la dreta; sumar un negatiu, cap a l\'esquerra.'])}`,
 `${H('Errors típics')}A (−7) + 4, sumar els valors i respondre ${no('−11')}, o posar el signe malament i respondre ${no('+3')}. La resposta és −3. A 5 − (−3), respondre ${no('2')}: restar un negatiu és sumar, i dona 8.`,
 `${H('Truc per comprovar')}Pensa en diners: si deus 7 € (−7) i guanyes 4 €, encara deus 3 € (−3). I treure un deute és com guanyar diners: 5 − (−3) = 8. També pots dibuixar la recta i fer els salts.`]);

T('mt_coordenades',[
 `${H('Què és i per a què serveix')}Les <b>coordenades</b> serveixen per dir exactament on és un punt, com al joc d'enfonsar vaixells, en un plànol d'una ciutat o amb el GPS. Fem servir dos eixos: l'<b>eix x</b> (horitzontal, d'abscisses) i l'<b>eix y</b> (vertical, d'ordenades). Es tallen a l'<b>origen</b>, el punt (0, 0).`,
 `${H('Com es situa un punt, pas a pas')}Per situar A(3, 2):${ol(['Comença a l\'origen (0, 0).','Mou-te en horitzontal tantes unitats com diu la <b>primera</b> coordenada (x): cap a la dreta si és positiva, cap a l\'esquerra si és negativa.','Des d\'allà, mou-te en vertical tantes unitats com diu la <b>segona</b> coordenada (y): amunt si és positiva, avall si és negativa.','Marca el punt.'])}`,
 `${H('Exemples resolts')}${ul(['A(3, 2): 3 a la dreta i 2 amunt.','B(−2, −4): 2 a l\'esquerra i 4 avall.','C(0, 5): no et mous en horitzontal; 5 amunt. Està damunt l\'eix y.','D(−4, 0): 4 a l\'esquerra i no et mous en vertical. Està damunt l\'eix x.','Distància entre (−2, 1) i (3, 1): estan a la mateixa altura, per tant 3 − (−2) = <b>5 unitats</b>.'])}`,
 `${H('Els quatre quadrants')}Els eixos divideixen el pla en quatre parts:`+tb(['Quadrant','Signes','On és'],[['1r','(+, +)','dalt a la dreta'],['2n','(−, +)','dalt a l\'esquerra'],['3r','(−, −)','baix a l\'esquerra'],['4t','(+, −)','baix a la dreta']])+`Els punts que tenen alguna coordenada igual a 0 són damunt un eix i no són de cap quadrant.`,
 `${H('Orientar-se amb els punts cardinals')}En un mapa, el <b>nord</b> és amunt, el <b>sud</b> avall, l'<b>est</b> a la dreta i l'<b>oest</b> a l'esquerra. Entre mig hi ha el nord-est (NE), el nord-oest (NO), el sud-est (SE) i el sud-oest (SO). Si mires cap al nord, l'est et queda a la mà dreta.`,
 `${H('Errors típics')}Canviar l'ordre de les coordenades: (3, 2) i (2, 3) són punts diferents! Comptar les ratlles en lloc dels salts. Oblidar el signe negatiu quan el punt és a l'esquerra o per davall.`,
 `${H('Truc per comprovar')}Recorda: «primer camines (x) i després puges o baixes l'escala (y)». Després de situar un punt, mira el quadrant: si és baix a l'esquerra, les dues coordenades han de ser negatives.`]);

/* =====================================================================
   8 · ANGLES
   ===================================================================== */
T('mt_angles',[
 `${H('Què és i per a què serveix')}Un <b>angle</b> és la part del pla entre dues semirectes (els <b>costats</b>) que surten d'un mateix punt (el <b>vèrtex</b>). Hi ha angles a tot arreu: una porta que s'obre, les agulles d'un rellotge, una rampa. Es mesuren en <b>graus</b> (°) amb el <b>transportador</b>.`,
 `${H('Com es mesura, pas a pas')}${ol(['Posa el centre del transportador damunt el vèrtex.','Posa la línia del 0 damunt un dels costats.','Mira on passa l\'altre costat i llegeix el nombre a l\'escala que <b>comença pel 0</b> del primer costat.'])}<br>Per dibuixar un angle es fa igual: marca el vèrtex, dibuixa un costat, posa el transportador, fes una marca al grau que vols i uneix-la amb el vèrtex.`,
 `${H('Tipus d\'angles')}`+tb(['Tipus','Mesura','Exemple'],[['nul','0°','agulles juntes'],['agut','menys de 90°','35°'],['recte','90°','cantonada d\'un full'],['obtús','entre 90° i 180°','120°'],['pla','180°','una línia recta'],['còncau','entre 180° i 360°','250°'],['complet','360°','una volta sencera']])+`Al rellotge, cada hora són 30° (360 : 12). A les 3 en punt, les agulles fan 90°; a les 6, 180°.`,
 `${H('Angles complementaris i suplementaris')}Dos angles són <b>complementaris</b> si sumen 90° i <b>suplementaris</b> si sumen 180°. ${ul(['Complementari de 35°: 90° − 35° = <b>55°</b>.','Suplementari de 35°: 180° − 35° = <b>145°</b>.','Suplementari de 120°: 180° − 120° = <b>60°</b>.'])}Quan dues rectes es tallen, els angles <b>oposats pel vèrtex</b> són iguals i els que són un al costat de l'altre sumen 180°.`,
 `${H('Graus i minuts')}Els graus es divideixen en <b>minuts</b>: 1° = 60′, com les hores. ${ul(['Sumar: 25° 40′ + 30° 35′ = 55° 75′. Com que 75′ = 1° 15′, el resultat és <b>56° 15′</b>.','Complementari de 52° 20′: escrivim 90° com 89° 60′ → 89° 60′ − 52° 20′ = <b>37° 40′</b>.','Mig grau són 30′, no 50′.'])}`,
 `${H('Errors típics')}Llegir l'escala equivocada del transportador i obtenir el suplementari (140° en lloc de 40°). Confondre complementari i suplementari. Fer servir el 100 en lloc del 60 amb els minuts.`,
 `${H('Truc per comprovar')}Abans de mesurar, mira si l'angle és més petit o més gran que un racó de full (90°): si és agut, la mesura ha de ser menys de 90°. Per recordar-ho: <b>complementari → cantonada (90°); suplementari → recta (180°)</b>.`]);

T('mt_angles_poligon',[
 `${H('Què és i per a què serveix')}Els tres angles de qualsevol triangle sumen sempre <b>180°</b>. Ho pots comprovar: retalla un triangle de paper, talla'n les tres puntes i ajunta-les. Formen un angle pla! Això serveix per calcular un angle sense mesurar-lo.`,
 `${H('Les regles')}${ul(['Triangle: els angles sumen <b>180°</b>.','Quadrilàter: sumen <b>360°</b> (es pot partir en 2 triangles).','Polígon de n costats: es pot partir en n − 2 triangles, per tant els seus angles sumen <b>(n − 2) × 180°</b>.','Polígon regular: tots els angles són iguals. Divideix la suma entre el nombre d\'angles.'])}`,
 `${H('Com es troba un angle que falta, pas a pas')}${ol(['Suma els angles que coneixes.','Resta-ho de la suma total (180° al triangle, 360° al quadrilàter...).'])}`,
 `${H('Exemples resolts')}${ul(['Triangle amb angles de 50° i 70°: 180° − (50° + 70°) = 180° − 120° = <b>60°</b>.','Triangle rectangle amb un angle de 35°: 180° − 90° − 35° = <b>55°</b>.','Quadrilàter amb angles de 90°, 110° i 75°: 360° − 275° = <b>85°</b>.','Pentàgon regular: (5 − 2) × 180° = 540° → 540° : 5 = <b>108°</b> cada angle.'])}`+tb(['Polígon','Triangles','Suma','Angle (si és regular)'],[['triangle','1','180°','60°'],['quadrilàter','2','360°','90°'],['pentàgon','3','540°','108°'],['hexàgon','4','720°','120°'],['octàgon','6','1.080°','135°'],['decàgon','8','1.440°','144°']]),
 `${H('Casos especials')}${ul(['Triangle equilàter: els tres angles fan 60°.','Triangle isòsceles: els dos angles de la base són iguals. Si l\'angle desigual fa 40°, cada un dels altres fa (180° − 40°) : 2 = 70°.','Triangle rectangle: els dos angles aguts sumen 90°.','Un triangle no pot tenir dos angles rectes ni dos angles obtusos (passarien de 180°).'])}`,
 `${H('Errors típics')}Fer servir 360° en un triangle. Oblidar restar un dels angles. A la fórmula, multiplicar n × 180° en lloc de (n − 2) × 180°.`,
 `${H('Truc per comprovar')}Suma tots els angles, també el que has calculat: ha de donar exactament 180° (triangle) o 360° (quadrilàter). I mira el dibuix: si l'angle sembla agut, ha de fer menys de 90°.`]);

T('mt_bisectriu',[
 `${H('Què és i per a què serveix')}La <b>bisectriu</b> d'un angle és la semirecta que surt del vèrtex i el divideix en <b>dos angles iguals</b>. La <b>mediatriu</b> d'un segment és la recta <b>perpendicular</b> al segment (forma 90°) que passa pel seu <b>punt mitjà</b>. Per exemple, si vols posar una font a la mateixa distància de dues cases, l'has de posar damunt la mediatriu del segment que les uneix.`,
 `${H('Com es dibuixa la bisectriu, pas a pas')}${ol(['Punxa el compàs al vèrtex i fes un arc que talli els dos costats (punts A i B).','Sense canviar l\'obertura, punxa a A i fes un arc cap a dins de l\'angle; després punxa a B i fes-ne un altre. Es tallen en un punt P.','Uneix el vèrtex amb P: aquesta és la bisectriu.'])}`,
 `${H('Com es dibuixa la mediatriu, pas a pas')}${ol(['Obre el compàs una mica més que la meitat del segment.','Punxa a un extrem i fes un arc per damunt i un per davall del segment.','Amb la mateixa obertura, fes el mateix des de l\'altre extrem.','Uneix els dos punts on es tallen els arcs.'])}`,
 `${H('Exemples resolts')}${ul(['La bisectriu d\'un angle de 80° fa dos angles de <b>40°</b>.','La bisectriu d\'un angle de 135° fa dos angles de 67,5°, és a dir, <b>67° 30′</b>.','Si cada meitat d\'un angle fa 28°, l\'angle sencer fa <b>56°</b>.','La mediatriu d\'un segment de 9 cm el talla a <b>4,5 cm</b> de cada extrem.'])}`,
 `${H('Propietats i casos especials')}${ul(['Cada punt de la bisectriu és a la mateixa distància dels <b>dos costats</b> de l\'angle.','Cada punt de la mediatriu és a la mateixa distància dels <b>dos extrems</b> del segment.','La bisectriu d\'un angle recte fa dos angles de 45°; la d\'un angle pla és perpendicular a la recta.','En un triangle, les tres mediatrius es tallen en un sol punt: és el centre de la circumferència que passa pels tres vèrtexs.'])}`,
 `${H('Errors típics')}Dibuixar una mediatriu que no és perpendicular o que no passa pel mig del segment. Canviar l'obertura del compàs entre els dos arcs (llavors la línia surt torta).`,
 `${H('Truc per comprovar')}Amb el transportador, mesura les dues meitats de l'angle: han de fer el mateix. Amb el regle, mira que les dues parts del segment siguin iguals, i amb l'escaire, que l'angle sigui recte.`]);

/* =====================================================================
   9 · UNITATS DE MESURA
   ===================================================================== */
T('mt_mesures',[
 `${H('Què és i per a què serveix')}Mesuram la <b>longitud</b> (quant fa de llarg) en metres (m), la <b>massa</b> (quant pesa) en grams (g) i la <b>capacitat</b> (quant líquid hi cap) en litres (l). Les fem servir per seguir una recepta, saber la distància fins a un poble o comprar aigua.`,
 `${H('La taula de les unitats')}Cada unitat és <b>10 vegades més gran</b> que la de la seva dreta:`+tb(['kilo','hecto','deca','unitat','deci','centi','mil·li'],[['km','hm','dam','m','dm','cm','mm'],['kg','hg','dag','g','dg','cg','mg'],['kl','hl','dal','l','dl','cl','ml']])+`kilo = 1.000 · hecto = 100 · deca = 10 · deci = una desena part · centi = una centèsima part · mil·li = una mil·lèsima part.`,
 `${H('Com es converteix, pas a pas')}${ol(['Situa la unitat de partida a la taula.','Compta quants graons hi ha fins a la unitat d\'arribada.','Cap a la <b>dreta</b> (unitat més petita): multiplica per 10 a cada graó (corre la coma cap a la dreta).','Cap a l\'<b>esquerra</b> (unitat més gran): divideix entre 10 a cada graó (corre la coma cap a l\'esquerra).'])}`,
 `${H('Exemples resolts')}${ul(['3,5 km a m: 3 graons a la dreta → × 1.000 → <b>3.500 m</b>','250 cm a m: 2 graons a l\'esquerra → : 100 → <b>2,5 m</b>','4.300 g a kg: 3 graons a l\'esquerra → : 1.000 → <b>4,3 kg</b>','2,5 l a cl: 2 graons a la dreta → × 100 → <b>250 cl</b>','75 ml a l: 3 graons a l\'esquerra → : 1.000 → <b>0,075 l</b>'])}`,
 `${H('Casos especials')}${ul(['Forma complexa (amb diverses unitats) → una sola unitat: 3 km 25 m = 3.000 + 25 = <b>3.025 m</b>; 2 kg 300 g = <b>2.300 g</b>.','I al revés: 4,07 m = 4 m 7 cm.','Per a masses grans: 1 <b>tona</b> (t) = 1.000 kg.','Per sumar o restar mesures, primer passa-les a la mateixa unitat: 1,5 km + 600 m = 1.500 m + 600 m = <b>2.100 m</b>.','Un litre d\'aigua pesa 1 kg.'])}`,
 `${H('Errors típics')}Comptar malament els graons. Multiplicar quan s'ha de dividir. Sumar mesures en unitats diferents: 2 m + 30 cm no és ${no('32')}, és 2,30 m (o 230 cm).`,
 `${H('Truc per comprovar')}Si passes a una unitat <b>més petita</b>, el nombre ha de <b>créixer</b> (3,5 km → 3.500 m). Si passes a una unitat <b>més gran</b>, el nombre ha de <b>disminuir</b> (250 cm → 2,5 m). Calen més trossos petits per fer la mateixa mesura.`]);

/* =====================================================================
   10 · UNITATS DE SUPERFÍCIE I VOLUM
   ===================================================================== */
T('mt_superficie',[
 `${H('Què és i per a què serveix')}La <b>superfície</b> és l'extensió que ocupa una cosa plana: el terra d'un pis (90 m²), un camp (unes quantes hectàrees) o un full (unes 600 cm²). Es mesura en unitats quadrades: el <b>metre quadrat</b> (m²) és un quadrat d'1 m de costat.`,
 `${H('Per què es multiplica per 100')}Un quadrat d'1 m de costat fa 10 dm × 10 dm, és a dir, hi caben <b>100 quadrets</b> d'1 dm². Per això, a la superfície cada unitat és <b>100 vegades</b> més gran que la de la seva dreta:`+tb(['km²','hm²','dam²','m²','dm²','cm²','mm²'],[['× 100 →','× 100 →','× 100 →','× 100 →','× 100 →','× 100 →','']]),
 `${H('Com es converteix, pas a pas')}${ol(['Compta els graons entre les dues unitats.','Cap a una unitat més petita, multiplica per 100 a cada graó (corre la coma <b>2 llocs</b> a la dreta per graó).','Cap a una unitat més gran, divideix entre 100 a cada graó (2 llocs a l\'esquerra per graó).'])}`,
 `${H('Exemples resolts')}${ul(['3 m² a cm²: 2 graons → × 10.000 → <b>30.000 cm²</b>','4.500 cm² a m²: 2 graons → : 10.000 → <b>0,45 m²</b>','2,5 km² a hm²: 1 graó → × 100 → <b>250 hm²</b>','7 ha a m²: 1 ha = 10.000 m² → <b>70.000 m²</b>'])}`,
 `${H('Unitats agràries (per a camps i terrenys)')}`+tb(['Unitat agrària','Equival a','En m²'],[['hectàrea (ha)','1 hm²','10.000 m²'],['àrea (a)','1 dam²','100 m²'],['centiàrea (ca)','1 m²','1 m²']])+`Exemple: 3 ha 25 a = 30.000 m² + 2.500 m² = <b>32.500 m²</b>. Un camp de futbol fa més o menys 0,7 ha.`,
 `${H('Errors típics')}Moure la coma només <b>1 lloc</b> per graó, com a la longitud: 3 m² no són ${no('30 dm²')}, sinó 300 dm². Confondre l'hectàrea (ha, superfície) amb l'hectòmetre (hm, longitud).`,
 `${H('Truc per comprovar')}A cada graó, <b>2 zeros</b>. Compta els graons i multiplica per 2: de m² a cm² hi ha 2 graons, per tant 4 zeros (× 10.000).`]);

T('mt_volum_unitats',[
 `${H('Què és i per a què serveix')}El <b>volum</b> és l'espai que ocupa un cos: una piscina, una capsa o un brik. Es mesura en unitats cúbiques: el <b>metre cúbic</b> (m³) és un cub d'1 m d'aresta.`,
 `${H('Per què es multiplica per 1.000')}Dins un cub d'1 dm d'aresta hi caben 10 × 10 × 10 = <b>1.000 cubets</b> d'1 cm³. Per això, al volum cada unitat és <b>1.000 vegades</b> més gran que la de la seva dreta i la coma es corre <b>3 llocs</b> per graó.`+tb(['m³','dm³','cm³','mm³'],[['× 1.000 →','× 1.000 →','× 1.000 →','']]),
 `${H('Volum i capacitat són germans')}`+tb(['Volum','Capacitat'],[['1 m³','1.000 l (1 kl)'],['1 dm³','1 l'],['1 cm³','1 ml']])+`Una ampolla d'1 litre ocupa 1 dm³.`,
 `${H('Com es converteix, pas a pas')}${ol(['Compta els graons entre les dues unitats.','Cap a una unitat més petita, multiplica per 1.000 a cada graó.','Cap a una unitat més gran, divideix entre 1.000 a cada graó.','Si et demanen litres, passa primer a dm³.'])}`,
 `${H('Exemples resolts')}${ul(['2 m³ = 2.000 dm³ = <b>2.000 l</b>','3.500 cm³ = 3,5 dm³ = <b>3,5 l</b>','0,75 l = 0,75 dm³ = <b>750 cm³</b>','Una piscina de 50 m³ té 50 × 1.000 = <b>50.000 l</b>'])}`,
 `${H('Casos especials')}1 hl = 100 l = 100 dm³ = 0,1 m³. Amb l'aigua, volum, capacitat i massa van junts: 1 cm³ d'aigua = 1 ml i pesa 1 g; 1 dm³ d'aigua = 1 l i pesa 1 kg.`,
 `${H('Errors típics')}Moure la coma 1 o 2 llocs en lloc de 3. Confondre el dm³ amb el dl: 1 dm³ és <b>1 litre</b>, no ${no('1 decilitre')}.`,
 `${H('Truc per comprovar')}A cada graó, <b>3 zeros</b>: longitud 1 zero, superfície 2 zeros, volum 3 zeros (com l'exponent: m, m², m³). I recorda: «dm³ i litre són el mateix».`]);

/* =====================================================================
   11 · ÀREES I VOLUMS
   ===================================================================== */
T('mt_lam_figures',[
 `${H('Què és i per a què serveix')}Les <b>figures planes</b> només tenen llargària i amplària. Els <b>polígons</b> tenen els costats rectes (triangles, quadrilàters, pentàgons...); el <b>cercle</b> està limitat per una línia corba. De cada figura podem calcular dues coses: el <b>perímetre</b> (la longitud de la vora) i l'<b>àrea</b> (la superfície de dins).`,
 `${H('Com fer servir la làmina')}${ol(['Mira la làmina amb els noms i toca cada figura per veure com es diu i com es calcula.','Després prova la làmina sense noms: digues el nom de cada figura abans de tocar-la.','Repeteix-ho fins que les sàpigues totes.'])}`,
 `${H('Formulari de perímetres i àrees')}`+tb(['Figura','Perímetre','Àrea'],[['quadrat','4 × costat','costat × costat'],['rectangle','2 × base + 2 × altura','base × altura'],['romboide','suma dels costats','base × altura'],['rombe','4 × costat','diagonal major × diagonal menor : 2'],['triangle','suma dels costats','base × altura : 2'],['trapezi','suma dels costats','(base major + base menor) × altura : 2'],['polígon regular','nombre de costats × costat','perímetre × apotema : 2'],['cercle','2 × π × radi','π × radi × radi']])+`π (pi) val aproximadament 3,14.`,
 `${H('Exemple resolt')}Un rectangle de 6 cm de base i 4 cm d'altura: perímetre = 6 + 4 + 6 + 4 = <b>20 cm</b>; àrea = 6 × 4 = <b>24 cm²</b>.`,
 `${H('Errors típics')}Confondre perímetre i àrea. El perímetre és una <b>longitud</b> (cm, m) i l'àrea és una <b>superfície</b> (cm², m²). Oblidar el «: 2» del triangle, el rombe i el trapezi.`,
 `${H('Truc per comprovar')}Pensa què mesures: si «camines per la vora», és el perímetre; si «pintes per dins», és l'àrea. I mira les unitats: l'àrea sempre porta el petit 2 (cm²).`]);

T('mt_poligons',[
 `${H('Què és i per a què serveix')}Un <b>polígon</b> és una figura plana tancada formada per segments rectes. N'hi ha a tot arreu: el senyal de STOP és un octàgon, les cel·les d'un rusc d'abelles són hexàgons i moltes rajoles són quadrats.`,
 `${H('Elements')}Els <b>costats</b> són els segments; els <b>vèrtexs</b>, els punts on s'ajunten dos costats; els <b>angles</b>, els que formen dos costats al vèrtex; i les <b>diagonals</b>, els segments que uneixen dos vèrtexs no veïns. Un polígon és <b>regular</b> si té tots els costats i tots els angles iguals.`,
 `${H('Noms segons el nombre de costats')}`+tb(['Costats','3','4','5','6','7','8','9','10','12'],[['Nom','triangle','quadrilàter','pentàgon','hexàgon','heptàgon','octàgon','enneàgon','decàgon','dodecàgon']]),
 `${H('Triangles i quadrilàters')}<b>Triangles</b> segons els costats: equilàter (3 iguals), isòsceles (2 iguals), escalè (cap igual). Segons els angles: acutangle (3 aguts), rectangle (1 recte), obtusangle (1 obtús).<br><b>Quadrilàters:</b> els <b>paral·lelograms</b> tenen els costats paral·lels dos a dos: quadrat (4 costats iguals i 4 angles rectes), rectangle (4 angles rectes), rombe (4 costats iguals) i romboide. Els <b>trapezis</b> només tenen dos costats paral·lels. Els <b>trapezoides</b> no en tenen cap.`,
 `${H('Perímetre, pas a pas')}${ol(['Escriu la mesura de cada costat (marca\'ls perquè no te\'n deixis cap).','Suma-les totes.','Si el polígon és regular, multiplica: nombre de costats × costat.'])}${ul(['Triangle de costats 5, 7 i 9 cm: 5 + 7 + 9 = <b>21 cm</b>.','Octàgon regular de 6 cm de costat: 8 × 6 = <b>48 cm</b>.','Rectangle de 8 cm × 3 cm: 8 + 3 + 8 + 3 = <b>22 cm</b>.','Al revés: un hexàgon regular de 42 cm de perímetre té costats de 42 : 6 = <b>7 cm</b>.'])}`,
 `${H('Errors típics')}Al rectangle, sumar només dos costats (8 + 3 = 11). Pensar que un quadrat no és un rectangle: sí que ho és (té 4 angles rectes), i també és un rombe. Confondre el rombe amb el quadrat: el rombe no té els angles rectes. Escriure el perímetre en cm² (és una longitud: cm).`,
 `${H('Truc per comprovar')}Passa el dit per la vora i compta els costats que has sumat: n'han de ser tants com costats té la figura. Per al nom, compta els vèrtexs: n'hi ha tants com costats.`]);

T('mt_area_quad',[
 `${H('Què és i per a què serveix')}L'<b>àrea</b> diu quanta superfície ocupa una figura: quants quadrets d'1 cm² (o d'1 m²) hi caben. Dins un rectangle de 5 cm × 3 cm hi caben 3 files de 5 quadrets: 15 cm². Serveix per saber quanta pintura cal per a una paret o quina mida té una catifa.`,
 `${H('Les fórmules')}${ul(['<b>Quadrat:</b> A = costat × costat','<b>Rectangle:</b> A = base × altura','<b>Romboide:</b> A = base × altura. L\'altura és la línia <b>perpendicular</b> a la base, no el costat inclinat. Si talles el triangle d\'un costat del romboide i el poses a l\'altre costat, et queda un rectangle!'])}`,
 `${H('Com es calcula, pas a pas')}${ol(['Identifica la base i l\'altura.','Comprova que estan en la <b>mateixa unitat</b>.','Multiplica.','Escriu el resultat en unitats <b>quadrades</b> (cm², m²...).'])}`,
 `${H('Exemples resolts')}${ul(['Quadrat de 7 cm de costat: 7 × 7 = <b>49 cm²</b>.','Rectangle de 12 m × 5 m: 12 × 5 = <b>60 m²</b>.','Una habitació de 4 m × 3,5 m: 4 × 3,5 = <b>14 m²</b>.','Romboide de 8 cm de base, 5 cm d\'altura i costat inclinat de 6 cm: 8 × 5 = <b>40 cm²</b> (el 6 no es fa servir per a l\'àrea).'])}`,
 `${H('Casos especials')}${ul(['Unitats diferents: un rectangle de 2 m × 50 cm → 200 cm × 50 cm = 10.000 cm² = <b>1 m²</b>.','Saber un costat a partir de l\'àrea: un rectangle de 48 m² amb una base de 8 m fa 48 : 8 = <b>6 m</b> d\'altura.','Un quadrat de 36 cm² té un costat de 6 cm, perquè 6 × 6 = 36 (és l\'arrel quadrada).'])}`,
 `${H('Errors típics')}Al romboide, multiplicar la base pel costat inclinat. Confondre l'àrea (la superfície de dins) amb el perímetre (la longitud del voltant). Oblidar el petit 2 de les unitats.`,
 `${H('Truc per comprovar')}Imagina la figura plena de quadrets i compta files × columnes. Si l'àrea et dona menys que el perímetre en una figura gran, o unitats sense ², revisa-ho.`]);

T('mt_area_tri',[
 `${H('Què és i per a què serveix')}Un <b>triangle</b> és la meitat d'un rectangle (o d'un romboide) que té la mateixa base i la mateixa altura. Per això la seva àrea és la meitat: base × altura : 2. Moltes figures es poden calcular a partir d'aquesta idea.`,
 `${H('Les fórmules i per què')}${ul(['<b>Triangle:</b> A = base × altura : 2.','<b>Rombe:</b> A = diagonal major × diagonal menor : 2. El rombe és la meitat del rectangle que té les diagonals com a costats.','<b>Trapezi:</b> A = (base major + base menor) × altura : 2. Dos trapezis iguals, un al revés de l\'altre, formen un romboide de base B + b.'])}`,
 `${H('Com es calcula, pas a pas')}${ol(['Identifica les mesures que demana la fórmula (base i altura, o les diagonals, o les dues bases i l\'altura).','Multiplica (al trapezi, primer suma les bases).','Divideix entre 2.','Escriu les unitats quadrades.'])}`,
 `${H('Exemples resolts')}${ul(['Triangle de base 10 cm i altura 6 cm: 10 × 6 : 2 = <b>30 cm²</b>.','Rombe de diagonals 8 cm i 5 cm: 8 × 5 : 2 = <b>20 cm²</b>.','Trapezi de bases 12 cm i 8 cm i altura 5 cm: (12 + 8) × 5 : 2 = 20 × 5 : 2 = <b>50 cm²</b>.'])}`,
 `${H('Casos especials')}${ul(['Al triangle rectangle, els dos costats que formen l\'angle recte (els catets) són la base i l\'altura: catets de 6 cm i 8 cm → 6 × 8 : 2 = <b>24 cm²</b>.','Al triangle obtusangle, l\'altura pot quedar fora del triangle: cal allargar la base amb una línia de punts.','Qualsevol costat pot ser la base, però l\'altura ha de ser la perpendicular a aquell costat.'])}`,
 `${H('Errors típics')}Oblidar el <b>: 2</b> (és l'error més freqüent!). Fer servir un costat inclinat com si fos l'altura. Al trapezi, multiplicar les bases en lloc de sumar-les.`,
 `${H('Truc per comprovar')}L'àrea del triangle ha de ser la meitat de la del rectangle amb la mateixa base i altura: 10 × 6 = 60, i la meitat és 30. A les tres fórmules d'aquest tema hi ha un «: 2».`]);

T('mt_area_cercle',[
 `${H('Què és i per a què serveix')}L'àrea del <b>cercle</b> diu quanta superfície hi ha dins una circumferència: quanta massa té una pizza o quanta gespa cal per a una rotonda. La fórmula fa servir el nombre <b>π</b> (pi), que val aproximadament 3,14.`,
 `${H('Àrea del cercle, pas a pas')}${ol(['Troba el <b>radi</b> (si et donen el diàmetre, divideix-lo entre 2).','Multiplica el radi per ell mateix (r × r).','Multiplica el resultat per 3,14.'])}A = π × r × r = π × r².`,
 `${H('Àrea d\'un polígon regular')}L'<b>apotema</b> és el segment que va del centre del polígon al punt mitjà d'un costat. Un polígon regular es pot partir en tants triangles iguals com costats té; per això:${ol(['Calcula el perímetre: nombre de costats × costat.','Multiplica el perímetre per l\'apotema i divideix entre 2.'])}A = perímetre × apotema : 2.`,
 `${H('Exemples resolts')}${ul(['Cercle de radi 3 cm: 3 × 3 = 9 → 9 × 3,14 = <b>28,26 cm²</b>.','Cercle de diàmetre 10 cm: el radi és 5 cm → 5 × 5 = 25 → 25 × 3,14 = <b>78,5 cm²</b>.','Hexàgon regular de costat 4 cm i apotema 3,5 cm: perímetre 6 × 4 = 24 cm → 24 × 3,5 : 2 = <b>42 cm²</b>.','Pentàgon regular de costat 6 cm i apotema 4,1 cm: perímetre 30 cm → 30 × 4,1 : 2 = <b>61,5 cm²</b>.'])}`,
 `${H('Casos especials')}${ul(['Semicercle: la meitat del cercle. Radi 4 cm → 3,14 × 16 = 50,24 → 50,24 : 2 = <b>25,12 cm²</b>.','Quart de cercle: divideix l\'àrea del cercle entre 4.','Anell (corona circular): cercle gran menys cercle petit. Radis 5 cm i 3 cm → 3,14 × (25 − 9) = 3,14 × 16 = <b>50,24 cm²</b>.'])}`,
 `${H('Errors típics')}Fer servir el diàmetre com si fos el radi. Calcular r × 2 en lloc de r × r. Confondre la fórmula de l'àrea (π × r × r) amb la de la longitud de la circumferència (2 × π × r). Al polígon, confondre l'apotema amb el costat.`,
 `${H('Truc per comprovar')}L'àrea d'un cercle és una mica més de 3 vegades el quadrat del radi. Si r = 5, r × r = 25, i l'àrea ha de ser una mica més de 75. 78,5 té sentit.`]);

T('mt_circumf',[
 `${H('Què és i per a què serveix')}La <b>circumferència</b> és la línia corba tancada que té tots els punts a la mateixa distància del <b>centre</b>. El <b>cercle</b> és la superfície que queda a dins. Una roda de bicicleta, el contorn d'un rellotge o un anell tenen forma de circumferència.`,
 `${H('Elements')}${ul(['<b>Radi</b> (r): segment del centre a la circumferència.','<b>Diàmetre</b> (d): segment que travessa la circumferència passant pel centre. d = 2 × r.','<b>Corda</b>: segment que uneix dos punts de la circumferència (el diàmetre és la corda més llarga).','<b>Arc</b>: tros de circumferència entre dos punts.'])}`,
 `${H('El nombre π i la longitud')}Si divideixes la longitud de qualsevol circumferència entre el seu diàmetre, sempre surt el mateix: <b>π</b>, que és 3,14159... (fem servir 3,14). Per tant:${ol(['Troba el diàmetre (o el radi).','Longitud = π × diàmetre, o bé 2 × π × radi.'])}`,
 `${H('Exemples resolts')}${ul(['Radi 5 cm: 2 × 3,14 × 5 = <b>31,4 cm</b>.','Diàmetre 20 cm: 3,14 × 20 = <b>62,8 cm</b>.','Una roda de 60 cm de diàmetre avança 3,14 × 60 = 188,4 cm a cada volta. En 10 voltes: 1.884 cm = <b>18,84 m</b>.','Al revés: si la longitud és 31,4 cm, el diàmetre és 31,4 : 3,14 = <b>10 cm</b>.'])}`,
 `${H('Casos especials')}${ul(['Semicircumferència: la meitat de la longitud.','Una recta pot ser <b>exterior</b> (no toca la circumferència), <b>tangent</b> (la toca en un punt) o <b>secant</b> (la talla en dos punts).','Dues circumferències amb el mateix centre i radis diferents són <b>concèntriques</b>.'])}`,
 `${H('Errors típics')}Fer π × radi (oblidar el × 2). Confondre la longitud (cm) amb l'àrea (cm²). Confondre el radi amb el diàmetre.`,
 `${H('Truc per comprovar')}La longitud d'una circumferència és una mica més de <b>3 vegades el diàmetre</b>. Si d = 20 cm, ha de ser una mica més de 60 cm: 62,8 cm és correcte.`]);

T('mt_area_comp',[
 `${H('Què és i per a què serveix')}Moltes superfícies reals no són una sola figura: la planta d'un pis en forma de L, la façana d'una casa amb teulada o un jardí amb un parterre rodó. Són <b>figures compostes</b>, formades per figures més senzilles.`,
 `${H('Com es fa, pas a pas')}${ol(['<b>Descompon</b> la figura en figures que sàpigues calcular (rectangles, triangles, semicercles...). O bé <b>completa-la</b> fins a una figura gran i després resta el tros que sobra.','Busca les mesures que falten (sovint es troben restant o sumant costats).','Calcula l\'àrea de cada tros.','<b>Suma</b> les àrees (o resta el tros que has afegit).'])}`,
 `${H('Exemple: una forma de L')}Un pis fa 10 m d'ample i 6 m de fons, però li falta un racó de 4 m × 3 m.`+svgW(220,140,`<rect x="130" y="10" width="80" height="60" fill="none" stroke="#B9B4CC" stroke-width="2" stroke-dasharray="5 5"/><polygon points="10,10 130,10 130,70 210,70 210,130 10,130" fill="${C.lv}" stroke="${C.t}" stroke-width="2.5"/><line x1="10" y1="70" x2="130" y2="70" stroke="${C.l}" stroke-width="2.5" stroke-dasharray="7 5"/>`,260)+`${ul(['<b>Restant:</b> rectangle gran 10 × 6 = 60 m², menys el racó 4 × 3 = 12 m² → 60 − 12 = <b>48 m²</b>.','<b>Sumant</b> (línia lila): tros de baix 10 × 3 = 30 m² i tros de dalt 6 × 3 = 18 m² → 30 + 18 = <b>48 m²</b>.'])}`,
 `${H('Més exemples')}${ul(['Façana d\'una casa: rectangle de 8 m × 5 m i teulada triangular de 8 m de base i 3 m d\'altura → 40 + 8 × 3 : 2 = 40 + 12 = <b>52 m²</b>.','Rectangle de 6 cm × 4 cm amb un semicercle de 4 cm de diàmetre enganxat a un costat: 24 + 3,14 × 2 × 2 : 2 = 24 + 6,28 = <b>30,28 cm²</b>.','Marc d\'una foto: rectangle de 30 cm × 20 cm amb un forat de 20 cm × 10 cm → 600 − 200 = <b>400 cm²</b>.'])}`,
 `${H('Errors típics')}Comptar dues vegades un tros que és a dues figures. Oblidar restar el forat. Barrejar unitats (m i cm). Oblidar el «: 2» del triangle o del semicercle.`,
 `${H('Truc per comprovar')}Calcula l'àrea de <b>dues maneres</b> diferents (sumant trossos i completant i restant): t'ha de sortir el mateix. A la L, totes dues maneres donen 48 m².`]);

T('mt_cossos',[
 `${H('Què és i per a què serveix')}Els <b>cossos geomètrics</b> tenen tres dimensions (llargària, amplària i altura). En veus cada dia: una capsa de sabates és un prisma, una llauna és un cilindre, una pilota és una esfera i un cucurutx de gelat és un con.`,
 `${H('Poliedres')}Els <b>poliedres</b> tenen totes les cares planes (polígons). Elements: <b>cares</b> (els polígons), <b>arestes</b> (on s'ajunten dues cares) i <b>vèrtexs</b> (on s'ajunten les arestes).${ul(['<b>Prismes:</b> dues bases iguals i paral·leles, i cares laterals rectangulars.','<b>Piràmides:</b> una base i cares laterals triangulars que s\'ajunten en un vèrtex (la cúspide).'])}El nom ve de la base: prisma pentagonal (base de 5 costats), piràmide hexagonal (base de 6 costats)...`,
 `${H('Comptar cares, vèrtexs i arestes')}Si la base té n costats:`+tb(['','Cares','Vèrtexs','Arestes'],[['Prisma','n + 2','2 × n','3 × n'],['Piràmide','n + 1','n + 1','2 × n']])+`${ul(['Prisma pentagonal (n = 5): 7 cares, 10 vèrtexs, 15 arestes.','Piràmide hexagonal (n = 6): 7 cares, 7 vèrtexs, 12 arestes.','Cub (prisma de base quadrada amb totes les arestes iguals): 6 cares, 8 vèrtexs, 12 arestes.'])}`,
 `${H('La fórmula d\'Euler')}En tots aquests poliedres es compleix: <b>cares + vèrtexs = arestes + 2</b>. Cub: 6 + 8 = 12 + 2. Prisma pentagonal: 7 + 10 = 15 + 2.`,
 `${H('Cossos rodons i casos especials')}Els <b>cossos rodons</b> tenen alguna superfície corba: el <b>cilindre</b> (dues bases circulars), el <b>con</b> (una base circular i un vèrtex) i l'<b>esfera</b> (tots els punts a la mateixa distància del centre). No són poliedres. Hi ha només 5 <b>poliedres regulars</b> (totes les cares iguals i regulars): tetràedre, cub, octàedre, dodecàedre i icosàedre.`,
 `${H('Errors típics')}Comptar només les cares que es veuen al dibuix: també n'hi ha al darrere i a baix! Confondre prisma i piràmide. Dir que el cilindre és un poliedre.`,
 `${H('Truc per comprovar')}Fes servir la fórmula d'Euler: si cares + vèrtexs no dona arestes + 2, t'has deixat alguna cosa per comptar.`]);

T('mt_lam_cossos',[
 `${H('Què és i per a què serveix')}Aquesta làmina mostra els cossos geomètrics més importants. Els <b>poliedres</b> tenen totes les cares planes (cub, prismes, piràmides); els <b>cossos rodons</b> tenen alguna superfície corba (cilindre, con, esfera). Toca cada cos per veure'l.`,
 `${H('Com fer servir la làmina')}${ol(['Mira la làmina amb els noms i toca cada cos.','Fixa\'t en les cares, les arestes i els vèrtexs de cada un.','Després prova-ho sense noms: digues el nom abans de tocar-lo.'])}`,
 `${H('Desenvolupaments plans')}Si retallam un cos i el desplegam damunt la taula, obtenim el seu <b>desenvolupament pla</b>:`+tb(['Cos','Desenvolupament'],[['cub','6 quadrats iguals'],['prisma triangular','2 triangles i 3 rectangles'],['piràmide quadrangular','1 quadrat i 4 triangles'],['cilindre','2 cercles i 1 rectangle'],['con','1 cercle i 1 tros de cercle (sector)'],['esfera','no es pot desplegar sense trencar-la']]),
 `${H('Exemple')}La paret corbada d'una llauna, si la desenrotlles, és un rectangle: la base del rectangle fa el mateix que la longitud de la circumferència de la tapa.`,
 `${H('Errors típics')}Pensar que qualsevol figura amb 6 quadrats es pot plegar en un cub: depèn de com estan col·locats. Confondre el con (base rodona) amb la piràmide (base de polígon).`,
 `${H('Truc per comprovar')}Imagina que plegues el desenvolupament: cada aresta ha d'ajuntar dues cares, i no hi pot haver dues cares que quedin una damunt l'altra.`]);

T('mt_volum',[
 `${H('Què és i per a què serveix')}El <b>volum</b> és l'espai que ocupa un cos. El podem comptar en cubets d'1 cm³ (cubs d'1 cm d'aresta). Serveix per saber quanta aigua hi cap en una peixera o quantes capses caben dins un camió.`,
 `${H('Les fórmules, pas a pas')}${ol(['Comprova que totes les mesures estan en la <b>mateixa unitat</b>.','<b>Ortoedre</b> (prisma rectangular, com una capsa): V = llarg × ample × alt. <b>Cub</b>: V = aresta × aresta × aresta.','Escriu el resultat en unitats <b>cúbiques</b> (cm³, m³...).'])}`,
 `${H('Exemples resolts')}${ul(['Capsa de 5 cm × 3 cm × 2 cm: 5 × 3 × 2 = <b>30 cm³</b> (hi caben 30 cubets).',`Cub de 4 cm d'aresta: 4 × 4 × 4 = ${P(4,3)} = <b>64 cm³</b>.`,'Peixera de 50 cm × 30 cm × 40 cm: 60.000 cm³ = 60 dm³ = <b>60 litres</b>.','Piscina de 10 m × 5 m × 2 m: 100 m³ = <b>100.000 litres</b>.'])}`,
 `${H('Casos especials')}${ul(['Qualsevol prisma: V = àrea de la base × altura. Un prisma triangular amb una base de 6 cm² i 10 cm d\'altura fa 60 cm³.','Trobar una mesura que falta: una capsa de 120 cm³ amb una base de 6 cm × 4 cm (24 cm²) fa 120 : 24 = <b>5 cm</b> d\'alt.','Unitats diferents: 2 m × 50 cm × 30 cm → 200 × 50 × 30 = 300.000 cm³ = 300 dm³ = <b>300 litres</b>.','Un cos fet de cubets: compta els cubets de cada capa i multiplica pel nombre de capes.'])}`,
 `${H('Errors típics')}Sumar les mesures en lloc de multiplicar-les. Escriure cm² en lloc de cm³. Multiplicar metres per centímetres sense convertir-los.`,
 `${H('Truc per comprovar')}Si una mesura es dobla, el volum es dobla. Però si doblam l'aresta d'un cub, el volum es fa <b>8 vegades</b> més gran (2 × 2 × 2). Per passar a litres, recorda: 1 dm³ = 1 litre i 1.000 cm³ = 1 litre.`]);

})();
