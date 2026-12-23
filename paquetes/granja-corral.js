"use strict";
/* =========================================================
   GRANJA · el corral por dentro (pantalla scr-corral, creada desde el paquete), desde el 13 dic 2026
   - Cada niña tiene su corral: p.paq.granja = {an:[animal], vista, ventas}. Animal (ids fijos, nunca se borran
     campos): {id, k: especie de GJ_ESP, s:'m'|'h'|null (null = nacida en el corral, aún sin descubrir),
     n: nombre, v: variante de color, dc: días bien comidos, pts: puntos de cariño (corazones en 10/25/45/70/100),
     ult: último día que comió, desde: día que llegó, comp: 1 si se compró}.
   - Se compran crías a Remedios (gcTienda → gcComprar; vender: gjVender en granja-familias.js): macho o hembra, nombre (lo escribe la niña o elige una idea).
     Hasta 6 tipos (GJ_TIPOS) y familias de hasta 4 (GJ_FAMILIA). Patos (estanque) y burros y caballos
     (establo) piden instalaciones del Taller (paso 8 del plan).
   - Los animales andan sueltos (GC.st, no se guarda); la niña anda tocando el suelo. En el corral de la
     hermana o en el paseo del alcalde solo se mira.
   - Cuidarlos (comer, beber, acariciar, corazones y crecer): paquetes/granja-cuidar.js.
   ========================================================= */
const GJ_TIPOS=6, GJ_FAMILIA=4, GJ_CORAZON=[10,25,45,70,100];
(function(){ if(document.getElementById('scr-corral')) return;
  const s=document.createElement('section'); s.id='scr-corral'; s.className='screen';
  s.innerHTML=`<div class="topbar"><button class="btn" id="gc-back">← Pueblo</button><div class="ttl" id="gc-ttl">🐄 Corral</div><div class="chip" id="gc-chip"></div></div>
  <div class="gc-wrap"><canvas id="gc-cv"></canvas></div>
  <div class="gc-bar" id="gc-bar"></div>`;
  (document.getElementById('scr-huerto')||document.body.lastElementChild).after(s);
  const st=document.createElement('style'); st.textContent=`#scr-corral{display:none;flex-direction:column}#scr-corral.on{display:flex}
  .gc-wrap{flex:1;display:flex;align-items:center;justify-content:center;padding:6px 10px;min-height:0}
  #gc-cv{border-radius:18px;box-shadow:0 4px 0 rgba(74,52,36,.25);touch-action:none;max-width:100%;max-height:100%}
  .gc-bar{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;padding:6px 10px 12px}.gc-bar .btn{font-size:19px;min-height:52px}
  .gc-tienda{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;max-height:52vh;overflow:auto;padding:4px}
  .gc-esp{background:#fff;border:2.5px solid #4a3424;border-radius:16px;padding:8px;text-align:center;font-weight:800;cursor:pointer}
  .gc-esp img{width:120px;height:84px;object-fit:contain}.gc-esp.no{opacity:.55}.gc-esp small{display:block;font-weight:600;color:#7a5a3a;font-size:13px}
  .gc-ideas{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.gc-ideas button{font-size:16px;min-height:40px}`;
  document.head.append(st);
})();
const GC={p:null,vis:false,st:{},yo:null,raf:null,last:0,t:0,W:1180,H:650,top:150,bg:null,bgKey:'',B:1180,cx:0,vw:1180,pan:null};
/* B: ancho de la parte de siempre (granero, comederos, gallinero, Remedios). W: ancho de todo el terreno (B y lo que añadan las ampliaciones).
   Si el terreno no cabe en la pantalla, se ve un trozo de ancho vw desde cx: sigue a la niña y también se arrastra con el dedo. */
function gcMide(q){ GC.B=1180; GC.W=1180; }

/* ---------- datos ---------- */
function gcLee(q){ return (q&&q.paq&&q.paq.granja&&q.paq.granja.an)?q.paq.granja:{an:[]}; }
function gcIni(p){ const G=paqDatosNina(p,'granja'); if(!G.an){ G.an=[]; G.ventas={}; G.desde=today(); } return G; }
function gcTipos(G){ return [...new Set(G.an.map(a=>a.k))]; }
function gcCorazones(pts){ return GJ_CORAZON.filter(x=>(pts||0)>=x).length; }
function gcPuedeComprar(G,k){
  const E=GJ_ESP[k], tipos=gcTipos(G), q=P(), max=typeof gcTiposMax==='function'?gcTiposMax(q):GJ_TIPOS;
  if(typeof gjNivG==='function'&&gjNivG(q)<gjNivReq(GJ_ESP[k].exotico?'x:'+k:k)) return 'sorpresa';
  if(E.exotico&&!gjExoticoOk(G)) return 'Para cuidar este animal tan especial necesitas 3 animales adultos con 3 corazones.';
  if(E.pide&&!(typeof gjInst==='function'&&gjInst(q,E.pide))) return GJ_PIDE[E.pide];
  if(!tipos.includes(k)&&tipos.length>=max) return `Ya tienes ${max} tipos de animales. ¡Tu corral está lleno de vida!`+(max<10?' Rufo puede hacerlo más grande en el Taller de obras.':'');
  if((G.espera||{})[k]&&G.an.filter(a=>a.k===k).length>=GJ_FAMILIA-1) return 'Esa familia está esperando una cría y ya no caben más.';
  if(G.an.filter(a=>a.k===k).length>=GJ_FAMILIA) return `Ya tienes una familia de ${GJ_FAMILIA}. No caben más ${E.n.toLowerCase()}.`;
  return '';
}

/* ---------- dibujos ---------- */
const GC_MINI={};
function gcMini(k,e,macho){ const key=k+e+(macho?'m':'h'); if(GC_MINI[key]) return GC_MINI[key];
  const cv=document.createElement('canvas'); cv.width=240; cv.height=168; const c=cv.getContext('2d'); c.scale(2,2);
  const E=GJ_ESP[k], s=Math.min(1.8,70/(E.alto*[0.58,0.8,1][e]))*0.95; c.translate(60,76); gjAnimal(c,k,e,{sc:s,macho,t:0.4}); return GC_MINI[key]=cv.toDataURL(); }
function gcCorazon(c,x,y,r,fr,dorado){ const P=()=>{ c.beginPath(); c.moveTo(x,y+r*0.9); c.bezierCurveTo(x-r*1.4,y-r*0.1,x-r*0.6,y-r*1.1,x,y-r*0.35); c.bezierCurveTo(x+r*0.6,y-r*1.1,x+r*1.4,y-r*0.1,x,y+r*0.9); c.closePath(); };
  P(); c.fillStyle='#fff'; c.fill(); if(fr>0){ c.save(); P(); c.clip(); c.fillStyle=dorado?'#f4c430':'#e4574f'; c.fillRect(x-r*1.5,y+r*0.9-(r*2)*fr,r*3,r*2*fr+1); c.restore(); } P(); ol(c,1.6); }
function gcEtiqueta(c,x,y,nombre,pts,hambre){ c.font='bold 15px "Baloo 2",sans-serif'; const w=Math.max(c.measureText(nombre).width+16,96);
  if(hambre) gcCuenco(c,x+w/2+14,y-12);
  roundRect(c,x-w/2,y-34,w,38,12); c.fillStyle='rgba(255,250,240,.93)'; c.fill(); ol(c,2); c.fillStyle=OUT; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nombre,x,y-24);
  GJ_CORAZON.forEach((th,i)=>{ const lo=i?GJ_CORAZON[i-1]:0; gcCorazon(c,x-36+i*18,y-7,6.5,Math.max(0,Math.min(1,((pts||0)-lo)/(th-lo))),(pts||0)>=100); }); }
function gcFondo(W,H,col,q){ // lo que no se mueve, dibujado una vez
  const cv=document.createElement('canvas'), d=Math.min(2,window.devicePixelRatio||1); cv.width=W*d; cv.height=H*d; const c=cv.getContext('2d'); c.scale(d,d);
  const top=GC.top, bot=H-110, L=W; W=Math.min(W,GC.B); // L: el terreno entero; W: la parte de siempre
  const g=c.createLinearGradient(0,top,0,H); g.addColorStop(0,'#a9cf6c'); g.addColorStop(1,'#9cc45f'); c.fillStyle=g; c.fillRect(0,0,L,H);
  c.fillStyle='#d9b77e'; c.beginPath(); c.ellipse(W*0.5,bot+40,150,40,0,0,Math.PI*2); c.fill(); c.beginPath(); c.ellipse(W*0.36,top+70,230,46,0,0,Math.PI*2); c.fill();
  c.strokeStyle='rgba(70,120,40,.35)'; c.lineWidth=2; for(let k=0;k<90;k++){ const px=20+seeded(k+700)*(L-40), py=top+30+seeded(k+800)*(H-top-60); c.beginPath(); c.moveTo(px-4,py); c.lineTo(px-2,py-7); c.moveTo(px,py); c.lineTo(px,py-9); c.moveTo(px+4,py); c.lineTo(px+2,py-7); c.stroke(); }
  for(let k=0;k<14;k++) drawFlower(c,30+seeded(k+900)*(L-60),top+60+seeded(k+950)*(H-top-120),['#ffffff','#f4c430','#e46fa8'][k%3]);
  // pared del granero, con el portón abierto
  c.fillStyle='#c8463c'; c.fillRect(-20,-20,W*0.74+20,top+30); c.strokeStyle='rgba(120,30,25,.35)'; c.lineWidth=2.4; for(let px=10;px<W*0.74;px+=22){ c.beginPath(); c.moveTo(px,0); c.lineTo(px,top+10); c.stroke(); }
  c.beginPath(); c.moveTo(-20,top+10); c.lineTo(W*0.74,top+10); ol(c,3); c.beginPath(); c.moveTo(W*0.74,-20); c.lineTo(W*0.74,top+10); ol(c,3);
  c.fillStyle='#e9e2d0'; c.fillRect(-20,top+4,W*0.74+20,10); c.beginPath(); c.rect(-20,top+4,W*0.74+20,10); ol(c,2.4);
  const dx=W*0.3, dw=170; roundRect(c,dx,top-128,dw,140,6); c.fillStyle='#4a2f1e'; c.fill(); ol(c,3);
  c.fillStyle='#e8c35a'; c.beginPath(); c.moveTo(dx+10,top+12); c.quadraticCurveTo(dx+40,top-40,dx+80,top-20); c.quadraticCurveTo(dx+120,top-50,dx+dw-10,top+12); c.fill();
  for(const sx of [dx-60,dx+dw]){ roundRect(c,sx,top-128,60,140,4); c.fillStyle='#b23a31'; c.fill(); ol(c,2.6); c.strokeStyle='#f6f1e6'; c.lineWidth=5; c.strokeRect(sx+5,top-123,50,130); c.beginPath(); c.moveTo(sx+6,top-122); c.lineTo(sx+54,top+6); c.moveTo(sx+54,top-122); c.lineTo(sx+6,top+6); c.stroke(); }
  for(const wx of [60,W*0.74-140]){ roundRect(c,wx,top-110,80,60,6); c.fillStyle='#ffe9a8'; c.fill(); ol(c,2.6); c.strokeStyle='#f6f1e6'; c.lineWidth=4; c.beginPath(); c.moveTo(wx+40,top-110); c.lineTo(wx+40,top-50); c.moveTo(wx,top-80); c.lineTo(wx+80,top-80); c.stroke(); }
  const sx=W*0.8, sg=c.createLinearGradient(sx,0,sx+110,0); sg.addColorStop(0,'#9fb4c4'); sg.addColorStop(.45,'#d6e2ea'); sg.addColorStop(1,'#8aa0b0'); roundRect(c,sx,-30,110,top+10,8); c.fillStyle=sg; c.fill(); ol(c,3);
  gjTramo(c,W*0.74,top+16,L+20,top+16,'#f6f1e6'); for(let px=W*0.74+40;px<L;px+=60) gjPoste(c,px,top+16,'#f6f1e6');
  for(const x of [14,L-14]){ gjTramo(c,x,top+30,x,bot+40,'#f6f1e6'); for(let py=top+60;py<bot+40;py+=70) gjPoste(c,x,py,'#f6f1e6'); }
  const cx=W*0.18, cy=top+150, grande=q&&typeof gjInst==='function'&&gjInst(q,'comedero'); if(!grande){ roundRect(c,cx-80,cy-28,160,30,8); c.fillStyle='#9a6b3f'; c.fill(); ol(c,2.6); c.fillStyle='#e8c35a'; c.beginPath(); c.ellipse(cx,cy-24,70,9,0,0,Math.PI*2); c.fill();
  c.fillStyle=OUT; c.font='bold 13px "Baloo 2",sans-serif'; c.textAlign='center'; c.fillText('Comedero',cx,cy+16); }
  const bx=W*0.64, byy=top+170; roundRect(c,bx-60,byy-30,120,32,10); c.fillStyle='#bdb19a'; c.fill(); ol(c,2.6); roundRect(c,bx-52,byy-27,104,12,6); c.fillStyle='#7cc4e8'; c.fill(); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(bx-40,byy-24,26,3);
  c.fillStyle=OUT; c.fillText('Bebedero',bx,byy+16);
  c.save(); c.translate(W-190,top+176); c.scale(1.6,1.6); gjGallinero(c,0,0,col); c.restore();
  gjPaca(c,W*0.47,top+40,1.2); gjPaca(c,W*0.52,top+50,1.1);
  if(q&&typeof gjInstFondo==='function') gjInstFondo(c,q,W,H,top);
  return cv;
}
const GC_TAPA=()=>{ const W=GC.B, top=GC.top, q=GC.p, ins=k=>q&&typeof gjInst==='function'&&gjInst(q,k); return [{x:W-165,y:top+262,w:140,h:50},...(ins('estanque')?[{x:W*0.36-128,y:GC.H-196,w:256,h:92}]:[]),...(ins('establo')?[{x:30,y:top+190,w:155,h:150}]:[]),{x:W*0.18-90,y:top+110,w:180,h:50},{x:W*0.64-70,y:top+130,w:140,h:50},{x:W-210,y:top+40,w:150,h:150},{x:W*0.45,y:top,w:150,h:60},{x:W-140,y:GC.H-150,w:120,h:140},...(typeof GJP_TAPA==='function'?GJP_TAPA():[])]; };
function gcLibre(x,y){ return x>50&&x<GC.W-50&&y>GC.top+130&&y<GC.H-30&&!GC_TAPA().some(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h); }
function gcLinea(x0,y0,x1,y1){ for(let t=0.1;t<1;t+=0.1) if(!gcLibre(x0+(x1-x0)*t,y0+(y1-y0)*t)) return false; return true; } // sin cruzar el estanque ni el establo
function gcSitio(seed){ for(let i=0;i<40;i++){ const x=60+Math.random()*(GC.W-120), y=GC.top+90+Math.random()*(GC.H-GC.top-130); if(gcLibre(x,y)) return [x,y]; } return [GC.B/2,GC.H-80]; }

/* ---------- abrir ---------- */
function openCorral(q,o){ o=o||{};
  if(!q) return; GC.p=q; GC.alc=!!o.alcalde; GC.vis=!!(o.visita||o.alcalde||VISIT||REMOTO||q!==P()); GC.st={}; GC.pe=null; GC.pelota=null; GC.monta=null; gcMide(q); GC.cx=0; GC.pan=null;
  if(!GC.vis){ gcIni(q); gcAlEntrar(q); }
  if(typeof gjPerroPrepara==='function') gjPerroPrepara();
  GC.yo=GC.vis?null:{x:GC.B*0.5,y:GC.H-60,tx:GC.B*0.5,ty:GC.H-60,dir:1,mv:false};
  $('#gc-ttl').textContent='🐄 Corral de '+q.name; $('#gc-back').textContent=GC.alc?'← Alcalde':'← Pueblo';
  gcBarra(); show('corral'); gcTam(); gcMira(0);
  if(!GC.raf){ GC.last=0; GC.raf=requestAnimationFrame(gcBucle); }
  if(!GC.vis) setTimeout(()=>gcBienvenida(q),350);
}
function gcBarra(){
  const b=$('#gc-bar'); b.innerHTML=''; const q=GC.p, G=gcLee(q), otra=DB.profiles.find(x=>x&&x!==q);
  const ces=(typeof huLee==='function'&&huLee(q))?huLee(q).cesta||{}:{}; const cs=Object.keys(ces).filter(k=>ces[k]).map(k=>HU_CULT[k].e+' '+ces[k]).join('  ');
  $('#gc-chip').textContent=GC.vis?'👀 De visita':(cs?'🧺 '+cs:'🧺 Cesta vacía');
  if(!GC.vis&&G.an.length){ const hoy=today(), ham=G.an.filter(gcHambre).length;
    const c1=el('button','btn '+(ham?'primary':''),ham?`🥕 Dar de comer (${ham})`:'🥕 Todos han comido'); c1.onclick=()=>gcDarDeComer(); b.append(c1);
    if(ham>1&&typeof gjInst==='function'&&gjInst(q,'comedero')){ const ct=el('button','btn green','🥕 Comida para todos'); ct.onclick=()=>gjComidaTodos(); b.append(ct); }
    const c2=el('button','btn '+(G.beb!==hoy?'primary':''),G.beb!==hoy?'💧 Llenar el bebedero':'💧 Bebedero lleno'); c2.onclick=()=>gcBebedero(); b.append(c2); }
  if(!GC.vis){ const r=el('button','btn','👒 Remedios'); r.onclick=()=>gcTienda(); b.append(r); }
  if(typeof gjNivG==='function'){ const nv=el('button','btn','🌾 Nivel '+gjNivG(q)); nv.onclick=()=>gjVerNivel(q); b.append(nv); }
  if(!GC.vis&&typeof gjHacerEncargo==='function'){ const hecho=G.enc&&G.enc.f===today()&&G.enc.e&&G.enc.r.length>=G.enc.e.preguntas.length; const en=el('button','btn '+(hecho?'':'primary'),hecho?'📋 Encargo hecho':'📋 Encargo de Remedios'); en.onclick=()=>gjHacerEncargo(); b.append(en); }
  if(GC.monta){ const bj=el('button','btn primary','⬇️ Bajarme'); bj.onclick=()=>gjBaja(); b.append(bj); }
  if(!GC.vis&&typeof gjPastPendiente==='function'&&gjPastPendiente(q)){ const pa=el('button','btn primary','🐑 Pastoreo'); pa.onclick=()=>gjPastoreo(q,false); b.append(pa); }
  if(!GC.vis&&typeof gjRetosPend==='function'){ const n=gjRetosPend(q).length; if(n){ const rt=el('button','btn primary','🔥 Reto de Remedios'+(n>1?` (${n})`:'')); rt.onclick=()=>gjHacerReto(); b.append(rt); } }
  if(typeof openLibreta==='function'){ const li=el('button','btn','📒 Libreta'); li.onclick=()=>openLibreta(q); b.append(li); }
  { const al=el('button','btn','📖 Álbum'); al.onclick=()=>openAlbum(q); b.append(al); }
  if(!GC.vis&&!GC.alc&&otra){ const v=el('button','btn','👀 Corral de '+otra.name); v.onclick=()=>openCorral(otra,{visita:1}); b.append(v); }
  if(GC.vis&&!GC.alc&&!VISIT&&!REMOTO&&P()&&q!==P()){ const v=el('button','btn','↩ Mi corral'); v.onclick=()=>openCorral(P()); b.append(v); }
  if(!G.an.length) b.append(el('div','counter',GC.vis?'Todavía no tiene animales.':'Tu corral está vacío. ¡Habla con Remedios para comprar tu primera cría!'));
}
$('#gc-back').onclick=()=>{ if(GC.alc){ GC.alc=false; renderAlcalde(); show('alcalde'); return; } show('village'); };
function gcTam(){ const cv=$('#gc-cv'), wr=cv.parentElement, d=dprJuego(2);
  const aw=Math.max(300,wr.clientWidth-20), ah=Math.max(200,wr.clientHeight-12), s=Math.min(aw/(GC.W>1180?860:1180),ah/GC.H); GC.vw=Math.min(GC.W,aw/s);
  cv.style.width=Math.round(GC.vw*s)+'px'; cv.style.height=Math.round(GC.H*s)+'px'; cv.width=Math.round(GC.vw*s*d); cv.height=Math.round(GC.H*s*d); GC.s=s; GC.d=d; }
window.addEventListener('resize',()=>{ if(curScreen==='corral') gcTam(); });
/* la vista sigue a la niña (dt=0: de golpe); si se arrastra con el dedo, se queda donde la dejen hasta que la niña ande */
function gcMira(dt){ const m=Math.max(0,GC.W-GC.vw); if(!m){ GC.cx=0; return; } const y=GC.yo; if(y&&y.mv) GC.pan=null; const a=GC.pan!=null?GC.pan:y?y.x-GC.vw/2:GC.cx, x=Math.max(0,Math.min(m,a)); GC.cx=dt?GC.cx+(x-GC.cx)*Math.min(1,dt*(GC.dedo?30:3.5)):x; if(Math.abs(x-GC.cx)<0.3) GC.cx=x; }
/* flechas en los lados cuando queda terreno por ver */
function gcFlechas(c){ if(GC.W-GC.vw<2) return; const y=GC.H*0.5; for(const q of [-1,1]){ if(q<0?GC.cx<8:GC.cx>GC.W-GC.vw-8) continue; const x=q<0?GC.cx+34:GC.cx+GC.vw-34; c.beginPath(); c.arc(x,y,25,0,Math.PI*2); c.fillStyle='rgba(255,250,240,.9)'; c.fill(); ol(c,2.4); c.beginPath(); c.moveTo(x-q*5,y-10); c.lineTo(x+q*7,y); c.lineTo(x-q*5,y+10); c.closePath(); c.fillStyle=OUT; c.fill(); } }

/* ---------- movimiento y dibujo ---------- */
function gcPaso(dt){
  const G=gcLee(GC.p);
  G.an.forEach((a,i)=>{ let s=GC.st[a.id]; const E=GJ_ESP[a.k];
    if(!s){ const [x,y]=gcSitio(); s=GC.st[a.id]={x,y,tx:x,ty:y,dir:Math.random()<.5?1:-1,w:Math.random()*2,mv:false}; }
    if(s.w>0){ s.w-=dt; s.mv=false; return; }
    const dx=s.tx-s.x, dy=s.ty-s.y, L=Math.hypot(dx,dy), v=(E.tam==='p'?38:30)*(gjEtapa(a)===0?1.15:1);
    if(L<3){ s.w=1.5+Math.random()*4; const ang=Math.random()*Math.PI*2, r=60+Math.random()*180; let nx=s.x+Math.cos(ang)*r, ny=s.y+Math.sin(ang)*r*0.6; if(!gcLibre(nx,ny)||!gcLinea(s.x,s.y,nx,ny)){ let ok=false; for(let j=0;j<12&&!ok;j++){ [nx,ny]=gcSitio(); ok=gcLinea(s.x,s.y,nx,ny); } if(!ok){ nx=s.x; ny=s.y; } } s.tx=nx; s.ty=ny; return; }
    s.mv=true; s.x+=dx/L*Math.min(L,v*dt); s.y+=dy/L*Math.min(L,v*dt); if(Math.abs(dx)>2) s.dir=dx>0?1:-1; });
  if(typeof gjPerroPaso==='function') gjPerroPaso(dt); // el perro pastor (granja-perro.js)
  const y=GC.yo; if(y){ const dx=y.tx-y.x, dy=y.ty-y.y, L=Math.hypot(dx,dy); y.mv=L>3; if(y.mv){ const v=(typeof gjMontaVel==='function'?gjMontaVel():150)*dt; y.x+=dx/L*Math.min(L,v); y.y+=dy/L*Math.min(L,v); if(Math.abs(dx)>2) y.dir=dx>0?1:-1; } }
  if(GC.monta&&typeof gjMontaPaso==='function') gjMontaPaso(dt); // montada en su caballo (granja-montar.js)
}
function gcDibuja(){
  const cv=$('#gc-cv'); if(!cv||!GC.s) return; const c=cv.getContext('2d'), k=GC.s*GC.d, q=GC.p, G=gcLee(q);
  const inst=typeof GJ_INST!=='undefined'?Object.keys(GJ_INST).filter(k=>gjInst(q,k)).join(','):'', key=q.id+q.color+GC.W+q.name+inst+((G.perro||{}).n||'')+Object.keys(G.logros||{}).join(); if(GC.bgKey!==key){ GC.bg=gcFondo(GC.W,GC.H,q.color,q); GC.bgKey=key; }
  const f=GC.bg.width/GC.W, cx=Math.round(GC.cx*k)/k; GC.vx=cx;
  c.setTransform(1,0,0,1,0,0); if(GC.vw<GC.W) c.drawImage(GC.bg,cx*f,0,GC.vw*f,GC.bg.height,0,0,cv.width,cv.height); else c.drawImage(GC.bg,0,0,cv.width,cv.height); c.setTransform(k,0,0,k,-cx*k,0);
  const E=[]; const t=GC.t;
  G.an.forEach(a=>{ const s=GC.st[a.id]; if(!s) return; const Es=GJ_ESP[a.k];
    if(GC.monta===a.id&&typeof gjMontaJinete==='function'){ E.push({y:s.y,d:()=>gjMontaJinete(c,a,s,q,t)}); return; }
    E.push({y:s.y,d:()=>{ c.save(); c.translate(s.x,s.y+(s.mv?-Math.abs(Math.sin(t*9+s.x))*2:0)); gjPinta(c,a,{sc:Es.sc,flip:s.dir<0,t:t+s.x/50,blink:((t+s.x)%3.6)>3.45}); c.restore(); }}); });
  if(GC.yo&&!GC.monta){ const y=GC.yo; E.push({y:y.y,d:()=>drawHero(c,y.x,y.y,{look:lookOf(q),t,sc:1.7,dir:y.dir,moving:y.mv,blink:(t%3.4)>3.25})}); }
  E.push({y:GC.H-40,d:()=>drawNPCFig(c,'remedios',GC.B-80,GC.H-40,{t,sc:1.9,dir:-1})});
  if(gcLee(q).beb!==today()) gcBebederoVacio(c);
  if(typeof gjNidoDibujo==='function') gjNidoDibujo(c,q);
  if(typeof gjPerroEntidades==='function'){ gjPerroFondoVivo(c); gjPerroEntidades(E,c); }
  E.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
  G.an.forEach(a=>{ const s=GC.st[a.id]; if(!s||GC.monta===a.id) return; const h=GJ_ESP[a.k].alto*GJ_ESP[a.k].sc*[0.58,0.8,1][gjEtapa(a)]; gcEtiqueta(c,s.x,s.y-h-8,a.n,a.pts,!GC.vis&&gcHambre(a)); });
  if(typeof gjPerroEncima==='function') gjPerroEncima(c);
  gcEfectos(c,GC.dt||0.016);
  const nl=nightLevel(); if(nl>0.05){ c.fillStyle=`rgba(20,30,70,${nl*0.38})`; c.fillRect(0,0,GC.W,GC.H); }
  gcFlechas(c);
}
function gcBucle(ts){
  if(curScreen!=='corral'){ GC.raf=null; return; }
  const dt=GC.last?Math.min(0.05,(ts-GC.last)/1000):0.016; GC.last=ts; GC.t+=dt; GC.dt=dt;
  gcPaso(dt); gcMira(dt); gcDibuja(); GC.raf=requestAnimationFrame(gcBucle);
}
/* si todo el terreno cabe, se toca al momento; si no, un toque corto es un toque y arrastrar mueve la vista */
(function(){ const cv=$('#gc-cv'); let D=null; const xy=ev=>{ const r=cv.getBoundingClientRect(); return [(ev.clientX-r.left)/GC.s,(ev.clientY-r.top)/GC.s]; };
  cv.addEventListener('pointerdown',ev=>{ const [x,y]=xy(ev); if(GC.W-GC.vw<2) return gcToca(x,y); D={id:ev.pointerId,x,y,cx:GC.cx,m:false}; try{ cv.setPointerCapture(ev.pointerId); }catch(e){} });
  cv.addEventListener('pointermove',ev=>{ if(!D||ev.pointerId!==D.id) return; const [x]=xy(ev); if(!D.m&&Math.abs(x-D.x)>14) D.m=GC.dedo=true; if(D.m) GC.pan=Math.max(0,Math.min(GC.W-GC.vw,D.cx-(x-D.x))); });
  const fin=ev=>{ if(!D||ev.pointerId!==D.id) return; const d=D; D=null; GC.dedo=false; if(d.m||ev.type==='pointercancel') return; const m=GC.W-GC.vw;
    if(Math.abs(d.y-GC.H*0.5)<34){ const q=d.x<64&&GC.cx>=8?-1:d.x>GC.vw-64&&GC.cx<=m-8?1:0; if(q){ beep(600,0.04); GC.pan=Math.max(0,Math.min(m,GC.cx+q*GC.vw*0.6)); return; } }
    gcToca(d.x+GC.cx,d.y); };
  cv.addEventListener('pointerup',fin); cv.addEventListener('pointercancel',fin); })();
function gcToca(x,y){
  const G=gcLee(GC.p);
  if(Math.hypot(x-(GC.B-80),y-(GC.H-80))<60){ if(!GC.vis) gcTienda(); else say({face:'👒',name:'Remedios',text:'¡Hola! Este es el corral de '+GC.p.name+'. ¿A que está precioso?'}); return; }
  if(typeof gjPerroToca==='function'&&gjPerroToca(x,y)) return;
  const toc=G.an.map(a=>{ const s=GC.st[a.id]; if(!s) return null; const E=GJ_ESP[a.k], h=E.alto*E.sc*[0.58,0.8,1][gjEtapa(a)], w=Math.max(40,h*1.1); return (Math.abs(x-s.x)<w/2+10&&y<s.y+12&&y>s.y-h-44)?[a,s.y]:null; }).filter(Boolean).sort((a,b)=>b[1]-a[1]);
  if(toc.length) return gcFicha(toc[0][0]);
  if(GC.yo&&gcLibre(x,y)){ GC.yo.tx=x; GC.yo.ty=y; }
}

/* ---------- ficha de un animal ---------- */
async function gcFicha(a){
  const E=GJ_ESP[a.k], e=gjEtapa(a), n=gcCorazones(a.pts), dias=Math.max(0,dayNum(today())-dayNum(a.desde||today())), hoy=today();
  const sexo=a.s?(a.s==='h'?'hembra':'macho'):'todavía no se sabe si es macho o hembra';
  const cor=GJ_CORAZON.map((th,i)=>i<n?(a.pts>=100?'💛':'❤️'):'🤍').join('');
  const th=GJ_CRECE[E.tam], crece=e<2?`Días bien comidos: ${a.dc||0} de ${th[e]} para ser ${e===0?'joven':'adult'+(a.s==='h'?'a':'o')}.`:'Ya es adult'+(a.s==='h'?'a':'o')+'.';
  const mia=!GC.vis&&GC.p===P()&&!VISIT&&!REMOTO;
  const estado=mia?`${a.ult===hoy?'✅ Hoy ya ha comido.':'🍽️ Tiene hambre.'} ${a.car===hoy?'❤️ Ya le has dado mimos.':''}`:'';
  const btn=[{t:'¡Hasta luego!'}]; if(mia&&a.car!==hoy) btn.push({t:'👋 Acariciar',cls:'green'}); if(mia&&a.ult!==hoy) btn.push({t:'🥕 Dar de comer',cls:'primary'});
  if(mia&&typeof gjMontaPuede==='function'){ if(GC.monta===a.id) btn.push({t:'⬇️ Bajarme'}); else if(gjMontaPuede(a)) btn.push({t:'🐴 Montar',cls:'primary'}); }
  const pistaMonta=typeof gjMontaPista==='function'?gjMontaPista(a):'';
  const r=await say({face:'👒',name:a.n,speak:false,html:`<div style="text-align:center"><img src="${gcMini(a.k,e,a.s==='m')}" style="width:180px"></div>
    <div style="font-size:20px;text-align:center"><b>${esc(gjNombreDe(a))}</b> · ${sexo}</div>
    <div style="font-size:26px;text-align:center;margin:6px 0">${cor}</div>
    <div class="counter" style="text-align:center">${dias===0?'Ha llegado hoy al corral.':dias===1?'Lleva 1 día en el corral.':'Lleva '+dias+' días en el corral.'} ${crece}</div>
    ${estado?`<div style="text-align:center;margin-top:4px">${estado}</div>`:''}
    <div class="counter" style="text-align:center">👒 Pista de Remedios: le encanta ${E.fav.map(k=>HU_CULT[k].e+' '+HU_CULT[k].n.toLowerCase()).join(' y ')}.</div>${pistaMonta&&mia?`<div class="counter" style="text-align:center">${pistaMonta}</div>`:''}`,buttons:btn});
  const t=btn[r]&&btn[r].t;
  if(t==='👋 Acariciar') await gcAcariciar(a); else if(t==='🥕 Dar de comer') await gcComer(a); else if(t==='🐴 Montar') gjMonta(a); else if(t==='⬇️ Bajarme') gjBaja();
}

/* ---------- Remedios: bienvenida y puesto de crías ---------- */
async function gcBienvenida(q){
  const G=gcIni(q); if(G.vista||curScreen!=='corral'||GC.vis) return; G.vista=today(); saveQuiet();
  await say({face:'👒',name:'Remedios',text:`¡Hola, ${q.name}! Soy Remedios, la granjera. Este es tu corral. Aquí podrás criar animales: llegan de crías y, si los cuidas cada día, crecen y te cogen cariño.`});
  await say({face:'👒',name:'Remedios',text:`Puedes tener hasta ${GJ_TIPOS} tipos de animales, y de cada tipo una familia de hasta ${GJ_FAMILIA}. Cuando quieras tu primera cría, tócame. ¡Yo te la traigo!`});
}
async function gcTienda(){
  const p=P(); if(!p||GC.vis) return; const G=gcIni(p);
  if(!G.an.length||typeof gjVender!=='function') return gcComprar();
  const r=await say({face:'👒',name:'Remedios',text:'¿Qué te apetece?',buttons:[{t:'Ahora no'},{t:'🚚 Llevar un animal a la granja de mi prima'},{t:'🐣 Comprar una cría',cls:'primary'}].concat(G.perro&&typeof gjPerroArmario==='function'?[{t:'🎀 Cosas para '+G.perro.n}]:[])});
  if(r===2) return gcComprar(); if(r===1) return gjVender(); if(r===3) return gjPerroArmario();
}
async function gcComprar(){
  const p=P(); if(!p||GC.vis) return; const G=gcIni(p), tipos=gcTipos(G);
  const html=`<div class="counter" style="margin-bottom:6px">Tienes 🔘 ${p.coins} · Tipos: ${tipos.length} de ${gcTiposMax(p)}</div><div class="gc-tienda">${Object.keys(GJ_ESP).sort((x,y)=>(typeof gjNivReq==='function'?gjNivReq(GJ_ESP[x].exotico?'x:'+x:x)-gjNivReq(GJ_ESP[y].exotico?'x:'+y:y):0)).map(k=>{ const E=GJ_ESP[k], no=gcPuedeComprar(G,k); if(no==='sorpresa') return gjSorpresa(gjNivReq(E.exotico?'x:'+k:k));
    return `<div class="gc-esp${no?' no':''}" data-k="${k}"><img src="${gcMini(k,0,false)}"><div>${E.n}</div><small>${no?'🔒 '+(E.pide&&!gjInst(p,E.pide)?'Pide '+(E.pide==='estanque'?'estanque':'establo'):'No cabe'):'🔘 '+E.p+' · cría'}</small></div>`; }).join('')}${typeof GJ_NIVG_X!=='undefined'?['pavo','alpaca','avestruz'].filter(k=>!GJ_ESP[k]).map(k=>{ const m=gjNivReq('x:'+k); return gjSorpresa(m,gjNivG(p)>=m?'¡Llega muy pronto!':null); }).join(''):''}</div>`;
  let elegido=null;
  const pr=say({face:'👒',name:'Remedios',speak:false,text:'¿Qué cría te apetece? Todas vienen muy pequeñitas.',html,buttons:[{t:'Ahora no'}]});
  setTimeout(()=>document.querySelectorAll('.gc-esp[data-k]').forEach(d=>d.onclick=()=>{ elegido=d.dataset.k; document.querySelector('#dlg.on .dlgbtns button').click(); }),30);
  await pr; if(!elegido) return;
  const k=elegido, E=GJ_ESP[k], no=gcPuedeComprar(G,k);
  if(no) return say({face:'👒',name:'Remedios',text:no});
  if(p.coins<E.p) return say({face:'👒',name:'Remedios',text:`Una cría de ${E.n.toLowerCase()} cuesta ${E.p} botones y ahora tienes ${p.coins}. ¡Sigue haciendo encargos y vuelve!`});
  const rs=await say({face:'👒',name:'Remedios',speak:false,text:'¿Macho o hembra?',html:`<div style="display:flex;justify-content:center;gap:16px"><div style="text-align:center"><img src="${gcMini(k,2,true)}" style="width:130px"><div><b>${E.adulto[0]}</b></div></div><div style="text-align:center"><img src="${gcMini(k,2,false)}" style="width:130px"><div><b>${E.adulto[1]}</b></div></div></div><div class="counter" style="text-align:center">Así será de mayor. Ahora es una cría.</div>`,
    buttons:[{t:'Cancelar'},{t:E.cria[0]+' (macho)',cls:'primary'},{t:E.cria[1]+' (hembra)',cls:'primary'}]});
  if(!rs) return; const s=rs===1?'m':'h';
  const nombre=await gcPideNombre(s,G); if(!nombre) return;
  const ok=await say({face:'👒',name:'Remedios',text:`¿Me compras ${s==='h'?'esta':'este'} ${E.cria[s==='h'?1:0].toLowerCase()} por ${E.p} botones? Se llamará ${nombre}.`,buttons:[{t:'No'},{t:'¡Sí! 🔘 '+E.p,cls:'green'}]});
  if(ok!==1||p.coins<E.p||gcPuedeComprar(G,k)) return;
  p.coins-=E.p; const a={id:'a'+Date.now().toString(36)+Math.floor(Math.random()*100),k,s,n:nombre,v:0,dc:0,pts:0,ult:null,desde:today(),comp:1};
  G.an.push(a); if(typeof gjAlbEntra==='function') gjAlbEntra(G,k); addNews(p,'🐣',`tiene una cría nueva en su corral: ${nombre}`); save('Compró una cría: '+nombre); sfxBuy();
  GC.st[a.id]={x:GC.B-160,y:GC.H-60,tx:GC.B*0.6,ty:GC.H-140,dir:-1,w:0,mv:true};
  gcBarra(); updateHUD&&updateHUD();
  say({face:'👒',name:'Remedios',text:`¡Aquí tienes a ${nombre}! Ahora es muy pequeñ${s==='h'?'a':'o'}. Muy pronto podrás darle de comer lo que coseches en el huerto.`});
}
const GC_IDEAS={h:['Lola','Pipa','Luna','Canela','Nube','Perla','Margarita','Galleta','Rosita','Chispa','Bolita','Estrella','Mora','Lila','Trufa','Menta'],
  m:['Kiko','Trueno','Copo','Pancho','Toby','Rayo','Pipo','Choco','Lucero','Pompón','Brinco','Bigotes','Botón','Fideo','Nilo','Tizón']};
async function gcPideNombre(s,G){
  const usados=new Set(G.an.map(a=>a.n.toLowerCase())), ideas=(GC_IDEAS[s]||GC_IDEAS.h.slice(0,8).concat(GC_IDEAS.m.slice(0,8))).filter(n=>!usados.has(n.toLowerCase())).sort(()=>Math.random()-.5).slice(0,6);
  const pr=say({face:'👒',name:'Remedios',speak:false,text:(s==='h'?'¿Cómo la quieres llamar?':s==='m'?'¿Cómo lo quieres llamar?':'¿Qué nombre le pones a la cría?')+' Escribe su nombre o elige una idea.',
    html:`<input class="inputline" id="gc-nom" maxlength="14" style="width:100%;font-size:22px" autocomplete="off"><div class="gc-ideas">${ideas.map(n=>`<button class="btn" data-n="${n}">${n}</button>`).join('')}</div>`,
    buttons:[{t:'Cancelar'},{t:'¡Ese nombre!',cls:'primary'}]});
  setTimeout(()=>{ document.querySelectorAll('.gc-ideas button').forEach(b=>b.onclick=()=>{ $('#gc-nom').value=b.dataset.n; }); },30);
  const r=await pr; const v=(($('#gc-nom')||{}).value||'').trim().replace(/\s+/g,' ');
  if(r!==1) return null;
  if(!v){ await say({face:'👒',name:'Remedios',text:'¡Le hace falta un nombre! Escribe uno o elige una idea.'}); return gcPideNombre(s,G); }
  const n=v.charAt(0).toUpperCase()+v.slice(1);
  if(usados.has(n.toLowerCase())){ await say({face:'👒',name:'Remedios',text:`Ya tienes un animal que se llama ${n}. Elige otro nombre para no confundirlos.`}); return gcPideNombre(s,G); }
  return n;
}

/* ---------- en el pueblo: los animales paseando por su corral ---------- */
function gjEnCorral(c,r,q){
  const G=gcLee(q); if(typeof gjPerroEnPueblo==='function') gjPerroEnPueblo(c,r,q); if(!G.an.length) return; const t=tGlobal;
  G.an.slice(0,6).forEach((a,i)=>{ const E=GJ_ESP[a.k], f=0.05+i*0.013, ph=i*1.7;
    const x=r.x+50+(Math.sin(t*f+ph)*0.5+0.5)*(r.w-100), y=r.y+120+(Math.sin(t*f*1.3+ph*2)*0.5+0.5)*(r.h-140), dir=Math.cos(t*f+ph)>=0?1:-1;
    c.save(); c.translate(x,y); gjPinta(c,a,{sc:E.sc*0.5,flip:dir<0,t:t+i}); c.restore(); });
}
