"use strict";
/* =========================================================
   PAQUETE: LA GRANJA 🐄 (desde el 13 dic 2026; reglas en «La granja» de las Instrucciones vivas)
   Segunda obra del Taller de obras: Lía dibuja el plano cuando una de las dos llega a Telar 7 y
   cuesta 550 botones entre las dos (p.obras.a.granja). Se puede pagar antes del 8 de enero; la granja
   aparece con el pueblo ampliado (AMP.zonas.granja, 860×400) ese día, o el día que se termine.
   Dibujo elegido: granero rojo con silo en el centro y un corral a cada lado, uno por niña
   (DB.profiles[0] a la izquierda, [1] a la derecha), con su banderín, su cartel y su gallinero de cuento
   pintado de su color. Antes de terminarla se ve el prado con el solar (si ya tienen el plano).
   Al tocarla (terminada) se entra en el corral de la niña: paquetes/granja-corral.js. Animales: granja-animales.js.
   ========================================================= */
const GJ_OBRA=obra({ id:'granja', n:'Granja', e:'🐄', precio:550, req:{area:'telar',nivel:7},
  txt:'Un granero rojo con un corral para cada una. Remedios, la granjera, os venderá crías para cuidarlas.',
  donde:'Arriba, en el prado grande, cuando el pueblo crezca (desde el 8 de enero).',
  forma:[{t:'r',x:-48,y:-6,w:96,h:6,c:'#7fc06a'},{t:'r',x:-48,y:-22,w:26,h:16,c:'#b5d978'},{t:'r',x:22,y:-22,w:26,h:16,c:'#b5d978'},
    {t:'r',x:-17,y:-38,w:30,h:32,c:'#c8463c'},{t:'p',p:[[-21,-38],[-16,-50],[-7,-58],[3,-58],[12,-50],[17,-38]],c:'#e9e2d0'},
    {t:'r',x:-7,y:-22,w:10,h:16,c:'#f6f1e6'},{t:'r',x:15,y:-52,w:9,h:46,c:'#c3d1db'},{t:'c',x:19.5,y:-52,r:4.5,c:'#c8463c'}] });
paquete({ id:'granja', nombre:'La granja', emoji:'🐄', cuando:{logro:()=>ampActivo(), texto:'Con la otra orilla (8 de enero)'},
  info(){ const t=obraTotal('granja'); return obraHecha(GJ_OBRA)?'Construida':obraPlano(GJ_OBRA)?`Obra del Taller: ${Math.min(t,550)}/550`:'Plano: Telar 7'; },
  pruebas:[{t:'🐄 El sitio de la granja en el pueblo ampliado (10 ene)', q:'&fecha=2027-01-10'}] });

/* ---------- piezas del dibujo ---------- */
function gjSombra(c,x,y,w){ c.fillStyle='rgba(40,70,20,.2)'; c.beginPath(); c.ellipse(x,y,w,14,0,0,Math.PI*2); c.fill(); }
function gjPrado(c,r,col){ c.fillStyle=col||'#b5d978'; roundRect(c,r.x,r.y,r.w,r.h,26); c.fill();
  c.strokeStyle='rgba(70,120,40,.35)'; c.lineWidth=2; for(let k=0;k<26;k++){ const px=r.x+14+seeded(k+5100)*(r.w-28), py=r.y+14+seeded(k+5200)*(r.h-28); c.beginPath(); c.moveTo(px-4,py); c.lineTo(px-2,py-7); c.moveTo(px,py); c.lineTo(px,py-9); c.moveTo(px+4,py); c.lineTo(px+2,py-7); c.stroke(); } }
function gjTierra(c,x,y,rx,ry){ c.fillStyle='#d9b77e'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,Math.PI*2); c.fill(); c.fillStyle='rgba(150,110,60,.25)'; for(let k=0;k<10;k++){ c.beginPath(); c.arc(x+(seeded(k+5300)-.5)*rx*1.5,y+(seeded(k+5400)-.5)*ry*1.4,2.2,0,Math.PI*2); c.fill(); } }
function gjPoste(c,px,py,col){ roundRect(c,px-4,py-30,8,32,3); c.fillStyle=col; c.fill(); ol(c,2); }
function gjTramo(c,x1,y1,x2,y2,col){ for(const dy of [-10,-22]){ c.beginPath(); c.moveTo(x1,y1+dy); c.lineTo(x2,y2+dy); c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=6.5; c.stroke(); c.strokeStyle=col; c.lineWidth=3.6; c.stroke(); } }
function gjVallaAtras(c,r,col){ const n=Math.round(r.w/46), m=Math.round(r.h/46);
  gjTramo(c,r.x,r.y,r.x+r.w,r.y,col); for(let i=0;i<=n;i++) gjPoste(c,r.x+i*r.w/n,r.y,col);
  for(const sx of [r.x,r.x+r.w]){ gjTramo(c,sx,r.y,sx,r.y+r.h,col); for(let i=0;i<=m;i++) gjPoste(c,sx,r.y+i*r.h/m,col); } }
function gjVallaDelante(c,r,col,g0,g1){ const n=Math.round(r.w/46), st=r.w/n;
  for(let i=0;i<n;i++){ const a=r.x+i*st, b=a+st; if(b>g0&&a<g1) continue; gjTramo(c,a,r.y+r.h,b,r.y+r.h,col); }
  for(let i=0;i<=n;i++) gjPoste(c,r.x+i*st,r.y+r.h,col); }
function gjPaca(c,x,y,s){ s=s||1; roundRect(c,x-22*s,y-26*s,44*s,26*s,6*s); c.fillStyle='#e8c35a'; c.fill(); ol(c,2.4);
  c.strokeStyle='#c49a35'; c.lineWidth=1.6; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(x+k*8*s-3,y-22*s); c.lineTo(x+k*8*s+3,y-4*s); c.stroke(); }
  c.strokeStyle='#8a5a36'; c.lineWidth=2.4; for(const k of [-9,9]){ c.beginPath(); c.moveTo(x+k*s,y-26*s); c.lineTo(x+k*s,y); c.stroke(); } }
function gjAbrevadero(c,x,y){ roundRect(c,x-34,y-22,68,22,6); c.fillStyle='#9a6b3f'; c.fill(); ol(c,2.4); roundRect(c,x-28,y-20,56,8,4); c.fillStyle='#7cc4e8'; c.fill(); c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x-20,y-18,14,2); }
function gjVeleta(c,x,y){ c.strokeStyle=OUT; c.lineWidth=2.4; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-30); c.stroke(); c.beginPath(); c.moveTo(x-10,y-14); c.lineTo(x+10,y-14); c.stroke();
  const a=Math.sin(tGlobal*0.4)*0.25; c.save(); c.translate(x,y-30); c.scale(Math.cos(a),1);
  c.fillStyle=OUT; c.beginPath(); c.moveTo(-10,0); c.quadraticCurveTo(-6,-14,2,-12); c.lineTo(6,-18); c.lineTo(8,-10); c.quadraticCurveTo(14,-4,8,2); c.closePath(); c.fill(); c.restore(); }
function gjGallinero(c,gx,gy,col){
  c.strokeStyle=OUT; c.lineWidth=4; for(const px of [gx+6,gx+58]){ c.beginPath(); c.moveTo(px,gy); c.lineTo(px,gy-26); c.stroke(); }
  roundRect(c,gx,gy-66,64,40,8); c.fillStyle=col; c.fill(); ol(c,2.4);
  const techo=()=>{ c.beginPath(); c.moveTo(gx-8,gy-62); c.lineTo(gx+32,gy-90); c.lineTo(gx+72,gy-62); c.closePath(); };
  techo(); c.fillStyle='#e0b85a'; c.fill(); c.save(); techo(); c.clip(); c.strokeStyle='#c49a35'; c.lineWidth=1.6; for(let k=0;k<14;k++){ c.beginPath(); c.moveTo(gx-6+k*6,gy-92); c.lineTo(gx-8+k*6,gy-60); c.stroke(); } c.restore(); techo(); ol(c,2.4);
  c.beginPath(); c.arc(gx+32,gy-46,9,0,Math.PI*2); c.fillStyle='#5b3a24'; c.fill();
  c.beginPath(); c.moveTo(gx+24,gy-28); c.lineTo(gx-14,gy); c.lineTo(gx-4,gy); c.lineTo(gx+34,gy-28); c.closePath(); c.fillStyle='#c99560'; c.fill(); ol(c,2);
  c.strokeStyle='#7a5230'; c.lineWidth=1.4; for(let k=1;k<4;k++){ c.beginPath(); c.moveTo(gx+24-k*9.5,gy-28+k*7); c.lineTo(gx+34-k*9.5,gy-28+k*7); c.stroke(); } }
function gjBanderin(c,x,y,col){ c.strokeStyle=OUT; c.lineWidth=2.6; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-46); c.stroke();
  const o=Math.sin(tGlobal*3+x)*3; c.beginPath(); c.moveTo(x,y-46); c.quadraticCurveTo(x+13,y-42+o,x+26,y-38); c.quadraticCurveTo(x+13,y-34+o,x,y-30); c.closePath(); c.fillStyle=col; c.fill(); ol(c,2); }

/* ---------- los dos corrales: el de cada niña ---------- */
function gjCorrales(z){ return [{x:z.x+14,y:z.y+110,w:270,h:240,i:0},{x:z.x+z.w-284,y:z.y+110,w:270,h:240,i:1}]; }

/* ---------- la granja terminada ---------- */
function gjGranero(c,z){
  const bw=220, bh=230, rh=94, bx=z.x+z.w/2-bw/2-30, by=z.y+56, wy=by+rh-8, nt=nightLevel()>0.4;
  const sx=bx+bw+4, sy=by-6, sw=56, sh=bh+6; gjSombra(c,sx+sw/2,sy+sh,38);
  const g=c.createLinearGradient(sx,0,sx+sw,0); g.addColorStop(0,'#9fb4c4'); g.addColorStop(.45,'#d6e2ea'); g.addColorStop(1,'#8aa0b0');
  roundRect(c,sx,sy,sw,sh,6); c.fillStyle=g; c.fill(); ol(c,3);
  c.strokeStyle='rgba(74,52,36,.45)'; c.lineWidth=1.6; for(let k=1;k<8;k++){ c.beginPath(); c.moveTo(sx,sy+k*29); c.lineTo(sx+sw,sy+k*29); c.stroke(); }
  c.beginPath(); c.moveTo(sx-3,sy+4); c.quadraticCurveTo(sx+sw/2,sy-38,sx+sw+3,sy+4); c.closePath(); c.fillStyle='#c8463c'; c.fill(); ol(c,3);
  gjSombra(c,bx+bw/2+8,by+bh+2,bw*0.56);
  roundRect(c,bx+6,wy,bw-12,bh-rh+8,8); c.fillStyle='#c8463c'; c.fill();
  c.save(); roundRect(c,bx+6,wy,bw-12,bh-rh+8,8); c.clip(); c.strokeStyle='rgba(120,30,25,.35)'; c.lineWidth=2; for(let px=bx+16;px<bx+bw;px+=14){ c.beginPath(); c.moveTo(px,wy); c.lineTo(px,by+bh); c.stroke(); } c.restore();
  roundRect(c,bx+6,wy,bw-12,bh-rh+8,8); ol(c,3);
  const R=()=>{ c.beginPath(); c.moveTo(bx-10,by+rh); c.lineTo(bx+bw*0.07,by+rh*0.42); c.lineTo(bx+bw*0.3,by); c.lineTo(bx+bw*0.7,by); c.lineTo(bx+bw*0.93,by+rh*0.42); c.lineTo(bx+bw+10,by+rh); c.closePath(); };
  R(); c.fillStyle='#e9e2d0'; c.fill(); c.save(); R(); c.clip(); c.fillStyle='#c8463c'; c.beginPath(); c.moveTo(bx+bw*0.16,by+rh); c.lineTo(bx+bw*0.24,by+rh*0.4); c.lineTo(bx+bw*0.36,by+12); c.lineTo(bx+bw*0.64,by+12); c.lineTo(bx+bw*0.76,by+rh*0.4); c.lineTo(bx+bw*0.84,by+rh); c.closePath(); c.fill(); ol(c,2.4); c.restore(); R(); ol(c,3);
  if(typeof adorna==='function') adorna(c,'tejado',{x:bx,y:by,w:bw,h:bh,rh});
  const hx=bx+bw/2-23, hy=by+28; roundRect(c,hx,hy,46,38,5); c.fillStyle='#5b3a24'; c.fill(); ol(c,2.6); c.fillStyle='#e8c35a'; c.beginPath(); c.moveTo(hx+4,hy+38); c.quadraticCurveTo(hx+23,hy+12,hx+42,hy+38); c.fill(); c.strokeStyle='#f6f1e6'; c.lineWidth=3; c.strokeRect(hx+3,hy+3,40,32);
  const dw=92, dh=92, dx=bx+bw/2-dw/2, dy=by+bh-dh; roundRect(c,dx,dy,dw,dh,5); c.fillStyle='#b23a31'; c.fill(); ol(c,2.6);
  c.strokeStyle='#f6f1e6'; c.lineWidth=6; c.strokeRect(dx+4,dy+4,dw-8,dh-8); c.beginPath(); c.moveTo(dx+dw/2,dy+4); c.lineTo(dx+dw/2,dy+dh-4);
  for(const [a,b] of [[dx+6,dx+dw/2-3],[dx+dw/2+3,dx+dw-6]]){ c.moveTo(a,dy+6); c.lineTo(b,dy+dh-6); c.moveTo(b,dy+6); c.lineTo(a,dy+dh-6); } c.stroke();
  for(const wx of [bx+20,bx+bw-56]){ roundRect(c,wx,wy+38,36,30,4); c.fillStyle=nt?'#ffd27a':'#ffe9a8'; c.fill(); ol(c,2.4); if(nt&&curScreen==='village') NIGHTWINS.push([wx,wy+38,36,30]);
    c.strokeStyle='#f6f1e6'; c.lineWidth=3; c.beginPath(); c.moveTo(wx+18,wy+38); c.lineTo(wx+18,wy+68); c.moveTo(wx,wy+53); c.lineTo(wx+36,wy+53); c.stroke(); }
  if(typeof adorna==='function') adorna(c,'fachada',{x:bx,y:by,w:bw,h:bh,rh,wy,wh:bh-rh,dw,dh});
  gjVeleta(c,bx+bw/2,by+2);
  gjPaca(c,sx+sw/2-4,by+bh+10,0.9); gjPaca(c,sx+sw/2+18,by+bh+18,0.8);
  signX(c,bx+bw/2,by+bh+28,'🐄 Granja');
}
function gjDibuja(c,b){
  const z=b, hecha=obraHecha(GJ_OBRA);
  if(!hecha){ // el prado: con el plano, el solar de la obra; sin él, una pista de Lía
    if(!obraPlano(GJ_OBRA)){ signX(c,z.x+z.w/2,z.y+z.h-40,'📐 Lía tiene una idea…'); return; }
    const cx=z.x+z.w/2, by=z.y+z.h-30;
    gjTierra(c,cx,by-60,190,60);
    c.strokeStyle=OUT; c.lineWidth=2.4; for(let px=cx-180;px<=cx+180;px+=30){ c.beginPath(); c.moveTo(px,by-110); c.lineTo(px,by-136); c.stroke(); }
    c.beginPath(); c.moveTo(cx-180,by-128); c.lineTo(cx+180,by-128); c.strokeStyle='#f4c430'; c.lineWidth=2.6; c.stroke();
    tallerTroncos(c,cx-40,by-36,5); gjPaca(c,cx+70,by-30);
    signX(c,cx,by-160,'🐄 Granja '+Math.min(GJ_OBRA.precio,obraTotal('granja'))+'/'+GJ_OBRA.precio);
    return;
  }
  const cs=gjCorrales(z);
  gjTierra(c,z.x+z.w/2,z.y+338,130,34);
  cs.forEach(r=>{ gjPrado(c,r); gjVallaAtras(c,r,'#f6f1e6'); });
  gjGranero(c,z);
  cs.forEach(r=>{ const q=DB.profiles[r.i], col=q?q.color:'#c9b89a';
    gjGallinero(c,r.i?r.x+r.w-96:r.x+30,r.y+96,col); gjAbrevadero(c,r.i?r.x+70:r.x+r.w-70,r.y+66); gjBanderin(c,r.i?r.x+r.w-8:r.x+8,r.y+2,col); });
  if(typeof gjEnCorral==='function') cs.forEach(r=>gjEnCorral(c,r,DB.profiles[r.i])); // los animales (paso 4)
  cs.forEach(r=>{ const q=DB.profiles[r.i], g0=r.i?r.x+14:r.x+r.w-74; gjVallaDelante(c,r,'#f6f1e6',g0,g0+60); if(q) huCartel(c,r.x+r.w/2,r.y+r.h+26,q.name,q.color); });
}
/* ---------- tocar la granja ---------- */
function gjCorralEn(x,y){ const z=AMP.zonas.granja; return gjCorrales(z).find(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y-30&&y<=r.y+r.h+40); }
async function gjAbre(){
  if(!obraHecha(GJ_OBRA)){
    if(obraPlano(GJ_OBRA)) return openTaller('granja');
    return say({face:'🦦',name:NPCS.lia.n,text:'En este prado tengo pensado algo grande… Cuando una de las dos sea muy buena tejedora en el telar, os enseñaré el plano.'});
  }
  if(VISIT){ const i=await elegirNina('¿El corral de quién?'); if(i==null) return; return openCorral(DB.profiles[i],{visita:1}); }
  return openCorral(P());
}
edificio({ id:'granja', ...AMP.zonas.granja, door:AMP.puertas.granja, luz:true, activo:()=>AMPLIO,
  ve:b=>vis(b.x+b.w/2,b.y+b.h/2,Math.max(b.w,b.h)),
  dibuja:(c,b)=>gjDibuja(c,b), abre:()=>gjAbre(), alcalde:()=>gjAbre(),
  mapa:{etiqueta:()=>obraHecha(GJ_OBRA)?'🐄 Granja':'🐄 🔒'} });
