"use strict";
/* =========================================================
   EL BULEVAR (desde el 20 dic 2026; llega con el pueblo ampliado, el 8 ene 2027)
   ---------------------------------------------------------
   Franja nueva por abajo (y de 1600 a WH = 1600 + AMP.abajo), por todo el ancho y a los dos lados del río.
   Avenida horizontal (BV.y) con dos paseos y un andén central con 16 huecos para árboles (BV.huecos),
   un puente de madera sobre el río, una glorieta en el cruce con el camino de la plaza (BV.glorieta),
   las casas de Bellota y Roque (BV.casas) y solares libres para el Taller (BV.solares).
   Aquí solo está el sitio y el dibujo fijo (fondo y bancos). Lo que cambia (árboles plantados, la glorieta,
   las casas y los vecinos) está en el paquete paquetes/bulevar.js. Las bajadas están en AMP.caminos.
   Los ids de los huecos y de los solares no se cambian nunca (pueden estar en las partidas).
   ========================================================= */
const BV={
  y:2000, x0:60, x1:3140,
  puente:{x0:1846,x1:1994},
  glorieta:{x:1200,y:2000,r:118},
  casas:{ bellota:{x:130,y:1700,w:230,h:180,door:[245,1900]}, roque:{x:2620,y:1690,w:240,h:190,door:[2740,1900]} },
  solares:[ {id:'s1',x:700,y:1680,w:260,h:200},{id:'s2',x:1380,y:1680,w:260,h:200},{id:'s3',x:2120,y:1690,w:280,h:200},
    {id:'s4',x:130,y:2110,w:260,h:200},{id:'s5',x:660,y:2110,w:260,h:200},{id:'s6',x:1360,y:2110,w:260,h:200},{id:'s7',x:2140,y:2110,w:280,h:200},{id:'s8',x:2600,y:2110,w:260,h:200} ],
  bancos:[[400,1944],[1000,1944],[1640,1944],[2560,1944],[2960,1944],[560,2074],[1460,2074],[2160,2074],[2760,2074]],
  huecos:[]
};
// 16 huecos en el andén central, cada 150 px, sin la glorieta ni el puente (h1 … h16, de izquierda a derecha)
(()=>{ let n=0; for(let x=170;x<BV.x1-80;x+=150){ if(Math.abs(x-BV.glorieta.x)<150||(x>1800&&x<2040)) continue; n++; BV.huecos.push({id:'h'+n,x,y:BV.y+4}); } })();
function bvCerca(x,y,R,m){ return x>R.x-m&&x<R.x+R.w+m&&y>R.y-m&&y<R.y+R.h+m+40; }
/* ¿Hay sitio para un árbol del bosque aquí? (lejos de la avenida, la glorieta, las casas y los solares) */
function bvLibre(x,y){
  if(y>BV.y-130&&y<BV.y+120) return false;
  if(Math.hypot(x-BV.glorieta.x,y-BV.glorieta.y)<200) return false;
  if(Object.values(BV.casas).some(R=>bvCerca(x,y,R,70))) return false;
  if(BV.solares.some(R=>bvCerca(x,y,R,50))) return false;
  if(x>1830&&x<2010) return false;
  return true;
}
/* Fondo (una vez, en buildBG): avenida, andén, huecos, glorieta, puente */
function bvFondo(c){
  const Y=BV.y, x0=BV.x0, x1=BV.x1;
  c.fillStyle='#cfb47a'; roundRect(c,x0,Y-74,x1-x0,148,40); c.fill();
  c.fillStyle='#efe1bd'; roundRect(c,x0+6,Y-68,x1-x0-12,136,36); c.fill();
  c.strokeStyle='rgba(180,150,100,.35)'; c.lineWidth=2;
  for(let x=x0+30;x<x1-30;x+=28){ c.beginPath(); c.moveTo(x,Y-66); c.lineTo(x,Y-26); c.moveTo(x+14,Y+26); c.lineTo(x+14,Y+66); c.stroke(); }
  const nv=!!DECO.nieve; // en Navidad, el andén nevado
  c.fillStyle=nv?'#eef4fb':'#7fbf5e'; roundRect(c,x0+40,Y-20,x1-x0-80,40,20); c.fill(); c.strokeStyle=nv?'#a9bfd8':'#5e9b45'; c.lineWidth=3; roundRect(c,x0+40,Y-20,x1-x0-80,40,20); c.stroke();
  c.strokeStyle=nv?'rgba(150,180,215,.45)':'rgba(60,120,40,.4)'; c.lineWidth=2; for(let x=x0+60;x<x1-60;x+=17){ const yy=Y-12+seeded(x)*24; c.beginPath(); c.moveTo(x-2,yy); c.lineTo(x,yy-5); c.moveTo(x+2,yy); c.lineTo(x+1,yy-5); c.stroke(); }
  // huecos para árboles (alcorques)
  BV.huecos.forEach(h=>{ c.fillStyle='#8a5a36'; c.beginPath(); c.ellipse(h.x,h.y-2,22,10,0,0,Math.PI*2); c.fill(); ol(c,2); c.fillStyle='#6b4428'; c.beginPath(); c.ellipse(h.x,h.y-4,15,6,0,0,Math.PI*2); c.fill(); });
  // glorieta (el suelo; lo que se construya encima lo pone el paquete)
  const G=BV.glorieta;
  c.fillStyle='#cfb47a'; c.beginPath(); c.arc(G.x,G.y,G.r,0,Math.PI*2); c.fill(); c.fillStyle='#efe1bd'; c.beginPath(); c.arc(G.x,G.y,G.r-8,0,Math.PI*2); c.fill();
  c.strokeStyle='rgba(180,150,100,.45)'; c.lineWidth=2; for(let r=34;r<G.r-8;r+=22){ c.beginPath(); c.arc(G.x,G.y,r,0,Math.PI*2); c.stroke(); }
  signX(c,G.x-170,Y-96,'🌳 Bulevar de Villaovillo');
  // puente de madera sobre el río
  const P0=BV.puente; c.fillStyle='#b98a55'; roundRect(c,P0.x0,Y-82,P0.x1-P0.x0,164,12); c.fill(); ol(c,3);
  c.strokeStyle='rgba(90,60,30,.5)'; c.lineWidth=2; for(let x=P0.x0+16;x<P0.x1-4;x+=14){ c.beginPath(); c.moveTo(x,Y-78); c.lineTo(x,Y+78); c.stroke(); }
  [Y-82,Y+76].forEach(y=>{ roundRect(c,P0.x0-4,y-4,P0.x1-P0.x0+8,10,4); c.fillStyle='#8a5a36'; c.fill(); ol(c,2); });
}
/* Solares libres (debajo de todo, como las zonas cerradas): el paquete puede taparlos cuando haya algo construido */
function bvSolares(c){ BV.solares.forEach(R=>{ if(typeof bvSolarOcupado==='function'&&bvSolarOcupado(R.id)) return; if(!vis(R.x+R.w/2,R.y+R.h/2,R.w)) return;
  c.strokeStyle='#9a6338'; c.lineWidth=4; roundRect(c,R.x,R.y,R.w,R.h,18); c.setLineDash([14,9]); c.stroke(); c.setLineDash([]);
  c.fillStyle='rgba(255,255,255,.2)'; roundRect(c,R.x,R.y,R.w,R.h,18); c.fill();
  c.globalAlpha=.45; c.font='64px serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#000'; c.fillText('🏗️',R.x+R.w/2,R.y+R.h/2-24); c.globalAlpha=1;
  signX(c,R.x+R.w/2,R.y+R.h-26,'Solar libre'); }); }
/* Bancos del bulevar (las farolas están en AMP.farolas) */
function bvEntidades(E){ const c=vctx; BV.bancos.forEach(([x,y])=>{ if(vis(x,y)) E.push({y,d:()=>benchX(c,x,y)}); }); }
