// Uso (en una carpeta aparte): npm install es-atlas d3-geo d3-path d3-composite-projections topojson-client topojson-simplify;
// copia node_modules/d3-composite-projections/d3-composite-projections.js como cp.cjs junto a este archivo y ejecuta:
// node generar-espana.js <ruta>/contenido/mapas/espana-datos.js
// Genera contenido/mapas/espana-datos.js (provincias de España ya proyectadas, con Canarias en recuadro)
// Datos: es-atlas (IGN, CC BY 4.0) · proyección geoConicConformalSpain (d3-composite-projections)
const fs=require('fs');
const topo=require('es-atlas/es/provinces.json');
const tc=require('topojson-client'), ts=require('topojson-simplify');
const d3=require('d3-geo'), cp=require('./cp.cjs') /* copia de node_modules/d3-composite-projections/d3-composite-projections.js */;
const W=600,H=520;
const pre=ts.presimplify(topo);
const simp=ts.simplify(pre, ts.quantile(pre,0.12));
const fc=tc.feature(simp, simp.objects.provinces);
fc.features=fc.features.filter(f=>f.id!=='54');
const proj=cp.geoConicConformalSpain().fitSize([W,H],fc);
const path=d3.geoPath(proj);
const r1=s=>s.replace(/-?\d+\.\d+/g,m=>(+m).toFixed(1).replace(/\.0$/,''));
const NOM={'01':'Álava','03':'Alicante','07':'Islas Baleares','12':'Castellón','15':'La Coruña','17':'Gerona','20':'Guipúzcoa','25':'Lérida','32':'Orense','46':'Valencia','48':'Vizcaya'}; // nombres en castellano (decidido el 17 dic 2026)
// capital: [nombre, lat, lon]
const CAP={'01':['Vitoria',42.85,-2.67],'02':['Albacete',38.99,-1.86],'03':['Alicante',38.35,-0.49],'04':['Almería',36.84,-2.46],'05':['Ávila',40.66,-4.70],'06':['Badajoz',38.88,-6.97],'07':['Palma',39.57,2.65],'08':['Barcelona',41.39,2.17],'09':['Burgos',42.34,-3.70],'10':['Cáceres',39.47,-6.37],'11':['Cádiz',36.53,-6.29],'12':['Castellón de la Plana',39.99,-0.05],'13':['Ciudad Real',38.98,-3.93],'14':['Córdoba',37.88,-4.78],'15':['La Coruña',43.36,-8.41],'16':['Cuenca',40.07,-2.13],'17':['Gerona',41.98,2.82],'18':['Granada',37.18,-3.60],'19':['Guadalajara',40.63,-3.16],'20':['San Sebastián',43.32,-1.98],'21':['Huelva',37.26,-6.95],'22':['Huesca',42.14,-0.41],'23':['Jaén',37.77,-3.79],'24':['León',42.60,-5.57],'25':['Lérida',41.62,0.62],'26':['Logroño',42.47,-2.45],'27':['Lugo',43.01,-7.56],'28':['Madrid',40.42,-3.70],'29':['Málaga',36.72,-4.42],'30':['Murcia',37.99,-1.13],'31':['Pamplona',42.81,-1.64],'32':['Orense',42.34,-7.86],'33':['Oviedo',43.36,-5.85],'34':['Palencia',42.01,-4.53],'35':['Las Palmas de Gran Canaria',28.12,-15.43],'36':['Pontevedra',42.43,-8.65],'37':['Salamanca',40.97,-5.66],'38':['Santa Cruz de Tenerife',28.47,-16.25],'39':['Santander',43.46,-3.80],'40':['Segovia',40.95,-4.12],'41':['Sevilla',37.39,-5.98],'42':['Soria',41.76,-2.46],'43':['Tarragona',41.12,1.25],'44':['Teruel',40.34,-1.11],'45':['Toledo',39.86,-4.03],'46':['Valencia',39.47,-0.38],'47':['Valladolid',41.65,-4.72],'48':['Bilbao',43.26,-2.93],'49':['Zamora',41.50,-5.75],'50':['Zaragoza',41.65,-0.88],'51':['Ceuta',35.89,-5.32],'52':['Melilla',35.29,-2.94]};
const OTRAS={santiago:['Santiago de Compostela',42.88,-8.54],merida:['Mérida',38.92,-6.34]};
const pt=([n,la,lo])=>{const p=proj([lo,la]);return [n,+p[0].toFixed(1),+p[1].toFixed(1)];};
// centro para la etiqueta: centroide del polígono más grande
function centro(f){
  let g=f.geometry, best=null, ba=-1;
  const polys=g.type==='MultiPolygon'?g.coordinates:[g.coordinates];
  polys.forEach(c=>{const ff={type:'Feature',geometry:{type:'Polygon',coordinates:c}}; const a=path.area(ff); if(a>ba){ba=a;best=ff;}});
  return path.centroid(best).map(x=>+x.toFixed(1));
}
const prov={};
fc.features.sort((a,b)=>a.id.localeCompare(b.id)).forEach(f=>{
  const b=path.bounds(f).flat().map(x=>+x.toFixed(1));
  prov[f.id]={n:NOM[f.id]||f.properties.name, d:r1(path(f)), b, c:centro(f), cap:pt(CAP[f.id])};
});
const otras={}; for(const k in OTRAS) otras[k]=pt(OTRAS[k]);
const marco=r1(proj.getCompositionBorders());
const out=`"use strict";
// Provincias de España ya proyectadas (generado con herramientas: ver guia/biblioteca.md, «Mapas»).
// Datos: Instituto Geográfico Nacional (CC BY 4.0) vía es-atlas · proyección cónica de España con Canarias en recuadro.
window.MAPAS=window.MAPAS||{};
window.MAPAS.espana=Object.assign(window.MAPAS.espana||{},{w:${W},h:${H},marco:${JSON.stringify(marco)},otras:${JSON.stringify(otras)},prov:${JSON.stringify(prov)}});
`;
fs.writeFileSync(process.argv[2],out);
console.log('bytes',out.length);
