"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · Navidad: plaza (árbol, Belén, buzón real), luces, corona, Chispín, muebles, jardín y el Belén de cada niña
   La nieve no se dibuja aquí: son imágenes ya nevadas (img/nieve) que elige mqTemporada() (motor.js).
   Las piezas del Belén (bl_) y los muebles se ven todo el año; lo de la plaza, solo en temporada.
   ========================================================= */
const MN_COL=['255,90,90','255,216,74','90,209,255','125,255,138'];
/* bombillas de tejados y árbol: de día parpadean con un brillo; de noche las enciende navCopos() */
function mqBombillas(c,e){ const k=MQ.k, X=e.x*k-MQ.cx, Y=e.by*k-MQ.cy, noche=NIGHTN>0.5; mqNormal(c); if(!noche){ c.save(); c.globalCompositeOperation='lighter'; }
  for(const [bx,by,i] of e.p.bo){ const al=by*MQ_U*e.s, x=e.x+bx*MQ_U*e.s+(X-MQ.W/2)*MQ.kp*al, y=e.by-al*(1-(Y-MQ.H/2)*MQ.kp); if(noche) NAVF.bulbs.push([x,y,i]); else { const a=Math.sin(tGlobal*2.6+i*1.3); if(a>0) brillo(c,x,y,9,MN_COL[i%4],0.75*a); } }
  if(!noche) c.restore(); }
/* una imagen puesta en alto sobre la base de un edificio (la corona de la puerta) */
const mnAlto=(a,h)=>[a[0],a[1]+h,a[2],a[3]];
const MN_ORDEN=['espum','luces','rojas','doradas','azules','plata','lazos','pinas','regalos','estrella'];
/* el árbol con lo que lleve puesto, todo en una sola imagen (se rehace al poner un adorno) */
function mnArbol(ad){ const J=MQ.J.img, l=['nv_arbol',...MN_ORDEN.filter(k=>ad[k]).map(k=>'nv_ad_'+k)], id='arbolNav|'+l.join(); let v=MQ.tin.get(id); if(v) return v; if(l.map(n=>!!mqIm(n)).some(q=>!q)) return null;
  const x=Math.max(...l.map(n=>J[n].a[0])), y=Math.max(...l.map(n=>J[n].a[1])), w=Math.max(...l.map(n=>J[n].a[2]-J[n].a[0])), h=Math.max(...l.map(n=>J[n].a[3]-J[n].a[1])), im=document.createElement('canvas'); im.width=x+w; im.height=y+h; const g=im.getContext('2d'); l.forEach(n=>g.drawImage(MQ.im.get(n),x-J[n].a[0],y-J[n].a[1])); v={im,a:[x,y,x+w,y+h]}; MQ.tin.set(id,v); return v; }
const MQ_NAV={
  arbolNav(c,E){ if(!vis(NAV_TX,NAV_TY-90,220)) return; const ad=navAdObj(), n=Object.keys(ad).length; const v=mnArbol(ad); if(!v){ mqPieza(E,'nv_arbol',NAV_TX,NAV_TY); return; } if(MQ.J.img.nv_arbol.s) MQ.som.push(['nv_arbol',NAV_TX,NAV_TY,1]); E.push({y:NAV_TY,by:NAV_TY,x:NAV_TX,n:'nv_arbol',im:v.im,a:v.a,s:1,p:ad.luces?MQ.J.img.nv_ad_luces:{}});
    if(n<NAV_ADORNOS.length) E.push({y:NAV_TY+0.5,d:c=>signX(c,NAV_TX-86,NAV_TY+6,'🎄 '+n+'/'+NAV_ADORNOS.length)}); },
  belenPlaza(c,E,b){ const x=b.x+b.w/2, y=b.y+b.h, si=obraHecha(BPZ_OBRA); mqPieza(E,si?'nv_belen':'nv_belenObra',x,y); if(si&&NIGHTN>0&&vis(x,y,160)) MQ.luces.push([x,y-52,52]); if(!si&&vis(x,y,160)) E.push({y:y+0.1,d:c=>signX(c,x,y-74,'🌟 '+Math.min(BPZ_OBRA.precio,obraTotal('belenPlaza'))+'/'+BPZ_OBRA.precio)}); },
  buzonReal(c,E){ const {x,y}=BREY; mqPieza(E,'nv_buzonReal',x,y); if(!VISIT&&vis(x,y-60,160)&&DB.profiles.some(q=>q&&!navCarta(q))) E.push({y:y+0.1,d:c=>{ const b=Math.sin(tGlobal*4)*3, X=x+20, Y=y-142+b; c.fillStyle='rgba(60,40,20,.25)'; roundRect(c,X+2,Y+3,27,19,4); c.fill(); c.fillStyle='#fffaf3'; roundRect(c,X,Y,27,19,4); c.fill(); c.strokeStyle='#d9b98a'; c.lineWidth=2; c.beginPath(); c.moveTo(X+2,Y+3); c.lineTo(X+13.5,Y+12); c.lineTo(X+25,Y+3); c.stroke(); c.fillStyle='#d63a3a'; c.beginPath(); c.arc(X+13.5,Y+12,3.4,0,7); c.fill(); }}); }
};
{ const f=mqCasa; mqCasa=function(E,b,q){ f(E,b,q); const a=MQ.nieve&&MQ.J.img.nv_corona; if(!a||!navPuerta(q)||!MQ.im.has('nv_corona')) return; const x=b.x+b.w/2, y=b.y+b.h; if(vis(x,y,150)) E.push({y:y+0.05,d:c=>mqPon(c,MQ.im.get('nv_corona'),mnAlto(a.a,72),x,y)}); }; }
/* el árbol en pequeño (cuadro de los adornos) */
MD.antes.navDibujaArbol=navDibujaArbol;
navDibujaArbol=function(c,ox,oy,ad,t){ const J=MQ.J&&MQ.J.img; if(!MQ.nieve||!J.nv_arbol||!MQ.im.has('nv_arbol')) return MD.antes.navDibujaArbol(c,ox,oy,ad,t); const e=0.6; c.imageSmoothingQuality='high'; for(const n of ['nv_arbol',...MN_ORDEN.filter(k=>ad[k]).map(k=>'nv_ad_'+k)]){ const im=mqIm(n), a=J[n].a; if(im) c.drawImage(im,ox-a[0]*e,oy-a[1]*e,a[2]*e,a[3]*e); } return []; };

/* ---------- Chispín ---------- */
MD.antes.chispin=chispin;
chispin=function(c,t,o){ o=o||{}; const h=MQ.lista&&MQ.J.hoja.chispin, im=h&&mqIm('chispin'); if(!im||(o.gorro||1)>1) return MD.antes.chispin(c,t,o);
  const B=o.brazos, k=o.soloCabeza?(o.guino?7:6):o.dormido?4:o.hollin?5:B&&B.every(b=>b[0]>0)?8:B&&B.some(b=>b[1]<=-28)?(o.guino?3:2):o.guino?1:0, e=58/150, a=h.a; c.save(); if(!o.sinSombra){ c.fillStyle='rgba(28,40,70,.22)'; c.beginPath(); c.ellipse(2,0,17,5,0,0,7); c.fill(); }
  c.rotate(Math.sin(t*3)*0.02); c.imageSmoothingQuality='high'; c.drawImage(im,k*a[2],0,a[2],a[3],-a[0]*e,-a[1]*e,a[2]*e,a[3]*e); c.restore(); };
{ const S=id=>CH_SITIOS.find(s=>s.id===id), hay=()=>MQ.lista&&MQ.nieve&&mqHaySuelo(), vieja=(s,k)=>{ const f=s[k]; return f; };
  const chim=(b,w)=>[b.x+b.w/2+w*0.29*MQ_U,b.y+b.h-3.42*MQ_U];
  const enChim=(id,ed,w)=>{ const s=S(id); if(!s) return; const p0=vieja(s,'p'), d0=vieja(s,'d'), y0=vieja(s,'y'); s.p=()=>{ if(!hay()) return p0(); const [x,y]=chim(B[ed],w); return {x,y:y-26}; }; s.y=()=>hay()?B[ed].y+B[ed].h+0.3:y0();
    s.d=(c,t,a)=>{ if(!hay()) return d0(c,t,a); const [x,top]=chim(B[ed],w); c.save(); c.beginPath(); c.rect(x-60,top-160,120,164); c.clip(); chEn(c,x,top+12+(1-a)*74,0.95,()=>chispin(c,t,{sinSombra:true,hollin:true,brazos:[[-16,-30],[16,-30]]})); c.restore(); if(a>0.05&&a<1){ c.fillStyle='rgba(120,110,110,.35)'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(x-14+k*14,top-6-a*10,6+k%2*3,0,7); c.fill(); } } }; };
  enChim('chimenea','panaderia',3); enChim('casaA','houseA',2.8); enChim('casaB','houseB',2.8);
  const pon=(id,k,f)=>{ const s=S(id); if(!s) return; const v=s[k]; s[k]=(...a)=>hay()?f(...a):v(...a); };
  pon('lago','d',(c,t)=>{ const b=Math.sin(t*2)*1.5, x=POND.x+20, y=POND.y+6+b; c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y+7,58+Math.sin(t*2)*4,15,0,0,7); c.stroke(); mqCosa(c,'nv_tronco',x,y+4,0.95); chEn(c,x-8,y-4,1.12,()=>chispin(c,t,{sinSombra:true,brazos:[[14,-24],[16,-22]]}));
    c.strokeStyle='#7a4f2e'; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(x+14,y-34); c.lineTo(x+74,y-76); c.stroke(); const cy=y-14+Math.sin(t*3)*3; c.strokeStyle='rgba(60,40,30,.7)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(x+74,y-76); c.quadraticCurveTo(x+82,y-46,x+84,cy); c.stroke(); c.lineCap='butt';
    const n='m_nav_calcetin'; if(mqIm(n)) mqCosa(c,n,x+84,cy+16,0.34); });
  pon('fuente','y',()=>B.plaza.y+33);
  pon('fuente','d',(c,t,a)=>{ const lv=CH.lv||0, x=B.plaza.x, y=lv<2?B.plaza.y-4:B.plaza.y-20, rx=lv<2?26:54, ry=lv<2?13:31, cx=lv<2?x:x-30; c.save(); c.beginPath(); c.rect(x-70,y-200,140,200); c.ellipse(x,y,rx,ry,0,0,7); c.clip(); chEn(c,cx,y+ry*0.7+16+(1-a)*60,0.92,()=>chispin(c,t,{sinSombra:true,guino:a>0.9,brazos:[[-17,-30],[17,-30]]})); c.restore(); for(let k=0;k<3;k++){ const b=t*3+k*2.1; c.fillStyle='rgba(190,230,250,.95)'; c.beginPath(); c.arc(cx-14+k*14+Math.sin(b)*3,y+ry*0.6-Math.abs(Math.sin(b))*8,2.6,0,7); c.fill(); } });
  pon('muneco','d',(c,t,a)=>{ mqManchita(c,1600,880,30); mqCosa(c,'nv_muneco',1600,880,1); chEn(c,1600,880-12,0.92,()=>chispin(c,t,{soloCabeza:true,sinSombra:true,guino:a>0.5})); });
  pon('regalo','d',(c,t,a)=>{ const x=1620, y=560; mqManchita(c,x,y,40); if(a>0){ c.save(); c.beginPath(); c.rect(x-60,y-220,120,176); c.clip(); chEn(c,x,y-30+(1-a)*50,1,()=>chispin(c,t,{sinSombra:true,brazos:[[-15,-36],[15,-36]]})); c.restore(); } mqCosa(c,'nv_regalo',x,y,1); c.save(); c.translate(x,y-30-a*84); c.rotate(-a*0.3+Math.sin(t*9)*0.02*(a>0?1:0)); mqCosa(c,'nv_tapa',0,0,1); c.restore(); });
}
/* ---------- jardín y muebles: lo que se mueve encima de la imagen ---------- */
function mnLuces(c,a,e,t,r){ c.save(); c.globalCompositeOperation='lighter'; for(const [x,y,i] of a.bo||[]){ const v=Math.sin(t*2.6+i*1.3); if(v>0) brillo(c,x*MQ_U,-y*MQ_U,r||8,MN_COL[i%4],0.8*v); } c.restore(); }
function mnAbeto(c,a,t){ mnLuces(c,a,1,t,9); if(!JD_LUCES) return; joLuz(c,0,-134,64,'255,220,120'); for(const [x,y,i] of a.bo||[]) if(i%5===0) joLuz(c,x*MQ_U,-y*MQ_U,30,['255,120,110','255,220,120','130,180,255','140,230,140','255,170,210'][(i/5|0)%5]); }
function mnLlamas(c,x,y,w,h,t){ for(const [col,k,n] of [['#f2622a',1,5],['#ffa52e',0.74,5],['#ffe27a',0.42,4]]) for(let i=0;i<n;i++){ const d=i-(n-1)/2, X=x+d*w/n, H=h*(0.8+Math.sin(t*7+i*1.9)*0.2+Math.sin(t*12+i)*0.08)*k*(1-Math.abs(d)*0.14), r=w/n*0.72, s=Math.sin(t*5+i*2)*w*0.04; c.fillStyle=col; c.beginPath(); c.moveTo(X-r,y); c.bezierCurveTo(X-r*1.1,y-H*0.5,X+s-r*0.3,y-H*0.6,X+s,y-H); c.bezierCurveTo(X+s+r*0.4,y-H*0.6,X+r*1.1,y-H*0.45,X+r,y); c.closePath(); c.fill(); } }
function mnMueble(c,k,a,e,t){
  if(k==='nav_arbolito') mnLuces(c,a,1,t,7);
  if(k==='nav_chimenea'){ const g=c.createRadialGradient(0,-14,3,0,-14,46); g.addColorStop(0,'rgba(255,150,50,.6)'); g.addColorStop(1,'rgba(255,120,30,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,-14,46,0,7); c.fill(); mnLlamas(c,0,-3,38,25,t); }
  if(k==='nav_musica'&&ADV_SONANDO){ c.fillStyle='#7a4fb0'; c.font='16px serif'; c.textAlign='center'; for(let i=0;i<3;i++){ const f=(t*0.6+i/3)%1; c.globalAlpha=1-f; c.fillText(i%2?'♪':'♫',-20+i*20+Math.sin(t*2+i)*5,-52-f*34); } c.globalAlpha=1; } }

/* ---------- el Belén ---------- */
const MN_BL=48/120, MN_DEF={maria:'#3d6fc4',jose:'#8a5a36',angel:'#d9a441',camello:'#c0443d',pastor:'#7a8f4a',pastora:'#c0443d',pastor2:'#8a5a36',lavandera:'#4f9a5a',panadero:'#d9a441',herrero:'#5a5a62',pescador:'#3d6fc4',hilandera:'#8a5aa8',zambomba:'#e07a3a',lenador:'#c0443d',castanera:'#4a4a52',melchor:'#c0443d',gaspar:'#4f9a5a',baltasar:'#8a5aa8',paje:'#3d6fc4',angel2:'#d9a441'};
const MN_CIELO=['estrella','luna','nube','estrellas','angel2'];
function mnBl(c,n,x,y,s,im){ const a=MQ.J.img[n].a, e=MN_BL*(s||1); im=im||mqIm(n); if(im) c.drawImage(im,x-a[0]*e,y-a[1]*e,a[2]*e,a[3]*e); }
function mnSombra(c,w){ c.fillStyle='rgba(20,30,20,.26)'; c.beginPath(); c.ellipse(w*0.08,-2,w*0.52,Math.min(13,w*0.15),0,0,7); c.fill(); }
function mnGente(c,n,im,cx,cy,s){ const h=MQ.J.hoja[n]; if(!h||!im) return; c.drawImage(im,cx*h.a[2],cy*h.a[3],h.a[2],h.a[3],-h.a[0]*s,-h.a[1]*s,h.a[2]*s,h.a[3]*s); }
const MN_VIVO={
  fuego(c,t){ const g=c.createRadialGradient(0,-10,2,0,-10,34); g.addColorStop(0,'rgba(255,170,60,.5)'); g.addColorStop(1,'rgba(255,140,40,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,-10,34,0,7); c.fill(); mnLlamas(c,0,-4,18,25,t); },
  molino(c,t){ c.save(); c.translate(0,-54); c.rotate(t*0.9); mnBl(c,'bl_aspas',0,0,1); c.restore(); },
  pozo(c,t){ const y=-26+Math.sin(t*1.2)*9; c.save(); c.beginPath(); c.rect(-20,-60,40,46); c.clip(); c.strokeStyle='#8a7a64'; c.lineWidth=1.4; c.beginPath(); c.moveTo(0,-53); c.lineTo(0,y-9); c.stroke(); mnBl(c,'bl_cubo',0,y,1); c.restore(); },
  estrella(c,t){ const a=(Math.sin(t*2)+1)/2, g=c.createRadialGradient(40,-33,3,40,-33,42); g.addColorStop(0,`rgba(255,240,170,${0.45+a*0.3})`); g.addColorStop(1,'rgba(255,236,150,0)'); c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=g; c.beginPath(); c.arc(40,-33,42,0,7); c.fill(); c.restore(); }
};
function mnAgua(c,t,curva){ const f=(k,o)=>{ c.beginPath(); if(curva){ c.moveTo(-70,-56-k); c.quadraticCurveTo(-30+k,-60-k,-10+k,-34-k); c.quadraticCurveTo(10+k,-8-k,70,-6-k); c.lineTo(70,6+k); c.quadraticCurveTo(0-k,8+k,-24-k,-24+k); c.quadraticCurveTo(-40-k,-44+k,-70,-42+k); } else { c.moveTo(-80,-6-k); c.quadraticCurveTo(-40,-20-k,0,-10-k); c.quadraticCurveTo(40,-k,80,-16-k); c.lineTo(80,4+k); c.quadraticCurveTo(40,18+k,0,8+k); c.quadraticCurveTo(-40,-2+k,-80,12+k); } c.closePath(); };
  f(3); c.fillStyle='#c9b48c'; c.fill(); f(1); c.fillStyle='#8fb7d0'; c.fill(); f(0); const g=c.createLinearGradient(0,curva?-58:-20,0,14); g.addColorStop(0,'#8fd4f4'); g.addColorStop(1,'#3f9bd4'); c.fillStyle=g; c.fill(); c.save(); c.clip(); c.lineCap='round'; c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=1.8;
  for(let i=0;i<(curva?7:9);i++){ const u=curva?i/6:i/8, x=curva?-62+u*124:-72+u*144, y=curva?-50+u*50-(u>0.5?5:0):-2+Math.sin(i*1.7)*4, s=Math.sin(t*2+i)*1.6; c.beginPath(); c.moveTo(x-5,y+s); c.quadraticCurveTo(x,y-3+s,x+6,y+s); c.stroke(); } c.restore();
  const r=(x,y,s,q)=>{ const g=c.createRadialGradient(x-s*0.3,y-s*0.5,0.5,x,y,s*1.3); g.addColorStop(0,'#d5cec0'); g.addColorStop(1,'#928b7e'); c.fillStyle=g; c.beginPath(); c.ellipse(x,y,s*1.25,s*0.85,q,0,7); c.fill(); }; (curva?[[-52,-40,3.6],[-30,-32,2.8],[-14,-10,3.4],[8,3,3],[34,7,3.6],[-40,-61,3],[-6,-42,3.2],[14,-20,2.8],[48,-9,3.4]]:[[-66,9,3.6],[-34,3,3],[-4,10,3.4],[30,15,3.2],[62,10,3],[-58,-14,3],[-20,-17,3.4],[22,-8,2.8],[56,-14,3.4]]).forEach(([x,y,s],i)=>r(x,y,s,i)); }
BL_PIEZAS.forEach(pz=>{ const viejo=pz.d, id=pz.id, n='bl_'+id;
  pz.d=function(c,col,t,f){ const J=MQ.J, no=()=>viejo.call(pz,c,col,t,f); if(!MQ.lista||!J) return no(); c.imageSmoothingQuality='high';
    if(id==='rio'||id==='rio2') return mnAgua(c,t,id==='rio2');
    if(id==='yo9'||id==='yo6'){ const q=blDuena(id.slice(2)), L=q?lookOf(q):null, h='nina_'+(q?mqEstilo(q):'coletas'), im=L&&mqTinte(h,[L.hair,col||L.dress,L.skin]); if(!im) return no(); mnSombra(c,24); mnGente(c,h,im,10,0,0.34); return; }
    if(id==='alcalde'){ const im=mqIm('vg_alcalde'); if(!im) return no(); mnSombra(c,30); mnGente(c,'vg_alcalde',im,Math.sin(t*0.7)>0.96?1:0,0,0.285); return; }
    const a=J.img[n]; if(!a) return no(); const im=a.m?mqTinte(n,[col||MN_DEF[id]||'#c0443d']):mqIm(n); if(!im) return no();
    if(!MN_CIELO.includes(id)) mnSombra(c,Math.min(pz.w,a.a[2]*MN_BL)*0.98); else if(id==='luna'){ c.save(); const g=c.createRadialGradient(0,-22,10,0,-22,38); g.addColorStop(0,'rgba(255,246,207,.6)'); g.addColorStop(1,'rgba(255,246,207,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,-22,38,0,7); c.fill(); c.restore(); }
    if(id==='angel') c.translate(0,-6+Math.sin(t*1.5)*2); if(id==='angel2') c.translate(0,Math.sin(t*1.3)*3); if(id==='nube') c.translate(Math.sin(t*0.4)*3,0);
    if(f&&id==='angel2'){ // el cartel se tiene que leer también volteado
      mnBl(c,n,0,0,1,im); c.save(); c.translate(29.8,-30.2); c.rotate(-0.12); c.fillStyle='#fff6e3'; c.fillRect(-23,-6,46,12); c.scale(-1,1); c.fillStyle='#5a3d22'; c.font="700 11px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText('¡Gloria!',0,1); c.restore(); return; }
    mnBl(c,n,0,0,1,im); if(MN_VIVO[id]) MN_VIVO[id](c,t); }; });
MD.antes.blFondo=blFondo;
blFondo=function(c,b,t){ const su=b.suelo||'musgo', im=MQ.lista&&MQ.J.img&&mqIm('bl_suelo_'+(['musgo','arena','nieve'].includes(su)?su:'musgo')); if(!im) return MD.antes.blFondo(c,b,t);
  const W=blAncho(b), cie=b.cielo||'noche', g=c.createLinearGradient(0,0,0,350), col={dia:['#79c0f0','#d9f0fd'],tarde:['#5b4a98','#e07f6d','#ffd9a4'],noche:['#0f1740','#26356f','#4c5ea6']}[cie]; col.forEach((k,i)=>g.addColorStop(i/(col.length-1),k)); c.fillStyle=g; c.fillRect(0,0,W,BL_H);
  if(cie==='noche') for(let i=0;i<Math.round(80*W/BL_W);i++){ const x=seeded(i+300)*W, y=seeded(i+400)*290, a=0.35+0.6*((Math.sin(t*1.5+i*2.1)+1)/2), r=0.7+seeded(i)*1.1; if(i%9===0) brillo(c,x,y,7,'255,250,220',a*0.6); c.fillStyle=`rgba(255,255,240,${a})`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  if(cie==='tarde'){ const q=c.createRadialGradient(W*0.78,292,8,W*0.78,292,170); q.addColorStop(0,'rgba(255,240,190,.95)'); q.addColorStop(0.2,'rgba(255,214,140,.7)'); q.addColorStop(1,'rgba(255,190,110,0)'); c.fillStyle=q; c.fillRect(W*0.78-170,120,340,230); }
  const L={dia:[['#bcdcc4','#a6cfae'],['#9cc79a','#83b684']],tarde:[['#a8708f','#8f5f86'],['#7d5479','#6a486c']],noche:[['#36457f','#2b386c'],['#26325f','#1f2a52']]}[cie];
  [[296,34,0],[326,24,3]].forEach(([y,al,o],j)=>{ const q=c.createLinearGradient(0,y-al*2,0,y+40); q.addColorStop(0,L[j][0]); q.addColorStop(1,L[j][1]); c.fillStyle=q; c.beginPath(); c.moveTo(0,y); for(let x=0;x<=W;x+=12) c.lineTo(x,y-al*(0.55+0.45*Math.sin(x*0.011+o))-al*0.35*Math.sin(x*0.027+o*2)); c.lineTo(W,BL_H); c.lineTo(0,BL_H); c.fill(); });
  c.imageSmoothingQuality='high'; const e=im.width/1500; c.drawImage(im,(1500-W)/2*e,0,W*e,im.height,0,320,W,200); if(cie!=='dia'){ c.fillStyle=cie==='noche'?'rgba(16,22,64,.34)':'rgba(120,50,60,.13)'; c.fillRect(0,330,W,BL_H-330); } };
/* al abrirlo se piden todas las piezas; cuando llegan se rehacen los dibujitos de la derecha */
{ const f=openBelen; let pedido=false; openBelen=function(p,d){ f(p,d); if(!MQ.lista||pedido) return; pedido=true; const l=Object.keys(MQ.J.img).filter(n=>n.startsWith('bl_')).flatMap(n=>MQ.J.img[n].m?[n,n+'.m']:[n]).concat(['bl_suelo_musgo','bl_suelo_arena','bl_suelo_nieve']); Promise.all(l.map(n=>mqPide(n).catch(()=>{ pedido=false; }))).then(()=>{ for(const k in BL_PULGAR) delete BL_PULGAR[k]; if(curScreen==='belen') blPanel(); }); }; }
/* la tienda: si al abrirla aún no han llegado las imágenes, los dibujitos se rehacen al llegar */
{ const f=openShop; openShop=function(...a){ const r=f(...a); if(MQ.lista){ const l=Object.keys(MQ.J.img).filter(n=>/^(m_|o_nav)/.test(n)&&!MQ.im.has(n)); if(l.length) Promise.all(l.map(n=>mqPide(n).catch(()=>{}))).then(()=>{ if(curScreen==='shop') renderShop(); }); } return r; }; }
