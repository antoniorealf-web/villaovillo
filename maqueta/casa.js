"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · la casa por dentro y los locales (tienda, panadería, biblioteca, Taller de obras y telar)
   Igual que dentro.js: se cambian funciones de dibujo del juego; las de antes quedan en MD.antes.
   ========================================================= */
const mcSitio=(c,n,x,y,im)=>{ const a=MQ.J.img[n], e=MQ_U/(a.q||100); im=im||mqIm(n); if(im) c.drawImage(im,x-a.a[0]*e,y-a.a[1]*e,a.a[2]*e,a.a[3]*e); };
/* imágenes grandes que se piden al entrar: true si ya están; mientras llegan (unos segundos como mucho) se espera con un color liso */
const MC={espera:{}, cuarto:null, clave:'', usa:false, maq:{}};
function mcListas(l){ MC.usa=true; return l.map(n=>!!mqIm(n)).every(Boolean); }
function mcEspera(k){ const t=performance.now(); if(!MC.espera[k]||t-MC.espera[k][1]>1500) MC.espera[k]=[t,t]; MC.espera[k][1]=t; return t-MC.espera[k][0]<5000; }

/* ---------- los locales ---------- */
const MC_LUGAR={shop:'tienda',bakery:'panaderia',library:'biblioteca',obras:'taller'};
function mcCielo(c,x,y,w,h,t){ const nl=nightLevel(), g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,nl>0.5?'#1c2552':'#8fd0f5'); g.addColorStop(1,nl>0.5?'#46589c':'#dff4ff'); c.fillStyle=g; c.fillRect(x,y,w,h);
  if(nl>0.5){ c.fillStyle='#fff3b8'; c.beginPath(); c.arc(x+w*0.72,y+h*0.26,h*0.09,0,7); c.fill(); c.fillStyle='#fff'; for(let i=0;i<9;i++){ c.globalAlpha=0.5+0.5*Math.sin(t*2+i); c.beginPath(); c.arc(x+seeded(i+31)*w,y+seeded(i+57)*h*0.6,1.1,0,7); c.fill(); } c.globalAlpha=1; }
  else { c.fillStyle='rgba(255,255,255,.95)'; for(const [u,v,s] of [[0.25,0.26,1],[0.7,0.42,0.7]]){ const X=x+w*u+Math.sin(t*0.2+u*9)*w*0.06, Y=y+h*v; for(const [a,b,r] of [[-9,2,6],[0,0,8.5],[9,2,6.4]]){ c.beginPath(); c.arc(X+a*s,Y+b*s,r*s,0,7); c.fill(); } } }
  c.fillStyle=MQ.nieve?(nl>0.5?'#8fa6cf':'#f4f9ff'):nl>0.5?'#2f5a44':'#8fd06a'; c.beginPath(); c.ellipse(x+w*0.25,y+h*1.02,w*0.5,h*0.24,0,0,7); c.fill(); c.fillStyle=MQ.nieve?(nl>0.5?'#7f97c4':'#e3edf9'):nl>0.5?'#28503c':'#74c05a'; c.beginPath(); c.ellipse(x+w*0.82,y+h*1.05,w*0.5,h*0.27,0,0,7); c.fill(); }
MD.antes.dibujaRecinto=dibujaRecinto;
dibujaRecinto=function(c,kind,t){
  const L=MC_LUGAR[kind], R=RECINTOS[kind]; if(!mdHay()||!L) return MD.antes.dibujaRecinto(c,kind,t);
  if(!mcListas(['esc_'+L,'most_'+L])){ if(!mcEspera(kind)) return MD.antes.dibujaRecinto(c,kind,t); c.fillStyle=R.pared; c.fillRect(0,0,ESC_W,ESC_H); return; }
  c.imageSmoothingQuality='high';
  if(L==='biblioteca'){ c.save(); c.beginPath(); c.rect(236,24,128,122); c.clip(); mcCielo(c,236,24,128,122,t); c.restore(); }
  if(L==='taller') mcRio(c,t);
  c.drawImage(MQ.im.get('esc_'+L),0,0,ESC_W,ESC_H);
  if(L==='panaderia') mcFuego(c,t); if(L==='taller') mcPared(c);
  (R.npcs||[[R.npc,300,{shop:268,bakery:272,library:266}[kind]]]).forEach(([k,x,y],i)=>drawNPCFig(c,k,x,y,{t:t+i,sc:R.sc||{library:2.7,shop:3,bakery:2.8}[kind]}));
  mcSitio(c,'most_'+L,300,345); if(L==='taller') mcBanco(c);
  if(L==='panaderia'){ const g=c.createRadialGradient(106,205,6,106,205,150); g.addColorStop(0,`rgba(255,150,50,${0.2+Math.sin(t*7)*0.03})`); g.addColorStop(1,'rgba(255,150,50,0)'); c.fillStyle=g; c.fillRect(0,60,260,280); }
  const nl=nightLevel(); if(nl>0.3){ c.fillStyle=`rgba(24,30,78,${(0.26*nl).toFixed(3)})`; c.fillRect(0,0,ESC_W,ESC_H); c.save(); c.globalCompositeOperation='lighter'; for(const [x,y,r] of {tienda:[[436,140,120],[300,60,150]],panaderia:[[106,200,150],[300,60,150]],biblioteca:[[398,215,130],[300,200,120]],taller:[[300,120,190]]}[L]){ const g=c.createRadialGradient(x,y,4,x,y,r); g.addColorStop(0,'rgba(255,190,100,.34)'); g.addColorStop(1,'rgba(255,190,100,0)'); c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2); } c.restore(); }
};
function mcFuego(c,t){ c.save(); c.beginPath(); c.moveTo(61,232); c.lineTo(61,200); c.arc(106,201,45,Math.PI,0); c.lineTo(151,232); c.closePath(); c.clip(); const g=c.createRadialGradient(106,226,4,106,226,60); g.addColorStop(0,`rgba(255,150,40,${0.75+Math.sin(t*9)*0.1})`); g.addColorStop(1,'rgba(255,90,20,0)'); c.fillStyle=g; c.fillRect(56,150,100,86);
  for(const [col,k,n] of [['#f2622a',1,6],['#ffa52e',0.72,6],['#ffe27a',0.42,5]]) for(let i=0;i<n;i++){ const x=106+(i-(n-1)/2)*12, h=(34+Math.sin(t*7+i*1.9)*9+Math.sin(t*12+i)*4)*k*(1-Math.abs(i-(n-1)/2)*0.12), s=Math.sin(t*5+i*2)*4; c.fillStyle=col; c.beginPath(); c.moveTo(x-9*k-2,227); c.bezierCurveTo(x-11*k,227-h*0.5,x+s-3,227-h*0.6,x+s,227-h); c.bezierCurveTo(x+s+4,227-h*0.6,x+11*k,227-h*0.45,x+9*k+2,227); c.closePath(); c.fill(); }
  c.restore(); }
function mcRio(c,t){ const nt=nightLevel()>0.5; c.save(); c.beginPath(); c.rect(24,34,130,86); c.clip(); mcCielo(c,24,34,130,60,t); c.fillStyle=nt?'#2f5f8a':'#58b2ec'; c.fillRect(24,92,130,30); c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2; c.lineCap='round'; for(let k=0;k<4;k++){ const x=20+((t*22+k*37)%130); c.beginPath(); c.moveTo(x,98+k*5); c.lineTo(x+12,98+k*5); c.stroke(); }
  c.translate(134,92); c.rotate(t*0.8); for(let k=0;k<8;k++){ c.save(); c.rotate(k*Math.PI/4); c.fillStyle=k%2?'#c98f5a':'#b97a48'; roundRect(c,-2,0,4,34,2); c.fill(); roundRect(c,-7,28,14,8,2); c.fill(); c.restore(); } c.strokeStyle='#9a6338'; c.lineWidth=5; c.beginPath(); c.arc(0,0,27,0,7); c.stroke(); c.fillStyle='#7a4c2a'; c.beginPath(); c.arc(0,0,6,0,7); c.fill(); c.restore(); }
/* el Taller: planos en la pared, maquetas en la estantería y la obra del banco (lo mismo que fondoObras) */
function mcPared(c){ const vis=obrasVisibles(), falta=OBRAS.filter(o=>obraAhora(o)&&!obraPlano(o)).length, L=vis.slice(-4).map(o=>['o',o]).concat(Array(Math.min(falta,Math.max(0,4-Math.min(4,vis.length)))).fill(['?'])); if(!L.length) L.push(['?']); const x0=300-(L.length-1)*31;
  L.forEach(([k,o],i)=>{ const x=x0+i*62, y=100+(i%2?-4:3), r=[-0.06,0.04,-0.03,0.05][i%4]; c.save(); c.translate(x+3,y+5); c.rotate(r); c.fillStyle='rgba(50,25,10,.28)'; roundRect(c,-26,-22,52,44,3); c.fill(); c.restore(); if(k==='o') return obBoceto(c,x,y,52,44,o,r);
    c.save(); c.translate(x,y); c.rotate(r); const g=c.createLinearGradient(-26,0,26,0); g.addColorStop(0,'#f1e4c8'); g.addColorStop(1,'#dccba6'); roundRect(c,-26,-22,52,44,5); c.fillStyle=g; c.fill(); c.fillStyle='#8a5a36'; c.font='800 25px "Baloo 2",sans-serif'; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText('?',0,9); c.fillStyle='#e4574f'; c.beginPath(); c.arc(0,-19,3.6,0,7); c.fill(); c.restore(); });
  const banco=obBanco(P()), otras=vis.filter(o=>o!==banco).sort((a,b)=>obraHecha(a)-obraHecha(b)); otras.slice(0,4).forEach((o,i)=>{ const x=476+(i%2)*68, y=i<2?150:229, h=obraHecha(o); obMaqueta(c,x,y,0.55,o,obProg(o)); roundRect(c,x-24,y-66,48,16,8); c.fillStyle=h?'#ffd24a':'#fffaf1'; c.fill(); c.fillStyle='#5a3d22'; c.font='700 11px "Baloo 2",sans-serif'; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText(h?'¡Hecho!':Math.round(obProg(o)*100)+'%',x,y-54); }); c.textAlign='left';
  for(let i=Math.min(4,otras.length);i<4;i++){ const x=476+(i%2)*68, y=i<2?152:231; [[-14,'#e4574f'],[8,'#4a8fdc'],[-3,'#f4c430']].slice(0,i%2?2:3).forEach(([d,q],j)=>{ const Y=y-(j===2?22:0); let g=c.createLinearGradient(x+d-9,0,x+d+11,0); g.addColorStop(0,'#eef2f5'); g.addColorStop(1,'#a9b4bc'); c.fillStyle=g; roundRect(c,x+d-9,Y-22,20,22,3); c.fill(); c.fillStyle=q; c.beginPath(); c.ellipse(x+d+1,Y-22,10,4,0,0,7); c.fill(); roundRect(c,x+d-9,Y-16,20,7,1); c.fill(); }); } }
function mcBanco(c){ const o=obBanco(P()); if(!o) return; c.fillStyle='rgba(50,25,10,.25)'; roundRect(c,97,205,92,46,3); c.fill(); obBoceto(c,140,224,96,46,o,-0.04); obMaqueta(c,300,240,1.25,o,obProg(o)); }
/* maquetas: la imagen de la obra terminada; lo que falta por construir se ve en azul claro, como en el plano */
const MC_OBRA={granja:'granero',glFuente:'fuentePeces',glReloj:'reloj',glQuiosco:'quiosco',gjEstanque:'estanque',gjEstablo:'establo',gjNidal:'nidal',gjComedero:'comederoG',gjCaseta:'casetaPerro'};
function mcAzul(n,im){ let v=MC.maq[n]; if(v) return v; v=document.createElement('canvas'); const k=Math.min(1,200/im.width); v.width=im.width*k; v.height=im.height*k; const c=v.getContext('2d'); c.globalAlpha=0.42; c.drawImage(im,0,0,v.width,v.height); c.globalAlpha=0.62; c.globalCompositeOperation='source-atop'; c.fillStyle='#9cc4f2'; c.fillRect(0,0,v.width,v.height); return MC.maq[n]=v; }
MD.antes.obMaqueta=obMaqueta;
obMaqueta=function(c,x,y,s,o,prog){ const n=o&&MC_OBRA[o.id], a=n&&mdHay()&&MQ.J.img[n], im=a&&(a.m?mqTinte(n,[P()?P().color:'#e4574f']):mqIm(n)); if(!im) return MD.antes.obMaqueta(c,x,y,s,o,prog);
  const e=Math.min(96/a.a[2],78/a.a[3]), w=a.a[2]*e, h=a.a[3]*e; c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle='rgba(50,25,10,.22)'; c.beginPath(); c.ellipse(4,5,56,9,0,0,7); c.fill(); let g=c.createLinearGradient(0,-3,0,8); g.addColorStop(0,'#f0d2a2'); g.addColorStop(1,'#cf9f66'); roundRect(c,-52,-3,104,10,3.5); c.fillStyle=g; c.fill();
  if(prog<1) c.drawImage(mcAzul(n,im),-w/2,-h+2,w,h); c.save(); c.beginPath(); c.rect(-60,2-h*prog,120,h*prog+4); c.clip(); c.drawImage(im,-w/2,-h+2,w,h); c.restore();
  if(prog<1){ c.fillStyle='#e2ab45'; for(const q of [-50,47]){ roundRect(c,q,-74,3.4,76,1.6); c.fill(); } for(let v=-16;v>-74;v-=19){ roundRect(c,-50,v,100,2.6,1.2); c.fill(); } } c.restore(); };
/* vecinos en grande detrás del mostrador */
{ const f=drawNPCFig; drawNPCFig=function(c,k,x,y,o){ const n='vt_'+k, h=mdHay()&&MQ.J.hoja[n]; if(!h||o.moving||(o.sc||1)<2||!mqIm(n)) return f(c,k,x,y,o); const t=o.t||0, s=(o.sc||1)*(NPC_SCALE[k]||1)/1.5, m=c.getTransform(), z=Math.sin(t*2.1+k.length)*0.008; c.transform(1,0,Math.sin(t*0.9+k.length)*0.012,1+z,-y*Math.sin(t*0.9+k.length)*0.012,-y*z); mdHoja(c,n,(o.blink===undefined?blinkFor(k,t):o.blink)?1:0,0,x,y,s); c.setTransform(m); }; }

/* ---------- el telar: puntos de lana y la escena de arriba ---------- */
/* el punto lleva un poco del color puro por encima: en los ejercicios los colores tienen que distinguirse bien */
function mcPunto(col){ let v=MC.maq[col]; if(v) return v; const im=mqTinte('punto',[col]); if(!im) return null; v=document.createElement('canvas'); v.width=im.width; v.height=im.height; const c=v.getContext('2d'); c.drawImage(im,0,0); c.globalCompositeOperation='source-atop'; c.globalAlpha=0.42; c.fillStyle=shade(col,0.06); c.fillRect(0,0,v.width,v.height); return MC.maq[col]=v; }
MD.antes.drawStitch=drawStitch;
drawStitch=function(c,x,y,s,col){ const im=mdHay()&&mcPunto(COLORS[col].c); if(!im) return MD.antes.drawStitch(c,x,y,s,col); const a=MQ.J.img.punto.a, e=s*1.02/a[3]; c.imageSmoothingQuality='high'; c.drawImage(im,x+s/2-a[2]*e/2,y+s/2-a[3]*e/2,a[2]*e,a[3]*e); };
MD.antes.renderWorkshop=renderWorkshop;
renderWorkshop=function(){ MD.antes.renderWorkshop(); if(!mdHay()) return; const l=$('#ws-list'), cv=document.createElement('canvas'); cv.style.cssText='grid-column:1/-1;width:100%;max-width:900px;aspect-ratio:900/270;border-radius:22px;display:block;margin:0 auto;background:#f3dfe6'; l.prepend(cv); const d=dprJuego(1.5); cv.width=900*d; cv.height=270*d; const c=cv.getContext('2d'), t0=performance.now(); let v=false;
  const f=()=>{ if(!cv.isConnected) return; if(curScreen!=='workshop'){ if(v) return; return void setTimeout(f,100); } v=true; const t=(performance.now()-t0)/1000; if(mcListas(['esc_telar'])){ c.setTransform(d,0,0,d,0,0); c.imageSmoothingQuality='high'; c.drawImage(MQ.im.get('esc_telar'),0,0,900,270); drawNPCFig(c,'rosa',588,222,{t,sc:1.7,dir:-1}); const nl=nightLevel(); if(nl>0.3){ c.fillStyle=`rgba(24,30,78,${(0.26*nl).toFixed(3)})`; c.fillRect(0,0,900,270); } } requestAnimationFrame(f); }; f(); };

/* ---------- la casa: muebles ---------- */
function mcMueble(f){ const n=f.draw==='rug'?'m_alf':'m_'+f.k; return mdHay()&&MQ.J.img[n]?n:null; }
MD.antes.drawFurn=drawFurn;
drawFurn=function(c,f,x,y,s,t,o){ o=o||{}; const n=mcMueble(f), a=n&&MQ.J.img[n], im=a&&(a.m?mqTinte(n,[f.draw==='rug'?f.col:o.col||'#4a8fdc']):mqIm(n)); if(!im) return MD.antes.drawFurn(c,f,x,y,s,t,o); const e=MQ_U/(a.q||100), al=n==='m_alf';
  if(f.k==='nav_chimenea') SU.luces.push([x,y-26*s,s*0.75]); else if(f.k==='nav_arbolito') SU.luces.push([x,y-60*s,s*0.5]);
  c.save(); cvMenea(c,'fu_'+f.k,x,y,t); c.translate(x,al?y-8:y); c.scale(o.g?-s:s,s); if(al) c.scale((o.w||2)/2,1); else if(!o.encima&&!o.tapa&&f.k!=='nav_alfombra'){ const w=a.a[2]*e*0.5; c.fillStyle='rgba(60,35,15,.2)'; c.beginPath(); c.ellipse((o.g?-1:1)*w*0.1,-5,w*0.96,Math.min(15,w*0.34),0,0,7); c.fill(); }
  c.imageSmoothingQuality='high'; c.drawImage(im,-a.a[0]*e,-a.a[1]*e,a.a[2]*e,a.a[3]*e); if(f.k==='pecera') mcPecera(c,t||0); if(f.k==='caballete') cvCaballete(c); if(f.paq==='navidad') mnMueble(c,f.k,a,e,t||0);
  if(f.k==='lampara'&&(curScreen==='house'?cvLampara(x):nightLevel()>0.35)){ const g=c.createRadialGradient(0,-134,6,0,-134,66); g.addColorStop(0,'rgba(255,232,160,.75)'); g.addColorStop(1,'rgba(255,232,160,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,-134,66,0,7); c.fill(); } c.restore(); };
function mcPecera(c,t){ const y0=-46; c.save(); let g=c.createRadialGradient(-10,y0-12,4,0,y0,34); g.addColorStop(0,'#c4ecfb'); g.addColorStop(1,'#5fb2e2'); c.beginPath(); c.arc(0,y0,31,0,7); c.clip(); c.fillStyle='rgba(214,240,252,.6)'; c.fillRect(-32,y0-32,64,64); c.fillStyle=g; c.beginPath(); c.ellipse(0,y0+16,40,36,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(0,y0-17,25,4.6,0,0,7); c.fill();
  c.fillStyle='#ecd6a2'; c.beginPath(); c.ellipse(0,y0+31,28,12,0,0,7); c.fill(); c.lineCap='round'; for(const [x,h,q] of [[-14,24,'#4fae5a'],[-9,17,'#6cc56a'],[15,20,'#4fae5a']]){ c.strokeStyle=q; c.lineWidth=3.4; c.beginPath(); c.moveTo(x,y0+24); c.quadraticCurveTo(x+Math.sin(t+x)*4,y0+24-h*0.6,x+Math.sin(t*1.2+x)*3,y0+24-h); c.stroke(); }
  for(let i=0;i<3;i++){ const X=Math.sin(t*0.9+i*2)*17, Y=y0-4+i*8+Math.sin(t*2+i)*2, d=Math.cos(t*0.9+i*2)>0?1:-1, q=['#f59a38','#e4574f','#f4c430'][i]; c.save(); c.translate(X,Y); c.scale(d,1); c.fillStyle=shade(q,-0.12); c.beginPath(); c.moveTo(-5,0); c.quadraticCurveTo(-11,-7,-12,-3); c.quadraticCurveTo(-10,0,-12,3); c.quadraticCurveTo(-11,7,-5,0); c.fill(); g=c.createLinearGradient(0,-5,0,5); g.addColorStop(0,shade(q,0.3)); g.addColorStop(1,shade(q,-0.1)); c.fillStyle=g; c.beginPath(); c.ellipse(0,0,7.4,4.8,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(3.4,-1.2,1.7,0,7); c.fill(); c.fillStyle='#2a1c14'; c.beginPath(); c.arc(3.8,-1.2,1,0,7); c.fill(); c.restore(); }
  c.restore(); c.strokeStyle='rgba(235,250,255,.85)'; c.lineWidth=2; c.beginPath(); c.arc(0,y0,31,0,7); c.stroke(); c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.arc(0,y0,24,Math.PI*1.08,Math.PI*1.36); c.stroke(); c.strokeStyle='#eefaff'; c.lineWidth=3; c.beginPath(); c.ellipse(0,y0-28,14,4.4,0,0,7); c.stroke(); }
MD.antes.drawWallItem=drawWallItem;
drawWallItem=function(c,f,x,y,t){ const n=mcMueble(f), im=n&&mqIm(n); if(!im) return MD.antes.drawWallItem(c,f,x,y,t); const a=MQ.J.img[n], e=MQ_U/(a.q||100); c.save(); c.translate(x,y); c.imageSmoothingQuality='high'; if(f.k==='ventana'){ c.save(); c.beginPath(); c.rect(-54,-48,108,94); c.clip(); cvVista(c,-54,-48,108,94,t||0); c.restore(); if(n){ const v=mqTinte(n,[GD.p&&curScreen==='house'?GD.p.color:P()?P().color:'#e4574f']); if(v){ c.drawImage(v,-a.a[0]*e,-a.a[1]*e,a.a[2]*e,a.a[3]*e); c.restore(); return; } } }
  if(f.k==='nombre'){ const v=mqTinte(n,[GD.p&&curScreen==='house'?GD.p.color:P()?P().color:'#e4574f']); if(v){ c.drawImage(v,-a.a[0]*e,-a.a[1]*e,a.a[2]*e,a.a[3]*e); c.restore(); return; } }
  if(f.k==='guirnalda') c.rotate(Math.sin((t||0)*1.1)*0.012); if(f.k==='estrella'){ c.rotate(Math.sin((t||0)*1.5)*0.08); const g=c.createRadialGradient(0,0,8,0,0,44); g.addColorStop(0,`rgba(255,226,120,${0.4+Math.sin((t||0)*3)*0.12})`); g.addColorStop(1,'rgba(255,226,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,44,0,7); c.fill(); }
  c.drawImage(im,-a.a[0]*e,-a.a[1]*e,a.a[2]*e,a.a[3]*e);
  if(f.k==='reloj'){ const d=new Date(now()), m=d.getMinutes()/60, h=(d.getHours()%12+m)/12; c.strokeStyle='#5a3d22'; c.lineCap='round'; for(const [v,l,w] of [[h,7.5,2.6],[m,11,1.8]]){ c.lineWidth=w; c.beginPath(); c.moveTo(0,-9); c.lineTo(Math.sin(v*6.283)*l,-9-Math.cos(v*6.283)*l*0.82); c.stroke(); } c.fillStyle='#e4574f'; c.beginPath(); c.arc(0,-9,2,0,7); c.fill(); }
  if(f.k==='pizarra'){ const p=curScreen==='house'?GD.p:null, b=p?boardImage(p):null; if(b) c.drawImage(b,-39,-26,78,49); else if(!p){ c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.moveTo(-24,0); c.quadraticCurveTo(-10,-14,4,0); c.quadraticCurveTo(16,12,26,-4); c.stroke(); } const k=p?boardOf(p).notes.length:0; for(let i=0;i<Math.min(3,k);i++){ c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(15-i*13,-21+i*4,15,13); c.fillStyle=['#fff3a8','#ffd1dc','#d6ecff'][i]; c.fillRect(14-i*13,-22+i*4,15,13); } }
  c.restore(); };
/* ---------- la casa: el cuarto ---------- */
/* la sala entera: tres tramos seguidos de 760 (la pared del fondo, con la ventana, en medio). x de la sala: de -760 a 1660 */
function mcCuarto(p,R){ MC.usa=true; const k=[R.wall,R.pat,R.floor,p.color].join(); if(MC.clave===k&&MC.cuarto) return MC.cuarto; const w=mqTinte('pared_'+R.pat,[R.wall,p.color]), s=R.floor==='moqueta'?mqTinte('piso_moqueta',[shade(p.color,0.5)]):mqIm('piso_'+R.floor); if(!w||!s) return null;
  const e=1.2, cv=document.createElement('canvas'); cv.width=2420*e; cv.height=600*e; const c=cv.getContext('2d'); c.imageSmoothingQuality='high'; c.drawImage(s,0,0,cv.width,cv.height); c.clearRect((760+384)*e,66*e,132*e,142*e); c.drawImage(w,0,0,cv.width,cv.height);
  const g=c.createLinearGradient(0,330*e,0,380*e); g.addColorStop(0,'rgba(70,35,15,0)'); g.addColorStop(0.24,'rgba(70,35,15,.2)'); g.addColorStop(1,'rgba(70,35,15,0)'); c.fillStyle=g; c.fillRect(70*e,340*e,2280*e,40*e); [...MQ.tin.keys()].filter(q=>/^(pared|piso)_/.test(q)).forEach(q=>MQ.tin.delete(q)); MC.clave=k; return MC.cuarto=cv; }
MD.antes.drawRoom=drawRoom;
drawRoom=function(t){
  const cv=$('#gcv'), p=GD.p; if(!cv||!p) return; const R=roomOf(p); if(!mdHay()||!MOTIVOS_MC.includes(R.pat)||!FLOORS.some(f=>f.k===R.floor&&!f.draw)) return MD.antes.drawRoom(t);
  const F=mcCuarto(p,R), c=cv.getContext('2d'); if(!F){ if(!mcEspera('cuarto')) return MD.antes.drawRoom(t); c.setTransform(1,0,0,1,0,0); c.fillStyle=R.wall; c.fillRect(0,0,cv.width,cv.height); return; }
  const dt=Math.min(0.05,Math.max(0,t-(RM.last||t))); RM.last=t; roomMover(dt); const x0=Math.round((GD.camX||0)*GD.k)/GD.k, vw=GD.roomVW||RW.W, ve=(a,b)=>b>x0&&a<x0+vw, Q=[-1,0,1].filter(q=>ve(q*760,q*760+900));
  c.setTransform(GD.k,0,0,GD.k,-x0*GD.k,0); c.imageSmoothingQuality='high'; if(ve(382,518)){ c.save(); c.beginPath(); c.rect(382,64,136,146); c.clip(); cvVista(c,382,64,136,146,t); c.restore(); } { const e=F.width/2420, a=Math.max(0,Math.floor((x0+760)*e)), n=Math.min(F.width-a,Math.ceil(vw*e)+2); c.drawImage(F,a,0,n,F.height,a/e-760,0,n/e,RW.H); }
  const nl=nightLevel(); if(nl<0.5&&ve(500,680)){ c.fillStyle='rgba(255,246,200,.2)'; for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){ const X=505+a*66+b*34, Y=392+b*46; c.beginPath(); c.moveTo(X,Y); c.lineTo(X+60,Y); c.lineTo(X+91,Y+42); c.lineTo(X+31,Y+42); c.closePath(); c.fill(); } } // el sol que entra por la ventana
  const sel=GD.mine&&invSel&&invSel.startsWith('fu_')?furn(invSel):null, L=[], cosas=[]; CV.luz.clear(); // paredes libres, luces y tramos: casa2.js
  const en=(q,f)=>{ c.save(); c.translate(q*760,0); const g=GD.fantasma; if(g) GD.fantasma={x:g.x-q*760,y:g.y}; cvZona(q,f); GD.fantasma=g; c.restore(); };
  Q.forEach(q=>{ SU.luces=[]; cvLuces(R,q); en(q,()=>cvDibujaPared(c,R,p,t,sel,q)); });
  Q.forEach(q=>en(q,()=>{ const Z=cvZR(R,q); if(sel&&sel.z==='floor') suGuia(c,Z,sel,t); suCosas(c,Z,p,t).forEach(o=>cosas.push({y:o.y,d:()=>{ const n=SU.luces.length; en(q,o.d); for(let i=n;i<SU.luces.length;i++) SU.luces[i][0]+=q*760; }})); cvLuces(R,q); SU.luces.forEach(l=>L.push([l[0]+q*760,l[1],l[2]])); })); { const o=cfTartaCasa(c,p,R); if(o) cosas.push(o); } // lo que se trajo de la cafetería
  SU.luces=L; cosas.concat(roomGente().map(a=>({y:a.y,d:()=>drawGenteRoom(c,a,t)}))).sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(sel&&sel.z==='floor'&&GD.fantasma){ const q=cvQ(GD.fantasma.x,GD.fantasma.y); en(q,()=>suFantasma(c,cvZR(R,q),sel,p,t)); }
  if(cvDuerme()){ c.fillStyle='rgba(22,28,74,.3)'; c.fillRect(x0,0,vw,RW.H); }
  if(nl>0.3){ c.fillStyle=`rgba(22,28,74,${(0.34*nl).toFixed(3)})`; c.fillRect(x0,0,vw,RW.H); c.save(); c.globalCompositeOperation='lighter'; SU.luces.forEach(([x,y,s])=>{ if(!ve(x-170*s,x+170*s)) return; const g=c.createRadialGradient(x,y,4,x,y,170*s); g.addColorStop(0,'rgba(255,190,100,.5)'); g.addColorStop(1,'rgba(255,190,100,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,170*s,0,7); c.fill(); }); c.restore(); }
  cvFlechas(c);
};
const MOTIVOS_MC=['liso','rayas','lunares','flores','estrellas','nav_papel'];
/* al volver al pueblo se sueltan las escenas grandes */
{ const f=mdSuelta; mdSuelta=function(){ f(); if(curScreen!=='village'||!MC.usa) return; MC.usa=false; for(const [n,b] of MQ.im) if(/^(esc_|most_|pared_|piso_|vt_)/.test(n)){ b.close&&b.close(); MQ.im.delete(n); } if(MC.cuarto){ MC.cuarto=null; MC.clave=''; } }; }
