// Revisor de los temas de la Biblioteca (desde el 9 dic 2026). Lo llama reglas.py; también: node pruebas/temas.js
// 1) Todas las preguntas de todos los temas están bien hechas (la respuesta está entre las opciones, etc.).
//    Además (desde el 30 dic 2026), cada archivo se carga en index.html, ningún id se repite y cada tema tiene 10 preguntas o más con 3 formas.
// 2) Los temas nuevos cumplen las reglas de las Instrucciones vivas («Cómo se escriben las preguntas»):
//    verdadero/falso con como mucho un 55 % de verdaderos y la opción buena como la más larga en como mucho
//    un 35 % de las preguntas de opción. Los temas de antes del 9 dic están en ANTIGUOS y solo pasan el punto 1.
'use strict';
const fs=require('fs'), path=require('path');
const ANTIGUOS=['mates-figuras','naturales-plantas','naturales-sentidos','historia-egipcios','socials-democracia','navidad-6','navidad-9','mates-angulos','valencia-dictat-constitucio','lectura-gombrich-01','lectura-gombrich-02'];
global.window={TEMAS:[],MAPAS:{}};
const dirM=path.join(__dirname,'..','contenido','mapas'); // mapas primero: los libros los dibujan al cargar
for(const f of ['mapas.js','espana-datos.js','espana.js']) (0,eval)(fs.readFileSync(path.join(dirM,f),'utf8').replace(/^"use strict";/,'')); // sin «use strict» para que mapaSVG quede global, como en el navegador
const dir=path.join(__dirname,'..','contenido','temas');
const fallos=[], txt=x=>String(x);
const indice=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').replace(/<!--[\s\S]*?-->/g,'');
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){ (0,eval)(fs.readFileSync(path.join(dir,f),'utf8'));
  if(!indice.includes(`<script src="contenido/temas/${f}?v=`)) fallos.push(`${f}: no se carga en index.html (la niña no lo vería)`); }
function revisa(t,q,donde){
  const mal=m=>fallos.push(`${t.id} · ${donde}: ${m}`);
  if(!q||!q.t||!q.q) return mal('sin tipo o sin enunciado');
  switch(q.t){
    case 'opcion': if(!Array.isArray(q.opts)||q.opts.length<2) mal('pocas opciones'); else if(!q.opts.map(txt).includes(txt(q.a))) mal('la respuesta no está entre las opciones'); if(new Set(q.opts.map(txt)).size!==q.opts.length) mal('opciones repetidas'); break;
    case 'vf': if(typeof q.a!=='boolean') mal('vf sin true/false'); break;
    case 'ordenar': if(!Array.isArray(q.items)||q.items.length<3) mal('ordenar con menos de 3'); break;
    case 'todas': if(!Array.isArray(q.a)||q.a.length<2||q.a.some(x=>!q.opts.includes(x))) mal('«todas» con respuestas que no están en las opciones'); if(q.a.length>=q.opts.length) mal('«todas» sin ninguna falsa'); break;
    case 'parejas': if(!Array.isArray(q.pares)||q.pares.length<3||q.pares.length>5) mal('parejas: entre 3 y 5'); if(new Set(q.pares.map(x=>x[1])).size!==q.pares.length||new Set(q.pares.map(x=>x[0])).size!==q.pares.length) mal('parejas repetidas'); break;
    case 'error': if(!Array.isArray(q.frases)||q.frases.length<3||!(q.mal>=0&&q.mal<q.frases.length)) mal('«error»: 3 frases o más y mal dentro'); break;
    case 'cajas': if(!Array.isArray(q.cajas)||q.cajas.length<2||q.cajas.length>3) mal('cajas: 2 o 3'); if(!Array.isArray(q.items)||q.items.length<4||q.items.some(x=>!(x[1]>=0&&x[1]<q.cajas.length))) mal('cajas: cosas sin caja'); break;
    case 'escribe': if(!Array.isArray(q.a)||!q.a.length||q.a.some(x=>typeof x!=='string'||!x.trim())) mal('escribe: sin respuestas'); if(!/___/.test(q.q)) mal('escribe: falta el hueco ___ en la frase'); break;
    case 'huecos': { const n=(q.texto.match(/___/g)||[]).length; if(!n||n!==q.a.length) mal('huecos: no cuadran con las respuestas'); if(q.a.some(x=>!q.banco.includes(x))) mal('huecos: respuesta fuera del banco'); if(q.banco.length<=q.a.length) mal('huecos: el banco necesita alguna de sobra'); break; }
    case 'mapa': { const M=window.MAPAS[q.mapa]; if(!M) { mal('mapa desconocido'); break; } const z=q.zona||Object.keys(M.grupos); if(z.some(g=>!M.grupos[g])) mal('mapa: zona desconocida');
      const val=q.nivel==='grupo'?z:z.flatMap(g=>M.grupos[g].p); if(!val.includes(q.a)) mal('mapa: la respuesta no está en la zona'); break; }
    default: mal('tipo desconocido '+q.t);
  }
}
const informe=[], ids=new Set();
for(const t of window.TEMAS){
  if(!t.id||!Array.isArray(t.preguntas)) { fallos.push('tema sin id o sin preguntas'); continue; }
  if(ids.has(t.id)) fallos.push(`${t.id}: id repetido`); ids.add(t.id);
  if(t.preguntas.length<10) fallos.push(`${t.id}: tiene ${t.preguntas.length} preguntas (mínimo 10)`);
  t.preguntas.forEach((p,i)=>{ const n=(p.v||[]).length; if(n!==3) fallos.push(`${t.id} · pregunta ${i+1}: tiene ${n} formas (deben ser 3)`); });
  let vf=0, vfT=0, op=0, larga=0;
  t.preguntas.forEach((p,i)=>(p.v||[]).forEach((q,j)=>{ revisa(t,q,`pregunta ${i+1} forma ${j+1}`);
    if(q.t==='vf'){ vf++; if(q.a) vfT++; }
    if(q.t==='opcion'&&q.opts.length>=3){ op++; const L=q.opts.map(o=>txt(o).length), la=txt(q.a).length; if(la===Math.max(...L)&&L.filter(x=>x===la).length===1) larga++; } }));
  if(ANTIGUOS.includes(t.id)) continue;
  const pv=vf?vfT/vf:0, pl=op?larga/op:0;
  informe.push(`${t.id}: V/F verdaderas ${Math.round(pv*100)} % · buena = la más larga ${Math.round(pl*100)} %`);
  if(vf&&pv>0.55) fallos.push(`${t.id}: demasiados verdaderos (${vfT} de ${vf})`);
  if(op&&pl>0.35) fallos.push(`${t.id}: la buena es la más larga en ${larga} de ${op} preguntas de opción`);
}
if(process.argv.includes('-v')) informe.forEach(x=>console.log(x));
if(fallos.length){ console.log(fallos.join('\n')); process.exit(1); }
console.log(`Temas de la Biblioteca bien escritos (${window.TEMAS.length} temas).`);
