"use strict";
// Tema de la Biblioteca para Cintia (grupo 6): ESPAÑA EN EL MAPA. En castellano.
// Hecho el 18 dic 2026 a petición de Antonio: la versión de Cintia del tema de Berta (espana.js), más explicado y a su nivel
// (algo por encima de 1º): qué es un mapa, un país, una comunidad, una provincia, una capital, una isla…
// Cuatro sesiones en serie que se abren de una en una (abiertos:1). Preguntas de 3 opciones; las de mapa, en colores (color:true).
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp)=>({t:'opcion',q,opts,a,exp}), v=(q,a,exp)=>({t:'vf',q,a,exp}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=(q,opts,a,exp)=>({t:'todas',q,opts,a,exp}), PA=(q,pares,exp)=>({t:'parejas',q,pares,exp}), ER=(q,frases,mal,exp)=>({t:'error',q,frases,mal,exp}), CA=(q,cajas,items,exp)=>({t:'cajas',q,cajas,items,exp}), HU=(q,texto,a,banco,exp)=>({t:'huecos',q,texto,a,banco,exp});
const E=(q,a,exp)=>({t:'escribe',q,a:Array.isArray(a)?a:[a],exp});
const MP=(q,a,nivel,zona,exp)=>({t:'mapa',q,mapa:'espana',nivel,zona,a,exp,color:true});
const SERIE=n=>({id:'espana-c',titulo:'España en el mapa',parte:'Sesión',orden:n,abiertos:1,total:4});
const HER='¿Dónde se equivoca Hilo?';
const P=t=>`<p style="font-size:21px;line-height:1.5">${t}</p>`;
const caja=(c,t)=>`<div style="background:${c};border-radius:14px;padding:10px 14px;margin:10px 0;font-size:20px;line-height:1.45">${t}</div>`;
const lista=l=>`<ul style="font-size:20px;line-height:1.5;padding-left:22px;margin:6px 0">${l.map(x=>`<li style="margin-bottom:6px">${x}</li>`).join('')}</ul>`;
const palabra=(p,t)=>caja('#e8f1fb',`📘 <b>${p}</b>: ${t}`);
const M=window.MAPAS.espana;

/* ===================== SESIÓN 1: ESPAÑA EN EL MAPA ===================== */
const rosa=`<div style="display:grid;grid-template-columns:repeat(3,92px);grid-template-rows:repeat(3,62px);gap:4px;justify-content:center;margin:10px auto;font-size:19px;font-weight:700;text-align:center">
  <div></div><div style="background:#cfe8ff;border-radius:12px;padding-top:8px">⬆️<br>Norte</div><div></div>
  <div style="background:#ffe0b3;border-radius:12px;padding-top:8px">⬅️<br>Oeste</div><div style="font-size:34px;padding-top:6px">🧭</div><div style="background:#ffe0b3;border-radius:12px;padding-top:8px">➡️<br>Este</div>
  <div></div><div style="background:#cfe8ff;border-radius:12px;padding-top:8px">⬇️<br>Sur</div><div></div></div>`;
const cajas=`<div style="max-width:380px;margin:10px auto;font-size:19px;text-align:center">
  <div style="border:3px solid #7b6cd9;border-radius:16px;padding:6px"><b>🌍 El mundo</b>
  <div style="border:3px solid #e4574f;border-radius:14px;padding:6px;margin-top:4px"><b>España</b>, nuestro país
  <div style="border:3px solid #5cb85c;border-radius:12px;padding:6px;margin-top:4px"><b>Nuestra ciudad</b>
  <div style="border:3px solid #f29b38;border-radius:10px;padding:6px;margin-top:4px"><b>🏠 Nuestra casa</b></div></div></div></div></div>`;
window.TEMAS.push({
  id:'sociales-espana-c1', para:'6', emoji:'🗺️', asignatura:'Ciencias sociales', titulo:'España en el mapa',
  serie:SERIE(1),
  libro:[
    {h:'¿Qué es un mapa?', html:`${P('Imagina que eres un pájaro y vuelas muy, muy alto. Si miras hacia abajo, ves los campos, los ríos y las ciudades muy pequeñitos.')}
      ${palabra('Mapa','un dibujo de un lugar visto desde arriba. Las cosas grandes se dibujan pequeñas para que quepan en un papel.')}
      ${P('Todos los mapas se leen igual. Arriba está el <b>norte</b>, abajo el <b>sur</b>, a la derecha el <b>este</b> y a la izquierda el <b>oeste</b>.')}${rosa}`},
    {h:'España, nuestro país', html:`${mapaSVG('espana',{nivel:'grupo',capCom:['mad'],capComNombres:true,alto:420})}
      ${palabra('País','un territorio grande que tiene sus propias leyes y su gobierno.')}
      ${P('<b>España</b> es nuestro país. La <b>capital</b> de España es <b>Madrid</b>: allí está el Gobierno, que toma decisiones para todo el país. En el mapa la marca una estrella ⭐, justo en el centro.')}
      ${P('El mundo es enorme y tiene muchísimos países. Uno de ellos es España. Dentro de España está nuestra ciudad y, dentro de la ciudad, nuestra casa.')}${cajas}`},
    {h:'Agua por todas partes', html:`${P('España está casi rodeada de agua. Por eso tiene muchas playas.')}
      ${palabra('Mar','muchísima agua salada. Un <b>océano</b> es un mar enorme, enorme.')}
      ${lista(['🌊 Al norte, el <b>mar Cantábrico</b>.','🏖️ Al este, el <b>mar Mediterráneo</b>: es el mar de nuestras playas.','🐋 Al oeste, el <b>océano Atlántico</b>.'])}
      ${palabra('Isla','un trozo de tierra rodeado de agua por todas partes.')}
      ${P('España tiene dos grupos de islas: las <b>Islas Baleares</b>, en el Mediterráneo (la más grande es Mallorca), y las <b>Islas Canarias</b>, en el Atlántico, muy cerca de África (una de ellas es Tenerife).')}`},
    {h:'Nuestros vecinos', html:`${palabra('Frontera','la línea que separa dos países. No se ve en el suelo, pero sí en los mapas.')}
      ${lista(['🇵🇹 Al oeste está <b>Portugal</b>.','🇫🇷 Al norte, pasando unas montañas muy altas llamadas Pirineos, está <b>Francia</b>.'])}`}
  ],
  preguntas:[
    {v:[o('¿Qué es un mapa?',['Un dibujo de un lugar visto desde arriba','Una foto de una familia que está en la playa','Un libro de cuentos con dibujos de colores'],'Un dibujo de un lugar visto desde arriba'),
        v('En un mapa, las cosas grandes se dibujan pequeñas.',true,'Así caben en un papel.'),
        HU('Completa.','Un mapa es un ___ de un lugar visto desde ___.',['dibujo','arriba'],['dibujo','arriba','canción','dentro'])]},
    {v:[o('En un mapa, ¿qué hay arriba?',['El norte','El sur','El este'],'El norte'),
        o('En un mapa, ¿qué hay a la derecha?',['El este','El oeste','El sur'],'El este'),
        PA('Une cada lado del mapa con su nombre.',[['Arriba','Norte'],['Abajo','Sur'],['Derecha','Este'],['Izquierda','Oeste']])]},
    {v:[o('¿Cómo se llama nuestro país?',['España','Valencia','Europa'],'España'),
        v('España es una ciudad.',false,'España es un país. Las ciudades están dentro del país.'),
        o('¿Qué es un país?',['Un territorio grande con su propio gobierno','Una calle muy larga con muchas tiendas y casas','Una montaña muy alta con nieve en la cima'],'Un territorio grande con su propio gobierno')]},
    {v:[o('¿Cuál es la capital de España?',['Madrid','Barcelona','Valencia'],'Madrid'),
        v('La capital de España es Valencia.',false,'Es Madrid.'),
        MP('Toca la Comunidad de Madrid, donde está la capital de España.','mad','grupo')]},
    {v:[MP('Toca la comunidad donde vivimos: la Comunidad Valenciana.','val','grupo'),
        MP('Toca las Islas Canarias, cerca de África.','cnr','grupo'),
        MP('Toca las Islas Baleares, en el Mediterráneo.','bal','grupo')]},
    {v:[o('¿Qué es una isla?',['Tierra rodeada de agua por todas partes','Un río muy largo que llega hasta el mar','Una montaña muy alta con nieve arriba'],'Tierra rodeada de agua por todas partes'),
        T('¿Cuáles son islas de España?',['Mallorca','Tenerife','Madrid','Valencia'],['Mallorca','Tenerife']),
        v('Las Islas Canarias están cerca de África.',true)]},
    {v:[o('¿Cuál es el mar de nuestras playas?',['El Mediterráneo','El mar Cantábrico','El océano Atlántico'],'El Mediterráneo'),
        o('¿Qué es un océano?',['Un mar enorme','Un río pequeño','Un lago de montaña'],'Un mar enorme'),
        PA('Une cada mar con su lado de España.',[['Mar Cantábrico','Norte'],['Mar Mediterráneo','Este'],['Océano Atlántico','Oeste']])]},
    {v:[o('¿Qué es una frontera?',['La línea que separa dos países','Una playa con arena muy blanca y fina','Un tren que va muy rápido por el campo'],'La línea que separa dos países'),
        o('¿Qué país está al oeste de España?',['Portugal','Francia','Italia'],'Portugal'),
        v('Francia está al sur de España.',false,'Francia está al norte, pasando los Pirineos.')]},
    {v:[v('El agua del mar es salada.',true),
        ER(HER,['España es nuestro país.','Su capital es Madrid.','En los mapas, el norte está abajo.','España tiene islas.'],2,'El norte está arriba.'),
        HU('Completa.','Una ___ es un trozo de tierra rodeado de ___.',['isla','agua'],['isla','agua','calle','arena'])]},
    {v:[ord('Ordena de más grande a más pequeño.',['El mundo','España','Nuestra ciudad','Nuestra casa']),
        ord('Ordena de más pequeño a más grande.',['Nuestra casa','Nuestra ciudad','España','El mundo']),
        CA('¿Es agua o es un país?',['Mar u océano','País'],[['Mediterráneo',0],['Cantábrico',0],['Atlántico',0],['España',1],['Portugal',1],['Francia',1]])]}
  ]
});

/* ===================== SESIÓN 2: LAS COMUNIDADES ===================== */
const TODAS=Object.keys(M.grupos), td='padding:5px 8px;border-bottom:1px solid #e5d9bf';
const listaCom=`<table style="width:100%;border-collapse:collapse;font-size:18px">${TODAS.map((g,i)=>`<tr><td style="${td};width:34px;text-align:center"><span style="display:inline-block;width:28px;height:28px;line-height:28px;border-radius:50%;background:${M.grupos[g].color};font-weight:800">${i+1}</span></td><td style="${td}"><b>${M.grupos[g].n}</b></td></tr>`).join('')}</table>`;
window.TEMAS.push({
  id:'sociales-espana-c2', para:'6', emoji:'🧩', asignatura:'Ciencias sociales', titulo:'Las comunidades autónomas',
  serie:SERIE(2),
  libro:[
    {h:'España es como un puzle', html:`${mapaSVG('espana',{nivel:'grupo',alto:420})}
      ${P('Mira el mapa de España: parece un <b>puzle</b> de muchas piezas de colores. Cada pieza es una <b>comunidad autónoma</b>. España tiene <b>17</b>.')}
      ${palabra('Comunidad autónoma','un trozo de España que tiene su propio gobierno. Ese gobierno decide cosas de allí, como los colegios o los hospitales.')}
      ${P('Además hay <b>2 ciudades autónomas</b>, <b>Ceuta</b> y <b>Melilla</b>. Están en África, al otro lado del mar.')}`},
    {h:'Cada pieza tiene su nombre', html:`${mapaSVG('espana',{nivel:'grupo',numeros:true,alto:420})}${listaCom}`},
    {h:'Las capitales', html:`${palabra('Capital','la ciudad donde está el gobierno. España tiene su capital, Madrid, y cada comunidad tiene también la suya.')}
      ${lista(['🍊 Comunidad Valenciana → <b>Valencia</b>','💃 Andalucía → <b>Sevilla</b>','⛪ Cataluña → <b>Barcelona</b>','🌧️ Galicia → <b>Santiago de Compostela</b>','⛰️ Aragón → <b>Zaragoza</b>','👑 Comunidad de Madrid → <b>Madrid</b>'])}`},
    {h:'¿Dónde está cada una?', html:`${lista([
      '🏰 La más grande es <b>Castilla y León</b>. Una de las más pequeñas es <b>La Rioja</b>.',
      '👑 <b>Madrid</b> está justo en el <b>centro</b>.',
      '☀️ <b>Andalucía</b> está <b>abajo</b>, en el sur.',
      '🌧️ <b>Galicia</b> está en la esquina de <b>arriba a la izquierda</b>.',
      '⛪ <b>Cataluña</b> está <b>arriba a la derecha</b>.',
      '🐖 <b>Extremadura</b> está al lado de Portugal.',
      '🍋 La <b>Región de Murcia</b> está justo debajo de nuestra comunidad.',
      '🏝️ Dos comunidades son <b>islas</b>: las <b>Islas Baleares</b> (en el Mediterráneo) y las <b>Islas Canarias</b> (en el Atlántico).'])}`}
  ],
  preguntas:[
    {v:[o('¿Cuántas comunidades autónomas tiene España?',['17','5','100'],'17'),
        v('España se divide en comunidades autónomas.',true),
        HU('Completa.','España es como un ___ de 17 piezas: las ___ autónomas.',['puzle','comunidades'],['puzle','comunidades','castillo','ciudades'])]},
    {v:[MP('Toca Andalucía, la comunidad del sur.','and','grupo'), MP('Toca Galicia, en la esquina de arriba a la izquierda.','gal','grupo'), MP('Toca Cataluña, arriba a la derecha.','cat','grupo')]},
    {v:[MP('Toca Castilla y León, la comunidad más grande.','cyl','grupo'), MP('Toca la Comunidad de Madrid, en el centro.','mad','grupo'), MP('Toca Extremadura, al lado de Portugal.','ext','grupo')]},
    {v:[o('¿Qué es la capital de una comunidad?',['La ciudad donde está su gobierno','El pueblo más pequeño que hay en ella','El pueblo que tiene más árboles y flores'],'La ciudad donde está su gobierno'),
        o('¿Cuál es la comunidad más grande?',['Castilla y León','Comunidad de Madrid','Islas Baleares'],'Castilla y León'),
        v('Castilla y León es la comunidad más pequeña.',false,'Es la más grande.')]},
    {v:[o('¿Cuáles son las dos ciudades autónomas?',['Ceuta y Melilla','Madrid y Valencia','Sevilla y Zaragoza'],'Ceuta y Melilla'),
        v('Ceuta y Melilla están en África.',true),
        T('¿Cuáles son ciudades autónomas?',['Ceuta','Melilla','Madrid','Sevilla'],['Ceuta','Melilla'])]},
    {v:[PA('Une cada comunidad con su capital.',[['Comunidad Valenciana','Valencia'],['Andalucía','Sevilla'],['Cataluña','Barcelona']]),
        PA('Une cada comunidad con su capital.',[['Galicia','Santiago de Compostela'],['Aragón','Zaragoza'],['Comunidad Valenciana','Valencia']]),
        o('¿Cuál es la capital de Andalucía?',['Sevilla','Zaragoza','Barcelona'],'Sevilla')]},
    {v:[CA('¿En qué agua están estas islas?',['Mar Mediterráneo','Océano Atlántico'],[['Islas Baleares',0],['Mallorca',0],['Islas Canarias',1],['Tenerife',1]]),
        MP('Toca la comunidad de islas que está en el Mediterráneo.','bal','grupo'),
        o('¿Qué dos comunidades son islas?',['Baleares y Canarias','Galicia y Asturias','Madrid y Castilla y León'],'Baleares y Canarias')]},
    {v:[o('¿Qué comunidad está en el centro de España?',['Madrid','Galicia','Canarias'],'Madrid'),
        v('Andalucía está en el norte de España.',false,'Está abajo, en el sur.'),
        PA('Une cada comunidad con su sitio en el mapa.',[['Galicia','Arriba a la izquierda'],['Andalucía','Abajo'],['Madrid','En el centro'],['Cataluña','Arriba a la derecha']])]},
    {v:[ER(HER,['España tiene 17 comunidades autónomas.','Cada comunidad tiene su capital.','Ceuta y Melilla están en América.','Madrid está en el centro.'],2,'Ceuta y Melilla están en África.'),
        ER(HER,['Andalucía está en el sur.','Galicia está en el norte.','Canarias está en el mar Mediterráneo.','Castilla y León es la más grande.'],2,'Canarias está en el océano Atlántico.'),
        MP('Toca la Región de Murcia, justo debajo de nuestra comunidad.','mur','grupo')]},
    {v:[v('Las comunidades no tienen capital.',false,'Cada comunidad tiene su capital, donde está su gobierno.'),
        o('¿Qué decide el gobierno de una comunidad?',['Cosas como colegios y hospitales','Si mañana va a llover o hará sol','Qué cuentos leemos antes de dormir'],'Cosas como colegios y hospitales'),
        ord('Ordena de arriba abajo en el mapa.',['Galicia','Madrid','Andalucía'])]}
  ]
});

/* ===================== SESIÓN 3: NUESTRA COMUNIDAD ===================== */
const casa=`<div style="max-width:380px;margin:10px auto;border:4px solid #c0392b;border-radius:18px;padding:8px;font-size:19px;text-align:center;background:#fff8ec">
  <b>🏠 La casa = la comunidad</b><div style="display:flex;gap:6px;margin-top:6px">
  <div style="flex:1;background:#f6c26b;border-radius:10px;padding:8px 2px">🛏️<br>Castellón</div><div style="flex:1;background:#9adbc8;border-radius:10px;padding:8px 2px">🛋️<br>Valencia</div><div style="flex:1;background:#c7a8e6;border-radius:10px;padding:8px 2px">🍳<br>Alicante</div></div>
  <div style="font-size:16px;margin-top:4px">Las habitaciones = las provincias</div></div>`;
window.TEMAS.push({
  id:'sociales-espana-c3', para:'6', emoji:'🍊', asignatura:'Ciencias sociales', titulo:'Nuestra comunidad y sus provincias',
  serie:SERIE(3),
  libro:[
    {h:'La Comunidad Valenciana', html:`${mapaSVG('espana',{zona:['val','mur','cat','ara','clm'],nivel:'grupo',nombres:true,capCom:['val'],alto:380})}
      ${P('Nosotros vivimos en la <b>Comunidad Valenciana</b>. Está al <b>este</b> de España, junto al <b>mar Mediterráneo</b>. Su capital es <b>Valencia</b>.')}
      ${P('Tiene vecinos: al norte, <b>Cataluña</b>; al sur, la <b>Región de Murcia</b>; y al oeste, Aragón y Castilla-La Mancha.')}`},
    {h:'¿Qué es una provincia?', html:`${palabra('Provincia','un trozo de una comunidad. Las comunidades se dividen en provincias, y cada provincia tiene su capital.')}
      ${P('Es como una casa: la casa es la comunidad y las <b>habitaciones</b> son las provincias. Nuestra comunidad tiene <b>3 provincias</b>:')}${casa}
      ${P('En toda España hay <b>50 provincias</b>. Algunas comunidades tienen una sola provincia, como Madrid o Murcia.')}`},
    {h:'Castellón, Valencia y Alicante', html:`${mapaSVG('espana',{zona:['val'],nivel:'prov',nombres:true,capitales:true,alto:400})}
      ${lista(['⬆️ Arriba, al norte: <b>Castellón</b>. Su capital es <b>Castellón de la Plana</b>.','↔️ En medio: <b>Valencia</b>. Su capital es <b>Valencia</b>.','⬇️ Abajo, al sur: <b>Alicante</b>. Su capital es <b>Alicante</b>.'])}
      ${P('El punto rojo 🔴 marca la capital de cada provincia.')}`},
    {h:'Cosas de nuestra tierra', html:`${lista([
      '🍊 Hay muchos campos de <b>naranjos</b>, los árboles de las naranjas.',
      '🥘 En la <b>Albufera</b>, junto a Valencia, se cultiva el <b>arroz</b> de la <b>paella</b>.',
      '🎉 Cada capital tiene su gran fiesta: la <b>Magdalena</b> en Castellón, las <b>Fallas</b> en Valencia y las <b>Hogueras</b> en Alicante.',
      '🗣️ Hablamos dos lenguas: <b>castellano</b> y <b>valenciano</b>.',
      '🏖️ Tenemos muchísimas playas en el Mediterráneo.'])}`}
  ],
  preguntas:[
    {v:[MP('Toca la provincia de Castellón.','12','prov',['val']), MP('Toca la provincia de Valencia.','46','prov',['val']), MP('Toca la provincia de Alicante.','03','prov',['val'])]},
    {v:[o('¿Cuántas provincias tiene la Comunidad Valenciana?',['3','10','1'],'3'),
        v('La Comunidad Valenciana tiene tres provincias.',true),
        ord('Ordena de arriba abajo (de norte a sur).',['Castellón','Valencia','Alicante'])]},
    {v:[o('¿Qué es una provincia?',['Un trozo de una comunidad','Un barco grande que cruza el mar','Una fruta muy dulce y redonda'],'Un trozo de una comunidad'),
        HU('Completa.','Si la comunidad es una casa, las ___ son sus ___.',['provincias','habitaciones'],['provincias','habitaciones','ventanas','calles']),
        ord('Ordena de más grande a más pequeño.',['España','Comunidad Valenciana','Provincia de Castellón'])]},
    {v:[o('¿Cuál es la capital de la Comunidad Valenciana?',['Valencia','Alicante','Castellón de la Plana'],'Valencia'),
        PA('Une cada provincia con su capital.',[['Castellón','Castellón de la Plana'],['Valencia','Valencia'],['Alicante','Alicante']]),
        E('La capital de la provincia de Castellón es Castellón de la ___.',['Plana'])]},
    {v:[PA('Une cada fiesta con su ciudad.',[['Fallas','Valencia'],['Magdalena','Castellón'],['Hogueras','Alicante']]),
        o('¿En qué ciudad se celebran las Fallas?',['Valencia','Alicante','Castellón'],'Valencia'),
        v('La Magdalena es la fiesta de Alicante.',false,'La Magdalena es la fiesta de Castellón.')]},
    {v:[o('¿Qué mar tenemos en nuestra comunidad?',['El Mediterráneo','El mar Cantábrico','El océano Atlántico'],'El Mediterráneo'),
        v('La Comunidad Valenciana está al oeste de España.',false,'Está al este, junto al mar.'),
        MP('Toca la comunidad donde vivimos.','val','grupo')]},
    {v:[o('¿Qué lenguas hablamos en nuestra comunidad?',['Castellano y valenciano','Inglés, francés y alemán','Portugués e italiano'],'Castellano y valenciano'),
        T('¿Qué cosas son típicas de nuestra comunidad?',['Naranjas','Paella','Fallas','Nieve todo el año'],['Naranjas','Paella','Fallas']),
        HU('Completa.','La ___ se hace con el arroz que se cultiva en la ___.',['paella','Albufera'],['paella','Albufera','tortilla','montaña'])]},
    {v:[o('¿Qué comunidad está al sur de la nuestra?',['Murcia','Cataluña','Galicia'],'Murcia'),
        o('¿Qué comunidad está al norte de la nuestra?',['Cataluña','Murcia','Andalucía'],'Cataluña'),
        MP('Toca la Región de Murcia, al sur de nuestra comunidad.','mur','grupo',['val','mur','cat','ara','clm'])]},
    {v:[ER(HER,['Vivimos en la Comunidad Valenciana.','Su capital es Valencia.','Tiene diez provincias.','Está junto al mar Mediterráneo.'],2,'Tiene tres provincias.'),
        ER(HER,['Castellón está al norte de la comunidad.','Valencia está en medio.','Alicante está al norte.','Las tres provincias tienen playa.'],2,'Alicante está al sur.'),
        ER(HER,['En Valencia se celebran las Fallas.','La paella se hace con arroz.','En Castellón celebran la Magdalena.','Las naranjas crecen en los pinos.'],3,'Las naranjas crecen en los naranjos.')]},
    {v:[o('¿Cuántas provincias hay en toda España?',['50','3','1000'],'50'),
        v('Hay comunidades que tienen una sola provincia, como Madrid.',true),
        CA('¿Es una comunidad o una provincia?',['Comunidad','Provincia'],[['Comunidad Valenciana',0],['Andalucía',0],['Galicia',0],['Castellón',1],['Alicante',1]])]}
  ]
});

/* ===================== SESIÓN 4: UN VIAJE POR ESPAÑA ===================== */
const parada=(g,txt)=>`<div style="display:flex;gap:10px;align-items:flex-start;margin:8px 0;font-size:19px;line-height:1.4"><span style="flex:none;width:18px;height:18px;margin-top:6px;border-radius:50%;background:${M.grupos[g].color};border:2px solid #8a7a5c"></span><span><b>${M.grupos[g].n}</b>: ${txt}</span></div>`;
window.TEMAS.push({
  id:'sociales-espana-c4', para:'6', emoji:'🚂', asignatura:'Ciencias sociales', titulo:'Un viaje por España',
  serie:SERIE(4),
  libro:[
    {h:'Por el norte', html:`${mapaSVG('espana',{zona:['gal','ast','can','pvs','nav','ara','cat'],nivel:'grupo',nombres:true,alto:300})}
      ${parada('gal','llueve mucho y por eso todo es muy <b>verde</b>. Mucha gente camina el <b>Camino de Santiago</b> hasta Santiago de Compostela.')}
      ${parada('ast','montañas altísimas y prados con <b>vacas</b>.')}
      ${parada('can','en la <b>cueva de Altamira</b> hay <b>pinturas de bisontes</b> que hicieron personas hace muchísimo tiempo.')}
      ${parada('pvs','en Bilbao está el <b>Museo Guggenheim</b>, un edificio brillante como el metal.')}
      ${parada('nav','en julio se celebran los <b>Sanfermines</b>.')}
      ${parada('ara','tiene los <b>Pirineos</b>, unas montañas donde nieva mucho en invierno. En Zaragoza está la <b>Basílica del Pilar</b>.')}
      ${parada('cat','en Barcelona está la <b>Sagrada Familia</b>, una iglesia enorme del arquitecto Gaudí.')}`},
    {h:'Por el centro', html:`${mapaSVG('espana',{zona:['cyl','mad','clm','ext'],nivel:'grupo',nombres:true,alto:320})}
      ${parada('cyl','hay tantísimos <b>castillos</b> que de ahí viene su nombre. En Segovia, los romanos construyeron un <b>acueducto</b> para llevar agua.')}
      ${parada('mad','la capital de España, con el <b>Palacio Real</b> y el <b>Museo del Prado</b>, lleno de cuadros famosos.')}
      ${parada('clm','la tierra de los <b>molinos de viento</b> y de <b>Don Quijote</b>, que creía que los molinos eran gigantes. Allí se hace el <b>queso manchego</b>.')}
      ${parada('ext','hay muchísimas <b>cigüeñas</b>, y en Mérida hay un <b>teatro romano</b>.')}`},
    {h:'Por el sur y las islas', html:`${mapaSVG('espana',{zona:['and','mur','cnr','bal'],nivel:'grupo',nombres:true,alto:340})}
      ${parada('and','en Granada está la <b>Alhambra</b>, un palacio precioso. Hay muchísimos <b>olivos</b> y se baila <b>flamenco</b>.')}
      ${parada('mur','tiene una huerta con muchos <b>limones</b> y el <b>Mar Menor</b>.')}
      ${parada('cnr','las islas nacieron de <b>volcanes</b>. En Tenerife está el <b>Teide</b>, la <b>montaña más alta de España</b>.')}
      ${parada('bal','islas con playas preciosas. La más grande es <b>Mallorca</b>.')}`}
  ],
  preguntas:[
    {v:[MP('Toca Galicia, donde llueve mucho.','gal','grupo'), MP('Toca Cataluña, donde está la Sagrada Familia.','cat','grupo'), MP('Toca Andalucía, donde está la Alhambra.','and','grupo')]},
    {v:[MP('Toca Canarias, donde está el volcán Teide.','cnr','grupo'), MP('Toca Castilla-La Mancha, la tierra de los molinos de viento.','clm','grupo'), MP('Toca Castilla y León, la tierra de los castillos.','cyl','grupo')]},
    {v:[PA('Une cada cosa con su sitio.',[['Sagrada Familia','Barcelona'],['Alhambra','Granada'],['Teide','Canarias']]),
        PA('Une cada cosa con su comunidad.',[['Molinos de viento','Castilla-La Mancha'],['Castillos','Castilla y León'],['Sanfermines','Navarra']]),
        PA('Une cada museo o teatro con su ciudad.',[['Museo Guggenheim','Bilbao'],['Museo del Prado','Madrid'],['Teatro romano','Mérida']])]},
    {v:[o('¿Cuál es la montaña más alta de España?',['El Teide','El Pilar','El Prado'],'El Teide'),
        v('El Teide es un volcán.',true),
        HU('Completa.','Las Islas Canarias nacieron de ___. El más alto es el ___.',['volcanes','Teide'],['volcanes','Teide','ríos','Pilar'])]},
    {v:[o('¿Por qué Galicia es tan verde?',['Porque llueve mucho','Porque la pintan','Porque no hay sol nunca'],'Porque llueve mucho'),
        v('En Galicia casi nunca llueve.',false,'Llueve mucho: por eso es tan verde.'),
        o('¿Adónde lleva el Camino de Santiago?',['A Santiago de Compostela','A Santa Cruz de Tenerife','A San Sebastián'],'A Santiago de Compostela')]},
    {v:[o('¿Qué comunidad tiene muchísimos castillos?',['Castilla y León','Islas Canarias','Región de Murcia'],'Castilla y León'),
        o('¿Qué construyeron los romanos en Segovia?',['Un acueducto','Un volcán','Una playa'],'Un acueducto'),
        T('¿Qué hay en Castilla-La Mancha?',['Molinos de viento','Queso manchego','Volcanes','Playas'],['Molinos de viento','Queso manchego'])]},
    {v:[o('¿Qué hay en la cueva de Altamira?',['Pinturas muy antiguas','Un tren que va bajo tierra','Una piscina de agua caliente'],'Pinturas muy antiguas'),
        v('En la cueva de Altamira hay pinturas de bisontes hechas hace muchísimo tiempo.',true),
        ER(HER,['En Asturias hay montañas y vacas.','En Cantabria está la cueva de Altamira.','En Navarra se celebran los Sanfermines.','En Bilbao está la Alhambra.'],3,'La Alhambra está en Granada. En Bilbao está el Museo Guggenheim.')]},
    {v:[o('¿Qué baile es típico de Andalucía?',['El flamenco','La sardana','El vals'],'El flamenco'),
        o('¿Qué árboles hay muchísimo en Andalucía?',['Olivos','Pinos','Palmeras'],'Olivos'),
        v('La Alhambra está en Barcelona.',false,'Está en Granada, en Andalucía.')]},
    {v:[o('¿Cuál es la isla más grande de las Baleares?',['Mallorca','Tenerife','Canarias'],'Mallorca'),
        CA('¿En qué comunidad está?',['Andalucía','Cataluña'],[['Granada',0],['Sevilla',0],['Alhambra',0],['Barcelona',1],['Sagrada Familia',1]]),
        MP('Toca las Islas Baleares, donde está Mallorca.','bal','grupo')]},
    {v:[ER(HER,['Los molinos de viento están en Castilla-La Mancha.','El Teide está en Canarias.','La Sagrada Familia está en Madrid.','En Extremadura hay muchas cigüeñas.'],2,'La Sagrada Familia está en Barcelona.'),
        ER(HER,['En Aragón están los Pirineos.','En Zaragoza está la Basílica del Pilar.','En los Pirineos nunca nieva.','Galicia es muy verde.'],2,'En los Pirineos nieva mucho en invierno.'),
        ord('Ordena de arriba abajo en el mapa.',['Asturias','Madrid','Andalucía','Canarias'])]}
  ]
});
})();
