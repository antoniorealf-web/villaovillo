"use strict";
/* =========================================================
   PUEBLO LIGERO: piezas guardadas como imagen (desde el 22 dic 2026)
   ---------------------------------------------------------
   Antes, cada fotograma se volvía a dibujar todo el pueblo trazo a trazo (más de 3.000 trazos). Ahora cada cosa que
   no se mueve de sitio (árbol, arbusto, casa, jardín…) se dibuja una vez en su propio lienzo y en cada fotograma solo
   se coloca esa imagen. El aspecto es el mismo (lo comprueba pruebas/pueblo_ligero.py).
   - pieza(c,id,caja,ritmo,fn,vaiven): algo con sitio fijo. caja = [x0,y0,x1,y1] en coordenadas del mundo; tiene que caber entero.
     ritmo = cada cuántos ms se vuelve a dibujar (0 = nunca): banderas, ruedas, luces. Como mucho PIE.POR piezas por fotograma.
   - sello(c,id,x,y,caja,ritmo,fn): dibujo repetido igual en muchos sitios (arbustos, bancos, flores); caja y fn, alrededor de 0,0.
   - Lo que un dibujo apunta aparte (ventanas encendidas, bombillas, humo) se guarda con la pieza y se repite al colocarla:
     una lista nueva de ese tipo se añade a PZ_LISTAS.
   - Lo que anda (niñas, vecinos, patos, perro) se sigue dibujando en vivo.
   - El fondo (BGC) se coloca en baldosas ya escaladas (pzFondo).
   PIE.on=false dibuja como antes, sin guardar nada (lo usa la prueba).
   ========================================================= */
const PIE={on:true, m:new Map(), clave:'', k:1, cx:0, cy:0, n:0, px:0, nueva:true, humo:null, POR:2, TOPE:9e6};
const PZ_LISTAS=[()=>NIGHTWINS];
function pzVacia(){ PIE.m.clear(); PIE.px=0; PIE.nueva=true; }
function pzRefresca(){ PIE.nueva=true; } // al volver al pueblo: todo lo que cambia se dibuja de nuevo en el primer fotograma
/* Al empezar cada fotograma: cámara en píxeles enteros y qué piezas toca volver a dibujar */
function pzInicio(k){
  const cl=k.toFixed(4)+'|'+BG_KEY+'|'+(DECO.adorna?1:0); if(cl!==PIE.clave){ pzVacia(); PIE.clave=cl; }
  PIE.k=k; PIE.cx=Math.round(cam.x*k); PIE.cy=Math.round(cam.y*k); PIE.n++;
  const t=performance.now(), l=[];
  PIE.m.forEach(z=>{ z.toca=false; if(z.ritmo&&z.n>=PIE.n-2&&(PIE.nueva||t-z.t>=z.ritmo)) l.push(z); else if(z.ritmo&&PIE.nueva) z.t=-1e9; });
  if(!PIE.nueva&&l.length>PIE.POR){ l.sort((a,b)=>(t-b.t)/b.ritmo-(t-a.t)/a.ritmo); l.length=PIE.POR; }
  l.forEach(z=>{ z.toca=true; }); PIE.nueva=false;
  if(PIE.px>PIE.TOPE){ const v=[...PIE.m].filter(([,z])=>z.n<PIE.n-1).sort((a,b)=>a[1].n-b[1].n); for(const [id,z] of v){ if(PIE.px<PIE.TOPE*0.7) break; PIE.px-=z.cv.width*z.cv.height; z.cv.width=z.cv.height=0; PIE.m.delete(id); } }
}
function pzHaz(id,bx,by,w,h,ritmo,fn){
  let z=PIE.m.get(id);
  if(z&&(z.cv.width!==w||z.cv.height!==h||z.bx!==bx||z.by!==by)){ PIE.px-=z.cv.width*z.cv.height; PIE.m.delete(id); z=null; }
  if(z&&!z.toca&&!(z.t<0)){ z.n=PIE.n; return z; }
  if(!z){ const cv=document.createElement('canvas'); cv.width=w; cv.height=h; z={cv,g:cv.getContext('2d'),bx,by}; PIE.m.set(id,z); PIE.px+=w*h; }
  const g=z.g, L=PZ_LISTAS.map(f=>f()), n0=L.map(a=>a.length), humo=PIE.humo;
  g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.clearRect(0,0,w,h); g.setTransform(PIE.k,0,0,PIE.k,-bx,-by); PIE.humo=[];
  g.save(); try{ fn(g); }catch(e){ apuntaFallo(e,'pueblo:pieza '+id); } g.restore();
  z.humo=PIE.humo; PIE.humo=humo; z.listas=L.map((a,i)=>a.splice(n0[i])); // se vuelven a apuntar al colocarla
  z.t=performance.now(); z.ritmo=ritmo; z.n=PIE.n; z.toca=false;
  return z;
}
function pzPon(c,z,px,py,vaiven,base){
  if(vaiven) c.setTransform(1,0,-vaiven,1,px+vaiven*base,py); else c.setTransform(1,0,0,1,px,py);
  c.drawImage(z.cv,0,0); c.setTransform(PIE.k,0,0,PIE.k,-PIE.cx,-PIE.cy);
}
function pieza(c,id,caja,ritmo,fn,vaiven){
  if(!PIE.on) return fn(c);
  const [x0,y0,x1,y1]=caja, k=PIE.k; if(x1<cam.x-80||x0>cam.x+viewW+80||y1<cam.y-80||y0>cam.y+viewH+80) return;
  const bx=Math.floor(x0*k), by=Math.floor(y0*k), z=pzHaz(id,bx,by,Math.ceil(x1*k)-bx,Math.ceil(y1*k)-by,ritmo,fn);
  z.listas.forEach((a,i)=>{ if(a.length) PZ_LISTAS[i]().push(...a); });
  pzPon(c,z,bx-PIE.cx,by-PIE.cy,vaiven?vaiven[0]:0,vaiven?vaiven[1]*k-by:0);
  z.humo.forEach(([x,y])=>smoke(c,x,y));
}
function sello(c,id,x,y,caja,ritmo,fn){
  if(!PIE.on){ c.save(); c.translate(x,y); fn(c); c.restore(); return; }
  const [x0,y0,x1,y1]=caja, k=PIE.k; if(x+x1<cam.x||x+x0>cam.x+viewW||y+y1<cam.y||y+y0>cam.y+viewH) return;
  const bx=Math.floor(x0*k), by=Math.floor(y0*k);
  pzPon(c,pzHaz('s:'+id,bx,by,Math.ceil(x1*k)-bx,Math.ceil(y1*k)-by,ritmo,fn),Math.round(x*k)+bx-PIE.cx,Math.round(y*k)+by-PIE.cy);
}
/* Árboles: la imagen es fija y el viento la inclina un poco */
function pzArbol(c,t,fruta){
  const pino=t.k==='pine', v=pino?1.2:1.3, dib=g=>{ const t0=tGlobal; if(PIE.on) tGlobal=-t.i/v; try{ pino?treePine(g,t.x,t.y,t.s,t.i):treeRound(g,t.x,t.y,t.s,t.i,fruta); }finally{ tGlobal=t0; } };
  const s=t.s; pieza(c,'arb:'+t.x.toFixed(1)+','+t.y.toFixed(1),[t.x-44*s,t.y-98*s,t.x+44*s,t.y+15*s],0,dib,[Math.sin(tGlobal*v+t.i)*(pino?0.012:0.017),t.y-8*s]);
}
function pzArbusto(c,x,y,fl){ sello(c,'arbusto'+(fl?1:0),x,y,[-28,-34,28,8],0,g=>bushX(g,0,0,fl)); }
function pzRoca(c,x,y,s){ sello(c,'roca'+s,x,y,[-26*s,-28*s,26*s,8],0,g=>rockX(g,0,0,s)); }
function pzBanco(c,x,y){ sello(c,'banco',x,y,[-34,-32,34,8],0,g=>benchX(g,0,0)); }
function pzFarola(c,x,y){ sello(c,'farola',x,y,[-20,-86,20,5],150,g=>lampX(g,0,0)); }
/* Fondo en baldosas de 512 píxeles, solo las que se ven */
const PZ_B=512;
function pzFondo(c){
  if(!BGC) return; const k=PIE.k, w=vcanvas.width, h=vcanvas.height;
  if(!PIE.on){ c.drawImage(BGC,0,WY0); return; }
  c.setTransform(1,0,0,1,0,0);
  for(let j=Math.floor(PIE.cy/PZ_B); j*PZ_B<PIE.cy+h; j++) for(let i=Math.floor(PIE.cx/PZ_B); i*PZ_B<PIE.cx+w; i++){
    const id='bal:'+i+','+j; let z=PIE.m.get(id);
    if(!z){ const cv=document.createElement('canvas'); cv.width=cv.height=PZ_B; const g=cv.getContext('2d',{willReadFrequently:true}); g.setTransform(k,0,0,k,-i*PZ_B,-j*PZ_B); g.drawImage(BGC,0,WY0);
      z={cv,g,t:0,ritmo:0}; PIE.m.set(id,z); PIE.px+=PZ_B*PZ_B; }
    z.n=PIE.n; c.drawImage(z.cv,i*PZ_B-PIE.cx,j*PZ_B-PIE.cy); }
  c.setTransform(k,0,0,k,-PIE.cx,-PIE.cy);
}
/* Flores de los caminos: los sitios se calculan solo cuando cambian */
let PZ_FL={k:'',l:[]};
function pzFlores(nf){
  const k=nf+'|'+edificiosActivos().map(e=>e.id).join(); if(PZ_FL.k===k) return PZ_FL.l;
  const l=[]; for(let i=0;i<nf;i++){ const r=ROADS[i%ROADS.length], a=r[0], b=r[r.length-1]; const t=0.12+seeded(i+500)*0.76; const x=a[0]+(b[0]-a[0])*t, y=a[1]+(b[1]-a[1])*t; const side=(i%2?1:-1)*(30+seeded(i)*12); const ang=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2; const fx=x+Math.cos(ang)*side, fy=y+Math.sin(ang)*side; if(!insideBuilding(fx,fy)) l.push([fx,fy,i%5]); }
  PZ_FL={k,l}; return l;
}
/* Resplandor redondo de un color, listo para colocar (de noche): más barato que un degradado nuevo cada vez */
const BRILLOS={};
function brillo(c,x,y,r,rgb,a){
  let s=BRILLOS[rgb]; if(!s){ s=BRILLOS[rgb]=document.createElement('canvas'); s.width=s.height=128; const g=s.getContext('2d'), d=g.createRadialGradient(64,64,0,64,64,64); d.addColorStop(0,`rgba(${rgb},1)`); d.addColorStop(1,`rgba(${rgb},0)`); g.fillStyle=d; g.fillRect(0,0,128,128); }
  if(a<=0) return; c.globalAlpha=Math.min(1,a); c.drawImage(s,x-r,y-r,r*2,r*2); c.globalAlpha=1;
}

/* ---------- nitidez según la tablet ----------
   Si el pueblo va a menos de unos 30 fotogramas por segundo, baja un escalón la nitidez (1,5 → 1,25 → 1) y lo recuerda en esa
   tablet hasta la versión siguiente. No es parte de la partida. dprJuego() lo usan todos los lienzos grandes. */
const CAL={K:'villaovillo.calidad', tope:9, l:[], v:((document.querySelector('meta[name="villa-version"]')||{}).content)||''};
try{ const o=JSON.parse(localStorage.getItem(CAL.K)||'null'); if(o&&o.v===CAL.v&&o.t>=1) CAL.tope=o.t; }catch(e){}
function dprJuego(max){ return Math.min(window.devicePixelRatio||1,max||9,CAL.tope); }
function calMide(ms){
  if(ms>400){ CAL.l.length=0; return; } CAL.l.push(ms); if(CAL.l.length<90) return; // unos 3 segundos seguidos
  const m=CAL.l.slice(20).sort((a,b)=>a-b)[35]; CAL.l.length=0; CAL.ms=m;
  const d=dprJuego(); if(m<=34||d<=1) return;
  CAL.tope=d>1.5?1.5:d>1.25?1.25:1;
  try{ localStorage.setItem(CAL.K,JSON.stringify({v:CAL.v,t:CAL.tope})); }catch(e){}
  resizeVillage();
}
