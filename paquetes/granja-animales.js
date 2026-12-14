"use strict";
/* =========================================================
   GRANJA · los animales (dibujos y datos de cada especie), desde el 13 dic 2026
   gjAnimal(c, especie, etapa 0 cría · 1 joven · 2 adulto, {t, blink, flip, var, sc, macho})
   Vista de lado mirando a la derecha; (0,0) = el suelo bajo el animal. El gallo es la gallina macho.
   GJ_ESP: precio de la cría, tamaño (p pequeño / g grande), escala en el corral, nombres de cría,
   joven y adulto (macho y hembra), comida favorita (una de invierno y otra de verano) y lo que pide.
   ========================================================= */
const GA_ESC=[0.58,0.8,1];   // tamaño por etapa
const GA_CAB=[1.38,1.15,1];  // cabeza más grande en las crías
function gaOjo(c,x,y,r,blink){ if(blink){ c.strokeStyle=OUT; c.lineWidth=1.8; c.beginPath(); c.moveTo(x-r,y); c.quadraticCurveTo(x,y+r*0.8,x+r,y); c.stroke(); return; }
  c.fillStyle='#3a2a20'; c.beginPath(); c.ellipse(x,y,r,r*1.25,0,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x+r*0.35,y-r*0.45,r*0.42,0,Math.PI*2); c.fill(); }
function gaMejilla(c,x,y,r){ c.fillStyle='rgba(255,120,130,.4)'; c.beginPath(); c.ellipse(x,y,r,r*0.62,0,0,Math.PI*2); c.fill(); }
function gaPata(c,x,y0,len,w,col,pez){ roundRect(c,x-w/2,y0,w,len,Math.min(w/2,4)); fillOl(c,col,2.2); if(pez){ roundRect(c,x-w/2-0.6,y0+len-Math.max(4,w*0.55),w+1.2,Math.max(4,w*0.55),2); fillOl(c,pez,2); } }
function gaSombra(c,w){ c.fillStyle='rgba(60,40,20,.18)'; c.beginPath(); c.ellipse(0,1,w,w*0.22,0,0,Math.PI*2); c.fill(); }
function gaPatitas(c,x,y,len,col){ c.strokeStyle=col; c.lineWidth=2.6; c.lineCap='round'; for(const dx of [-4,4]){ c.beginPath(); c.moveTo(x+dx,y); c.lineTo(x+dx,y+len); c.moveTo(x+dx-3,y+len); c.lineTo(x+dx+4,y+len); c.stroke(); } }

/* ---------- cuadrúpedos: un solo dibujo con parámetros ---------- */
const GA_Q={
  vaca:{rx:58,ry:30,by:-50,leg:28,lw:11,col:'#ffffff',lcol:'#ffffff',pez:'#5a4a42',hx:60,hy:-70,hrx:19,hry:21,cuello:1,cw:26,
    hocico:{col:'#f4b6b0',rx:14,ry:10,dx:12,dy:13},orejas:'lado',ocol:'#ffffff',cola:'mechon',ccol:'#3a2a20',manchas:'#3a2a20',cuernos:'corto',ubre:1,campana:1},
  caballo:{rx:50,ry:24,by:-64,leg:42,lw:9,col:'#b8743f',lcol:'#a8652f',pez:'#4a3424',hx:64,hy:-106,hrx:13,hry:24,cuello:2,cw:24,rot:-0.45,
    hocico:{col:'#d9a77a',rx:9,ry:10,dx:9,dy:16},orejas:'punta',ocol:'#b8743f',cola:'pelo',ccol:'#5b3a24',crin:'#5b3a24',estrella:1},
  burro:{rx:42,ry:22,by:-52,leg:32,lw:9,col:'#a3a1a8',lcol:'#97959c',pez:'#4a3424',hx:54,hy:-84,hrx:13,hry:19,cuello:2,cw:21,rot:-0.7,
    hocico:{col:'#ece7df',rx:9,ry:9,dx:8,dy:14},orejas:'largas',ocol:'#a3a1a8',cola:'mechon',ccol:'#4a3a33',crin:'#5a5860',barriga:'#e4e0d8'},
  oveja:{rx:38,ry:25,by:-42,leg:20,lw:7,col:'#fffaf3',lcol:'#4a3a33',pez:'#2e2420',hx:40,hy:-54,hrx:12,hry:14,cuello:0,
    cara:'#4a3a33',orejas:'lado',ocol:'#4a3a33',cola:'bola',ccol:'#fffaf3',lana:1},
  cabra:{rx:38,ry:21,by:-46,leg:26,lw:7,col:'#d1ac84',lcol:'#c49a6e',pez:'#4a3424',hx:44,hy:-70,hrx:11,hry:15,cuello:1,cw:15,rot:-0.45,
    hocico:{col:'#e9d3b8',rx:7,ry:7,dx:6,dy:11},orejas:'lado',ocol:'#d1ac84',cola:'arriba',ccol:'#d1ac84',barba:'#f6efe4',cuernos:'cabra',barriga:'#f1e3cf'},
  cerdo:{rx:42,ry:28,by:-38,leg:16,lw:10,col:'#f6b8bd',lcol:'#f2a9b0',pez:'#c76f7b',hx:40,hy:-44,hrx:18,hry:17,cuello:0,
    morro:'#ef96a2',orejas:'flop',ocol:'#f6b8bd',cola:'rizo',ccol:'#f2a9b0'}
};
function gaCuadrupedo(c,k,e,o){
  const P=GA_Q[k], cab=GA_CAB[e], t=o.t||0;
  const leg=P.leg*(e===0?1.12:1), by=-(leg+P.ry*0.75), lx=[-P.rx*0.62,-P.rx*0.38,P.rx*0.5,P.rx*0.72];
  gaSombra(c,P.rx*1.05);
  // patas de detrás (más oscuras)
  for(const x of [lx[1],lx[3]]) gaPata(c,x,by+P.ry*0.35,leg-P.ry*0.35+P.ry*0.4,P.lw,shade(P.lcol,-0.12),P.pez);
  // cola
  const cx=-P.rx*0.95, cy=by-P.ry*0.35, sw=Math.sin(t*3)*0.15;
  c.save(); c.translate(cx,cy); c.rotate(sw);
  if(P.cola==='mechon'){ c.strokeStyle=OUT; c.lineWidth=4.5; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(-8,P.ry*0.5,-6,P.ry*1.1); c.stroke(); c.strokeStyle=P.col; c.lineWidth=2.4; c.stroke(); ell(c,-6,P.ry*1.15,4,6,P.ccol,2); }
  else if(P.cola==='pelo'){ c.beginPath(); c.moveTo(2,-3); c.quadraticCurveTo(-16,P.ry*0.4,-12,P.ry*1.5); c.quadraticCurveTo(-4,P.ry*0.9,4,4); c.closePath(); fillOl(c,P.ccol,2.2); }
  else if(P.cola==='bola'){ ell(c,-2,0,7,7,P.ccol,2.2); }
  else if(P.cola==='arriba'){ c.beginPath(); c.moveTo(2,2); c.quadraticCurveTo(-6,-6,-4,-14); c.quadraticCurveTo(2,-8,6,-2); c.closePath(); fillOl(c,P.ccol,2); }
  else if(P.cola==='rizo'){ c.strokeStyle=OUT; c.lineWidth=4.2; c.beginPath(); c.moveTo(2,0); c.bezierCurveTo(-8,-2,-10,-12,-4,-12); c.bezierCurveTo(2,-12,0,-4,-6,-4); c.stroke(); c.strokeStyle=P.ccol; c.lineWidth=2; c.stroke(); }
  c.restore();
  // cuello y crin (antes del cuerpo, que tapa su base)
  const hx=P.hx*(e===0?0.92:1), hy=-(leg+P.ry*0.75)+(P.hy-P.by)*(e===0?0.85:1), bob=Math.sin(t*1.6)*1.2;
  if(P.cuello){ const x0=P.rx*0.55, y0=by-P.ry*0.15, W=P.cw*(e===0?0.85:1);
    const cuello=()=>{ c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(hx-W*0.2,y0-(y0-hy)*0.35,hx-2,hy+4); };
    if(P.crin){ c.save(); c.translate(-W*0.42,-W*0.3); cuello(); c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=W*0.55+5; c.stroke(); c.strokeStyle=P.crin; c.lineWidth=W*0.55; c.stroke(); c.restore(); }
    cuello(); c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=W+5; c.stroke(); c.strokeStyle=P.col; c.lineWidth=W; c.stroke(); }
  // cuerpo
  if(P.lana){ const bl=[[-0.7,-0.1],[-0.4,-0.55],[0,-0.65],[0.4,-0.55],[0.7,-0.1],[0.45,0.4],[0,0.5],[-0.45,0.4],[0,0]];
    const r=P.ry*(e===0?0.55:0.62);
    c.lineWidth=5; c.strokeStyle=OUT; bl.forEach(([a,b])=>{ c.beginPath(); c.arc(a*P.rx,by+b*P.ry,r,0,Math.PI*2); c.stroke(); });
    c.fillStyle=P.col; bl.forEach(([a,b])=>{ c.beginPath(); c.arc(a*P.rx,by+b*P.ry,r,0,Math.PI*2); c.fill(); });
    c.fillStyle='rgba(220,210,190,.5)'; [[-0.3,0.2],[0.25,0.25],[0.05,-0.25]].forEach(([a,b])=>{ c.beginPath(); c.arc(a*P.rx,by+b*P.ry,3,0,Math.PI*2); c.fill(); }); }
  else { c.beginPath(); c.ellipse(0,by,P.rx,P.ry,0,0,Math.PI*2); c.fillStyle=P.col; c.fill();
    c.save(); c.clip();
    if(P.barriga){ c.fillStyle=P.barriga; c.beginPath(); c.ellipse(0,by+P.ry*0.85,P.rx*0.8,P.ry*0.45,0,0,Math.PI*2); c.fill(); }
    if(P.manchas&&o.var!==1){ c.fillStyle=P.manchas; const m=e===0?[[-0.4,-0.3,0.3]]:[[-0.45,-0.35,0.32],[0.25,-0.5,0.22],[0.05,0.35,0.2],[-0.8,0.3,0.18]]; m.forEach(([a,b,s])=>{ c.beginPath(); c.ellipse(a*P.rx,by+b*P.ry,s*P.rx,s*P.rx*0.7,0.4,0,Math.PI*2); c.fill(); }); }
    c.fillStyle='rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-P.rx*0.15,by-P.ry*0.5,P.rx*0.55,P.ry*0.22,0,0,Math.PI*2); c.fill();
    c.restore(); c.beginPath(); c.ellipse(0,by,P.rx,P.ry,0,0,Math.PI*2); ol(c,3); }
  if(P.cuello){ const x0=P.rx*0.55, y0=by-P.ry*0.15, W=P.cw*(e===0?0.85:1); c.save(); c.beginPath(); c.ellipse(0,by,P.rx,P.ry,0,0,Math.PI*2); c.clip(); c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(hx-W*0.2,y0-(y0-hy)*0.35,hx-2,hy+4); c.lineCap='round'; c.strokeStyle=P.col; c.lineWidth=W; c.stroke(); c.restore(); }
  if(P.ubre&&e===2&&!o.macho){ ell(c,-P.rx*0.1,by+P.ry*0.92,10,6,'#f4b6b0',2); }
  // patas de delante
  for(const x of [lx[0],lx[2]]) gaPata(c,x,by+P.ry*0.35,leg-P.ry*0.35+P.ry*0.4,P.lw,P.lcol,P.pez);
  // cuello y cabeza
  c.save(); c.translate(hx,hy+bob); c.scale(cab,cab); c.rotate(P.rot||0);
  const R=P.hrx, H=P.hry;
  // orejas de atrás y cuernos
  if(P.cuernos==='corto'&&(e===2||(o.macho&&e===1))){ for(const s of [-1,1]){ c.beginPath(); c.moveTo(-R*0.3+s*3,-H*0.8); c.quadraticCurveTo(-R*0.6+s*6,-H*1.4,-R*0.1+s*8,-H*1.45); c.lineTo(-R*0.05+s*4,-H*0.9); c.closePath(); fillOl(c,'#f1e6c8',2); } }
  if(P.cuernos==='cabra'&&e>0){ const L=e===2?1:0.5; c.beginPath(); c.moveTo(-R*0.1,-H*0.85); c.quadraticCurveTo(-R*0.9,-H*(1+0.9*L),-R*(1.2+0.6*L),-H*(0.6+0.5*L)); c.quadraticCurveTo(-R*0.8,-H*(1+0.4*L),-R*0.5,-H*0.7); c.closePath(); fillOl(c,'#b9a88c',2); }
  if(P.orejas==='largas'){ for(const [s,a] of [[-1,-0.35],[1,-0.12]]){ c.save(); c.translate(-R*0.25+s*2,-H*0.8); c.rotate(a); ell(c,0,-H*0.6,R*0.32,H*0.62,P.ocol,2.2); ell(c,0,-H*0.6,R*0.14,H*0.45,'#e6c9c0',0.01); c.fillStyle='#4a3a33'; c.beginPath(); c.ellipse(0,-H*1.1,R*0.22,H*0.16,0,0,Math.PI*2); c.fill(); c.restore(); } }
  if(P.orejas==='punta'){ for(const s of [-1,1]){ c.beginPath(); c.moveTo(-R*0.5+s*3,-H*0.7); c.lineTo(-R*0.35+s*4,-H*1.25); c.lineTo(-R*0.05+s*3,-H*0.75); c.closePath(); fillOl(c,P.ocol,2); } }
  // cabeza
  ell(c,0,0,R,H,P.cara||P.col,2.6);
  if(P.estrella){ c.fillStyle='#fff6ea'; c.beginPath(); c.ellipse(R*0.15,-H*0.45,R*0.22,H*0.18,0,0,Math.PI*2); c.fill(); }
  if(P.lana){ [[-R*0.5,-H*0.95,R*0.42],[R*0.05,-H*1.05,R*0.45],[R*0.5,-H*0.85,R*0.36]].forEach(([x,y,r])=>ell(c,x,y,r*(e===0?0.8:1),r*(e===0?0.8:1),P.col,2)); }
  if(P.orejas==='lado'){ ell(c,-R*0.55,-H*0.55,R*0.55,R*0.28,P.ocol,2.2,-0.5); ell(c,-R*0.55,-H*0.55,R*0.3,R*0.13,'#f1c3bd',0.01,-0.5); }
  if(P.orejas==='flop'){ for(const s of [-1,1]){ c.beginPath(); c.moveTo(-R*0.45+s*4,-H*0.65); c.lineTo(-R*0.1+s*6,-H*1.25); c.lineTo(R*0.2+s*2,-H*0.6); c.closePath(); fillOl(c,shade(P.ocol,-0.05),2); } }
  // hocico, morro, barba
  if(P.hocico){ const h=P.hocico; ell(c,h.dx,h.dy,h.rx,h.ry,h.col,2.4); c.fillStyle='rgba(74,52,36,.7)'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(h.dx+h.rx*0.35+s*2,h.dy-h.ry*0.1+s*2.5,1.6,1.1,0,0,Math.PI*2); c.fill(); } }
  if(P.morro){ ell(c,R*0.88,H*0.25,R*0.38,H*0.36,P.morro,2.4); c.fillStyle='rgba(120,50,60,.55)'; for(const s of [-1,1]){ c.beginPath(); c.ellipse(R*0.95,H*0.25+s*4,1.8,2.6,0,0,Math.PI*2); c.fill(); } }
  if(P.barba&&e>0){ c.beginPath(); c.moveTo(R*0.15,H*0.75); c.lineTo(R*0.05,H*(e===2?1.55:1.2)); c.lineTo(R*0.45,H*0.8); c.closePath(); fillOl(c,P.barba,1.8); }
  gaOjo(c,R*0.35,-H*0.18,Math.max(2.3,R*0.15),o.blink); gaMejilla(c,R*0.55,H*0.18,R*0.2);
  if(!P.hocico&&!P.morro){ c.strokeStyle=OUT; c.lineWidth=1.6; c.beginPath(); c.arc(R*0.72,H*0.35,2.2,0.1*Math.PI,0.9*Math.PI); c.stroke(); }
  c.restore();
  if(P.campana&&e===2&&!o.macho){ c.strokeStyle='#c0443d'; c.lineWidth=3; c.beginPath(); c.moveTo(hx-14,hy+14); c.quadraticCurveTo(hx-6,hy+22,hx+4,hy+16); c.stroke(); c.beginPath(); c.moveTo(hx-10,hy+20); c.lineTo(hx-14,hy+30); c.lineTo(hx-2,hy+30); c.lineTo(hx-5,hy+20); c.closePath(); fillOl(c,'#f4c430',1.8); }
}

/* ---------- conejo ---------- */
function gaConejo(c,e,o){ const col=o.var===1?'#b08a6a':'#d8d0c7', t=o.t||0, cab=GA_CAB[e];
  gaSombra(c,20);
  ell(c,-16,-14,7,7,'#ffffff',2.2); // rabito
  ell(c,-4,-14,19,14,col,2.6); ell(c,-12,-8,10,8,shade(col,-0.06),2); // cuerpo y muslo
  ell(c,8,-3,5,3,shade(col,-0.08),2); // pata de delante
  c.save(); c.translate(14,-28); c.scale(cab,cab);
  const L=e===0?14:20, w=Math.sin(t*2)*0.08;
  for(const [dx,a] of [[-3,-0.35+w],[2,-0.12-w]]){ c.save(); c.translate(dx,-6); c.rotate(a); ell(c,0,-L*0.55,4.6,L*0.62,col,2.2); ell(c,0,-L*0.55,2.2,L*0.45,'#f1c3bd',0.01); c.restore(); }
  ell(c,0,0,11,10,col,2.6); ell(c,8,3,4,3,'#ffffff',1.6); c.fillStyle='#e7748a'; c.beginPath(); c.arc(11,1.5,1.8,0,Math.PI*2); c.fill();
  gaOjo(c,3,-2,2.4,o.blink); gaMejilla(c,5,4,2.4);
  c.restore(); }

/* ---------- aves ---------- */
function gaGallina(c,e,o){ const t=o.t||0, gallo=o.gallo, pico=Math.max(0,Math.sin(t*1.3))>0.92?3:0;
  if(e===0){ gaSombra(c,10); gaPatitas(c,0,-5,5,'#f0a030'); ell(c,0,-11,10,9,'#ffe36e',2.4); ell(c,-2,-11,5,4,'#f8d04a',1.4); c.save(); c.translate(7,-19+pico); ell(c,0,0,7,7,'#ffe36e',2.4); c.beginPath(); c.moveTo(6,-1); c.lineTo(11,1); c.lineTo(6,3); c.closePath(); fillOl(c,'#f0a030',1.6); gaOjo(c,2,-1,1.7,o.blink); c.restore(); return; }
  const s=e===1?0.8:1, body=gallo?'#c8553d':(o.var===1?'#fffaf3':'#c98a52');
  gaSombra(c,16*s); gaPatitas(c,0,-8*s,8*s,'#f0a030');
  // cola
  if(gallo&&e===2){ [['#2f6b4a',-1.1],['#1f3c5a',-0.8],['#2f6b4a',-0.5]].forEach(([cl,a],i)=>{ c.save(); c.translate(-14,-24); c.rotate(a); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(10,-26-i*3,-2,-34-i*3); c.quadraticCurveTo(2,-16,-6,0); c.closePath(); fillOl(c,cl,2); c.restore(); }); }
  else { c.beginPath(); c.moveTo(-12*s,-18*s); c.lineTo(-22*s,-34*s); c.lineTo(-14*s,-30*s); c.lineTo(-18*s,-40*s); c.lineTo(-6*s,-24*s); c.closePath(); fillOl(c,shade(body,-0.12),2); }
  ell(c,0,-20*s,18*s,14*s,body,2.6);
  c.beginPath(); c.ellipse(-3*s,-20*s,10*s,7*s,0.25,0,Math.PI*2); fillOl(c,shade(body,-0.08),2); // ala
  c.save(); c.translate(12*s,-34*s+pico); c.scale(s,s);
  ell(c,0,0,9,9,gallo?'#e7a060':body,2.4);
  const cr=gallo?(e===2?1.6:1):(e===2?1:0.6); c.beginPath(); c.moveTo(-5,-7); c.arc(-3,-9,3*cr,Math.PI,0); c.arc(2,-10,3.2*cr,Math.PI,0); c.arc(6,-8,2.6*cr,Math.PI,0.2); c.closePath(); fillOl(c,'#e4574f',1.8);
  ell(c,6,6,2.4,3.6*cr,'#e4574f',1.6);
  c.beginPath(); c.moveTo(8,-2); c.lineTo(14,1); c.lineTo(8,3); c.closePath(); fillOl(c,'#f0a030',1.6);
  gaOjo(c,3,-2,1.9,o.blink);
  c.restore(); }
function gaPato(c,e,o){ const t=o.t||0;
  if(e===0){ gaSombra(c,10); gaPatitas(c,0,-5,5,'#f0a030'); ell(c,0,-11,11,8,'#ffe36e',2.4); c.save(); c.translate(8,-20); ell(c,0,0,7,7,'#ffe36e',2.4); ell(c,8,1,5,2.6,'#f0a030',1.6); gaOjo(c,2,-1,1.7,o.blink); c.restore(); return; }
  const s=e===1?0.8:1; gaSombra(c,18*s); gaPatitas(c,0,-7*s,7*s,'#f0a030');
  c.beginPath(); c.moveTo(-20*s,-22*s); c.lineTo(-28*s,-30*s); c.lineTo(-16*s,-26*s); c.closePath(); fillOl(c,'#f6f1e6',2);
  ell(c,0,-18*s,22*s,12*s,'#ffffff',2.6); c.beginPath(); c.ellipse(-4*s,-19*s,11*s,6*s,0.2,0,Math.PI*2); fillOl(c,'#efe8da',2);
  c.beginPath(); c.moveTo(10*s,-24*s); c.quadraticCurveTo(12*s,-34*s,15*s,-38*s); c.lineTo(22*s,-34*s); c.quadraticCurveTo(20*s,-26*s,20*s,-20*s); c.closePath(); fillOl(c,'#ffffff',2.4);
  c.save(); c.translate(17*s,-40*s); c.scale(s,s); ell(c,0,0,9,8.5,'#ffffff',2.4); ell(c,10,2,7,3.2,'#f0a030',1.8); gaOjo(c,2,-1,1.9,o.blink); gaMejilla(c,4,3,2); c.restore(); }

const GA_OTROS={}; // dibujos de especies que añaden otros archivos (exóticos: granja-exoticos.js)
function gjAnimal(c,k,e,o){ o=o||{}; c.save(); if(o.flip) c.scale(-1,1); const S=GA_ESC[e]*(o.sc||1); c.scale(S,S);
  if(GA_Q[k]) gaCuadrupedo(c,k,e,o); else if(GA_OTROS[k]) GA_OTROS[k](c,e,o); else if(k==='conejo') gaConejo(c,e,o); else if(k==='gallina') gaGallina(c,e,Object.assign({},o,{gallo:!!o.macho})); else if(k==='gallo') gaGallina(c,e,Object.assign({},o,{gallo:1})); else if(k==='pato') gaPato(c,e,o);
  c.restore(); }

const GJ_ESP={
  gallina:{n:'Gallinas',p:20,tam:'p',sc:1.15,alto:52,cria:['Pollito','Pollita'],joven:['Gallito','Pollita'],adulto:['Gallo','Gallina'],fav:['haba','maiz']},
  pato:{n:'Patos',p:25,tam:'p',sc:1.15,alto:50,cria:['Patito','Patita'],joven:['Patito','Patita'],adulto:['Pato','Pata'],fav:['lechuga','maiz'],pide:'estanque'},
  conejo:{n:'Conejos',p:25,tam:'p',sc:1.05,alto:66,cria:['Gazapo','Gazapo'],joven:['Conejito','Conejita'],adulto:['Conejo','Coneja'],fav:['zanahoria','fresa']},
  oveja:{n:'Ovejas',p:45,tam:'g',sc:1.15,alto:66,cria:['Cordero','Corderita'],joven:['Cordero','Corderita'],adulto:['Carnero','Oveja'],fav:['lechuga','calabaza']},
  cabra:{n:'Cabras',p:45,tam:'g',sc:1.15,alto:92,cria:['Cabrito','Cabrita'],joven:['Cabrito','Cabrita'],adulto:['Macho cabrío','Cabra'],fav:['col','fresa']},
  cerdo:{n:'Cerdos',p:50,tam:'g',sc:1.15,alto:70,cria:['Lechón','Lechona'],joven:['Cerdito','Cerdita'],adulto:['Cerdo','Cerda'],fav:['haba','calabaza']},
  burro:{n:'Burros',p:65,tam:'g',sc:1.2,alto:118,cria:['Pollino','Pollina'],joven:['Burrito','Burrita'],adulto:['Burro','Burra'],fav:['zanahoria','maiz'],pide:'establo'},
  vaca:{n:'Vacas',p:80,tam:'g',sc:1.3,alto:118,cria:['Ternero','Ternera'],joven:['Novillo','Novilla'],adulto:['Toro','Vaca'],fav:['col','maiz']},
  caballo:{n:'Caballos',p:100,tam:'g',sc:1.25,alto:140,cria:['Potro','Potra'],joven:['Potro','Potranca'],adulto:['Caballo','Yegua'],fav:['zanahoria','fresa'],pide:'establo'}
};
const GJ_PIDE={estanque:'Para tener patos hace falta un estanque. Rufo lo construirá en el Taller de obras.',establo:'Para burros y caballos hace falta un establo. Rufo lo construirá en el Taller de obras.'};
const GJ_CRECE={p:[8,18],g:[12,27]}; // días bien comidos para ser joven y adulto
function gjEtapa(a){ const th=GJ_CRECE[GJ_ESP[a.k].tam]; return (a.dc||0)>=th[1]?2:(a.dc||0)>=th[0]?1:0; }
function gjNombreDe(a){ const E=GJ_ESP[a.k], e=gjEtapa(a), i=a.s==='h'?1:0; return [E.cria,E.joven,E.adulto][e][i]; }
function gjPinta(c,a,o){ gjAnimal(c,a.k,gjEtapa(a),Object.assign({macho:a.s==='m',var:a.v||0},o)); }

/* ---------- Remedios, la topa granjera (sombrero de paja y peto azul) ---------- */
NPC_DRAW.remedios=function(c,t,mv,b){
  feetN(c,t,mv,'#6b5a52',6,5,3);
  ell(c,0,-17,13,14,'#7d6a60');
  c.beginPath(); c.moveTo(-10,-21); c.lineTo(10,-21); c.lineTo(9,-5); c.quadraticCurveTo(0,-2,-9,-5); c.closePath(); fillOl(c,'#4a8fdc',1.8);
  c.strokeStyle='#4a8fdc'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-7,-21); c.lineTo(-6,-28); c.moveTo(7,-21); c.lineTo(6,-28); c.stroke(); ell(c,0,-14,2.8,2.2,'#ffd34d',1.2);
  for(const s of [-1,1]) ell(c,s*12,-15,3.6,5,'#f2b8b0',1.8);
  ell(c,0,-34,11,10,'#7d6a60'); ell(c,0,-28.5,5,4,'#f2b8b0',1.8); c.fillStyle='#c0606e'; c.beginPath(); c.arc(0,-30,1.6,0,Math.PI*2); c.fill();
  eyesN(c,-35.5,4.2,b,1.4,0,'#2e2420'); blushN(c,-31.5,6.5,0);
  c.beginPath(); c.ellipse(0,-41.5,17,5,0,0,Math.PI*2); fillOl(c,'#e8c35a',1.8); c.beginPath(); c.moveTo(-9,-41.5); c.quadraticCurveTo(-8,-53,0,-53); c.quadraticCurveTo(8,-53,9,-41.5); c.closePath(); fillOl(c,'#e8c35a',1.8);
  c.fillStyle='#e4574f'; c.fillRect(-9,-45.5,18,3); drawFlower(c,6.5,-44.5,'#ffffff');
};
NPC_SCALE.remedios=1.15; EMO2NPC['👒']='remedios';
