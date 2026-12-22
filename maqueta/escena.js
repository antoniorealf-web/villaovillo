"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · escena (qué se dibuja y dónde)
   Mismos datos que drawVillage() (js/mundo/mundo.js): si allí cambia algo, aquí también.
   Todavía con el dibujo de siempre: bancales y jardines, animales de la granja y lo de los paquetes de temporada.
   ========================================================= */
const MQ_ED=new Set(['taller','tienda','ayto','panaderia','biblio','obras','casa_bellota','casa_roque']); // edificio → una imagen con su nombre
const MQ_ANIM={huerto:0};
let MQ_FIJO=null, MQ_VES={};
function mqFijo(){ // lo que no cambia nunca: bosque, rocas, arbustos y bancos
  const L=[], p=(n,x,y,s)=>L.push([n,x,y,s]); const arb=t=>p(t.k==='pine'?(t.i%2?'pino':'pino2'):(t.i%2?'arbol':'arbol2'),t.x,t.y,t.s*MQ.J.ARB);
  FOREST.forEach(t=>{ if(t.x<=1975) arb(t); }); AMP_BOSQUE().forEach(arb); ROCKS.filter(r=>r[0]<=1975).concat(AMP.rocas).forEach(([x,y,s])=>p('roca',x,y,s*0.95));
  BUSHES.forEach(([x,y],i)=>p(i%2?'arbusto':'arbustoF',x,y,0.78)); AMP.arbustos.forEach(([x,y],i)=>p(i%2?'arbusto':'arbustoF',x,y,0.78)); BENCHES.concat(BV.bancos).forEach(([x,y])=>p('banco',x,y,0.8)); return L;
}
function mqCasa(E,b,q){ const col=q?q.color:'#a89a86', im=mqTinte('casaNina',[shade(col,-0.05),shade(col,-0.18),shade(col,0.72)],q?'Casa de '+q.name:'Casa vacía'); if(im) mqPieza(E,'casaNina',b.x+b.w/2,b.y+b.h,{im}); }
function mqHumo(c,x,y){ for(let k=0;k<4;k++){ const f=(tGlobal*0.16+k/4)%1; brillo(c,x+Math.sin(tGlobal*0.7+k*2+f*3)*7*f+f*16,y-f*74,7+f*17,'255,255,255',0.5*Math.sin(Math.PI*Math.min(1,f*1.15))); } }
const MQ_CHIM={panaderia:3,casa_bellota:2.8,houseA:2.8,houseB:2.8,obras:2.9}; // ancho del modelo: de ahí sale dónde está la chimenea

/* ---------- jardines y bancales (dibujo de siempre, sin su fondo) ---------- */
function mqJardin(c,b,p){
  if(!p||!p.jardin) return; const F=jdF(p), cw=(b.w-10)/JD.C, ch=(b.h-10)/F, cx0=b.x+5, cy0=b.y+5;
  p.jardin.cam.forEach((k,i)=>{ if(!k) return; c.fillStyle=jdK(k)==='sh_cam_baldosa'?'#dca070':'#d2ccbf'; roundRect(c,cx0+(i%JD.C)*cw+0.5,cy0+Math.floor(i/JD.C)*ch+0.5,cw-1,ch-1,3); c.fill(); });
  p.jardin.cel.map((o,i)=>o&&{o,i}).filter(Boolean).sort((a,z)=>Math.floor(a.i/JD.C)+jdTam(a.o.k)[1]-Math.floor(z.i/JD.C)-jdTam(z.o.k)[1]).forEach(({o,i})=>{ const [w,h]=jdTam(o.k), x=cx0+(i%JD.C+w/2)*cw, y=cy0+(Math.floor(i/JD.C)+h)*ch, es=cw/JD.cs*0.95; if(plTipo(o.k)) plDibuja(c,o,x,y,tGlobal,es,i); else jdObjeto(c,o,x,y,tGlobal,es,i); jdEncima(c,o,x,y,tGlobal,es,i); });
}
function mqAgua(c,b,p){ if(p!==P()||!needsWater(p)) return; const y=b.y-14+Math.sin(tGlobal*4)*4, x=b.x+b.w-6; c.fillStyle='#fffaf1'; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.strokeStyle='#4a8fdc'; c.lineWidth=3; c.stroke(); c.fillStyle='#000'; c.font='20px serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('💧',x,y+1); }
function mqHuerto(c,E,b){
  const G=huGeoPueblo(b), ps=DB.profiles, x1=b.x+10, x2=b.x+b.w-10, y1=b.y+18, y2=b.y+b.h-4;
  [0,1].forEach(k=>{ const q=ps[k]; if(!q) return; const L=G.Ws[k]*G.cs, x0=G.x[k]; pieza(c,'mqhu'+k,[x0-16,G.y0-40,x0+L+16,G.y0+L+16],500,g=>huDibujaParcela(g,q,x0,G.y0,G.cs,tGlobal)); const im=mqLetrero('letreroP',q.name,q.color); if(im) mqPieza(E,'letreroP',x0+L/2,G.y0-12,{im}); });
  const peq=G.Ws[0]<=G.Ws[1]?0:1, xe=G.x[peq]+G.Ws[peq]*G.cs/2, ye=G.y0+G.Ws[peq]*G.cs+92; if(ye<b.y+b.h-6) mqPieza(E,'espanta',xe,ye,{s:0.85});
  for(let x=b.x+34;x<b.x+b.w-30;x+=44){ if(Math.abs(x-G.cx)<64||Math.abs(x-xe)<40) continue; const fondo=G.y0+Math.max(...[0,1].filter(k=>x>=G.x[k]-12&&x<=G.x[k]+G.Ws[k]*G.cs+12).map(k=>G.Ws[k]*G.cs),0)+26; if(fondo<=b.y+b.h-20) mqPieza(E,'girasol',x,b.y+b.h-18,{s:0.8}); }
  mqPieza(E,'caseta',G.cx,b.y+140); const f0=(tGlobal*0.06)%2, f=f0<1?f0:2-f0, ry=b.y+178+f*(b.h-230); E.push({y:ry,d:c=>mqGente(c,'hilo',G.cx,ry,MQ_ANIM.robot=MQ_ANIM.robot||{},{s:0.8,paso:40})});
  mqPieza(E,'vallaH',b.x+b.w/2,y1); mqPieza(E,'vallaHL',x1,y2,{y:y2-1}); mqPieza(E,'vallaHL',x2,y2,{y:y2-1}); mqPieza(E,'vallaHF',(x1+G.cx-40)/2,y2); mqPieza(E,'vallaHF',(x2+G.cx+40)/2,y2);
}
function mqGranja(c,E,z){
  const cx=z.x+z.w/2; if(!obraHecha(GJ_OBRA)){ const pl=obraPlano(GJ_OBRA), t=pl?'Granja '+Math.min(GJ_OBRA.precio,obraTotal('granja'))+' de '+GJ_OBRA.precio:'Lía tiene una idea…', im=mqLetrero('letreroG',t); if(pl) mqPieza(E,'obraSolar',cx,z.y+z.h-90); if(im) mqPieza(E,'letreroG',cx,z.y+z.h-(pl?20:40),{im}); return; }
  mqPieza(E,'granero',cx-28,z.y+286,{s:0.94});
  gjCorrales(z).forEach(r=>{ const q=DB.profiles[r.i], col=q?q.color:'#c9b89a', yb=r.y+r.h, g=r.i?r.x+74+(r.w-74)/2:r.x+(r.w-74)/2;
    mqPieza(E,'vallaG',r.x+r.w/2,r.y); mqPieza(E,'vallaL',r.x,yb,{y:yb-1}); mqPieza(E,'vallaL',r.x+r.w,yb,{y:yb-1}); mqPieza(E,'vallaGF',g,yb);
    const im=mqTinte('gallinero',[col]); if(im) mqPieza(E,'gallinero',r.i?r.x+r.w-60:r.x+60,r.y+90,{im}); mqPieza(E,'abrevadero',r.i?r.x+70:r.x+r.w-70,r.y+66);
    if(q){ E.push({y:yb-4,d:c=>{ mqNormal(c); gjEnCorral(c,r,q); }}); const l=mqLetrero('letreroP',q.name,q.color); if(l) mqPieza(E,'letreroP',r.x+r.w/2,yb+34,{im:l}); } });
}
function mqGlorieta(c,E){
  const G=BV.glorieta, e=bvElegida(); if(!e){ const im=mqLetrero('letreroG','¿Qué pondremos aquí?'); if(im) mqPieza(E,'letreroG',G.x,G.y+8,{im}); return; }
  const o=GL_OPC[e]; if(!obraHecha(o.obra)){ mqPieza(E,'obraSolar',G.x,G.y-10,{s:0.85}); const im=mqLetrero('letreroG',o.n+' '+Math.min(o.precio,obraTotal(o.obra.id))+'/'+o.precio); if(im) mqPieza(E,'letreroG',G.x,G.y+44,{im}); return; }
  if(e==='reloj'){ mqPieza(E,'reloj',G.x,G.y,{s:1.15,y:G.y-20}); E.push({y:G.y-19,d:c=>{ mqNormal(c); const d=new Date(now()), hh=d.getHours()%12+d.getMinutes()/60, mm=d.getMinutes(), y=G.y-12, m=(a,L,w)=>{ c.strokeStyle='#5a3d22'; c.lineCap='round'; c.lineWidth=w; c.beginPath(); c.moveTo(G.x,y); c.lineTo(G.x+Math.sin(a)*L,y-Math.cos(a)*L*MQ.J.SE); c.stroke(); }; m(hh/12*6.2832,38,7); m(mm/60*6.2832,56,5); c.fillStyle='#ffd24a'; c.beginPath(); c.arc(G.x,y,6,0,7); c.fill(); c.lineCap='butt'; }}); }
  else if(e==='quiosco'){ mqPieza(E,'quiosco',G.x,G.y+6,{y:G.y+30}); E.push({y:G.y+31,d:c=>{ mqNormal(c); if(sndCfg().music){ c.font='20px serif'; c.textAlign='center'; c.fillStyle='#000'; for(let i=0;i<3;i++){ const f=(tGlobal*0.5+i/3)%1; c.globalAlpha=1-f; c.fillText(i%2?'🎵':'🎶',G.x-30+i*30+Math.sin(tGlobal*2+i)*6,G.y-200-f*40); } c.globalAlpha=1; } }});
    if(new Date(now()).getDay()===0) ['rosa','tomas','coco'].forEach((k,i)=>{ const a=tGlobal*0.6+i*2.1, x=G.x+Math.cos(a)*108, y=G.y+14+Math.sin(a)*52; E.push({y,d:c=>mqGente(c,k,x,y,MQ_ANIM['b'+i]=MQ_ANIM['b'+i]||{},{s:0.8})}); }); }
  else mqFuente(E,'fuentePeces',G.x,G.y+8,1.05);
}
function mqFuente(E,n,x,y,s){ mqPieza(E,n,x,y,{s,y:y+30}); E.push({y:y+31,d:c=>{ mqNormal(c); const h=y-76*s; c.fillStyle='rgba(235,250,255,.85)'; for(let k=0;k<7;k++) for(let j=0;j<5;j++){ const a=k/7*6.283+0.3, f=(tGlobal*0.9+j/5+k*0.13)%1, r=f*42*s; c.beginPath(); c.arc(x+Math.cos(a)*r,h-Math.sin(f*2.1)*20*s+f*f*66*s+Math.sin(a)*r*0.59,2.5-f,0,7); c.fill(); } }}); }

/* ---------- cosas pequeñas en vivo ---------- */
const MQ_FL=[]; function mqFlor(i){ if(MQ_FL[i]) return MQ_FL[i]; const v=document.createElement('canvas'); v.width=v.height=40; const g=v.getContext('2d'), col=['#f0635a','#ffd24a','#ffffff','#f283b4','#b18ae6'][i]; g.fillStyle='rgba(28,52,34,.22)'; g.beginPath(); g.ellipse(23,35,9,3.6,0,0,7); g.fill(); g.strokeStyle='#4e9f4c'; g.lineWidth=2.4; g.beginPath(); g.moveTo(20,36); g.lineTo(20,18); g.stroke();
  for(let k=0;k<5;k++){ const a=k*1.257-1.57, x=20+Math.cos(a)*6.4, y=15+Math.sin(a)*5; const d=g.createRadialGradient(x-2,y-2,1,x,y,6); d.addColorStop(0,shade(col,0.35)); d.addColorStop(1,shade(col,-0.1)); g.fillStyle=d; g.beginPath(); g.arc(x,y,5.4,0,7); g.fill(); } g.fillStyle=i===1?'#e08a2a':'#ffc93a'; g.beginPath(); g.arc(20,15,3.8,0,7); g.fill(); return MQ_FL[i]=v; }
function mqMariposa(c,b){ const f=Math.abs(Math.sin(tGlobal*9+b.a*3))*0.8+0.2, col=['#ffb347','#8fc7ff','#f59ac0'][Math.floor(b.sp*7)%3]; c.fillStyle='rgba(28,52,34,.18)'; c.beginPath(); c.ellipse(b.x+4,b.y+34,6*f,2.4,0,0,7); c.fill(); for(const q of [-1,1]){ c.fillStyle=col; c.beginPath(); c.ellipse(b.x+q*6*f,b.y-3,6*f,6.5,q*0.4,0,7); c.fill(); c.fillStyle=shade(col,-0.15); c.beginPath(); c.ellipse(b.x+q*4.5*f,b.y+4,4*f,4.5,-q*0.3,0,7); c.fill(); } c.fillStyle='#4a3424'; c.beginPath(); c.ellipse(b.x,b.y,1.6,6,0,0,7); c.fill(); }
function mqBanderines(c){ const a=[1080,582], z=[1320,582], m=[1200,650], cols=Object.values(COLORS).map(o=>o.c); c.strokeStyle='#fff6e2'; c.lineWidth=2; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...m,...z); c.stroke();
  for(let i=0;i<15;i++){ const t=(i+0.5)/15, x=(1-t)*(1-t)*a[0]+2*(1-t)*t*m[0]+t*t*z[0], y=(1-t)*(1-t)*a[1]+2*(1-t)*t*m[1]+t*t*z[1], v=Math.sin(tGlobal*2.4+i)*2; c.fillStyle=cols[i%cols.length]; c.beginPath(); c.moveTo(x-7,y); c.lineTo(x+7,y); c.lineTo(x+v,y+16); c.closePath(); c.fill(); c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+7,y); c.lineTo(x+v,y+16); c.closePath(); c.fill(); } }
function mqTelas(c,b,p){ const y=b.y+b.h, x0=b.x+b.w/2, L=(p.fabrics||[]).slice(-5); L.forEach((f,i)=>{ const u=(i-(L.length-1)/2)/2.6, fx=x0+u*88, s=Math.max(2.6,Math.min(5,29/f.w)), W=f.w*s, H=Math.ceil(f.cells.length/f.w)*s, yy=y-88+(1-u*u)*8, sk=Math.sin(tGlobal*1.7+i)*0.05; c.save(); c.translate(fx-W/2,yy); c.transform(1,0,sk,1,0,0);
    c.fillStyle='#fbf1dc'; roundRect(c,-2,0,W+4,H+4,2); c.fill(); f.cells.forEach((k,j)=>{ if(k&&COLORS[k]){ c.fillStyle=COLORS[k].c; c.fillRect((j%f.w)*s,Math.floor(j/f.w)*s+2,s+0.3,s+0.3); } }); const d=c.createLinearGradient(-2,0,W+2,0); d.addColorStop(0,'rgba(0,0,0,0)'); d.addColorStop(0.35,'rgba(255,255,255,.18)'); d.addColorStop(1,'rgba(40,30,10,.2)'); c.fillStyle=d; c.fillRect(-2,0,W+4,H+4); c.fillStyle='#d9534f'; c.fillRect(1,-3,4,7); c.fillRect(W-5,-3,4,7); c.restore(); }); }
function mqAviso(c,x,y,t){ c.fillStyle='#fffaf1'; c.beginPath(); c.arc(x,y,13,0,7); c.fill(); c.strokeStyle='#f2b632'; c.lineWidth=3; c.stroke(); c.fillStyle='#e4574f'; c.font="800 17px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText(t,x,y+1); }
function mqNombre(c,x,y,t){ c.font="800 16px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; const w=c.measureText(t).width+16; c.fillStyle='rgba(255,250,241,.92)'; roundRect(c,x-w/2,y-11,w,22,9); c.fill(); c.fillStyle='#5a3d22'; c.fillText(t,x,y+1); }
function mqVecino(c,n){ mqGente(c,n.k,n.x,n.y,n,{cerr:blinkFor(n.k,tGlobal+(n.home[0]%7)*0.37)}); const top=MQ.J.hoja[n.k].a[1]*0.68; if(n.k==='alcalde'){ c.font="800 13px 'Baloo 2',sans-serif"; c.fillStyle='#5a3d22'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('Alcalde',n.x,n.y+16); } if(hasEncargo(n.k)) mqAviso(c,n.x+18,n.y-top+4+Math.sin(tGlobal*4)*2,'!'); }
function mqJugadora(c){ drawDust(c); const hop=player.hop>0?Math.sin((0.32-player.hop)/0.32*Math.PI)*8:0; if(VISIT){ mqGente(c,'alcalde',player.x,player.y,player,{hop}); mqNombre(c,player.x,player.y-172,'Papá, el alcalde'); return; }
  const p=P(), L=lookOf(p), n='nina_'+mqEstilo(p), im=mqTinte(n,[L.hair,L.dress,L.skin]); if(im) mqGente(c,n,player.x,player.y,player,{im,hop:hop+(player.waving?Math.abs(Math.sin(tGlobal*7))*6:0),cerr:player.blinkT<0}); mqNombre(c,player.x,player.y-118,p.name); }

/* ---------- el pueblo entero ---------- */
function mqPueblo(){
  const c=vctx, p=P(); if(!p) return; const st=progressStats(p); NIGHTN=nightLevel(); NIGHTWINS.length=0; if(fijaMundo()){ cam.ok=false; MQ_FIJO=null; } DECO=decoPueblo({p,st}); BG_KEY=bgClave();
  if(!cam.ok){ const t=camTarget(); cam.x=t.x; cam.y=t.y; cam.ok=true; } pzInicio(vDpr*vScale); mqInicio(c); MQ.som=[]; if(!MQ_FIJO) MQ_FIJO=mqFijo(); c.setTransform(1,0,0,1,0,0); if(!mqSueloListo()) c.clearRect(0,0,MQ.W,MQ.H); mqSuelo(c);
  const hecho=bridgeDone(); if(!hecho&&vis(1916,828,200)){ const s=MQ.J.suelo.sin, im=MQ.im.get('suelo-sin'); if(im) c.drawImage(im,s[0]*0.68,s[1]*0.68,s[2]*0.68,s[3]*0.68); else mqPide('suelo-sin').catch(()=>{}); drawBridgeX(c); }
  // agua viva
  c.lineCap='round'; c.lineWidth=2.4; for(let i=0;i<34;i++){ const yy=WY0+(i*94+tGlobal*32)%(WH-WY0), q=(i%5-2)*11; if(!vis(1915,yy,20)||yy>795&&yy<862||yy>1915&&yy<2085) continue; const x=1919+Math.sin(yy/80)*10+q; c.strokeStyle=`rgba(255,255,255,${0.28+0.2*Math.sin(tGlobal*2+i)})`; c.beginPath(); c.moveTo(x-6,yy); c.quadraticCurveTo(x,yy-3,x+6,yy); c.stroke(); } c.lineCap='butt';
  if(vis(POND.x,POND.y,260)) for(let k=0;k<3;k++){ const f=(tGlobal*0.3+k/3)%1; c.strokeStyle=`rgba(255,255,255,${0.45*(1-f)})`; c.lineWidth=2; c.beginPath(); c.ellipse(POND.x-30+k*30,POND.y+10,8+f*40,4+f*20,0,0,7); c.stroke(); }
  if(!DECO.sinFlores) pzFlores(Math.min(160,st.stars*2+10)).forEach(([x,y,i])=>{ if(vis(x,y,10)) c.drawImage(mqFlor(i),x-11,y-20,22,22); });
  const E=[], pA=DB.profiles[0], pB=DB.profiles[1], ectx={p,pA,pB,st};
  [['A',pA],['B',pB]].forEach(([k,q])=>{ const b=B['plot'+k]; pieza(c,'mqplot'+k,[b.x-20,b.y-60,b.x+b.w+20,b.y+b.h+6],200,g=>mqJardin(g,b,q)); });
  MQ_FIJO.forEach(([n,x,y,s])=>mqPieza(E,n,x,y,{s}));
  const zl=zona('lab'); if(!zonaAbierta('lab')&&vis(zl.x+zl.w/2,zl.y+zl.h/2,zl.w)){ mqPieza(E,'obraSolar',zl.x+zl.w/2,zl.y+zl.h/2+10); const im=mqLetrero('letreroG','Laboratorio · muy pronto'); if(im) mqPieza(E,'letreroG',zl.x+zl.w/2,zl.y+zl.h/2+80,{im}); }
  const R=AMP.zonas.reservado; let l=mqLetrero('letrero','Pradera libre'); if(l) mqPieza(E,'letrero',R.x+R.w/2,R.y+R.h-20,{im:l}); l=mqLetrero('letreroG','Bulevar de Villaovillo'); if(l) mqPieza(E,'letreroG',BV.glorieta.x-215,BV.y-88,{im:l});
  BV.solares.forEach(z=>{ if(typeof bvSolarOcupado==='function'&&bvSolarOcupado(z.id)) return; const im=mqLetrero('letrero','Solar libre'); if(im) mqPieza(E,'letrero',z.x+z.w/2,z.y+z.h-40,{im,s:0.85}); });
  edificiosActivos().forEach(e=>{ const b=edRect(e), id=e.id, x=b.x+b.w/2, y=b.y+b.h;
    if(MQ_ED.has(id)){ mqPieza(E,id,x,y); if(id==='obras'&&vis(x,y,340)){ const h=MQ.J.hoja.rueda, im=MQ.im.get('rueda'); E.push({y:y-5,d:c=>mqPon(c,im,h.a,b.x+b.w+30,y-6,null,(Math.floor(tGlobal*7)%6)*h.a[2],0)}); }
      if(id==='ayto'&&vis(x,y,480)){ const r=(MQ.J.img.ayto.luz||[]).find(q=>q[2]===34&&q[1]>2); if(r) E.push({y:y+0.1,d:c=>{ mqNormal(c); const Y=y*MQ.k-MQ.cy, X=x*MQ.k-MQ.cx, al=r[1]*MQ_U, hx=x+(X-MQ.W/2)*MQ.kp*al, hy=y-al*(1-(Y-MQ.H/2)*MQ.kp), d=new Date(now()), m=(a,L,w)=>{ c.strokeStyle='#5a3d22'; c.lineCap='round'; c.lineWidth=w; c.beginPath(); c.moveTo(hx,hy); c.lineTo(hx+Math.sin(a)*L,hy-Math.cos(a)*L*0.81); c.stroke(); }; m((d.getHours()%12+d.getMinutes()/60)/12*6.2832,10,3); m(d.getMinutes()/60*6.2832,15,2.2); c.lineCap='butt'; }}); } }
    else if(id==='houseA'||id==='houseB') mqCasa(E,b,id==='houseA'?pA:pB);
    else if(id==='tablon'){ mqPieza(E,'tablon',x,y); const n=Math.min(4,taskCount()); if(n&&vis(x,y)) E.push({y:y+0.1,d:c=>{ mqNormal(c); mqAviso(c,x+62,y-128,String(n)); }}); }
    else if(id==='tend'){ mqPieza(E,'tend',x,y); if(vis(x,y,200)) E.push({y:y+0.1,d:c=>{ mqNormal(c); mqTelas(c,b,p); }}); }
    else if(id==='almendro') mqPieza(E,'almendro_'+almEstacion(),x,y);
    else if(id==='huertoVivo'){ if(vis(x,b.y+b.h/2,b.w)) mqHuerto(c,E,b); } else if(id==='granja'){ if(vis(x,b.y+b.h/2,b.w)) mqGranja(c,E,b); } else if(id==='glorieta'){ if(vis(BV.glorieta.x,BV.glorieta.y,300)) mqGlorieta(c,E); }
    else if(id.startsWith('bv_')){ const a=bvArbolesCache().find(q=>q.h===id.slice(3)); if(a&&vis(b.x,b.y,220)){ const et=plEtapa({k:a.k,rg:a.rg,g:0,need:0}), t=PL_ARB[jdK(a.k)], i=et?et.i:3; mqPieza(E,i<2?'a_brote':'a_'+t,b.x,b.y-4,{s:[0.8,1,0.42,0.6,0.72,0.82][i]}); E.push({y:b.y+30,d:c=>{ mqNormal(c); c.font="700 13px 'Baloo 2',sans-serif"; const w=c.measureText(a.quien).width+14; c.fillStyle='#fff3d6'; roundRect(c,b.x-w/2,b.y+10,w,18,6); c.fill(); c.fillStyle=a.color||'#5a3d22'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(a.quien,b.x,b.y+20); }}); } }
    else if(e.ve?e.ve(b):vis(x,b.y+b.h/2,b.w)) E.push({y,d:c=>{ mqNormal(c); pieza(c,'ed:'+id,e.caja?e.caja(b):[b.x-50,b.y-80,b.x+b.w+50,b.y+b.h+40],e.ritmo||90,g=>e.dibuja(g,b,ectx)); }}); // de otros paquetes: su dibujo de siempre
    const w=MQ_CHIM[id]; if(w&&(id[0]!=='h'||(id==='houseA'?pA:pB))) E.push({y:y+0.2,d:c=>{ mqNormal(c); mqHumo(c,x+w*0.29*MQ_U,y-3.42*MQ_U); }}); });
  [['A',pA],['B',pB]].forEach(([k,q])=>{ const [x,y]=buzonPos(k), ll=!!q&&mailCountOf(q)>0, n='buzon'+(ll?1:0), im=mqTinte(n,Array(3).fill(q?q.color:'#a89a86')); if(im) mqPieza(E,n,x,y,{im}); if(ll&&vis(x,y,120)) E.push({y:y+0.1,d:c=>{ mqNormal(c); mqAviso(c,x+20,y-98+Math.sin(tGlobal*3)*3,'!'); }}); });
  if(st.lv<2) mqPieza(E,'pozo',B.plaza.x,B.plaza.y+24); else mqFuente(E,'fuente',B.plaza.x,B.plaza.y,1);
  TREE_SPOTS.slice(0,st.trees).forEach(([x,y],i)=>{ if(!edPisa(x,y)) mqPieza(E,['spot0','spot1','arbustoS'][i%3],x,y,{s:i%3===2?0.78:0.6}); });
  if(st.lv>=2) LAMPS.concat(AMP.farolas).forEach(([x,y])=>mqPieza(E,'farola',x,y,{s:0.95}));
  if(hecho) mqPieza(E,'baranda',1916,828,{y:858}); mqPieza(E,'barandaB',1920,BV.y,{y:BV.y+84});
  for(let d=0;d<3;d++){ const a=tGlobal*0.25+d*2.1, x=POND.x+Math.cos(a)*(POND.rx-50), y=POND.y+Math.sin(a)*(POND.ry-30); if(vis(x,y)) E.push({y,d:c=>mqPon(c,MQ.im.get('pato'),MQ.J.img.pato.a,x,y+Math.sin(tGlobal*2+d),{fl:Math.sin(a)>0,s:0.9})}); }
  npcs.forEach(n=>{ if(vis(n.x,n.y,110)) E.push({y:n.y,d:c=>mqVecino(c,n)}); });
  DECO.ent.forEach((e,i)=>{ if(vis(e.x,e.y,e.m||200)) E.push({y:e.y,d:c=>{ mqNormal(c); if(e.caja) pieza(c,'ent:'+(e.id||i),e.caja,e.ritmo||90,g=>e.d(g)); else e.d(c); }}); });
  E.push({y:player.y,d:c=>{ mqNormal(c); mqJugadora(c); }});
  // sombras (en el suelo, antes que nada) y todo lo demás por orden
  MQ.som.forEach(([n,x,y,s])=>{ const im=MQ.im.get(n+'.s'); if(im) mqPon(c,im,MQ.J.img[n].s,x,y,{s,plano:1}); });
  E.sort((a,b)=>a.y-b.y).forEach(e=>{ try{ if(e.d){ mqNormal(c); e.d(c); } else mqPinta(c,e); }catch(err){ apuntaFallo(err,'maqueta:dibujo'); } }); MQ.dib=E.length; mqNormal(c);
  if(st.lv>=3&&!DECO.sinBanderines&&vis(1200,620,200)) mqBanderines(c);
  if(NIGHTN<0.5&&!DECO.sinMariposas) butterflies.forEach(b=>{ if(vis(b.x,b.y,20)) mqMariposa(c,b); });
  if(tapFx){ c.strokeStyle=`rgba(255,255,255,${1-tapFx.t*2})`; c.lineWidth=4; c.beginPath(); c.ellipse(tapFx.x,tapFx.y,10+tapFx.t*40,6+tapFx.t*24,0,0,7); c.stroke(); }
  mqNoche(c,st); DECO.encima.forEach(f=>{ try{ f(c); }catch(err){ apuntaFallo(err,'pueblo:encima'); } });
}
/* ---------- noche: como drawNight() (js/mundo/noche.js), con las luces de la maqueta ---------- */
function mqNoche(c,st){
  const n=NIGHTN; $('#scr-village').classList.toggle('night',n>0.5); if(n<=0) return; const W=Math.ceil(MQ.W/2), H=Math.ceil(MQ.H/2), k=MQ.k;
  if(!NOC) NOC=document.createElement('canvas'); if(NOC.width!==W||NOC.height!==H){ NOC.width=W; NOC.height=H; } const o=NOC.getContext('2d'); o.setTransform(1,0,0,1,0,0); o.globalCompositeOperation='source-over'; o.clearRect(0,0,W,H); o.fillStyle=`rgba(14,24,70,${0.62*n})`; o.fillRect(0,0,W,H); o.setTransform(k/2,0,0,k/2,-MQ.cx/2,-MQ.cy/2); o.globalCompositeOperation='destination-out';
  const L=[]; if(st.lv>=2) LAMPS.concat(AMP.farolas).forEach(([x,y])=>{ L.push([x,y-108,64,0.95,1.5]); L.push([x,y-20,150,0.8,0.7]); });
  MQ.luces.forEach(([x,y,r])=>{ if(r===30&&st.lv>=2) { L.push([x,y,r*1.7,0.95,1.1]); } else L.push([x,y,r*1.7,0.95,1.1]); });
  edificiosActivos().filter(e=>e.luz).forEach(e=>{ const b=edRect(e); if(b&&b.door) L.push([b.door[0],b.door[1]-14,84,0.6,0.5]); });
  L.push([player.x,player.y-46,115,0.62,0]); L.push([B.plaza.x,B.plaza.y,110,0.45,0.25]); L.push([POND.x,POND.y,150,0.3,0]); npcs.forEach(q=>L.push([q.x,q.y-40,56,0.4,0])); (DECO.luz||[]).forEach(l=>L.push(l));
  const V=L.filter(([x,y,r])=>vis(x,y,r)); V.forEach(([x,y,r,a])=>brillo(o,x,y,r,'0,0,0',a)); c.setTransform(1,0,0,1,0,0); c.drawImage(NOC,0,0,W*2,H*2); mqNormal(c); c.save(); c.globalCompositeOperation='lighter';
  V.forEach(([x,y,r,a,w])=>{ if(w) brillo(c,x,y,r*0.85,'255,186,88',0.26*w*n); });
  for(let i=0;i<26;i++){ const b=BUSHES[i%BUSHES.length], x=b[0]+Math.sin(tGlobal*0.5+i*1.7)*60, y=b[1]-30+Math.cos(tGlobal*0.7+i)*30, a=(Math.sin(tGlobal*2.3+i*2.1)+1)/2*n; if(vis(x,y,10)) brillo(c,x,y,10,'255,240,140',0.9*a); } c.restore();
}
/* ---------- mapa: el pueblo entero en pequeño (openMap pone el tamaño y los toques; aquí se pinta encima) ---------- */
function mqMapa(){
  const cv=$('#mapcv'), c=cv.getContext('2d'), k=cv.width/WW, p=P(), L=[], e=MQ_U/100; c.setTransform(k,0,0,k,0,-WY0*k); c.imageSmoothingQuality='high'; c.drawImage(MQ.im.get('suelo-mini'),0,WY0,WW,WH-WY0);
  const pon=(n,x,y,s,im)=>{ const a=MQ.J.img[n]; im=im||MQ.im.get(n); if(a&&im) L.push({y,d:()=>c.drawImage(im,x-a.a[0]*e*s,y-a.a[1]*e*s,a.a[2]*e*s,a.a[3]*e*s)}); };
  (MQ_FIJO||mqFijo()).forEach(([n,x,y,s])=>pon(n,x,y,s)); const eds=edificiosActivos();
  eds.forEach(d=>{ const b=edRect(d), x=b.x+b.w/2, y=b.y+b.h; if(MQ_ED.has(d.id)) pon(d.id,x,y,1); else if(d.id==='houseA'||d.id==='houseB'){ const q=DB.profiles[d.id==='houseA'?0:1], col=q?q.color:'#a89a86'; pon('casaNina',x,y,1,mqTinte('casaNina',[shade(col,-0.05),shade(col,-0.18),shade(col,0.72)],q?'Casa de '+q.name:'Casa vacía')); }
    else if(d.id==='almendro') pon('almendro_'+almEstacion(),x,y,1); else if(d.id==='granja'&&obraHecha(GJ_OBRA)) pon('granero',x-28,b.y+286,0.94); else if(d.id==='huertoVivo') pon('caseta',x,b.y+190,1.6); });
  L.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  const lab=(b,t)=>{ c.font="800 44px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; const w=c.measureText(t).width+40, x=b.x+b.w/2, y=b.y+b.h+12; c.fillStyle='rgba(255,250,241,.95)'; roundRect(c,x-w/2,y-34,w,68,24); c.fill(); c.fillStyle='#5a3d22'; c.fillText(t,x,y+2); };
  eds.forEach(d=>{ if(d.mapa&&d.mapa.etiqueta) lab(edRect(d),edVal(d.mapa.etiqueta,d)); }); if(!zonaAbierta('huerto')) lab(zona('huerto'),'🤖 🔒'); if(!zonaAbierta('lab')) lab(zona('lab'),'🔭 🔒'); if(!zonaAbierta('granja')) lab(zona('granja'),'🐄 🔒');
  c.fillStyle='#fffaf1'; c.beginPath(); c.arc(player.x,player.y-20,40,0,7); c.fill(); c.fillStyle=p.color; c.beginPath(); c.arc(player.x,player.y-20,32,0,7); c.fill(); c.font='40px serif'; c.fillStyle='#000'; c.fillText('⭐',player.x,player.y-20);
}
