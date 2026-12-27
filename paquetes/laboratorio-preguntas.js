"use strict";
/* =========================================================
   LAS PREGUNTAS DE LAS NIÑAS 💬 (idea de Antonio, 25 dic 2026; ficha: guia/laboratorio.md)
   Preguntas ya escritas que la niña toca y que el equipo contesta, como una charla. Cada una:
     {id, k (a quién), tras (nota del cuaderno que la abre), q, r:[[quién, texto],…], y:[q2, [[quién, texto],…]]}  («y» = repregunta)
   Salen al terminar una parada, si esa parada abre alguna, y siempre que se hable con ese personaje. Quien tiene preguntas
   nuevas lleva un globo «?». No dan botones: a las 8 (Berta) o 5 (Cintia), sello «Hago buenas preguntas». Guardado: casos[id].pq = [ids].
   ========================================================= */
LAB_CASOS.gravedad.preguntas={
9:[
  {id:'aristoteles',k:'teo',tras:'caida',q:'¿Quién era Aristóteles?',r:[['teo','Un sabio griego que escribió de casi todo: de animales, de estrellas, de caídas… Acertó muchas cosas y falló otras.']],
    y:['¿Y nadie le llevó la contraria?',[['teo','Alguno sí. Hace unos 1.500 años, Filópono ya dijo que dos pesos muy distintos caían casi a la vez.'],['mina','¡Porque lo probó!'],['teo','Pero casi nadie le hizo caso.']]]},
  {id:'prueba',k:'mina',tras:'caida',q:'¿Cómo se sabe si una prueba es buena?',r:[['mina','Cambias una sola cosa y dejas igual todo lo demás. Y la repites, por si acaso.'],['nela','Yo a veces cambio cuatro cosas.'],['mina','Y luego no sabes cuál ha sido.']],
    y:['¿Y si cada vez sale distinto?',[['mina','Entonces algo está cambiando sin que te des cuenta. Hay que buscarlo. A veces ahí está el descubrimiento.']]]},
  {id:'aire',k:'mina',tras:'aire',q:'¿El aire pesa?',r:[['mina','Sí. El aire que cabe en una caja de un metro por cada lado pesa algo más de un kilo.']],
    y:['¿Y por qué no lo notamos encima?',[['mina','Porque nos empuja por todos los lados a la vez. Y desde dentro del cuerpo empujamos igual hacia fuera.']]]},
  {id:'bomba',k:'teo',tras:'bomba',q:'¿Cómo se saca el aire de un tubo?',r:[['teo','Con una bomba. Tira un poco de aire hacia fuera, cierra, y vuelve a tirar. No sale todo, pero casi.']],
    y:['¿Quién la inventó?',[['teo','Un alemán, Otto von Guericke, hace casi 400 años. Juntó dos medias bolas de metal y les sacó el aire. Ni dos grupos de caballos pudieron separarlas.'],['nela','¡Quiero caballos en el laboratorio!'],['mina','No.']]]},
  {id:'campana',k:'nela',tras:'vacio',q:'¿Se oye algo dentro del tubo sin aire?',r:[['nela','¡Casi nada! El sonido viaja por el aire. Sin aire, una campana se mueve y no se oye.']],
    y:['¿Y cómo lo descubrieron?',[['nela','Metieron una campana en un tarro y fueron sacando el aire. Cada vez sonaba más flojito.'],['teo','Eso ya se hacía hace más de 300 años.']]]},
  {id:'paracaidas',k:'nela',tras:'concl1',q:'¿Un paracaídas funciona como el folio liso?',r:[['nela','¡Eso es! Choca con muchísimo aire, y el aire lo frena. Es el folio liso, pero en gigante.']],
    y:['¿Hay animales que hagan lo mismo?',[['nela','Las ardillas voladoras. Estiran la piel entre las patas y planean de árbol en árbol. ¡Son un folio con cola!']]]},
  {id:'luna',k:'teo',tras:'gravedad',q:'Si la Tierra tira de la Luna, ¿por qué no se nos cae encima?',r:[['teo','Es que sí cae. Pero a la vez va muy deprisa hacia un lado. Por eso cae… alrededor de la Tierra, sin llegar nunca.']],
    y:['¿Y algún día chocará?',[['mina','Al revés. Se aleja casi 4 centímetros cada año. Lo han medido con rayos láser.'],['teo','A ese paso me da tiempo a verla un buen rato.']]]},
  {id:'newton',k:'teo',tras:'leyenda',q:'¿Newton descubrió que las cosas se caen?',r:[['teo','Eso lo sabe hasta un bebé. Lo que descubrió es que la misma fuerza mueve la manzana y la Luna.']],
    y:['¿Y ya lo sabemos todo de la gravedad?',[['teo','No. Newton no sabía por qué se atraen las cosas. Más de 200 años después, Einstein lo explicó mejor.'],['nela','Y todavía quedan preguntas. ¡Para ti, por ejemplo!']]]},
  {id:'migas',k:'nela',tras:'bocadillo',q:'¿Qué comen los astronautas?',r:[['nela','En la estación espacial usan tortitas en vez de pan. El pan suelta migas, y las migas se van flotando.'],['mina','Y se meten en las máquinas.'],['nela','Mi bocadillo sería un peligro.']]},
  {id:'mochila',k:'mina',tras:'tiempos',q:'¿Cuánto pesaría mi mochila en la Luna?',r:[['mina','La sexta parte. Si aquí la báscula marca 6 kilos, allí marcaría 1.']],
    y:['¿Se le caerían los libros por el camino?',[['mina','No, lleva exactamente lo mismo dentro. Lo que cambia es la fuerza con la que tira la Luna.']]]},
  {id:'estacion',k:'nela',tras:'lunacae',q:'¿Y por qué flotan en la estación espacial?',r:[['nela','Porque están cayendo todo el rato, y la nave cae con ellos. Van tan deprisa hacia un lado que nunca llegan al suelo.']],
    y:['¿Entonces allí hay gravedad?',[['mina','Casi tanta como aquí. Muchos mayores no se lo creen.'],['teo','Yo ya no digo nada, que luego tengo que corregirlo.']]]},
  {id:'halcon',k:'teo',tras:'scott',q:'¿De qué pájaro era la pluma?',r:[['teo','De halcón. Su nave se llamaba Falcon, que en inglés es «halcón».'],['nela','¡Qué elegante! Yo habría llevado una de gallina.']]},
  {id:'galileo',k:'teo',tras:'scott',q:'¿Quién era Galileo?',r:[['teo','Un italiano de hace unos 400 años. Dejaba rodar bolas por una rampa, porque así bajaban más despacio y podía medirlas.']],
    y:['¿Y cómo medía el tiempo sin cronómetro?',[['teo','Dejaba salir un chorrito de agua mientras rodaba la bola. Luego pesaba el agua: más agua, más tiempo.'],['mina','Me gusta este señor.']]]},
  {id:'compensa',k:'mina',tras:'scott',q:'La gravedad tira más del martillo. ¿Por qué no gana?',r:[['mina','¡Preguntaza! La Luna tira más del martillo, sí. Pero al martillo también cuesta más moverlo. Una cosa compensa la otra.']],
    y:['¿Me pones un ejemplo?',[['mina','Un carro lleno y otro vacío. Para que arranquen igual, al lleno hay que empujarlo más. La gravedad hace justo eso: empuja más a lo que más cuesta mover.']]]},
  {id:'saltoluna',k:'nela',tras:'scott',q:'¿Funcionaría un paracaídas en la Luna?',r:[['nela','¡Ni un poquito! Casi no hay aire que lo frene. Las naves que bajan allí frenan con motores.']]},
  {id:'seguro',k:'hilo',tras:'hilo',q:'Hilo, ¿por qué estabas tan seguro?',r:[['hilo','Porque mis cuatro ejemplos decían lo mismo. Pero los cuatro se parecían demasiado.']],
    y:['¿Y cómo sé cuándo fiarme de ti?',[['hilo','Pídeme pruebas y busca un caso que yo no haya mirado. Que suene seguro no significa que sea verdad.'],['mina','Esto último lo voy a poner en la pared.']]]} ],
6:[
  {id:'soplo',k:'mina',tras:'aire',q:'¿El aire se puede tocar?',r:[['mina','Sopla en tu mano. ¿Lo notas? ¡Eso es aire!']]},
  {id:'bola',k:'nela',tras:'aire',q:'¿Por qué gana el papel arrugado?',r:[['nela','Porque es más pequeño y choca con menos aire.']]},
  {id:'paracaidas',k:'nela',tras:'concl1',q:'¿Cómo baja un paracaídas?',r:[['nela','El aire lo frena, como al folio. ¡Y bajas despacito!']]},
  {id:'suelo',k:'teo',tras:'gravedad',q:'¿Por qué no nos caemos de la Tierra?',r:[['teo','Porque la Tierra tira de nosotros. ¡Nos sujeta a todos!']],
    y:['¿Y a los que viven al otro lado?',[['teo','También. Para ellos, el suelo está abajo, igual que para ti.']]]},
  {id:'saltar',k:'mina',tras:'lunacae',q:'¿En la Luna se salta más?',r:[['mina','¡Mucho más alto! La Luna tira menos de ti.']]},
  {id:'gente',k:'nela',tras:'lunacae',q:'¿Vive alguien en la Luna?',r:[['nela','No. Han ido unos pocos astronautas, y luego volvieron a casa.']]},
  {id:'traje',k:'nela',tras:'scott',q:'¿Por qué lleva ese traje?',r:[['nela','En la Luna no hay aire para respirar. ¡El traje lleva el aire dentro!']]},
  {id:'halcon',k:'teo',tras:'scott',q:'¿La pluma era de verdad?',r:[['teo','¡De verdad! Era de halcón.']]},
  {id:'enfado',k:'hilo',tras:'hilo',q:'¿Te enfadas si te corrijo?',r:[['hilo','¡No! Así aprendo. Corrígeme siempre.']]} ]
};

function labPregs(p,k){ const C=labC(p), E=labE(p), hechas=E.pq||[]; return ((C.preguntas||{})[labPeque(p)?6:9]||[]).filter(q=>(!k||q.k===k)&&E.cu.includes(q.tras)&&!hechas.includes(q.id)); }
/* charla con k: primero dice `texto` y debajo salen hasta tres preguntas; se sigue hasta que la niña quiera */
async function labCharla(p,k,texto,adios='¡Hasta luego!',solo){ const E=labE(p), L=labL2(p,E,labC(p)); let t=texto;
  for(;;){ const Q=labPregs(p,k).filter(q=>!solo||solo.includes(q.id)).slice(0,3); if(!Q.length&&t!==texto) return; // no quedan: no se alarga
    const r=await L.opina(k,t,Q.map(q=>'💬 '+q.q).concat(adios)); if(r>=Q.length) return; const q=Q[r];
    const cuenta=async R=>{ for(let i=0;i<R.length-1;i++) await L.di(R[i][0],R[i][1]); return R[R.length-1]; };
    let u=await cuenta(q.r); if(q.y){ const s=await L.opina(u[0],u[1],['💬 '+q.y[0],'¡Gracias!']); if(s===0){ u=await cuenta(q.y[1]); await L.di(u[0],u[1],'¡Gracias!'); } } else await L.di(u[0],u[1],'¡Gracias!');
    E.pq=E.pq||[]; if(!E.pq.includes(q.id)){ E.pq.push(q.id); if(!VISIT) logAct(p,'lb',0,1); } const meta=labPeque(p)?5:8, sello=E.pq.length===meta; labGuarda('Hizo una pregunta en el laboratorio');
    if(sello) await say({center:true,face:'🙋',name:'¡Cuántas preguntas!',text:'Sello nuevo en tu cuaderno: «Hago buenas preguntas».',buttons:[{t:'¡Bien!',cls:'primary'}]});
    t=labPeque(p)?'¿Me preguntas algo más?':pick(['¿Te queda alguna otra duda?','¿Algo más? Me encanta que preguntes.','¿Otra pregunta?']); } }
