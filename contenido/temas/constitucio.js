"use strict";
// Tema de la Biblioteca para Berta (grupo 9): La Constitució i la Pepa. EN VALENCIÀ (lang:'ca').
// Fet a partir de la fitxa de comprensió lectora de 4t (des 2026) i ampliat: context de la Pepa, idees noves,
// per què va durar poc, la Constitució de 1978 i drets i deures. Formato de tema: ver contenido/temas/figuras.js.
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp,vis)=>({t:'opcion',q,opts,a,exp,vis}), v=(q,a,exp,vis)=>({t:'vf',q,a,exp,vis}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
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
    {v:[o('Què és una Constitució?',['Una festa del poble','La llei més important d\'un país','Un llibre d\'història antiga'],'La llei més important d\'un país'),
        v('La Constitució és la llei més important d\'un país.',true),
        o('Si una llei diu una cosa contrària a la Constitució, què passa?',['No val: totes les lleis han de respectar la Constitució','Guanya la llei nova','Es fa un sorteig'],'No val: totes les lleis han de respectar la Constitució','La Constitució està dalt de tot.',piramide)]},
    {v:[o('Quina d\'estes coses fa una Constitució?',['Reconeix els drets de les persones','Diu el temps que farà demà','Explica com es fa una paella'],'Reconeix els drets de les persones'),
        v('Una Constitució organitza la convivència i establix les llibertats de les persones.',true),
        o('Per què és important tindre una Constitució hui?',['Perquè protegix els nostres drets i posa límits als qui manen','Perquè així hi ha més festes','Perquè així el rei pot fer el que vulga'],'Perquè protegix els nostres drets i posa límits als qui manen')]},
    {v:[o('On es va aprovar la primera Constitució espanyola?',['A Cadis','A València','A Madrid','A París'],'A Cadis'),
        v('La primera Constitució espanyola es va aprovar a Cadis.',true),
        o('En quin any es va aprovar la Pepa?',['1492','1812','1978','2012'],'1812')]},
    {v:[o('Per què a la Constitució de 1812 li diuen «la Pepa»?',['Perquè es va signar el dia de Sant Josep','Perquè la va escriure una dona que es deia Pepa','Perquè les pàgines eren roses'],'Perquè es va signar el dia de Sant Josep','En castellà, a qui es diu José li diuen Pepe; i Josefa, Pepa.'),
        v('La Pepa es diu així perquè es va signar el dia de Sant Josep.',true),
        o('Quin dia es va aprovar la Pepa?',['El 19 de març, dia de Sant Josep','El 6 de desembre','El 25 de desembre, Nadal'],'El 19 de març, dia de Sant Josep')]},
    {v:[v('La Pepa va donar més poder al rei.',false,'Al contrari: va limitar el poder del rei.'),
        o('Què va fer la Pepa amb el poder del rei?',['El va limitar','El va augmentar','El va donar a Napoleó'],'El va limitar'),
        o('Abans de la Pepa, el rei era «absolut». Què vol dir?',['Que ho manava tot: feia les lleis, governava i jutjava','Que era molt alt','Que no manava res'],'Que ho manava tot: feia les lleis, governava i jutjava',null,abansDespres)]},
    {v:[o('Completa: La Pepa va reconéixer els ___ i les llibertats de les persones.',['drets','reis','vaixells'],'drets'),
        o('Completa: La Pepa donava més importància al ___.',['poble','rei','exèrcit francés'],'poble','És la sobirania nacional: el poder és del poble.'),
        o('Què vol dir «sobirania nacional»?',['Que el poder és del poble, no del rei','Que el rei ho mana tot','Que mana el país veí'],'Que el poder és del poble, no del rei')]},
    {v:[o('Què passava a Espanya quan es va escriure la Pepa?',['Hi havia una guerra contra l\'exèrcit de Napoleó','Era el Mundial de futbol','Tot estava tranquil i en pau'],'Hi havia una guerra contra l\'exèrcit de Napoleó','Per això la fitxa diu que era «un moment complicat».'),
        o('Per què les Corts es van reunir a Cadis?',['Perquè resistia: envoltada de mar, els francesos no la podien conquerir','Perquè era la ciutat més freda','Perquè allí vivia Napoleó'],'Perquè resistia: envoltada de mar, els francesos no la podien conquerir'),
        v('Quan es va escriure la Pepa, el rei Ferran VII estava presoner a França.',true)]},
    {v:[o('Quina d\'estes idees va portar la Pepa?',['Separar els poders: uns fan les lleis, altres governen i altres jutgen','Que el rei fera totes les lleis tot sol','Prohibir els llibres'],'Separar els poders: uns fan les lleis, altres governen i altres jutgen'),
        o('La llibertat d\'impremta permetia...',['Escriure i publicar les pròpies idees','Imprimir diners a casa','Viatjar sense passaport'],'Escriure i publicar les pròpies idees'),
        v('La Pepa va repartir el poder perquè ningú en tinguera massa.',true)]},
    {v:[o('Qui va anul·lar la Pepa en 1814?',['El rei Ferran VII','Napoleó','Els veïns de Cadis'],'El rei Ferran VII','Va tornar de França i volia manar com un rei absolut.'),
        v('La Pepa va durar molts anys seguits, fins a hui.',false,'Va durar pocs anys: Ferran VII la va anul·lar.'),
        o('La Pepa va durar pocs anys. Per què va ser tan important?',['Perquè va ser un pas cap a un país més just i modern','Perquè era molt llarga','Perquè la va escriure Napoleó'],'Perquè va ser un pas cap a un país més just i modern')]},
    {v:[ord('Ordena del més antic al més nou.',['1808: comença la guerra contra Napoleó','1812: s\'aprova la Pepa a Cadis','1814: Ferran VII anul·la la Pepa','1978: s\'aprova la Constitució de hui']),
        ord('Ordena el que va passar.',['Napoleó entra a Espanya','Les Corts es reunixen a Cadis','Les Corts aproven la Pepa','El rei torna i l\'anul·la']),
        ord('Ordena la història de la Pepa.',['1812: naix la Pepa','1814: l\'anul·len','1820: torna a valdre','1823: l\'anul·len de nou'])]},
    {v:[o('De quin any és la Constitució que tenim hui?',['1812','1978','2001'],'1978'),
        o('Per què el 6 de desembre és festa?',['És el Dia de la Constitució: en 1978 es va votar','És el dia de Sant Josep','Comença l\'hivern'],'És el Dia de la Constitució: en 1978 es va votar'),
        v('La Constitució de 1978 la van votar els espanyols en un referèndum.',true,'Un referèndum és una votació en què tots diuen sí o no.')]},
    {v:[o('Quin d\'estos és un dret que ens dona la Constitució?',['Rebre educació (anar a l\'escola)','Tindre una consola','Manar sobre els altres'],'Rebre educació (anar a l\'escola)'),
        o('Quin d\'estos és un deure?',['Complir les lleis','Anar al parc quan vulga','Tindre mascota'],'Complir les lleis','Un deure és allò que hem de fer.'),
        v('Segons la Constitució, totes les persones som iguals davant la llei.',true)]}
  ]
});
})();
