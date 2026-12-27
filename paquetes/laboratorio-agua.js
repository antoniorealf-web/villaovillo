"use strict";
/* =========================================================
   LAS MÁQUINAS DE AGUA 💧 (caso de Arquímedes; ficha: guia/laboratorio.md). Se abren como las de laboratorio-maquinas.js.
   - maqCubeta: adivinar qué flota y soltarlo.  - maqPlastilina: el mismo trozo con tres formas, y cargar monedas en el barco.
   - maqVaso: el vaso lleno hasta el borde; el agua que se sale cae en un tubo con marcas.  - maqSal: el huevo y la sal.
   - maqMarcas: las marcas de carga de los barcos de verdad (F = agua dulce, S = mar en verano…).
   Los números son reales: 100 g de plastilina ocupan 60 ml; 1 kg de oro, 52 ml; 1 kg de plata, 95 ml; 800 g de oro + 200 g de plata, 60 ml.
   ========================================================= */
Object.assign(LAB_OBJ,{ moneda:{n:'Moneda',m:7}, tronco:{n:'Tronco',m:2000,flota:0.62}, corcho:{n:'Corcho',m:3,flota:0.25}, clavo:{n:'Clavo',m:5}, piedra:{n:'Piedra',m:300}, manz2:{n:'Manzana',m:150,flota:0.8},
  pbola:{n:'Bola',m:100,ml:60}, ptorta:{n:'Torta',m:100,ml:60}, pbarco:{n:'Barco',m:100,ml:100,flota:0.6}, oro:{n:'Lingote de oro',m:1000,ml:52}, plata:{n:'Lingote de plata',m:1000,ml:95}, corona:{n:'La corona',m:1000,ml:60}, huevo:{n:'Huevo',m:60} });
const LAB_DIB={
  moneda(c){ labBola(c,13,'#ffe08a','#d39a22'); c.strokeStyle='#b9821a'; c.beginPath(); c.arc(0,0,9,0,7); c.stroke(); },
  tronco(c){ roundRect(c,-44,-15,88,30,15); c.fillStyle='#a8713c'; c.fill(); c.stroke(); c.strokeStyle='rgba(90,55,25,.5)'; for(const y of [-6,3]){ c.beginPath(); c.moveTo(-26,y); c.lineTo(24,y+2); c.stroke(); } c.fillStyle='#e8c08a'; c.beginPath(); c.ellipse(38,0,8,14,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(38,0,4,7,0,0,7); c.stroke(); },
  corcho(c){ roundRect(c,-9,-13,18,26,4); c.fillStyle='#d9ac76'; c.fill(); c.stroke(); c.fillStyle='#b98650'; for(const [x,y] of [[-3,-5],[4,2],[-2,7]]) c.fillRect(x,y,3,3); },
  clavo(c){ c.fillStyle='#8a94a3'; roundRect(c,-10,-18,20,6,2); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-3,-12); c.lineTo(3,-12); c.lineTo(0,19); c.closePath(); c.fill(); c.stroke(); },
  piedra(c){ c.beginPath(); [[-20,6],[-14,-10],[2,-15],[17,-8],[21,6],[8,13],[-12,13]].forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.closePath(); c.fillStyle='#a3a7b0'; c.fill(); c.stroke(); },
  manz2(c){ labObj(c,'manzana',0,2,0.95); },
  pbola(c){ labBola(c,19,'#ffa072','#d2552c'); },
  ptorta(c){ c.beginPath(); c.ellipse(0,0,38,8,0,0,7); c.fillStyle='#e8703f'; c.fill(); c.stroke(); },
  pbarco(c){ c.beginPath(); c.moveTo(-46,-14); c.lineTo(46,-14); c.quadraticCurveTo(38,16,18,16); c.lineTo(-18,16); c.quadraticCurveTo(-38,16,-46,-14); c.fillStyle='#e8703f'; c.fill(); c.stroke(); c.beginPath(); c.ellipse(0,-14,46,6,0,0,7); c.fillStyle='#b84a22'; c.fill(); c.stroke(); },
  oro(c){ c.beginPath(); c.moveTo(-26,11); c.lineTo(-19,-10); c.lineTo(19,-10); c.lineTo(26,11); c.closePath(); c.fillStyle='#f2c23c'; c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(-15,-6,24,4); },
  plata(c){ c.beginPath(); c.moveTo(-34,14); c.lineTo(-26,-14); c.lineTo(26,-14); c.lineTo(34,14); c.closePath(); c.fillStyle='#ccd4de'; c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-20,-9,32,4); },
  corona(c){ c.strokeStyle='#8a6a14'; for(let i=0;i<11;i++){ const a=Math.PI*(1.12+i*0.076)-Math.PI, x=Math.cos(Math.PI*(i/10))*-26, y=12-Math.sin(Math.PI*(i/10))*24; c.save(); c.translate(x,y); c.rotate((i-5)*0.3); c.beginPath(); c.ellipse(0,-6,4.6,10,0,0,7); c.fillStyle=i%2?'#f2c23c':'#e0ab2a'; c.fill(); c.lineWidth=1.3; c.stroke(); c.restore(); void a; } c.lineWidth=2; roundRect(c,-29,9,58,9,4); c.fillStyle='#f2c23c'; c.fill(); c.stroke(); },
  huevo(c){ c.beginPath(); c.moveTo(0,-23); c.bezierCurveTo(17,-23,21,18,0,20); c.bezierCurveTo(-21,18,-17,-23,0,-23); c.fillStyle='#f6dcc0'; c.fill(); c.stroke(); } };
function labAgua(c,x,y,w,h,t){ const g=c.createLinearGradient(0,y,0,y+h); g.addColorStop(0,'rgba(95,184,232,.34)'); g.addColorStop(1,'rgba(47,125,206,.4)'); c.fillStyle=g; c.beginPath(); c.moveTo(x,y+h); c.lineTo(x,y); for(let i=0;i<=20;i++) c.lineTo(x+w*i/20,y+Math.sin(t*2+i*0.9)*1.8); c.lineTo(x+w,y+h); c.closePath(); c.fill(); }
function labCristal(c,x,y,w,h){ c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=8; c.lineJoin='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+h); c.lineTo(x+w,y+h); c.lineTo(x+w,y); c.stroke(); c.strokeStyle='rgba(74,143,220,.45)'; c.lineWidth=2; c.stroke(); }
function labRepisa(c){ c.fillStyle='#e9c48f'; c.fillRect(0,340,LAB_W,100); c.fillStyle='#d8ae74'; c.fillRect(0,340,LAB_W,7); }
const labAlto=k=>({tronco:15,moneda:13,corcho:13,clavo:19,piedra:13,manz2:18,pbola:19,ptorta:8,pbarco:16,oro:11,plata:14,corona:18,huevo:20}[k]||16);
/* hacia dónde va algo en el agua: flota con «fl» de su alto hundido, o al fondo */
function labFlotaY(k,sup,fondo,fl){ const h=labAlto(k); return fl==null?fondo-h:sup-h+2*h*fl; }

/* ---------- ¿flota o se hunde? ---------- */
function maqCubeta({cosas,texto}){
  const X=130,Y=150,W=500,H=180,S=172, T={cubeta:1,sel:null,dentro:{},bien:0,ult:null}, N=cosas.length, px=i=>X+44+(W-88)*(i+0.5)/N, sx=i=>380+(i-(N-1)/2)*Math.min(116,680/N);
  const di=fl=>{ const k=T.sel, si=LAB_OBJ[k].flota!=null; T.dentro[k]={y:88,v:0,plof:0}; T.sel=null; T.ult=[k,si,fl===si]; if(fl===si) T.bien++; labPie(); };
  return labMaquina({ T, get texto(){ const n=k=>LAB_OBJ[k].n.toLowerCase(); return T.sel?`${LAB_OBJ[T.sel].n}, ${labPeso(T.sel)}. ¿Qué hará?`:T.ult?`${T.ult[2]?'¡Bien visto!':'¡Sorpresa!'} ${LAB_OBJ[T.ult[0]].n}: ${T.ult[1]?'flota':'se hunde'}. ${Object.keys(T.dentro).length<N?'Toca otra cosa.':`Has acertado ${T.bien} de ${N}.`}`:texto; },
    botones:()=>T.sel?[{t:'🛟 Flota',cls:'blue',f:()=>di(true)},{t:'⚓ Se hunde',cls:'primary',f:()=>di(false)}]:[{t:'Volver',f:()=>labCierraMaq(false)}].concat(Object.keys(T.dentro).length===N?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(x,y){ const i=cosas.findIndex((k,i)=>Math.abs(x-sx(i))<56&&y>344); if(i<0||T.dentro[cosas[i]]) return; T.sel=cosas[i]; beep(560,0.05); labPie(); },
    dibuja(c,t,dt){ labFondo(c); labRepisa(c); labRotulo(c,'¿Flota o se hunde?',380,34,26);
      cosas.forEach((k,i)=>{ const d=T.dentro[k]; if(!d) return; const y1=labFlotaY(k,S,Y+H-4,LAB_OBJ[k].flota); d.v+=((y1-d.y)*22-d.v*(d.y>S-30?5.5:1))*dt; if(d.v>420) d.v=420; d.y=Math.min(d.y+d.v*dt,Y+H-4-labAlto(k)); if(!d.plof&&d.y>S-10){ d.plof=1; beep(230,0.08); } labObj(c,k,px(i),d.y,1); });
      labAgua(c,X,S,W,Y+H-S,t); labCristal(c,X,Y,W,H); if(T.sel) labObj(c,T.sel,px(cosas.indexOf(T.sel)),94+Math.sin(t*4)*3,1);
      cosas.forEach((k,i)=>{ if(!T.dentro[k]&&T.sel!==k) labObj(c,k,sx(i),374,0.95); c.globalAlpha=T.dentro[k]?0.45:1; labRotulo(c,LAB_OBJ[k].n,sx(i),405,15,'#6d4a26'); labRotulo(c,labPeso(k),sx(i),424,14,'#8a5f34'); c.globalAlpha=1; }); } }); }
function labPeso(k){ const m=LAB_OBJ[k].m; return m>=1000?(m/1000)+(m===1000?' kilo':' kilos'):m+' gramos'; }

/* ---------- un trozo de plastilina y tres formas ---------- */
function maqPlastilina({formas=['pbola','ptorta','pbarco'],texto}){
  const X=170,Y=150,W=420,H=180,S=178, T={plastilina:1,k:null,y:70,v:0,visto:{},mon:0,hundido:0,plof:0};
  const pon=k=>{ Object.assign(T,{k,y:70,v:0,mon:0,hundido:0,plof:0}); T.visto[k]=1; beep(560,0.05); labPie(); }, carga=()=>{ T.mon++; beep(900,0.03); if(100+T.mon*7>160){ T.hundido=1; T.visto.mon=1; setTimeout(()=>beep(170,0.2),250); } labPie(); };
  return labMaquina({ T, get texto(){ return !T.k?texto:T.k!=='pbarco'?`${LAB_OBJ[T.k].n}: se hunde. Es el mismo trozo de plastilina, 100 gramos.`:T.hundido?`¡Glu, glu! Con ${T.mon-1} monedas flotaba. Con ${T.mon} le ha entrado agua.`:T.mon?`${T.mon} ${T.mon===1?'moneda':'monedas'}, y sigue a flote. ¡Mira cuánto ha bajado!`:'¡El barco flota! ¿Cuántas monedas aguantará?'; },
    botones:()=>[{t:'Volver',f:()=>labCierraMaq(false)}].concat(formas.map(k=>({t:(T.visto[k]?'✓ ':'')+LAB_OBJ[k].n,cls:T.k===k?'blue':'',f:()=>pon(k)})),T.k==='pbarco'&&!T.hundido?[{t:'🪙 Una moneda',cls:T.visto.mon?'':'primary',f:carga}]:[],formas.every(k=>T.visto[k])&&T.visto.mon?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c,t,dt){ labFondo(c); labRepisa(c); labRotulo(c,'100 gramos de plastilina',380,34,24);
      if(T.k){ const fl=T.k==='pbarco'&&!T.hundido?Math.min(0.96,(100+T.mon*7)/166):null, y1=labFlotaY(T.k,S,Y+H-4,fl); T.v+=((y1-T.y)*20-T.v*(T.y>S-30?5.5:1))*dt; if(T.v>400) T.v=400; T.y=Math.min(T.y+T.v*dt,Y+H-4-labAlto(T.k)); if(!T.plof&&T.y>S-14){ T.plof=1; beep(230,0.08); }
        const r=T.k==='pbarco'&&!T.hundido?Math.sin(t*1.7)*0.03:T.hundido?0.16:0; c.save(); c.translate(380,T.y); c.rotate(r); c.scale(1.35,1); if(T.k==='pbarco') for(let i=0;i<Math.min(T.mon,24);i++) { c.save(); c.scale(1/1.35,1); labObj(c,'moneda',-39+(i%7)*13,-17-Math.floor(i/7)*6,0.55); c.restore(); } labObj(c,T.k,0,0,1); c.restore(); }
      labAgua(c,X,S,W,Y+H-S,t); labCristal(c,X,Y,W,H);
      if(!T.k) labObj(c,'pbola',380,92,1.2); } }); }

/* ---------- el vaso lleno hasta el borde ---------- */
function maqVaso({cosas,texto}){
  const T={vaso:1,k:null,t:0,ml:0,med:{}}, X=250,Y=128,W=170,H=206, tx=530,ty=140,tw=60,th=190, sx=i=>380+(i-(cosas.length-1)/2)*170, D=2.4;
  const mete=k=>{ Object.assign(T,{k,t:0,ml:0}); beep(560,0.05); labPie(); };
  return labMaquina({ T, get texto(){ return !T.k?texto:T.t<D?'El agua se sale por el pico y cae en el tubo…':`${LAB_OBJ[T.k].n}: ha apartado ${LAB_OBJ[T.k].ml} mililitros de agua.${cosas.every(k=>T.med[k])?'':' Prueba otra cosa.'}`; },
    botones:()=>[{t:'Volver',no:T.k&&T.t<D,f:()=>labCierraMaq(false)}].concat(cosas.map(k=>({t:(T.med[k]?'✓ ':'')+LAB_OBJ[k].n,cls:T.k===k?'blue':T.med[k]?'':'primary',no:T.k&&T.t<D,f:()=>mete(k)})),cosas.every(k=>T.med[k])?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c,t,dt){ labFondo(c); labRepisa(c); const o=T.k&&LAB_OBJ[T.k]; if(T.k&&T.t<D){ T.t+=dt; const u=clamp((T.t-0.5)/(D-0.7),0,1); T.ml=o.ml*(1-(1-u)**2); if(T.t>=D){ T.t=D; T.ml=o.ml; T.med[T.k]=o.ml; beep(760,0.08); labPie(); } }
      const S=Y+22; if(T.k){ const y1=labFlotaY(T.k,S,Y+H-4,o.flota), u=clamp(T.t/1.5,0,1), y=70+(y1-70)*(1-(1-u)**2); labObj(c,T.k,X+W/2,y+(o.flota&&u===1?Math.sin(t*2)*1.5:0),1.25); }
      labAgua(c,X,S,W,Y+H-S,t); labCristal(c,X,Y,W,H); c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=8; c.beginPath(); c.moveTo(X+W,S-2); c.lineTo(X+W+66,S+16); c.stroke();
      const cae=T.k&&T.t>0.5&&T.t<D-0.15; if(cae){ c.strokeStyle='rgba(74,160,226,.85)'; c.lineWidth=7; c.beginPath(); c.moveTo(X+W+2,S-8); c.lineTo(X+W+66,S+8); c.quadraticCurveTo(tx+20,S+14,tx+30,ty+th-10); c.stroke(); }
      const h=th*0.9*T.ml/100; if(h>1) labAgua(c,tx,ty+th-h,tw,h,t); labCristal(c,tx,ty,tw,th); for(let i=0;i<=10;i++){ const y=ty+th-th*0.9*i/10; c.strokeStyle='#4a3b2c'; c.lineWidth=i%5?2:3.4; c.beginPath(); c.moveTo(tx+tw+6,y); c.lineTo(tx+tw+(i%5?14:22),y); c.stroke(); if(i%5===0||i===0) labRotulo(c,String(i*10),tx+tw+40,y,16); } labRotulo(c,'ml',tx+tw+40,ty+4,14,'#8a7660');
      if(T.k) labRotulo(c,(T.t>=D?o.ml:Math.round(T.ml))+' ml',tx+30,ty-26,28,'#2f73c4');
      const M=Object.keys(T.med); M.forEach((k,i)=>{ labRotulo(c,`${LAB_OBJ[k].n}: ${T.med[k]} ml`,118,170+i*34,17); }); if(M.length) labRotulo(c,'Medido',118,138,15,'#8a7660'); } }); }

/* ---------- el huevo y la sal ---------- */
function maqSal({texto}){
  const T={sal:1,n:0,y:0,v:0,g:[]}, X=280,Y=110,W=200,H=222,S=142, N=6;
  return labMaquina({ T, get texto(){ return !T.n?texto:T.n<N-1?`${T.n} ${T.n===1?'cucharada':'cucharadas'} de sal. El huevo sigue en el fondo.`:T.n<N?`${T.n} cucharadas. ¡Se mueve! Casi, casi…`:`¡Flota! Han hecho falta ${N} cucharadas.`; },
    botones:()=>[{t:'Volver',f:()=>labCierraMaq(false)},T.n<N?{t:'🥄 Una cucharada de sal',cls:'primary',f:()=>{ T.n++; beep(620+T.n*40,0.04); for(let i=0;i<26;i++) T.g.push([X+30+Math.random()*(W-60),60-Math.random()*50,60+Math.random()*50]); labPie(); }}:{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}],
    toca(){},
    dibuja(c,t,dt){ labFondo(c); labRepisa(c); const fondo=Y+H-26, y1=T.n>=N?S+16:T.n===N-1?fondo-34:fondo; if(!T.y) T.y=fondo; T.v+=((y1-T.y)*7-T.v*3)*dt; T.y+=T.v*dt; c.save(); labObj(c,'huevo',X+W/2,T.y,1.35,T.n>=N-1?Math.sin(t*1.5)*0.15:1.2); c.restore();
      labAgua(c,X,S,W,Y+H-S,t); c.fillStyle='#fff'; T.g=T.g.filter(g=>{ g[1]+=g[2]*dt*(g[1]>S?0.8:3); c.globalAlpha=g[1]>S?Math.max(0,1-(g[1]-S)/170):1; c.fillRect(g[0],g[1],3,3); return g[1]<Y+H-8; }); c.globalAlpha=0.12*T.n/N*2.2; c.fillRect(X,S,W,Y+H-S); c.globalAlpha=1; labCristal(c,X,Y,W,H);
      labRotulo(c,T.n?`Agua con sal: ${T.n} 🥄`:'Agua del grifo',380,70,22); } }); }

/* ---------- las marcas de los barcos de verdad ---------- */
function maqMarcas({texto}){
  const T={marcas:1,m:null,y:300,visto:{}}, L={TF:150,F:172,T:194,S:216,W:238,WNA:260}, M={rio:{n:'🏞️ En el río',y:L.F,s:'En el río, el agua llega hasta la «F», la marca del agua dulce.'},mar:{n:'🌊 En el mar',y:L.S,s:'El mismo barco con la misma carga entra en el mar y sube: ahora el agua llega a la «S».'},mas:{n:'📦 Cargar de más',y:104,s:'¡Demasiada carga! Las marcas se han quedado bajo el agua. Así no puede salir del puerto.'}};
  return labMaquina({ T, get texto(){ return T.m?M[T.m].s:texto; },
    botones:()=>Object.keys(M).map(k=>({t:(T.visto[k]?'✓ ':'')+M[k].n,cls:T.m===k?'blue':T.visto[k]?'':'primary',f:()=>{ T.m=k; T.visto[k]=1; beep(k==='mas'?220:520,0.07); labPie(); }})).concat(Object.keys(M).every(k=>T.visto[k])?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c,t,dt){ const y1=T.m?M[T.m].y:300; T.y+=(y1-T.y)*Math.min(1,dt*2.2); const b=Math.sin(t*1.4)*2; const g=c.createLinearGradient(0,0,0,LAB_H); g.addColorStop(0,'#bfe6fb'); g.addColorStop(1,'#e8f7ff'); c.fillStyle=g; c.fillRect(0,0,LAB_W,LAB_H);
      c.fillStyle='#33415f'; c.beginPath(); c.moveTo(0,44); c.lineTo(LAB_W,44); c.lineTo(LAB_W,216); c.lineTo(0,216); c.fill(); c.fillStyle='#b8433b'; c.fillRect(0,216,LAB_W,240); c.strokeStyle='rgba(255,255,255,.10)'; c.lineWidth=2; for(let x=40;x<LAB_W;x+=120){ c.beginPath(); c.moveTo(x,44); c.lineTo(x,440); c.stroke(); } c.fillStyle='#fffaf1'; c.fillRect(0,36,LAB_W,10);
      c.strokeStyle='#fff'; c.lineWidth=7; c.beginPath(); c.arc(250,L.S,44,0,7); c.stroke(); c.beginPath(); c.moveTo(178,L.S); c.lineTo(322,L.S); c.stroke();
      c.lineWidth=6; c.beginPath(); c.moveTo(450,L.TF-3); c.lineTo(450,L.WNA+3); c.stroke(); for(const k in L){ const iz=k==='TF'||k==='F'; c.beginPath(); c.moveTo(450,L[k]); c.lineTo(450+(iz?-56:56),L[k]); c.stroke(); labRotulo(c,k,450+(iz?-82:k==='WNA'?96:78),L[k],21,'#fff'); }
      labAgua(c,0,T.y+b,LAB_W,LAB_H-T.y,t); labRotulo(c,'F: agua dulce  ·  S: mar en verano  ·  W: mar en invierno',380,420,17,'#fff'); if(T.m==='mas') labRotulo(c,'⚠️ PELIGRO',380,76,30,'#ffd36b'); } }); }
