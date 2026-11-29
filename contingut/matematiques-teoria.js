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

})();
