"use strict";
/* =========================================================
   FLORES NUEVAS Y COLORES DE LAS FLORES (desde el 20 dic 2026)
   ---------------------------------------------------------
   Siete flores que no salen al azar: llegan como semilla de premio de los encargos de ramos
   (paquetes/ramos.js), en el orden de FLOR_NUEVA. Se guardan como cualquier planta: clave 'pl_<id>'
   (p. ej. 'pl_lavanda'), tipo flor (4 riegos y abono en el 2), dibujo en PL_FLOR.
   En la cesta se ven como 🌱 con un corazón de su color (itemInfo, en datos.js).
   En el libro de plantas cuentan aparte (bloomedKinds[id], sin emoji).
   FLOR_COLOR: color de cada flor que se puede poner en un ramo (las de siempre y las nuevas).
   La maceta y el trébol no van en ramos.
   ========================================================= */
const FLOR_NUEVA=[
  {id:'lavanda',n:'Lavanda',f:'💜',col:'morado',txt:'Huele muy bien. Con ella se hacen saquitos para la ropa.'},
  {id:'amapola',n:'Amapola',f:'❤️',col:'rojo',txt:'Sale en los campos en primavera. Sus pétalos son finos como el papel.'},
  {id:'nomeolvides',n:'Nomeolvides',f:'💙',col:'azul',txt:'Florecitas azules muy pequeñas que crecen juntas, como una nube.'},
  {id:'narciso',n:'Narciso',f:'💛',col:'amarillo',txt:'En el centro tiene una trompetita. Es de las primeras flores del año.'},
  {id:'dalia',n:'Dalia',f:'🧡',col:'naranja',txt:'Tiene muchísimos pétalos, colocados en capas como un pompón.'},
  {id:'luna',n:'Flor de luna',f:'🤍',col:'blanco',txt:'Una flor mágica de Villaovillo: de noche brilla con luz propia.'},
  {id:'arcoiris',n:'Rosa arcoíris',f:'🌈',col:'arcoiris',txt:'La flor más especial del pueblo: cada pétalo es de un color.'}
];
const FLOR_NUEVA_K=Object.fromEntries(FLOR_NUEVA.map(x=>['pl_'+x.id,x]));
function florNueva(k){ return FLOR_NUEVA_K[k&&k.startsWith('gw:')?k.slice(3):k]||null; }
const FLOR_COLOR={'pl_🌷':'rosa','pl_🌼':'blanco','pl_🌻':'amarillo','pl_🌹':'rojo','pl_🌺':'rosa','pl_🌸':'rosa'};
FLOR_NUEVA.forEach(x=>{ FLOR_COLOR['pl_'+x.id]=x.col; });
/* colores: [singular femenino, plural femenino, color para pintar] (se dice «flor roja», «flores rojas») */
const COLOR_N={rojo:['roja','rojas','#e4453a'],amarillo:['amarilla','amarillas','#f4c430'],blanco:['blanca','blancas','#fffaf1'],rosa:['de color rosa','de color rosa','#f48fb1'],
  morado:['morada','moradas','#9b6fd0'],azul:['azul','azules','#5aa0e8'],naranja:['naranja','naranjas','#f28c28'],arcoiris:['arcoíris','arcoíris','#a678d6']};

/* ---------- Dibujos (mismo formato que PL_FLOR, en jardin-plantas.js) ---------- */
PL_FLOR['pl_lavanda']={h:40,col:'#9b6fd0',cap(c,y,s){ for(let i=6;i>=0;i--){ const yy=y-i*3.4*s, x=(i%2?2.2:-2.2)*s;
  c.beginPath(); c.ellipse(x,yy,3.4*s,2.8*s,0,0,Math.PI*2); c.fillStyle=i>4?'#b994e4':'#8d5fc7'; c.fill(); ol(c,1.1); } }};
PL_FLOR['pl_amapola']={h:40,col:'#e63b2e',cap(c,y,s){ plCabeza(c,0,y-5,4,8*s,7.6*s,'#e63b2e','#2b2b2b',3.2*s,0.4);
  c.fillStyle='#2b2b2b'; for(let i=0;i<6;i++){ const a=i/6*Math.PI*2; c.beginPath(); c.arc(Math.cos(a)*5*s,y-5+Math.sin(a)*5*s,1,0,Math.PI*2); c.fill(); } }};
PL_FLOR['pl_nomeolvides']={h:22,col:'#5aa0e8',arbusto:1,cap(c,y,s){ [[-12,-4],[10,-6],[0,-15],[-4,3],[13,4],[-14,-14],[7,-17]].forEach(([dx,dy])=>plCabeza(c,dx*s,y+dy*s,5,3.4*s,2.6*s,'#6aaef0','#ffe066',1.6*s)); }};
PL_FLOR['pl_narciso']={h:40,col:'#f7d531',cap(c,y,s){ plCabeza(c,0,y-6,6,9*s,4.6*s,'#fbe36a','#f6a623',4.6*s);
  c.beginPath(); c.arc(0,y-6,2.4*s,0,Math.PI*2); c.fillStyle='#e08a14'; c.fill(); }};
PL_FLOR['pl_dalia']={h:44,col:'#f28c28',hoja:1.2,cap(c,y,s){ plCabeza(c,0,y-7,12,11*s,3.8*s,'#f28c28','#f28c28',5*s); plCabeza(c,0,y-7,10,7*s,3*s,'#f7a94b','#f7a94b',3*s,0.3); plCabeza(c,0,y-7,8,4*s,2.2*s,'#fbc77a','#e0702a',2.4*s,0.1); }};
PL_FLOR['pl_luna']={h:36,col:'#f4f1ff',cap(c,y,s){ const nl=typeof nightLevel==='function'?nightLevel():0;
  if(nl>0.3){ const g=c.createRadialGradient(0,y-6,2,0,y-6,30*s); g.addColorStop(0,`rgba(220,230,255,${(0.75*nl).toFixed(2)})`); g.addColorStop(1,'rgba(220,230,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,y-6,30*s,0,Math.PI*2); c.fill(); }
  plCabeza(c,0,y-6,8,9.5*s,3.6*s,'#f4f1ff','#cfe0ff',3.6*s);
  const tt=typeof tGlobal!=='undefined'?tGlobal:0; c.fillStyle='#fff'; for(let i=0;i<3;i++){ const a=tt*1.2+i*2.1, r=(13+Math.sin(tt*2+i)*2)*s, x=Math.cos(a)*r, yy=y-6+Math.sin(a)*r, k=1.4+Math.sin(tt*5+i)*0.8;
    c.beginPath(); c.moveTo(x,yy-k*2); c.lineTo(x+k*0.6,yy); c.lineTo(x,yy+k*2); c.lineTo(x-k*0.6,yy); c.closePath(); c.fill(); } }};
PL_FLOR['pl_arcoiris']={h:38,col:'#a678d6',cap(c,y,s){ const pal=['#e4574f','#f29b38','#f4c430','#55b05a','#4a8fdc','#a678d6'];
  c.save(); c.translate(0,y-8*s); pal.forEach((col,i)=>{ c.save(); c.rotate(i/6*Math.PI*2); c.beginPath(); c.ellipse(0,-6.5*s,5*s,6.5*s,0,0,Math.PI*2); c.fillStyle=col; c.fill(); ol(c,1.3); c.restore(); });
  c.beginPath(); c.arc(0,0,4.6*s,0,Math.PI*2); c.fillStyle='#fffaf1'; c.fill(); ol(c,1.4); c.strokeStyle='#d36aa0'; c.lineWidth=1.4; c.beginPath(); c.arc(0,0,2.4*s,0.4,5.6); c.stroke(); c.restore(); }};

/* Dibujo pequeño de una flor ya crecida (libro de plantas, ramos). Devuelve un <canvas>. */
function florMini(k,tam){ tam=tam||64; const cv=document.createElement('canvas'), dpr=window.devicePixelRatio||1; cv.width=Math.round(tam*dpr); cv.height=Math.round(tam*dpr);
  cv.style.width=tam+'px'; cv.style.height=tam+'px'; const c=cv.getContext('2d'); c.setTransform(dpr*tam/80,0,0,dpr*tam/80,0,0);
  try{ const meta=plMeta(k)||4; const alto=plAlto({k,g:2,need:2,rg:meta})*1.15+6, e=Math.min(1,66/alto); plDibuja(c,{k,g:2,need:2,rg:meta},40,74,0,e,0,true); }catch(e){ c.font='48px serif'; c.textAlign='center'; c.fillText(itemInfo(k).e,40,60); }
  return cv; }
