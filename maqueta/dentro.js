"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · por dentro: niñas, vecinos, animales y perro en cualquier pantalla; jardín, corral, huerto y robot
   Se cambian las funciones de dibujo del juego por imágenes. Si una imagen aún no ha llegado, sale el dibujo de siempre.
   Las posiciones, los toques y las reglas son los del juego: aquí solo se dibuja.
   ========================================================= */
const MD={antes:{}, lado:new Map()};
const mdHay=()=>!!MQ.J&&!MQ.falla;
/* una casilla de una hoja (columna k, fila r) con los pies en (x,y); s = tamaño, fl = espejo */
function mdHoja(c,n,k,r,x,y,s,fl,im){ const h=MQ.J.hoja[n]; im=im||mqIm(n); if(!h||!im) return false; const e=s*MQ_U/(h.q||100), a=h.a; c.save(); c.translate(x,y); if(fl) c.scale(-1,1); c.imageSmoothingQuality='high'; c.drawImage(im,k*a[2],r*a[3],a[2],a[3],-a[0]*e,-a[1]*e,a[2]*e,a[3]*e); c.restore(); return true; }
function mdSombra(c,x,y,w){ c.fillStyle='rgba(28,52,34,.24)'; c.beginPath(); c.ellipse(x+w*0.12,y-w*0.05,w,w*0.4,-0.08,0,7); c.fill(); }
/* hacia dónde mira algo que se mueve: [fila, espejo]. m guarda el último sitio; parado, se gira poco a poco hacia la cámara */
function mdGiro(m,x,y,mv,dir){ const t=performance.now()/1000, dt=Math.min(0.1,Math.max(0,t-(m.t||t))); if(m.a==null||t-(m.t||0)>1){ m.a=(dir||1)*0.6; m.x=x; m.y=y; m.f=0; } m.t=t; const dx=x-m.x, dy=y-m.y, d=Math.hypot(dx,dy); m.x=x; m.y=y;
  if(mv&&d>0.05&&d<80){ m.f+=d; const a=Math.atan2(dx,dy/MQ.J.SE); m.a+=Math.atan2(Math.sin(a-m.a),Math.cos(a-m.a))*Math.min(1,dt*12); } else if(!mv){ const b=(dir||1)*0.6; m.a+=Math.atan2(Math.sin(b-m.a),Math.cos(b-m.a))*Math.min(1,dt*4); }
  const s=Math.sin(m.a), r=Math.min(4,Math.round(Math.abs(Math.atan2(s,Math.cos(m.a)))/0.785)); return [r,s<0&&r>0&&r<4]; }
function mdLado(k){ let m=MD.lado.get(k); if(!m){ if(MD.lado.size>60) MD.lado.clear(); MD.lado.set(k,m={}); } return m; }
const mdSitio=(c,x,y)=>{ const m=c.getTransform(), k=Math.hypot(m.a,m.b)||1; return [(m.a*x+m.c*y+m.e)/k+(curScreen==='corral'?GC.vx||0:curScreen==='house'&&GD.mode==='room'?GD.camX||0:0),(m.b*x+m.d*y+m.f)/k]; }; // la cámara que sigue a la niña no cuenta como andar

/* ---------- las niñas ---------- */
MD.antes.drawHero=drawHero;
drawHero=function(c,x,y,o){
  const L=o.look, st=['coletas','melena','mono','corto'].includes(L.style)?L.style:'coletas', n='nina_'+st, im=mdHay()&&mqTinte(n,[L.hair,L.dress,L.skin]); if(!im) return MD.antes.drawHero(c,x,y,o);
  const s=(o.sc||1)/1.5, t=o.t||0, h=MQ.J.hoja[n]; let r=0, fl=false, k=o.blink?h.p+1:h.p; const quieta=o.t===0;
  if(o.monta){ k=13; [r,fl]=o.monta; } else if(o.sit){ k=o.brazos==='arriba'?12:11; y+=(19.8-22.5)*s; }
  else { const [X,Y]=mdSitio(c,x,y); if(!quieta) [r,fl]=mdGiro(mdLado('n'+L.dress+L.hair+st+curScreen),X/s,Y/s,o.moving,o.dir); if(o.moving) k=Math.floor(((mdLado('n'+L.dress+L.hair+st+curScreen).f/58)%1)*h.p); else if(o.wave){ k=10; r=0; fl=false; } if(!o.cama) mdSombra(c,x,y-1,20*s); }
  const m=c.getTransform(); if(!o.moving&&!o.sit&&!o.monta) c.transform(1,0,0,1+Math.sin(t*2.2)*0.006,0,-y*Math.sin(t*2.2)*0.006);
  const Y=y-(o.hop||0)-(o.wave?Math.abs(Math.sin(t*7))*2:0); mdHoja(c,n,k,r,x,Y,s,fl,im); if(L.joya) mdJoya(c,L.joya,st,k,r,x,Y,s,fl); c.setTransform(m); };
/* la joya que lleva puesta (joyero.js): hoja jn_<clase>_<peinado>, mismas casillas que la niña */
function mdJoya(c,j,st,k,r,x,y,s,fl){ const n='jn_'+j.cl+'_'+st, b=MQ.J.hoja[n]&&mqTinte(n,j.cols); if(b) mdHoja(c,n,k,r,x,y,s,fl,b); }
/* ---------- los vecinos ---------- */
MD.antes.drawNPCFig=drawNPCFig;
drawNPCFig=function(c,k,x,y,o){
  const n=o.moving?k:'vg_'+k, h=mdHay()&&MQ.J.hoja[n]; if(!h||!mqIm(n)) return MD.antes.drawNPCFig(c,k,x,y,o); const t=o.t||0, s=(o.sc||1)*(NPC_SCALE[k]||1)/(k==='alcalde'?1.9:1.5);
  mdSombra(c,x,y-1,20*s);
  if(o.moving){ const [X,Y]=mdSitio(c,x,y), m=mdLado('v'+k+curScreen), [r,fl]=mdGiro(m,X/s,Y/s,true,o.dir); return void mdHoja(c,n,Math.floor(((m.f/58)%1)*h.p),r,x,y,s,fl); }
  const b=o.blink===undefined?blinkFor(k,t):o.blink, m=c.getTransform(), z=Math.sin(t*2.1+k.length)*0.006; c.transform(1,0,0,1+z,0,-y*z); mdHoja(c,n,b?1:0,o.dir?1:0,x,y,s,o.dir<0); c.setTransform(m); };
/* retratos y miniaturas: se vuelven a pintar cuando llega su imagen */
function mdLuego(cv,ns,pinta){ if(!mdHay()) return cv; const f=ns.filter(n=>!MQ.im.has(n)); if(f.length) Promise.all(f.map(mqPide)).then(()=>{ const c=cv.getContext('2d'); c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,cv.width,cv.height); pinta(c); }).catch(()=>{}); return cv; }
MD.antes.npcIcon=npcIcon;
npcIcon=function(k,size=56){ const cv=MD.antes.npcIcon(k,size), n='vg_'+k, h=mdHay()&&MQ.J.hoja[n]; if(!h) return cv;
  const pinta=c=>{ const s=Math.min(74/(h.v*MQ_U/h.q),76/(h.a[2]*MQ_U/h.q),76/(h.a[3]*MQ_U/h.q)); c.setTransform(cv.width/80,0,0,cv.width/80,0,0); c.clearRect(0,0,80,80); mdHoja(c,n,0,0,40,78-(h.a[3]-h.a[1])*MQ_U/h.q*s,s); }; if(MQ.im.has(n)) pinta(cv.getContext('2d')); return mdLuego(cv,[n],pinta); };
MD.antes.heroCanvas=heroCanvas;
heroCanvas=function(look,size,op={}){ const cv=MD.antes.heroCanvas(look,size,op), n='nina_'+(['coletas','melena','mono','corto'].includes(look.style)?look.style:'coletas'); return mdLuego(cv,[n,n+'.m'],c=>{ c.setTransform(cv.width/80,0,0,cv.width/80,0,0); drawHero(c,40,76,Object.assign({look,t:0,sc:1.05,dir:1},op)); }); };

/* ---------- los animales ---------- */
function mdAnimal(k,e,o){ const m=o.macho?'m':'', v=o.var===1?'v':''; for(const n of [`gn_${k}_${e}${m}${v}`,`gn_${k}_${e}${m}`,`gn_${k}_${e}${v}`,`gn_${k}_${e}`]) if(MQ.J.hoja[n]) return n; return null; }
MD.antes.gjAnimal=gjAnimal;
gjAnimal=function(c,k,e,o){ o=o||{}; const n=mdHay()&&GJ_ESP[k]?mdAnimal(k,e,o):null, im=n&&mqIm(n); if(!im) return MD.antes.gjAnimal(c,k,e,o); MQ.gn=1;
  const h=MQ.J.hoja[n], ad=MQ.J.hoja['gn_'+k+'_2'], s=GJ_ESP[k].alto*(o.sc||1)/(ad.v*MQ_U/ad.q), G=o.giro; mdSombra(c,0,-1,h.v*MQ_U/h.q*s*0.4);
  mdHoja(c,n,G&&G.k!=null?G.k:4,G?G.r:1,0,0,s,G?G.fl:o.flip,im); };
MD.antes.gjPinta=gjPinta;
gjPinta=function(c,a,o){ const s=curScreen==='corral'&&GC.st[a.id]; if(s&&mdHay()){ const z=GJ_ESP[a.k].alto*GJ_ESP[a.k].sc*[0.58,0.8,1][gjEtapa(a)], m=s.md=s.md||{}, [r,fl]=mdGiro(m,s.x,s.y,s.mv,s.dir); o=Object.assign({giro:{r,fl,k:s.mv?Math.floor(((m.f/(z*0.75))%1)*4):4}},o); } return MD.antes.gjPinta(c,a,o); };
/* al salir del corral se sueltan los animales grandes, que ocupan memoria */
function mdSuelta(){ if(!MQ.gn||curScreen==='corral'||curScreen==='robot') return; MQ.gn=0; for(const [n,b] of MQ.im) if(/^(gn_|corral_|jardin_)/.test(n)){ b.close&&b.close(); MQ.im.delete(n); } GC.bg=null; GC.bgKey=''; }

/* ---------- el perro ---------- */
const MD_POSE={sentado:4,rasca:4,tumbado:5,duerme:5,quieto:6,reverencia:7,muerto:8,pata:9,salta:1}, MD_CAB={4:[0.34,-0.86],5:[0.5,-0.3],6:[0.45,-0.76],7:[0.5,-0.42],8:[0.45,-0.2],9:[0.34,-0.86]}; // dónde queda la cabeza, en alturas del perro
MD.antes.gjPerroDibuja=gjPerroDibuja;
gjPerroDibuja=function(c,raza,e,o){ o=o||{}; const n='pe_'+raza+'_'+e, h=mdHay()&&MQ.J.hoja[n], im=h&&(o.collar?mqTinte(n,[o.collar]):mqIm(n)); if(!im) return MD.antes.gjPerroDibuja(c,raza,e,o);
  const ad=MQ.J.hoja['pe_'+raza+'_2'], H=(raza==='corgi'?66:86)*(o.sc||1), s=H/(ad.v*MQ_U/ad.q), pose=o.pose||'quieto', t=o.t||0, D=curScreen==='corral'&&GC.pe&&o.ph===GC.pe.ph?GC.pe:null, corre=pose==='corre', anda=pose==='anda'||corre;
  let r=1, fl=!!o.flip; if(D){ [r,fl]=mdGiro(D.md=D.md||{},D.x,D.y,D.mv>0,D.dir); } else if(anda) r=2; if(pose==='muerto'||pose==='duerme'||pose==='tumbado') r=r>2?2:r;
  const k=anda?(((Math.floor((o.ph||0)/6.283*4))%4)+4)%4:MD_POSE[pose]==null?6:MD_POSE[pose], z=GJP_ESC[e], S=H*z; mdSombra(c,0,-1,S*0.42);
  c.save(); if(corre) c.translate(0,-Math.abs(Math.sin(o.ph||0))*S*0.07); if(pose==='salta') c.rotate((fl?1:-1)*0.22); if(pose==='rasca') c.rotate(Math.sin(t*22)*0.03); else if(!anda&&(o.cola||0)>3) c.translate(0,-Math.abs(Math.sin(t*9))*S*0.02);
  mdHoja(c,n,k,r,0,0,s,fl,im); const A=o.acc; if(A) for(const q of ['lomo','cuello','cabeza']) if(A[q]) mdHoja(c,`pa_${A[q]}_${raza}_${e}`,k,r,0,0,s,fl);
  const [hx,hy]=MD_CAB[k]||[0.48,-0.74], w=[0,0.75,1,0.8,0][r], X=(fl?-1:1)*hx*S*w, Y=hy*S*(r===0||r===1?0.86:1);
  if(o.pelota) gjpPelota(c,X+(fl?-1:1)*S*0.16*w,Y+S*0.14,S*0.085); c.restore();
  if(o.zzz){ c.fillStyle='rgba(74,52,36,.75)'; c.font='bold 17px "Baloo 2",sans-serif'; c.textAlign='left'; for(let j=0;j<3;j++){ const f=((t*0.5+j/3)%1); c.globalAlpha=Math.sin(f*Math.PI); c.fillText('z',X+10+f*16,Y-14-f*30); } c.globalAlpha=1; }
  return {cabeza:[X,Y]}; };
/* miniaturas guardadas como imagen: no se guardan hasta que son las definitivas */
MD.antes.gcMini=gcMini;
gcMini=function(k,e,macho){ const n=mdHay()&&mdAnimal(k,e,{macho}), a=n&&MQ.J.mini&&MQ.J.mini[n], im=a&&mqIm('mini'), key='md'+n; if(!im) { const u=MD.antes.gcMini(k,e,macho); delete GC_MINI[k+e+(macho?'m':'h')]; return u; } if(GC_MINI[key]) return GC_MINI[key];
  const cv=document.createElement('canvas'); cv.width=240; cv.height=168; const c=cv.getContext('2d'), z=Math.min(k==='gallina'||k==='pato'||k==='pavo'?2:1.4,230/a[2],160/a[3]); c.imageSmoothingQuality='high'; c.drawImage(im,a[0],a[1],a[2],a[3],120-a[2]*z/2,164-a[3]*z,a[2]*z,a[3]*z); return GC_MINI[key]=cv.toDataURL(); };
MD.antes.gjPerroMini=gjPerroMini;
gjPerroMini=function(raza,e,pose,collar,w,acc){ const ya=new Set(Object.keys(GJP_MINI)), u=MD.antes.gjPerroMini(raza,e,pose,collar,w,acc), n='pe_'+raza+'_'+e; if(!mdHay()) return u; if(![n,n+'.m',...Object.values(acc||{}).filter(Boolean).map(a=>`pa_${a}_${raza}_${e}`)].every(x=>MQ.im.has(x)||(mqIm(x),false))) for(const k in GJP_MINI) if(!ya.has(k)) delete GJP_MINI[k]; return u; };

/* ---------- jardín ---------- */
MD.antes.plDibuja=plDibuja;
plDibuja=function(c,o,x,y,t,esc,i,fant){ const d=mdHay()&&mqPlanta(o), a=d&&MQ.J.img[d[0]]; if(!a||!mqIm(d[0])) return MD.antes.plDibuja(c,o,x,y,t,esc,i,fant);
  c.save(); c.translate(x,y); if(esc&&esc!==1) c.scale(esc,esc); if(!fant) mqManchita(c,0,0,Math.min(34,a.a[2]*0.68*d[1]*0.34)); c.save(); if(o.gi) c.scale(-1,1); c.transform(1,0,Math.sin(t*1.3+(i||0)*1.7)*0.014,1,0,0); mqCosa(c,d[0],0,0,d[1]); c.restore(); if(!fant&&!(esc<0.8)) plBurbuja(c,o,plAlto(o),t); c.restore(); };
MD.antes.jdObjeto=jdObjeto;
jdObjeto=function(c,o,x,y,t,esc,i,fant){ const k=jdK(o.k), n='o_'+k.replace(/^sh_/,''), a=mdHay()&&MQ.J.img[n]; if(!a||!mqIm(n)) return MD.antes.jdObjeto(c,o,x,y,t,esc,i,fant); const jn=!fant&&jgEn(o), g=n==='o_tiovivo'?'g_tiovivo':n==='o_noria'?'g_noria':'';
  c.save(); c.translate(x,y); if(esc&&esc!==1) c.scale(esc,esc); if(!fant) mqManchita(c,0,0,Math.min(96,a.a[2]*0.68*0.42)); if(o.gi&&!g) c.scale(-1,1);
  if(g&&mqIm(g)) mdGira(c,g,jn,t); else mqCosa(c,n,0,0,1);
  if(k==='sh_nav_abeto') mnAbeto(c,a,t); if(k==='sh_farol') joLuz(c,0,-66,70,'255,190,100'); if(k==='sh_colmena') for(let j=0;j<4;j++){ const b=t*2+j*1.6; joAbeja(c,Math.cos(b)*26,-34+Math.sin(b*1.4)*16,t); }
  if(k==='sh_fuente') for(let j=0;j<10;j++){ const f=(t*0.9+j/10)%1, b=j*0.63, R=30*f; c.fillStyle=`rgba(225,244,255,${0.9-f*0.6})`; c.beginPath(); c.arc(Math.cos(b)*R,-78-Math.sin(f*Math.PI)*16+f*52+Math.sin(b)*R*0.4,2.2,0,7); c.fill(); }
  if(k==='sh_banco'&&jn){ const en=o.en||[], sx=en[0]&&!en[1]?24:en[1]&&!en[0]?-22:0; jgFigura(c,jn,sx,-27+15*JG.sc,t,{sit:1}); }
  c.restore(); };
function joLuz(c,x,y,r,col){ if(!JD_LUCES) return; const m=c.getTransform(); JD_LUCES.push([(m.a*x+m.c*y+m.e)/GD.k,(m.b*x+m.d*y+m.f)/GD.k,r,col]); }
/* tiovivo y noria: hojas que se repiten cada dos caballitos o cabinas; la niña va en el número 0 */
function mdGira(c,g,jn,t){ const h=MQ.J.hoja[g], ti=g==='g_tiovivo', per=ti?2.0944:1.5708, a=t*(ti?(jn?0.9:0.6):(jn?0.45:0.3)), k=Math.floor((((a/per)%1)+1)%1*h.n), ak=Math.floor(a/per)*per+k*per/h.n; // el ángulo de verdad del dibujo que se ve
  const nina=()=>{ if(ti){ const s=Math.sin(ak), q=Math.cos(ak), X=s*54*0.92, Y=-(46+Math.sin(ak*2)*6)*0.92*MQ.J.CE+q*54*0.92*MQ.J.SE; jgFigura(c,jn,X,Y+15*0.85,t,{sit:1,sc:0.85}); } else { const X=Math.cos(ak)*76*0.95, Y=-(106+Math.sin(ak)*76-14)*0.95*MQ.J.CE; c.save(); c.beginPath(); c.rect(X-30,Y-60,60,55); c.clip(); jgFigura(c,jn,X,Y+4+15*0.55,t,{sit:1,sc:0.55}); c.restore(); } };
  const detras=ti&&Math.cos(ak)<0; if(jn&&detras) nina(); mdHoja(c,g,k,0,0,0,1); if(jn&&!detras) nina(); }
MD.antes.jdEncima=jdEncima;
jdEncima=function(c,o,x,y,t,esc,i){ const S=jdSitios(o); if(!mdHay()) return MD.antes.jdEncima(c,o,x,y,t,esc,i); if(!o.en||!S.length) return; esc=esc||1; const jn=jgEn(o);
  o.en.forEach((k2,j)=>{ const st=S[j]; if(!k2||!st) return; const k=jdK(k2), n='o_'+(MQ_CUELGA[k]||k.replace(/^sh_/,'')); JD_COLG._suelo=st.y; const m=jn&&jn.usa.tipo==='columpio'&&jn.usa.j===j?jn:null;
    c.save(); c.translate(x+(o.gi?-1:1)*st.x*esc,y+st.y*esc); if(esc!==1) c.scale(esc,esc);
    if(!MQ.J.img[n]||!mqIm(n)){ JD_COLG._jinete=m; const f=JD_COLG[k]; if(f) f(c,t,i*3+j); JD_COLG._jinete=null; }
    else if(k==='sh_columpio'){ const L=Math.max(20,-st.y-14), z=Math.max(0.6,Math.min(1.7,(L+4)/50)); c.rotate(m?Math.sin(t*2.4)*0.34:Math.sin(t*1.8+i)*0.1); c.save(); c.scale(1,z); mqCosa(c,n,0,0,1); c.restore(); if(m) jgFigura(c,m,0,L-1+15*JG.sc,t,{sit:1,brazos:'arriba'}); }
    else { if(k!=='sh_cesta') c.rotate(Math.sin(t*1.4+i+j)*0.05); mqCosa(c,n,0,0,1); if(k==='sh_farolillo') joLuz(c,0,24,70,'255,190,100'); if(k==='sh_panal') for(let q=0;q<3;q++){ const b=t*2.4+q*2.1+i; joAbeja(c,Math.cos(b)*24,18+Math.sin(b*1.3)*14,t); } }
    c.restore(); }); };
MD.antes.jdCamino=jdCamino;
jdCamino=function(c,k,x,y,i){ const n=jdK(k)==='sh_cam_baldosa'?'j_baldosa':'j_piedra'; if(!mdHay()||!mqIm(n)) return MD.antes.jdCamino(c,k,x,y,i); mqCosa(c,n,x+JD.cs/2,y+JD.cs/2,1,n==='j_piedra'&&i%2); };
MD.antes.drawGarden=drawGarden;
drawGarden=function(t){
  const p=GD.p, N=['jardin_fondo','jv_at','jv_de','jv_la8','casaNina']; if(!mdHay()||(plNieve()&&!MQ.nieve)||N.filter(n=>!mqIm(n)).length) return MD.antes.drawGarden(t);
  const cv=$('#gcv'); if(!cv) return; const c=cv.getContext('2d'), d=gardenDims(p); const dtj=Math.min(0.05,Math.max(0,t-(JG.last||t))); JG.last=t; jgMover(dtj);
  c.setTransform(GD.k,0,0,GD.k,0,0); c.imageSmoothingQuality='high'; const e=100/MQ_U, f=MQ.im.get('jardin_fondo'); c.drawImage(f,0,0,Math.min(f.width,900*e),Math.min(f.height,d.H*e),0,0,900,d.H);
  const col=p.color, casa=mqTinte('casaNina',[shade(col,-0.05),shade(col,-0.18),shade(col,0.72)],'Casa de '+p.name); if(casa){ const a=MQ.J.img.casaNina.a, s=0.68*0.86; mqManchita(c,450,122,130); c.drawImage(casa,450-a[0]*s,118-a[1]*s,a[2]*s,a[3]*s); } for(const [n,x,s] of [['arbustoF',250,0.9],['arbustoF',650,0.9],['arbol',120,0.62],['arbol2',790,0.62],['arbustoS',36,0.8],['arbustoS',872,0.8]]) if(MQ.im.has(n)){ mqManchita(c,x,112,30*s); mqCosa(c,n,x,112,s); }
  const F=d.rows, base=d.gy+F*d.cs+24, la='jv_la'+F; mqCosa(c,'jv_at',211,142,1); mqCosa(c,'jv_at',689,142,1); if(MQ.J.img[la]&&mqIm(la)){ mqCosa(c,la,28,base,1); mqCosa(c,la,872,base,1); }
  const mano=GD.mine&&GD.mano!=null&&p.jardin.cel[GD.mano]?GD.mano:null, sel=mano!=null?p.jardin.cel[mano].k:GD.mine&&invSel&&!invSel.startsWith('fu_')&&p.inv[invSel]>0?invSel:null;
  const cosas=jdCosas(c,p,t).concat(jgCosas(c,t)); if(sel) jdGuia(c,p,sel,t,mano);
  JD_LUCES=[]; cosas.sort((a,b)=>a.y-b.y).forEach(o=>o.d()); const luces=JD_LUCES; JD_LUCES=null; mqCosa(c,'jv_de',450,base,1);
  const nl=nightLevel(); if(nl>0.3){ c.fillStyle=`rgba(22,32,82,${(0.42*nl).toFixed(3)})`; c.fillRect(0,0,d.W,d.H); luces.push([450,86,60,'255,200,110'],[395,60,34,'255,200,110'],[505,60,34,'255,200,110']);
    c.save(); c.globalCompositeOperation='lighter'; luces.forEach(([x,y,r,q])=>{ const g=c.createRadialGradient(x,y,2,x,y,r); g.addColorStop(0,`rgba(${q},.5)`); g.addColorStop(1,`rgba(${q},0)`); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }); c.restore(); }
  if(mano!=null){ const o=p.jardin.cel[mano], [w,h]=jdTam(o.k); roundRect(c,JD.gx+(mano%JD.C)*JD.cs+2,JD.gy+Math.floor(mano/JD.C)*JD.cs+2,w*JD.cs-4,h*JD.cs-4,10); c.strokeStyle=`rgba(255,210,63,${0.7+Math.sin(t*6)*0.3})`; c.lineWidth=4; c.stroke(); }
  if(sel) jdFantasma(c,p,sel,t,mano);
  GD.spark.forEach(s=>{ for(let k=0;k<8;k++){ const a=k/8*6.283, r=10+s.t*50; c.fillStyle=`rgba(255,230,120,${1-s.t/1.2})`; c.beginPath(); c.arc(s.x+Math.cos(a)*r,s.y+Math.sin(a)*r,4,0,7); c.fill(); } });
  if(GD.rain>0){ c.strokeStyle='rgba(170,215,255,.8)'; c.lineWidth=2.5; for(let k=0;k<70;k++){ const x=d.gx+seeded(k)*JD.C*d.cs, y=d.gy-30+((seeded(k+40)*d.rows*d.cs+t*600)%(d.rows*d.cs+40)); c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+12); c.stroke(); } }
  if(MQ.nieve) return jdNieve(c,d,t,'copos'); const flores=jdPlantas(p).filter(x=>x.g>=x.need&&x.need>0).length; for(let k=0;k<Math.min(5,1+Math.floor(flores/3));k++) mdMariposa(c,d.gx+((Math.sin(t*0.4+k*2)+1)/2)*JD.C*d.cs,d.gy+20+((Math.cos(t*0.55+k)+1)/2)*(d.rows*d.cs-40)+Math.sin(t*6+k)*4,t+k,['#f6a03a','#e46fa8','#7cb8f0','#ffd84a','#b48ae0'][k]); };
function mdMariposa(c,x,y,t,col){ c.save(); c.fillStyle='rgba(28,52,34,.18)'; c.beginPath(); c.ellipse(x+4,y+30,6,2.4,0,0,7); c.fill(); c.translate(x,y); c.rotate(Math.sin(t)*0.3); const w=0.35+Math.abs(Math.sin(t*9))*0.65; for(const q of [-1,1]){ c.fillStyle=col; c.beginPath(); c.ellipse(q*5*w,-3,5.5*w,6,q*0.4,0,7); c.fill(); c.fillStyle=shade(col,0.35); c.beginPath(); c.ellipse(q*4*w,4,4*w,4,-q*0.4,0,7); c.fill(); } c.fillStyle='#4a3424'; roundRect(c,-1.3,-6,2.6,13,1.3); c.fill(); c.restore(); }

/* ---------- corral ---------- */
const MD_LOGRO={espanta:'espantaN',cartel:'cartelN',nido:'nidoOro',veleta:'veleta',campana:'campana'};
MD.antes.gjLogroDibuja=gjLogroDibuja;
gjLogroDibuja=function(c,id,q,x,y){ const col=(q&&q.color)||'#4a8fdc'; if(!mdHay()) return MD.antes.gjLogroDibuja(c,id,q,x,y);
  if(id==='estatua'){ const im=mqIm('pedestal'); if(!im) return MD.antes.gjLogroDibuja(c,id,q,x,y); mqManchita(c,x,y,44); mqCosa(c,'pedestal',x,y,1); const cv=document.createElement('canvas'); cv.width=480; cv.height=400; const g=cv.getContext('2d'); g.setTransform(2,0,0,2,240,372); const G=gcLee(q), d=G.perro, a=(G.an||[]).slice().sort((u,v)=>(v.pts||0)-(u.pts||0))[0]; if(d) gjPerroDibuja(g,d.raza,2,{pose:'sentado',t:0.5,sc:1.25}); else if(a) gjAnimal(g,a.k,2,{t:0.5,sc:GJ_ESP[a.k].sc*0.9,macho:a.s==='m'});
    g.setTransform(1,0,0,1,0,0); g.globalCompositeOperation='source-atop'; const gr=g.createLinearGradient(0,0,0,400); gr.addColorStop(0,'rgba(255,226,120,.74)'); gr.addColorStop(1,'rgba(190,130,20,.78)'); g.fillStyle=gr; g.fillRect(0,0,480,400); c.drawImage(cv,x-78,y-30-122,156,130); return; }
  const n=MD_LOGRO[id], a=MQ.J.img[n], im=a&&(a.m?mqTinte(n,[col],id==='cartel'&&q?q.name:''):mqIm(n)); if(!im) return MD.antes.gjLogroDibuja(c,id,q,x,y); if(id==='veleta'){ if(MD.fondo){ x-=11; y+=62; } } else mqManchita(c,x,y,a.a[2]*0.25); const e=0.68; c.drawImage(im,x-a.a[0]*e,y-a.a[1]*e,a.a[2]*e,a.a[3]*e); };
const mdPon=(c,n,x,y,s,w,cols,txt)=>{ const a=MQ.J.img[n], im=cols?mqTinte(n,cols,txt):mqIm(n); if(!im) return; if(w) mqManchita(c,x,y,w); const e=(s||1)*MQ_U/(a.q||100); c.drawImage(im,x-a.a[0]*e,y-a.a[1]*e,a.a[2]*e,a.a[3]*e); };
/* terreno: la base es un 39 % más ancha que en el juego de antes (1180) y cada ampliación añade 460 por la derecha (CORRAL en herramientas/maqueta/dentro.js) */
gcMide=function(q){ GC.B=1640; GC.W=GC.B+460*((q&&gjInst(q,'amp1')?1:0)+(q&&gjInst(q,'amp1')&&gjInst(q,'amp2')?1:0)); };
MD.antes.gcFondo=gcFondo;
gcFondo=function(W,H,col,q){ const f=mdHay()&&mqIm('corral_fondo'); if(!f) return MD.antes.gcFondo(W,H,col,q); const top=GC.top, ins=k=>q&&gjInst(q,k);
  const cv=document.createElement('canvas'), d=Math.min(1.5,window.devicePixelRatio||1); cv.width=W*d; cv.height=H*d; const c=cv.getContext('2d'); c.scale(d,d); c.imageSmoothingQuality='high'; { const z=f.height/H; c.drawImage(f,0,0,W*z,f.height,0,0,W,H); mdPon(c,'corral_lado',W-14,H-26,1); W=GC.B; }
  mdPon(c,'gallineroG',W-150,top+196,1.35,62,[col]); if(ins('nidal')) mdPon(c,'nidal',W-232,top+242,1,34); if(ins('establo')) mdPon(c,'establo',105,top+332,1,76);
  mdPon(c,ins('comedero')?'comederoG':'comedero',W*0.18,top+154,1,ins('comedero')?104:76); mdPon(c,'bebedero1',W*0.64,top+174,1,58); if(ins('estanque')) mdPon(c,'estanque',W*0.36,H-150,1);
  if(ins('caseta')){ const p=gcLee(q).perro; mdPon(c,'casetaPerro',GJP_CASETA.x,GJP_CASETA.yb,1,58,[col],p?p.n:''); }
  MD.fondo=1; if(typeof gjLogrosFondo==='function') gjLogrosFondo(c,q,W,H,top); MD.fondo=0; /* la veleta, en el tejado del gallinero */ return cv; };
MD.antes.gcBebederoVacio=gcBebederoVacio; gcBebederoVacio=function(c){ if(!mdHay()||!MQ.im.has('corral_fondo')||!mqIm('bebedero0')) return MD.antes.gcBebederoVacio(c); mdPon(c,'bebedero0',GC.B*0.64,GC.top+174,1); };
MD.antes.gjNidoDibujo=gjNidoDibujo; gjNidoDibujo=function(c,q){ const G=gcLee(q); if(!G.espera) return; if(!mdHay()||!mqIm('nido')) return MD.antes.gjNidoDibujo(c,q); ['gallina','pato'].forEach((k,i)=>{ if(G.espera[k]) mdPon(c,'nido',GC.B-90-i*62,GC.top+298,1,24); }); };
MD.antes.gjPerroCuenco=gjPerroCuenco; gjPerroCuenco=function(c,lleno){ const n=lleno?'cuenco1':'cuenco0', col=GC.p&&GC.p.color||'#4a8fdc'; if(!mdHay()||!mqTinte(n,[col])) return MD.antes.gjPerroCuenco(c,lleno); mdPon(c,n,GJP_CUENCO.x,GJP_CUENCO.y+4,1,18,[col]); };
/* a caballo: el caballo, y encima la niña con su silla (de espaldas y de frente también) */
MD.antes.gjMontaJinete=gjMontaJinete;
gjMontaJinete=function(c,a,s,q,t){ const n=mdHay()&&mdAnimal(a.k,2,{macho:a.s==='m',var:a.v}), L=lookOf(q); if(!n||!mqIm(n)||!mqTinte('nina_'+mqEstilo(q),[L.hair,L.dress,L.skin])) return MD.antes.gjMontaJinete(c,a,s,q,t);
  const E=GJ_ESP[a.k], z=E.alto*E.sc, bote=s.mv?Math.abs(Math.sin(t*12))*5:0, m=s.md=s.md||{}; c.save(); c.translate(s.x,s.y-bote); gjPinta(c,a,{sc:E.sc}); c.restore();
  const r=Math.min(4,Math.round(Math.abs(Math.atan2(Math.sin(m.a),Math.cos(m.a)))/0.785)), fl=Math.sin(m.a)<0&&r>0&&r<4, M=MD_LOMO[a.k]||MD_LOMO.caballo, [dx,dy]=M[r]; drawHero(c,s.x+(fl?-1:1)*dx*z,s.y-bote+dy*z,{look:L,t,sc:1.6,monta:[r,fl],blink:false});
  if(r<2){ const h=MQ.J.hoja[n], ad=MQ.J.hoja['gn_'+a.k+'_2'], e=z/ad.v, fr=M.cuello[r]; c.save(); c.translate(s.x,s.y-bote); if(fl) c.scale(-1,1); const k=s.mv?Math.floor(((m.f/(z*0.75))%1)*4):4, w=h.a[2], al=h.a[3]; c.beginPath(); fr.forEach(([u,v],i)=>c[i?'lineTo':'moveTo'](u*z,v*z)); c.closePath(); c.clip(); c.drawImage(mqIm(n),k*w,r*al,w,al,-h.a[0]*e,-h.a[1]*e,w*e,al*e); c.restore(); } }; // la cabeza del caballo, por delante de la niña
const MD_LOMO={caballo:[[0,-0.42],[-0.1,-0.42],[-0.1,-0.42],[-0.05,-0.42],[0,-0.4]],burro:[[0,-0.4],[-0.1,-0.4],[-0.1,-0.4],[-0.05,-0.4],[0,-0.38]]};
MD_LOMO.caballo.cuello=MD_LOMO.burro.cuello=[[[-0.2,-0.9],[0.2,-0.9],[0.2,0.3],[-0.2,0.3]],[[0.1,-1.2],[0.8,-1.2],[0.8,0.2],[0.1,0.2]]];

/* ---------- huerto ---------- */
function mdCesped(c,w,h){ const f=mqIm('jardin_fondo'); if(!f) return false; c.save(); roundRect(c,0,0,w,h,18); c.clip(); const e=100/MQ_U, sx=30, sy=260, W=Math.min(f.width-sx,w*e), H=Math.min(f.height-sy,h*e); c.imageSmoothingQuality='high'; c.drawImage(f,sx,sy,W,H,0,0,w,h); c.restore(); return true; }
MD.antes.huDibuja=huDibuja;
huDibuja=function(){ const cv=$('#hu-cv'); if(!cv||!mdHay()||!mqIm('jardin_fondo')||[4,5,6].some(n=>!mqIm('bancal'+n))) return MD.antes.huDibuja();
  const g=HUZ.geo=huGeo(cv), dpr=dprJuego(2); if(cv.width!==Math.round(g.W*dpr)||cv.height!==Math.round(g.H*dpr)){ cv.width=Math.round(g.W*dpr); cv.height=Math.round(g.H*dpr); cv.style.width=g.W+'px'; cv.style.height=g.H+'px'; }
  const c=cv.getContext('2d'), p=P(); c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,g.W,g.H); mdCesped(c,g.W,g.H); c.strokeStyle='#b07a45'; c.lineWidth=6; roundRect(c,4,4,g.W-8,g.H-8,14); c.stroke();
  [0,1].forEach(k=>{ const q=DB.profiles[k]; if(!q) return; const x0=g.x[k], y0=g.y, W=g.Ws[k], L=W*g.cs; mqBancal(c,q,x0,y0,g.cs);
    huCartel(c,x0+L/2,24,(q===p&&!VISIT?'⭐ ':'')+q.name,q.color);
    if(q===p&&HUZ.sem&&huMia()){ c.strokeStyle='#ffe14a'; c.lineWidth=4; c.setLineDash([8,6]); roundRect(c,x0-5,y0-5,L+10,L+10,12); c.stroke(); c.setLineDash([]); } }); };
MD.antes.rbCasilla=rbCasilla;
rbCasilla=function(c,R,cel,i,x0,y0,cs,t,marca){ if(!mdHay()||!mqIm('h_tierra')||!mqIm('h_brote')) return MD.antes.rbCasilla(c,R,cel,i,x0,y0,cs,t,marca);
  const x=x0+(i%R.w)*cs, y=y0+Math.floor(i/R.w)*cs, cx=x+cs/2, cy=y+cs/2, k=cel[i], T=k.t, s=cs/44, m=cs*0.05; c.imageSmoothingQuality='high'; mqCosa(c,'h_tierra',cx,cy+cs*0.03,s);
  if(marca){ c.strokeStyle='#ffe14a'; c.lineWidth=cs*0.06; roundRect(c,x+m*1.5,y+m*1.5,cs-3*m,cs-3*m,cs*0.13); c.stroke(); }
  const pon=(n,z)=>{ mqManchita(c,cx,cy+cs*0.2,cs*0.24); mqCosa(c,n,cx,cy+cs*0.24,s*(z||1)); }, gota=()=>{ c.fillStyle='#fffaf1'; c.beginPath(); c.arc(x+cs*0.78,y+cs*0.22,cs*0.14,0,7); c.fill(); mqGota(c,x+cs*0.78,y+cs*0.22,cs*0.095); };
  if(k.p){ mqManchita(c,cx,cy+cs*0.2,cs*0.34); mqCosa(c,'h_piedra',cx,cy+cs*0.2,s); return; } if(T==='hueco'){ mqCosa(c,'h_hueco',cx,cy+cs*0.05,s); return; }
  if(T==='sem'||T==='sw'){ c.setLineDash([cs*0.06,cs*0.05]); c.strokeStyle='#fff6dc'; c.lineWidth=cs*0.04; c.beginPath(); c.arc(cx,cy,cs*0.3,0,7); c.stroke(); c.setLineDash([]); mqCosa(c,'h_semilla',cx,cy+cs*0.06,s*1.15); if(T==='sw') gota(); if(k.c&&MQ.J.img['h_'+k.c]) mqCosa(c,'h_'+k.c,x+cs*0.2,y+cs*0.93,s*0.42); return; }
  if(T==='sed'||T==='sed2'){ pon('h_seca',T==='sed2'?0.85:1.1); gota(); return; } if(T==='ok'||T==='peq'){ pon('h_brote',T==='peq'?0.9:1.15); return; }
  if(T==='mad'){ pon(MQ.J.img['h_'+k.c]?'h_'+k.c:'h_calabaza',1.1); rbBrillo(c,x+cs*0.82,y+cs*0.18,cs,t); } };
const mdFlecha=(c,s,d)=>{ c.save(); c.rotate(d*Math.PI/2); c.fillStyle='#ffd23f'; c.strokeStyle='#9a6a10'; c.lineWidth=s*0.03; c.lineJoin='round'; c.beginPath(); c.moveTo(0,-s*0.49); c.lineTo(s*0.15,-s*0.33); c.lineTo(-s*0.15,-s*0.33); c.closePath(); c.fill(); c.stroke(); c.restore(); };
MD.antes.rbRobot=rbRobot;
rbRobot=function(c,x,y,s,d,t,choque){ const h=mdHay()&&MQ.J.hoja.hilo; if(!h||!mqIm('hilo')) return MD.antes.rbRobot(c,x,y,s,d,t,choque); const m=mdLado('robot'), mv=m.x!=null&&Math.hypot(x-m.x,y-m.y)>0.3; m.f=(m.f||0)+(mv?Math.hypot(x-m.x,y-m.y)/s*1.2:0); m.x=x; m.y=y;
  c.save(); c.translate(x,y); if(choque) c.translate(Math.sin(t*60)*s*0.04,0); mdSombra(c,0,s*0.27,s*0.26); mdHoja(c,'hilo',mv?Math.floor((m.f%1)*h.p):h.p,[4,2,0,2][d],0,s*0.3-(mv?0:Math.abs(Math.sin(t*3))*s*0.015),s/112,d===3); mdFlecha(c,s,d); if(choque){ c.font=`${s*0.24}px sans-serif`; c.textAlign='center'; c.fillText('💫',0,-s*0.42); } c.restore(); };
/* el tablero del robot (y del pastoreo): césped de verdad debajo */
MD.antes.rbDibuja=rbDibuja;
{ const T0=RB_TEMAS.pastoreo, cas=T0&&T0.casilla;
  rbDibuja=function(){ const T=rbTema(), pinta=mdHay()&&mqIm('jardin_fondo'); if(!pinta||T&&T!==T0) return MD.antes.rbDibuja(); const tema=T||(RB_TEMAS._huerto=RB_TEMAS._huerto||{}), f0=T0&&T0.fondo, con=T||tema; const f=con.fondo; con.fondo=(c,bw,bh,cs,R)=>{ mdCesped(c,bw,bh); if(T&&f0) f0(c,bw,bh,cs,R); };
    const R=RBZ.R, t0=R.tema; if(!T) R.tema='_huerto'; try{ MD.antes.rbDibuja(); }finally{ if(!T){ if(t0===undefined) delete R.tema; else R.tema=t0; delete RB_TEMAS._huerto; } else con.fondo=f; } };
  if(T0){ T0.casilla=function(c,R,cel,i,x0,y0,cs,t,marca){ const k=cel[i]; if(!mdHay()||!MQ.im.has('arbustoF')||!MQ.im.has('jardin_fondo')) return cas(c,R,cel,i,x0,y0,cs,t,marca); const x=x0+(i%R.w)*cs, y=y0+Math.floor(i/R.w)*cs; PT.cs=cs;
      c.fillStyle=((i%R.w)+Math.floor(i/R.w))%2?'rgba(255,255,200,.16)':'rgba(30,90,20,.1)'; roundRect(c,x+1.5,y+1.5,cs-3,cs-3,cs*0.12); c.fill(); if(marca){ c.strokeStyle='#ffe14a'; c.lineWidth=cs*0.06; roundRect(c,x+cs*0.07,y+cs*0.07,cs*0.86,cs*0.86,cs*0.13); c.stroke(); }
      if(k.p){ const a=MQ.J.img.arbustoF.a; mqManchita(c,x+cs/2,y+cs*0.8,cs*0.34); mqCosa(c,'arbustoF',x+cs/2,y+cs*0.82,cs*0.86/(a[2]*0.68)); return; }
      if(k.t==='hueco'){ c.fillStyle='rgba(90,60,30,.35)'; for(const [u,v] of [[-0.12,0.1],[0.02,-0.02],[0.14,0.12]]){ c.beginPath(); c.ellipse(x+cs*(0.5+u),y+cs*(0.5+v),cs*0.035,cs*0.05,0,0,7); c.fill(); } return; }
      if(k.t==='peq') ptOveja(c,x+cs/2,y+cs/2,cs,t,true); if(k.t==='mad'){ ptOveja(c,x+cs/2,y+cs/2+Math.sin(t*2+i)*cs*0.015,cs,t,false); if(Math.sin(t*0.9+i*1.7)>0.8){ c.font=`bold ${cs*0.18}px "Baloo 2",sans-serif`; c.fillStyle=OUT; c.textAlign='center'; c.fillText('¡Bee!',x+cs*0.72,y+cs*0.2); } } }; }
}
/* cuando el pueblo ya está listo, se van pidiendo las imágenes de dentro, de una en una y sin prisa */
async function mdAdelanta(){ const l=['punto','punto.m','mini','jardin_fondo','jv_at','jv_de','j_baldosa','j_piedra',...Object.keys(MQ.J.hoja).filter(n=>n.startsWith('vg_')&&(labActivo()&&labLista()||!LAB_EQ.includes(n.slice(3)))),...Object.keys(MQ.J.img).filter(n=>/^(h_|m_)/.test(n)),'m_cama.m','m_alf.m']; for(const n of l){ await new Promise(r=>setTimeout(r,120)); try{ await mqPide(n); }catch(e){} } }
