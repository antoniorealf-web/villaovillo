"use strict";
// Tema de la Biblioteca para Berta (grupo 9, 4º de primaria): ESPAÑA, COMUNIDADES Y PROVINCIAS. En castellano.
// Hecho el 17 dic 2026 a petición de Antonio (lo dan en clase; examen después de Navidad; sin material del cole).
// Nueve sesiones en serie (serie.parte 'Sesión'): la 1 (las comunidades) va sola (serie.solo) y, aprendida, se abren
// las de las zonas de dos en dos; la 9 (repaso final) espera a que estén aprendidas todas (serie.espera) y pide 3 rondas.
// Mapas: mapaSVG('espana', …) (contenido/mapas/). Pregunta «toca en el mapa»: tipo 'mapa' (atajo MP).
window.TEMAS=window.TEMAS||[];
(function(){
const o=(q,opts,a,exp,vis)=>({t:'opcion',q,opts,a,exp,vis}), v=(q,a,exp,vis)=>({t:'vf',q,a,exp,vis}), ord=(q,items,exp)=>({t:'ordenar',q,items,exp});
const T=(q,opts,a,exp)=>({t:'todas',q,opts,a,exp}), PA=(q,pares,exp)=>({t:'parejas',q,pares,exp}), ER=(q,frases,mal,exp)=>({t:'error',q,frases,mal,exp}), CA=(q,cajas,items,exp)=>({t:'cajas',q,cajas,items,exp}), HU=(q,texto,a,banco,exp)=>({t:'huecos',q,texto,a,banco,exp});
const E=(q,a,exp)=>({t:'escribe',q,a:Array.isArray(a)?a:[a],exp});
const MP=(q,a,nivel,zona,exp)=>({t:'mapa',q,mapa:'espana',nivel,zona,a,exp});
const SERIE=(n,extra)=>Object.assign({id:'espana',titulo:'España: comunidades y provincias',parte:'Sesión',orden:n,abiertos:2,total:9},extra||{});
const M=window.MAPAS.espana;
const HER='¿Dónde se equivoca Hilo?';

// Los nombres van en castellano (decidido el 17 dic 2026)
const ALT={'15':'A Coruña','17':'Girona','25':'Lleida','32':'Ourense','20':'Gipuzkoa','48':'Bizkaia','01':'Araba','46':'València','12':'Castelló','03':'Alacant'}; // nombre oficial o en la otra lengua, entre paréntesis en el libro
const td='padding:6px 8px;border-bottom:1px solid #e5d9bf';
const tabla=g=>{ const G=M.grupos[g]; return `<table style="width:100%;border-collapse:collapse;font-size:18px;margin:6px 0"><tr><th style="${td};text-align:left">Provincia</th><th style="${td};text-align:left">Su capital</th></tr>${G.p.map(p=>M.prov[p]).sort((a,b)=>a.n.localeCompare(b.n,'es')).map(P=>{ const id=Object.keys(M.prov).find(k=>M.prov[k]===P); return `<tr><td style="${td}"><b>${P.n}</b>${ALT[id]?` <span style="color:#7a6a50;font-size:15px">(${ALT[id]})</span>`:''}</td><td style="${td}">🔴 ${P.cap[0]}</td></tr>`; }).join('')}</table>`; };
const leyenda='<p style="font-size:15px;text-align:center;color:#6b5b40;margin:0">🔴 capital de provincia · ⭐ capital de la comunidad</p>';
const mapa=(zona,extra)=>mapaSVG('espana',Object.assign({zona,nivel:'prov',nombres:true,capitales:true,capCom:true,alto:340},extra||{}));
const caja=(c,t)=>`<div style="background:${c};border-radius:14px;padding:8px 12px;margin:8px 0;font-size:18px">${t}</div>`;
const rasgos=l=>`<ul style="font-size:18px;line-height:1.45;padding-left:22px;margin:6px 0">${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
// Una página por comunidad: mapa, capital, provincias y cómo es
const ficha=(g,intro,lista,extra)=>({h:M.grupos[g].n, html:`${mapa([g],extra)}${leyenda}<p style="font-size:19px">${intro}</p>${M.grupos[g].p.length>1?tabla(g):''}${rasgos(lista)}`});

/* ===================== SESIÓN 1: LAS COMUNIDADES ===================== */
const TODAS=Object.keys(M.grupos);
const nested=`<div style="max-width:420px;margin:10px auto;font-size:18px;text-align:center">
  <div style="border:3px solid #e4574f;border-radius:16px;padding:6px"><b>🇪🇸 España</b>
  <div style="border:3px solid #4a8fdc;border-radius:14px;padding:6px;margin-top:4px"><b>Comunidad autónoma</b> <span style="font-size:15px">(Comunidad Valenciana)</span>
  <div style="border:3px solid #5cb85c;border-radius:12px;padding:6px;margin-top:4px"><b>Provincia</b> <span style="font-size:15px">(Castellón)</span>
  <div style="border:3px solid #f29b38;border-radius:10px;padding:6px;margin-top:4px"><b>Municipio</b> <span style="font-size:15px">(un pueblo o una ciudad: Castellón de la Plana)</span></div></div></div></div></div>`;
const listaComunidades=`<table style="width:100%;border-collapse:collapse;font-size:17px">${TODAS.map((g,i)=>`<tr><td style="${td};width:34px;text-align:center"><span style="display:inline-block;width:26px;height:26px;line-height:26px;border-radius:50%;background:${M.grupos[g].color};font-weight:800">${i+1}</span></td><td style="${td}"><b>${M.grupos[g].n}</b></td><td style="${td}">${M.grupos[g].capitales.length?'⭐ '+M.grupos[g].capitales.map(c=>c[0]).join(' y '):'(ciudad autónoma)'}</td></tr>`).join('')}</table>`;

window.TEMAS.push({
  id:'sociales-espana-1', para:'9', emoji:'🗺️', asignatura:'Ciencias sociales', titulo:'Las comunidades autónomas',
  serie:SERIE(1,{solo:true}), rondas:2,
  libro:[
    {h:'España por dentro', html:`<p>España es un país muy grande. Para organizarlo mejor, se divide en <b>17 comunidades autónomas</b> y <b>2 ciudades autónomas</b>: <b>Ceuta</b> y <b>Melilla</b>.</p>
      <p>Cada comunidad tiene <b>su propio gobierno y su parlamento</b>, que deciden muchas cosas de allí, como los colegios o los hospitales.</p>
      <p>Las comunidades se dividen en <b>provincias</b>. En toda España hay <b>50 provincias</b>, y cada una tiene su <b>capital</b>. Y las provincias se dividen en <b>municipios</b>: los pueblos y las ciudades.</p>${nested}`},
    {h:'El mapa de las comunidades', html:`${mapaSVG('espana',{nivel:'grupo',numeros:true,alto:500})}<p style="font-size:16px;text-align:center;margin:2px 0 6px">Las islas Canarias están más lejos, al lado de África: en el mapa salen dentro de un recuadro, abajo a la izquierda.</p>${listaComunidades}`},
    {h:'Las capitales', html:`${mapaSVG('espana',{nivel:'grupo',capCom:true,alto:500})}<p style="font-size:19px">La estrella ⭐ marca la <b>capital de cada comunidad</b>. <b>Madrid</b> es la capital de España y también de la Comunidad de Madrid.</p>
      ${caja('#fff3c4','<b>¡Ojo con estas!</b><br>⭐ <b>Santiago de Compostela</b> es la capital de Galicia, pero <b>no</b> es capital de provincia.<br>⭐ <b>Mérida</b> es la capital de Extremadura, pero <b>no</b> es capital de provincia.<br>⭐ La capital del País Vasco es <b>Vitoria</b>, no Bilbao.<br>⭐ <b>Canarias</b> tiene dos capitales: Santa Cruz de Tenerife y Las Palmas de Gran Canaria.')}`},
    {h:'Mares, islas y vecinos', html:`<p>España está rodeada de agua por casi todas partes:</p>${rasgos(['🌊 Al norte, el <b>mar Cantábrico</b>.','🌊 Al este y al sur, el <b>mar Mediterráneo</b>.','🌊 Al oeste y al suroeste, el <b>océano Atlántico</b>.'])}
      <p>Tiene dos grupos de islas: las <b>Islas Baleares</b>, en el Mediterráneo, y las <b>Islas Canarias</b>, en el Atlántico, cerca de África.</p>
      <p>Sus vecinos son <b>Portugal</b> (al oeste), <b>Francia</b> y <b>Andorra</b> (al norte). Ceuta y Melilla están en el norte de África, junto a <b>Marruecos</b>.</p>`},
    {h:'Grandes, pequeñas y de una sola provincia', html:`${rasgos(['🏆 La comunidad <b>más grande</b> es <b>Castilla y León</b>, que además es la que más provincias tiene: <b>9</b>.','👨‍👩‍👧 La que tiene <b>más habitantes</b> es <b>Andalucía</b>, con <b>8</b> provincias.'])}
      ${caja('#e3f2e1','<b>Siete comunidades tienen una sola provincia:</b> Asturias, Cantabria, Navarra, La Rioja, Madrid, Murcia y las Islas Baleares. En ellas, la capital de la comunidad y la de la provincia es la misma ciudad.')}
      <p style="font-size:18px">🗣️ En toda España se habla <b>castellano</b>. Algunas comunidades tienen también otra lengua: <b>catalán</b> (Cataluña e Islas Baleares), <b>valenciano</b> (Comunidad Valenciana), <b>gallego</b> (Galicia) y <b>euskera</b> (País Vasco y parte de Navarra).</p>
      <p style="font-size:14px;color:#7a6a50">Los mapas están hechos con datos del Instituto Geográfico Nacional.</p>`}
  ],
  preguntas:[
    {v:[o('¿Cuántas comunidades autónomas tiene España?',['17','19','50','15'],'17','Además hay 2 ciudades autónomas: Ceuta y Melilla.'),
        v('España tiene 17 provincias.',false,'Tiene 17 comunidades autónomas y 50 provincias.'),
        o('¿Cuántas provincias hay en España?',['50','17','52','40'],'50')]},
    {v:[o('¿Cuáles son las dos ciudades autónomas?',['Ceuta y Melilla','Palma y Ceuta','Melilla y Cádiz','Ceuta y Almería'],'Ceuta y Melilla'),
        v('Ceuta y Melilla están en el norte de África.',true),
        T('¿Cuáles son ciudades autónomas?',['Ceuta','Melilla','Murcia','Cádiz','Palma'],['Ceuta','Melilla'])]},
    {v:[MP('Toca la Comunidad Valenciana.','val','grupo'), MP('Toca Andalucía.','and','grupo'), MP('Toca Galicia.','gal','grupo')]},
    {v:[MP('Toca Castilla y León, la comunidad más grande.','cyl','grupo'), MP('Toca Aragón.','ara','grupo'), MP('Toca Extremadura.','ext','grupo')]},
    {v:[MP('Toca la Comunidad de Madrid.','mad','grupo'), MP('Toca Cataluña.','cat','grupo'), MP('Toca Canarias.','cnr','grupo')]},
    {v:[PA('Une cada comunidad con su capital.',[['Galicia','Santiago de Compostela'],['Andalucía','Sevilla'],['Cataluña','Barcelona'],['Aragón','Zaragoza']]),
        PA('Une cada comunidad con su capital.',[['Extremadura','Mérida'],['Castilla-La Mancha','Toledo'],['País Vasco','Vitoria'],['Castilla y León','Valladolid']]),
        PA('Une cada comunidad con su capital.',[['Comunidad Valenciana','Valencia'],['Navarra','Pamplona'],['Asturias','Oviedo'],['Cantabria','Santander']])]},
    {v:[o('¿Cuál es la capital de Extremadura?',['Mérida','Badajoz','Cáceres','Plasencia'],'Mérida','Mérida es la capital de Extremadura, aunque no es capital de provincia.'),
        o('¿Cuál es la capital del País Vasco?',['Vitoria','Bilbao','San Sebastián','Pamplona'],'Vitoria'),
        o('¿Cuál es la capital de Castilla-La Mancha?',['Toledo','Ciudad Real','Albacete','Cuenca'],'Toledo')]},
    {v:[CA('¿Tiene una sola provincia o varias?',['Una sola','Varias'],[['Murcia',0],['La Rioja',0],['Asturias',0],['Cantabria',0],['Galicia',1],['Aragón',1],['Andalucía',1]]),
        CA('¿Tiene una sola provincia o varias?',['Una sola','Varias'],[['Navarra',0],['Madrid',0],['Islas Baleares',0],['Cataluña',1],['Extremadura',1],['País Vasco',1],['Canarias',1]]),
        T('¿Qué comunidades tienen una sola provincia?',['Navarra','Murcia','Cantabria','Galicia','Aragón','Extremadura'],['Navarra','Murcia','Cantabria'])]},
    {v:[CA('¿Qué agua tienen cerca?',['Mar Mediterráneo','Océano Atlántico'],[['Islas Baleares',0],['Islas Canarias',1],['Costa de Valencia',0],['Costa de Huelva',1],['Costa de Galicia',1],['Costa de Barcelona',0]]),
        v('Las islas Canarias están en el mar Mediterráneo.',false,'Están en el océano Atlántico, cerca de África.'),
        o('¿Qué mar baña el norte de España?',['El mar Cantábrico','El mar Mediterráneo','El mar Rojo','El mar del Norte'],'El mar Cantábrico')]},
    {v:[ord('Ordena de más grande a más pequeño.',['España','Comunidad autónoma','Provincia','Municipio']),
        ER(HER,['España tiene 17 comunidades autónomas.','Cada comunidad tiene su propio gobierno.','Las comunidades se dividen en provincias.','En total hay 30 provincias.'],3,'Hay 50 provincias.'),
        v('Madrid es la capital de España y también de la Comunidad de Madrid.',true)]}
  ]
});

/* ===================== SESIÓN 2: NUESTRA ZONA ===================== */
const Z2=['val','mur'];
window.TEMAS.push({
  id:'sociales-espana-2', para:'9', emoji:'🍊', asignatura:'Ciencias sociales', titulo:'Comunidad Valenciana y Murcia',
  serie:SERIE(2), rondas:2,
  libro:[
    ficha('val','Es nuestra comunidad. Su capital es <b>Valencia</b> y tiene <b>3 provincias</b>, de norte a sur: <b>Castellón</b>, <b>Valencia</b> y <b>Alicante</b>.',[
      '🏖️ Tiene una costa larguísima en el <b>mar Mediterráneo</b>: la <b>Costa del Azahar</b> en Castellón y la <b>Costa Blanca</b> en Alicante.',
      '🍊 Es tierra de <b>huerta</b> y de <b>naranjas</b>. En la Albufera de Valencia se cultiva <b>arroz</b>, con el que se hace la <b>paella</b>.',
      '🎉 Cada capital tiene su gran fiesta: la <b>Magdalena</b> en Castellón, las <b>Fallas</b> en Valencia y las <b>Hogueras de San Juan</b> en Alicante.',
      '🗣️ Se hablan dos lenguas: <b>castellano</b> y <b>valenciano</b>.',
      '🏞️ Ríos: el <b>Turia</b> pasa por Valencia y el <b>Júcar</b> llega al mar en Cullera.']),
    ficha('mur','La <b>Región de Murcia</b> tiene <b>una sola provincia</b>, y su capital es <b>Murcia</b>.',[
      '🌊 Su costa se llama <b>Costa Cálida</b>. Allí está el <b>Mar Menor</b>, una <b>laguna de agua salada</b> separada del Mediterráneo por una franja de arena.',
      '🏞️ El río <b>Segura</b> pasa por la ciudad de Murcia.',
      '🍋 Tiene una <b>huerta</b> muy famosa: limones, pimientos, lechugas…',
      '⚓ <b>Cartagena</b> es una ciudad con un puerto muy antiguo y un teatro romano.',
      '☀️ El clima es <b>seco y caluroso</b>: llueve poco.']),
    {h:'De norte a sur', html:`${mapa(Z2,{alto:380})}<p style="font-size:19px">Si bajamos por la costa desde el norte, nos encontramos: <b>Castellón → Valencia → Alicante → Murcia</b>.</p>
      ${caja('#fff3c4','La capital de la provincia de Castellón se llama <b>Castellón de la Plana</b>.')}`}
  ],
  preguntas:[
    {v:[MP('Toca la provincia de Castellón.','12','prov',Z2), MP('Toca la provincia de Alicante.','03','prov',Z2), MP('Toca la Región de Murcia.','30','prov',Z2)]},
    {v:[MP('Toca la provincia de Valencia.','46','prov',Z2), MP('Toca la provincia que está más al norte.','12','prov',Z2), MP('Toca la provincia valenciana que está más al sur.','03','prov',Z2)]},
    {v:[ord('Ordena de norte a sur.',['Castellón','Valencia','Alicante','Murcia']), ord('Ordena las provincias valencianas de norte a sur.',['Castellón','Valencia','Alicante']), ord('Ordena estas ciudades de norte a sur.',['Castellón de la Plana','Valencia','Alicante','Murcia'])]},
    {v:[o('¿Cuántas provincias tiene la Comunidad Valenciana?',['3','2','4','5'],'3'),
        o('¿Cuál es la capital de la Comunidad Valenciana?',['Valencia','Castellón de la Plana','Alicante','Elche'],'Valencia'),
        v('La Región de Murcia tiene tres provincias.',false,'Tiene una sola provincia.')]},
    {v:[E('La capital de la provincia de Castellón es Castellón de la ___.',['Plana']),
        v('La capital de la provincia de Castellón es Castellón de la Plana.',true),
        o('¿Cómo se llama la capital de la provincia de Castellón?',['Castellón de la Plana','Castellón del río Turia','Castellón de la Costa','Castellón del Azahar'],'Castellón de la Plana')]},
    {v:[PA('Une cada fiesta con su ciudad.',[['Fallas','Valencia'],['Magdalena','Castellón'],['Hogueras de San Juan','Alicante']]),
        o('¿En qué ciudad se celebran las Fallas?',['Valencia','Alicante','Castellón','Murcia'],'Valencia'),
        o('¿Cuál es la gran fiesta de Alicante?',['Las Hogueras de San Juan','Las Fallas de San José','La Magdalena','La Feria de Abril de Sevilla'],'Las Hogueras de San Juan')]},
    {v:[o('¿Qué es el Mar Menor?',['Una laguna de agua salada','Un río muy largo de Murcia','Una montaña junto al mar','Un puerto de Valencia'],'Una laguna de agua salada'),
        v('El Mar Menor es una laguna de agua dulce.',false,'Es de agua salada.'),
        ER(HER,['La Región de Murcia tiene una sola provincia.','Su capital es Murcia.','El río Segura pasa por Murcia.','El Mar Menor está en Alicante.'],3,'El Mar Menor está en la Región de Murcia.')]},
    {v:[T('¿Qué es verdad de la Comunidad Valenciana?',['Tiene costa en el Mediterráneo','Se hablan castellano y valenciano','Tiene tres provincias','No tiene playas','Su capital es Alicante'],['Tiene costa en el Mediterráneo','Se hablan castellano y valenciano','Tiene tres provincias']),
        o('¿Qué dos lenguas se hablan en la Comunidad Valenciana?',['Castellano y valenciano','Castellano y gallego','Castellano y euskera','Valenciano y gallego'],'Castellano y valenciano'),
        HU('Completa.','En la Albufera de Valencia se cultiva el ___, con el que se hace la ___.',['arroz','paella'],['arroz','paella','trigo','fabada'])]},
    {v:[o('¿Qué río pasa por la ciudad de Murcia?',['El Segura','El Turia','El Júcar','El Guadiana'],'El Segura'),
        o('¿Qué río pasa por la ciudad de Valencia?',['El Turia','El Segura','El Duero','El Tajo'],'El Turia'),
        v('El río Segura pasa por la ciudad de Murcia.',true)]},
    {v:[PA('Une cada costa con su provincia.',[['Costa del Azahar','Castellón'],['Costa Blanca','Alicante'],['Costa Cálida','Murcia']]),
        o('¿Cómo se llama la costa de Alicante?',['Costa Blanca','Costa Brava','Costa del Sol','Costa Verde'],'Costa Blanca'),
        o('¿Cómo se llama la costa de Castellón?',['Costa del Azahar','Costa de la Luz','Costa Blanca','Costa Cálida'],'Costa del Azahar')]}
  ]
});

/* ===================== SESIÓN 3: CATALUÑA Y ARAGÓN ===================== */
const Z3=['cat','ara'];
window.TEMAS.push({
  id:'sociales-espana-3', para:'9', emoji:'⛰️', asignatura:'Ciencias sociales', titulo:'Cataluña y Aragón',
  serie:SERIE(3), rondas:2,
  libro:[
    ficha('cat','Su capital es <b>Barcelona</b> y tiene <b>4 provincias</b>: <b>Barcelona</b>, <b>Gerona</b>, <b>Lérida</b> y <b>Tarragona</b>.',[
      '⛰️ Al norte están los <b>Pirineos</b>, unas montañas muy altas que hacen frontera con Francia.',
      '🏖️ Su costa en el Mediterráneo tiene nombre: la <b>Costa Brava</b> en Gerona y la <b>Costa Dorada</b> en Tarragona. <b>Lérida</b> es la única provincia catalana <b>sin mar</b>.',
      '⛪ <b>Barcelona</b> es una ciudad enorme con un gran puerto. Allí está la <b>Sagrada Familia</b>, una iglesia diseñada por el arquitecto <b>Gaudí</b>.',
      '🐦 En Tarragona, el río Ebro llega al mar y forma el <b>delta del Ebro</b>, con arrozales y muchas aves.',
      '🧍 Los <b>castellers</b> hacen <b>torres humanas</b>, subiéndose unos encima de otros.',
      '🗣️ Se hablan <b>castellano</b> y <b>catalán</b>.']),
    ficha('ara','Su capital es <b>Zaragoza</b> y tiene <b>3 provincias</b>, de norte a sur: <b>Huesca</b>, <b>Zaragoza</b> y <b>Teruel</b>.',[
      '🚫🌊 Aragón <b>no tiene mar</b>.',
      '🏔️ En los Pirineos de Huesca está el <b>Aneto</b>, el pico más alto de los Pirineos.',
      '🏞️ El río <b>Ebro</b> atraviesa Aragón y pasa por la ciudad de <b>Zaragoza</b>.',
      '⛪ En Zaragoza está la <b>Basílica del Pilar</b>, junto al Ebro.',
      '🦕 Teruel tiene edificios de arte mudéjar y <b>Dinópolis</b>, un parque con fósiles de dinosaurios.'])
  ],
  preguntas:[
    {v:[MP('Toca la provincia de Gerona.','17','prov',Z3), MP('Toca la provincia de Lérida.','25','prov',Z3), MP('Toca la provincia de Tarragona.','43','prov',Z3)]},
    {v:[MP('Toca la provincia de Huesca.','22','prov',Z3), MP('Toca la provincia de Teruel.','44','prov',Z3), MP('Toca la provincia de Zaragoza.','50','prov',Z3)]},
    {v:[ord('Ordena las provincias de Aragón de norte a sur.',['Huesca','Zaragoza','Teruel']), ord('Ordena estas provincias de norte a sur.',['Gerona','Barcelona','Tarragona']), ord('Ordena las capitales aragonesas de norte a sur.',['Huesca','Zaragoza','Teruel'])]},
    {v:[CA('¿De qué comunidad es cada provincia?',['Cataluña','Aragón'],[['Gerona',0],['Lérida',0],['Tarragona',0],['Barcelona',0],['Huesca',1],['Teruel',1],['Zaragoza',1]]),
        T('¿Qué provincias son de Cataluña?',['Gerona','Lérida','Tarragona','Huesca','Teruel'],['Gerona','Lérida','Tarragona']),
        T('¿Qué provincias son de Aragón?',['Huesca','Teruel','Zaragoza','Lérida','Soria'],['Huesca','Teruel','Zaragoza'])]},
    {v:[o('¿Cuál es la capital de Aragón?',['Zaragoza','Huesca','Teruel','Barcelona'],'Zaragoza'),
        o('¿Cuál es la capital de Cataluña?',['Barcelona','Gerona','Tarragona','Lérida'],'Barcelona'),
        v('La capital de Aragón es Huesca.',false,'Es Zaragoza.')]},
    {v:[o('¿Qué provincia catalana no tiene mar?',['Lérida','Gerona','Barcelona','Tarragona'],'Lérida'),
        v('Aragón tiene costa en el mar Mediterráneo.',false,'Aragón no tiene mar.'),
        v('Lérida es la única provincia catalana que no tiene mar.',true)]},
    {v:[o('¿Cómo se llama el pico más alto de los Pirineos?',['El Aneto','El Teide','El Moncayo','El Mulhacén'],'El Aneto'),
        E('El pico más alto de los Pirineos es el ___.',['Aneto']),
        o('¿En qué provincia está el Aneto?',['Huesca','Gerona','Teruel','Lérida'],'Huesca')]},
    {v:[PA('Une cada lugar con su provincia.',[['Sagrada Familia','Barcelona'],['Basílica del Pilar','Zaragoza'],['Dinópolis','Teruel'],['Delta del Ebro','Tarragona']]),
        o('¿En qué ciudad está la Basílica del Pilar?',['Zaragoza','Barcelona','Teruel','Huesca'],'Zaragoza'),
        o('¿Quién diseñó la Sagrada Familia?',['Gaudí','Picasso','Cervantes','Velázquez'],'Gaudí')]},
    {v:[ER(HER,['Aragón tiene tres provincias.','Su capital es Zaragoza.','El río Tajo pasa por Zaragoza.','Al norte están los Pirineos.'],2,'Por Zaragoza pasa el río Ebro.'),
        ER(HER,['Cataluña tiene cuatro provincias.','Su capital es Barcelona.','Se hablan castellano y catalán.','La Costa Brava está en Tarragona.'],3,'La Costa Brava está en Gerona.'),
        HU('Completa.','El río ___ pasa por Zaragoza y, al llegar al mar, forma el ___ del Ebro.',['Ebro','delta'],['Ebro','delta','Tajo','puerto'])]},
    {v:[o('¿Qué son los castellers?',['Torres humanas','Castillos de arena','Bailes con espadas','Barcos de pesca'],'Torres humanas'),
        o('¿En qué provincia está la Costa Brava?',['Gerona','Tarragona','Teruel','Lérida'],'Gerona'),
        CA('¿Tiene mar o no?',['Con mar','Sin mar'],[['Gerona',0],['Barcelona',0],['Tarragona',0],['Lérida',1],['Huesca',1],['Zaragoza',1],['Teruel',1]])]}
  ]
});

/* ===================== SESIÓN 4: EL NORTE ===================== */
const Z4=['gal','ast','can','pvs','nav','rio'];
window.TEMAS.push({
  id:'sociales-espana-4', para:'9', emoji:'🌧️', asignatura:'Ciencias sociales', titulo:'El norte',
  serie:SERIE(4), rondas:2,
  libro:[
    {h:'Seis comunidades en el norte', html:`${mapa(Z4,{alto:300})}${leyenda}<p style="font-size:19px">En el norte de España hay seis comunidades: <b>Galicia</b>, <b>Asturias</b>, <b>Cantabria</b>, el <b>País Vasco</b>, <b>Navarra</b> y <b>La Rioja</b>. De oeste a este por la costa: Galicia → Asturias → Cantabria → País Vasco.</p>
      ${caja('#fff3c4','Cuatro de ellas tienen <b>una sola provincia</b>: Asturias (capital <b>Oviedo</b>), Cantabria (<b>Santander</b>), Navarra (<b>Pamplona</b>) y La Rioja (<b>Logroño</b>).')}`},
    ficha('gal','Su capital es <b>Santiago de Compostela</b>, que <b>no</b> es capital de provincia. Tiene <b>4 provincias</b>: <b>La Coruña</b>, <b>Lugo</b>, <b>Orense</b> y <b>Pontevedra</b>.',[
      '🌊 Su costa da al <b>océano Atlántico</b> y al <b>mar Cantábrico</b>, y tiene <b>rías</b>: entradas del mar en la tierra. <b>Orense</b> es la única provincia gallega sin mar.',
      '🌧️ Llueve mucho, por eso el paisaje es <b>muy verde</b>.',
      '🚶 El <b>Camino de Santiago</b> lleva a la <b>catedral de Santiago</b>. Viene gente caminando desde muchos países.',
      '🗼 En La Coruña está la <b>Torre de Hércules</b>, un faro romano que todavía funciona.',
      '🐙 Se come <b>pulpo a la gallega</b>. Se hablan <b>castellano</b> y <b>gallego</b>.']),
    {h:'Asturias y Cantabria', html:`${mapa(['ast','can'],{alto:260})}${leyenda}${rasgos([
      '🏔️ Las dos tienen montañas muy altas: los <b>Picos de Europa</b>. Y las dos tienen costa en el <b>mar Cantábrico</b>.',
      '🐄 <b>Asturias</b>: capital <b>Oviedo</b>. Prados verdes, vacas, <b>sidra</b> (de manzana) y <b>fabada</b>, un guiso de alubias.',
      '🦬 <b>Cantabria</b>: capital <b>Santander</b>, junto a una gran bahía. En la <b>cueva de Altamira</b> hay <b>pinturas de bisontes</b> que hicieron personas de la Prehistoria, hace miles de años.'])}`},
    ficha('pvs','Su capital es <b>Vitoria</b> (en euskera, Gasteiz). Tiene <b>3 provincias</b>: <b>Álava</b> (capital Vitoria), <b>Vizcaya</b> (capital <b>Bilbao</b>) y <b>Guipúzcoa</b> (capital <b>San Sebastián</b>, que en euskera se llama Donostia).',[
      '🗣️ Se hablan <b>castellano</b> y <b>euskera</b>.',
      '🏛️ En <b>Bilbao</b> está el <b>Museo Guggenheim</b>, un edificio brillante cubierto de titanio.',
      '🏖️ En <b>San Sebastián</b> está la playa de <b>La Concha</b>.',
      '🌊 Vizcaya y Guipúzcoa tienen costa en el Cantábrico; <b>Álava no tiene mar</b>.',
      '🏓 Un deporte típico es la <b>pelota vasca</b>.']),
    {h:'Navarra y La Rioja', html:`${mapa(['nav','rio'],{alto:280})}${leyenda}${rasgos([
      '🐂 <b>Navarra</b>: capital <b>Pamplona</b>. En julio se celebran los <b>Sanfermines</b>, con los encierros. Al norte tiene los <b>Pirineos</b> y al sur las <b>Bardenas Reales</b>, un <b>desierto</b>. Tiene huerta: pimientos del piquillo, espárragos…',
      '🍇 <b>La Rioja</b>: capital <b>Logroño</b>, junto al río <b>Ebro</b>. Es famosa por sus <b>viñedos y su vino</b>, y tiene <b>huellas de dinosaurio</b>. Es la <b>comunidad más pequeña de la península</b>.'])}`}
  ],
  preguntas:[
    {v:[MP('Toca Asturias.','33','prov',Z4), MP('Toca Cantabria.','39','prov',Z4), MP('Toca Navarra.','31','prov',Z4)]},
    {v:[MP('Toca la provincia de Lugo.','27','prov',Z4), MP('Toca la provincia de Orense.','32','prov',Z4), MP('Toca La Rioja.','26','prov',Z4)]},
    {v:[PA('Une cada comunidad con su capital.',[['Asturias','Oviedo'],['Cantabria','Santander'],['Navarra','Pamplona'],['La Rioja','Logroño']]),
        PA('Une cada provincia con su capital.',[['Álava','Vitoria'],['Vizcaya','Bilbao'],['Guipúzcoa','San Sebastián']]),
        PA('Une cada comunidad con su capital.',[['Galicia','Santiago de Compostela'],['País Vasco','Vitoria'],['Asturias','Oviedo'],['Navarra','Pamplona']])]},
    {v:[v('Santiago de Compostela es la capital de Galicia, pero no es capital de provincia.',true),
        o('¿Adónde lleva el Camino de Santiago?',['A la catedral de Santiago','A la Torre de Hércules de La Coruña','A la playa de La Concha','A la cueva de Altamira'],'A la catedral de Santiago'),
        E('La capital de Galicia es Santiago de ___.',['Compostela'])]},
    {v:[CA('¿De qué comunidad es cada provincia?',['Galicia','País Vasco'],[['Lugo',0],['Orense',0],['Pontevedra',0],['La Coruña',0],['Álava',1],['Vizcaya',1],['Guipúzcoa',1]]),
        T('¿Qué provincias son de Galicia?',['Lugo','Orense','Pontevedra','Álava','León'],['Lugo','Orense','Pontevedra']),
        T('¿Qué provincias son del País Vasco?',['Álava','Vizcaya','Guipúzcoa','Navarra','Cantabria'],['Álava','Vizcaya','Guipúzcoa'])]},
    {v:[PA('Une cada lugar con dónde está.',[['Museo Guggenheim','Bilbao'],['Torre de Hércules','La Coruña'],['Cueva de Altamira','Cantabria'],['Sanfermines','Pamplona']]),
        o('¿Qué hay en la cueva de Altamira?',['Pinturas muy antiguas de bisontes','Un gran lago subterráneo con peces','Huesos de dinosaurios gigantes','Un río de agua caliente'],'Pinturas muy antiguas de bisontes'),
        o('¿Qué fiesta se celebra en Pamplona?',['Los Sanfermines','Las Fallas','La Magdalena','La Feria de Abril'],'Los Sanfermines')]},
    {v:[v('Galicia tiene costa en el mar Mediterráneo.',false,'Su costa da al Atlántico y al Cantábrico.'),
        v('En Galicia llueve mucho y el paisaje es muy verde.',true),
        v('La Rioja es famosa por sus playas.',false,'La Rioja no tiene mar: es famosa por sus viñedos y su vino.')]},
    {v:[o('¿Qué lengua se habla en el País Vasco además del castellano?',['Euskera','Gallego','Catalán','Valenciano'],'Euskera'),
        o('¿Qué lengua se habla en Galicia además del castellano?',['Gallego','Euskera','Catalán','Valenciano'],'Gallego'),
        o('¿Cuál es la comunidad más pequeña de la península?',['La Rioja','Cantabria','Asturias','Navarra'],'La Rioja')]},
    {v:[ER(HER,['Asturias tiene una sola provincia.','Su capital es Oviedo.','Es famosa por la sidra y la fabada.','Su costa da al mar Mediterráneo.'],3,'Su costa da al mar Cantábrico.'),
        ER(HER,['El País Vasco tiene tres provincias.','Su capital es Bilbao.','Allí se habla euskera.','En Bilbao está el Museo Guggenheim.'],1,'La capital es Vitoria; Bilbao es la capital de Vizcaya.'),
        ER(HER,['Navarra tiene una sola provincia.','Su capital es Pamplona.','En julio se celebran los Sanfermines.','Las Bardenas Reales son una gran playa.'],3,'Las Bardenas Reales son un desierto.')]},
    {v:[ord('Ordena de oeste a este.',['Galicia','Asturias','Cantabria','País Vasco']), ord('Ordena de oeste a este.',['Asturias','Cantabria','País Vasco','Navarra']), ord('Ordena de oeste a este.',['La Coruña','Asturias','Cantabria','Guipúzcoa'])]}
  ]
});

/* ===================== SESIÓN 5: CASTILLA Y LEÓN ===================== */
const Z5=['cyl'];
window.TEMAS.push({
  id:'sociales-espana-5', para:'9', emoji:'🏰', asignatura:'Ciencias sociales', titulo:'Castilla y León',
  serie:SERIE(5), rondas:2,
  libro:[
    ficha('cyl','Es la <b>comunidad más grande de España</b> y la que <b>más provincias</b> tiene: <b>9</b>. Su capital es <b>Valladolid</b>.',[
      '🚫🌊 <b>No tiene mar</b>. Está en la <b>Meseta</b>: tierras altas y bastante llanas, con <b>inviernos muy fríos</b> y veranos calurosos.',
      '🌾 Hay grandes campos de <b>trigo</b> y otros cereales.',
      '🏞️ El río <b>Duero</b> la cruza de este a oeste. Pasa por <b>Soria</b> y por <b>Zamora</b>.',
      '🏰 Tiene tantos <b>castillos</b> que de ahí viene el nombre de <b>Castilla</b>.'],{alto:380}),
    {h:'Ciudades con historia', html:`${rasgos([
      '🏛️ <b>Segovia</b>: un <b>acueducto romano</b> enorme, hecho de piedras sin cemento, que llevaba agua a la ciudad.',
      '🧱 <b>Ávila</b>: está rodeada por unas <b>murallas</b> de la Edad Media que se conservan enteras.',
      '⛪ <b>Burgos</b>: una gran <b>catedral</b>. Y cerca, en <b>Atapuerca</b>, se han encontrado <b>restos de los primeros humanos</b> que vivieron en Europa.',
      '🎓 <b>Salamanca</b>: tiene una de las <b>universidades más antiguas</b> de Europa.',
      '🌈 <b>León</b>: su catedral tiene <b>vidrieras</b> de colores preciosas.'])}
      ${caja('#e3f2e1','Las 9 provincias: <b>León</b>, <b>Zamora</b> y <b>Salamanca</b> (al oeste); <b>Palencia</b>, <b>Valladolid</b>, <b>Ávila</b> y <b>Segovia</b> (en el centro); <b>Burgos</b> y <b>Soria</b> (al este).')}`}
  ],
  preguntas:[
    {v:[MP('Toca la provincia de León.','24','prov',Z5), MP('Toca la provincia de Burgos.','09','prov',Z5), MP('Toca la provincia de Salamanca.','37','prov',Z5)]},
    {v:[MP('Toca la provincia de Soria.','42','prov',Z5), MP('Toca la provincia de Ávila.','05','prov',Z5), MP('Toca la provincia de Zamora.','49','prov',Z5)]},
    {v:[MP('Toca la provincia de Valladolid.','47','prov',Z5), MP('Toca la provincia de Segovia.','40','prov',Z5), MP('Toca la provincia de Palencia.','34','prov',Z5)]},
    {v:[o('¿Cuántas provincias tiene Castilla y León?',['9','8','5','7'],'9'),
        v('Castilla y León es la comunidad más grande de España.',true),
        o('¿Cuál es la capital de Castilla y León?',['Valladolid','Burgos','León','Salamanca'],'Valladolid')]},
    {v:[PA('Une cada ciudad con lo que tiene.',[['Segovia','Acueducto romano'],['Ávila','Murallas'],['Salamanca','Universidad antigua'],['Burgos','Atapuerca']]),
        o('¿Qué se ha encontrado en Atapuerca?',['Restos de los primeros humanos','Un acueducto romano muy alto','Murallas que rodean toda la ciudad','La universidad más antigua de España'],'Restos de los primeros humanos'),
        o('¿Qué construyeron los romanos en Segovia?',['Un acueducto','Una catedral','Una muralla','Un castillo'],'Un acueducto')]},
    {v:[o('¿Qué gran río cruza Castilla y León?',['El Duero','El Ebro','El Segura','El Turia'],'El Duero'),
        v('Castilla y León tiene costa en el mar Cantábrico.',false,'No tiene mar.'),
        HU('Completa.','Castilla y León está en la ___: tierras altas y llanas con inviernos muy ___.',['Meseta','fríos'],['Meseta','fríos','costa','calurosos'])]},
    {v:[T('¿Cuáles son provincias de Castilla y León?',['Soria','Zamora','Ávila','Cuenca','Lugo'],['Soria','Zamora','Ávila']),
        T('¿Cuáles son provincias de Castilla y León?',['Burgos','Palencia','León','Toledo','Huesca'],['Burgos','Palencia','León']),
        T('¿Cuáles son provincias de Castilla y León?',['Segovia','Salamanca','Valladolid','Cáceres','Teruel'],['Segovia','Salamanca','Valladolid'])]},
    {v:[ord('Ordena de norte a sur.',['León','Zamora','Salamanca']), ord('Ordena de norte a sur.',['Burgos','Valladolid','Segovia']), ord('Ordena de norte a sur.',['Palencia','Valladolid','Ávila'])]},
    {v:[ER(HER,['Castilla y León tiene nueve provincias.','Es la comunidad más grande de España.','Su capital es Valladolid.','El río Ebro la cruza de este a oeste.'],3,'La cruza el río Duero.'),
        ER(HER,['Ávila es famosa por sus murallas.','Segovia tiene un acueducto romano.','En Salamanca está la playa más famosa.','En Burgos hay una gran catedral.'],2,'Castilla y León no tiene mar: Salamanca es famosa por su universidad.'),
        E('El río que cruza Castilla y León se llama ___.',['Duero'])]},
    {v:[v('Soria es la capital de Castilla y León.',false,'La capital es Valladolid.'),
        v('En Castilla y León hay grandes campos de trigo.',true),
        o('¿De dónde viene el nombre de «Castilla»?',['De sus muchos castillos','De un rey llamado Castillo','De un río con ese nombre','De una montaña muy alta'],'De sus muchos castillos')]}
  ]
});

/* ===================== SESIÓN 6: EL CENTRO ===================== */
const Z6=['mad','clm','ext'];
window.TEMAS.push({
  id:'sociales-espana-6', para:'9', emoji:'🌬️', asignatura:'Ciencias sociales', titulo:'Madrid, Castilla-La Mancha y Extremadura',
  serie:SERIE(6), rondas:2,
  libro:[
    {h:'Comunidad de Madrid', html:`${mapa(['mad'],{alto:260})}${leyenda}<p style="font-size:19px">Tiene <b>una sola provincia</b>. Su capital, <b>Madrid</b>, es también la <b>capital de España</b>.</p>${rasgos([
      '🏛️ Allí están el <b>Gobierno de España</b>, las <b>Cortes</b> (donde se hacen las leyes) y el <b>Palacio Real</b>.',
      '🖼️ El <b>Museo del Prado</b> tiene cuadros muy famosos, y el <b>Retiro</b> es un parque enorme.',
      '📍 En la <b>Puerta del Sol</b> está el <b>kilómetro 0</b>: desde ahí se miden las carreteras de España.',
      '🏙️ Es la ciudad con <b>más habitantes</b> de España. Al norte tiene montañas: la <b>sierra de Guadarrama</b>.'])}`},
    ficha('clm','Su capital es <b>Toledo</b> y tiene <b>5 provincias</b>: <b>Toledo</b>, <b>Ciudad Real</b>, <b>Cuenca</b>, <b>Guadalajara</b> y <b>Albacete</b>.',[
      '🌬️ En La Mancha hay <b>molinos de viento</b>. Allí vivía <b>Don Quijote</b>, el personaje de <b>Cervantes</b> que luchaba contra los molinos creyendo que eran gigantes.',
      '🧀 Se hace el <b>queso manchego</b>.',
      '🕌 <b>Toledo</b> es «la ciudad de las tres culturas»: allí vivieron juntos <b>cristianos, musulmanes y judíos</b>. El río <b>Tajo</b> la rodea.',
      '🏠 En <b>Cuenca</b> hay <b>casas colgadas</b> sobre un barranco.']),
    ficha('ext','Su capital es <b>Mérida</b>, que <b>no</b> es capital de provincia. Tiene <b>2 provincias</b>: <b>Cáceres</b> y <b>Badajoz</b>.',[
      '🇵🇹 Tiene frontera con <b>Portugal</b>.',
      '🌳 Tiene <b>dehesas</b>: campos con <b>encinas</b> donde pastan los <b>cerdos ibéricos</b>.',
      '🐦 Hay muchísimas <b>cigüeñas</b> que hacen sus nidos en torres y campanarios.',
      '🎭 En <b>Mérida</b> hay un <b>teatro romano</b> que todavía se usa para hacer obras.',
      '🏞️ La cruzan dos grandes ríos: el <b>Tajo</b> y el <b>Guadiana</b>.'])
  ],
  preguntas:[
    {v:[MP('Toca la Comunidad de Madrid.','28','prov',Z6), MP('Toca la provincia de Toledo.','45','prov',Z6), MP('Toca la provincia de Cuenca.','16','prov',Z6)]},
    {v:[MP('Toca la provincia de Cáceres.','10','prov',Z6), MP('Toca la provincia de Badajoz.','06','prov',Z6), MP('Toca la provincia de Albacete.','02','prov',Z6)]},
    {v:[MP('Toca la provincia de Ciudad Real.','13','prov',Z6), MP('Toca la provincia de Guadalajara.','19','prov',Z6), MP('Toca la provincia que está entre Madrid y Ciudad Real.','45','prov',Z6)]},
    {v:[v('Mérida es la capital de Extremadura, pero no es capital de provincia.',true),
        o('¿Cuál es la capital de Extremadura?',['Mérida','Cáceres','Badajoz','Plasencia'],'Mérida'),
        E('La capital de Extremadura es ___.',['Mérida'])]},
    {v:[PA('Une cada cosa con su lugar.',[['Molinos de viento','La Mancha'],['Teatro romano','Mérida'],['Museo del Prado','Madrid'],['Casas colgadas','Cuenca']]),
        o('¿Qué personaje luchaba contra molinos de viento?',['Don Quijote','El Cid','Lazarillo','Robin Hood'],'Don Quijote'),
        o('¿Qué construyeron los romanos en Mérida?',['Un teatro','Un acueducto','Una mezquita','Una catedral'],'Un teatro')]},
    {v:[T('¿Qué provincias son de Castilla-La Mancha?',['Cuenca','Albacete','Ciudad Real','Cáceres','Ávila'],['Cuenca','Albacete','Ciudad Real']),
        CA('¿De qué comunidad es cada provincia?',['Castilla-La Mancha','Extremadura'],[['Toledo',0],['Cuenca',0],['Albacete',0],['Guadalajara',0],['Ciudad Real',0],['Cáceres',1],['Badajoz',1]]),
        T('¿Qué provincias son de Extremadura?',['Cáceres','Badajoz','Huelva','Toledo'],['Cáceres','Badajoz'])]},
    {v:[o('¿Por qué es especial la ciudad de Madrid?',['Es la capital de España','Es la ciudad más antigua','Tiene la playa más grande','Es la comunidad más grande'],'Es la capital de España'),
        v('El kilómetro 0 de las carreteras de España está en la Puerta del Sol.',true),
        v('La Comunidad de Madrid tiene tres provincias.',false,'Tiene una sola provincia.')]},
    {v:[o('¿Con qué país tiene frontera Extremadura?',['Portugal','Francia','Marruecos','Andorra'],'Portugal'),
        v('En las dehesas de Extremadura no hay árboles.',false,'Hay encinas, y debajo pastan los cerdos ibéricos.'),
        ER(HER,['Extremadura tiene dos provincias.','Su capital es Mérida.','Tiene frontera con Francia.','Hay muchas cigüeñas.'],2,'Tiene frontera con Portugal.')]},
    {v:[o('¿Por qué Toledo es «la ciudad de las tres culturas»?',['Allí vivieron cristianos, musulmanes y judíos','Porque tiene tres museos muy famosos y grandes','Porque tres ríos distintos pasan por la ciudad','Porque tiene tres catedrales muy antiguas'],'Allí vivieron cristianos, musulmanes y judíos'),
        HU('Completa.','El río ___ pasa por Toledo. En Castilla-La Mancha se hace un queso muy famoso: el queso ___.',['Tajo','manchego'],['Tajo','manchego','Ebro','gallego']),
        ER(HER,['Castilla-La Mancha tiene cinco provincias.','Su capital es Toledo.','En Cuenca hay casas colgadas.','El río Duero pasa por Toledo.'],3,'Por Toledo pasa el río Tajo.')]},
    {v:[ord('Ordena estas ciudades de norte a sur.',['Madrid','Toledo','Ciudad Real']), ord('Ordena estas ciudades de norte a sur.',['Guadalajara','Cuenca','Albacete']), ord('Ordena estas ciudades de norte a sur.',['Segovia','Madrid','Toledo'])]}
  ]
});

/* ===================== SESIÓN 7: ANDALUCÍA ===================== */
const Z7=['and'];
window.TEMAS.push({
  id:'sociales-espana-7', para:'9', emoji:'💃', asignatura:'Ciencias sociales', titulo:'Andalucía',
  serie:SERIE(7), rondas:2,
  libro:[
    ficha('and','Es la comunidad con <b>más habitantes</b> de España. Su capital es <b>Sevilla</b> y tiene <b>8 provincias</b>: <b>Huelva</b>, <b>Sevilla</b>, <b>Córdoba</b>, <b>Jaén</b>, <b>Cádiz</b>, <b>Málaga</b>, <b>Granada</b> y <b>Almería</b>.',[
      '🌊 Tiene costa en <b>dos mares</b>: el <b>océano Atlántico</b> (Huelva y Cádiz) y el <b>mar Mediterráneo</b> (Cádiz, Málaga, Granada y Almería).',
      '🚫🌊 <b>Sevilla</b>, <b>Córdoba</b> y <b>Jaén</b> no tienen mar.',
      '🌍 En Cádiz está el <b>estrecho de Gibraltar</b>, donde <b>Europa y África</b> están muy cerca.'],{alto:360}),
    {h:'Ríos, montañas y campos', html:`${rasgos([
      '🏞️ El gran río de Andalucía es el <b>Guadalquivir</b>, que pasa por <b>Córdoba</b> y por <b>Sevilla</b>.',
      '🏔️ En <b>Sierra Nevada</b> (Granada) está el <b>Mulhacén</b>, la montaña más alta de la península.',
      '🫒 <b>Jaén</b> está llena de <b>olivos</b>: de sus aceitunas sale mucho aceite.',
      '🦩 En <b>Doñana</b> (Huelva) hay un parque nacional con muchísimas aves y linces.',
      '🏜️ En <b>Almería</b> está el <b>desierto de Tabernas</b>, uno de los lugares más secos de Europa.',
      '☀️ La costa de Málaga se llama <b>Costa del Sol</b>.'])}`},
    {h:'Monumentos y fiestas', html:`${rasgos([
      '🏰 <b>Granada</b>: la <b>Alhambra</b>, un palacio árabe con jardines y fuentes.',
      '🕌 <b>Córdoba</b>: la <b>Mezquita</b>, con cientos de columnas y arcos de colores.',
      '🔔 <b>Sevilla</b>: la <b>Giralda</b>, la torre de su catedral. En primavera se celebra la <b>Feria de Abril</b>.',
      '💃 El <b>flamenco</b> es un cante y un baile muy típico de Andalucía.'])}
      ${caja('#e3f2e1','De oeste a este, por el norte: <b>Huelva → Sevilla → Córdoba → Jaén</b>.<br>De oeste a este, por la costa: <b>Huelva → Cádiz → Málaga → Granada → Almería</b>.')}`}
  ],
  preguntas:[
    {v:[MP('Toca la provincia de Jaén.','23','prov',Z7), MP('Toca la provincia de Huelva.','21','prov',Z7), MP('Toca la provincia de Almería.','04','prov',Z7)]},
    {v:[MP('Toca la provincia de Córdoba.','14','prov',Z7), MP('Toca la provincia de Cádiz.','11','prov',Z7), MP('Toca la provincia de Granada.','18','prov',Z7)]},
    {v:[MP('Toca la provincia de Sevilla.','41','prov',Z7), MP('Toca la provincia de Málaga.','29','prov',Z7), MP('Toca la provincia que está más al oeste.','21','prov',Z7)]},
    {v:[o('¿Cuántas provincias tiene Andalucía?',['8','9','5','6'],'8'),
        o('¿Cuál es la capital de Andalucía?',['Sevilla','Málaga','Granada','Córdoba'],'Sevilla'),
        v('Andalucía es la comunidad con más habitantes de España.',true)]},
    {v:[PA('Une cada monumento con su ciudad.',[['Alhambra','Granada'],['Mezquita','Córdoba'],['Giralda','Sevilla']]),
        o('¿En qué ciudad está la Alhambra?',['Granada','Sevilla','Córdoba','Málaga'],'Granada'),
        o('¿En qué ciudad está la Mezquita con cientos de columnas?',['Córdoba','Granada','Jaén','Almería'],'Córdoba')]},
    {v:[E('El gran río de Andalucía es el ___.',['Guadalquivir']),
        v('El río Guadalquivir pasa por Granada y Almería.',false,'Pasa por Córdoba y Sevilla.'),
        HU('Completa.','El río ___ pasa por Córdoba y por ___.',['Guadalquivir','Sevilla'],['Guadalquivir','Sevilla','Duero','Almería'])]},
    {v:[CA('¿Tiene mar o no?',['Con mar','Sin mar'],[['Huelva',0],['Cádiz',0],['Málaga',0],['Almería',0],['Sevilla',1],['Córdoba',1],['Jaén',1]]),
        T('¿Qué provincias andaluzas no tienen mar?',['Sevilla','Córdoba','Jaén','Málaga','Huelva'],['Sevilla','Córdoba','Jaén']),
        CA('¿Qué agua baña cada provincia?',['Océano Atlántico','Mar Mediterráneo'],[['Huelva',0],['Málaga',1],['Granada',1],['Almería',1]])]},
    {v:[o('¿Dónde está el Mulhacén, la montaña más alta de la península?',['En Sierra Nevada, Granada','En los Pirineos, Huesca','En Doñana, en Huelva','En el desierto de Almería'],'En Sierra Nevada, Granada'),
        ER(HER,['Andalucía tiene ocho provincias.','Su capital es Sevilla.','Sierra Nevada está en Granada.','En Jaén casi no hay olivos.'],3,'Jaén está llena de olivos.'),
        v('En el estrecho de Gibraltar, Europa y América están muy cerca.',false,'Allí están muy cerca Europa y África.')]},
    {v:[PA('Une cada cosa con su provincia.',[['Olivos y aceite','Jaén'],['Costa del Sol','Málaga'],['Desierto de Tabernas','Almería'],['Estrecho de Gibraltar','Cádiz'],['Doñana','Huelva']]),
        o('¿Qué provincia es famosa por sus olivos?',['Jaén','Almería','Cádiz','Huelva'],'Jaén'),
        o('¿Qué dos continentes están cerca en el estrecho de Gibraltar?',['Europa y África','Europa y América','Asia y África','Asia y Europa'],'Europa y África')]},
    {v:[ord('Ordena de oeste a este.',['Huelva','Sevilla','Córdoba','Jaén']), ord('Ordena de oeste a este.',['Cádiz','Málaga','Granada','Almería']), ord('Ordena de oeste a este.',['Huelva','Cádiz','Málaga','Almería'])]}
  ]
});

/* ===================== SESIÓN 8: ISLAS Y CIUDADES AUTÓNOMAS ===================== */
const Z8=['bal','cnr','ceu','mel'];
window.TEMAS.push({
  id:'sociales-espana-8', para:'9', emoji:'🏝️', asignatura:'Ciencias sociales', titulo:'Islas, Ceuta y Melilla',
  serie:SERIE(8), rondas:2,
  libro:[
    ficha('bal','Las <b>Islas Baleares</b> forman una comunidad con <b>una sola provincia</b>. Su capital es <b>Palma</b>, en la isla de Mallorca.',[
      '🏝️ Están en el <b>mar Mediterráneo</b>. Las islas principales, de más grande a más pequeña: <b>Mallorca</b>, <b>Menorca</b>, <b>Ibiza</b> y <b>Formentera</b>.',
      '🗣️ Se hablan <b>castellano</b> y <b>catalán</b>.',
      '🏖️ Vienen muchos turistas por sus playas y calas. Un dulce típico es la <b>ensaimada</b>.'],{alto:280}),
    ficha('cnr','Canarias tiene <b>2 provincias</b> y <b>dos capitales</b> que se reparten el papel: <b>Santa Cruz de Tenerife</b> y <b>Las Palmas de Gran Canaria</b>.',[
      '🌍 Están en el <b>océano Atlántico</b>, muy <b>cerca de África</b>. Por eso en los mapas salen en un recuadro.',
      '🌋 Las islas nacieron de <b>volcanes</b>. En Tenerife está el <b>Teide</b>, la <b>montaña más alta de España</b>.',
      '🏝️ Provincia de <b>Las Palmas</b>: Gran Canaria, Lanzarote, Fuerteventura y La Graciosa. Provincia de <b>Santa Cruz de Tenerife</b>: Tenerife, La Palma, La Gomera y El Hierro.',
      '➡️ De oeste a este: El Hierro → La Gomera → Tenerife → Gran Canaria → Fuerteventura.',
      '☀️ Hace buen tiempo casi todo el año. Se cultivan muchos <b>plátanos</b>.'],{alto:280}),
    {h:'Ceuta y Melilla', html:`${mapaSVG('espana',{zona:['ceu','mel'],nivel:'prov',nombres:true,alto:280})}<p style="font-size:19px"><b>Ceuta</b> y <b>Melilla</b> son las dos <b>ciudades autónomas</b>. No pertenecen a ninguna comunidad ni son provincias.</p>${rasgos([
      '🌍 Están en el <b>norte de África</b>, junto a <b>Marruecos</b>.',
      '⚓ <b>Ceuta</b> está junto al estrecho de Gibraltar; <b>Melilla</b>, más al este, en la costa del Mediterráneo.',
      '⛴️ Desde la península se llega en <b>barco</b> o en <b>avión</b>.',
      '🤝 Allí conviven personas de culturas y religiones distintas: cristianos, musulmanes, judíos e hindúes.'])}`}
  ],
  preguntas:[
    {v:[MP('Toca las Islas Baleares.','07','prov',Z8), MP('Toca la provincia de Las Palmas.','35','prov',Z8), MP('Toca la provincia de Santa Cruz de Tenerife.','38','prov',Z8)]},
    {v:[MP('Toca Ceuta.','51','prov',Z8), MP('Toca Melilla.','52','prov',Z8), MP('Toca la ciudad autónoma que está más al este.','52','prov',Z8)]},
    {v:[T('¿Qué islas son de Baleares?',['Mallorca','Menorca','Ibiza','Tenerife','Lanzarote'],['Mallorca','Menorca','Ibiza']),
        o('¿Cuál es la isla más grande de Baleares?',['Mallorca','Menorca','Ibiza','Formentera'],'Mallorca'),
        o('¿En qué isla está Palma?',['Mallorca','Menorca','Ibiza','Formentera'],'Mallorca')]},
    {v:[CA('¿De qué provincia es cada isla?',['Las Palmas','Santa Cruz de Tenerife'],[['Gran Canaria',0],['Lanzarote',0],['Fuerteventura',0],['Tenerife',1],['La Palma',1],['La Gomera',1],['El Hierro',1]]),
        T('¿Qué islas son de la provincia de Santa Cruz de Tenerife?',['Tenerife','La Gomera','El Hierro','Gran Canaria','Lanzarote'],['Tenerife','La Gomera','El Hierro']),
        T('¿Qué islas son de la provincia de Las Palmas?',['Gran Canaria','Lanzarote','Fuerteventura','Tenerife','La Palma'],['Gran Canaria','Lanzarote','Fuerteventura'])]},
    {v:[o('¿Cuál es la montaña más alta de España?',['El Teide','El Mulhacén','El Aneto','El Moncayo'],'El Teide'),
        E('La montaña más alta de España es el ___.',['Teide']),
        v('El Teide es un volcán que está en Gran Canaria.',false,'Está en Tenerife.')]},
    {v:[v('Canarias tiene dos capitales: Santa Cruz de Tenerife y Las Palmas de Gran Canaria.',true),
        o('¿Cuántas capitales tiene Canarias?',['Dos','Una','Tres','Ocho'],'Dos'),
        ER(HER,['Canarias está en el océano Atlántico.','Tiene dos provincias.','Está muy cerca de Noruega.','Sus islas nacieron de volcanes.'],2,'Está cerca de África.')]},
    {v:[o('¿Dónde están las Islas Baleares?',['En el mar Mediterráneo','En el océano Atlántico','En el mar Cantábrico','En el mar del Norte'],'En el mar Mediterráneo'),
        o('¿Dónde están las Islas Canarias?',['En el Atlántico, cerca de África','En el Mediterráneo, cerca de Italia','En el Cantábrico, cerca de Francia','En el Atlántico, cerca de Galicia'],'En el Atlántico, cerca de África'),
        PA('Une cada isla con lo que tiene.',[['Tenerife','El Teide'],['Mallorca','Palma'],['Gran Canaria','Las Palmas de Gran Canaria']])]},
    {v:[o('¿Junto a qué país están Ceuta y Melilla?',['Marruecos','Portugal','Francia','Andorra'],'Marruecos'),
        v('Ceuta y Melilla son dos provincias de Andalucía.',false,'Son ciudades autónomas: no son provincias ni pertenecen a ninguna comunidad.'),
        T('¿Qué es verdad de Ceuta y Melilla?',['Son ciudades autónomas','Están en el norte de África','Se llega en barco o en avión','Son islas del Atlántico','Tienen tres provincias'],['Son ciudades autónomas','Están en el norte de África','Se llega en barco o en avión'])]},
    {v:[o('¿Qué lengua se habla en Baleares además del castellano?',['Catalán','Gallego','Euskera','Portugués'],'Catalán'),
        v('En Canarias hace buen tiempo casi todo el año.',true),
        HU('Completa.','En Canarias se cultivan muchos ___. Las islas nacieron de ___.',['plátanos','volcanes'],['plátanos','volcanes','olivos','ríos'])]},
    {v:[ord('Ordena de más grande a más pequeña.',['Mallorca','Menorca','Ibiza','Formentera']), ord('Ordena de oeste a este.',['El Hierro','La Gomera','Tenerife','Gran Canaria']), ord('Ordena de oeste a este.',['Ceuta','Melilla','Islas Baleares'])]}
  ]
});

/* ===================== SESIÓN 9: REPASO FINAL ===================== */
const tablaTodas=`<table style="width:100%;border-collapse:collapse;font-size:16px">${TODAS.map(g=>{ const G=M.grupos[g]; return `<tr><td style="${td};vertical-align:top"><b>${G.n}</b><br>${G.capitales.length?'⭐ '+G.capitales.map(c=>c[0]).join(' y '):'(ciudad autónoma)'}</td><td style="${td}">${G.p.length>1?G.p.map(p=>M.prov[p]).map(P=>P.n+(P.cap[0]!==P.n?` <span style="color:#7a6a50">(${P.cap[0]})</span>`:'')).join(', '):'una sola provincia'}</td></tr>`; }).join('')}</table>`;
window.TEMAS.push({
  id:'sociales-espana-9', para:'9', emoji:'🏆', asignatura:'Ciencias sociales', titulo:'Repaso final: toda España',
  serie:SERIE(9,{espera:true}), rondas:3,
  libro:[
    {h:'Todas juntas', html:`${mapaSVG('espana',{nivel:'prov',zona:TODAS,nombres:false,capitales:true,capCom:true,alto:500})}${leyenda}<p style="font-size:19px">Ya conoces las <b>17 comunidades</b>, las <b>2 ciudades autónomas</b> y las <b>50 provincias</b>. Aquí las tienes todas para repasar.</p>`},
    {h:'Comunidades, capitales y provincias', html:`<p style="font-size:17px">Entre paréntesis, la capital de la provincia cuando no se llama igual que ella.</p>${tablaTodas}`}
  ],
  preguntas:[
    {v:[MP('Toca Navarra.','nav','grupo'), MP('Toca la Región de Murcia.','mur','grupo'), MP('Toca Asturias.','ast','grupo')]},
    {v:[MP('Toca la provincia de Teruel.','44','prov',TODAS), MP('Toca la provincia de Jaén.','23','prov',TODAS), MP('Toca la provincia de Lugo.','27','prov',TODAS)]},
    {v:[MP('Toca la provincia de Soria.','42','prov',TODAS), MP('Toca la provincia de Cáceres.','10','prov',TODAS), MP('Toca la provincia de Gerona.','17','prov',TODAS)]},
    {v:[PA('Une cada provincia con su comunidad.',[['Teruel','Aragón'],['Lugo','Galicia'],['Jaén','Andalucía'],['Cuenca','Castilla-La Mancha']]),
        PA('Une cada provincia con su comunidad.',[['Soria','Castilla y León'],['Lérida','Cataluña'],['Badajoz','Extremadura'],['Vizcaya','País Vasco']]),
        PA('Une cada provincia con su comunidad.',[['Almería','Andalucía'],['Orense','Galicia'],['Albacete','Castilla-La Mancha'],['Castellón','Comunidad Valenciana']])]},
    {v:[o('¿Cuál es la capital de la provincia de Vizcaya?',['Bilbao','San Sebastián','Vitoria','Santander'],'Bilbao'),
        o('¿Cuál es la capital de Asturias?',['Oviedo','Gijón','Santander','León'],'Oviedo'),
        o('¿Cuál es la capital de Navarra?',['Pamplona','Logroño','Tudela','Huesca'],'Pamplona')]},
    {v:[E('La capital de La Rioja es ___.',['Logroño']), E('La capital de Cantabria es ___.',['Santander']), E('La capital de Extremadura es ___.',['Mérida'])]},
    {v:[CA('¿Cuántas provincias tiene?',['Una','Dos o tres','Cuatro o más'],[['Murcia',0],['Navarra',0],['Extremadura',1],['Aragón',1],['Canarias',1],['Galicia',2],['Andalucía',2],['Cataluña',2]]),
        T('¿Qué comunidades tienen cuatro provincias o más?',['Galicia','Cataluña','Andalucía','Aragón','Murcia'],['Galicia','Cataluña','Andalucía']),
        o('¿Qué comunidad tiene más provincias?',['Castilla y León','Castilla-La Mancha','Andalucía','Galicia'],'Castilla y León')]},
    {v:[v('Santiago de Compostela es capital de provincia.',false,'Es la capital de Galicia, pero no de una provincia.'),
        v('Mérida es la capital de Extremadura.',true),
        v('Orense y Álava tienen mar.',false,'Son provincias sin mar.')]},
    {v:[ER(HER,['España tiene 17 comunidades autónomas.','También tiene 2 ciudades autónomas.','En total hay 50 provincias.','Andalucía es la comunidad más grande.'],3,'La más grande es Castilla y León; Andalucía es la que tiene más habitantes.'),
        ER(HER,['Galicia tiene cuatro provincias.','La capital de Aragón es Zaragoza.','Teruel es una provincia de Cataluña.','Murcia tiene una sola provincia.'],2,'Teruel es de Aragón.'),
        ER(HER,['El Teide está en Tenerife.','El Aneto está en los Pirineos.','El Mulhacén está en Sierra Nevada.','El Guadalquivir pasa por Zaragoza.'],3,'Por Zaragoza pasa el Ebro; el Guadalquivir pasa por Córdoba y Sevilla.')]},
    {v:[v('Toledo es la capital de Castilla-La Mancha.',true),
        v('Palma es la capital de Canarias.',false,'Palma es la capital de las Islas Baleares.'),
        o('¿En qué comunidad está la provincia de Huesca?',['Aragón','Cataluña','Navarra','La Rioja'],'Aragón')]}
  ]
});
})();
