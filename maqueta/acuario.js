"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · la pecera en grande: agua, fondo, adornos y peces (js/zonas/casa/pecera.js pone los movimientos)
   ========================================================= */
const maHex=h=>h.length===4?'#'+[...h.slice(1)].map(q=>q+q).join(''):h;
const MA_E=40/120, MA_ADORNO={alga:[95,-52],concha:[300,-46],estrella:[620,-42],coral:[205,-54],burbujas:[767,-50],cofre:[470,-46],castillo:[700,-60],barco:[395,-58]};
function maListas(){ if(!MQ.lista||!MQ.J.img.aq_alga) return false; const A=aquaOf(AQ.p), l=['aq_fondo','aq_tapa',...A.deco.map(k=>'aq_'+k).filter(n=>MQ.J.img[n])]; return l.map(n=>!!mqIm(n)).every(Boolean); }
function maPon(c,n,x,y,s,rot){ const a=MQ.J.img[n].a, e=MA_E*(s||1), im=mqIm(n); if(!im) return; c.save(); c.translate(x,y); if(rot) c.rotate(rot); c.drawImage(im,-a[0]*e,-a[1]*e,a[2]*e,a[3]*e); c.restore(); }
MD.antes.aqDeco=aqDeco;
aqDeco=function(c,k,t){ const p=MA_ADORNO[k], n='aq_'+k; if(!p||!MQ.J||!MQ.J.img[n]||!MQ.im.has(n)) return MD.antes.aqDeco(c,k,t); const [x,d]=p, y=AQH+d;
  if(k==='alga'){ for(const [X,s,f] of [[92,1,0],[826,0.88,2]]){ c.save(); c.translate(X,y); c.transform(1,0,Math.sin(t*0.9+f)*0.09,1,0,0); maPon(c,n,0,0,s); c.restore(); } return; }
  c.fillStyle='rgba(110,85,40,.22)'; c.beginPath(); c.ellipse(x+4,y+1,MQ.J.img[n].a[2]*MA_E*0.5,7,0,0,7); c.fill();
  if(k==='cofre'){ maPon(c,n,x,y); const op=(Math.sin(t*0.7)+1)/2; if(op>0.3){ const g=c.createRadialGradient(x,y-30,2,x,y-30,46); g.addColorStop(0,`rgba(255,226,120,${0.5*op})`); g.addColorStop(1,'rgba(255,226,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y-30,46,0,7); c.fill(); } maPon(c,'aq_tapa',x-32,y-29,1,-op*0.55); return; }
  maPon(c,n,x,y); };
MD.antes.aqFish=aqFish;
aqFish=function(c,F,t){ const f=FISH.find(x=>x.k===F.f.k)||FISH[0], n='pz_'+f.shape, h=MQ.lista&&MQ.J.hoja[n], im=h&&(h.m?mqTinte(n,[maHex(f.c),maHex(f.c2)]):mqIm(n)); if(!im) return MD.antes.aqFish(c,F,t);
  const dir=F.vx>=0?1:-1, k=Math.floor(((t*(f.shape==='tortuga'||f.shape==='pulpo'?0.7:1.5)+F.ph)%1+1)%1*6), g=f.shape==='globo'&&F.happy>0?1.3:1, e=MA_E*g; F.gi=F.gi==null?dir:F.gi+(dir-F.gi)*0.12; const sx=Math.abs(F.gi)<0.15?0.15*dir:F.gi;
  c.save(); c.translate(F.x,F.y); c.rotate(Math.max(-0.35,Math.min(0.35,F.vy/90))*dir); c.scale(sx,1); c.drawImage(im,k*h.a[2],0,h.a[2],h.a[3],-h.a[0]*e,-h.a[1]*e,h.a[2]*e,h.a[3]*e); c.restore(); if(F.happy>0){ c.font='20px serif'; c.textAlign='center'; c.fillStyle='#000'; c.fillText('❤️',F.x,F.y-40); } };
MD.antes.aquaDraw=aquaDraw;
aquaDraw=function(){ if(!maListas()) return MD.antes.aquaDraw(); const cv=$('#aq-cv'), c=cv.getContext('2d'), A=aquaOf(AQ.p), t=AQ.t; c.setTransform(AQ.k,0,0,AQ.k,0,0); c.imageSmoothingQuality='high';
  let g=c.createLinearGradient(0,0,0,AQH); g.addColorStop(0,'#a9e6fa'); g.addColorStop(0.5,'#5cb6e0'); g.addColorStop(1,'#2c78b4'); c.fillStyle=g; c.fillRect(0,0,AQW,AQH); c.globalAlpha=0.62; c.drawImage(MQ.im.get('aq_fondo'),0,0,900,560); c.globalAlpha=1; c.save(); c.beginPath(); c.rect(0,AQH-74,AQW,80); c.clip(); c.drawImage(MQ.im.get('aq_fondo'),0,0,900,560); c.restore();
  c.save(); c.globalCompositeOperation='lighter'; for(let i=0;i<5;i++){ const x=100+i*180+Math.sin(t*0.4+i)*34; g=c.createLinearGradient(0,0,0,AQH-60); g.addColorStop(0,'rgba(255,255,255,.2)'); g.addColorStop(1,'rgba(255,255,255,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(x,0); c.lineTo(x+64,0); c.lineTo(x+10,AQH-60); c.lineTo(x-90,AQH-60); c.fill(); } c.restore();
  ['barco','castillo','coral','alga','burbujas','cofre','concha','estrella'].filter(d=>A.deco.includes(d)).concat(A.deco.filter(d=>!MA_ADORNO[d])).forEach(d=>aqDeco(c,d,t));
  AQ.food.forEach(f=>{ c.fillStyle='#b9783f'; c.beginPath(); c.arc(f.x,f.y,4.4,0,7); c.fill(); c.fillStyle='#e0a86a'; c.beginPath(); c.arc(f.x-1.2,f.y-1.4,1.7,0,7); c.fill(); });
  AQ.fish.slice().sort((a,b)=>a.y-b.y).forEach(F=>aqFish(c,F,t));
  AQ.bub.forEach(b=>{ g=c.createRadialGradient(b.x-b.r*0.3,b.y-b.r*0.4,b.r*0.1,b.x,b.y,b.r); g.addColorStop(0,'rgba(255,255,255,.95)'); g.addColorStop(0.35,'rgba(255,255,255,.15)'); g.addColorStop(1,'rgba(255,255,255,.6)'); c.fillStyle=g; c.beginPath(); c.arc(b.x,b.y,b.r,0,7); c.fill(); });
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; c.beginPath(); for(let x=0;x<=AQW;x+=15) c.lineTo(x,22+Math.sin(x*0.03+t*1.6)*3); c.stroke(); c.fillStyle='rgba(235,250,255,.35)'; c.fillRect(0,0,AQW,20);
  g=c.createLinearGradient(0,0,AQW,0); g.addColorStop(0,'rgba(255,255,255,.28)'); g.addColorStop(0.05,'rgba(255,255,255,0)'); g.addColorStop(0.95,'rgba(255,255,255,0)'); g.addColorStop(1,'rgba(255,255,255,.2)'); c.fillStyle=g; c.fillRect(0,0,AQW,AQH); c.lineWidth=12; c.strokeStyle='#a5713f'; c.strokeRect(6,6,AQW-12,AQH-12); c.lineWidth=3; c.strokeStyle='#d6a06a'; c.strokeRect(3,3,AQW-6,AQH-6); c.strokeStyle='#6e4a2a'; c.strokeRect(12.5,12.5,AQW-25,AQH-25);
  if(AQ.info&&AQ.info.t>0){ AQ.info.t-=1/60; const F=AQ.info.F; c.font="800 22px 'Baloo 2',sans-serif"; const w=c.measureText(AQ.info.txt).width+24; c.fillStyle='rgba(255,250,241,.96)'; roundRect(c,F.x-w/2,F.y-84,w,34,12); c.fill(); c.fillStyle='#5a3d22'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(AQ.info.txt,F.x,F.y-66); c.textBaseline='alphabetic'; } };
/* al abrirla se piden todos los peces y adornos; cuando están, se rehacen los dibujitos de la tienda */
{ const f=openAqua; let pedido=false; openAqua=function(p){ f(p); if(!MQ.lista||pedido||!MQ.J.img.aq_alga) return; pedido=true; const l=Object.keys(MQ.J.hoja).filter(n=>n.startsWith('pz_')).flatMap(n=>MQ.J.hoja[n].m?[n,n+'.m']:[n]).concat(Object.keys(MQ.J.img).filter(n=>n.startsWith('aq_')),['aq_fondo']); Promise.all(l.map(n=>mqPide(n).catch(()=>{ pedido=false; }))).then(()=>{ if(AQ&&curScreen==='pecera') renderAquaSide(); }); }; }
