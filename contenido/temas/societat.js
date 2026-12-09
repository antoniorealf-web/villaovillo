"use strict";
// Tema de la Biblioteca para Berta (grupo 9): La nostra societat. EN VALENCIÀ (lang:'ca').
// Fet a partir del llibre de Socials de 4t («Com és la nostra societat?», des 2026): valors de la Constitució,
// canvis en la societat espanyola, ONG i Defensor del Poble. Formato de tema: ver contenido/temas/figuras.js.
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp,vis)=>({t:'opcion',q,opts,a,exp,vis}), v=(q,a,exp,vis)=>({t:'vf',q,a,exp,vis}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=(q,opts,a,exp)=>({t:'todas',q,opts,a,exp}), PA=(q,pares,exp)=>({t:'parejas',q,pares,exp}), ER=(q,frases,mal,exp)=>({t:'error',q,frases,mal,exp}), CA=(q,cajas,items,exp)=>({t:'cajas',q,cajas,items,exp}), HU=(q,texto,a,banco,exp)=>({t:'huecos',q,texto,a,banco,exp});
const cen=s=>`<div style="text-align:center;margin:8px 0">${s}</div>`;

// Els valors de la Constitució, com etiquetes de colors.
const valors=`<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0">${
  [['🕊️ llibertat','#f8d0cc'],['⚖️ justícia','#e6efb5'],['🟰 igualtat','#e6efb5'],['🙂 dignitat de les persones','#e6efb5'],
   ['🗣️ respecte a les diferents idees polítiques','#cde7e0'],['🛡️ respecte pels drets i les llibertats','#f8d0cc'],['🤝 solidaritat','#e6efb5']]
  .map(([t,c])=>`<span style="background:${c};border-radius:12px;padding:6px 10px;font-weight:700">${t}</span>`).join('')}</div>`;

// Una població que envellix: naixen menys xiquets i vivim més anys.
const envellix=cen(`<svg viewBox="0 0 330 150" width="330" height="150" style="max-width:100%" font-family="inherit" text-anchor="middle">
  <text x="75" y="18" font-size="14" font-weight="800" fill="#333">Abans</text>
  <text x="225" y="18" font-size="14" font-weight="800" fill="#333">Ara</text>
  <rect x="25" y="34" width="100" height="22" rx="8" fill="#f4a259"/><text x="75" y="50" font-size="12" fill="#fff" font-weight="700">molts xiquets</text>
  <rect x="45" y="62" width="60" height="22" rx="8" fill="#8d99ae"/><text x="75" y="78" font-size="12" fill="#fff" font-weight="700">adults</text>
  <rect x="62" y="90" width="26" height="22" rx="8" fill="#2a9d8f"/><text x="75" y="128" font-size="12" fill="#444">pocs majors</text>
  <rect x="183" y="34" width="84" height="22" rx="8" fill="#f4a259"/><text x="225" y="50" font-size="12" fill="#fff" font-weight="700">menys xiquets</text>
  <rect x="180" y="62" width="90" height="22" rx="8" fill="#8d99ae"/><text x="225" y="78" font-size="12" fill="#fff" font-weight="700">adults</text>
  <rect x="180" y="90" width="90" height="22" rx="8" fill="#2a9d8f"/><text x="225" y="106" font-size="12" fill="#fff" font-weight="700">molts majors</text>
  <text x="225" y="134" font-size="12" fill="#444">+ de 9 milions de més de 65 anys</text>
</svg>`);

// Pensar com una ONG: els passos per a resoldre un repte.
const passos=`<div style="display:flex;flex-direction:column;gap:6px;margin:8px 0">${
  [['1. Problema','Quin és el repte? (per exemple, el canvi climàtic)','#cfe3ea'],
   ['2. Solució','Pluja d\'idees → alternatives → les seues conseqüències','#f8d0cc'],
   ['3. Les meues conclusions','Quina és la millor idea i per què','#d6f0dc']]
  .map(([t,d,c])=>`<div style="background:${c};border-radius:14px;padding:8px 12px"><b>${t}</b><br><span style="font-size:15px">${d}</span></div>`).join('<div style="text-align:center">⬇️</div>')}</div>`;

window.TEMAS.push({
  id:'socials-societat', para:'9', lang:'ca', emoji:'🤝', asignatura:'Ciències socials', titulo:'La nostra societat',
  libro:[
    {h:'Què és la societat?', html:`<p>Imagina que visques tota sola en una illa. Ningú per a jugar, ningú que et cure si et fas mal, ningú que faça el pa... Seria molt difícil!</p>
      <p>La <b>societat</b> és un <b>grup de persones que conviuen</b> sota unes <b>normes comunes</b> i que <b>s'ajuden</b> per a millorar la vida de cada membre.</p>
      <p>Viure en societat té avantatges: ens repartim les feines, ens ajudem i aprenem els uns dels altres.</p>`},
    {h:'Els valors de la Constitució', html:`<p>Per a poder viure junts tenim uns <b>valors</b>, i apareixen escrits en la <b>Constitució</b>, la llei més important d'Espanya:</p>${valors}
      <p>Per exemple, la <b>solidaritat</b> és ajudar els qui ho necessiten, i la <b>igualtat</b> vol dir que totes les persones tenim els mateixos drets.</p>`},
    {h:'Com ha canviat la societat? (1)', html:`<p>La <b>societat espanyola</b> ha anat canviant amb els anys:</p>
      <p>👩 <b>Els drets de les dones.</b> Hui les dones i els homes tenim els <b>mateixos drets</b>. En l'època dels teus <b>besavis</b>, molt poques dones treballaven i havien de <b>demanar permís</b> per a obrir un compte en el banc.</p>
      <p>🎒 <b>L'accés a l'educació.</b> Hui l'educació és <b>obligatòria fins als 16 anys</b>. Abans, molts xiquets i xiquetes <b>deixaven d'estudiar per a treballar</b> i ajudar la seua família amb diners.</p>
      <p>👨‍👩‍👧 <b>Les famílies.</b> Ara les famílies tenen <b>menys fills</b>. Des de <b>1981</b> és possible el <b>divorci</b>, i hi ha famílies de moltes formes diferents.</p>`},
    {h:'Com ha canviat la societat? (2)', html:`<p>👵 <b>Una població que envellix.</b> Passen dues coses alhora: <b>naixen menys persones</b> i <b>vivim més anys</b>. Per això la població espanyola està <b>envellint</b>: més de <b>9 milions</b> d'espanyols tenen més de 65 anys.</p>${envellix}
      <p>✈️ <b>La migració.</b> Com que a Espanya es viu millor que abans, arriben moltes persones d'<b>altres països</b> que volen <b>millorar la seua vida</b>. Normalment són persones <b>joves</b>.</p>
      <p>🏠 <b>L'emancipació.</b> Emancipar-se és anar-se'n de casa dels pares per a viure pel teu compte. Hui els joves ho fan als <b>quasi 30 anys</b>, perquè és <b>difícil trobar un treball estable o una casa</b>.</p>`},
    {h:'Una societat solidària: les ONG', html:`<p>La societat espanyola és <b>solidària</b>. Amb la seua ajuda s'han creat <b>associacions</b> per a ajudar i defensar les persones més vulnerables (les que ho tenen més difícil).</p>
      <p>Es diuen <b>ONG</b>: <b>Organitzacions No Governamentals</b>. «No governamentals» vol dir que són <b>independents de l'administració pública</b>: no són del Govern.</p>
      <p>Alguns exemples: <b>UNICEF</b> (ajuda la infància), <b>Càritas</b>, <b>Greenpeace</b> (cuida el medi ambient) i <b>Metges sense Fronteres</b>.</p>`},
    {h:'El Defensor del Poble', html:`<p>El <b>Defensor del Poble</b> és una organització creada per les <b>institucions públiques</b>. S'encarrega de <b>defensar els drets i les llibertats fonamentals</b>, com el dret a <b>estudiar</b>, a <b>tindre una casa</b> o a la <b>sanitat</b>.</p>
      <p>Si algú creu que l'administració no respecta els seus drets, li pot escriure. El seu edifici està a <b>Madrid</b>.</p>
      <p>Diferència important: una <b>ONG</b> no és de l'administració; el <b>Defensor del Poble</b> sí que és una institució pública.</p>`},
    {h:'Aprenc a pensar com una ONG', html:`<p>Hi ha reptes grans en la societat: el <b>canvi climàtic</b>, el <b>consum responsable</b>, la <b>lluita contra la pobresa</b> o l'<b>energia neta</b>. Per a buscar solucions, pensem amb ordre:</p>${passos}
      <p>I quan alguna cosa no ix bé, què fas? Tornes a mirar el problema, proves una altra alternativa i no et rendixes!</p>`},
    {h:'Per a recordar', html:`<p>• Societat = persones que conviuen amb normes comunes i s'ajuden.<br>
      • Valors de la Constitució: llibertat, justícia, igualtat, dignitat, respecte a les idees polítiques, respecte pels drets i solidaritat.<br>
      • Canvis: mateixos drets per a dones i homes; escola obligatòria fins als 16; menys fills i divorci des de 1981; població que envellix; arriben persones d'altres països; els joves se'n van de casa als quasi 30.<br>
      • ONG = Organitzacions No Governamentals, independents de l'administració: UNICEF, Càritas, Greenpeace, Metges sense Fronteres.<br>
      • El Defensor del Poble defensa els nostres drets. Està a Madrid.</p>`}
  ],
  preguntas:[
    {v:[o('Què és la societat?',['Persones que conviuen i s\'ajuden','Un edifici on es fan les lleis','Una persona que viu sola en una illa','Una botiga molt gran de la ciutat'],'Persones que conviuen i s\'ajuden','Conviuen sota unes normes comunes.'),
        v('Una persona que viu tota sola en una illa forma una societat.',false,'La societat és un grup de persones que conviuen i s\'ajuden.'),
        T('Quins avantatges té viure en societat?',['Ens ajudem','Ens repartim les feines','Aprenem els uns dels altres','Ningú ens diu mai res','Tenim més joguets'],['Ens ajudem','Ens repartim les feines','Aprenem els uns dels altres'])]},
    {v:[o('Quin d\'estos és un valor que apareix en la Constitució?',['La solidaritat','La riquesa','La velocitat','La força'],'La solidaritat',null,valors),
        o('On estan escrits els valors per a viure en societat?',['En la Constitució','En el menú del menjador','En el diari de cada dia','En el llibre de mates'],'En la Constitució'),
        T('Quins són valors de la Constitució?',['La llibertat','La justícia','La igualtat','La riquesa','Guanyar sempre'],['La llibertat','La justícia','La igualtat'])]},
    {v:[PA('Uneix cada valor amb el que vol dir.',[['Solidaritat','Ajudar els qui ho necessiten'],['Igualtat','Tots tenim els mateixos drets'],['Llibertat','Poder pensar i triar'],['Respecte a les idees','Cadascú pot pensar diferent']]),
        o('Què vol dir el valor de la «igualtat»?',['Tots tenim els mateixos drets','Tots hem de vestir igual cada dia','Tots hem de pensar el mateix sempre','Tots hem de viure en la mateixa casa'],'Tots tenim els mateixos drets'),
        o('«Respecte a les diferents idees polítiques» vol dir...',['Cadascú pot pensar diferent','Tots hem de votar el mateix partit','No es pot parlar mai de política','Només pensa bé qui governa'],'Cadascú pot pensar diferent','I hem de respectar-ho.')]},
    {v:[o('En l\'època dels teus besavis, què havien de fer les dones per a obrir un compte en el banc?',['Demanar permís','Res, igual que ara','Anar fins a Madrid','Pagar una moneda d\'or'],'Demanar permís','Hui dones i homes tenim els mateixos drets.'),
        v('Hui les dones i els homes tenim els mateixos drets.',true),
        v('En l\'època dels besavis, quasi totes les dones treballaven fora de casa.',false,'Al contrari: molt poques dones treballaven.')]},
    {v:[o('Fins a quina edat és obligatòria l\'educació a Espanya?',['Fins als 12 anys','Fins als 16 anys','Fins als 18 anys','Fins als 10 anys'],'Fins als 16 anys'),
        o('Abans, per què molts xiquets i xiquetes deixaven d\'estudiar?',['Per a treballar i ajudar la família','Perquè no hi havia llibres a les escoles','Perquè l\'escola només obria de nit','Perquè els mestres se n\'anaven de viatge'],'Per a treballar i ajudar la família'),
        HU('Completa la frase.','Hui l\'educació és obligatòria fins als ___ anys; abans, molts xiquets deixaven l\'escola per a ___.',['16','treballar'],['16','12','treballar','viatjar'])]},
    {v:[o('Com han canviat les famílies?',['Tenen menys fills','Tenen més fills que mai','Ja no hi ha famílies','Tots viuen amb els avis'],'Tenen menys fills','I n\'hi ha de moltes formes diferents.'),
        o('Des de quin any és possible el divorci a Espanya?',['1812','1981','2014','1492'],'1981'),
        v('Ara les famílies tenen més fills que en l\'època dels besavis.',false,'El nombre de fills s\'ha reduït.')]},
    {v:[o('Per què la població espanyola està envellint?',['Naixen menys persones i vivim més','Els xiquets creixen més de pressa','Hi ha moltes més escoles que abans','La gent es fa vella als 30 anys'],'Naixen menys persones i vivim més',null,envellix),
        o('Quants espanyols tenen més de 65 anys?',['Uns 900','Més de 9 milions','Tots','Uns 65'],'Més de 9 milions'),
        ER('On s\'equivoca Hilo?',['A Espanya naixen menys persones que abans.','La gent viu més anys.','Per això la població és cada vegada més jove.','Més de 9 milions tenen més de 65 anys.'],2,'La població envellix: hi ha cada vegada més persones majors.')]},
    {v:[o('Per què arriben a Espanya persones d\'altres països?',['Per a millorar la seua vida','Perquè els obliguen a vindre','Només per a fer turisme un dia','Per a jugar al futbol'],'Per a millorar la seua vida','A Espanya les condicions de vida han millorat.'),
        o('Com són normalment les persones que migren a Espanya?',['Joves','Molt majors','Xiquets sense família','Reis i reines'],'Joves'),
        v('Normalment, les persones que arriben a Espanya des d\'altres països són joves.',true)]},
    {v:[o('A quina edat se\'n van de casa dels pares els joves, hui?',['Als 15 anys','Als quasi 30 anys','Als 60 anys','Als 8 anys'],'Als quasi 30 anys'),
        o('Per què els joves tarden tant a emancipar-se?',['Costa trobar treball o casa','No els agrada gens viatjar','L\'escola dura fins als 30 anys','Els pares no els deixen eixir mai'],'Costa trobar treball o casa','És difícil trobar un treball estable o una casa.'),
        CA('Com era abans i com és ara?',['Abans','Ara'],[['Les dones demanaven permís',0],['Molts xiquets treballaven',0],['Més fills per família',0],['Escola fins als 16',1],['Divorci possible',1],['Més persones majors',1]])]},
    {v:[o('Què vol dir ONG?',['Organització No Governamental','Oficina Nacional del Govern d\'Espanya','Ordre de Normes Generals','Obra Nova Gran'],'Organització No Governamental'),
        T('Quines d\'estes són ONG?',['UNICEF','Càritas','Greenpeace','El Congrés dels Diputats','L\'ajuntament'],['UNICEF','Càritas','Greenpeace']),
        v('Les ONG són part del Govern.',false,'Són independents de l\'administració pública.')]},
    {v:[o('Per a què es creen les ONG?',['Per a ajudar les persones vulnerables','Per a fer les lleis del país','Per a guanyar les eleccions','Per a vendre coses i fer-se rics'],'Per a ajudar les persones vulnerables','Les que ho tenen més difícil.'),
        v('La societat espanyola és solidària: ha creat associacions per a ajudar.',true),
        ord('Una classe fa com si fora una ONG. Ordena els passos.',['Triar el problema','Pluja d\'idees i alternatives','Pensar les seues conseqüències','Escriure les conclusions'],'Problema → solució → conclusions.')]},
    {v:[o('De què s\'encarrega el Defensor del Poble?',['De defensar els nostres drets','De fer les lleis del país','De triar el rei o la reina','De cobrar els impostos a tots'],'De defensar els nostres drets','Com el dret a estudiar, a tindre una casa o a la sanitat.'),
        o('En quina ciutat està l\'edifici del Defensor del Poble?',['Madrid','València','Castelló','Cadis'],'Madrid'),
        CA('ONG o Defensor del Poble?',['ONG','Defensor del Poble'],[['UNICEF',0],['Independent del Govern',0],['Greenpeace',0],['Institució pública',1],['Està a Madrid',1],['Li pots escriure si no respecten els teus drets',1]])]}
  ]
});
})();
