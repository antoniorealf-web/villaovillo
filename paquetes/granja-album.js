"use strict";
/* =========================================================
   GRANJA · el álbum de la granja (paso 6, desde el 13 dic 2026)
   - 5 páginas por especie, una por corazón: 1 quién es y su familia, 2 qué come y cómo come (hechas),
     3 su cuerpo y sus sentidos, 4 cómo vive, 5 curiosidades e historia con las personas (en granja-album2.js).
   - Una especie entra en el álbum de la niña al tener su primer animal de ella. La página n se abre cuando
     un animal de esa especie llega a n corazones; lo abierto se queda para siempre (G.alb[k].pag = el máximo).
   - Cada página tiene dos preguntas (versión del grupo 9 o del 6). Acertar a la primera da 1 de maestría
     de Biblioteca; la página queda completa (⭐) con las dos acertadas. G.alb[k].q[página] = [r0, r1]
     (1 = a la primera, 2 = después). No da botones.
   - Textos escritos con nuestras palabras; datos comprobados (incubación de los huevos de gallina unos 21 días, estómago de
     4 partes de los rumiantes, potros que andan en la primera hora, etc.).
   ========================================================= */
// Cada pregunta: [pregunta, buena, falsa, falsa]
const GJ_ALBUM={
  gallina:[
    {t9:'La gallina es un ave: tiene plumas, pico y dos patas, y nace de un huevo. El macho es el gallo, que tiene la cresta y la cola más grandes y canta al amanecer: «¡quiquiriquí!». Las crías son los pollitos. La gallina se sienta sobre los huevos para darles calor unos 21 días, hasta que nacen. Después los protege bajo sus alas.',
     t6:'La gallina es un ave: tiene plumas y pico. Su pareja es el gallo, que canta «¡quiquiriquí!» por la mañana. Sus hijos son los pollitos, que salen de un huevo.',
     q9:[['¿Cuántos días da calor la gallina a sus huevos hasta que nacen los pollitos?','Unos 21 días','Unos 7 días','Unos 60 días'],['¿Quién canta «¡quiquiriquí!» al amanecer?','El gallo','La gallina','El pollito']],
     q6:[['¿Cómo se llama el hijo de la gallina?','Pollito','Ternero','Cordero'],['¿De dónde sale el pollito?','De un huevo','De una flor','De una piedra']]},
    {t9:'Las gallinas no tienen dientes. Picotean granos, semillas, hierbas y también bichitos como lombrices. Se tragan piedrecitas que se quedan en una parte de su estómago llamada molleja: allí las piedras aplastan la comida, como si fueran dientes. Les encantan las habas y el maíz.',
     t6:'Las gallinas no tienen dientes: comen picoteando con el pico. Comen granos, hierbas y bichitos. ¡Les encantan el maíz y las habas!',
     q9:[['¿Qué aplasta la comida en la molleja de la gallina?','Unas piedrecitas que se traga','Sus dientes','Su lengua'],['¿Tienen dientes las gallinas?','No, ninguno','Sí, muchísimos','Solo dos muy grandes']],
     q6:[['¿Con qué comen las gallinas?','Con el pico','Con las manos','Con una cuchara'],['¿Qué le encanta a la gallina?','El maíz','El chocolate','El pescado']]}],
  pato:[
    {t9:'El pato es un ave que vive cerca del agua. El macho es el pato, la hembra es la pata y las crías son los patitos. Su cuerpo fabrica una especie de aceite con el que se unta las plumas: por eso flota y no se empapa. Entre los dedos de las patas tiene una piel, la membrana, que usa como un remo.',
     t6:'El pato vive cerca del agua y nada muy bien. La mamá es la pata y sus hijos, los patitos. ¡Sus patas son como remos!',
     q9:[['¿Para qué le sirve al pato la piel que tiene entre los dedos?','Para nadar, como un remo','Para trepar a los árboles','Para cavar agujeros'],['¿Por qué no se empapan las plumas del pato?','Porque se las unta con un aceite que fabrica su cuerpo','Porque nunca se mete en el agua','Porque sus plumas son de plástico']],
     q6:[['¿Cómo se llama la mamá del patito?','La pata','La vaca','La cabra'],['¿Dónde le gusta estar al pato?','En el agua','En un árbol','En una cueva']]},
    {t9:'El pato tiene un pico ancho y plano, con unos bordes que parecen un peine. Mete el pico en el agua, la cuela y se queda con lo que le gusta: hierbas, semillas, gusanitos y caracolillos. A veces mete la cabeza bajo el agua y deja la cola hacia arriba. En la granja le encantan la lechuga y el maíz.',
     t6:'El pato tiene el pico ancho y plano. Mete la cabeza en el agua para buscar hierbas y bichitos, ¡y deja la cola hacia arriba! Le encanta la lechuga.',
     q9:[['¿Para qué le sirven al pato los bordes como de peine de su pico?','Para colar el agua y quedarse con la comida','Para peinarse las plumas','Para morder con fuerza'],['Cuando busca comida bajo el agua, ¿qué deja hacia arriba?','La cola','El pico','Las dos patas']],
     q6:[['¿Cómo es el pico del pato?','Ancho y plano','Largo y fino','Curvo como un gancho'],['¿Qué le encanta comer al pato?','La lechuga','Los caramelos','Los huesos']]}],
  conejo:[
    {t9:'El conejo es un mamífero: sus crías toman leche de su madre. El macho es el conejo, la hembra es la coneja y las crías se llaman gazapos. Los gazapos nacen sin pelo y con los ojos cerrados, en un nido que la madre prepara con hierba y con pelo que se quita de su propio cuerpo. Sus orejas largas oyen muy bien y le ayudan a no pasar calor.',
     t6:'El conejo tiene las orejas largas y oye muy bien. Sus hijos se llaman gazapos y nacen sin pelo, en un nido calentito que hace su mamá.',
     q9:[['¿Con qué prepara la coneja el nido de los gazapos?','Con hierba y pelo de su cuerpo','Con piedras del río','Con ramas de pino'],['¿Cómo nacen los gazapos?','Sin pelo y con los ojos cerrados','Con pelo y corriendo','Dentro de un huevo']],
     q6:[['¿Cómo se llaman los hijos del conejo?','Gazapos','Pollitos','Potros'],['¿Cómo son las orejas del conejo?','Largas','Redondas y pequeñas','No tiene orejas']]},
    {t9:'El conejo es herbívoro: solo come plantas, sobre todo hierba y heno. Sus dientes de delante no dejan de crecer en toda su vida, por eso necesita roer mucho, para que se gasten. Le encantan la zanahoria y la fresa, pero son golosinas: mejor solo un poquito.',
     t6:'El conejo solo come plantas: hierba, heno y verduras. Sus dientes no paran de crecer, ¡por eso roe y roe! Le encanta la zanahoria.',
     q9:[['¿Por qué el conejo necesita roer mucho?','Porque sus dientes no paran de crecer','Porque siempre tiene hambre','Para hacer agujeros en la valla'],['Un animal que solo come plantas se llama…','Herbívoro','Carnívoro','Omnívoro']],
     q6:[['¿Qué come el conejo?','Plantas','Pescado','Carne'],['¿Qué le encanta al conejo?','La zanahoria','El queso','Los huevos']]}],
  oveja:[
    {t9:'La oveja es un mamífero que vive en grupo: un grupo de ovejas es un rebaño. El macho es el carnero, que a veces tiene unos cuernos enroscados, y las crías son los corderos. Su cuerpo está cubierto de lana, que crece y crece. Una vez al año se esquila, y con esa lana se hacen jerséis, mantas y bufandas.',
     t6:'La oveja tiene el cuerpo cubierto de lana. Su hijo es el cordero y su pareja, el carnero. Muchas ovejas juntas forman un rebaño.',
     q9:[['¿Cómo se llama un grupo de ovejas?','Rebaño','Enjambre','Bandada'],['¿Qué se hace con la lana de la oveja?','Jerséis, mantas y bufandas','Zapatos de goma','Papel para escribir']],
     q6:[['¿Cómo se llama el hijo de la oveja?','Cordero','Potro','Gazapo'],['¿Qué cubre el cuerpo de la oveja?','Lana','Plumas','Escamas']]},
    {t9:'La oveja es herbívora y rumiante. Primero arranca la hierba y se la traga casi sin masticar. Más tarde, tumbada y tranquila, la devuelve a la boca y la vuelve a masticar: eso es rumiar. Su estómago tiene cuatro partes. En la granja le gustan la lechuga y la calabaza.',
     t6:'La oveja come hierba. Después, tumbada y tranquila, la vuelve a masticar: ¡eso se llama rumiar!',
     q9:[['¿Qué es rumiar?','Volver a masticar la comida que ya se había tragado','Dormir de pie','Beber mucha agua de golpe'],['¿Cuántas partes tiene el estómago de la oveja?','Cuatro','Una','Diez']],
     q6:[['¿Qué come la oveja?','Hierba','Pescado','Bichos'],['Cuando la oveja vuelve a masticar la hierba, se dice que…','Rumia','Ladra','Vuela']]}],
  cabra:[
    {t9:'La cabra es un mamífero muy ágil: trepa por rocas y montañas gracias a sus pezuñas, que se agarran muy bien. El macho es el macho cabrío, con barba y cuernos grandes, y las crías son los cabritos. Las cabras son muy curiosas: lo investigan todo, ¡hasta tu ropa!',
     t6:'La cabra salta y trepa por las rocas. Su hijo es el cabrito. ¡Es muy curiosa y lo investiga todo!',
     q9:[['¿Qué ayuda a la cabra a trepar por las rocas?','Sus pezuñas, que se agarran bien','Sus alas','Su cola'],['¿Cómo se llama el macho de la cabra?','Macho cabrío','Carnero','Toro']],
     q6:[['¿Cómo se llama el hijo de la cabra?','Cabrito','Ternero','Pollito'],['¿Por dónde le gusta trepar a la cabra?','Por las rocas','Por el agua','Por las nubes']]},
    {t9:'La cabra también es rumiante, como la oveja y la vaca. Prefiere comer hojas de arbustos y ramitas, y se pone de pie sobre las patas de atrás para llegar a las más altas. Aunque parezca que se lo come todo, no es verdad: elige con mucho cuidado. Le gustan la col y la fresa.',
     t6:'La cabra come hojas y ramitas. ¡Se pone de pie para llegar a las más altas! Le encanta la col.',
     q9:[['¿Qué hace la cabra para alcanzar las hojas altas?','Se pone de pie sobre las patas de atrás','Da un salto mortal','Se sube a una escalera'],['¿Qué otro animal de la granja es rumiante, como la cabra?','La vaca','La gallina','El pato']],
     q6:[['¿Qué come la cabra?','Hojas y ramitas','Peces','Piedras'],['¿Qué le encanta a la cabra?','La col','El chocolate','La carne']]}],
  cerdo:[
    {t9:'El cerdo es un mamífero muy listo: aprende su nombre y recuerda dónde encontró comida. La hembra es la cerda y las crías son los lechones; una cerda puede tener más de diez de una vez. Como casi no suda, se revuelca en el barro para refrescarse y protegerse del sol.',
     t6:'El cerdo es muy listo. Sus hijos son los lechones. ¡Se revuelca en el barro para no pasar calor!',
     q9:[['¿Por qué se revuelca el cerdo en el barro?','Para refrescarse y protegerse del sol','Porque le gusta ensuciarse','Para dormir mejor'],['¿Cómo se llaman las crías del cerdo?','Lechones','Cabritos','Gazapos']],
     q6:[['¿Cómo se llama el hijo del cerdo?','Lechón','Pollito','Potro'],['¿Dónde se revuelca el cerdo?','En el barro','En la nieve','En la cama']]},
    {t9:'El cerdo es omnívoro: come plantas y también otros alimentos. Con su hocico, fuerte y redondo, escarba en la tierra para buscar raíces, bellotas y setas. Su olfato es tan bueno que se usa para encontrar trufas, unas setas que crecen bajo tierra. Le encantan las habas y la calabaza.',
     t6:'El cerdo come de todo. Escarba la tierra con el hocico y tiene un olfato buenísimo. ¡Le encanta la calabaza!',
     q9:[['¿Para qué usa el cerdo su hocico?','Para escarbar en la tierra','Para nadar más rápido','Para espantar las moscas'],['Un animal que come de todo se llama…','Omnívoro','Herbívoro','Carnívoro']],
     q6:[['¿Qué usa el cerdo para escarbar?','El hocico','La cola','Las orejas'],['¿Qué come el cerdo?','De todo','Solo agua','Solo piedras']]}],
  burro:[
    {t9:'El burro, también llamado asno, es un mamífero fuerte y tranquilo. La hembra es la burra y la cría, el pollino. Tiene las orejas muy largas, que le ayudan a oír desde lejos y a no pasar calor. Su sonido se llama rebuzno: «¡iii-aaa!». Durante muchísimos años ha ayudado a las personas a cargar peso.',
     t6:'El burro tiene las orejas muy largas y dice «¡iii-aaa!». Su hijo se llama pollino. ¡Es muy fuerte!',
     q9:[['¿Cómo se llama la cría del burro?','Pollino','Potro','Ternero'],['¿Cómo se llama el sonido que hace el burro?','Rebuzno','Relincho','Mugido']],
     q6:[['¿Qué dice el burro?','¡Iii-aaa!','¡Muuu!','¡Pío, pío!'],['¿Cómo son las orejas del burro?','Muy largas','Muy pequeñas','No tiene orejas']]},
    {t9:'El burro es herbívoro y aprovecha muy bien la comida: puede vivir comiendo hierba seca, paja y matorrales. Mastica despacio y come muchas horas al día, poquito a poco. Necesita agua limpia. Le gustan la zanahoria y el maíz, pero solo como premio.',
     t6:'El burro come hierba y paja, poquito a poco y durante muchas horas. Le encanta la zanahoria.',
     q9:[['¿Cómo come el burro?','Despacio y durante muchas horas','Muy rápido, una vez al día','Solo por la noche'],['¿Qué puede comer el burro aunque esté seco?','Paja y hierba seca','Arena','Piedras']],
     q6:[['¿Qué come el burro?','Hierba y paja','Peces','Caramelos'],['¿Qué le encanta al burro?','La zanahoria','La sopa','El pescado']]}],
  vaca:[
    {t9:'La vaca es un mamífero grande. El macho es el toro y la cría, el ternero; a la hembra joven se le llama novilla. La vaca da leche para alimentar a su ternero, y con la leche se hacen queso, yogur y mantequilla. Su sonido es el mugido: «¡muuu!».',
     t6:'La vaca da leche y dice «¡muuu!». Su hijo se llama ternero. Con la leche se hacen el queso y el yogur.',
     q9:[['¿Cómo se llama una vaca joven?','Novilla','Potranca','Corderita'],['¿Qué se hace con la leche?','Queso, yogur y mantequilla','Pan y galletas','Lana para jerséis']],
     q6:[['¿Cómo se llama el hijo de la vaca?','Ternero','Cordero','Gazapo'],['¿Qué dice la vaca?','¡Muuu!','¡Beee!','¡Guau!']]},
    {t9:'La vaca es rumiante y su estómago tiene cuatro partes. Come muchísima hierba y bebe mucha agua: puede beber más de 50 litros en un día, ¡como cincuenta botellas grandes! Pasa muchas horas tumbada, rumiando. En la granja le gustan la col y el maíz.',
     t6:'La vaca come mucha hierba y bebe muchísima agua. Después se tumba a rumiar: vuelve a masticar la hierba.',
     q9:[['¿Cuántas partes tiene el estómago de la vaca?','Cuatro','Dos','Una'],['¿Cuánta agua puede beber una vaca en un día?','Más de 50 litros','Medio vaso','Un litro']],
     q6:[['¿Qué bebe muchísimo la vaca?','Agua','Zumo','Batido'],['Después de comer, la vaca se tumba a…','Rumiar','Volar','Nadar']]}],
  caballo:[
    {t9:'El caballo es un mamífero rápido y fuerte. La hembra es la yegua y la cría, el potro. Un potro se pone de pie más o menos una hora después de nacer, y enseguida empieza a andar. El sonido del caballo es el relincho. Puede dormitar de pie, porque sus patas se quedan como bloqueadas y no se cae.',
     t6:'El caballo corre muy rápido. Su mamá es la yegua y su hijo, el potro. ¡Puede dormir de pie!',
     q9:[['¿Cómo se llama la hembra del caballo?','Yegua','Burra','Novilla'],['¿Cuándo se pone de pie un potro?','Más o menos una hora después de nacer','Cuando cumple un año','Al cabo de un mes']],
     q6:[['¿Cómo se llama el hijo del caballo?','Potro','Cordero','Lechón'],['¿Cómo puede dormir el caballo?','De pie','Colgado de un árbol','Dentro del agua']]},
    {t9:'El caballo es herbívoro. Su estómago es pequeño, así que come poquito a poco durante muchas horas: hierba, heno y algo de cereal, como la avena. Usa los labios para escoger la comida, como si fueran dedos. Le encantan la zanahoria y la fresa, pero solo de premio.',
     t6:'El caballo come hierba y heno, poquito a poco. Usa los labios para coger la comida. ¡Le encanta la zanahoria!',
     q9:[['¿Por qué el caballo come poquito a poco?','Porque su estómago es pequeño','Porque no tiene dientes','Porque es muy lento'],['¿Con qué escoge la comida el caballo?','Con los labios','Con las orejas','Con la cola']],
     q6:[['¿Qué come el caballo?','Hierba y heno','Pescado','Huevos'],['¿Con qué coge la comida el caballo?','Con los labios','Con las patas','Con la cola']]}]
};
const GJ_PAGINAS=['Quién es y su familia','Qué come y cómo come','Su cuerpo y sus sentidos','Cómo vive','Curiosidades'];
function gjAlb(G){ G.alb=G.alb||{}; return G.alb; }
function gjAlbEntra(G,k){ const A=gjAlb(G); A[k]=A[k]||{pag:0,q:{}}; return A[k]; }
function gjAlbAbre(G,k,pag){ const e=gjAlbEntra(G,k); if(pag>e.pag){ e.pag=Math.min(5,pag); return GJ_ALBUM[k]&&GJ_ALBUM[k][pag-1]?true:false; } return false; }
function gjAlbAlDia(G){ // especies que tiene y páginas que le tocan por corazones (por si ya los tenía)
  G.an.forEach(a=>{ gjAlbEntra(G,a.k); gjAlbAbre(G,a.k,gcCorazones(a.pts)); }); }
function gjAlbHecha(e,n){ const r=e.q[n]; return !!r&&r[0]>0&&r[1]>0; }
/* ---------- abrir el álbum ---------- */
async function openAlbum(q){
  q=q||GC.p; const G=gcLee(q), propio=!GC.vis&&q===P()&&!VISIT&&!REMOTO; if(propio) gjAlbAlDia(gcIni(q));
  const A=gjAlb(propio?gcIni(q):Object.assign({},G)), ks=Object.keys(GJ_ESP);
  let elegido=null;
  const idos=(G.idos||[]).map(x=>esc(x.n)+' ('+GJ_ESP[x.k].n.toLowerCase().replace(/s$/,'')+')').join(', ');
  const html=`<div class="counter" style="margin-bottom:6px">Cada corazón de un animal abre una página de su especie. ¡Léelas y responde para completarlas!</div>${idos?`<div class="counter" style="margin-bottom:6px">🚚 Viven en la granja de la prima de Remedios: ${idos}.</div>`:''}<div class="gc-tienda">${ks.map(k=>{ const e=A[k];
      if(!e) return `<div class="gc-esp no"><div style="font-size:48px;line-height:84px">❓</div><div>¿?</div><small>Aún no lo has tenido</small></div>`;
      const hechas=[1,2,3,4,5].filter(n=>gjAlbHecha(e,n)).length;
      return `<div class="gc-esp" data-k="${k}"><img src="${gcMini(k,2,false)}"><div>${GJ_ESP[k].n}</div><small>📖 ${e.pag} de 5 páginas · ⭐ ${hechas}</small></div>`; }).join('')}</div>`;
  const pr=say({face:'👒',name:'Álbum de la granja de '+q.name,speak:false,html,buttons:[{t:'Cerrar'}]});
  setTimeout(()=>document.querySelectorAll('.gc-esp[data-k]').forEach(d=>d.onclick=()=>{ elegido=d.dataset.k; document.querySelector('#dlg.on .dlgbtns button').click(); }),30);
  await pr; if(elegido) await gjAlbEspecie(q,elegido,propio,1);
}
function gjAlbDibujo(k,n){
  const E=GJ_ESP[k];
  if(n===1) return `<div style="display:flex;justify-content:center;align-items:flex-end;gap:6px;flex-wrap:wrap">${[[2,true,E.adulto[0]],[2,false,E.adulto[1]],[0,false,E.cria[0]]].map(([e,m,t])=>`<div style="text-align:center"><img src="${gcMini(k,e,m)}" style="width:${e?120:84}px"><div class="counter">${t}</div></div>`).join('')}</div>`;
  if(n===2) return `<div style="display:flex;justify-content:center;align-items:center;gap:10px"><img src="${gcMini(k,2,false)}" style="width:130px"><div style="font-size:40px">${E.fav.map(c=>HU_CULT[c].e).join(' ')}</div></div>`;
  const em=['','','👀','🏡','⭐'][n-1]||''; return `<div style="display:flex;justify-content:center;align-items:center;gap:10px"><img src="${gcMini(k,2,n===4)}" style="width:130px"><div style="font-size:40px">${em}</div></div>`;
}
async function gjAlbEspecie(q,k,propio,n){
  const G=propio?gcIni(q):gcLee(q), e=gjAlb(G)[k]||{pag:0,q:{}}, grupo=q.age<=7?'6':'9';
  const pags=[1,2,3,4,5].map(i=>`<span style="display:inline-block;margin:2px 4px;padding:2px 10px;border-radius:10px;border:2px solid #4a3424;background:${i===n?'#ffe9a8':i<=e.pag?'#fff':'#e8e0d0'}">${i<=e.pag?(gjAlbHecha(e,i)?'⭐':'📄'):'🔒'} ${i}</span>`).join('');
  const P_=GJ_ALBUM[k]&&GJ_ALBUM[k][n-1];
  let cuerpo;
  if(n>e.pag) cuerpo=`<div style="text-align:center;font-size:18px;margin:16px 0">🔒 Esta página se abre cuando un animal de esta especie tenga ${'❤️'.repeat(n)}.</div>`;
  else if(!P_) cuerpo=`<div style="text-align:center;font-size:18px;margin:16px 0">✏️ Remedios todavía está escribiendo esta página. ¡Muy pronto estará lista!</div>`;
  else cuerpo=`${gjAlbDibujo(k,n)}<div style="font-size:${grupo==='6'?22:19}px;line-height:1.45;margin-top:8px">${esc(P_['t'+grupo])}</div>${gjAlbHecha(e,n)?'<div style="text-align:center;margin-top:6px">⭐ ¡Página completa!</div>':''}`;
  const btn=[{t:'Cerrar'}]; if(n>1) btn.push({t:'⬅️ Anterior'}); if(n<5) btn.push({t:'Siguiente ➡️'}); if(propio&&P_&&n<=e.pag&&!gjAlbHecha(e,n)) btn.push({t:'✏️ Responder',cls:'primary'});
  const r=await say({face:'👒',name:`${GJ_ESP[k].n} · ${n}. ${GJ_PAGINAS[n-1]}`,text:'',speak:false,html:`<div style="text-align:center;margin-bottom:6px">${pags}</div>${cuerpo}`,buttons:btn});
  const t=btn[r]&&btn[r].t; if(!t||t==='Cerrar') return;
  if(t.startsWith('⬅️')) return gjAlbEspecie(q,k,propio,n-1);
  if(t.startsWith('Siguiente')) return gjAlbEspecie(q,k,propio,n+1);
  if(t.startsWith('✏️')){ await gjAlbPreguntas(q,k,n); return gjAlbEspecie(q,k,propio,n); }
}
async function gjAlbPreguntas(q,k,n){
  const p=P(); if(!p||p!==q||VISIT||REMOTO) return; const G=gcIni(p), e=gjAlbEntra(G,k), P_=GJ_ALBUM[k][n-1], grupo=p.age<=7?'6':'9', qs=P_['q'+grupo];
  e.q[n]=e.q[n]||[0,0];
  for(let i=0;i<qs.length;i++){ if(e.q[n][i]>0) continue;
    const [preg,buena,...malas]=qs[i]; let intento=0;
    while(true){ const ops=[buena,...malas].sort(()=>Math.random()-.5);
      const r=await say({face:'👒',name:`Pregunta ${i+1} de ${qs.length}`,text:preg,html:`<details style="margin:4px 0 6px"><summary style="font-size:17px;cursor:pointer">📖 Volver a leer la página</summary><div style="font-size:${grupo==='6'?20:17}px;line-height:1.4;margin-top:6px">${esc(P_['t'+grupo])}</div></details>`,buttons:ops.map(o=>({t:o,cls:'primary'}))});
      intento++;
      if(ops[r]===buena){ e.q[n][i]=intento===1?1:2; if(intento===1){ addMastery(p,'bib',1); } logAct(p,'ga',1,intento===1?1:0); sfxBuy(); toast(intento===1?'✅ ¡Muy bien! +1 de Biblioteca':'✅ ¡Eso es!'); break; }
      await say({face:'👒',name:'Remedios',text:'Casi… Vuelve a leer la página con calma y prueba otra vez.',buttons:[{t:'Otra vez',cls:'primary'}]});
    }
  }
  if(gjAlbHecha(e,n)){ if(typeof gjXp==='function') gjXp(p,'pagina'); addNews(p,'📖',`ha completado una página del álbum de la granja: ${GJ_ESP[k].n.toLowerCase()}`); fanfare(); }
  save('Álbum de la granja: '+k+' '+n); if(typeof showRankUps==='function') await showRankUps();
}
