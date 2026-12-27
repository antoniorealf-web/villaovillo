"use strict";
/* =========================================================
   LAS MÁQUINAS DE LA HIGIENE 🧼 (caso de Florence Nightingale; ficha: guia/laboratorio.md). Se abren como las de laboratorio-maquinas.js.
   - maqHuella: con la linterna se ve por dónde ha pasado la purpurina.  - maqManos: la mano con puntos brillantes y tres formas de lavarla.
   - maqFichas: ordenar fichas de ejemplo por causa.  - maqRosa: el diagrama de 1858 con los datos de verdad, mes a mes.
   - maqCamas: el hospital de Ginebra, 100 camas antes y después.  - maqEje: la gráfica de Hilo, que engaña por dónde empieza.
   Números: maqRosa, los de Nightingale (HistData); maqCamas, Pittet y otros, The Lancet, 2000 (16,9 % en 1994 y 9,9 % en 1998). Los puntos de la mano son del juego.
   ========================================================= */
const LAB_ROSA=[['abril de 1854',1,0,5],['mayo de 1854',12,0,9],['junio de 1854',11,0,6],['julio de 1854',359,0,23],['agosto de 1854',828,1,30],['septiembre de 1854',788,81,70],['octubre de 1854',503,132,128],['noviembre de 1854',844,287,106],['diciembre de 1854',1725,114,131],['enero de 1855',2761,83,324],['febrero de 1855',2120,42,361],['marzo de 1855',1205,32,172],
  ['abril de 1855',477,48,57],['mayo de 1855',508,49,37],['junio de 1855',802,209,31],['julio de 1855',382,134,33],['agosto de 1855',483,164,25],['septiembre de 1855',189,276,20],['octubre de 1855',128,53,18],['noviembre de 1855',178,33,32],['diciembre de 1855',91,18,28],['enero de 1856',42,2,48],['febrero de 1856',24,0,19],['marzo de 1856',15,0,35]]; // mes, enfermedad, heridas, otras causas
const LAB_CAUSA=[['Enfermedad','#6fa8dc'],['Heridas','#e07a6a'],['Otras','#8d8578']];
function labBrillo(c,x,y,r,t,i){ const a=0.75+0.25*Math.sin(t*5+i*1.7); c.save(); c.translate(x,y); c.globalAlpha=a; c.fillStyle='#39d98a'; c.beginPath(); for(let k=0;k<8;k++){ const q=k*Math.PI/4, R=k%2?r*0.45:r; c.lineTo(Math.cos(q)*R,Math.sin(q)*R); } c.closePath(); c.fill(); c.restore(); }
const labMil=n=>n>=1000?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):String(n);

/* ---------- la linterna y la purpurina ---------- */
const LAB_RASTRO={ pomo:{n:'El pomo',p:1,d(c){ roundRect(c,-34,-46,68,92,8); c.fillStyle='#a8713c'; c.fill(); c.stroke(); labBola(c,13,'#ffe08a','#c9962a'); c.stroke(); }}, taza:{n:'La taza',p:1,d(c){ c.lineWidth=7; c.strokeStyle='#e4574f'; c.beginPath(); c.arc(30,2,14,-1.3,1.3); c.stroke(); c.lineWidth=2; c.strokeStyle='rgba(74,59,44,.45)'; roundRect(c,-30,-26,58,56,10); c.fillStyle='#e4574f'; c.fill(); c.stroke(); }},
  libro:{n:'Un libro cerrado',p:0,d(c){ roundRect(c,-30,-38,60,76,6); c.fillStyle='#4a8fdc'; c.fill(); c.stroke(); c.fillStyle='#fffaf1'; c.fillRect(-14,-24,34,14); }}, grifo:{n:'El grifo',p:1,d(c){ c.strokeStyle='#8a94a3'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(-26,34); c.lineTo(-26,-10); c.quadraticCurveTo(-26,-32,0,-32); c.quadraticCurveTo(24,-32,24,-8); c.stroke(); c.lineWidth=9; c.beginPath(); c.moveTo(-42,-32); c.lineTo(-12,-40); c.stroke(); }},
  nariz:{n:'La nariz de Teo',p:1,d(c){ c.save(); c.beginPath(); c.arc(0,0,42,0,7); c.fillStyle='#8fbf6a'; c.fill(); c.stroke(); for(const q of [-15,15]){ c.fillStyle='#3a2a20'; c.beginPath(); c.ellipse(q,-8,4.5,6,0,0,7); c.fill(); } c.strokeStyle='#4a6a34'; c.lineWidth=3; c.beginPath(); c.arc(0,10,13,0.3,2.8); c.stroke(); c.fillStyle='#4a6a34'; for(const q of [-4,4]){ c.beginPath(); c.arc(q,5,1.8,0,7); c.fill(); } c.restore(); }}, techo:{n:'La lámpara del techo',p:0,d(c){ c.lineWidth=4; c.beginPath(); c.moveTo(0,-46); c.lineTo(0,-20); c.stroke(); c.lineWidth=2; c.beginPath(); c.moveTo(-16,-22); c.lineTo(16,-22); c.lineTo(38,18); c.lineTo(-38,18); c.closePath(); c.fillStyle='#f2b632'; c.fill(); c.stroke(); }} };
function maqHuella({cosas=Object.keys(LAB_RASTRO),texto}){
  const T={huella:1,cosas,ve:{},sel:null}, N=cosas.length, col=N>4?3:2, sx=i=>380+((i%col)-(col-1)/2)*(col===3?210:250), sy=i=>128+Math.floor(i/col)*190; T.xy=cosas.map((k,i)=>[sx(i),sy(i)]);
  return labMaquina({ T, get texto(){ const k=T.sel, n=Object.keys(T.ve).length; return !k?texto:`${LAB_RASTRO[k].n}: ${LAB_RASTRO[k].p?'¡hay purpurina!':'está limpio.'}${n<N?'':` La purpurina ha llegado a ${cosas.filter(k=>LAB_RASTRO[k].p).length} sitios.`}`; },
    botones:()=>[{t:'Volver',f:()=>labCierraMaq(false)}].concat(Object.keys(T.ve).length===N?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(x,y){ const i=cosas.findIndex((k,i)=>Math.abs(x-sx(i))<90&&Math.abs(y-sy(i))<80); if(i<0) return; T.sel=cosas[i]; T.ve[cosas[i]]=1; beep(LAB_RASTRO[cosas[i]].p?880:420,0.06); labPie(); },
    dibuja(c,t){ c.fillStyle='#27304f'; c.fillRect(0,0,LAB_W,LAB_H); labRotulo(c,'🔦 Toca las cosas para alumbrarlas',380,30,20,'#ffe9a8');
      cosas.forEach((k,i)=>{ const o=LAB_RASTRO[k], X=sx(i), Y=sy(i), v=T.ve[k]; if(T.sel===k){ const g=c.createRadialGradient(X,Y,10,X,Y,98); g.addColorStop(0,'rgba(255,240,180,.75)'); g.addColorStop(1,'rgba(255,240,180,0)'); c.fillStyle=g; c.beginPath(); c.arc(X,Y,98,0,7); c.fill(); }
        c.save(); c.translate(X,Y); c.globalAlpha=v?1:0.45; c.lineJoin='round'; c.lineWidth=2; c.strokeStyle='rgba(74,59,44,.45)'; o.d(c); c.restore(); if(v&&o.p) for(let j=0;j<11;j++) labBrillo(c,X+Math.cos(j*2.4)*(6+j*2.6),Y+Math.sin(j*2.4)*(5+j*2.7),6.5,t,j);
        labRotulo(c,(v?(o.p?'✨ ':'✓ '):'')+o.n,X,Y+74,17,v?'#fff':'#aab3d6'); }); } }); }

/* ---------- tres formas de lavarse las manos ---------- */
const LAB_LAVA=[{t:'💧 Solo agua',n:'Solo con agua',q:26},{t:'🧼 Jabón, 5 segundos',n:'Con jabón y mucha prisa',q:14},{t:'🧼 Jabón, 40 segundos',n:'Con jabón, 40 segundos y por todas partes',q:1}];
const LAB_PUNTOS=(()=>{ const P=[]; // 40 puntos: los primeros son los que cuesta más quitar (pulgar, puntas y entre los dedos)
  const pon=(x,y)=>P.push([x,y]); pon(268,196); [[262,214],[276,180],[324,66],[376,46],[428,58],[474,96],[330,84],[382,62],[422,76],[468,112],[290,224],[272,232],[350,152]].forEach(a=>pon(...a)); [[402,150],[448,164],[340,118],[384,104],[424,112],[462,138],[318,250],[296,246],[334,172],[388,132],[440,186],[414,176]].forEach(a=>pon(...a));
  [[346,206],[376,196],[406,206],[436,214],[340,238],[372,232],[404,240],[434,246],[352,268],[384,270],[416,274],[362,300],[398,304],[380,166]].forEach(a=>pon(...a)); return P; })();
function labMano(c){ c.lineCap='round'; c.lineJoin='round'; const D=[[330,190,324,76],[374,182,377,56],[416,186,426,68],[452,204,472,106],[322,262,268,198]]; for(const [k,w] of [['rgba(74,59,44,.45)',45],['#f3c9a0',40]]){ c.strokeStyle=k; c.fillStyle=k; for(const [a,b,x,y] of D){ c.lineWidth=w-(x>460?5:0); c.beginPath(); c.moveTo(a,b); c.lineTo(x,y); c.stroke(); } const e=(w-40)/2; roundRect(c,308-e,178-e,166+2*e,148+2*e,46); c.fill(); roundRect(c,340-e,300-e,100+2*e,150,20); c.fill(); }
  c.strokeStyle='rgba(180,110,70,.45)'; c.lineWidth=3; c.beginPath(); c.moveTo(330,236); c.quadraticCurveTo(378,212,440,226); c.moveTo(338,262); c.quadraticCurveTo(380,252,424,284); c.stroke(); }
function maqManos({modos=[0,1,2],texto}){
  const T={manos:1,k:null,t:0,ve:{}}, D=2.6, lava=k=>{ Object.assign(T,{k,t:0}); beep(560,0.05); labPie(); }, fin=()=>T.k!=null&&T.t>=D;
  return labMaquina({ T, get texto(){ return T.k==null?texto:!fin()?`${LAB_LAVA[T.k].n}…`:`${LAB_LAVA[T.k].n}: ${LAB_LAVA[T.k].q===1?'queda 1 punto':`quedan ${LAB_LAVA[T.k].q} puntos`} de 40.${modos.every(k=>T.ve[k])?'':' Mánchate otra vez y prueba otra forma.'}`; },
    botones:()=>[{t:'Volver',no:T.k!=null&&!fin(),f:()=>labCierraMaq(false)}].concat(modos.map(k=>({t:(T.ve[k]?'✓ ':'')+LAB_LAVA[k].t,cls:T.k===k?'blue':T.ve[k]?'':'primary',no:T.k!=null&&!fin(),f:()=>lava(k)})),modos.every(k=>T.ve[k])&&fin()?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c,t,dt){ labFondo(c); const L=LAB_LAVA[T.k]; if(L&&T.t<D){ T.t+=dt; if(T.t>=D){ T.ve[T.k]=L.q; beep(760,0.08); labPie(); } } const u=L?clamp((T.t-0.3)/(D-0.6),0,1):0, n=L?Math.round(40-(40-L.q)*u):40;
      labMano(c); for(let i=0;i<n;i++) labBrillo(c,...LAB_PUNTOS[i],8,t,i);
      if(L&&T.t<D){ c.fillStyle='rgba(95,184,232,.75)'; for(let i=0;i<16;i++){ const y=((t*260+i*61)%460); c.fillRect(300+(i*37)%190,y,4,18); } if(T.k){ for(let i=0;i<26;i++){ c.globalAlpha=0.8; c.fillStyle='#fff'; c.beginPath(); c.arc(290+(i*53)%210+Math.sin(t*6+i)*9,70+(i*71)%260+Math.cos(t*5+i)*9,8+(i%4)*3,0,7); c.fill(); } c.globalAlpha=1; } }
      labRotulo(c,'✨ '+n,120,96,40,'#1f9a5c'); labRotulo(c,'puntos',120,132,17,'#4f7a66'); modos.forEach((k,i)=>{ if(T.ve[k]===undefined) return; const y=200+i*56; labRotulo(c,LAB_LAVA[k].t.slice(3),620,y,17); roundRect(c,540,y+14,160,14,7); c.fillStyle='rgba(255,255,255,.7)'; c.fill(); roundRect(c,540,y+14,Math.max(8,160*T.ve[k]/40),14,7); c.fillStyle='#39d98a'; c.fill(); labRotulo(c,String(T.ve[k]),722,y+21,18); }); if(Object.keys(T.ve).length) labRotulo(c,'Lo que queda',620,164,15,'#5c8a7a'); } }); }

/* ---------- ordenar fichas ---------- */
const LAB_FICHAS=[['Fiebre muy alta. Le empezó en el hospital.',0],['Una bala en el brazo.',1],['Le dolía la tripa por el agua sucia.',0],['Se cayó de un caballo.',2],['Tos y fiebre. Dormía entre otros enfermos.',0],['Fiebre. Bebió agua de un pozo sucio.',0],['Un corte en la batalla.',1],['Tripa y fiebre. La sala olía muy mal.',0]];
function maqFichas({n=8,texto,grupos=[0,1,2]}){
  const F=LAB_FICHAS.filter(f=>grupos.includes(f[1])).slice(0,n), T={fichas:1,i:0,m:[0,0,0],mal:0,buena:F[0][1]}, gx=j=>380+(j-(grupos.length-1)/2)*200;
  const di=g=>{ if(T.i>=F.length) return; if(F[T.i][1]!==g){ T.mal=1; beep(240,0.09); return labPie(); } T.mal=0; T.m[g]++; T.i++; T.buena=(F[T.i]||[])[1]; beep(700+T.i*30,0.05); labPie(); };
  return labMaquina({ T, get texto(){ return T.i>=F.length?`Ordenadas las ${F.length}. ¿Qué montón es más alto?`:T.mal?'¿Seguro? Vuelve a leer la ficha.':T.i?`Ficha ${T.i+1} de ${F.length}. ¿En qué montón va?`:texto; },
    botones:()=>T.i<F.length?[{t:'Volver',f:()=>labCierraMaq(false)}].concat(grupos.map(g=>({t:LAB_CAUSA[g][0],cls:'primary',f:()=>di(g)}))):[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}],
    toca(x,y){ if(y<170) return; const g=grupos.find((g,j)=>Math.abs(x-gx(j))<90); if(g!==undefined) di(g); },
    dibuja(c,t){ labFondo(c); labRepisa(c); grupos.forEach((g,j)=>{ for(let i=0;i<T.m[g];i++){ roundRect(c,gx(j)-52,330-(i+1)*25,104,22,5); c.fillStyle=LAB_CAUSA[g][1]; c.fill(); c.strokeStyle='rgba(74,59,44,.4)'; c.lineWidth=2; c.stroke(); } labRotulo(c,LAB_CAUSA[g][0],gx(j),372,21,'#6d4a26'); labRotulo(c,String(T.m[g]),gx(j),404,24); });
      if(T.i<F.length){ const s=T.mal?Math.sin(t*40)*3:0; c.save(); c.translate(380+s,92); c.rotate(-0.012); roundRect(c,-290,-46,580,92,12); c.fillStyle='#fffaf1'; c.fill(); c.strokeStyle='#c9b48e'; c.lineWidth=3; c.stroke(); c.restore(); labRotulo(c,F[T.i][0],380+s,94,24); } } }); }

/* ---------- la rosa de Florence, con sus números ---------- */
function maqRosa({texto,pide=[9,21],peque}){
  const T={rosa:1,m:null,ve:{},pide}, C=[[238,196],[596,226]], K=172/Math.sqrt(2761), r=n=>K*Math.sqrt(n), ang=i=>Math.PI+(i%12)*Math.PI/6;
  T.toca=i=>{ T.m=i; T.ve[i]=1; beep(560,0.05); labPie(); };
  return labMaquina({ T, get texto(){ const m=LAB_ROSA[T.m]; if(!m) return texto; const f=pide.filter(i=>!T.ve[i]).map(i=>LAB_ROSA[i][0]); return peque?`${m[0][0].toUpperCase()+m[0].slice(1)}: ${labMil(m[1])} por enfermedad y ${labMil(m[2])} por heridas.`:`${m[0][0].toUpperCase()+m[0].slice(1)}. Enfermedad: ${labMil(m[1])}. Heridas: ${labMil(m[2])}. Otras: ${labMil(m[3])}.${f.length?` Busca ${f.join(' y ')}.`:''}`; },
    botones:()=>[{t:'Volver',f:()=>labCierraMaq(false)}].concat(pide.every(i=>T.ve[i])?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(x,y){ const s=x<430?0:1, [a,b]=C[s]; if(Math.hypot(x-a,y-b)>205) return; const q=(Math.atan2(y-b,x-a)+Math.PI*3)%(Math.PI*2); T.toca(s*12+Math.floor((q+1e-6)/(Math.PI/6))%12); },
    dibuja(c){ c.fillStyle='#f8efd9'; c.fillRect(0,0,LAB_W,LAB_H);
      LAB_ROSA.forEach((m,i)=>{ const [x,y]=C[i<12?0:1], a=ang(i), b=a+Math.PI/6, p=(n,k)=>{ c.beginPath(); c.moveTo(x,y); c.arc(x,y,Math.max(3,r(n)),a,b); c.closePath(); c.fillStyle=k; c.fill(); c.strokeStyle='rgba(74,59,44,.5)'; c.lineWidth=1.3; c.stroke(); };
        [[m[1],LAB_CAUSA[0][1]],[m[2],LAB_CAUSA[1][1]],[m[3],LAB_CAUSA[2][1]]].sort((p,q)=>q[0]-p[0]).forEach(q=>p(...q)); if(T.m===i){ c.beginPath(); c.moveTo(x,y); c.arc(x,y,Math.max(16,r(m[1])),a,b); c.closePath(); c.strokeStyle='#2c2018'; c.lineWidth=4; c.stroke(); }
        const R=Math.max(r(Math.max(m[1],m[2]))+15,i<12?62:78), k=(a+b)/2; labRotulo(c,'EFMAMJJASOND'[(i+3)%12],x+Math.cos(k)*R,y+Math.sin(k)*R,14,pide.includes(i)?'#c0392b':'#7a6a52'); });
      labRotulo(c,'Primer año',84,30,20); labRotulo(c,'abril 1854 – marzo 1855',112,54,14,'#7a6a52'); labRotulo(c,'Segundo año',596,82,20); labRotulo(c,'abril 1855 – marzo 1856',596,106,14,'#7a6a52');
      LAB_CAUSA.forEach(([n,k],i)=>{ const x=[404,536,634][i]; c.fillStyle=k; roundRect(c,x,404,18,18,4); c.fill(); c.textAlign='left'; c.font="700 16px 'Baloo 2',sans-serif"; c.fillStyle='#4a3b2c'; c.fillText(n,x+24,414); }); } }); }

/* ---------- cien camas en Ginebra ---------- */
function maqCamas({texto}){
  const T={camas:1,k:null,ve:{}}, A=[['1994',17],['1998',10]];
  return labMaquina({ T, get texto(){ return T.k==null?texto:`${A[T.k][0]}, ${T.k?'después de la campaña':'antes de la campaña'}: ${A[T.k][1]} de cada 100 enfermos tenían una infección cogida en el hospital.`; },
    botones:()=>[{t:'Volver',f:()=>labCierraMaq(false)}].concat(A.map((a,k)=>({t:(T.ve[k]?'✓ ':'')+(k?'🧴 1998: después':'📅 1994: antes'),cls:T.k===k?'blue':T.ve[k]?'':'primary',f:()=>{ T.k=k; T.ve[k]=1; beep(520+k*160,0.06); labPie(); }})),T.ve[0]&&T.ve[1]?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c){ labFondo(c); labRotulo(c,'Hospital de Ginebra (Suiza)',380,30,23); for(let i=0;i<100;i++){ const x=128+(i%20)*26.5, y=78+Math.floor(i/20)*56, m=T.k!=null&&(i*37+11)%100<A[T.k][1]; roundRect(c,x-10,y-16,21,34,4); c.fillStyle='#fffaf1'; c.fill(); c.strokeStyle='rgba(74,59,44,.4)'; c.lineWidth=1.5; c.stroke(); roundRect(c,x-9,y-2,19,19,3); c.fillStyle=m?'#e07a6a':'#8fd0c0'; c.fill(); c.beginPath(); c.arc(x+0.5,y-8,5,0,7); c.fillStyle='#f3c9a0'; c.fill(); }
      if(T.k!=null) labRotulo(c,`${A[T.k][1]} de cada 100`,380,382,34,'#b8432f'); labRotulo(c,'Rojo: con una infección cogida allí',380,418,15,'#5c8a7a'); } }); }

/* ---------- la gráfica tramposa ---------- */
function maqEje({texto}){
  const T={eje:1,b:49,y:49,ve:{}}, V=[['Enero',50],['Febrero',52]], O=[49,40,0];
  return labMaquina({ T, get texto(){ return !Object.keys(T.ve).length?texto:T.b===0?'Empezando en 0, las dos barras son casi iguales: 50 y 52. ¡Solo hay 2 botes más!':T.b===40?'Empezando en 40, febrero parece un poco mayor.':'Empezando en 49, febrero parece el triple. Los números no han cambiado.'; },
    botones:()=>[{t:'Volver',f:()=>labCierraMaq(false)}].concat(O.map(b=>({t:`Empezar en ${b}`,cls:T.b===b?'blue':T.ve[b]?'':'primary',f:()=>{ T.b=b; T.ve[b]=1; beep(480+b*4,0.05); labPie(); }})),T.ve[0]?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c,t,dt){ T.y+=(T.b-T.y)*Math.min(1,dt*6); labFondo(c); roundRect(c,150,48,460,336,16); c.fillStyle='#fffaf1'; c.fill(); labRotulo(c,'Botes de jabón gastados',380,76,22); const y0=334, H=214, tope=53, al=v=>H*(v-T.y)/(tope-T.y);
      c.strokeStyle='#4a3b2c'; c.lineWidth=3; c.beginPath(); c.moveTo(226,108); c.lineTo(226,y0); c.lineTo(580,y0); c.stroke(); labRotulo(c,String(Math.round(T.y)),200,y0,20,'#c0392b'); for(const v of [10,20,30,40,50]) if(v>T.y+1){ c.strokeStyle='rgba(74,59,44,.18)'; c.lineWidth=2; c.beginPath(); c.moveTo(228,y0-al(v)); c.lineTo(580,y0-al(v)); c.stroke(); labRotulo(c,String(v),200,y0-al(v),16); }
      V.forEach(([n,v],i)=>{ const h=Math.max(2,al(v)), x=270+i*160; roundRect(c,x,y0-h,96,h,6); c.fillStyle=i?'#e07a6a':'#6fa8dc'; c.fill(); labRotulo(c,String(v),x+48,y0-h-14,22); labRotulo(c,n,x+48,y0+24,19); }); } }); }
