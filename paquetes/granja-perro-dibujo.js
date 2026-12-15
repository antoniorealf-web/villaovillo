"use strict";
/* =========================================================
   GRANJA · el perro pastor: dibujo (desde el 15 dic 2026)
   gjPerroDibuja(c, raza, etapa 0 cachorro · 1 joven · 2 adulto, o)
   Vista de lado mirando a la derecha; (0,0) = el suelo bajo el perro (el centro del cuerpo).
   Razas (GJ_PERRO_RAZA): 'collie' (Berta, grupo 9: negro y blanco, orejas medio caídas, cola de pluma) y
   'corgi' (Cintia, grupo 6: canela y blanco, orejas grandes de punta, patas cortas, culete de algodón).
   o: {t, pose, ph (fase del paso), sc, flip, blink, boca 0 cerrada · 1 jadeo · 2 ladrido, cola (velocidad del meneo),
       ladea (cabeza ladeada, -1..1), mira (cabeza arriba, 0..1), oreja (orejas hacia atrás, 0..1), collar (color),
       pañuelo (color), acc {cuello, cabeza, lomo} (accesorios: granja-perro-acc.js), pelota (en la boca), pata (dar la pata), sucio, zzz}
   Posturas (pose): 'quieto', 'anda', 'corre', 'sentado', 'tumbado', 'duerme', 'reverencia' (invita a jugar),
   'pata' (sentado dando la pata), 'muerto' (panza arriba), 'salta', 'rasca' (se rasca la oreja).
   ========================================================= */
const GJ_PERRO_RAZA={
  collie:{n:'Border collie',leg:25,by:-44,rx:31,ry:15,hx:39,hy:-67,hr:14.5,hoc:14,col:'#2c2c34',col2:'#3c3c46',bl:'#fbf7ef',ojo:'#5a3a22',
    oreja:'semi',cola:'pluma',lw:7.5,sit:0.5,nariz:'#1c1c22',lengua:'#f07a8a',ruff:1},
  corgi:{n:'Corgi',leg:12,by:-27,rx:34,ry:15,hx:41,hy:-47,hr:15,hoc:11.5,col:'#e3893a',col2:'#ee9d55',bl:'#fff8ee',ojo:'#4a2a16',
    oreja:'punta',cola:'pompon',lw:9,sit:0.3,nariz:'#2a1d18',lengua:'#f07a8a',ruff:0}
};
const GJP_ESC=[0.6,0.82,1], GJP_CAB=[1.4,1.15,1], GJP_PATA=[0.72,0.9,1];

function gjpPata(c,x,y,a1,l1,a2,l2,w,col,pie,out){ // pata de dos tramos desde la cadera/hombro; a = ángulo desde la vertical (+ = adelante)
  const kx=x+Math.sin(a1)*l1, ky=y+Math.cos(a1)*l1, fx=kx+Math.sin(a1+a2)*l2, fy=ky+Math.cos(a1+a2)*l2;
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=OUT; c.lineWidth=w+4.4; c.beginPath(); c.moveTo(x,y); c.lineTo(kx,ky); c.lineTo(fx,fy); c.stroke();
  c.strokeStyle=col; c.lineWidth=w; c.stroke();
  if(pie){ c.strokeStyle=pie; c.lineWidth=w; c.beginPath(); c.moveTo(kx+(fx-kx)*0.45,ky+(fy-ky)*0.45); c.lineTo(fx,fy); c.stroke(); }
  if(out!==false){ c.beginPath(); c.ellipse(fx+w*0.35,fy,w*0.72,w*0.48,0,0,Math.PI*2); c.fillStyle=pie||col; c.fill(); c.lineWidth=1.8; c.strokeStyle=OUT; c.stroke(); }
  return [fx,fy];
}
function gjpPataRecta(c,x,y,fx,fy,w,col,pie){ // de un punto a otro (patas apoyadas)
  c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=w+4.4; c.beginPath(); c.moveTo(x,y); c.lineTo(fx,fy); c.stroke(); c.strokeStyle=col; c.lineWidth=w; c.stroke();
  if(pie){ c.strokeStyle=pie; c.beginPath(); c.moveTo(x+(fx-x)*0.5,y+(fy-y)*0.5); c.lineTo(fx,fy); c.stroke(); }
  c.beginPath(); c.ellipse(fx+w*0.35,fy,w*0.72,w*0.48,0,0,Math.PI*2); c.fillStyle=pie||col; c.fill(); c.lineWidth=1.8; c.strokeStyle=OUT; c.stroke();
}

/* ---------- la cabeza (en su sitio: (0,0) = centro de la cabeza) ---------- */
function gjpCabeza(c,R,o,e){
  const t=o.t||0, r=R.hr, h=R.hoc, boca=o.boca||0, ojoCerrado=o.blink||o.pose==='duerme'||o.pose==='muerto'||o.feliz>1;
  const orAtras=Math.max(0,Math.min(1,o.oreja||0)), twitch=Math.max(0,Math.sin(t*0.9+1.3))>0.985?0.35:0;
  // oreja de detrás
  const oreja=(lado)=>{ const dx=lado?-r*0.25:r*0.15, oscura=lado?shade(R.col,-0.2):R.col;
    c.save(); c.translate(dx-r*0.15,-r*0.72);
    if(R.oreja==='punta'){ c.rotate(-0.12-orAtras*0.9-(lado?0.25:0)+twitch*(lado?0:1));
      c.beginPath(); c.moveTo(-r*0.42,0); c.quadraticCurveTo(-r*0.35,-r*1.05,-r*0.02,-r*1.38); c.quadraticCurveTo(r*0.25,-r*0.9,r*0.42,0); c.closePath(); fillOl(c,oscura,2.2);
      if(!lado){ c.beginPath(); c.moveTo(-r*0.22,-r*0.08); c.quadraticCurveTo(-r*0.16,-r*0.8,-r*0.03,-r*1.08); c.quadraticCurveTo(r*0.12,-r*0.7,r*0.22,-r*0.08); c.closePath(); c.fillStyle='#f5b3b8'; c.fill(); } }
    else { c.rotate(-0.25-orAtras*0.8-(lado?0.3:0)+twitch*(lado?0:0.8));
      c.beginPath(); c.moveTo(-r*0.4,0); c.quadraticCurveTo(-r*0.32,-r*0.75,-r*0.02,-r*0.92); c.quadraticCurveTo(r*0.2,-r*0.62,r*0.4,0); c.closePath(); fillOl(c,oscura,2.2);
      // punta doblada hacia delante
      c.beginPath(); c.moveTo(-r*0.12,-r*0.8); c.quadraticCurveTo(r*0.35,-r*0.88,r*0.42,-r*0.55); c.quadraticCurveTo(r*0.18,-r*0.58,r*0.02,-r*0.62); c.closePath(); fillOl(c,shade(oscura,0.08),1.8); }
    c.restore(); };
  oreja(1);
  // cabeza
  c.beginPath(); c.ellipse(0,0,r,r*0.92,0,0,Math.PI*2); c.fillStyle=R.col; c.fill(); ol(c,2.4);
  // hocico (blanco) y mancha blanca de la frente (collie) o cara canela con hocico blanco (corgi)
  if(R.ruff){ c.beginPath(); c.moveTo(r*0.05,-r*0.95); c.quadraticCurveTo(r*0.28,-r*0.4,r*0.38,r*0.05); c.lineTo(-r*0.05,r*0.3); c.quadraticCurveTo(-r*0.05,-r*0.4,-r*0.08,-r*0.92); c.closePath(); c.fillStyle=R.bl; c.fill(); }
  const hx=r*0.55, hy=r*0.3, abre=boca===2?0.9:boca===1?0.45:0, jade=boca===1?Math.sin(t*12)*0.12:0;
  // mandíbula de abajo (se abre)
  c.save(); c.translate(hx-r*0.1,hy+r*0.12); c.rotate(abre*0.42+jade*0.3);
  c.beginPath(); c.ellipse(h*0.42,r*0.06,h*0.62,r*0.22,0,0,Math.PI*2); c.fillStyle=R.bl; c.fill(); ol(c,2);
  if(abre>0){ c.beginPath(); c.ellipse(h*0.38,-r*0.05,h*0.48,r*0.14,0,0,Math.PI); c.fillStyle='#7a2a30'; c.fill();
    const lg=boca===1?r*0.55+Math.sin(t*12)*r*0.08:r*0.25; c.beginPath(); c.ellipse(h*0.5,r*0.08+lg*0.35,h*0.28,lg*0.6,0.15,0,Math.PI*2); c.fillStyle=R.lengua; c.fill(); ol(c,1.6);
    c.strokeStyle=shade(R.lengua,-0.25); c.lineWidth=1.2; c.beginPath(); c.moveTo(h*0.5,r*0.1); c.lineTo(h*0.52,r*0.1+lg*0.6); c.stroke(); }
  c.restore();
  // morro de arriba
  c.beginPath(); c.ellipse(hx+h*0.38,hy-r*0.05,h*0.72,r*0.34,-0.05,0,Math.PI*2); c.fillStyle=R.bl; c.fill(); ol(c,2.2);
  if(!R.ruff){ c.beginPath(); c.ellipse(hx-r*0.12,hy-r*0.35,r*0.36,r*0.2,0.5,0,Math.PI*2); c.fillStyle=R.col; c.fill(); }
  // nariz
  c.beginPath(); c.ellipse(hx+h*1.05,hy-r*0.17,r*0.2,r*0.15,0,0,Math.PI*2); c.fillStyle=R.nariz; c.fill(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(hx+h*1.0,hy-r*0.23,r*0.07,r*0.04,0,0,Math.PI*2); c.fill();
  // boca cerrada: sonrisa
  if(!abre){ c.strokeStyle=OUT; c.lineWidth=1.6; c.beginPath(); c.moveTo(hx+h*1.02,hy-r*0.02); c.quadraticCurveTo(hx+h*0.85,hy+r*0.22,hx+h*0.55,hy+r*0.12); c.stroke(); }
  // ojo (uno, de lado) con ceja que se mueve
  const ex=r*0.3, ey=-r*0.18, er=r*(e===0?0.21:0.17);
  if(o.pose==='muerto'){ c.strokeStyle=OUT; c.lineWidth=1.8; c.beginPath(); c.moveTo(ex-er,ey-er); c.lineTo(ex+er,ey+er); c.moveTo(ex+er,ey-er); c.lineTo(ex-er,ey+er); c.stroke(); }
  else if(ojoCerrado){ c.strokeStyle=OUT; c.lineWidth=2; c.beginPath(); if(o.feliz>1){ c.moveTo(ex-er,ey+er*0.3); c.quadraticCurveTo(ex,ey-er*1.1,ex+er,ey+er*0.3); } else { c.moveTo(ex-er,ey); c.quadraticCurveTo(ex,ey+er*0.9,ex+er,ey); } c.stroke(); }
  else { c.fillStyle=R.ruff?'#fff':'#fff'; c.beginPath(); c.ellipse(ex,ey,er*1.15,er*1.3,0,0,Math.PI*2); c.fill();
    c.fillStyle=R.ojo; c.beginPath(); c.ellipse(ex+er*0.15,ey+er*0.05,er,er*1.15,0,0,Math.PI*2); c.fill();
    c.fillStyle='#151010'; c.beginPath(); c.ellipse(ex+er*0.22,ey+er*0.1,er*0.55,er*0.65,0,0,Math.PI*2); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+er*0.5,ey-er*0.4,er*0.38,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(ex-er*0.1,ey+er*0.45,er*0.16,0,Math.PI*2); c.fill(); }
  // ceja (se levanta cuando ladea la cabeza o está atenta)
  const cej=(o.ladea?0.25:0)+(o.mira?0.2:0); c.strokeStyle=R.ruff?'#8a7f78':shade(R.col,-0.35); c.lineWidth=2; c.beginPath(); c.moveTo(ex-er*0.6,ey-er*1.75-cej*er*2); c.quadraticCurveTo(ex+er*0.2,ey-er*2.1-cej*er*2,ex+er*0.9,ey-er*1.55-cej*er); c.stroke();
  // mejilla
  c.fillStyle='rgba(255,120,130,.35)'; c.beginPath(); c.ellipse(r*0.32,r*0.42,r*0.2,r*0.12,0,0,Math.PI*2); c.fill();
  oreja(0);
  if(o.pelota){ c.save(); c.translate(hx+h*0.8,hy+r*0.3); gjpPelota(c,0,0,r*0.42); c.restore(); }
}
function gjpPelota(c,x,y,r){ c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fillStyle='#d9e84a'; c.fill(); ol(c,2); c.strokeStyle='#fff'; c.lineWidth=Math.max(1.2,r*0.18); c.beginPath(); c.arc(x-r*0.9,y,r*0.75,-0.9,0.9); c.stroke(); c.beginPath(); c.arc(x+r*0.9,y,r*0.75,Math.PI-0.9,Math.PI+0.9); c.stroke(); }

/* ---------- la cola ---------- */
function gjpCola(c,R,o,ang){
  const t=o.t||0, v=o.cola==null?2:o.cola, wag=v?Math.sin(t*v*4.2)*(0.18+Math.min(0.5,v*0.09)):Math.sin(t*1.2)*0.05;
  c.save(); c.rotate(ang+wag);
  if(R.cola==='pluma'){ // larga, curva y con la punta blanca
    c.beginPath(); c.moveTo(2,-5); c.bezierCurveTo(-14,-2,-26,6,-34,-6); c.bezierCurveTo(-36,-12,-30,-14,-28,-9); c.bezierCurveTo(-22,0,-12,6,2,6); c.closePath(); fillOl(c,R.col,2.2);
    c.beginPath(); c.moveTo(-26,-3); c.bezierCurveTo(-30,-1,-34,-3,-34,-6); c.bezierCurveTo(-36,-12,-30,-14,-28,-9); c.closePath(); c.fillStyle=R.bl; c.fill(); c.lineWidth=1.6; c.strokeStyle=OUT; c.stroke();
    c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=1.2; for(const k of [0.3,0.55]){ c.beginPath(); c.moveTo(-34*k,2-6*k); c.lineTo(-34*k-6,6-6*k); c.stroke(); } }
  else { // pompón de algodón
    c.beginPath(); c.moveTo(2,-5); c.quadraticCurveTo(-8,-12,-15,-10); c.quadraticCurveTo(-21,-4,-14,2); c.quadraticCurveTo(-6,6,2,5); c.closePath(); fillOl(c,R.col,2.2);
    c.beginPath(); c.ellipse(-14,-6,4.5,3.5,0.4,0,Math.PI*2); c.fillStyle=R.bl; c.fill(); }
  c.restore();
}

/* ---------- el perro entero ---------- */
function gjPerroDibuja(c,raza,e,o){
  o=o||{}; const R=GJ_PERRO_RAZA[raza]||GJ_PERRO_RAZA.collie, t=o.t||0, pose=o.pose||'quieto', ph=o.ph||0;
  c.save(); if(o.flip) c.scale(-1,1); const S=GJP_ESC[e]*(o.sc||1); c.scale(S,S);
  const leg=R.leg*GJP_PATA[e], rx=R.rx*(e===0?0.88:1), ry=R.ry*(e===0?1.05:1), lw=R.lw*(e===0?1.1:1);
  const oscuro=shade(R.col,-0.18), pie=R.bl;
  // sombra
  c.fillStyle='rgba(60,40,20,.2)'; c.beginPath(); c.ellipse(4,1,rx*1.25,rx*0.24,0,0,Math.PI*2); c.fill();
  // postura: cuerpo (centro, giro), cadera y hombro
  let by=-(leg+ry*0.72), rot=0, piv=[0,0], dy=0;
  const sentado=pose==='sentado'||pose==='pata'||pose==='rasca', tumb=pose==='tumbado'||pose==='duerme';
  if(pose==='anda') dy=-Math.abs(Math.sin(ph))*1.6;
  if(pose==='corre'){ dy=-Math.abs(Math.sin(ph))*5-2; rot=Math.sin(ph)*0.1; }
  if(sentado){ rot=R.sit; piv=[-rx*0.6,by]; dy=leg*0.85; }
  if(tumb||pose==='muerto') dy=leg+ry*0.72-ry*0.95;
  if(pose==='reverencia'){ rot=-0.32; piv=[-rx*0.55,by]; }
  if(pose==='salta'){ rot=0.22; }
  const ca=Math.cos(-rot), sa=Math.sin(-rot);
  const P=(x,y)=>{ const X=x-piv[0], Y=y-piv[1]; return [piv[0]+X*ca-Y*sa, piv[1]+X*sa+Y*ca+dy]; }; // punto del cuerpo → mundo
  const cad=P(-rx*0.58,by+ry*0.25), hom=P(rx*0.5,by+ry*0.2), colaB=P(-rx*0.92,by-ry*0.35), cuello=P(rx*0.62,by-ry*0.45);
  const cab=e===0?GJP_CAB[0]:GJP_CAB[e];
  // dónde va la cabeza
  let hx=cuello[0]+(R.hx-rx*0.62)*(e===0?0.85:1), hy=cuello[1]+(R.hy-by+ry*0.45)*(e===0?0.8:1);
  if(pose==='reverencia'){ hy+=4; } if(o.mira) hy-=o.mira*5;
  if(pose==='duerme'){ hx=cuello[0]+R.hr*1.1; hy=-R.hr*0.75; }
  if(pose==='rasca') hy+=3;
  if(pose==='muerto'){ hx=cuello[0]+R.hr*1.2; hy=-R.hr*0.9; }
  const fase=(k)=>Math.sin(ph+k);
  // --- patas de detrás (las del otro lado, más oscuras) ---
  const patasLejos=()=>{
    if(tumb||pose==='muerto') return;
    if(sentado){ gjpPataRecta(c,hom[0]-2,hom[1],hom[0]+2,0,lw*0.92,oscuro,shade(pie,-0.12)); return; }
    if(pose==='reverencia'){ gjpPata(c,cad[0]-3,cad[1],-0.05,leg*0.55,0.15,-cad[1]-leg*0.55,lw*0.92,oscuro,shade(pie,-0.12)); gjpPataRecta(c,hom[0]-4,hom[1],hom[0]+leg*0.9,-1,lw*0.92,oscuro,shade(pie,-0.12)); return; }
    if(pose==='salta'){ gjpPata(c,cad[0]-2,cad[1],0.9,leg*0.5,-1.6,leg*0.5,lw*0.92,oscuro,shade(pie,-0.12)); gjpPata(c,hom[0]-2,hom[1],-0.7,leg*0.5,1.2,leg*0.5,lw*0.92,oscuro,shade(pie,-0.12)); return; }
    const mv=pose==='anda'?0.42:pose==='corre'?0.85:0, s1=pose==='corre'?fase(0.5):fase(Math.PI);
    const s2=pose==='corre'?fase(Math.PI*0.85+0.5):fase(0);
    gjpPata(c,cad[0]-5,cad[1],s2*mv,leg*0.55,Math.max(0,-s2)*mv*1.2,-cad[1]-leg*0.55+0.5,lw*0.92,oscuro,shade(pie,-0.12));
    gjpPata(c,hom[0]-5,hom[1],s1*mv,leg*0.55,-Math.max(0,s1)*mv*0.9,-hom[1]-leg*0.55+0.5,lw*0.92,oscuro,shade(pie,-0.12));
  };
  // la cola va antes del cuerpo
  const colaAng=pose==='corre'?0.15:pose==='duerme'||pose==='tumbado'?0.55:pose==='muerto'?1.2:pose==='reverencia'?-0.9:sentado?1.1:-0.35+rot;
  patasLejos();
  c.save(); c.translate(colaB[0],colaB[1]); gjpCola(c,R,Object.assign({},o,{cola:pose==='duerme'?0.15:o.cola}),colaAng); c.restore();
  // cuello (del pecho a la cabeza)
  if(pose!=='muerto'){ c.lineCap='round'; c.beginPath(); c.moveTo(cuello[0]-4,cuello[1]+4); c.lineTo(hx-4,hy+4); c.strokeStyle=OUT; c.lineWidth=R.hr*1.25*cab+4.5; c.stroke(); c.strokeStyle=R.col; c.lineWidth=R.hr*1.25*cab; c.stroke(); }
  const muslo=()=>{ if(sentado||tumb){ const mx=cad[0]+(sentado?2:4), my=sentado?-ry*0.75:-ry*0.62; c.beginPath(); c.ellipse(mx,my,rx*0.42,ry*0.78,-0.2,0,Math.PI*2); fillOl(c,R.col,2.4);
    gjpPataRecta(c,mx+rx*0.12,-4,mx+rx*0.42,-2,lw,R.col,pie); } };
  // --- cuerpo ---
  c.save(); c.translate(piv[0],piv[1]+dy); c.rotate(-rot); c.translate(-piv[0],-piv[1]);
  if(pose==='muerto'){ c.beginPath(); c.ellipse(0,by,rx,ry,0,0,Math.PI*2); fillOl(c,R.col,2.6); c.beginPath(); c.ellipse(2,by-ry*0.35,rx*0.8,ry*0.55,0,0,Math.PI*2); c.fillStyle=R.bl; c.fill(); }
  else { c.beginPath(); c.ellipse(0,by,rx,ry,0,0,Math.PI*2); c.fillStyle=R.col; c.fill();
    // barriga blanca
    c.save(); c.clip(); c.beginPath(); c.ellipse(rx*0.12,by+ry*0.85,rx*0.8,ry*0.55,0,0,Math.PI*2); c.fillStyle=R.bl; c.fill();
    if(raza==='corgi'){ c.beginPath(); c.ellipse(-rx*0.85,by+ry*0.25,rx*0.32,ry*0.7,0,0,Math.PI*2); c.fillStyle=R.bl; c.fill(); } // culete blanco
    c.fillStyle='rgba(255,255,255,.14)'; c.beginPath(); c.ellipse(-rx*0.1,by-ry*0.55,rx*0.6,ry*0.25,0,0,Math.PI*2); c.fill();
    if(o.sucio){ c.fillStyle='rgba(120,80,40,.45)'; [[-0.4,0.2],[0.1,0.4],[0.5,0]].forEach(([a,b])=>{ c.beginPath(); c.ellipse(a*rx,by+b*ry,4,3,0,0,Math.PI*2); c.fill(); }); }
    c.restore(); c.beginPath(); c.ellipse(0,by,rx,ry,0,0,Math.PI*2); ol(c,2.6); }
  // pechera de pelo (collie: blanca y esponjosa; corgi: blanca lisa)
  { const px=rx*0.72, py=by-ry*0.05; c.beginPath(); if(R.ruff){ const bol=[[0,-0.75,0.42],[0.32,-0.35,0.42],[0.35,0.12,0.4],[0.12,0.55,0.38],[-0.18,0.2,0.4],[-0.2,-0.35,0.42]]; if(pose==='muerto') bol.length=0;
      c.lineWidth=4.2; c.strokeStyle=OUT; bol.forEach(([a,b,r])=>{ c.beginPath(); c.arc(px+a*ry,py+b*ry,r*ry,0,Math.PI*2); c.stroke(); }); c.fillStyle=R.bl; bol.forEach(([a,b,r])=>{ c.beginPath(); c.arc(px+a*ry,py+b*ry,r*ry,0,Math.PI*2); c.fill(); }); c.beginPath(); }
    else c.ellipse(px,py+2,ry*0.6,ry*0.85,0.2,0,Math.PI*2);
    c.fillStyle=R.bl; c.fill(); c.lineWidth=2; c.strokeStyle=OUT; c.stroke(); }
  if(o.acc&&o.acc.lomo&&pose!=='muerto'&&typeof gjpAccLomo==='function') gjpAccLomo(c,o.acc.lomo,{rx,ry,by,t,pose});
  c.restore(); muslo();
  // --- patas de delante (las de este lado) ---
  if(pose==='muerto'){ // patas arriba
    const b=Math.sin(t*3)*0.12, yt=-ry*1.7, L=Math.max(leg,14); gjpPata(c,rx*0.28,yt,Math.PI-0.35+b,L*0.45,1.1,L*0.35,lw,R.col,pie); gjpPata(c,rx*0.55,yt+3,Math.PI-0.15-b,L*0.45,1.1,L*0.35,lw,R.col,pie);
    gjpPata(c,-rx*0.55,yt+3,Math.PI+0.35-b,L*0.5,-1.0,L*0.38,lw,R.col,pie); gjpPata(c,-rx*0.25,yt,Math.PI+0.15+b,L*0.5,-1.0,L*0.38,lw,R.col,pie); }
  else if(tumb){ gjpPataRecta(c,hom[0]-4,hom[1]+2,hom[0]+leg*0.9+6,-3,lw,R.col,pie); gjpPataRecta(c,hom[0]+2,hom[1]+3,hom[0]+leg*0.9+14,-2,lw,R.col,pie); }
  else if(sentado){ // una pata de delante de este lado (la otra es la de detrás, más oscura)
    if(pose==='pata'){ const sube=0.5+Math.sin(t*4)*0.08; gjpPata(c,hom[0]+5,hom[1],1.25+sube*0.3,leg*0.5,-0.4,leg*0.45,lw,R.col,pie); }
    else gjpPataRecta(c,hom[0]+5,hom[1],hom[0]+8,0,lw,R.col,pie);
    if(pose==='rasca'){ const r=Math.sin(t*22)*0.35; gjpPata(c,cad[0]+6,cad[1]-4,2.3+r,leg*0.55,0.6,leg*0.4,lw,R.col,pie); } }
  else if(pose==='reverencia'){ gjpPata(c,cad[0]+3,cad[1],0.08,leg*0.55,0.1,-cad[1]-leg*0.55,lw,R.col,pie); gjpPataRecta(c,hom[0]+2,hom[1]+2,hom[0]+leg*1.05,-1,lw,R.col,pie); }
  else if(pose==='salta'){ gjpPata(c,cad[0]+3,cad[1],1.0,leg*0.5,-1.7,leg*0.5,lw,R.col,pie); gjpPata(c,hom[0]+3,hom[1],-0.5,leg*0.5,1.3,leg*0.5,lw,R.col,pie); }
  else { const mv=pose==='anda'?0.42:pose==='corre'?0.85:0, s1=pose==='corre'?fase(0):fase(0), s2=pose==='corre'?fase(Math.PI*0.85):fase(Math.PI);
    gjpPata(c,cad[0]+3,cad[1],s2*mv,leg*0.55,Math.max(0,-s2)*mv*1.2,-cad[1]-leg*0.55+0.5,lw,R.col,pie);
    gjpPata(c,hom[0]+3,hom[1],s1*mv,leg*0.55,-Math.max(0,s1)*mv*0.9,-hom[1]-leg*0.55+0.5,lw,R.col,pie); }
  // --- collar y pañuelo ---
  const ang=Math.atan2(hy-cuello[1],hx-cuello[0]);
  if(o.pañuelo){ c.save(); c.translate(cuello[0]+2,cuello[1]+4); c.rotate(-rot*0.5); c.beginPath(); c.moveTo(-9,-6); c.lineTo(10,-8); c.lineTo(3,12); c.closePath(); fillOl(c,o.pañuelo,2); c.fillStyle='rgba(255,255,255,.7)'; for(const [a,b] of [[0,-3],[4,3],[-3,0]]){ c.beginPath(); c.arc(a,b,1.3,0,Math.PI*2); c.fill(); } c.restore(); }
  // --- la cabeza ---
  c.save(); c.translate(hx,hy); const ld=(o.ladea||0)*0.35+(pose==='duerme'?0.15:0)+(pose==='muerto'?-0.55:0)+(o.boca===2?-0.15:0)-(o.mira||0)*0.25; c.rotate(ld); c.scale(cab,cab);
  if(o.collar){ c.save(); c.rotate(-ld); c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=7.5; c.beginPath(); c.arc(-R.hr*0.55,R.hr*0.5,R.hr*0.62,0.3,2.1); c.stroke(); c.strokeStyle=o.collar; c.lineWidth=4.6; c.stroke();
    c.beginPath(); c.arc(-R.hr*0.42,R.hr*1.2,3.4,0,Math.PI*2); c.fillStyle='#f2c94c'; c.fill(); c.lineWidth=1.4; c.strokeStyle=OUT; c.stroke(); c.restore(); }
  if(o.acc&&o.acc.cuello&&pose!=='muerto'&&typeof gjpAccCuello==='function'){ c.save(); c.rotate(-ld); c.translate(-R.hr*0.4,R.hr*1.12+5); gjpAccCuello(c,o.acc.cuello,t); c.restore(); } // cuelga del collar, en la garganta
  gjpCabeza(c,R,o,e); if(o.acc&&o.acc.cabeza&&typeof gjpAccCabeza==='function') gjpAccCabeza(c,R,o.acc.cabeza,t,o); c.restore();
  if(o.zzz){ c.fillStyle='rgba(74,52,36,.75)'; c.font='bold 13px "Baloo 2",sans-serif'; c.textAlign='left'; for(let k=0;k<3;k++){ const f=((t*0.5+k/3)%1); c.globalAlpha=Math.sin(f*Math.PI); c.fillText('z',hx+8+f*14,hy-12-f*26); } c.globalAlpha=1; }
  c.restore();
  return {cabeza:[hx*S*(o.flip?-1:1),hy*S]};
}
/* miniatura (para fichas y diálogos) */
const GJP_MINI={};
function gjPerroMini(raza,e,pose,collar,w,acc){ w=w||180; const key=[raza,e,pose,collar,w,JSON.stringify(acc||{})].join('|'); if(GJP_MINI[key]) return GJP_MINI[key];
  const cv=document.createElement('canvas'); cv.width=w*2; cv.height=w*1.8; const c=cv.getContext('2d'); c.scale(2,2); c.translate(w*0.4,w*0.84); c.scale(w/150,w/150);
  gjPerroDibuja(c,raza,e,{pose:pose||'sentado',t:0.4,collar,boca:1,cola:0,sc:1.6,acc}); return GJP_MINI[key]=cv.toDataURL(); }
