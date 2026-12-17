"use strict";
// Comunidades y ciudades autónomas de España: qué provincias tiene cada una, su color en los mapas y su capital.
// Las provincias (dibujo, nombre y capital) están en espana-datos.js.
(function(){
const M=window.MAPAS.espana, cap=p=>M.prov[p].cap, o=k=>M.otras[k];
M.grupos={
  gal:{n:'Galicia', p:['15','27','32','36'], color:'#a8d98a', capitales:[o('santiago')]},
  ast:{n:'Asturias', p:['33'], color:'#8fc7e8', capitales:[cap('33')]},
  can:{n:'Cantabria', p:['39'], color:'#f5d76e', capitales:[cap('39')]},
  pvs:{n:'País Vasco', p:['01','20','48'], color:'#f2a0a0', capitales:[cap('01')]},
  nav:{n:'Navarra', p:['31'], color:'#c7a8e6', capitales:[cap('31')]},
  rio:{n:'La Rioja', p:['26'], color:'#f0b38a', capitales:[cap('26')]},
  ara:{n:'Aragón', p:['22','44','50'], color:'#9adbc8', capitales:[cap('50')]},
  cat:{n:'Cataluña', p:['08','17','25','43'], color:'#f6c26b', capitales:[cap('08')]},
  cyl:{n:'Castilla y León', p:['05','09','24','34','37','40','42','47','49'], color:'#b8c4f0', capitales:[cap('47')]},
  mad:{n:'Madrid', p:['28'], color:'#f2a0a0', capitales:[cap('28')]},
  clm:{n:'Castilla-La Mancha', p:['02','13','16','19','45'], color:'#f5d76e', capitales:[cap('45')]},
  ext:{n:'Extremadura', p:['06','10'], color:'#a8d98a', capitales:[o('merida')]},
  val:{n:'Comunidad Valenciana', p:['03','12','46'], color:'#f29b9b', capitales:[cap('46')]},
  mur:{n:'Murcia', p:['30'], color:'#c7a8e6', capitales:[cap('30')]},
  and:{n:'Andalucía', p:['04','11','14','18','21','23','29','41'], color:'#9adbc8', capitales:[cap('41')]},
  bal:{n:'Islas Baleares', p:['07'], color:'#f6c26b', capitales:[cap('07')]},
  cnr:{n:'Canarias', p:['35','38'], color:'#f0b38a', capitales:[cap('38'),cap('35')]},
  ceu:{n:'Ceuta', p:['51'], color:'#8fc7e8', capitales:[]},
  mel:{n:'Melilla', p:['52'], color:'#b8c4f0', capitales:[]}
};
})();
