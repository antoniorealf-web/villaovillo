// Tema de la Biblioteca para Berta (grupo 9): Dictat «La Constitució espanyola». EN VALENCIÀ (lang:'ca').
// Dictat de 4t (setmana del 30 nov al 6 des 2026). Cada pregunta treballa una paraula «trampa» del dictat.
// Formato de tema: ver contenido/temas/figuras.js.
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp)=>({t:'opcion',q,opts,a,exp}), v=(q,a,exp)=>({t:'vf',q,a,exp}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=s=>`<b style="color:#c2410c">${s}</b>`; // paraula trampa
window.TEMAS.push({
  id:'valencia-dictat-constitucio', para:'9', lang:'ca', emoji:'✍️', asignatura:'Valencià', titulo:'Dictat: La Constitució',
  libro:[
    {h:'El dictat', html:`<p style="font-size:21px;line-height:1.6"><b>La ${T('Constitució')} espanyola</b></p>
      <p style="font-size:21px;line-height:1.6">${T('Imagineu')} que ${T("a l'escola")} no ${T('hi haguera')} normes! ${T('Podríem')} arribar a ${T('classe')} en ${T('pijama')}, ${T('esmorzar')} a ${T('qualsevol')} hora i fer ${T('carreres')} pels ${T('corredors')}. Quin ${T('desgavell')}! La ${T('Constitució')} ${T('és')} la norma ${T('més')} important ${T("d'Espanya")} i ${T('protegeix')} els nostres ${T('drets')}. Si ${T('poguéreu')} ${T('afegir')} una norma ${T('divertida')} ${T("a l'escola")}, quina seria? ${T('Tindre')} tres patis al dia?</p>
      <p>Les paraules de color taronja són les <b>paraules trampa</b>: fixa't bé en com s'escriuen. Toca 🔊 per a escoltar el dictat.</p>`},
    {h:'Els accents', html:`<p>${T('Constitució')} · ${T('és')} · ${T('més')} · ${T('podríem')} · ${T('poguéreu')}</p>
      <p>• <b>Constitució</b> porta accent perquè la força cau al final i acaba en vocal (com <i>cançó</i>, <i>avió</i>).<br>
      • <b>és</b> (del verb ser) porta accent. <b>es</b> sense accent és una altra paraula: <i>es renta</i>.<br>
      • <b>més</b> (quantitat) porta accent: <i>la norma més important</i>.<br>
      • <b>podríem</b> i <b>poguéreu</b> porten accent on sona més fort: po-<b>drí</b>-em, po-<b>gué</b>-reu.</p>`},
    {h:"L'apòstrof", html:`<p>${T("l'escola")} · ${T("d'Espanya")}</p>
      <p>Quan la paraula següent comença per <b>vocal</b> (o per h muda), <b>la</b> i <b>de</b> perden la vocal i posem apòstrof:<br>
      la + escola → <b>l'escola</b><br>de + Espanya → <b>d'Espanya</b></p>`},
    {h:'La h i les lletres dobles', html:`<p>${T('hi haguera')} · ${T('classe')} · ${T('carreres')} · ${T('corredors')} · ${T('desgavell')}</p>
      <p>• <b>haguera</b> ve del verb <b>haver</b>: per això porta <b>h</b>, encara que no sona. I <b>hi</b> també porta h.<br>
      • <b>classe</b> porta <b>ss</b> (com en castellà no!).<br>
      • <b>carreres</b> i <b>corredors</b>: entre dues vocals, el so fort és <b>rr</b>.<br>
      • <b>desgavell</b> acaba en <b>ll</b> i porta <b>v</b>. Vol dir <i>un gran desordre</i>.</p>`},
    {h:'g, j, z, qu, v', html:`<p>${T('protegeix')} · ${T('afegir')} · ${T('Imagineu')} · ${T('pijama')} · ${T('esmorzar')} · ${T('qualsevol')} · ${T('divertida')}</p>
      <p>• Davant de <b>e</b> i <b>i</b>, la <b>g</b> sona com la j: prote<b>ge</b>ix, afe<b>gi</b>r, ima<b>gi</b>neu.<br>
      • <b>pijama</b> s'escriu amb <b>j</b>.<br>
      • <b>esmorzar</b> porta <b>z</b> (sona suau, com una abella: zzz).<br>
      • <b>qualsevol</b> comença per <b>qu</b> i porta <b>v</b>.<br>
      • <b>divertida</b> porta <b>v</b>, com en castellà.<br>
      • <b>tindre</b> (tenir) no porta accent.</p>`}
  ],
  preguntas:[
    {v:[o('Quina està ben escrita?',['Constitució','Constitucio','Constitusió','Constitutció'],'Constitució','Amb c i amb accent a la ó, com «cançó».'),
        o('Com s\'escriu? «La Constitu_ió espanyola»',['c','s','ss','t'],'c'),
        o('Per què «Constitució» porta accent?',['Perquè la força cau al final i acaba en vocal','Perquè és una paraula llarga','Perquè comença en majúscula'],'Perquè la força cau al final i acaba en vocal')]},
    {v:[o('Quina frase està ben escrita?',['La Constitució és la norma més important','La Constitució es la norma mes important','La Constitució és la norma mes important','La Constitució es la norma més important'],'La Constitució és la norma més important','«és» (verb ser) i «més» porten accent.'),
        v('En «La Constitució és la norma», «és» porta accent perquè és el verb ser.',true),
        o('Quina paraula falta? «La norma ___ important d\'Espanya»',['més','mes','mès'],'més','«més» de quantitat porta accent tancat.')]},
    {v:[o('Quina està ben escrita?',["a l'escola",'a la escola','a lescola',"a l escola"],"a l'escola"),
        o('Quina està ben escrita?',["d'Espanya",'de Espanya','dEspanya',"d' Espanya"],"d'Espanya"),
        o('Per què escrivim «l\'escola» amb apòstrof?',['Perquè «escola» comença per vocal','Perquè «escola» és curta','Perquè l\'escola és important'],'Perquè «escola» comença per vocal')]},
    {v:[o('Quina està ben escrita? «Imagineu que a l\'escola no hi ___ normes!»',['haguera','aguera','haguéra','haguerà'],'haguera'),
        v('«haguera» porta h perquè ve del verb «haver».',true,'La h no sona, però s\'escriu.'),
        o('Quina està ben escrita?',['no hi haguera','no i aguera','no hi aguera','no i haguera'],'no hi haguera','«hi» i «haguera» porten h.')]},
    {v:[o('Quina està ben escrita?',['Podríem','Podriem','Pódriem','Podrièm'],'Podríem','po-DRÍ-em: l\'accent va on sona més fort.'),
        o('Quina està ben escrita?',['poguéreu','poguereu','pogéreu','poguèreu'],'poguéreu','po-GUÉ-reu, amb gu i accent tancat.'),
        v('En «Si poguéreu afegir una norma», «poguéreu» porta accent a la e.',true)]},
    {v:[o('Quina està ben escrita?',['classe','clase','clace','classa'],'classe','En valencià porta ss.'),
        o('Com s\'escriu? «fer ca__eres pels co__edors»',['rr','r','rd'],'rr','Entre vocals, el so fort és rr: carreres, corredors.'),
        v('En valencià, «classe» s\'escriu amb una sola s, com en castellà.',false,'S\'escriu amb dues s: classe.')]},
    {v:[o('Quina està ben escrita?',['pijama','pigama','pixama','pitjama'],'pijama'),
        o('Quina està ben escrita?',['esmorzar','esmorsar','ezmorzar','esmorçar'],'esmorzar','Amb z, que sona suau.'),
        o('Com s\'escriu? «Podríem arribar a classe en pi_ama i esmor_ar»',['j … z','g … s','j … s','g … z'],'j … z')]},
    {v:[o('Quina està ben escrita?',['qualsevol','calsevol','qualsebol','kualsevol'],'qualsevol'),
        o('Com s\'escriu? «esmorzar a ___ hora»',['qualsevol','qualsebol','cualsevol'],'qualsevol','Amb qu al principi i amb v.'),
        v('«qualsevol» s\'escriu amb b: qualsebol.',false,'S\'escriu amb v: qualsevol.')]},
    {v:[o('Quina està ben escrita? «Quin ___!»',['desgavell','desgabell','desgavel','desgavey'],'desgavell','Amb v i acaba en ll.'),
        o('Què vol dir «desgavell»?',['Un gran desordre','Un pati molt gran','Una norma divertida'],'Un gran desordre'),
        o('Com acaba «desgave_ _»?',['ll','l','y','i'],'ll')]},
    {v:[o('Quina està ben escrita?',['protegeix','protejeix','protegix','proteigeix'],'protegeix','Davant de e, la g sona com la j.'),
        o('Quina està ben escrita?',['afegir','afejir','afeguir','afegier'],'afegir'),
        v('Davant de «e» o «i», la g sona igual que la j (com en «protegeix» o «afegir»).',true)]},
    {v:[o('Quina està ben escrita? «___ que a l\'escola no hi haguera normes!»',['Imagineu','Imajineu','Imaginéu','Imaginau'],'Imagineu'),
        o('Quina està ben escrita?',['una norma divertida','una norma dibertida','una norma divertita'],'una norma divertida'),
        o('Quina està ben escrita? «___ tres patis al dia?»',['Tindre','Tíndre','Tindrè','Tendre'],'Tindre','«tindre» no porta accent.')]},
    {v:[ord('Ordena el principi del dictat.',["Imagineu que a l'escola","no hi haguera normes!","Podríem arribar a classe","en pijama"]),
        ord('Ordena aquesta part del dictat.',['La Constitució és la norma','més important d\'Espanya','i protegeix','els nostres drets.']),
        ord('Ordena el final del dictat.',['Si poguéreu afegir','una norma divertida a l\'escola,','quina seria?','Tindre tres patis al dia?'])]}
  ]
});
})();
