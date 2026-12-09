"use strict";
// Tema de la Biblioteca para Berta (grupo 9): La Constitució i la Pepa. EN VALENCIÀ (lang:'ca').
// Fet a partir de la fitxa de comprensió lectora de 4t (des 2026) i ampliat: context de la Pepa, idees noves,
// per què va durar poc, la Constitució de 1978 i drets i deures. Formato de tema: ver contenido/temas/figuras.js.
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp,vis)=>({t:'opcion',q,opts,a,exp,vis}), v=(q,a,exp,vis)=>({t:'vf',q,a,exp,vis}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=(q,opts,a,exp)=>({t:'todas',q,opts,a,exp}), PA=(q,pares,exp)=>({t:'parejas',q,pares,exp}), ER=(q,frases,mal,exp)=>({t:'error',q,frases,mal,exp}), CA=(q,cajas,items,exp)=>({t:'cajas',q,cajas,items,exp}), HU=(q,texto,a,banco,exp)=>({t:'huecos',q,texto,a,banco,exp});
const cen=s=>`<div style="text-align:center;margin:8px 0">${s}</div>`;

// Piràmide de les normes: la Constitució dalt de tot.
const piramide=cen(`<svg viewBox="0 0 240 150" width="260" height="162" style="max-width:100%" font-family="inherit" text-anchor="middle">
  <polygon points="120,8 160,52 80,52" fill="#f4c95d" stroke="#a8742c" stroke-width="3" stroke-linejoin="round"/>
  <text x="120" y="45" font-size="11" font-weight="800" fill="#5b3a0c">Constitució</text>
  <polygon points="80,56 160,56 196,96 44,96" fill="#a7d3f0" stroke="#2b5d7a" stroke-width="3" stroke-linejoin="round"/>
  <text x="120" y="81" font-size="13" font-weight="700" fill="#1d3f55">Les altres lleis</text>
  <polygon points="44,100 196,100 232,142 8,142" fill="#b8e0c2" stroke="#2f7a4a" stroke-width="3" stroke-linejoin="round"/>
  <text x="120" y="126" font-size="13" font-weight="700" fill="#1f4f30">Normes (també les de l'escola)</text>
</svg>`);

// Línia del temps.
const linia=cen(`<svg viewBox="0 0 360 150" width="380" height="158" style="max-width:100%" font-family="inherit" text-anchor="middle">
  <line x1="20" y1="75" x2="340" y2="75" stroke="#7a5c3a" stroke-width="5" stroke-linecap="round"/>
  ${[[42,'1808','Guerra contra','Napoleó','#e76f51'],[111,'1812','La Pepa','a Cadis','#f4a259'],[180,'1814','Ferran VII','l\'anul·la','#8d99ae'],[249,'1820-23','Torna','uns anys','#f4a259'],[318,'1978','Constitució','de hui','#2a9d8f']].map(([x,a,l1,l2,c],i)=>{ const y=i%2?102:14;
    return `<circle cx="${x}" cy="75" r="11" fill="${c}" stroke="#fff" stroke-width="3"/>
     <text x="${x}" y="${y+12}" font-size="14" font-weight="800" fill="#333">${a}</text>
     <text x="${x}" y="${y+26}" font-size="11.5" fill="#444">${l1}</text><text x="${x}" y="${y+39}" font-size="11.5" fill="#444">${l2}</text>`; }).join('')}
</svg>`);

// Abans i després: el poder del rei.
const caixa=(tit,cos,col)=>`<div style="flex:1;min-width:140px;background:${col};border-radius:16px;padding:10px;text-align:center"><div style="font-weight:800">${tit}</div><div style="font-size:34px;line-height:1.3">${cos}</div></div>`;
const abansDespres=`<div style="display:flex;gap:10px;flex-wrap:wrap;margin:8px 0">
  ${caixa('Abans: rei absolut','👑<br><span style="font-size:15px">fa les lleis, governa i jutja</span>','#fde2c8')}
  ${caixa('Amb la Pepa','📜 🏛️ ⚖️<br><span style="font-size:15px">el poder es reparteix i és del poble</span>','#d6f0dc')}
</div>`;

window.TEMAS.push({
  id:'socials-constitucio', para:'9', lang:'ca', emoji:'📜', asignatura:'Ciències socials', titulo:'La Constitució i la Pepa',
  libro:[
    {h:'Què és una Constitució?', html:`<p>Una <b>Constitució</b> és <b>la llei més important d'un país</b>. És com el «reglament» de tot un país: diu com hem de viure junts.</p>
      <p>Servix per a tres coses:<br>
      🤝 <b>Organitza la convivència</b>: diu qui mana, com es fan les lleis i com es resolen els problemes.<br>
      🛡️ <b>Reconeix els drets</b> de les persones: allò que tots podem tindre, com anar a l'escola o ser tractats igual.<br>
      🕊️ <b>Establix les llibertats</b>: pensar, parlar o escriure el que vulguem, respectant els altres.</p>
      <p>Totes les altres lleis han de respectar la Constitució. Si una llei diu una cosa contrària, no val.</p>${piramide}`},
    {h:'La Pepa: la primera Constitució', html:`<p>La <b>primera Constitució espanyola</b> es va aprovar el <b>19 de març de 1812</b> a <b>Cadis</b>, una ciutat del sud d'Espanya, al costat del mar.</p>
      <p>Per què li diuen <b>«la Pepa»</b>? El 19 de març és el dia de <b>Sant Josep</b>. En castellà, a qui es diu José li diuen <b>Pepe</b>, i a qui es diu Josefa, <b>Pepa</b>. Com que es va signar el dia de Sant Josep, la gent li va posar este malnom tan simpàtic.</p>
      <p>Per a celebrar-la, la gent cridava: <b>«Visca la Pepa!»</b></p>`},
    {h:'Un moment complicat', html:`<p>En <b>1808</b> l'exèrcit francés de <b>Napoleó</b> va entrar a Espanya, i el rei espanyol, <b>Ferran VII</b>, estava presoner a França. Va començar una guerra: la <b>Guerra del Francés</b> (o Guerra de la Independència), que va durar fins a 1814.</p>
      <p>Quasi tot Espanya estava ocupada, però <b>Cadis resistia</b>: estava envoltada de mar i els francesos no la podien conquerir.</p>
      <p>Allí es van reunir les <b>Corts</b>: representants vinguts de molts llocs d'Espanya i també d'Amèrica. Ells van escriure la Pepa.</p>`},
    {h:'Idees noves per a l\'època', html:`<p>Abans de la Pepa, el rei era un <b>rei absolut</b>: ho manava tot. Ell feia les lleis, governava i jutjava.</p>${abansDespres}
      <p>La Pepa va portar idees noves:<br>
      👑 <b>Limitar el poder del rei</b>: el rei ja no podia fer tot el que volia; havia de complir la Constitució.<br>
      👥 <b>La sobirania nacional</b>: el poder és del <b>poble</b> (la nació), no del rei.<br>
      ⚖️ <b>Separar els poders</b>: uns fan les lleis (les Corts), altres governen (el rei i els seus ministres) i altres jutgen (els jutges). Així ningú té massa poder.<br>
      📰 <b>Llibertat d'impremta</b>: la gent podia escriure i publicar les seues idees.</p>`},
    {h:'Va durar poc, però va ser molt important', html:`<p>En <b>1814</b> la guerra va acabar i <b>Ferran VII</b> va tornar. Ell volia manar com un rei absolut i va <b>anul·lar la Pepa</b>. Més avant va tornar a valdre uns anys (de 1820 a 1823), i després la van tornar a anul·lar.</p>${linia}
      <p>Encara que va durar <b>pocs anys</b>, va ser un <b>pas molt important</b> cap a un país més just i modern: va demostrar que el poder podia ser del poble i va servir d'exemple per a les constitucions que van vindre després.</p>`},
    {h:'La Constitució de hui: 1978', html:`<p>Després de la Pepa, Espanya ha tingut altres constitucions. La que tenim ara és la <b>Constitució de 1978</b>.</p>
      <p>🗳️ El <b>6 de desembre de 1978</b> els espanyols la van votar en un <b>referèndum</b> (una votació en què tots diuen sí o no) i va guanyar el sí. Per això cada <b>6 de desembre</b> és el <b>Dia de la Constitució</b> i és festa.</p>
      <p>👑 Diu que Espanya és una <b>democràcia</b> i una <b>monarquia parlamentària</b>: hi ha rei, però no governa. Governen els que trien els representants que votem.</p>
      <p>🗣️ També diu que el <b>castellà</b> és la llengua oficial de tot Espanya i que les altres llengües, com el <b>valencià</b>, també són oficials a la seua comunitat.</p>`},
    {h:'Drets i deures', html:`<p>Un <b>dret</b> és allò que <b>podem tindre o fer</b>. Un <b>deure</b> és allò que <b>hem de fer</b>. Van junts!</p>
      <p><b>Alguns drets</b> de la Constitució:<br>📚 Rebre <b>educació</b> (anar a l'escola).<br>🏥 Que cuiden la nostra <b>salut</b>.<br>⚖️ <b>Igualtat</b>: totes les persones som iguals davant la llei, siguem xiques o xics i vinguem d'on vinguem.<br>💬 <b>Llibertat d'expressió</b>: dir el que pensem.</p>
      <p><b>Alguns deures</b>:<br>✅ <b>Complir les lleis</b>.<br>🌳 <b>Cuidar el medi ambient</b>.<br>💶 Els adults <b>paguen impostos</b>: amb eixos diners es fan escoles, hospitals i carrers.</p>`},
    {h:'Per a recordar', html:`<p>• Constitució = la llei més important d'un país: organitza la convivència, reconeix drets i establix llibertats.<br>
      • La Pepa: primera Constitució espanyola, 19 de març de <b>1812</b>, a <b>Cadis</b>, dia de Sant Josep.<br>
      • Es va escriure en plena guerra contra Napoleó.<br>
      • Va limitar el poder del rei, va dir que el poder és del poble i va separar els poders.<br>
      • Ferran VII la va anul·lar en 1814: va durar poc, però va ser un pas molt important.<br>
      • Hui tenim la Constitució de <b>1978</b>: el 6 de desembre és el Dia de la Constitució.</p>
      <p>✏️ <b>Pensa:</b> per què creus que és important tindre una Constitució hui? Escriu-ho en el teu quadern amb 2 o 3 línies.</p>`}
  ],
  preguntas:[
    {v:[o('Què és una Constitució?',['Una festa del poble','La llei més important d\'un país','Un llibre d\'història antiga','Les normes d\'un equip de futbol'],'La llei més important d\'un país'),
        v('La Constitució és la llei més important d\'un país.',true),
        o('Si una llei diu una cosa contrària a la Constitució, què passa?',['No val','Guanya la llei nova','Es fa un sorteig entre les dues','Decidix el veí més vell'],'No val','La Constitució està dalt de tot: les altres lleis l\'han de respectar.',piramide)]},
    {v:[T('Quines coses fa una Constitució?',['Organitza la convivència','Reconeix els drets','Establix les llibertats','Diu el temps que farà demà','Posa el preu de la fruita'],['Organitza la convivència','Reconeix els drets','Establix les llibertats']),
        v('Una Constitució només servix per a dir qui serà el rei.',false,'Organitza la convivència, reconeix drets i establix llibertats.'),
        o('Per què és important tindre una Constitució hui?',['Protegix els nostres drets','Així hi ha més dies de festa','Així el rei pot fer el que vulga','Així no cal anar a l\'escola'],'Protegix els nostres drets','I posa límits als qui manen.')]},
    {v:[o('On es va aprovar la primera Constitució espanyola?',['A Cadis','A València','A Madrid','A París'],'A Cadis'),
        HU('Completa la frase.','La primera Constitució espanyola es va aprovar a ___ l\'any ___.',['Cadis','1812'],['Cadis','Madrid','1812','1978']),
        o('En quin any es va aprovar la Pepa?',['1492','1812','1978','2012'],'1812')]},
    {v:[o('Per què a la Constitució de 1812 li diuen «la Pepa»?',['Es va signar el dia de Sant Josep','La va escriure una dona que es deia Pepa','Les seues pàgines eren de color rosa','Era el nom de la reina d\'aquell temps'],'Es va signar el dia de Sant Josep','En castellà, a qui es diu José li diuen Pepe; i Josefa, Pepa.'),
        v('La Pepa es diu així perquè es va signar el dia de Sant Josep.',true),
        o('Quin dia es va aprovar la Pepa?',['El 19 de març','El 6 de desembre','El 25 de desembre','El 12 d\'octubre'],'El 19 de març','És el dia de Sant Josep.')]},
    {v:[v('La Pepa va donar més poder al rei.',false,'Al contrari: va limitar el poder del rei.'),
        o('Què va fer la Pepa amb el poder del rei?',['El va limitar','El va augmentar molt','El va donar a Napoleó','El va deixar igual que abans'],'El va limitar'),
        o('Abans de la Pepa, el rei era «absolut». Què vol dir?',['Que ho manava tot','Que era molt alt i fort','Que no manava gens ni mica','Que vivia fora d\'Espanya'],'Que ho manava tot','Feia les lleis, governava i jutjava.',abansDespres)]},
    {v:[T('Quines idees noves va portar la Pepa?',['Limitar el poder del rei','El poder és del poble','Separar els poders','Llibertat d\'impremta','Que el rei ho mane tot','Prohibir els llibres'],['Limitar el poder del rei','El poder és del poble','Separar els poders','Llibertat d\'impremta']),
        o('Completa: La Pepa donava més importància al ___.',['poble','rei','exèrcit francés','papa de Roma'],'poble','És la sobirania nacional: el poder és del poble.'),
        o('Què vol dir «sobirania nacional»?',['El poder és del poble','El rei ho mana absolutament tot','Mana el país veí, França','El poder és només dels soldats'],'El poder és del poble')]},
    {v:[o('Què passava a Espanya quan es va escriure la Pepa?',['Hi havia una guerra contra Napoleó','Era el Mundial de futbol','Tot estava tranquil i en pau','Hi havia una gran nevada'],'Hi havia una guerra contra Napoleó','Per això era «un moment complicat».'),
        o('Per què les Corts es van reunir a Cadis?',['Els francesos no la podien conquerir','Era la ciutat més freda d\'Espanya','Allí vivia Napoleó amb la família','Era la capital des de sempre'],'Els francesos no la podien conquerir','Estava envoltada de mar i resistia.'),
        ER('On s\'equivoca Hilo?',['En 1808 l\'exèrcit de Napoleó va entrar a Espanya.','Ferran VII estava presoner a França.','Cadis va caure la primera i allí manava Napoleó.','Les Corts es van reunir a Cadis.'],2,'Cadis resistia: els francesos no la podien conquerir.')]},
    {v:[PA('Uneix cada poder amb qui el té, segons la Pepa.',[['Fer les lleis','Les Corts'],['Governar','El rei i els ministres'],['Jutjar','Els jutges']]),
        o('La llibertat d\'impremta permetia...',['Publicar les pròpies idees','Imprimir diners a casa','Viatjar sense passaport','Llegir només llibres del rei'],'Publicar les pròpies idees'),
        v('La Pepa va repartir el poder perquè ningú en tinguera massa.',true)]},
    {v:[o('Qui va anul·lar la Pepa en 1814?',['Ferran VII','Napoleó','Els veïns de Cadis','Les Corts de Cadis'],'Ferran VII','Va tornar de França i volia manar com un rei absolut.'),
        v('La Pepa va durar molts anys seguits, fins a hui.',false,'Va durar pocs anys: Ferran VII la va anul·lar.'),
        o('La Pepa va durar pocs anys. Per què va ser tan important?',['Va ser un pas cap a un país més just','Tenia moltíssimes pàgines escrites','La va escriure Napoleó en persona','Va fer que Espanya guanyara el Mundial'],'Va ser un pas cap a un país més just')]},
    {v:[ord('Ordena del més antic al més nou.',['1808: comença la guerra contra Napoleó','1812: s\'aprova la Pepa a Cadis','1814: Ferran VII anul·la la Pepa','1978: s\'aprova la Constitució de hui']),
        ord('Ordena el que va passar.',['Napoleó entra a Espanya','Les Corts es reunixen a Cadis','Les Corts aproven la Pepa','El rei torna i l\'anul·la']),
        ord('Ordena la història de la Pepa.',['1812: naix la Pepa','1814: l\'anul·len','1820: torna a valdre','1823: l\'anul·len de nou'])]},
    {v:[o('De quin any és la Constitució que tenim hui?',['1812','1978','2001','1492'],'1978'),
        HU('Completa la frase.','La Constitució de hui es va votar en un ___ el ___ de 1978.',['referèndum','6 de desembre'],['referèndum','partit','6 de desembre','19 de març']),
        CA('De quina Constitució és cada cosa?',['La Pepa (1812)','La de hui (1978)'],[['Cadis',0],['Sant Josep',0],['Ferran VII l\'anul·la',0],['Referèndum',1],['6 de desembre',1],['Monarquia parlamentària',1]])]},
    {v:[CA('És un dret o un deure?',['Dret','Deure'],[['Anar a l\'escola',0],['Que cuiden la nostra salut',0],['Dir el que pensem',0],['Complir les lleis',1],['Cuidar el medi ambient',1],['Pagar impostos (els adults)',1]]),
        o('Quin d\'estos és un deure?',['Complir les lleis','Anar al parc quan vulga','Tindre una mascota','Triar el sopar'],'Complir les lleis','Un deure és allò que hem de fer.'),
        v('Segons la Constitució, els xics tenen més drets que les xiques.',false,'Totes les persones som iguals davant la llei.')]}
  ]
});
})();
