"use strict";
/* =========================================================
   GRANJA · animales exóticos (paso 10, desde el 14 dic 2026): pavo real (nivel 7), alpaca (8) y avestruz (9)
   - Se compran a Remedios como los demás, pero piden el nivel de granjera y 3 adultos con 3 corazones (gjExoticoOk).
   - Dibujos: la alpaca es un cuadrúpedo más (GA_Q, lana); el pavo real y el avestruz tienen dibujo propio (GA_OTROS).
     El pavo real macho adulto abre la cola en abanico de vez en cuando.
   - Producen (gjProduce): pava, un huevo cada 4 días; pavo, una pluma cada 5; alpaca, 250 g de fibra (lana) cada 7;
     avestruz hembra, un huevo de avestruz cada 4 (equivale a unos 24 de gallina).
   - Álbum: 5 páginas cada uno en GJ_ALBUM (al final de este archivo).
   ========================================================= */
GA_Q.alpaca={rx:34,ry:21,by:-46,leg:30,lw:8,col:'#ead6b6',lcol:'#d9c19c',pez:'#4a3424',hx:44,hy:-116,hrx:10,hry:13,cuello:1,cw:16,rot:-0.1,
  hocico:{col:'#f6ead6',rx:6,ry:6,dx:6,dy:8},orejas:'punta',ocol:'#ead6b6',cola:'bola',ccol:'#ead6b6',lana:1};
function gaPavo(c,e,o){ const t=o.t||0, macho=!!o.macho;
  if(e===0){ gaSombra(c,10); gaPatitas(c,0,-5,5,'#9a8f84'); ell(c,0,-11,10,9,'#d9b38a',2.4); ell(c,-2,-11,5,4,'#c79e72',1.4); c.save(); c.translate(7,-19); ell(c,0,0,7,7,'#e2c29a',2.4); c.beginPath(); c.moveTo(6,-1); c.lineTo(10,1); c.lineTo(6,3); c.closePath(); fillOl(c,'#8a7a6a',1.4); gaOjo(c,2,-1,1.7,o.blink); c.restore(); return; }
  const s=e===1?0.8:1, cuerpo=macho?'#2a6fb8':'#9a8a78', cuello=macho?'#2a6fb8':'#4f9a7a', abre=macho&&e===2&&Math.sin(t*0.35)>0.55;
  const ojo=(x,y,r)=>{ ell(c,x,y,r,r*1.25,'#3f8f4f',1.2); ell(c,x,y+r*0.1,r*0.6,r*0.75,'#e7c14a',0.01); ell(c,x,y+r*0.15,r*0.38,r*0.45,'#1f4f9a',0.01); };
  gaSombra(c,(abre?40:20)*s);
  if(macho&&e===2){
    if(abre){ for(let i=0;i<13;i++){ const a=Math.PI*(1.05+i*0.0705), L=62; c.save(); c.translate(-8,-30); c.rotate(a); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(L*0.5,-6,L,0); c.quadraticCurveTo(L*0.5,6,0,0); fillOl(c,'#3a8a4a',1.6); ojo(L-8,0,6); c.restore(); } }
    else { c.beginPath(); c.moveTo(-12,-22); c.quadraticCurveTo(-50,-20,-76,-8); c.quadraticCurveTo(-48,-6,-10,-14); c.closePath(); fillOl(c,'#3a8a4a',2.2); [[-30,-15],[-46,-13],[-62,-10]].forEach(([x,y])=>ojo(x,y,4)); }
  } else { c.beginPath(); c.moveTo(-12*s,-22*s); c.quadraticCurveTo(-30*s,-22*s,-38*s,-14*s); c.quadraticCurveTo(-24*s,-12*s,-10*s,-15*s); c.closePath(); fillOl(c,shade(cuerpo,-0.15),2); }
  gaPatitas(c,0,-9*s,9*s,'#8a8a8a');
  ell(c,0,-22*s,17*s,12*s,cuerpo,2.6); c.beginPath(); c.ellipse(-4*s,-21*s,10*s,7*s,0.25,0,Math.PI*2); fillOl(c,macho?'#c9a36a':shade(cuerpo,-0.1),2);
  c.beginPath(); c.moveTo(8*s,-26*s); c.quadraticCurveTo(12*s,-40*s,14*s,-46*s); c.lineTo(20*s,-44*s); c.quadraticCurveTo(18*s,-34*s,16*s,-22*s); c.closePath(); fillOl(c,cuello,2.2);
  c.save(); c.translate(17*s,-49*s); c.scale(s,s); ell(c,0,0,7,7,cuello,2.2);
  c.strokeStyle=OUT; c.lineWidth=1.2; for(const dx of [-3,0,3]){ c.beginPath(); c.moveTo(0,-6); c.lineTo(dx,-15); c.stroke(); ell(c,dx,-15,1.8,1.8,cuello,1); }
  if(macho){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(2,-1,3.5,1.6,0,0,Math.PI*2); c.fill(); }
  c.beginPath(); c.moveTo(6,-1); c.lineTo(11,1); c.lineTo(6,3); c.closePath(); fillOl(c,'#8a7a6a',1.4); gaOjo(c,2,-1,1.7,o.blink); c.restore(); }
function gaAvestruz(c,e,o){ const t=o.t||0, macho=!!o.macho;
  const cuerpo=e===0?'#b59a7a':macho&&e===2?'#2e2a2a':'#8b7a68', piel=macho&&e===2?'#e3a99a':'#d9c3ae', s=e===0?0.75:1;
  gaSombra(c,30*s);
  // patas largas
  for(const [x,d] of [[-6,-0.06],[6,0.06]]){ c.save(); c.translate(x*s,-62*s); c.rotate(d); roundRect(c,-4*s,0,8*s,58*s,4); fillOl(c,piel,2.2); ell(c,0,30*s,6*s,6*s,piel,2); c.restore(); ell(c,x*s+6,-3,9*s,4,piel,2); }
  // cuerpo y plumas
  ell(c,0,-82*s,34*s,24*s,cuerpo,2.8);
  if(e===0){ c.strokeStyle='rgba(74,52,36,.45)'; c.lineWidth=2; for(const dx of [-16,-4,8]){ c.beginPath(); c.moveTo(dx*s,-100*s); c.lineTo(dx*s+4,-66*s); c.stroke(); } }
  else { const pl=macho&&e===2?'#fffaf3':'#e9dfd2'; [[-32,-88,9],[-36,-78,8],[-26,-70,7],[14,-70,7]].forEach(([x,y,r])=>ell(c,x*s,y*s,r*s,r*s*0.8,pl,1.8)); }
  // cuello y cabeza
  const hx=26*s, hy=-150*s+(e===0?28:0), bob=Math.sin(t*1.4)*1.5;
  c.beginPath(); c.moveTo(18*s,-96*s); c.quadraticCurveTo(30*s,(hy-96*s)/2,hx,hy+bob+6); c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=12*s+4; c.stroke(); c.strokeStyle=piel; c.lineWidth=12*s; c.stroke();
  c.save(); c.translate(hx,hy+bob); const k=e===0?1.3:1; c.scale(k,k);
  ell(c,0,0,9,8,e===0?'#c9ae8a':'#cbb9a6',2.2); c.beginPath(); c.moveTo(6,-1); c.quadraticCurveTo(16,0,15,4); c.quadraticCurveTo(10,5,6,4); c.closePath(); fillOl(c,'#e8c8a0',1.6);
  gaOjo(c,2,-2,2.6,o.blink); if(!o.blink){ c.strokeStyle=OUT; c.lineWidth=1.2; for(const a of [-0.9,-0.5,-0.1]){ c.beginPath(); c.moveTo(2+Math.cos(a-1.2)*3.4,-2+Math.sin(a-1.2)*3.4); c.lineTo(2+Math.cos(a-1.2)*5.6,-2+Math.sin(a-1.2)*5.6); c.stroke(); } }
  c.restore(); }
GA_OTROS.pavo=gaPavo; GA_OTROS.avestruz=gaAvestruz;
Object.assign(GJ_ESP,{
  pavo:{n:'Pavos reales',p:120,tam:'p',sc:1.15,alto:70,cria:['Pavito','Pavita'],joven:['Pavo joven','Pava joven'],adulto:['Pavo real','Pava real'],fav:['maiz','fresa'],exotico:1},
  alpaca:{n:'Alpacas',p:150,tam:'g',sc:1.15,alto:120,cria:['Alpaquita','Alpaquita'],joven:['Alpaca joven','Alpaca joven'],adulto:['Alpaca macho','Alpaca hembra'],fav:['zanahoria','calabaza'],exotico:1},
  avestruz:{n:'Avestruces',p:170,tam:'g',sc:1.0,alto:160,cria:['Avestrucito','Avestrucita'],joven:['Avestruz joven','Avestruz joven'],adulto:['Avestruz macho','Avestruz hembra'],fav:['col','calabaza'],exotico:1}
});
/* ---------- álbum de los exóticos (5 páginas cada uno; mismo formato que granja-album.js) ---------- */
Object.assign(GJ_ALBUM,{
  pavo:[
    {t9:'El pavo real es un ave de la familia de los faisanes que viene de la India y de Sri Lanka. El macho, el pavo real, es azul brillante y tiene unas plumas larguísimas detrás, con dibujos que parecen ojos. La hembra, la pava real, es más pequeña, parda y con el cuello verde. Pone entre 3 y 6 huevos y los empolla unos 28 días.',
     t6:'El pavo real viene de la India. El papá es azul y tiene unas plumas larguísimas con dibujos de ojos. La mamá es marrón con el cuello verde.',
     q9:[['¿De dónde viene el pavo real?','De la India y de Sri Lanka','De la Antártida','De Australia'],['¿Cuántos días empolla la pava sus huevos?','Unos 28','Unos 5','Unos 100']],
     q6:[['¿Quién tiene las plumas largas con dibujos de ojos?','El papá, el pavo real','La mamá, la pava','El pavito'],['¿De qué color es el cuello de la pava?','Verde','Rojo','Negro']]},
    {t9:'El pavo real come de todo: semillas, granos, hojas, flores, frutas, insectos y hasta lagartijas pequeñas. Por eso es omnívoro, como el cerdo. Busca la comida picoteando el suelo y escarbando con las patas. En la granja le encantan el maíz y las fresas.',
     t6:'El pavo real come de todo: semillas, frutas e insectos. Pica con el pico. ¡Le encantan el maíz y las fresas!',
     q9:[['¿Cómo se llama un animal que come plantas y animales, como el pavo real?','Omnívoro','Herbívoro','Carnívoro'],['¿Qué hace el pavo real para buscar comida?','Picotea y escarba el suelo','Pesca en el río','Caza de noche volando']],
     q6:[['¿Qué le encanta al pavo real?','El maíz','El pescado','La sopa'],['¿Con qué come el pavo real?','Con el pico','Con las manos','Con una cuchara']]},
    {t9:'La «cola» del pavo real no es su cola de verdad: son plumas larguísimas que le crecen en la espalda y que tapan la cola. Cuando las levanta, forman un abanico enorme, y los dibujos redondos se llaman ocelos. En la cabeza lleva una cresta como un abanico pequeñito. Cada año, después de la primavera, se le caen esas plumas largas y le vuelven a crecer.',
     t6:'El pavo real abre sus plumas largas como un abanico gigante. En la cabeza tiene una cresta de plumitas. ¡Cada año se le caen las plumas largas y le crecen otras!',
     q9:[['¿Qué es en realidad la «cola» del pavo real?','Plumas larguísimas que le crecen en la espalda','Su cola de verdad','Sus alas abiertas'],['¿Cómo se llaman los dibujos redondos de sus plumas?','Ocelos','Escamas','Lunares de pintura']],
     q6:[['¿Qué tiene el pavo real en la cabeza?','Una cresta de plumitas','Dos cuernos','Unas orejas largas'],['¿Qué hace el pavo real con sus plumas largas?','Las abre como un abanico','Se las come','Las esconde bajo tierra']]},
    {t9:'Los pavos reales viven en grupos pequeños. Por la noche duermen subidos a las ramas altas de los árboles, donde están a salvo. Tienen un grito muy fuerte que se oye desde lejos y que sirve para avisar de un peligro. En primavera, el macho abre su abanico y lo hace temblar delante de las hembras para impresionarlas.',
     t6:'Los pavos reales duermen en los árboles. ¡Gritan muy fuerte! El papá abre su abanico para presumir delante de las mamás.',
     q9:[['¿Dónde duermen los pavos reales?','Subidos a las ramas altas de los árboles','Dentro de un agujero','Flotando en el agua'],['¿Para qué abre el macho su abanico en primavera?','Para impresionar a las hembras','Para darse aire','Para volar más alto']],
     q6:[['¿Dónde duerme el pavo real?','En un árbol','En el río','En una cueva'],['¿Cómo es el grito del pavo real?','Muy fuerte','Muy bajito','No grita nunca']]},
    {t9:'El pavo real es el ave nacional de la India. Hace muchísimos siglos que se lleva a palacios y jardines de todo el mundo por su belleza, y hoy puede verse suelto en algunos parques y jardines de España. Existen también pavos reales blancos: tienen todas las plumas blancas, y su abanico parece de encaje.',
     t6:'Hay pavos reales blancos, ¡todos blancos! En algunos parques de España hay pavos reales que pasean sueltos.',
     q9:[['¿De qué país es el pavo real el ave nacional?','De la India','De Noruega','De Argentina'],['¿Existen pavos reales blancos?','Sí, algunos tienen todas las plumas blancas','No, nunca','Solo cuando nieva']],
     q6:[['¿Hay pavos reales blancos?','Sí','No','Solo de noche'],['¿Dónde se pueden ver pavos reales en España?','En algunos parques y jardines','En el fondo del mar','En la nieve de las montañas']]}],
  alpaca:[
    {t9:'La alpaca es un mamífero de las montañas de los Andes, en Perú, Bolivia y Chile. Es prima de la llama y del camello. La madre lleva a su cría dentro de la barriga unos 11 meses, y casi siempre tiene una sola cría cada vez. La cría se pone de pie y anda en su primera hora de vida.',
     t6:'La alpaca vive en unas montañas muy altas, los Andes. Es prima de la llama y del camello. Tiene una sola cría cada vez.',
     q9:[['¿De qué montañas viene la alpaca?','De los Andes','De los Alpes','De los Pirineos'],['¿Cuánto tiempo pasa la cría dentro de su madre?','Unos 11 meses','Unos 3 días','Unos 5 años']],
     q6:[['¿De quién es prima la alpaca?','De la llama y del camello','Del gato','Del pez'],['¿Cuántas crías tiene la alpaca cada vez?','Una','Diez','Veinte']]},
    {t9:'La alpaca es herbívora: come hierba y heno. Igual que la vaca, no tiene dientes arriba en la parte de delante, sino una almohadilla dura. Su estómago tiene tres partes, y vuelve a masticar la comida, como hacen los rumiantes. Bebe poca agua. En la granja le encantan las zanahorias y la calabaza.',
     t6:'La alpaca come hierba. Vuelve a masticar la comida muchas veces. ¡Le encantan las zanahorias!',
     q9:[['¿Cuántas partes tiene el estómago de la alpaca?','Tres','Una','Diez'],['¿Qué tiene la alpaca arriba, delante, en vez de dientes?','Una almohadilla dura','Unos colmillos','Un pico']],
     q6:[['¿Qué come la alpaca?','Hierba','Carne','Pescado'],['¿Qué le encanta a la alpaca?','La zanahoria','El chocolate','Las piedras']]},
    {t9:'La alpaca está cubierta de una fibra muy suave y calentita, que se esquila una vez al año. Casi no tiene grasa, y por eso pica mucho menos que otras lanas. ¡Puede ser de más de veinte colores naturales, del blanco al negro! Sus pies tienen dos dedos con almohadillas blandas, que no estropean la hierba al pisar.',
     t6:'La lana de la alpaca es suavísima y calentita. Hay alpacas de muchos colores: blancas, marrones, grises y negras.',
     q9:[['¿Por qué la fibra de alpaca pica menos que otras lanas?','Porque casi no tiene grasa','Porque es de plástico','Porque se lava con miel'],['¿Cómo son los pies de la alpaca?','Dos dedos con almohadillas blandas','Cascos de un solo dedo','Pezuñas con pinchos']],
     q6:[['¿Cómo es la lana de la alpaca?','Muy suave','Pincha mucho','Dura como una piedra'],['¿De qué colores pueden ser las alpacas?','De muchos colores','Solo verdes','Solo azules']]},
    {t9:'Las alpacas viven en rebaño y se ponen tristes si están solas. Se hablan con un zumbido suave, como un «mmmm». Son muy ordenadas: todas hacen sus cacas en el mismo sitio. Y cuando se enfadan, sobre todo entre ellas, ¡escupen!',
     t6:'A las alpacas no les gusta estar solas. Hacen «mmmm» para hablar. Si se enfadan mucho, ¡escupen!',
     q9:[['¿Qué tienen de especial las alpacas para hacer sus cacas?','Todas usan el mismo sitio','Las entierran','Nunca hacen caca'],['¿Qué sonido hacen las alpacas para hablarse?','Un zumbido suave','Un rugido','Un canto como el del gallo']],
     q6:[['¿Le gusta a la alpaca estar sola?','No, quiere estar con otras','Sí, siempre','Solo los lunes'],['¿Qué hace la alpaca si se enfada mucho?','Escupe','Canta','Vuela']]},
    {t9:'Los pueblos de los Andes cuidan alpacas desde hace unos seis mil años. Su prima la llama es más grande y se usaba para llevar cargas por las montañas; la alpaca, en cambio, se cría sobre todo por su fibra. Con ella se tejen abrigos, gorros, bufandas y mantas muy calentitas.',
     t6:'La llama es más grande que la alpaca. Con la lana de la alpaca se hacen gorros y mantas calentitos.',
     q9:[['¿En qué se diferencia la llama de la alpaca?','La llama es más grande y se usaba para llevar cargas','La llama vuela','La llama vive en el mar'],['¿Para qué se crían sobre todo las alpacas?','Por su fibra suave','Por sus huevos','Para tirar de carros']],
     q6:[['¿Quién es más grande, la llama o la alpaca?','La llama','La alpaca','Son iguales'],['¿Qué se hace con la lana de la alpaca?','Gorros y mantas','Zapatos de cristal','Pan']]}],
  avestruz:[
    {t9:'El avestruz es el ave más grande del mundo, pero no puede volar. Vive en África. El macho tiene las plumas negras y blancas y la hembra, pardas. Ponen el huevo más grande de todas las aves: ¡en uno caben más o menos 24 huevos de gallina! Los huevos tardan unos 42 días en abrirse; de día los calienta la hembra y de noche, el macho.',
     t6:'El avestruz es el pájaro más grande del mundo, pero no vuela. Pone unos huevos enormes, ¡como 24 huevos de gallina!',
     q9:[['¿Cuántos huevos de gallina caben, más o menos, en uno de avestruz?','Unos 24','Unos 2','Unos 500'],['¿Quién calienta los huevos por la noche?','El macho','La hembra','Nadie']],
     q6:[['¿Es el avestruz el ave más grande del mundo?','Sí','No','Solo en invierno'],['¿Puede volar el avestruz?','No','Sí, muy alto','Solo de noche']]},
    {t9:'El avestruz come sobre todo plantas, semillas y raíces, y a veces insectos y lagartijas. Como las gallinas, no tiene dientes: se traga piedrecitas que se quedan en su molleja y allí aplastan la comida. Puede pasar días sin beber, porque saca el agua de las plantas que come. En la granja le encantan las coles y la calabaza.',
     t6:'El avestruz come plantas y semillas. Se traga piedrecitas que le ayudan a aplastar la comida en la tripa.',
     q9:[['¿Para qué se traga piedras el avestruz?','Para aplastar la comida en su molleja','Para pesar más','Porque le gustan']  ,['¿De dónde saca agua cuando pasa días sin beber?','De las plantas que come','De la arena','De las nubes']],
     q6:[['¿Qué se traga el avestruz para aplastar la comida?','Piedrecitas','Monedas','Botones'],['¿Qué come el avestruz?','Plantas y semillas','Pizza','Helado']]},
    {t9:'El avestruz es el ave que corre más deprisa: puede llegar a unos 70 kilómetros por hora. Es el único pájaro con solo dos dedos en cada pata. Sus ojos son los más grandes de todos los animales que viven en tierra: ¡cada uno es más grande que su cerebro! Usa las alas para no perder el equilibrio al correr y para dar sombra a sus crías.',
     t6:'El avestruz corre muchísimo. Tiene los ojos enormes y solo dos dedos en cada pata.',
     q9:[['¿Cuántos dedos tiene el avestruz en cada pata?','Dos','Cinco','Diez'],['¿Qué tiene el avestruz más grande que su cerebro?','Cada uno de sus ojos','Su pico','Una pluma']],
     q6:[['¿Corre deprisa el avestruz?','Sí, muchísimo','No, muy despacio','No sabe correr'],['¿Cómo son los ojos del avestruz?','Enormes','Pequeñitos','Tiene solo uno']]},
    {t9:'Los avestruces viven en las sabanas y los desiertos de África, en grupos. Hay una idea falsa muy famosa: que esconden la cabeza en la arena cuando tienen miedo. En realidad, su nido es un hoyo en el suelo, y agachan la cabeza para darles la vuelta a los huevos. Si los atacan, se defienden con patadas muy fuertes.',
     t6:'El avestruz no esconde la cabeza en la arena: la agacha para mover sus huevos. Su nido es un hoyo en el suelo.',
     q9:[['¿Es verdad que el avestruz esconde la cabeza en la arena?','No: la agacha para dar la vuelta a los huevos del nido','Sí, siempre que tiene miedo','Sí, para dormir'],['¿Cómo se defiende el avestruz?','Con patadas muy fuertes','Volando lejos','Escupiendo']],
     q6:[['¿Dónde viven los avestruces salvajes?','En África','En el Polo Norte','En el mar'],['¿Cómo es el nido del avestruz?','Un hoyo en el suelo','Una casita en un árbol','Una cueva en el hielo']]},
    {t9:'Un avestruz puede vivir más de cuarenta años. La cáscara de su huevo es tan dura que aguanta el peso de una persona subida encima. Su nombre científico, Struthio camelus, quiere decir algo así como «gorrión camello», por sus patas largas y su cuello estirado.',
     t6:'Un avestruz puede vivir muchos años. ¡La cáscara de su huevo es durísima!',
     q9:[['¿Qué quiere decir, más o menos, su nombre científico?','Gorrión camello','Pájaro rápido','León volador'],['¿Qué aguanta la cáscara de un huevo de avestruz?','El peso de una persona subida encima','Nada, se rompe al tocarla','Solo una pluma']],
     q6:[['¿Cómo es la cáscara del huevo de avestruz?','Muy dura','Blandita','De papel'],['¿Cuántos años puede vivir un avestruz?','Muchos, más de 40','Solo uno','Dos semanas']]}]
});
