"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · campo: huerto, jardines de las niñas y granja, vistos desde el pueblo
   Los animales andan un rato, se paran y miran a la cámara; de noche se quedan quietos y el perro duerme.
   Las imágenes se piden solo cuando hacen falta (cada partida tiene sus animales y sus plantas).
   ========================================================= */
/* ---------- plantas y objetos del jardín ---------- */
const MQ_FLOR={'pl_🌷':'tulipan','pl_🌼':'margarita','pl_🌻':'girasol','pl_🌹':'rosa','pl_🌺':'hibisco','pl_🌸':'cerezo','pl_🍀':'trebol'}, MQ_CUELGA={sh_campanilla:'campanillaC',sh_pajaro:'pajaroC'};
function mqArbolMes(esp){ const m=plMes(), v={frondoso:m>=3&&m<=5?'_pri':m>=9&&m<=11?'_oto':m===12||m<=2?'_inv':'', cerezo:m===3||m===4?'':m===5||m===6?'_cer':m>=9&&m<=11?'_oto':m===12||m<=2?'_inv':'_ver',
    naranjo:m===4||m===5?'_flor':m>=11||m<=3?'':'_ver', jacaranda:m>=4&&m<=6?'':'_ver'}[esp]||''; return MQ.J.img['a_'+esp+v]?'a_'+esp+v:'a_'+esp; }
const MQ_TALLA=[0,0,0.36,0.55,0.66,0.76]; // tamaño del árbol del jardín en cada etapa
/* qué imagen lleva cada planta u objeto: [nombre, tamaño] (null = todavía con su dibujo de siempre) */
function mqPlanta(o){ const t=plTipo(o.k), k=jdK(o.k); if(!t){ const n='o_'+k.replace(/^sh_/,''); return MQ.J.img[n]?[n,1]:null; } const i=plEtapa(o).i;
  if(t==='arbol') return i===0?['f_semilla',1.2]:i===1?['f_brote',1.7]:[mqArbolMes(PL_ARB[k]),MQ_TALLA[i]]; if(k==='pl_🪴') return ['f_maceta_'+i,1]; if(i===0) return ['f_semilla',1]; if(t==='cactus') return ['f_cactus_'+i,1]; if(i===1) return ['f_brote',1];
  const f=MQ_FLOR[k]||(MQ.J.img['f_'+k.slice(3)]?k.slice(3):'margarita'); return ['f_'+f+(i===2?'_c':''),1]; }
function mqCosa(c,n,x,y,s,fl){ const im=mqIm(n), a=MQ.J.img[n].a, e=s*MQ_U/(MQ.J.img[n].q||100); if(!im) return; c.save(); c.translate(x,y); if(fl) c.scale(-1,1); c.drawImage(im,-a[0]*e,-a[1]*e,a[2]*e,a[3]*e); c.restore(); }
function mqManchita(c,x,y,w){ c.fillStyle='rgba(28,52,34,.24)'; c.beginPath(); c.ellipse(x+w*0.22,y-w*0.06,w,w*0.42,-0.1,0,7); c.fill(); }
function mqJardin(c,p,x0,y0,cw,ch){ // x0,y0 = esquina de la primera casilla
  if(!p||!p.jardin) return; const es=cw/JD.cs*0.95; c.imageSmoothingQuality='high';
  p.jardin.cam.forEach((k,i)=>{ if(!k) return; c.fillStyle=jdK(k)==='sh_cam_baldosa'?'#dca070':'#d2ccbf'; roundRect(c,x0+(i%JD.C)*cw+0.5,y0+Math.floor(i/JD.C)*ch+0.5,cw-1,ch-1,cw*0.2); c.fill(); });
  p.jardin.cel.map((o,i)=>o&&{o,i}).filter(Boolean).sort((a,z)=>Math.floor(a.i/JD.C)+jdTam(a.o.k)[1]-Math.floor(z.i/JD.C)-jdTam(z.o.k)[1]).forEach(({o,i})=>{
    const [w,h]=jdTam(o.k), x=x0+(i%JD.C+w/2)*cw, y=y0+(Math.floor(i/JD.C)+h)*ch-ch*0.12, d=mqPlanta(o); if(!d){ jdObjeto(c,o,x,y,tGlobal,es,i); jdEncima(c,o,x,y,tGlobal,es,i); return; }
    const a=MQ.J.img[d[0]].a; mqManchita(c,x,y,Math.min(a[2]*0.68*es*d[1]*0.36,cw*w*0.6)); mqCosa(c,d[0],x,y,es*d[1],o.gi);
    if(o.en) jdSitios(o).forEach((st,j)=>{ const q=o.en[j]; if(!q) return; const n='o_'+(MQ_CUELGA[jdK(q)]||jdK(q).replace(/^sh_/,'')); if(MQ.J.img[n]) mqCosa(c,n,x+(o.gi?-1:1)*st.x*es,y+st.y*es,es); }); });
}
function mqAgua(c,b,p){ if(p!==P()||!needsWater(p)) return; const y=b.y-14+Math.sin(tGlobal*4)*4, x=b.x+b.w-6; c.fillStyle='#fffaf1'; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.strokeStyle='#4a8fdc'; c.lineWidth=3; c.stroke(); mqGota(c,x,y+1,9); }
function mqGota(c,x,y,r){ c.fillStyle='#4aa3df'; c.beginPath(); c.moveTo(x,y-r); c.quadraticCurveTo(x+r*1.1,y+r*0.2,x+r*0.62,y+r*0.62); c.quadraticCurveTo(x,y+r*1.1,x-r*0.62,y+r*0.62); c.quadraticCurveTo(x-r*1.1,y+r*0.2,x,y-r); c.fill(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-r*0.25,y+r*0.25,r*0.2,0,7); c.fill(); }

/* ---------- huerto ---------- */
function mqBancal(c,q,x0,y0,cs){
  const H=huLee(q), W=H?H.W:huTam(q), L=W*cs, n='bancal'+W, im=MQ.J.img[n]&&mqIm(n); if(!im){ if(!MQ.J.img[n]) huDibujaParcela(c,q,x0,y0,cs,tGlobal); return; } c.imageSmoothingQuality='high';
  mqCosa(c,n,x0+L/2,y0+L/2,cs/44); const cel=H?huCeldas(H):[];
  cel.forEach((k,i)=>{ if(!k.t) return; const x=x0+(i%W+0.5)*cs, y=y0+(Math.floor(i/W)+0.5)*cs+cs*0.14, s=cs/44; if(k.t==='sem'||k.t==='sw'){ mqCosa(c,'h_semilla',x,y-cs*0.08,s); return; }
    mqManchita(c,x,y,cs*0.3); mqCosa(c,k.t==='mad'&&MQ.J.img['h_'+k.c]?'h_'+k.c:k.t==='sed'?'h_seca':'h_brote',x,y,s*(k.t==='mad'?1.05:1)); if(k.t==='sed'){ c.fillStyle='#fffaf1'; c.beginPath(); c.arc(x+cs*0.3,y-cs*0.42,cs*0.15,0,7); c.fill(); mqGota(c,x+cs*0.3,y-cs*0.42,cs*0.1); } });
  if(!huAbierta(q)) mqCosa(c,'paja',x0+L/2,y0+L/2,cs/44*W/5);
}
function mqHuerto(c,E,b){
  const G=huGeoPueblo(b), ps=DB.profiles, x1=b.x+10, x2=b.x+b.w-10, y1=b.y+18, y2=b.y+b.h-4;
  [0,1].forEach(k=>{ const q=ps[k]; if(!q) return; const L=G.Ws[k]*G.cs, x0=G.x[k]; pieza(c,'mqhu'+k,[x0-16,G.y0-40,x0+L+16,G.y0+L+20],1200,g=>mqBancal(g,q,x0,G.y0,G.cs)); const im=mqLetrero('letreroP',q.name,q.color); if(im) mqPieza(E,'letreroP',x0+L/2,G.y0-12,{im});
    if(!huAbierta(q)){ const l=mqLetrero('letrero','Telar nivel '+zonaNivel('huerto',q)); if(l) mqPieza(E,'letrero',x0+L/2,G.y0+L*0.62,{im:l,s:0.9}); } });
  const peq=G.Ws[0]<=G.Ws[1]?0:1, xe=G.x[peq]+G.Ws[peq]*G.cs/2, ye=G.y0+G.Ws[peq]*G.cs+92; if(ye<b.y+b.h-6) mqPieza(E,'espanta',xe,ye,{s:0.85});
  if(!MQ.nieve) for(let x=b.x+34;x<b.x+b.w-30;x+=44){ if(Math.abs(x-G.cx)<64||Math.abs(x-xe)<40) continue; const fondo=G.y0+Math.max(...[0,1].filter(k=>x>=G.x[k]-12&&x<=G.x[k]+G.Ws[k]*G.cs+12).map(k=>G.Ws[k]*G.cs),0)+26; if(fondo<=b.y+b.h-20) mqPieza(E,'girasol',x,b.y+b.h-18,{s:0.8}); }
  mqPieza(E,'caseta',G.cx,b.y+140); const f0=(tGlobal*0.06)%2, f=f0<1?f0:2-f0, ry=b.y+178+f*(b.h-230); E.push({y:ry,d:c=>mqGente(c,'hilo',G.cx,ry,MQ_ANIM.robot=MQ_ANIM.robot||{},{s:0.8,paso:40})});
  mqPieza(E,'vallaH',b.x+b.w/2,y1); mqPieza(E,'vallaHL',x1,y2,{y:y2-1}); mqPieza(E,'vallaHL',x2,y2,{y:y2-1}); mqPieza(E,'vallaHF',(x1+G.cx-40)/2,y2); mqPieza(E,'vallaHF',(x2+G.cx+40)/2,y2);
}

/* ---------- granja ---------- */
function mqAnimalHoja(a){ const k=a.k, e=gjEtapa(a), m=a.s==='m'?'m':'', v=a.v===1?'v':''; for(const n of [`an_${k}_${e}${m}${v}`,`an_${k}_${e}${m}`,`an_${k}_${e}${v}`,`an_${k}_${e}`]) if(MQ.J.hoja[n]) return n; return null; }
/* pasea dentro del corral: anda hasta un punto, espera y elige otro */
function mqPasea(id,r,vel,quieto){ const s=MQ_ANIM[id]||(MQ_ANIM[id]={x:r.x+40+Math.random()*(r.w-80),y:r.y+130+Math.random()*(r.h-150),w:Math.random()*4,t:tGlobal}); const dt=Math.min(0.1,Math.max(0,tGlobal-s.t)); s.t=tGlobal; if(s.tx==null){ s.tx=s.x; s.ty=s.y; }
  const dx=s.tx-s.x, dy=s.ty-s.y, d=Math.hypot(dx,dy); if(d>2){ const p=Math.min(d,vel*dt); s.x+=dx/d*p; s.y+=dy/d*p; } else if(!quieto&&(s.w-=dt)<0){ s.w=2+Math.random()*6; s.tx=r.x+38+Math.random()*(r.w-76); s.ty=r.y+126+Math.random()*(r.h-144); } return s; }
function mqAnimales(E,r,q){
  const noche=NIGHTN>0.55; gcLee(q).an.slice(0,8).forEach(a=>{ const n=mqAnimalHoja(a); if(!n) return; const s=mqPasea(a.id,r,GJ_ESP[a.k].tam==='g'?17:23,noche), h=MQ.J.hoja[n], z=GJ_ESP[a.k].tam==='g'?0.8:0.92; if(mqIm(n)) E.push({y:s.y,d:c=>mqGente(c,n,s.x,s.y,s,{s:z,paso:h.a[3]*0.34*z,som:h.a[2]*0.17})}); });
  const d=gjPerro(q); if(!d||typeof gjPaseoConmigo==='function'&&gjPaseoConmigo(q)) return; const s=noche?Object.assign(MQ_ANIM['pe'+q.id]||(MQ_ANIM['pe'+q.id]={t:tGlobal,w:1}),{x:r.x+r.w*0.24,y:r.y+r.h*0.86,tx:r.x+r.w*0.24,ty:r.y+r.h*0.86}):mqPasea('pe'+q.id,r,52,false);
  E.push({y:s.y,d:c=>mqPerro(c,q,d,s.x,s.y,s,noche)}); }
function mqPerro(c,q,d,x,y,s,duerme,z){ const n='pe_'+d.raza+'_'+gjPerroEtapa(d); if(!MQ.J.hoja[n]) return; const im=mqTinte(n,[q.color]), A=typeof gjPerroAcc==='function'&&gjPerroAcc(d)||{}, e=gjPerroEtapa(d); if(im) mqGente(c,n,x,y,s,{im,capas:['lomo','cuello','cabeza'].filter(k=>A[k]).map(k=>`pa_${A[k]}_${d.raza}_${e}`),s:z||0.85,paso:34,som:20,cerr:duerme}); }
/* el perro que pasea con la niña (paquetes/granja-perro-paseo.js calcula dónde va) */
function mqEsPaseo(e){ return typeof PV!=='undefined'&&e.m===160&&e.x===PV.x&&e.y===PV.y&&!!gjPerro(P()); }
function mqGranja(c,E,z){
  const cx=z.x+z.w/2; if(!obraHecha(GJ_OBRA)){ const pl=obraPlano(GJ_OBRA), t=pl?'Granja '+Math.min(GJ_OBRA.precio,obraTotal('granja'))+' de '+GJ_OBRA.precio:'Lía tiene una idea…', im=mqLetrero('letreroG',t); if(pl) mqPieza(E,'obraSolar',cx,z.y+z.h-90); if(im) mqPieza(E,'letreroG',cx,z.y+z.h-(pl?20:40),{im}); return; }
  mqPieza(E,'granero',cx-28,z.y+286,{s:0.94});
  gjCorrales(z).forEach(r=>{ const q=DB.profiles[r.i], col=q?q.color:'#c9b89a', yb=r.y+r.h, g=r.i?r.x+74+(r.w-74)/2:r.x+(r.w-74)/2;
    mqPieza(E,'vallaG',r.x+r.w/2,r.y); mqPieza(E,'vallaL',r.x,yb,{y:yb-1}); mqPieza(E,'vallaL',r.x+r.w,yb,{y:yb-1}); mqPieza(E,'vallaGF',g,yb);
    const im=mqTinte('gallinero',[col]); if(im) mqPieza(E,'gallinero',r.i?r.x+r.w-60:r.x+60,r.y+90,{im}); mqPieza(E,'abrevadero',r.i?r.x+70:r.x+r.w-70,r.y+66);
    if(q){ mqAnimales(E,r,q); const l=mqLetrero('letreroP',q.name,q.color); if(l) mqPieza(E,'letreroP',r.x+r.w/2,yb+34,{im:l}); } });
}
