"use strict";
// Tema de la Biblioteca para Berta (grupo 9, 4t de primària): ELS CONNECTORS. EN VALENCIÀ (lang:'ca').
// Fet el 10 dic 2026 a petició d'Antonio. Són tres sessions en sèrie (serie.parte 'Sessió', abiertos:1):
// la 2 s'obri quan aprén la 1, i la 3 quan aprén la 2. Rondes perfectes per a aprendre-les: 2, 2 i 3.
// La sessió 3 és sobretot d'escriure el connector (tipus 'escribe': els accents compten).
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp,vis)=>({t:'opcion',q,opts,a,exp,vis}), v=(q,a,exp,vis)=>({t:'vf',q,a,exp,vis}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=(q,opts,a,exp)=>({t:'todas',q,opts,a,exp}), PA=(q,pares,exp)=>({t:'parejas',q,pares,exp}), ER=(q,frases,mal,exp)=>({t:'error',q,frases,mal,exp}), CA=(q,cajas,items,exp)=>({t:'cajas',q,cajas,items,exp}), HU=(q,texto,a,banco,exp)=>({t:'huecos',q,texto,a,banco,exp});
const E=(q,a,exp)=>({t:'escribe',q,a:Array.isArray(a)?a:[a],exp});
const SERIE=n=>({id:'connectors',titulo:'Els connectors',parte:'Sessió',orden:n,abiertos:1,total:3});

// Una frase amb dues peces i el connector com un pont enmig.
const pont=(a,c,b,col)=>`<div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin:10px 0;font-size:19px">
  <span style="background:#fff;border:2px solid #d8c9a8;border-radius:12px;padding:6px 10px">${a}</span>
  <span style="background:${col};color:#fff;border-radius:999px;padding:6px 14px;font-weight:800">${c}</span>
  <span style="background:#fff;border:2px solid #d8c9a8;border-radius:12px;padding:6px 10px">${b}</span></div>`;
const taula=files=>`<table style="width:100%;border-collapse:collapse;font-size:18px;margin:8px 0">${files.map(([k,c,ex,col])=>`<tr><td style="padding:6px;border-bottom:1px solid #e5d9bf"><span style="background:${col};color:#fff;border-radius:8px;padding:2px 8px;font-weight:700">${k}</span></td><td style="padding:6px;border-bottom:1px solid #e5d9bf"><b>${c}</b></td><td style="padding:6px;border-bottom:1px solid #e5d9bf">${ex}</td></tr>`).join('')}</table>`;
const VERD='#5cb85c', ROIG='#e4574f', BLAU='#4a8fdc', TARONJA='#f29b38', MORAT='#a678d6';

/* ===================== SESSIÓ 1 ===================== */
window.TEMAS.push({
  id:'valencia-connectors-1', para:'9', lang:'ca', emoji:'🔗', asignatura:'Valencià', titulo:'Els primers connectors',
  serie:SERIE(1), rondas:2,
  libro:[
    {h:'Què és un connector?', html:`<p>Un <b>connector</b> és una paraula que <b>enllaça dues frases o dues idees</b>. És com un pont: sense ell, les frases queden soltes.</p>
      ${pont('Volia jugar al parc','però','plovia molt.',ROIG)}
      <p>Cada connector diu una cosa diferent: si sumem idees, si diem el contrari, la causa o l'ordre en què passen les coses.</p>`},
    {h:'Per a sumar: i, també', html:`<p>Quan afegim una idea més, fem servir <b>i</b> o <b>també</b>.</p>
      ${pont('Tinc un gat','i','un gos.',VERD)}${pont('M\'agraden els gats.','També','m\'agraden els gossos.',VERD)}`},
    {h:'Per a dir el contrari: però', html:`<p><b>Però</b> uneix dues idees que <b>van en contra</b> l'una de l'altra.</p>
      ${pont('És xicoteta,','però','és molt valenta.',ROIG)}<p>Compte: <b>però</b> porta accent obert a la <b>ò</b>.</p>`},
    {h:'Per a dir la causa: perquè', html:`<p><b>Perquè</b> explica <b>per quin motiu</b> passa una cosa.</p>
      ${pont('Porte paraigua','perquè','plou.',BLAU)}<p>Compte: <b>perquè</b> porta accent obert a la <b>è</b>.</p>`},
    {h:'Per a ordenar: primer, després, més tard, finalment', html:`<p>Quan contem una història o expliquem com es fa una cosa, aquests connectors diuen <b>l'ordre</b>:</p>
      <p style="font-size:20px;text-align:center">1️⃣ <b>Primer</b> → 2️⃣ <b>Després</b> → 3️⃣ <b>Més tard</b> → 4️⃣ <b>Finalment</b></p>
      <p><i>Primer</i>, agafem el pa. <i>Després</i>, posem el formatge. <i>Més tard</i>, tanquem l'entrepà. <i>Finalment</i>, el mengem.</p>
      <p>Compte amb els accents: <b>després</b> i <b>més</b> porten accent tancat (é).</p>`},
    {h:'Resum', html:taula([['Sumar','i, també','Tinc un gat <b>i</b> un gos.',VERD],['Contrari','però','És xicoteta, <b>però</b> forta.',ROIG],['Causa','perquè','Duc jaqueta <b>perquè</b> fa fred.',BLAU],['Ordre','primer, després, més tard, finalment','<b>Primer</b> em rente i <b>després</b> em vestisc.',TARONJA]])}
  ],
  preguntas:[
    {v:[o('Què és un connector?',['Una paraula que enllaça idees','Un signe que tanca les frases','Un nom de persona o de ciutat','Un verb que explica una acció'],'Una paraula que enllaça idees'),
        v('Els connectors serveixen per a unir frases i idees.',true),
        T('Quines d\'aquestes paraules són connectors?',['però','perquè','després','cadira','blau'],['però','perquè','després'])]},
    {v:[o('Tria el connector: «Tinc un gat ___ un gos.»',['i','però','perquè','després'],'i'),
        HU('Completa la frase.','M\'agraden els gats. ___ m\'agraden els gossos.',['També'],['També','Però','Perquè']),
        o('Per a què serveix «també»?',['Per a sumar una idea més','Per a dir per què passa','Per a dir una idea contrària','Per a dir quan passa una cosa'],'Per a sumar una idea més')]},
    {v:[o('Tria el connector: «Volia anar al parc, ___ plovia molt.»',['però','perquè','també','i'],'però'),
        v('«Però» serveix per a sumar dues idees iguals.',false,'Serveix per a dir una idea contrària.'),
        o('En quina frase està ben posat «però»?',['És xicotet, però és molt fort.','Tinc fam, però menge molt.','Fa sol, però fa calor i bon temps.','M\'agrada, però m\'encanta molt.'],'És xicotet, però és molt fort.')]},
    {v:[o('Tria el connector: «No he anat a l\'escola ___ estava malalta.»',['perquè','però','després','també'],'perquè'),
        PA('Uneix cada frase amb la seua causa.',[['Porte paraigua','perquè plou'],['Menge una poma','perquè tinc fam'],['Duc jaqueta','perquè fa fred'],['Me\'n vaig a dormir','perquè tinc son']]),
        o('Què ens diu el connector «perquè»?',['La causa d\'una cosa','Quan passa una cosa','Una idea contrària','Una idea més que sumem'],'La causa d\'una cosa')]},
    {v:[ord('Ordena: com fem un entrepà?',['Primer, agafem el pa.','Després, posem el formatge.','Més tard, tanquem l\'entrepà.','Finalment, el mengem.']),
        ord('Ordena la història.',['Primer, la Berta es va alçar.','Després, va esmorzar.','Més tard, va anar a l\'escola.','Finalment, va tornar a casa.']),
        ord('Ordena: com plantem una llavor?',['Primer, fem un forat a la terra.','Després, posem la llavor.','Més tard, la reguem.','Finalment, naix la planta.'])]},
    {v:[o('Quin connector va al final d\'una història?',['Finalment','Primer','Perquè','També'],'Finalment'),
        HU('Completa la frase.','Primer ens rentem les mans, ___ parem taula i ___ dinem.',['després','finalment'],['després','finalment','però','perquè']),
        v('«Finalment» es posa al principi d\'una història.',false,'Va al final: el principi és «primer».')]},
    {v:[CA('Què fa cada connector?',['Sumar','Contrari','Causa'],[['i',0],['també',0],['però',1],['perquè',2]]),
        CA('Què fa cada connector?',['Ordre','Contrari','Causa'],[['primer',0],['després',0],['finalment',0],['però',1],['perquè',2]]),
        o('Quin connector diu una idea contrària?',['però','també','perquè','després'],'però')]},
    {v:[ER('On s\'equivoca Hilo?',['Tinc un germà i una germana.','M\'he mullat però plovia molt.','Estic content perquè és dissabte.','Primer em rente i després em vestisc.'],1,'Ací va «perquè»: que plovia és la causa.'),
        ER('On s\'equivoca Hilo?',['Fa fred, però no tinc jaqueta.','Primer sopem i finalment ens rentem les dents.','Plore perquè estic molt contenta.','M\'agrada pintar i també ballar.'],2,'Si estic contenta, no plore: no té sentit amb «perquè».'),
        v('En «M\'he mullat perquè plovia», el connector diu la causa.',true)]},
    {v:[o('Com s\'escriu?',['però','pero','peró','pèro'],'però','Accent obert a la ò.'),
        o('Com s\'escriu?',['perquè','perque','perqué','per que'],'perquè','Accent obert a la è.'),
        o('Com s\'escriu?',['després','despres','desprès','después'],'després','Accent tancat a la é.')]},
    {v:[o('Tria el connector: «M\'agrada el mar ___ la muntanya.»',['i','perquè','però','primer'],'i'),
        T('Quins connectors diuen l\'ordre de les coses?',['primer','després','finalment','però','perquè'],['primer','després','finalment']),
        v('«També» serveix per a dir la causa d\'una cosa.',false,'Serveix per a sumar una idea més.')]}
  ]
});

/* ===================== SESSIÓ 2 ===================== */
window.TEMAS.push({
  id:'valencia-connectors-2', para:'9', lang:'ca', emoji:'🧩', asignatura:'Valencià', titulo:'Enllaçar idees',
  serie:SERIE(2), rondas:2,
  libro:[
    {h:'Més connectors per a sumar: a més', html:`<p><b>A més</b> afegeix una idea nova, com <i>també</i>. S'escriu separat i amb accent: <b>a més</b>.</p>
      ${pont('La casa és gran.','A més,','té un jardí preciós.',VERD)}`},
    {h:'Per a dir el contrari: en canvi, encara que, sinó', html:`<p><b>En canvi</b> compara dues coses diferents:</p>${pont('La meua germana és rossa;','jo, en canvi,','tinc els cabells foscos.',ROIG)}
      <p><b>Encara que</b> diu una dificultat que no impedix l'altra cosa:</p>${pont('Anirem d\'excursió','encara que','ploga.',ROIG)}
      <p><b>Sinó</b> va després d'una negació i vol dir «<i>en lloc de</i>»:</p>${pont('No vull llet,','sinó','suc de taronja.',ROIG)}`},
    {h:'Per a dir la causa: ja que', html:`<p><b>Ja que</b> explica el motiu, igual que <i>perquè</i>.</p>${pont('Hui no hi ha classe,','ja que','és festa.',BLAU)}`},
    {h:'Per a dir la conseqüència: així que, per tant, per això', html:`<p>Aquests connectors diuen <b>què passa després</b>, com a resultat d'una cosa:</p>
      ${pont('Fa molt de fred,','així que','em pose la jaqueta.',MORAT)}${pont('He estudiat molt;','per tant,','sé la lliçó.',MORAT)}
      <p>Fixa't: la <b>causa</b> diu el <i>perquè</i>; la <b>conseqüència</b>, el <i>resultat</i>.</p>`},
    {h:'Per a dir que passa al mateix temps: mentre', html:`${pont('Cante','mentre','em dutxe.',TARONJA)}<p>Les dues coses passen alhora.</p>`},
    {h:'Resum', html:taula([['Sumar','i, també, a més','<b>A més</b>, té jardí.',VERD],['Contrari','però, en canvi, encara que, sinó','No vull llet, <b>sinó</b> suc.',ROIG],['Causa','perquè, ja que','No hi ha classe, <b>ja que</b> és festa.',BLAU],['Conseqüència','així que, per tant, per això','Fa fred, <b>així que</b> em pose la jaqueta.',MORAT],['Temps','primer, després, mentre, finalment','Cante <b>mentre</b> em dutxe.',TARONJA]])}
  ],
  preguntas:[
    {v:[o('Tria el connector: «La casa és gran. ___, té un jardí preciós.»',['A més','En canvi','Ja que','Sinó'],'A més'),
        v('«A més» s\'escriu junt i sense accent: «ames».',false,'S\'escriu separat i amb accent: a més.'),
        T('Quins connectors serveixen per a sumar idees?',['i','també','a més','però','en canvi'],['i','també','a més'])]},
    {v:[o('Tria el connector: «Jo vull jugar; la meua germana, ___, vol llegir.»',['en canvi','a més','per tant','ja que'],'en canvi'),
        o('Per a què serveix «en canvi»?',['Per a comparar dues coses diferents','Per a dir la causa d\'una cosa','Per a afegir una idea igual','Per a dir el resultat d\'una cosa'],'Per a comparar dues coses diferents'),
        ER('On s\'equivoca Hilo?',['El meu germà és alt; la meua cosina, en canvi, és baixa.','Tinc un llapis i, a més, una goma.','Hui no hi ha classe, ja que és festa.','M\'agrada el gelat; en canvi, me\'l menge sempre.'],3,'Si m\'agrada i me\'l menge, no són idees contràries: no va «en canvi».')]},
    {v:[o('Tria el connector: «Hui no hi ha classe, ___ és festa.»',['ja que','encara que','en canvi','mentre'],'ja que'),
        v('«Ja que» diu la causa d\'una cosa, igual que «perquè».',true),
        PA('Uneix cada principi amb el seu final.',[['No he fet els deures','perquè estava malalta'],['Fa molt de fred,','així que em pose la jaqueta'],['La meua germana és xicoteta,','però és molt valenta'],['M\'agraden les maduixes','i també els plàtans']])]},
    {v:[o('Tria el connector: «Fa molt de fred, ___ em pose la jaqueta.»',['així que','encara que','en canvi','ja que'],'així que'),
        CA('Causa o conseqüència?',['Causa','Conseqüència'],[['perquè',0],['ja que',0],['així que',1],['per tant',1],['per això',1]]),
        o('Quin connector NO diu una conseqüència?',['ja que','així que','per tant','per això'],'ja que','«Ja que» diu la causa.')]},
    {v:[o('Tria el connector: «Anirem d\'excursió ___ ploga.»',['encara que','per tant','ja que','a més'],'encara que'),
        v('«Encara que estic cansada, jugaré» vol dir que no jugaré.',false,'Vol dir que jugarà igualment, tot i estar cansada.'),
        HU('Completa la frase.','___ fa fred, anirem a la platja; ___, ens portarem jaqueta.',['Encara que','per això'],['Encara que','per això','ja que','sinó'])]},
    {v:[o('Tria el connector: «No vull llet, ___ suc de taronja.»',['sinó','si no','però','també'],'sinó'),
        v('En «No vull llet, sinó suc», «sinó» vol dir «en lloc de».',true),
        o('Quan fem servir «sinó»?',['Després d\'un «no»','Per a preguntar','Per a ordenar coses','Per a sumar idees'],'Després d\'un «no»','Va després d\'una negació i vol dir «en lloc de».')]},
    {v:[o('Tria el connector: «Cante ___ em dutxe.»',['mentre','però','per tant','sinó'],'mentre'),
        ord('Ordena la història.',['Primer, vam arribar a la platja.','Mentre el pare muntava el para-sol, vam fer un castell.','Després, ens vam banyar.','Finalment, vam tornar a casa.']),
        o('Què vol dir «mentre» en «Llig mentre esmorze»?',['Que les dues coses passen alhora','Que primer llig i després esmorze','Que llig perquè esmorze','Que no llig, sinó que esmorze'],'Que les dues coses passen alhora')]},
    {v:[PA('Uneix cada connector amb el que fa.',[['a més','Suma una idea'],['en canvi','Compara coses diferents'],['ja que','Diu la causa'],['per tant','Diu la conseqüència'],['mentre','Diu que passa alhora']]),
        CA('Què fa cada connector?',['Sumar','Contrari','Conseqüència'],[['a més',0],['també',0],['en canvi',1],['encara que',1],['així que',2],['per tant',2]]),
        T('Quins connectors diuen una idea contrària?',['però','en canvi','encara que','a més','per tant'],['però','en canvi','encara que'])]},
    {v:[ER('On s\'equivoca Hilo?',['Tinc fam, per tant menjaré una poma.','M\'he banyat perquè feia calor.','Estudia molt, però aprovarà l\'examen.','Primer llig el conte i després dibuixe.'],2,'Ací va «així que» o «per tant»: aprovar és el resultat d\'estudiar.'),
        ER('On s\'equivoca Hilo?',['No és dilluns, sinó dimarts.','Fa sol, així que anem al parc.','Plou molt, per tant no porte paraigua.','Cante mentre pinte.'],2,'Si plou, el resultat lògic és portar paraigua.'),
        v('En «Fa sol, així que anem al parc», «així que» diu la conseqüència.',true)]},
    {v:[o('Quin connector és millor? «Ha entrenat molt; ___, ha guanyat la carrera.»',['per això','encara que','en canvi','sinó'],'per això'),
        o('Quin connector és millor? «No ha guanyat la carrera ___ ha entrenat molt.»',['encara que','per això','així que','a més'],'encara que'),
        v('«Per tant» i «per això» volen dir coses contràries.',false,'Volen dir més o menys el mateix: tots dos diuen la conseqüència.')]}
  ]
});

/* ===================== SESSIÓ 3 ===================== */
window.TEMAS.push({
  id:'valencia-connectors-3', para:'9', lang:'ca', emoji:'✍️', asignatura:'Valencià', titulo:'Escriu-los tu',
  serie:SERIE(3), rondas:3,
  libro:[
    {h:'Ara els escrius tu', html:`<p>En aquesta sessió no hi ha opcions: has d'<b>escriure</b> el connector que falta. Els <b>accents compten</b>!</p>
      <p>Tens botons per als accents: <b>à è é í ò ó ú ç l·l</b>.</p>`},
    {h:'Els accents dels connectors', html:taula([['ò','però','És xicoteta, <b>però</b> forta.',ROIG],['è','perquè','Plore <b>perquè</b> em fa mal.',BLAU],['é','després, també, a més, més tard','<b>Després</b> dinem.',VERD],['í','així que','Fa sol, <b>així que</b> eixim.',MORAT],['ó','sinó','No és blau, <b>sinó</b> verd.',ROIG]])+`<p>Sense accent: <b>i</b>, <b>ja que</b>, <b>per tant</b>, <b>per això</b>, <b>encara que</b>, <b>mentre</b>, <b>primer</b>, <b>finalment</b>.</p>`},
    {h:'Per què o perquè?', html:`<p><b>Per què</b> (separat) serveix per a <b>preguntar</b>: <i>Per què no has vingut?</i></p>
      <p><b>Perquè</b> (junt) serveix per a <b>respondre</b> o dir la causa: <i>No he vingut perquè estava cansada.</i></p>`},
    {h:'Sinó o si no?', html:`<p><b>Sinó</b> (junt) vol dir «en lloc de», després d'un <i>no</i>: <i>No vull peix, sinó carn.</i></p>
      <p><b>Si no</b> (separat) vol dir «en cas que no»: <i>Si no et poses la jaqueta, tindràs fred.</i></p>`},
    {h:'Recorda què fa cada un', html:taula([['Sumar','i, també, a més','',VERD],['Contrari','però, en canvi, encara que, sinó','',ROIG],['Causa','perquè, ja que','',BLAU],['Conseqüència','així que, per tant, per això','',MORAT],['Temps','primer, després, més tard, mentre, finalment','',TARONJA]])}
  ],
  preguntas:[
    {v:[E('Escriu el connector: «No he eixit al pati ___ plovia.»','perquè'),
        E('Escriu el connector de causa: «Estic contenta ___ hui ve l\'àvia.»',['perquè','ja que']),
        o('Com s\'escriu el connector de causa?',['perquè','perque','perqué','per que'],'perquè')]},
    {v:[E('Escriu el connector: «M\'agrada el futbol, ___ preferisc el bàsquet.»','però'),
        E('Escriu el connector: «És xicoteta, ___ és molt forta.»','però'),
        o('Com s\'escriu?',['però','pero','peró','pèro'],'però')]},
    {v:[E('Escriu el connector: «Primer dinem i ___ anem al parc.»',['després','més tard']),
        E('Escriu el connector: «Faig els deures i ___ jugue.»',['després','més tard']),
        v('«Després» s\'escriu sense accent.',false,'Porta accent tancat: després.')]},
    {v:[E('Escriu el connector: «Tinc un gat i ___ un gos.»','també'),
        E('Escriu el connector: «La Cintia vol pastís i jo ___.»','també'),
        o('Com s\'escriu?',['també','tambè','tambe','tanbé'],'també')]},
    {v:[E('Escriu un connector de conseqüència: «Fa sol, ___ anirem a la platja.»',['així que','per tant','per això']),
        E('Escriu un connector de conseqüència: «He estudiat molt, ___ sé la lliçó.»',['així que','per tant','per això']),
        v('«Així que» s\'escriu sense accent: «aixi que».',false,'Porta accent a la í: així que.')]},
    {v:[E('Escriu «sinó» o «si no»: «No és blau, ___ verd.»','sinó'),
        E('Escriu «sinó» o «si no»: «___ et poses la jaqueta, tindràs fred.»','si no'),
        o('Quina frase està ben escrita?',['No vull peix, sinó carn.','No vull peix, si no carn.','No vull peix sino carn.','No vull peix, sinò carn.'],'No vull peix, sinó carn.')]},
    {v:[E('Escriu «per què» o «perquè»: «___ no has vingut a jugar?»','per què'),
        E('Escriu «per què» o «perquè»: «No he vingut ___ estava cansada.»','perquè'),
        v('«Per què», separat i amb accent, serveix per a preguntar.',true)]},
    {v:[E('Escriu el connector: «Anirem al parc ___ faça fred.»','encara que'),
        E('Escriu un connector de causa: «Ens quedem a casa, ___ plou molt.»',['ja que','perquè']),
        ER('On s\'equivoca Hilo?',['Tinc fam, així que menge.','No és dilluns, sinó dimarts.','Per què plores? Perquè m\'he fet mal.','No vull suc, si no aigua.'],3,'Ací va «sinó», junt: vol dir «en lloc de».')]},
    {v:[E('Escriu el connector: «La pizza és bona. ___, és fàcil de fer.»','a més'),
        E('Escriu un connector per a sumar: «Tinc un llapis i, ___, una goma.»',['a més','també']),
        o('Com s\'escriu?',['a més','amés','a mes','ademés'],'a més')]},
    {v:[E('Escriu el connector: «Escolte música ___ pinte.»','mentre'),
        E('Escriu el connector: «Vam jugar, vam sopar i, ___, vam anar a dormir.»',['finalment','després','més tard']),
        v('«Mentre» vol dir que dues coses passen al mateix temps.',true)]}
  ]
});
})();
