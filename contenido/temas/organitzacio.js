"use strict";
// Tema de la Biblioteca para Berta (grupo 9): L'organització política d'Espanya. EN VALENCIÀ (lang:'ca').
// Fet a partir del llibre de Socials de 4t («Com és la nostra organització?») i del quadern de Berta
// (esquema del 23 nov, fitxa de les eleccions del 29 nov 2026 i la Constitució del 3 des). Se centra en el que
// no està en «Eleccions i democràcia» ni en «La Constitució i la Pepa»: monarquia, Corts, Govern, investidura
// i comunitats autònomes. Sense noms de partits. Formato de tema: ver contenido/temas/figuras.js.
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp,vis)=>({t:'opcion',q,opts,a,exp,vis}), v=(q,a,exp,vis)=>({t:'vf',q,a,exp,vis}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=(q,opts,a,exp)=>({t:'todas',q,opts,a,exp}), PA=(q,pares,exp)=>({t:'parejas',q,pares,exp}), ER=(q,frases,mal,exp)=>({t:'error',q,frases,mal,exp}), CA=(q,cajas,items,exp)=>({t:'cajas',q,cajas,items,exp}), HU=(q,texto,a,banco,exp)=>({t:'huecos',q,texto,a,banco,exp});
const cen=s=>`<div style="text-align:center;margin:8px 0">${s}</div>`;

// Esquema: eleccions → Parlament → president → ministres.
const esquema=cen(`<svg viewBox="0 0 360 96" width="380" height="101" style="max-width:100%" font-family="inherit" text-anchor="middle">
  ${[[45,'🗳️','Eleccions','#f4a259'],[135,'🏛️','Parlament','#a7d3f0'],[225,'🙋','President/a','#f4c95d'],[315,'💼','Ministres','#b8e0c2']].map(([x,e,t,c],i)=>`
   <circle cx="${x}" cy="36" r="30" fill="${c}" stroke="#fff" stroke-width="3"/>
   <text x="${x}" y="46" font-size="26">${e}</text>
   <text x="${x}" y="88" font-size="13" font-weight="800" fill="#333">${t}</text>
   ${i<3?`<path d="M${x+33} 36 L${x+55} 36" stroke="#2f7a4a" stroke-width="4" stroke-linecap="round"/><path d="M${x+49} 30 L${x+57} 36 L${x+49} 42" fill="none" stroke="#2f7a4a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`:''}`).join('')}
</svg>`);

// La família reial: el títol passa de pares a fills.
const corona=cen(`<svg viewBox="0 0 330 92" width="340" height="95" style="max-width:100%" font-family="inherit" text-anchor="middle">
  ${[[50,'Joan Carles I','rei fins a 2014','#8d99ae'],[165,'Felip VI','rei des de 2014','#e9b949'],[280,'Leonor','hereva, la princesa','#f4a6b8']].map(([x,n,d,c],i)=>`
   <rect x="${x-52}" y="8" width="104" height="66" rx="14" fill="${c}"/>
   <text x="${x}" y="32" font-size="18">${i==2?'👸':'🤴'}</text>
   <text x="${x}" y="52" font-size="13" font-weight="800" fill="#222">${n}</text>
   <text x="${x}" y="67" font-size="10.5" fill="#222">${d}</text>
   ${i<2?`<text x="${x+57}" y="45" font-size="16" fill="#555">➜</text>`:''}`).join('')}
  <text x="165" y="88" font-size="11" fill="#555">pare ➜ fill ➜ filla: per això és hereditari</text>
</svg>`);

// El Congrés: 350 escons; per a la majoria absoluta en calen 176.
const majoria=cen(`<svg viewBox="0 0 320 132" width="320" height="132" style="max-width:100%" font-family="inherit" text-anchor="middle">
  ${(()=>{ let s=''; const files=[[60,25],[80,33],[100,41],[120,49]]; let n=0, tot=files.reduce((a,f)=>a+f[1],0);
    files.forEach(([r,k])=>{ for(let i=0;i<k;i++){ const a=Math.PI*(1-i/(k-1)); const x=160+r*Math.cos(a)*1.15, y=108-r*Math.sin(a)*0.78;
      s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${(i/(k-1))<0.5?'#2a9d8f':'#cfd8dc'}"/>`; n++; } });
    return s; })()}
  <line x1="160" y1="8" x2="160" y2="110" stroke="#e76f51" stroke-width="3" stroke-dasharray="5 4"/>
  <text x="160" y="128" font-size="12" font-weight="800" fill="#e76f51">la meitat més un: 176 de 350</text>
</svg>`);

window.TEMAS.push({
  id:'socials-organitzacio', para:'9', lang:'ca', emoji:'🏛️', asignatura:'Ciències socials', titulo:'L\'organització política d\'Espanya',
  libro:[
    {h:'Per què cal organitzar-se?', html:`<p>Quan fas un treball en equip, cal organitzar-se: repartir les tasques i arribar a acords. Amb un país passa igual!</p>
      <p>Tots els països necessiten organitzar-se per a <b>funcionar bé</b>, <b>defensar els drets</b> dels seus ciutadans i aconseguir el seu <b>benestar</b>.</p>
      <p>Espanya és un <b>Estat democràtic</b>: els ciutadans <b>trien els representants</b> que els governen. Per això hi ha <b>eleccions</b>, i hi poden votar totes les persones <b>majors de 18 anys</b>.</p>`},
    {h:'Una monarquia parlamentària', html:`<p>L'organització política d'Espanya és una <b>monarquia parlamentària</b>. Vol dir que:</p>
      <p>👑 El <b>rei és el cap de l'Estat</b>, però <b>no governa</b>.<br>🏛️ Les lleis i les normes les fa el <b>Parlament</b>.<br>💼 Les lleis les <b>executa</b> (les posa en marxa) el <b>Govern</b>.</p>`},
    {h:'El rei i la princesa', html:`<p><b>Felip VI</b> és el rei d'Espanya des de <b>2014</b>. Aquell any el seu pare, <b>Joan Carles I</b>, va <b>abdicar</b>: va deixar de ser rei perquè ell ho va decidir.</p>${corona}
      <p>El títol de rei és <b>hereditari</b>: passa de pares a fills. Per això la seua filla, la <b>princesa Leonor</b> de Borbó, és l'<b>hereva</b> de la corona: algun dia serà reina.</p>
      <p>📖 <b>Monarquia</b>: forma d'organitzar un Estat en què el cap és un rei o una reina.<br>📖 <b>Abdicació</b>: quan un rei o una reina deixa el seu càrrec.</p>`},
    {h:'Les Corts Generals', html:`<p>El Parlament d'Espanya es diu <b>Corts Generals</b> i té dues parts, a <b>Madrid</b>:</p>
      <p>🏛️ El <b>Congrés dels Diputats</b>: s'hi debaten i s'aproven les lleis. Té <b>350 diputats i diputades</b>.<br>🏛️ El <b>Senat</b>: representa els <b>territoris d'Espanya</b> i revisa les lleis. Hi ha senadors i senadores.</p>
      <p>Tots dos <b>supervisen</b> (vigilen) el que fa el Govern.</p>
      <p>Cada <b>quatre anys</b> hi ha <b>eleccions generals</b> per a triar els diputats i els senadors: són els <b>representants dels ciutadans</b>. Un polític que forma part d'un Parlament és un <b>parlamentari</b>.</p>`},
    {h:'El Govern', html:`<p>El <b>Govern</b> el formen el <b>president o la presidenta</b> i els <b>ministres</b>. Entre tots governen Espanya.</p>
      <p>🙋 Al president o la presidenta el trien els <b>parlamentaris</b> (els diputats del Congrés), i <b>jura el seu càrrec davant del rei</b>.<br>
      💼 Després, el president <b>nomena els ministres</b>: cadascun s'encarrega d'un ministeri, com <b>Sanitat</b>, <b>Educació</b>, <b>Agricultura i Pesca</b> o <b>Afers Estrangers</b>.<br>
      🏠 El president viu al <b>Palau de la Moncloa</b>, a Madrid.</p>${esquema}`},
    {h:'Després de les eleccions del 29 de novembre de 2026', html:`<p>Al Congrés hi ha <b>350 escons</b>. Un <b>escó</b> és el lloc (el seient) que ocupa un diputat o una diputada.</p>
      <p>La <b>majoria absoluta</b> és tindre <b>176 escons</b>: la meitat més un.</p>${majoria}
      <p>En les eleccions del 29 de novembre de 2026 va votar el <b>79,5 %</b> de les persones que podien. <b>Cap partit</b> va traure 176 escons tot sol. I ara què passa?</p>
      <p>1️⃣ Els partits <b>negocien</b> i busquen suports per a formar Govern.<br>
      2️⃣ El <b>rei escolta</b> els representants dels partits i <b>proposa un candidat</b> o candidata.<br>
      3️⃣ El Congrés vota la <b>investidura</b>: en la primera votació calen <b>176 vots a favor</b>. Si no n'hi ha prou, <b>48 hores</b> després es fa una segona votació: n'hi ha prou amb <b>més vots a favor que en contra</b>.<br>
      4️⃣ Si guanya, el <b>rei el nomena</b> president o presidenta.</p>
      <p>📅 Si passen <b>dos mesos</b> des de la primera votació i ningú ha guanyat, <b>es tornen a fer eleccions</b>.</p>`},
    {h:'Les comunitats autònomes', html:`<p>Espanya es dividix en <b>17 comunitats autònomes</b> i <b>2 ciutats autònomes</b> (Ceuta i Melilla).</p>
      <p>Cada comunitat té el seu <b>Estatut d'Autonomia</b>: les seues normes més importants.</p>
      <p>La nostra és la <b>Comunitat Valenciana</b>.</p>`},
    {h:'Per a recordar', html:`<p>• Espanya és un Estat democràtic i una monarquia parlamentària: el rei és el cap de l'Estat, però no governa.<br>
      • Felip VI és rei des de 2014, quan va abdicar Joan Carles I. La princesa Leonor és l'hereva.<br>
      • Corts Generals = Congrés (350 diputats, aprova lleis) + Senat (territoris, revisa lleis). Eleccions cada 4 anys.<br>
      • Govern = president + ministres. Eleccions → Parlament → president → ministres.<br>
      • Majoria absoluta: 176 de 350. Investidura: el rei proposa, el Congrés vota, el rei nomena.<br>
      • 17 comunitats autònomes + 2 ciutats autònomes. La nostra: la Comunitat Valenciana.<br>
      • Els tres poders: legislatiu (Corts, fan les lleis), executiu (Govern, les aplica) i judicial (jutges).</p>`}
  ],
  preguntas:[
    {v:[o('Per a què necessiten organitzar-se els països?',['Per a funcionar bé','Per a tindre més dies de festa','Perquè ho mana un altre país','Per a guanyar més partits de futbol'],'Per a funcionar bé','I per a defensar els drets dels ciutadans i aconseguir el seu benestar.'),
        o('Espanya és un Estat democràtic. Què vol dir?',['Els ciutadans trien qui governa','Mana una sola persona per sempre','No hi ha cap llei ni cap norma','Governen els que tenen més diners'],'Els ciutadans trien qui governa'),
        HU('Completa la frase.','Espanya és un Estat ___: a les eleccions poden votar les persones majors de ___ anys.',['democràtic','18'],['democràtic','absolut','18','12'])]},
    {v:[o('Espanya és una monarquia parlamentària. Qui és el cap de l\'Estat?',['El rei','El president del Govern','El Defensor del Poble','La presidenta del Senat'],'El rei'),
        v('A Espanya el rei és el cap de l\'Estat i també governa el país.',false,'És el cap de l\'Estat, però no governa.'),
        PA('Uneix cada part amb el que fa.',[['El rei','És el cap de l\'Estat'],['El Parlament','Fa les lleis'],['El Govern','Executa les lleis']])]},
    {v:[o('Des de quin any és rei Felip VI?',['1978','2014','2026','1812'],'2014',null,corona),
        o('Què va fer Joan Carles I en 2014?',['Va abdicar','Va guanyar unes eleccions','Es va fer president del Govern','Se\'n va anar a viure a França'],'Va abdicar','Va deixar de ser rei perquè ell ho va decidir.'),
        o('Què vol dir «abdicar»?',['Un rei deixa el seu càrrec','Un rei puja al tron per primera vegada','Es fan eleccions al Congrés','El rei visita una comunitat'],'Un rei deixa el seu càrrec')]},
    {v:[o('Qui és l\'hereva de la corona d\'Espanya?',['La princesa Leonor','La presidenta del Senat','Qui guanye les eleccions','La ministra d\'Educació'],'La princesa Leonor'),
        o('Per què la princesa Leonor serà reina algun dia?',['El títol de rei és hereditari','La votaran quan complisca 18 anys','Ho decidirà el Senat en una votació','Ho tria cada comunitat autònoma'],'El títol de rei és hereditari','Passa de pares a fills.'),
        v('A Espanya el rei es tria en unes eleccions cada quatre anys.',false,'El títol de rei és hereditari: passa de pares a fills.')]},
    {v:[o('Quines dues parts formen les Corts Generals?',['El Congrés i el Senat','El rei i la princesa','L\'ajuntament i la Moncloa','El Govern i els ministres'],'El Congrés i el Senat'),
        o('Cada quants anys hi ha eleccions generals?',['Cada any','Cada 4 anys','Cada 10 anys','Cada 2 anys'],'Cada 4 anys'),
        HU('Completa la frase.','Les Corts Generals són el ___ dels Diputats, amb ___ diputats, i el Senat.',['Congrés','350'],['Congrés','Palau','350','176'])]},
    {v:[CA('Congrés o Senat?',['Congrés','Senat'],[['350 diputats',0],['Es debaten i aproven les lleis',0],['Representa els territoris',1],['Revisa les lleis',1],['Senadors i senadores',1]]),
        o('On es debaten i s\'aproven les lleis?',['En el Congrés','En el Palau de la Moncloa','En les ONG de tot Espanya','En el Palau Reial'],'En el Congrés'),
        v('El Congrés i el Senat supervisen el que fa el Govern.',true,'Supervisar vol dir vigilar que ho fa bé.')]},
    {v:[o('Qui formen el Govern?',['El president i els ministres','El rei i la princesa','Els senadors i les senadores','Els alcaldes de cada poble'],'El president i els ministres'),
        o('Qui nomena els ministres?',['El president del Govern','Els ciutadans votant','El Senat en una votació','La princesa Leonor'],'El president del Govern','Per exemple, el ministre o la ministra d\'Educació o de Sanitat.'),
        T('Quins són ministeris del Govern?',['Sanitat','Educació','Agricultura i Pesca','Afers Estrangers','Joguets i Llepolies'],['Sanitat','Educació','Agricultura i Pesca','Afers Estrangers'])]},
    {v:[o('Qui tria el president o la presidenta del Govern?',['Els diputats del Congrés','El rei tot sol, quan vol','Els ministres de l\'any anterior','Els xiquets de les escoles'],'Els diputats del Congrés'),
        ER('On s\'equivoca Hilo?',['El president el trien els parlamentaris.','Jura el seu càrrec davant del rei.','Viu al Palau Reial, al costat del rei.','Després nomena els ministres.'],2,'Viu al Palau de la Moncloa, a Madrid.'),
        ord('Ordena l\'esquema: com arribem a tindre Govern?',['Eleccions','Parlament','President o presidenta','Ministres'],'Votem → el Parlament tria el president → el president nomena els ministres.')]},
    {v:[o('Què és un escó?',['El seient d\'un diputat','Una papereta de vot','Un tipus de llei nova','Una moneda antiga d\'Espanya'],'El seient d\'un diputat','El lloc que ocupa un diputat o una diputada al Congrés.'),
        o('Quants escons calen per a tindre majoria absoluta en el Congrés?',['100','176','350','175'],'176','És la meitat de 350 més un.',majoria),
        o('Per què la majoria absoluta és 176 i no 175?',['Cal més de la meitat','El rei també té un escó','176 és un número de sort','Hi ha un diputat que no vota mai'],'Cal més de la meitat','La meitat de 350 és 175; cal un més.',majoria)]},
    {v:[o('En les eleccions del 29 de novembre de 2026, cap partit va traure 176 escons. Què han de fer els partits?',['Negociar i buscar suports','Res: mana el que en té més','Demanar al rei que governe ell','Tornar a votar l\'endemà mateix'],'Negociar i buscar suports','Per a formar Govern.'),
        o('Què vol dir que la participació va ser del 79,5 %?',['Van votar quasi 8 de cada 10','Van guanyar 79 partits diferents','Hi ha 79 diputats al Congrés','Van votar només 79 persones'],'Van votar quasi 8 de cada 10','De les persones que podien votar.'),
        v('Si en dos mesos des de la primera votació ningú guanya la investidura, es tornen a fer eleccions.',true)]},
    {v:[ord('Ordena el que passa després de les eleccions.',['Els partits negocien i busquen suports','El rei escolta els partits i proposa un candidat','El Congrés vota la investidura','El rei nomena el president o la presidenta']),
        PA('Uneix cada votació d\'investidura amb el que cal.',[['Primera votació','176 vots a favor'],['Segona votació (48 hores després)','Més vots a favor que en contra'],['Dos mesos sense guanyador','Noves eleccions']]),
        v('En la segona votació d\'investidura també calen 176 vots a favor.',false,'N\'hi ha prou amb més vots a favor que en contra.')]},
    {v:[o('En quantes comunitats autònomes es dividix Espanya?',['17','50','3','12'],'17','I 2 ciutats autònomes: Ceuta i Melilla.'),
        o('Com es diuen les normes més importants de cada comunitat autònoma?',['Estatut d\'Autonomia','Reglament de l\'escola','Corts Generals d\'Espanya','Llibre de la Moncloa'],'Estatut d\'Autonomia'),
        T('Què és cert de les comunitats autònomes?',['N\'hi ha 17','Cada una té el seu Estatut','La nostra és la Comunitat Valenciana','Ceuta i Melilla són comunitats autònomes','Cada una té el seu rei'],['N\'hi ha 17','Cada una té el seu Estatut','La nostra és la Comunitat Valenciana'],'Ceuta i Melilla són ciutats autònomes.')]}
  ]
});
})();
