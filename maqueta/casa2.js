"use strict";
/* =========================================================
   PAQUETE: LA CASA VIVA 🛋️ (ficha en guia/casa-viva.md; se estrena con el estilo nuevo)
   ---------------------------------------------------------
   - Sala larga: tres tramos seguidos de 760 (q = -1, 0 y 1; el de siempre es el 0) y la vista sigue a la niña (GD.camX, de -760 a 1660). Cada tramo tiene sus
     40 casillas: las del 0 siguen en R.suelo y R.alf; las otras, en R.z[q] = {suelo, alf} (cvZR). Las funciones de suelo.js valen para los tres dentro de cvZona(q, …).
   - Paredes libres: cada cosa donde se quiera.
     Se sigue guardando en p.room.wl (lista de claves, que ahora puede pasar de 6) y, aparte, su sitio en p.room.wp[i] = {q pared, x, y, en:[lo que hay en una balda], d:{lo que enseña un marco}, ap}.
     Sin wp, las seis primeras están en su sitio de siempre (WALL_SLOTS): no hay que pasar nada y una versión antigua sigue leyendo wl.
   - Tocar una cosa la usa; nunca la quita. Para quitarla o moverla está «Mover o quitar cosas» (la coge y se queda en la mano).
   - Visitas: algunos días hay un vecino dentro; comenta lo que ve y hace una pregunta sobre la casa de verdad.
   Datos de cada niña en paqDatosNina(p,'casaViva') = {pint:[{id,img,f}], mus:[notas], vis:{f,v,ok}, lib:[{f,v,t}]}.
   ap de una lámpara: sin valor, automática (de noche); 1 apagada; 2 encendida.
   ========================================================= */
const CV_ID='casaViva', CV={men:null,ap:new Set(),luz:new Set(),vent:null,vis:null,q:0};
paquete({ id:CV_ID, nombre:'La casa viva', emoji:'🛋️', cuando:'siempre', info(){ return 'Paredes libres, muebles que hacen cosas y visitas de los vecinos'; } });
const CV_DEF=PAQUETES.find(d=>d.id===CV_ID);
function cvLee(p){ return (p&&p.paq&&p.paq[CV_ID])||{}; }
function cvDatos(p){ const D=paqDatosNina(p,CV_ID); D.pint=D.pint||[]; D.lib=D.lib||[]; return D; }

/* ---------- la sala larga ---------- */
const CV_VACIO={suelo:Object.freeze(Array(40).fill(null)),alf:Object.freeze(Array(40).fill(null))}, cvBordes0=roomBordes;
roomBordes=function(y){ const [l,r]=cvBordes0(y); return CV.q<0?[l,l+760]:CV.q>0?[r-760,r]:[l,r]; };
function cvZona(q,f){ const a=CV.q; CV.q=q; try{ return f(); } finally{ CV.q=a; } }
function cvZR(R,q,crea){ if(!q) return R; const z=R.z&&R.z[q]; if(z) return z; if(!crea) return CV_VACIO; R.z=R.z||{}; return R.z[q]={suelo:Array(40).fill(null),alf:Array(40).fill(null)}; }
function cvZonas(R){ return R?[R].concat(R.z?[R.z[-1],R.z[1]].filter(Boolean):[]):[]; }
function cvQ(x,y){ if(y<340) return x<74?-1:x>826?1:0; const [l,r]=cvBordes0(y); return x<l?-1:x>r?1:0; }
{ const f=casaQuitaUno; casaQuitaUno=function(R,k){ for(const Z of cvZonas(R)){ const v=f(Z,k); if(v) return v; } return null; }; }
{ const f=casaPon; casaPon=function(p,k){ if(f(p,k)) return true; const R=roomOf(p); return casaPonCerca(cvZR(R,1,true),k,3,2)||casaPonCerca(cvZR(R,-1,true),k,3,7); }; }

/* ---------- cosas nuevas de la tienda ---------- */
[ {k:'balda',e:'🪵',n:'Balda de madera',p:30,z:'wall',nota:'Caben 3 cosas pequeñas encima'},
  {k:'marco',e:'🖼️',n:'Marco para tus obras',p:25,z:'wall',nota:'Enseña una tela, un cuadro tuyo o una postal'},
  {k:'ventana',e:'🪟',n:'Ventana con flores',p:60,z:'wall',nota:'Se ve el día y la noche'},
  {k:'aplique',e:'💡',n:'Lamparita de flor',p:30,z:'wall',nota:'Se enciende y se apaga'},
  {k:'canario',e:'🐤',n:'Casita del canario',p:45,z:'wall',nota:'Tócala y sale a cantar'},
  {k:'nombre',e:'🏷️',n:'Cartel con tu nombre',p:20,z:'wall',once:1},
  {k:'vitrina',e:'💎',n:'Vitrina de joyas',p:50,z:'wall',once:1,nota:'Enseña las joyas de tu joyero'},
  {k:'tocadiscos',e:'🎵',n:'Tocadiscos',p:70,z:'floor',once:1,nota:'Elige qué música suena'}
].forEach(f=>{ if(!FURN.some(x=>x.k===f.k)) FURN.push(f); });
MUEBLE_TAM.tocadiscos={h:104};
/* tamaño de cada cosa en la pared [ancho, alto]; d = cuánto baja el centro del dibujo respecto al del hueco */
const CV_TAM={pizarra:[98,86],cuadro:[72,68],guirnalda:[116,48],espejo:[60,82],mapa:[96,66],reloj:[70,88],estrella:[66,66],balda:[152,84],marco:[94,80],ventana:[150,142],aplique:[38,64],canario:[80,96],nombre:[158,44],vitrina:[132,106],nav_corona:[80,84],nav_acebo:[116,54],nav_farolillos:[116,70],nav_adviento:[96,100]};
function cvTam(k){ return CV_TAM[k.replace('fu_','')]||[80,80]; }
const CV_VENT=[340,30,560,232]; // lo que ocupa la ventana de siempre con sus cortinas
function cvWp(R){ if(!Array.isArray(R.wp)) R.wp=[]; while(R.wp.length<(R.wl||[]).length) R.wp.push(null); return R.wp; }
function cvPos(R,i){ const w=(R.wp||[])[i]; if(w&&w.x!=null) return w; const s=WALL_SLOTS[i]; return s?{q:0,x:s[0],y:s[1]}:{q:0,x:450,y:270}; }
function cvPared(R,q){ const L=[]; (R.wl||[]).forEach((k,i)=>{ const f=k&&furn(k); if(!f) return; const w=cvPos(R,i); if((w.q||0)===q) L.push({i,k,f,x:w.x,y:w.y,w}); }); return L; }
function cvCabe(R,q,k,x,y){ const [w,h]=cvTam(k); if(x-w/2<78||x+w/2>822||y-h/2<8||y+h/2>312) return false; const cho=(a,b,c,d)=>x-w/2<c&&x+w/2>a&&y-h/2<d&&y+h/2>b; if(!q&&cho(...CV_VENT)) return false;
  return !cvPared(R,q).some(o=>{ const [a,b]=cvTam(o.k); return cho(o.x-a/2+3,o.y-b/2+3,o.x+a/2-3,o.y+b/2-3); }); }
/* el sitio libre más cercano a donde se toca */
function cvBusca(R,q,k,x,y,lejos){ const [w,h]=cvTam(k); x=Math.max(78+w/2,Math.min(822-w/2,x)); y=Math.max(8+h/2,Math.min(312-h/2,y)); if(cvCabe(R,q,k,x,y)) return [Math.round(x),Math.round(y)];
  for(let r=8;r<=(lejos||110);r+=8) for(let j=0;j<20;j++){ const a=j*0.314, X=x+Math.cos(a)*r, Y=y+Math.sin(a)*r; if(cvCabe(R,q,k,X,Y)) return [Math.round(X),Math.round(Y)]; } return null; }
function cvLibre(R){ let i=R.wl.findIndex(k=>!k); if(i<0) i=R.wl.length; return i; }
const cvBalda=j=>[(j-1)*46,-6]; // las tres cosas de una balda, desde su centro

/* lo de las baldas también cuenta como «lo tiene» */
{ const a=casaTiene, b=casaCuenta, en=R=>((R&&R.wp)||[]).flatMap((w,i)=>w&&w.en&&R.wl[i]?w.en.filter(Boolean):[]); const zs=R=>cvZonas(R).slice(1).map(z=>({suelo:z.suelo,alf:z.alf,wl:[]})); casaTiene=(R,k)=>a(R,k)||en(R).includes(k)||zs(R).some(z=>a(z,k)); casaCuenta=R=>b(R)+en(R).length+zs(R).reduce((n,z)=>n+b(z),0); }

/* ---------- dibujo de la pared (lo llama drawRoom, en casa.js) ---------- */
function cvDibujaPared(c,R,p,t,sel,q){
  cvPared(R,q).forEach(o=>{ c.save(); cvMenea(c,o.k,o.x,o.y,t); drawWallItem(c,o.f,o.x,o.y+(o.f.k==='balda'?22:0),t); cvEncima(c,o,p,t); c.restore();
    if(o.f.k==='balda') (o.w.en||[]).forEach((k,j)=>{ const f=k&&furn(k), [dx,dy]=cvBalda(j); if(f) drawFurn(c,f,o.x+dx,o.y+22+dy,0.62,t,{encima:1}); }); });
  if(sel&&sel.z==='wall'){ const a=0.4+Math.sin(t*5)*0.15; c.save(); c.setLineDash([9,7]); c.lineWidth=3; c.strokeStyle=`rgba(90,160,80,${a+0.3})`; roundRect(c,78,10,744,300,12); c.stroke(); c.setLineDash([]); c.fillStyle='rgba(225,60,50,.14)'; cvPared(R,q).forEach(o=>{ const [w,h]=cvTam(o.k); roundRect(c,o.x-w/2,o.y-h/2,w,h,10); c.fill(); }); if(!q){ roundRect(c,CV_VENT[0],CV_VENT[1],CV_VENT[2]-CV_VENT[0],CV_VENT[3]-CV_VENT[1],10); c.fill(); }
    const g=GD.fantasma, s=g&&g.y<330&&cvBusca(R,q,'fu_'+sel.k,g.x,g.y); if(s){ c.globalAlpha=0.6; drawWallItem(c,sel,s[0],s[1]+(sel.k==='balda'?22:0),t); } c.restore(); }
  else if(sel&&muTam(sel).sobre) cvPared(R,q).filter(o=>o.f.k==='balda').forEach(o=>[0,1,2].forEach(j=>{ if((o.w.en||[])[j]) return; const [dx,dy]=cvBalda(j); c.beginPath(); c.arc(o.x+dx,o.y+12+dy,8+Math.sin(t*5)*2,0,7); c.fillStyle='rgba(110,210,110,.8)'; c.fill(); c.strokeStyle='#fff'; c.lineWidth=2.5; c.stroke(); })); }
/* lo que cambia encima de algunas cosas */
function cvEncima(c,o,p,t){ const k=o.f.k, x=o.x, y=o.y;
  if(k==='marco') cvObra(c,o.w.d,p,x,y-3,70,54);
  else if(k==='nombre'){ c.fillStyle='#5a3d22'; c.textAlign='center'; c.textBaseline='middle'; let z=25; do c.font=`800 ${z--}px 'Baloo 2',sans-serif`; while(c.measureText(p.name).width>112); c.fillText(p.name,x,y+1); }
  else if(k==='vitrina'){ const J=typeof jyLee==='function'?jyLee(p):{}, L=[JY_LEG,JY_JOYAS].flatMap((l,v)=>l.filter(q=>((v?J.joy:J.leg)||{})[q.id]>0)).slice(0,6); L.forEach((q,i)=>{ const im=mqIm('jy_'+q.id); if(!im) return; const e=Math.min(32/im.width,30/im.height), w=im.width*e, h=im.height*e; c.drawImage(im,x+(i%3-1)*37-w/2,y-9+Math.floor(i/3)*38-h,w,h); }); }
  else if(k==='aplique'&&CV.luz.has('p'+o.i)){ const g=c.createRadialGradient(x,y-12,3,x,y-12,46); g.addColorStop(0,'rgba(255,240,180,.85)'); g.addColorStop(1,'rgba(255,230,150,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y-12,46,0,7); c.fill(); }
  else if(k==='canario'){ const m=CV.men&&CV.men.k===o.k&&CV.men.x===o.x&&CV.men.q===CV.q?performance.now()/1000-CV.men.t:9; if(m<4.5){ const s=Math.min(1,m*3)*Math.min(1,(4.5-m)*3), Y=y+8+Math.sin(t*9)*1.6; c.save(); c.translate(x,Y); c.scale(s,s); c.fillStyle='#ffd23c'; c.beginPath(); c.ellipse(0,0,10,9,0,0,7); c.fill(); c.beginPath(); c.arc(4,-10,7.4,0,7); c.fill(); c.fillStyle='#f2b41e'; c.beginPath(); c.ellipse(-4,1,6,4.4,0.5+Math.sin(t*14)*0.3,0,7); c.fill(); c.fillStyle='#f28a2e'; const b=Math.sin(t*12)>0?2.4:0.6; c.beginPath(); c.moveTo(10,-12-b); c.lineTo(17,-10-b); c.lineTo(10,-9); c.lineTo(16,-8+b); c.lineTo(10,-7); c.fill(); c.fillStyle='#2a1c14'; c.beginPath(); c.arc(6,-11.4,1.5,0,7); c.fill(); c.restore(); cvNotas(c,x+14,Y-18,t); } } }
function cvNotas(c,x,y,t){ c.save(); c.font='700 17px sans-serif'; c.textAlign='center'; for(let i=0;i<3;i++){ const u=(t*0.6+i/3)%1; c.globalAlpha=Math.sin(u*3.14); c.fillStyle=['#e4574f','#4a8fdc','#8a5fc4'][i]; c.fillText('♪♫♩'[i],x+Math.sin(u*6+i)*7+i*7,y-u*34); } c.restore(); }
/* meneo de una cosa recién tocada */
function cvMenea(c,k,x,y,t){ const m=CV.men; if(!m||m.k!==k||m.q!==CV.q||Math.abs(m.x-x)>2||Math.abs((m.y==null?y:m.y)-y)>2) return; const d=performance.now()/1000-m.t; if(d>0.9) return; c.translate(x,y); c.rotate(Math.sin(d*22)*0.09*(1-d/0.9)); c.translate(-x,-y); }
function cvToque(k,x,y,q){ CV.men={k,x,y,q:q||0,t:performance.now()/1000}; }
/* lo que enseña un marco */
const CV_IMG={};
function cvFoto(src){ let i=CV_IMG[src.slice(-60)]; if(!i){ i=new Image(); i.src=src; CV_IMG[src.slice(-60)]=i; } return i.complete&&i.naturalWidth?i:null; }
function cvTela(d){ return d._cv&&d._cv.nodeType?d._cv:(Object.defineProperty(d,'_cv',{value:fabricCanvas(d.c.split(''),d.w,{s:12}),enumerable:false,configurable:true}),d._cv); }
function cvObra(c,d,p,x,y,w,h){ c.save(); c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.clip();
  if(!d){ c.fillStyle='#b9a58c'; c.font="800 26px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText('?',x,y+2); }
  else if(d.t==='tela'){ const v=cvTela(d), e=Math.max(w/v.width,h/v.height); c.drawImage(v,x-v.width*e/2,y-v.height*e/2,v.width*e,v.height*e); }
  else if(d.t==='pint'){ const q=(cvLee(p).pint||[]).find(o=>o.id===d.id), im=q&&cvFoto(q.img); if(im) c.drawImage(im,x-w/2,y-h/2,w,h); }
  else if(d.t==='post'){ const X=typeof roqPais==='function'&&roqPais(d.id), im=X&&mqIm('ctp_'+X.id); if(im){ const e=Math.max(w/im.width,h/im.height); c.drawImage(im,x-im.width*e/2,y-im.height*e/2,im.width*e,im.height*e); } else if(X){ c.fillStyle=X.col; c.fillRect(x-w/2,y-h/2,w,h); c.font=Math.round(h*0.56)+'px serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#000'; c.fillText(X.e,x,y-h*0.1); c.font=`800 ${Math.round(h*0.2)}px 'Baloo 2',sans-serif`; c.fillStyle='#3a2a20'; c.fillText(X.lugar,x,y+h*0.36,w-6); } }
  c.restore(); }
/* en el caballete se ve su último cuadro */
function cvCaballete(c){ const p=curScreen==='house'?GD.p:P(), L=cvLee(p).pint||[], im=L.length&&cvFoto(L[L.length-1].img); if(im) c.drawImage(im,-25,-70,50,36); }
/* flechas: solo mientras se colocan o se mueven cosas (entonces la niña no anda); para pasear no hacen falta */
function cvColoca(){ return GD.mine&&!!(GD.mover||GD.girar||(invSel&&invSel.startsWith('fu_'))); }
function cvLim(){ const vw=GD.roomVW||RW.W; return [-760,1660-vw,vw]; }
function cvFlecha(s){ const [a,b,vw]=cvLim(), x=GD.camX||0; return cvColoca()&&(s<0?x>a+6:x<b-6)?[s<0?x+36:x+vw-36,176]:null; }
function cvFlechas(c){ for(const s of [-1,1]){ const f=cvFlecha(s); if(!f) continue; const [x,y]=f; c.beginPath(); c.arc(x,y,27,0,7); c.fillStyle='rgba(255,250,241,.92)'; c.fill(); c.strokeStyle='#e0cba6'; c.lineWidth=3; c.stroke(); c.fillStyle='#5a3d22'; c.beginPath(); c.moveTo(x-s*6,y-11); c.lineTo(x+s*9,y); c.lineTo(x-s*6,y+11); c.closePath(); c.fill(); } }
/* arrastrar con el dedo también mueve la vista; al andar, vuelve a seguir a la niña */
(function(){ const cv=$('#gcv'); if(!cv) return; let D=null; cv.addEventListener('pointerdown',e=>{ CV.arr=false; D=GD.mode==='room'?{id:e.pointerId,x:e.clientX,c:GD.camX||0}:null; cv.style.touchAction=D?'pan-y':''; });
  cv.addEventListener('pointermove',e=>{ if(!D||e.pointerId!==D.id||e.buttons===0&&e.pointerType==='mouse') return; const d=e.clientX-D.x; if(!CV.arr&&Math.abs(d)<16) return; CV.arr=true; const [a,b,vw]=cvLim(); GD.pan=Math.max(a,Math.min(b,D.c-d*vw/cv.getBoundingClientRect().width)); GD.fantasma=null; });
  const fin=()=>{ D=null; }; cv.addEventListener('pointerup',fin); cv.addEventListener('pointercancel',fin); cv.addEventListener('click',e=>{ if(CV.arr&&GD.mode==='room'){ CV.arr=false; e.stopImmediatePropagation(); e.preventDefault(); } },true); })();

/* ---------- ventanas ---------- */
function cvVista(c,x,y,w,h,t){ mcCielo(c,x,y,w,h,t); const v=CV.vent; if(!v) return; const u=(performance.now()/1000-v.t)/4; if(u>1){ CV.vent=null; return; }
  if(v.n){ const X=x+w*(0.95-u*2.2), Y=y+h*(0.12+u*0.9); c.strokeStyle='rgba(255,250,210,.9)'; c.lineWidth=2.4; c.lineCap='round'; c.beginPath(); c.moveTo(X,Y); c.lineTo(X+26,Y-14); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(X,Y,3,0,7); c.fill(); return; }
  const X=x+w*(-0.15+u*1.3), Y=y+h*0.42+Math.sin(u*9)*8, a=Math.sin(t*16)*9; c.fillStyle='#4a8fdc'; c.beginPath(); c.ellipse(X,Y,9,6,-0.1,0,7); c.fill(); c.beginPath(); c.arc(X+8,Y-4,5,0,7); c.fill(); c.fillStyle='#2f6bb0'; c.beginPath(); c.moveTo(X-4,Y); c.lineTo(X+3,Y); c.lineTo(X-3,Y-a-3); c.closePath(); c.fill(); c.fillStyle='#f28a2e'; c.beginPath(); c.moveTo(X+12,Y-6); c.lineTo(X+18,Y-4); c.lineTo(X+12,Y-2); c.fill(); }
function cvVentana(){ CV.vent={t:performance.now()/1000,n:nightLevel()>0.5}; if(CV.vent.n){ [1568,1318,1046].forEach((f,i)=>setTimeout(()=>beep(f,0.18,'sine',0.04),i*140)); toast('🌠 ¡Una estrella fugaz! Pide un deseo.',2400); } else { [1800,2200,1900,2400].forEach((f,i)=>setTimeout(()=>beep(f,0.07,'sine',0.04),300+i*120)); } }

/* ---------- luces: la lámpara de pie y la lamparita ---------- */
function cvEnciende(ap,nl){ return ap===2||(ap!==1&&nl>0.35); }
function cvLuces(R,q){ const nl=nightLevel(); CV.ap.clear(); cvZona(q,()=>cvZR(R,q).suelo.forEach((o,i)=>{ if(o&&o.k==='fu_lampara'){ const s=suCentro(Math.floor(i/10),i%10,1), on=cvEnciende(o.ap,nl); if(on) CV.luz.add('s'+q+Math.round(s.x)); else CV.ap.add(Math.round(s.x)); } }));
  cvPared(R,q).forEach(o=>{ if(o.f.k==='aplique'&&cvEnciende(o.w.ap,nl)){ CV.luz.add('p'+o.i); SU.luces.push([o.x,o.y-10,0.55]); } }); SU.luces=SU.luces.filter(([x])=>!CV.ap.has(Math.round(x))); }
function cvLampara(x){ return CV.luz.has('s'+CV.q+Math.round(x)); }
function cvCambiaLuz(o,mine){ const nl=nightLevel(), on=cvEnciende(o.ap,nl); if(on) o.ap=nl>0.35?1:undefined; else o.ap=nl>0.35?undefined:2; if(o.ap===undefined) delete o.ap; beep(on?420:880,0.05,'square',0.02); if(mine) saveQuiet(); }

/* ---------- la gente: sentarse, dormir y las visitas ---------- */
{ const f=roomGente; roomGente=function(){ const G=f(); if(G!==CV.G){ CV.G=G; G.forEach((a,i)=>{ a.x=a.tx=450-i*110; a.y=a.ty=585; }); const [m,n,vw]=cvLim(); GD.pan=null; GD.camX=Math.max(m,Math.min(n,450-vw/2)); }
  const v=cvVisita(GD.p), i=G.findIndex(a=>a.k==='vec'); if(i>=0&&G[i].npc!==v){ if(v) G[i].npc=v; else G.splice(i,1); } if(v&&!G.some(a=>a.k==='vec')) G.push({k:'vec',npc:v,x:300,y:470,tx:300,ty:470,dir:1,esp:2}); return G; }; }
roomAndar=function(x,y){ const a=roomAndador(); if(!a) return false; a.usa=a.usar=null; const yy=Math.max(392,Math.min(RW.H-10,y)), [l,r]=cvBordes0(yy); a.tx=Math.max(l-760,Math.min(r+760,x)); a.ty=yy; return true; };
roomMover=function(dt){ const G=roomGente(); for(const a of G){ if(a.k==='vec'&&!a.moving){ a.esp-=dt; if(a.esp<0){ a.esp=3+Math.random()*5; a.tx=Math.max(-620,Math.min(1520,a.x+(Math.random()-0.5)*900)); a.ty=420+Math.random()*150; } }
    const dx=a.tx-a.x, dy=a.ty-a.y, d=Math.hypot(dx,dy); if(d>3){ const s=Math.min(d,(a.k==='vec'?170:300)*dt); a.x+=dx/d*s; a.y+=dy/d*s; a.moving=true; if(Math.abs(dx)>2) a.dir=dx>0?1:-1; } else a.moving=false;
    if(a.usar&&!a.moving){ a.usa=a.usar; a.usar=null; a.x=a.tx=a.usa.x; a.y=a.ty=a.usa.y; a.dir=a.usa.dir||1; if(a.usa.t==='cama'){ [784,659,523,392].forEach((n,i)=>setTimeout(()=>beep(n,0.3,'sine',0.035),i*260)); toast('😴 Buenas noches… Toca la cama o el suelo para levantarte.',2600); } } }
  const a=roomAndador()||G[0], [m,n,vw]=cvLim(); if(a.moving) GD.pan=null; const w=Math.max(m,Math.min(n,GD.pan!=null?GD.pan:a.x-vw/2)); GD.camX=(GD.camX||0)+(w-(GD.camX||0))*Math.min(1,dt*(CV.arr?25:4)); if(Math.abs(w-GD.camX)<0.3) GD.camX=w; };
function cvUsar(u){ const a=roomAndador(); if(!a) return; if(a.usa&&a.usa.id===u.id){ a.usa=null; a.tx=a.x; a.ty=a.y=Math.min(RW.H-10,u.by+26); return; } roomAndar(u.x,Math.min(RW.H-10,u.by+10)); a.usar=u; }
MD.antes.drawGenteRoom=drawGenteRoom;
drawGenteRoom=function(c,a,t){ const u=a.usa; if(a.k==='vec'){ drawNPCFig(c,a.npc,a.x,a.y,{t,moving:a.moving,dir:a.dir,sc:1.75}); const m=!cvLee(GD.p).vis||!cvLee(GD.p).vis.ok; if(m&&GD.mine){ const y=a.y-128+Math.sin(t*4)*3; c.fillStyle='#fffaf1'; c.beginPath(); c.arc(a.x+24,y,13,0,7); c.fill(); c.strokeStyle='#e0b84a'; c.lineWidth=2.4; c.stroke(); c.fillStyle='#d9534f'; c.font="800 19px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText('?',a.x+24,y+1); } return; }
  if(!u||a.k==='alcalde') return MD.antes.drawGenteRoom(c,a,t);
  const L=lookOf(a.p), s=u.s; if(u.t==='sienta'){ drawHero(c,a.x,u.by-u.alto*s,{look:L,t,sc:1.8,dir:a.dir,sit:1,blink:(t%3.4)>3.25}); return; }
  c.save(); c.translate(u.cx,u.by); c.scale(u.g?-s:s,s); c.save(); c.translate(24,-46); c.rotate(-Math.PI/2); drawHero(c,0,0,{look:Object.assign({},L,{joya:null}),t:0,sc:1.3,dir:1,blink:true,cama:1}); c.restore(); c.restore();
  c.save(); c.beginPath(); const g=u.g?-1:1, xa=u.cx-g*2*s, xb=u.cx+g*92*s; c.rect(Math.min(xa,xb),u.by-(62+Math.sin(t*1.6)*1.4)*s,Math.abs(xb-xa),80*s); c.clip(); drawFurn(c,furn('fu_cama'),u.cx,u.by,s,t,{w:2,g:u.g,col:GD.p.color,tapa:1}); c.restore();
  c.save(); c.fillStyle='#5b6fb5'; c.textAlign='center'; for(let i=0;i<3;i++){ const k=(t*0.35+i/3)%1; c.globalAlpha=Math.sin(k*3.14)*0.9; c.font=`800 ${15+k*13}px 'Baloo 2',sans-serif`; c.fillText('z',u.cx-g*(56-k*36)*s,u.by-(74+k*62)*s); } c.restore(); };
function cvDuerme(){ return roomGente().some(a=>a.usa&&a.usa.t==='cama'); }

/* ---------- tocar ---------- */
function cvTocaPared(R,q,x,y){ let b=null; cvPared(R,q).forEach(o=>{ const [w,h]=cvTam(o.k); if(Math.abs(x-o.x)<=Math.max(30,w/2)&&Math.abs(y-o.y)<=Math.max(30,h/2)) b=o; }); return b; }
function cvAlaCesta(p,k){ p.inv[k]=(p.inv[k]||0)+1; }
function cvCoge(p,k,d){ cvAlaCesta(p,k); invSel=k; GD.mover=false; GD.cogido=k; GD.lleva=d?{k,d}:null; beep(520,0.05); save(); renderHouse(); toast(`✋ Llevas: ${furn(k).n}. Toca dónde lo quieres.`,2400); }
function cvGasta(p){ const k=invSel; if(!--p.inv[k]){ delete p.inv[k]; invSel=null; } if(GD.cogido===k) invSel=null; GD.cogido=null; GD.fantasma=null; beep(760,0.07,'triangle'); save(); renderHouse(); }
roomClick=function(X,y){
  const p=GD.p, R=roomOf(p), mine=GD.mine, q=cvQ(X,y), x=X-q*760, Z=cvZR(R,q); let sel=mine&&invSel&&invSel.startsWith('fu_')?furn(invSel):null;
  for(const s of [-1,1]){ const f=cvFlecha(s); if(f&&Math.hypot(X-f[0],y-f[1])<38){ const [a,b,vw]=cvLim(); GD.pan=Math.max(a,Math.min(b,(GD.camX||0)+s*vw*0.75)); beep(600,0.05); return; } }
  if(!cvColoca()){ const v=roomGente().find(a=>a.k==='vec'); if(v&&Math.abs(X-v.x)<42&&y<v.y+8&&y>v.y-125) return void cvHabla(p); if(cfTocaTarta(p,X,y)) return; }
  if(sel&&sel.z==='wall'){ if(y>335){ toast('Eso va en la pared'); return; } const s=cvBusca(R,q,invSel,x,y); if(!s){ toast('Ahí no cabe. Prueba en otro hueco de la pared.',2200); return; }
    const i=cvLibre(R); R.wl[i]=invSel; cvWp(R)[i]={q,x:s[0],y:s[1]}; if(GD.lleva&&GD.lleva.k===invSel) R.wp[i].d=GD.lleva.d; GD.lleva=null; const nuevo=invSel==='fu_marco'&&!R.wp[i].d; cvGasta(p); if(nuevo) cvElige(p,i); return; }
  if(sel&&muTam(sel).sobre&&y<335){ for(const o of cvPared(R,q)) if(o.f.k==='balda') for(let j=0;j<3;j++){ const [dx]=cvBalda(j); if(!(o.w.en||[])[j]&&Math.abs(x-o.x-dx)<24&&Math.abs(y-o.y)<46){ const w=cvFija(R,o.i); w.en=w.en||[null,null,null]; w.en[j]=invSel; cvGasta(p); return; } } }
  const h=cvZona(q,()=>suToca(Z,x,y));
  if(mine&&GD.girar){ if(h){ h.o.g=h.o.g?0:1; beep(620,0.05); save(); } else toast('Toca un mueble para darle la vuelta'); return; }
  if(sel){ const res=cvZona(q,()=>suIntento(Z,sel,x,y)); if(!res){ toast(cvZona(q,()=>suCelda(x,y))||h?'Ahí no cabe. ¡Busca un hueco verde!':'Toca el suelo'); return; } const W=cvZR(R,q,true);
    if(res.tipo==='encima'){ const o=W.suelo[res.i]; o.en=o.en||[]; o.en[res.j]=invSel; } else capaDe(W,sel)[res.r*10+res.a]=esAlf(sel)?invSel:{k:invSel}; cvGasta(p); return; }
  const o=cvTocaPared(R,q,x,y);
  if(mine&&GD.mover){
    if(h){ if(h.top>=0){ const k=h.o.en[h.top]; h.o.en[h.top]=null; return cvCoge(p,k); } Z.suelo[h.i]=null; (h.o.en||[]).filter(Boolean).forEach(k=>cvAlaCesta(p,k)); return cvCoge(p,h.o.k); }
    if(o){ const en=(o.w.en||[]); if(o.f.k==='balda'){ const j=[0,1,2].find(n=>en[n]&&Math.abs(x-o.x-cvBalda(n)[0])<23&&y<o.y+16); if(j!=null){ const k=en[j]; en[j]=null; return cvCoge(p,k); } } const d=o.w.d; R.wl[o.i]=null; cvWp(R)[o.i]=null; en.filter(Boolean).forEach(k=>cvAlaCesta(p,k)); return cvCoge(p,o.k,d); }
    const cel=cvZona(q,()=>suCelda(x,y)); if(cel){ const ai=suMapa(Z.alf)[cel.i]; if(ai>=0){ const k=Z.alf[ai]; Z.alf[ai]=null; return cvCoge(p,k); } } toast('Toca lo que quieras mover o quitar'); return; }
  if(h){ h.q=q; return void cvUsaSuelo(p,R,h,mine,x); }
  if(o) return void cvUsaPared(p,R,o,mine,x,y,q);
  roomAndar(X,y); };
/* deja escrito el sitio de una cosa que estaba en su hueco de siempre */
function cvFija(R,i){ const w=cvWp(R); if(!w[i]||w[i].x==null) w[i]=Object.assign({},cvPos(R,i)); return w[i]; }

/* ---------- lo que hace cada cosa del suelo ---------- */
const cvTin=(...f)=>f.forEach((n,i)=>setTimeout(()=>beep(n,0.16,'sine',0.045),i*110));
const CV_GRACIA={osito:['🧸 ¡Un abrazo de oso!',[523,659,784]],planta:['🪴 La planta se estira para verte.',[392,440,494]],lanas:['🧶 ¡Que rueda el ovillo!',[659,587,523,494]],muneca:['🪆 Dentro de la grande hay otra, y otra, ¡y otra!',[523,587,659,784]],nav_arbolito:['🎄 Tilín, tilín…',[1046,1318,1568]],nav_regalos:['🎁 ¿Qué habrá dentro? ¡No vale mirar!',[659,784]],nav_chimenea:['🔥 Qué calentito se está aquí.',[262,294]],nav_pascua:['🌺 Le encanta estar cerca de la ventana.',[523,659]],nav_jengibre:['🏠 Huele a galleta recién hecha.',[587,698]],nav_telescopio:['🔭 ¡Se ve hasta la luna!',[784,988]],nav_acebo:['🌿 Pincha un poquito.',[587,659]],nav_calcetin:['🧦 Todavía está vacío. ¡O eso parece!',[523,587]],nav_copos:['❄️ No hay dos copos iguales.',[1318,1568]],nav_corona:['💚 ¡Qué bonita ha quedado!',[659,784]],nav_farolillos:['🏮 Se mueven con el aire.',[784,659]],guirnalda:['🎏 ¡Fiuuu! El viento la mueve.',[784,880,988]],estrella:['⭐ ¡Brilla, brilla!',[1046,1318,1568,2093]],cuadro:['🖼️ Una casita con su árbol y su sol.',[523,659]],mesa:['🍽️ ¿Ponemos algo encima?',[440,523]]};
function cvGracia(k,n){ const g=CV_GRACIA[k]; cvTin(...(g?g[1]:[523,659])); toast(g?g[0]:n,1900); }
async function cvUsaSuelo(p,R,h,mine,x){ const enc=h.top>=0?h.o.en[h.top]:null, k=enc||h.o.k, f=furn(k); if(!f) return;
  if(typeof f.abre==='function'||k==='fu_pizarra'||k==='fu_pecera'){ roomAbre(k,p); return; }
  if(!enc){ const id=(h.q||0)+'|'+h.i+k, g=h.o.g?1:0, by=h.y, s=h.s, ox=(h.q||0)*760;
    if(f.k==='sofa'||f.k==='silla'){ const u=f.k==='sofa'?(x<h.x?-1:1)*31*s:0; return cvUsar({t:'sienta',id:id+(u>0),x:h.x+u+ox,y:by+1,by,s,alto:f.k==='sofa'?30:36,dir:g?-1:1}); }
    if(f.k==='cama') return cvUsar({t:'cama',id,cx:h.x+ox,x:h.x+ox,y:by+1,by,s,g});
    if(f.k==='lampara'){ cvCambiaLuz(h.o,mine); return; }
    if(f.k==='piano') return cvPiano(p,mine); if(f.k==='tocadiscos') return cvDisco(h);
    if(f.k==='caballete') return cvPinta(p,mine); if(f.k==='estante') return cvLeer(mine); }
  if(!enc) cvToque(k,h.x,h.y,h.q); cvGracia(f.k,f.n); }
async function cvUsaPared(p,R,o,mine,x,y,q){ const k=o.f.k; if(typeof o.f.abre==='function'||k==='pizarra'){ roomAbre(o.k,p); return; }
  if(k==='balda'){ const en=o.w.en||[], j=[0,1,2].find(n=>en[n]&&Math.abs(x-o.x-cvBalda(n)[0])<23); if(j==null){ toast('🪵 Pon aquí cosas pequeñas: el osito, la planta, las muñecas…',2200); return; } return cvGracia(en[j].slice(3),furn(en[j]).n); }
  if(k==='marco'){ if(mine) return cvElige(p,o.i); cvToque(o.k,o.x,o.y,q); return cvGracia('',o.w.d?'¡Qué obra tan bonita!':'Un marco por estrenar'); }
  if(k==='aplique'){ const w=mine?cvFija(R,o.i):o.w; cvCambiaLuz(w,mine); return; }
  if(k==='ventana') return cvVentana(); if(k==='canario'){ cvToque(o.k,o.x,o.y,q); [2093,2349,2637,2349,2093,2637,3136].forEach((n,i)=>setTimeout(()=>beep(n,0.09,'sine',0.04),350+i*150)); return; }
  if(k==='reloj'){ cvToque(o.k,o.x,o.y,q); return cvReloj(p,mine); } if(k==='mapa') return cvMapa(p); if(k==='espejo'&&mine) return editLook();
  if(k==='vitrina'){ if(mine&&typeof openJoyero==='function') return openJoyero('joyas'); return toast('💎 Las joyas de '+p.name,1600); }
  if(k==='nombre'){ cvToque(o.k,o.x,o.y,q); cvTin(659,784,988); return toast('🏷️ ¡Esta es la casa de '+p.name+'!',1800); }
  cvToque(o.k,o.x,o.y,q); cvGracia(k,o.f.n); }

/* ---------- marco ---------- */
async function cvElige(p,i){ const R=roomOf(p), w=cvFija(R,i), T=(p.fabrics||[]).slice(-18).reverse(), Q=(cvLee(p).pint||[]).slice().reverse(), S=((typeof roqD==='function'&&p.paq&&p.paq.bulevar)?roqD(p).postales:[]).map(id=>roqPais(id)).filter(Boolean); let el0=null;
  const pr=say({face:'🖼️',name:'¿Qué pongo en el marco?',speak:false,html:'<div id="cv-ob"></div>',buttons:[{t:'Dejarlo así'}]}), box=$('#cv-ob'); const gr=(t,L)=>{ if(!L.length) return; box.append(el('div','lbl',t)); const g=el('div','invgrid'); L.forEach(([d,n])=>{ const b=el('button','invitem'), cv=document.createElement('canvas'); cv.width=196; cv.height=150; cv.style.cssText='width:98px;height:75px;border-radius:8px'; const c=cv.getContext('2d'), pinta=()=>{ c.setTransform(2,0,0,2,0,0); c.clearRect(0,0,98,75); cvObra(c,d,p,49,37.5,98,75); }; pinta(); setTimeout(pinta,250); b.title=n; b.setAttribute('aria-label',n); b.append(cv); b.onclick=()=>{ el0=d; document.querySelector('#dlg.on .dlgbtns button').click(); }; g.append(b); }); box.append(g); };
  gr('🎨 Mis cuadros',Q.map(q=>[{t:'pint',id:q.id},'Mi cuadro'])); gr('🧵 Mis telas',T.map(f=>[{t:'tela',c:f.cells.join(''),w:f.w||Math.round(Math.sqrt(f.cells.length))},f.name||'Mi tela'])); gr('📮 Postales de Roque',S.map(X=>[{t:'post',id:X.id},X.lugar]));
  if(!box.children.length) box.append(el('div','counter','Todavía no tienes nada para enseñar. Teje una tela en el taller o pinta un cuadro en el caballete.'));
  await pr; if(el0){ w.d=JSON.parse(JSON.stringify(el0)); cvTin(659,880); save('Puso algo en un marco'); } }

/* ---------- caballete: pintar un cuadro ---------- */
const CV_PINT=['#e4574f','#f29b38','#f4c430','#55b05a','#4a8fdc','#a678d6','#ff9ec4','#8a5a36','#2f2a33','#ffffff'], CV_MAXP=8;
async function cvPinta(p,mine){ const D=cvLee(p); if(!mine){ toast('🎨 El caballete de '+p.name,1600); return; }
  const E={col:CV_PINT[4],w:10,on:false,u:null,algo:false}; const pr=say({center:false,face:'🎨',name:'Pinta un cuadro',speak:false,html:`<canvas id="cv-li" width="640" height="490" style="width:min(100%,520px);aspect-ratio:640/490;display:block;margin:0 auto;border-radius:12px;border:4px solid #b97a48;background:#fff;touch-action:none"></canvas><div class="choice" id="cv-pa" style="justify-content:center;margin-top:8px"></div>`,buttons:[{t:'Salir sin guardar'},{t:'💾 Guardar el cuadro',cls:'primary'}]});
  const cv=$('#cv-li'), c=cv.getContext('2d'), pa=$('#cv-pa'); c.fillStyle='#fffdf8'; c.fillRect(0,0,640,490); const pos=e=>{ const r=cv.getBoundingClientRect(); return [(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*490/r.height]; }, tr=(a,b)=>{ c.strokeStyle=E.col; c.lineWidth=E.w; c.lineCap='round'; c.beginPath(); c.moveTo(...a); c.lineTo(b[0]+0.01,b[1]); c.stroke(); };
  cv.onpointerdown=e=>{ E.on=true; E.algo=true; E.u=pos(e); try{ cv.setPointerCapture(e.pointerId); }catch(z){} tr(E.u,E.u); }; cv.onpointermove=e=>{ if(!E.on) return; const n=pos(e); tr(E.u,n); E.u=n; }; cv.onpointerup=cv.onpointercancel=()=>{ E.on=false; };
  const bar=()=>{ pa.innerHTML=''; CV_PINT.forEach(k=>{ const d=el('button','dot'+(E.col===k?' sel':'')); d.style.background=k; d.onclick=()=>{ E.col=k; bar(); }; pa.append(d); }); [[6,'✏️ Fino'],[18,'🖌️ Gordo'],[60,'🪣 Enorme']].forEach(([w,t])=>{ const b=el('button','btn'+(E.w===w?' blue':''),t); b.onclick=()=>{ E.w=w; bar(); }; pa.append(b); }); const z=el('button','btn','🗑️ Empezar otra vez'); z.onclick=()=>{ c.fillStyle='#fffdf8'; c.fillRect(0,0,640,490); E.algo=false; }; pa.append(z); }; E.w=18; bar();
  const v=document.createElement('canvas'); v.width=320; v.height=245; const r=await pr; if(r!==1||!E.algo) return; const DD=cvDatos(p); v.getContext('2d').drawImage(cv,0,0,320,245);
  if(DD.pint.length>=CV_MAXP){ const us=new Set((roomOf(p).wp||[]).filter(w=>w&&w.d&&w.d.t==='pint').map(w=>w.d.id)), j=DD.pint.findIndex(q=>!us.has(q.id)); if(j<0){ await say({face:'🎨',name:'¡Cuántos cuadros!',text:`Tienes ${CV_MAXP} cuadros y todos están colgados. Cambia lo que enseña un marco para poder guardar otro.`}); return; }
    const s=await say({face:'🎨',name:'Tu carpeta está llena',text:`Caben ${CV_MAXP} cuadros. Para guardar este hay que quitar el más antiguo que no está colgado:`,html:`<div style="text-align:center"><img src="${DD.pint[j].img}" style="width:180px;border-radius:10px"></div>`,buttons:[{t:'No, dejarlo'},{t:'Vale, cambiarlo',cls:'primary'}]}); if(s!==1) return; DD.pint.splice(j,1); }
  DD.pint.push({id:uid(),img:v.toDataURL('image/jpeg',0.72),f:today()}); logAct(p,'cv',1,1); save('Pintó un cuadro'); fanfare(); const m=(p.inv.fu_marco||0)>0||(roomOf(p).wl||[]).includes('fu_marco');
  await say({face:'🎨',name:'¡Qué cuadro tan bonito!',text:m?'Ya puedes enseñarlo en un marco: toca el marco y elígelo.':'Se queda en tu caballete. Si compras un marco en la tienda, podrás colgarlo en la pared.'}); }

/* ---------- piano ---------- */
const CV_NOTA=[['Do','C5','#e4574f'],['Re','D5','#f29b38'],['Mi','E5','#f4c430'],['Fa','F5','#55b05a'],['Sol','G5','#3fb3a8'],['La','A5','#4a8fdc'],['Si','B5','#a678d6'],['Do','C6','#e46fa8']];
const CV_CANC=[['⭐ Estrellita','00445543322110'],['🐸 Martinillo','01200120234234'],['🔔 Cascabeles','2222222401233333222211214'],['🎉 Himno a la alegría','223443210012211']]; // de dominio público; 0 = Do
function cvNota(i){ if(!sndCfg().sfx) return; const S=sndInit(); if(!S) return; try{ if(AC.state==='suspended') AC.resume(); }catch(e){} bell(nfreq(CV_NOTA[i][1]),AC.currentTime+0.01,0.09,0.9); }
async function cvPiano(p,mine){ let can=null, pos=0, rec=null; const D=cvLee(p); const pr=say({face:'🎹',name:mine?'Mi piano':'El piano de '+p.name,speak:false,html:'<div id="cv-ms" style="text-align:center;font-size:19px;min-height:30px"></div><div id="cv-pi" style="display:flex;gap:5px;justify-content:center;margin:8px 0"></div><div class="choice" id="cv-ca" style="justify-content:center"></div>',buttons:[{t:'Cerrar'}]});
  const ms=$('#cv-ms'), T=$('#cv-pi'), C=$('#cv-ca'), di=t=>{ ms.textContent=t; }; const luz=()=>[...T.children].forEach((b,i)=>{ const s=can&&+can[pos]===i; b.style.outline=s?'6px solid #5b3a91':'none'; b.style.transform=s?'translateY(-8px)':''; });
  const toca=i=>{ cvNota(i); const b=T.children[i]; b.style.filter='brightness(1.25)'; setTimeout(()=>{ b.style.filter=''; },160); };
  CV_NOTA.forEach(([n,,col],i)=>{ const b=el('button','',n); b.style.cssText=`flex:1;max-width:86px;height:190px;border-radius:0 0 16px 16px;border:3px solid rgba(60,40,20,.25);background:linear-gradient(#fffdf6 58%,${col});font-weight:800;font-size:20px;display:flex;align-items:flex-end;justify-content:center;padding:0 0 12px;color:#3a2a20;transition:transform .1s`; b.onpointerdown=()=>{ toca(i); if(rec){ rec.push(i); di(`⏺️ ${rec.length} de 32 notas`); if(rec.length>=32) para(); return; } if(can&&+can[pos]===i){ pos++; if(pos>=can.length){ can=null; di('🎉 ¡Te ha salido entera!'); setTimeout(fanfare,350); } else di(`${pos} de ${can.length} notas`); luz(); } }; T.append(b); });
  const para=()=>{ if(rec&&rec.length&&mine){ cvDatos(p).mus=rec.slice(); save('Compuso una canción'); di('💾 ¡Canción guardada!'); } rec=null; bar(); }, suena=L=>{ can=null; luz(); L.forEach((n,i)=>setTimeout(()=>{ if(T.isConnected&&$('#dlg').classList.contains('on')) toca(+n); },i*360)); };
  const bar=()=>{ C.innerHTML=''; CV_CANC.forEach(([n,s])=>{ const b=el('button','btn',n); b.onclick=()=>{ rec=null; can=s; pos=0; di('Toca la tecla que se levanta.'); luz(); }; C.append(b); }); const m=cvLee(p).mus;
    if(mine){ const r=el('button','btn'+(rec?' primary':' green'),rec?'⏹️ Guardar mi canción':'⏺️ Componer la mía'); r.onclick=()=>{ if(rec) return para(); can=null; luz(); rec=[]; di('⏺️ Toca lo que quieras: se está grabando.'); bar(); }; C.append(r); } if(m&&m.length){ const o=el('button','btn blue','▶️ '+(mine?'Mi canción':'La canción de '+p.name)); o.onclick=()=>suena(m); C.append(o); } }; bar(); di('Toca las teclas o elige una canción.'); await pr; }

/* ---------- tocadiscos, estantería, reloj y mapa ---------- */
async function cvDisco(h){ const L=SONGS.map((s,i)=>[s,i]).filter(([s])=>!s.solo||s.solo()); const r=await say({face:'🎵',name:'¿Qué disco pongo?',speak:false,html:'',buttons:L.map(([s])=>({t:'💿 '+s.n})).concat([{t:'Cerrar'}])}); if(r>=L.length) return; const i=L[r][1], c=sndCfg(); if(!c.music){ c.music=true; saveQuiet(); } musicStart(); const S=SND; if(S){ S.song=i; S.cur=buildSong(i); S.rep=0; S.idx=0; S.t0=AC.currentTime+0.4; } cvToque('fu_tocadiscos',h.x,h.y,h.q); CV.disco=performance.now()/1000; toast('🎵 Suena: '+SONGS[i].n,2600); }
async function cvLeer(mine){ if(!mine){ toast('📚 ¡Cuántos libros!',1600); return; } const op=[['📜 Historias de los vecinos',()=>openBook('historias')],['🌼 Libro de plantas',()=>openBook('plantas')]]; if(typeof openJoyero==='function') op.push(['💎 Libro de joyas',()=>openJoyero('libro')]); op.push(['🦉 Ir a la Biblioteca',()=>openLibrary()]); const r=await say({face:'📚',name:'¿Qué quieres leer?',speak:false,buttons:op.map(o=>({t:o[0]})).concat([{t:'Cerrar'}])}); if(op[r]) op[r][1](); }
const CV_HORAS=['doce','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once'], CV_MIN=['en punto','y cinco','y diez','y cuarto','y veinte','y veinticinco','y media','menos veinticinco','menos veinte','menos cuarto','menos diez','menos cinco'];
function cvHora(m){ m=((m%720)+720)%720; const q=Math.round(m/5)%12, h=(Math.floor(Math.round(m/5)*5/60)+(q>6?1:0))%12; return (h===1?'Es la ':'Son las ')+CV_HORAS[h]+' '+CV_MIN[q]; }
function cvEsfera(m,w){ const h=m/720*360, n=(m%60)/60*360; return `<svg viewBox="-60 -60 120 120" width="${w}" height="${w}"><circle r="57" fill="#b97a48"/><circle r="50" fill="#fffaf1"/>${Array.from({length:12},(_,i)=>{ const a=(i+1)*Math.PI/6; return `<text x="${(Math.sin(a)*40).toFixed(1)}" y="${(-Math.cos(a)*40+4.4).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="#5a3d22">${i+1}</text>`; }).join('')}<line y2="-23" stroke="#e4574f" stroke-width="6" stroke-linecap="round" transform="rotate(${h})"/><line y2="-35" stroke="#4a8fdc" stroke-width="4" stroke-linecap="round" transform="rotate(${n})"/><circle r="4.4" fill="#5a3d22"/></svg>`; }
async function cvReloj(p,mine){ const d=new Date(now()), g6=p.age<=7, z=g6?30:5, m=Math.round((d.getHours()*60+d.getMinutes())/z)*z%720; for(let i=0;i<Math.min(3,Math.floor(m/60)||1);i++) setTimeout(()=>{ beep(784,0.18,'triangle',0.05); setTimeout(()=>beep(622,0.24,'triangle',0.05),170); },i*520);
  const buena=cvHora(m), ops=new Set([buena]); for(const x of shuffle([60,-60,30,-30,15,-15,180].filter(x=>!g6||x%30===0),Math.random)) if(ops.size<3) ops.add(cvHora(m+x)); const O=shuffle([...ops],Math.random), dib=`<div style="text-align:center">${cvEsfera(m,210)}<div class="counter"><span style="color:#e4574f">La aguja corta</span> dice la hora; <span style="color:#4a8fdc">la larga</span>, los minutos.</div></div>`;
  const r=await say({face:'🕰️',name:'¡Cucú! ¿Qué hora es?',text:'',html:dib,buttons:O.map(t=>({t})).concat([{t:'Cerrar'}])}); if(r>=O.length) return; const ok=O[r]===buena; if(ok) sfxBuy(); await say({face:'🕰️',name:ok?'¡Muy bien!':'Casi…',text:`${g6?'Más o menos, ahora mismo ':'Ahora mismo '}${buena[0].toLowerCase()+buena.slice(1)}.`,html:dib}); }
async function cvMapa(p){ if(typeof roqMapa!=='function'||!window.MUNDO){ cvGracia('','Un mapa del mundo'); return; } const L=(p.paq&&p.paq.bulevar?roqD(p).postales:[]).map(id=>roqPais(id)).filter(Boolean); 
  await say({face:'🗺️',name:'El mapa de los viajes',speak:false,text:'',html:roqMapa(L.length?L[L.length-1].iso:'',L.map(X=>[X.ll,'#e4574f',X.lugar]),'#f29b38')+(L.length?`<div style="text-align:center">${L.map(X=>roqPostal(X,88)).join('')}</div>`:'<div class="counter" style="text-align:center">Aquí saldrá una chincheta por cada postal que consigas con Roque, el zorro viajero del bulevar.</div>')}); }

/* ---------- visitas de los vecinos ---------- */
const CV_COM={fu_sofa:'Este sofá es blandito como una nube.',fu_cama:'¡Qué cama tan mullida! Casi me da sueño.',fu_piano:'¿Me tocarás algo al piano luego?',fu_pecera:'Tus peces me han saludado. ¡Lo prometo!',fu_estante:'¡Cuántos libros! ¿Me dejas uno?',fu_mapa:'He buscado Villaovillo en tu mapa y no sale. ¡Será un secreto!',fu_reloj:'Con ese reloj seguro que nunca llegas tarde.',fu_planta:'Tu planta está preciosa. Se nota que la cuidas.',fu_osito:'Tu osito me ha caído muy bien.',fu_marco:'¿Esa obra es tuya? ¡Eres una artista!',fu_canario:'¡Tu canario canta mejor que yo!',fu_vitrina:'Me he quedado con la boca abierta mirando tus joyas.',fu_lanas:'¡Qué colores tan bonitos tienen tus lanas!',fu_tocadiscos:'Si pones un disco, ¡bailo!',fu_ventana:'Por esa ventana entra una luz estupenda.',fu_caballete:'Huele a pintura fresca. ¿Qué vas a pintar?',fu_mesa:'En esta mesa cabe una merienda enorme.',fu_guirnalda:'¡Parece que hoy es fiesta!'};
const CV_PROPIO={rosa:'Vengo a ver si pasas frío. ¿Quieres una bufanda?',tomas:'Pasaba por aquí. ¡Lo tienes todo muy ordenado!',coco:'¡Uy! Algunas de estas cosas salieron de mi tienda.',bruno:'He traído olor a pan. El pan me lo he comido por el camino.',lia:'He venido nadando… y me he secado antes de entrar.',rufo:'Estas paredes están bien hechas. ¡Palabra de castor!',nube:'He entrado de un salto. ¡Hola!',bellota:'¿Por qué será que en tu casa se está tan bien?',roque:'He visto casas en muchos países, y la tuya es de mis favoritas.'};
function cvCosas(R){ return (R.wl||[]).filter(Boolean).concat([...(R.wp||[])].flatMap((w,i)=>w&&R.wl[i]?(w.en||[]).filter(Boolean):[]),cvZonas(R).flatMap(Z=>(Z.suelo||[]).filter(Boolean).flatMap(o=>[o.k].concat((o.en||[]).filter(Boolean))).concat((Z.alf||[]).filter(Boolean)))); }
/* quién está hoy en casa de p: sale del día y de la niña (igual en las dos tablets); como mucho, un día de cada dos */
function cvVisita(p){ if(!p||!p.room||REMOTO||casaCuenta(p.room)<3) return null; const d=dayNum(today()), n=[...String(p.id)].reduce((s,c)=>(s*31+c.charCodeAt(0))%9973,7); if(seeded(d*13+n)<0.5) return null; const L=typeof jyVecinos==='function'?jyVecinos():['rosa','tomas','coco']; return L[Math.floor(seeded(d*7+n+3)*L.length)]; }
function cvPregunta(p){ const R=roomOf(p), g6=p.age<=7, par=(R.wl||[]).filter(Boolean).length, cas=cvZonas(R).reduce((n,Z)=>n+suMapa(Z.suelo).filter(x=>x>=0).length,0), mu=cvZonas(R).reduce((n,Z)=>n+Z.suelo.filter(Boolean).length,0), tot=casaCuenta(R), L=[]; const cerca=(n,ds)=>{ const s=new Set([n]); for(const d of shuffle(ds.slice(),Math.random)) if(s.size<3&&n+d>=0) s.add(n+d); return shuffle([...s],Math.random); };
  if(g6){ if(par>1&&par<13) L.push([`¿Cuántas cosas tienes colgadas en las paredes? Date un paseo por toda la casa.`,par,cerca(par,[1,-1,2,-2]),`Hay ${par}.`]); if(mu>1&&mu<13) L.push(['¿Cuántos muebles hay en el suelo? Las alfombras no cuentan.',mu,cerca(mu,[1,-1,2]),`Hay ${mu}.`]); if(par&&mu&&par+mu<=20) L.push([`Tienes ${par} ${par===1?'cosa':'cosas'} en la pared y ${mu} ${mu===1?'mueble':'muebles'} en el suelo. ¿Cuántas cosas son en total?`,par+mu,cerca(par+mu,[1,-1,2,-2]),`${par} + ${mu} = ${par+mu}`]); if(par+2<=20) L.push([`Si cuelgas 2 cosas más en la pared, ¿cuántas tendrás? Ahora tienes ${par}.`,par+2,cerca(par+2,[1,-1,-2]),`${par} + 2 = ${par+2}`]); }
  else { L.push([`El suelo de tu casa tiene 4 filas de 30 casillas. Tus muebles ocupan ${cas}. ¿Cuántas casillas quedan libres?`,120-cas,cerca(120-cas,[10,-10,2,-2,20]),`4 × 30 = 120 y 120 − ${cas} = ${120-cas}`]); if(par>1) L.push([`Tienes ${par} cosas en las paredes. Si cada una se cuelga con 3 clavos, ¿cuántos clavos hacen falta?`,par*3,cerca(par*3,[3,-3,2,-1]),`${par} × 3 = ${par*3}`]);
    const F=[...new Set(cvCosas(R))].map(furn).filter(f=>f&&f.p>=15&&!f.paq); if(F.length>1){ const [a,b]=shuffle(F.slice(),Math.random), s=a.p+b.p; L.push([`«${a.n}» cuesta ${a.p} botones y «${b.n}», ${b.p}. ¿Cuánto cuestan las dos cosas juntas?`,s,cerca(s,[10,-10,5,-5]),`${a.p} + ${b.p} = ${s}`]); if(a.p!==b.p){ const x=Math.abs(a.p-b.p), M=a.p>b.p?[a,b]:[b,a]; L.push([`«${M[0].n}» cuesta ${M[0].p} botones y «${M[1].n}», ${M[1].p}. ¿Cuánto más cuesta la primera?`,x,cerca(x,[5,-5,10]),`${M[0].p} − ${M[1].p} = ${x}`]); } } if(tot%4===0&&tot>=8) L.push([`Tienes ${tot} cosas en casa. Si un cuarto son regalos, ¿cuántos regalos son?`,tot/4,cerca(tot/4,[1,-1,2]),`${tot} : 4 = ${tot/4}`]); }
  return jyEl(L.length?L:[['Si pones 2 sillas, ¿cuántas patas hay en total?',8,[6,8,10],'Cada silla tiene 4 patas: 4 + 4 = 8.']]); }
async function cvHabla(p){ const v=cvVisita(p), mine=GD.mine; if(!v) return; const nv=NPCS[v].n, e=NPCS[v].e, com=shuffle(cvCosas(roomOf(p)).map(k=>CV_COM[k]).filter(Boolean),()=>seeded(dayNum(today())*3+p.name.length)), frase=com[0]||'¡Qué casa tan bonita!', V=cvLee(p).vis;
  if(typeof npcVoice==='function') npcVoice(v); if(!mine){ await say({face:e,name:nv,text:`¡Hola! Estoy de visita en casa de ${p.name}. ${frase}`}); return; }
  if(V&&V.f===today()&&V.ok){ await say({face:e,name:nv,text:shuffle([frase,CV_PROPIO[v],'¡Se está tan bien aquí! Me quedo un ratito más.'],Math.random)[0]}); return; }
  await say({face:e,name:nv,text:`¡Hola, ${p.name}! ${CV_PROPIO[v]||''} ${frase}`}); if(curScreen!=='house') return;
  const [t,b,O,x]=cvPregunta(p), r=await say({face:e,name:nv,text:'Tengo una curiosidad. '+t,buttons:O.map(n=>({t:String(n)})).concat([{t:'Ahora no'}])}); if(r>=O.length) return; const ok=O[r]===b, D=cvDatos(p), m=ok?2:1; p.coins+=m; p.counters.earned+=m; D.vis={f:today(),v,ok:1}; D.lib=D.lib.concat([{f:today(),v,t:frase}]).slice(-60); logAct(p,'cv',1,ok?1:0); if(ok) addMastery(p,'pan',1); save('Visita de '+nv.split(' ')[0]); if(ok) sfxBuy();
  await say({face:e,name:nv,text:`${ok?'¡Justo! ':'Casi. '}${x}${/[.!]$/.test(x)?'':'.'} Toma ${m===1?'1 botón':m+' botones'} por invitarme. ¡He firmado en tu libro de visitas!`}); if(typeof showRankUps==='function') await showRankUps(); if(curScreen==='house') renderHouse(); }
async function cvLibro(p){ const L=(cvLee(p).lib||[]).slice().reverse(), T=typeof jyVecinos==='function'?jyVecinos():[], q=new Set(L.map(o=>o.v)); await say({face:'📖',name:'Libro de visitas',speak:false,html:`<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:8px">${T.map(k=>`<span style="font-size:34px;${q.has(k)?'':'filter:grayscale(1);opacity:.25'}">${NPCS[k].e}</span>`).join('')}</div><div class="counter" style="text-align:center">Han venido ${q.size} de ${T.length} vecinos</div>${L.slice(0,20).map(o=>`<div style="background:#fff3cf;border-radius:14px;padding:8px 12px;margin:6px 0"><b>${NPCS[o.v]?NPCS[o.v].e+' '+esc(NPCS[o.v].n.split(' ')[0]):''}</b> · ${o.f.slice(8)}/${o.f.slice(5,7)}<br>«${esc(o.t)}»</div>`).join('')||'<div class="counter" style="text-align:center">Todavía no ha firmado nadie. Los vecinos vienen algunos días, cuando ya hay cosas en casa.</div>'}`}); }

/* ---------- panel de la casa y tienda ---------- */
{ const f=renderRoomPanel; renderRoomPanel=function(inv,p){ const v=cvVisita(p), V=cvLee(p).vis; if(v){ const n=NPCS[v].n.split(' ')[0]; const b=el('button','btn'+(V&&V.f===today()&&V.ok?'':' primary'),`${NPCS[v].e} ${n} ha venido a verte`); b.onclick=()=>cvHabla(p); inv.append(b); } f(inv,p);
  if(roomTab==='deco') return;
  const lb=el('button','btn','📖 Libro de visitas'); lb.onclick=()=>cvLibro(p); inv.append(lb); const h=[...inv.querySelectorAll('.help')].pop(); if(h) h.innerHTML='<div>💡 Toca las cosas para usarlas: el sofá, la cama, el piano, el reloj, la lámpara… Para poner algo, elígelo en tu cesta y toca dónde lo quieres. Tu casa es larga: anda hacia los lados y verás el resto. También puedes arrastrar con el dedo. Para cambiar algo de sitio, pulsa «Mover o quitar cosas» y tócalo.</div>'; }; }
{ const f=openHouse; openHouse=function(i){ GD.pan=null; GD.cogido=null; GD.lleva=null; return f(i); }; }
{ const f=drawWallItem; drawWallItem=function(c,g,x,y,t){ if(curScreen==='shop'||x===45&&y===40){ const [w,h]=cvTam(g.k), e=Math.min(1,84/w,74/h); c.save(); c.translate(x,y); c.scale(e,e); f(c,g,0,0,t); c.restore(); return; } f(c,g,x,y,t); }; }

/* ---------- alcalde e informe ---------- */
function cvResumen(q){ const D=cvLee(q), R=q.room; return {cosas:R?casaCuenta(R):0,enLaPared:R?(R.wl||[]).filter(Boolean).length:0,visitas:(D.lib||[]).length,vecinosDistintos:new Set((D.lib||[]).map(o=>o.v)).size,cuadros:(D.pint||[]).length,cancion:!!(D.mus&&D.mus.length)}; }
CV_DEF.informe=q=>q?cvResumen(q):null;
CV_DEF.alcalde=function(box){ const b=box('🛋️ La casa'); b.append(el('div','counter','Tocar un mueble lo usa. Algunos días hay un vecino de visita que hace una pregunta sobre su propia casa (2 botones si acierta).')); DB.profiles.filter(Boolean).forEach(q=>{ const r=cvResumen(q); b.append(el('div','',`<b>${esc(q.name)}</b>: ${r.cosas} cosas en casa (${r.enLaPared} en las paredes) · 📖 ${r.visitas} visitas · 🎨 ${r.cuadros} cuadros${r.cancion?' · 🎹 ha compuesto una canción':''}`)); const Q=cvLee(q).pint||[]; if(Q.length){ const g=el('div'); g.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:6px 0'; Q.forEach(o=>{ const i=document.createElement('img'); i.src=o.img; i.style.cssText='width:110px;border-radius:8px;border:3px solid #b97a48'; g.append(i); }); b.append(g); } }); };
