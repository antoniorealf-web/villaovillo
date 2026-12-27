"use strict";
/* =========================================================
   LAS MÁQUINAS DEL LABORATORIO ⚖️ (ficha: guia/laboratorio.md)
   Se abren encima de la sala, en el mismo lienzo de 760×440, y los botones salen en el pie (#lab-pie).
   labMaquina({texto, botones, dibuja(c,t,dt), toca(x,y), mueve(x,y)}) → promesa; se cierra con labCierraMaq(valor).
   - maqBalanza: comparar pesos.  - maqTubo: soltar dos cosas, con aire o sin él (manivela).
   - maqMundos: cronometrar una caída de 5 m en tres mundos.  - maqLuna: el vídeo de la prueba de 1971 (o un dibujo si no carga).
   Los tiempos de maqMundos son reales (t=√(2h/g)); los del tubo van algo más lentos para poder mirarlos.
   ========================================================= */
const LAB_OBJ={ // m: gramos (para la balanza) · vt: lo deprisa que puede bajar como mucho cuando hay aire · bal: se balancea
  folio:{n:'Folio',m:5,vt:0.42,bal:1}, folio2:{n:'Otro folio',m:5,vt:0.42,bal:1}, arrugado:{n:'Folio arrugado',m:5,vt:2.4}, martillo:{n:'Martillo',m:500,vt:9}, pluma:{n:'Pluma',m:1,vt:0.34,bal:1},
  manzana:{n:'Manzana',m:150,vt:7}, libro:{n:'Libro',m:400,vt:5}, cromo:{n:'Cromo',m:2,vt:0.5,bal:1}, goma:{n:'Goma',m:20,vt:6}, metal:{n:'Bola de metal',m:300,vt:9}, madera:{n:'Bola de madera',m:30,vt:7} };
function labBola(c,r,a,b){ const g=c.createRadialGradient(-r*0.35,-r*0.4,r*0.1,0,0,r); g.addColorStop(0,a); g.addColorStop(1,b); c.fillStyle=g; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); }
/* dibuja un objeto con el centro en x,y (unos 60 de alto) */
function labObj(c,k,x,y,s=1,rot=0){ c.save(); c.translate(x,y); c.rotate(rot); c.scale(s,s); c.lineJoin='round'; c.lineWidth=2; c.strokeStyle='rgba(74,59,44,.45)';
  const R=(x,y,w,h,r,f)=>{ roundRect(c,x,y,w,h,r); c.fillStyle=f; c.fill(); c.stroke(); };
  if(k==='folio'||k==='folio2'){ R(-26,-7,52,14,3,'#ffffff'); c.strokeStyle='#b9cfe6'; c.lineWidth=1.6; for(const i of [-3,1]){ c.beginPath(); c.moveTo(-19,i); c.lineTo(19,i); c.stroke(); } }
  else if(k==='arrugado'){ c.beginPath(); [[-14,-6],[-7,-15],[4,-13],[14,-9],[13,3],[15,10],[4,14],[-6,12],[-15,7],[-12,0]].forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.closePath(); c.fillStyle='#fbfbf6'; c.fill(); c.stroke(); c.strokeStyle='#cfd3d8'; c.beginPath(); c.moveTo(-7,-15); c.lineTo(-1,-2); c.lineTo(13,3); c.moveTo(-1,-2); c.lineTo(-6,12); c.moveTo(-1,-2); c.lineTo(-12,0); c.stroke(); }
  else if(k==='martillo'){ R(-4,-14,8,44,4,'#c08a58'); R(-20,-28,40,17,5,'#8a94a3'); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(-15,-25,30,3); }
  else if(k==='pluma'){ c.beginPath(); c.moveTo(0,-30); c.quadraticCurveTo(15,-12,6,16); c.lineTo(0,20); c.quadraticCurveTo(-15,-6,0,-30); c.fillStyle='#fff1d2'; c.fill(); c.stroke(); c.strokeStyle='#c08a58'; c.beginPath(); c.moveTo(0,-26); c.lineTo(0,30); c.stroke(); }
  else if(k==='manzana'){ labBola(c,18,'#ff8d7c','#d23b36'); c.strokeStyle='#7a4f2c'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-15); c.lineTo(3,-24); c.stroke(); c.fillStyle='#6bb35a'; c.beginPath(); c.ellipse(10,-22,8,4,-0.4,0,7); c.fill(); }
  else if(k==='libro'){ R(-24,-10,48,20,4,'#4a8fdc'); c.fillStyle='#fffaf1'; c.fillRect(-20,2,42,5); }
  else if(k==='cromo'){ R(-13,-17,26,34,4,'#f4c430'); c.fillStyle='#fffaf1'; c.fillRect(-9,-12,18,16); c.fillStyle='#e4574f'; c.beginPath(); c.arc(0,-4,5,0,7); c.fill(); }
  else if(k==='goma'){ R(-15,-9,30,18,5,'#ffb0be'); c.fillStyle='#4a8fdc'; c.fillRect(1,-8,13,16); }
  else if(k==='metal') labBola(c,17,'#f1f5fa','#7d8896');
  else if(k==='madera'){ labBola(c,17,'#e8bd86','#a8713c'); c.strokeStyle='rgba(120,75,35,.5)'; c.lineWidth=1.5; for(const r of [6,11]){ c.beginPath(); c.ellipse(2,1,r,r*0.6,0.5,0,7); c.stroke(); } }
  else if(LAB_DIB[k]) LAB_DIB[k](c); // las cosas del agua: laboratorio-agua.js
  c.restore(); }

/* ---------- abrir y cerrar ---------- */
function labMaquina(M){ return new Promise(ok=>{ LS.maq=Object.assign(M,{ok,t0:performance.now()}); labPie(); }); }
function labCierraMaq(v){ const M=LS.maq; if(!M) return; LS.maq=null; labPie(); M.ok(v); }
function labFondo(c){ const g=c.createLinearGradient(0,0,0,LAB_H); g.addColorStop(0,'#dff1ea'); g.addColorStop(1,'#bfe0d5'); c.fillStyle=g; c.fillRect(0,0,LAB_W,LAB_H); c.strokeStyle='rgba(72,179,164,.16)'; c.lineWidth=2; for(let y=0;y<9;y++) for(let x=-1;x<9;x++){ c.strokeRect(x*96+(y%2)*48,y*44,96,44); } }
function labRotulo(c,t,x,y,s=20,k='#4a3b2c'){ c.font=`700 ${s}px 'Baloo 2',sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=k; c.fillText(t,x,y); }

/* ---------- la balanza ---------- */
function maqBalanza({obj,fijo,texto,meta}){ // obj: lo que hay en la mesa · fijo: [a,b] ya puestos (solo mirar) · meta(a,b): ¿son estas?
  const B={a:null,b:null,ang:0}; if(fijo) setTimeout(()=>{ B.a=fijo[0]; setTimeout(()=>{ B.b=fijo[1]; beep(600,0.05); labPie(); },900); beep(500,0.05); },500);
  const sitio=i=>[380+(i-(obj.length-1)/2)*Math.min(112,640/obj.length),386], plato=l=>{ const s=l==='a'?-1:1, x=380+s*170*Math.cos(B.ang), y=118+s*170*Math.sin(B.ang); return [x,y+118]; };
  return labMaquina({ texto,
    botones:()=>fijo?[{t:'Ya lo he visto',cls:'primary',no:!B.b,f:()=>labCierraMaq(true)}]:[{t:'Volver',f:()=>labCierraMaq(false)},{t:'¡Estas dos!',cls:'primary',no:!(B.a&&B.b),f:()=>{ if(meta(B.a,B.b)){ beep(880,0.09); labCierraMaq([B.a,B.b]); } else { beep(240,0.12); LS.maq.texto='La balanza se inclina: una pesa más que la otra. Toca un plato para vaciarlo y prueba otra cosa.'; labPie(); } }}],
    toca(x,y){ if(fijo) return; for(const l of ['a','b']){ const [px,py]=plato(l); if(B[l]&&Math.abs(x-px)<75&&y>py-70&&y<py+30){ B[l]=null; beep(420,0.05); labPie(); return; } }
      const i=obj.findIndex((k,i)=>{ const [ox,oy]=sitio(i); return Math.abs(x-ox)<52&&Math.abs(y-oy)<52; }), k=obj[i]; if(i<0||B.a===k||B.b===k) return; const l=!B.a?'a':!B.b?'b':null; if(!l){ toast('Los dos platos están llenos. Toca uno para vaciarlo.'); return; } B[l]=k; beep(560,0.05); labPie(); },
    dibuja(c,t,dt){ labFondo(c); c.fillStyle='#e9c48f'; c.fillRect(0,330,LAB_W,110); c.fillStyle='#d8ae74'; c.fillRect(0,330,LAB_W,8);
      const m=k=>k?LAB_OBJ[k].m:0, d=m(B.b)-m(B.a), quiere=d?Math.sign(d)*Math.min(0.24,0.07+Math.abs(d)/900):0; B.ang+=(quiere-B.ang)*Math.min(1,dt*3.4);
      c.lineCap='round'; roundRect(c,300,312,160,24,12); c.fillStyle='#8a94a3'; c.fill(); c.fillRect(373,110,14,210);
      c.strokeStyle='#8a94a3'; c.lineWidth=12; const ex=170*Math.cos(B.ang), ey=170*Math.sin(B.ang); c.beginPath(); c.moveTo(380-ex,118-ey); c.lineTo(380+ex,118+ey); c.stroke(); c.fillStyle='#f2b632'; c.beginPath(); c.arc(380,118,15,0,7); c.fill();
      for(const l of ['a','b']){ const [x,y]=plato(l); c.strokeStyle='#c99a2c'; c.lineWidth=3; c.beginPath(); c.moveTo(x-56,y); c.lineTo(x,y-118); c.lineTo(x+56,y); c.stroke(); if(B[l]) labObj(c,B[l],x,y-(['folio','folio2','goma','libro'].includes(B[l])?10:['martillo','pluma'].includes(B[l])?32:18),1.15);
        c.beginPath(); c.moveTo(x-64,y); c.quadraticCurveTo(x,y+38,x+64,y); c.closePath(); c.fillStyle='#f2b632'; c.fill(); }
      if(B.a&&B.b&&Math.abs(B.ang-quiere)<0.01) labRotulo(c,d?'No pesan igual':'¡Pesan igual!',380,48,28,d?'#c0443d':'#3c8546');
      if(!fijo) obj.forEach((k,i)=>{ const [x,y]=sitio(i), u=B.a===k||B.b===k; c.globalAlpha=u?0.22:1; labObj(c,k,x,y-8,1.05); c.globalAlpha=1; labRotulo(c,LAB_OBJ[k].n,x,y+38,14,'#6d4a26'); });
      else labRotulo(c,`${LAB_OBJ[fijo[0]].n}  ·  ${LAB_OBJ[fijo[1]].n}`,380,388,22,'#6d4a26'); } }); }

/* ---------- el tubo de Nela ---------- */
const LAB_G=1.5; // el tubo mide 1; sin aire tarda algo más de un segundo
function maqTubo({a,b,texto,fases=['aire'],min=1,libre}){ // fases: 'aire', 'sin' (hay que sacar el aire con la manivela) · min: caídas en cada fase
  const T={o:[a,b],f:0,aire:1,cae:false,y:[0,0],v:[0,0],fin:[0,0],t:0,n:0,man:0,ang:null,res:null,quiet:0}, x0=[270,440], yA=92, yB=342;
  const sin=()=>fases[T.f]==='sin', alto=i=>['martillo','pluma'].includes(T.o[i])?30:14;
  const rep=()=>Object.assign(T,{cae:false,y:[0,0],v:[0,0],fin:[0,0],t:0,res:null});
  const txt=()=>{ if(T.cae) return 'Mira bien cuál llega…'; if(sin()&&T.aire>0) return 'Gira la manivela roja con el dedo hasta sacar todo el aire.';
    if(T.res){ const q=T.res==='igual'?'¡Han llegado a la vez!':`Ha llegado antes: ${LAB_OBJ[T.res].n.toLowerCase()}.`; return q+(!libre&&T.n<min?' Una vez no basta: suéltalos otra vez.':''); } return T.f&&sin()?'Ya no queda aire. ¿Qué pasará ahora?':texto; };
  const suelta=()=>{ rep(); T.cae=true; beep(700,0.05); labPie(); };
  const cambia=i=>{ const K=Object.keys(LAB_OBJ).filter(k=>LAB_OBJ[k].vt&&k!=='folio2'); T.o[i]=K[(K.indexOf(T.o[i])+1)%K.length]; rep(); beep(520,0.04); labPie(); };
  return labMaquina({ T, get texto(){ return txt(); }, set texto(v){},
    botones:()=>{ const L=[]; if(libre){ L.push({t:'Volver',f:()=>labCierraMaq(true)},{t:T.aire>0?'💨 Quitar el aire':'💨 Poner aire',no:T.cae,f:()=>{ T.aire=T.aire>0?0:1; rep(); labPie(); }}); } else L.push({t:'Volver',no:T.cae,f:()=>labCierraMaq(false)});
      const bas=T.n>=min; L.push({t:T.res?'Otra vez':'¡Soltar!',cls:bas&&!libre?'':'primary',no:T.cae||(sin()&&T.aire>0),f:suelta});
      if(!libre&&bas&&T.res&&!T.cae) L.push(T.f<fases.length-1?{t:'Ahora sin aire',cls:'primary',f:()=>{ T.f++; T.n=0; rep(); labPie(); }}:{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}); return L; },
    toca(x,y){ if(libre&&!T.cae){ for(const i of [0,1]) if(Math.abs(x-x0[i])<70&&y>60&&y<400){ cambia(i); return; } }
      if(sin()&&T.aire>0&&Math.hypot(x-640,y-250)<95) T.ang=Math.atan2(y-250,x-640), this.gira(0.5); },
    gira(d){ T.man+=d; T.aire=Math.max(0,T.aire-Math.abs(d)/19); if(performance.now()-T.quiet>140){ T.quiet=performance.now(); beep(300+300*(1-T.aire),0.03); } if(T.aire<0.015){ T.aire=0; beep(900,0.1); labPie(); } },
    mueve(x,y){ if(T.ang==null||T.aire<=0) return; const a=Math.atan2(y-250,x-640); let d=a-T.ang; if(d>Math.PI) d-=2*Math.PI; if(d<-Math.PI) d+=2*Math.PI; T.ang=a; this.gira(d); },
    suelta(){ T.ang=null; },
    dibuja(c,t,dt){ labFondo(c);
      if(T.cae){ const N=4; for(let s=0;s<N;s++){ const h=dt/N; T.t+=h; for(const i of [0,1]) if(!T.fin[i]){ const vt=LAB_OBJ[T.o[i]].vt; T.v[i]+=LAB_G*(T.aire>0?Math.max(0,1-(T.v[i]/vt)**2):1)*h; T.y[i]+=T.v[i]*h; if(T.y[i]>=1){ T.y[i]=1; T.fin[i]=T.t; beep(LAB_OBJ[T.o[i]].bal?520:200,0.06); } } }
        if(T.fin[0]&&T.fin[1]){ T.cae=false; T.n++; const d=T.fin[0]-T.fin[1]; T.res=Math.abs(d)<0.09?'igual':d<0?T.o[0]:T.o[1]; labPie(); } }
      roundRect(c,176,30,360,46,14); c.fillStyle='#e4574f'; c.fill(); roundRect(c,176,372,360,42,14); c.fill();
      for(const i of [0,1]){ const x=x0[i]; roundRect(c,x-70,70,140,308,16); c.fillStyle=T.aire>0?'rgba(255,255,255,.62)':'rgba(44,60,110,.32)'; c.fill(); c.lineWidth=4; c.strokeStyle='rgba(74,143,220,.45)'; c.stroke();
        if(T.aire>0) for(let j=0;j<34*T.aire;j++){ c.fillStyle='rgba(74,143,220,.4)'; c.beginPath(); c.arc(x-58+((j*47+i*13)%116)+Math.sin(t*1.4+j)*4,86+((j*83)%276)+Math.cos(t*1.1+j*2)*4,2.6,0,7); c.fill(); }
        const w=T.aire>0&&LAB_OBJ[T.o[i]].bal&&T.cae&&!T.fin[i], q=T.t*5; labObj(c,T.o[i],x+(w?Math.sin(q)*26:0),yA+30+(yB-yA-10-alto(i)+4)*T.y[i],1.12,w?Math.cos(q)*0.35:0);
        if(T.res&&(T.res==='igual'||T.res===T.o[i])) labRotulo(c,T.res==='igual'?'✓':'1.º',x,52,26,'#fff'); }
      labRotulo(c,T.aire>0?'CON AIRE':'SIN AIRE',355,393,20,'#fff');
      if(libre) labRotulo(c,'Toca un tubo para cambiar lo que se suelta',355,426,15);
      if(fases.includes('sin')){ const on=sin(), X=640, Y=250; c.globalAlpha=on?1:0.35; c.strokeStyle='#d5773a'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(536,393); c.lineTo(X,393); c.lineTo(X,Y); c.stroke();
        c.fillStyle='#f2b632'; c.beginPath(); c.arc(X,Y,44,0,7); c.fill(); c.strokeStyle='#c99a2c'; c.lineWidth=5; c.stroke(); const hx=X+Math.cos(T.man)*66, hy=Y+Math.sin(T.man)*66; c.strokeStyle='#8a94a3'; c.lineWidth=13; c.beginPath(); c.moveTo(X,Y); c.lineTo(hx,hy); c.stroke(); c.fillStyle='#e4574f'; c.beginPath(); c.arc(hx,hy,17,0,7); c.fill();
        roundRect(c,570,104,140,22,11); c.fillStyle='#fffaf1'; c.fill(); if(T.aire>0){ roundRect(c,572,106,Math.max(18,136*T.aire),18,9); c.fillStyle='#4a8fdc'; c.fill(); } labRotulo(c,T.aire>0?'Aire dentro':'¡Vacío!',X,84,18);
        if(on&&T.aire===1){ c.strokeStyle='#c0443d'; c.lineWidth=5; c.beginPath(); c.arc(X,Y,88,-0.5+t%2,0.9+t%2); c.stroke(); } c.globalAlpha=1; } } }); }

/* ---------- la torre de los tres mundos ---------- */
const LAB_MUNDO={ tierra:{n:'Tierra',g:9.8,s:['#8fd0f5','#e3f5ff'],k:'#7cc46a'}, luna:{n:'Luna',g:1.62,s:['#10142e','#2b3157'],k:'#b9bcc6'}, jupiter:{n:'Júpiter',g:24.8,s:['#c98a5a','#f0d2a8'],k:'#d9a878'} };
function labCaeT(k){ return Math.sqrt(10/LAB_MUNDO[k].g); }
function labSeg(k){ return {tierra:'1 segundo',luna:'2,5 segundos',jupiter:'0,6 segundos'}[k]; }
function maqMundos({mundos,texto}){
  const T={w:mundos[0],t:0,cae:false,fin:false,y:0,hecho:{}};
  const suelta=()=>{ Object.assign(T,{t:0,y:0,cae:true,fin:false}); beep(700,0.05); labPie(); };
  return labMaquina({ T, get texto(){ return T.cae?'¡Cuenta con el cronómetro!':T.fin?`En la ${LAB_MUNDO[T.w].n}: ${labSeg(T.w)}.`.replace('la Júpiter','Júpiter'):texto; },
    botones:()=>[{t:'Volver',no:T.cae,f:()=>labCierraMaq(false)},...mundos.map(w=>({t:(T.hecho[w]?'✓ ':'')+LAB_MUNDO[w].n,cls:w===T.w?'blue':'',no:T.cae,f:()=>{ Object.assign(T,{w,t:0,y:0,fin:false}); beep(520,0.04); labPie(); }})),
      mundos.every(w=>T.hecho[w])?{t:'¡Lo tengo!',cls:'primary',no:T.cae,f:()=>labCierraMaq(true)}:{t:T.fin?'Otra vez':'¡Soltar!',cls:'primary',no:T.cae,f:suelta}],
    toca(){ if(!T.cae&&!T.fin) suelta(); },
    dibuja(c,t,dt){ const W=LAB_MUNDO[T.w], Y0=70, Y1=352, dur=labCaeT(T.w); if(T.cae){ T.t+=dt; T.y=Math.min(1,(T.t/dur)**2); if(T.t>=dur){ T.t=dur; T.cae=false; T.fin=true; T.hecho[T.w]=1; beep(200,0.09); labPie(); } }
      const g=c.createLinearGradient(0,0,0,LAB_H); g.addColorStop(0,W.s[0]); g.addColorStop(1,W.s[1]); c.fillStyle=g; c.fillRect(0,0,LAB_W,LAB_H);
      if(T.w==='luna'){ c.fillStyle='#fff'; for(let i=0;i<40;i++){ c.globalAlpha=0.4+0.5*seeded(i+5); c.beginPath(); c.arc(seeded(i+31)*LAB_W,seeded(i+57)*300,1.3,0,7); c.fill(); } c.globalAlpha=1; c.save(); c.translate(110,90); labBola(c,34,'#9be0ff','#2f73c4'); c.restore(); }
      if(T.w==='jupiter'){ c.globalAlpha=0.35; for(let i=0;i<6;i++){ c.fillStyle=i%2?'#a8623a':'#fff1d8'; c.fillRect(0,40+i*52,LAB_W,20+i*3); } c.globalAlpha=1; }
      if(T.w==='tierra'){ c.fillStyle='rgba(255,255,255,.9)'; for(const [x,y] of [[110,90],[600,130]]){ for(const [a,r] of [[-26,16],[0,24],[27,17]]){ c.beginPath(); c.arc(x+a,y,r,0,7); c.fill(); } } }
      c.fillStyle=W.k; c.fillRect(0,372,LAB_W,70); if(T.w==='luna'){ c.fillStyle='rgba(90,94,108,.35)'; for(const [x,y,r] of [[90,400,26],[560,410,34],[690,392,18]]){ c.beginPath(); c.ellipse(x,y,r,r*0.35,0,0,7); c.fill(); } }
      c.strokeStyle='#d5773a'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(290,372); c.lineTo(290,44); c.lineTo(380,44); c.stroke(); c.lineWidth=3; for(let i=0;i<=5;i++){ const y=372-i*(372-Y0-18)/5; c.beginPath(); c.moveTo(278,y); c.lineTo(302,y); c.stroke(); labRotulo(c,i+' m',250,y,17,T.w==='luna'?'#fff':'#4a3b2c'); }
      c.save(); c.translate(380,Y0+(Y1-Y0)*T.y); labBola(c,19,'#ffd36b','#d9861f'); c.restore();
      roundRect(c,470,150,220,96,22); c.fillStyle='#fffaf1'; c.fill(); c.lineWidth=5; c.strokeStyle='#e4574f'; c.stroke(); labRotulo(c,'CRONÓMETRO',580,172,15,'#8a7660'); labRotulo(c,(Math.round(T.t*10)/10).toFixed(1).replace('.',',')+' s',580,212,44);
      labRotulo(c,W.n,580,120,30,T.w==='luna'?'#fff':'#4a3b2c'); } }); }

/* ---------- la prueba de la Luna (1971) ---------- */
/* El vídeo de verdad (NASA, dominio público; lo adjuntó Antonio): videos/luna-1971.mp4 = 0-46,2 s la escena con su voz; 46,2-54,3 s, la caída de cerca
   y tres veces más lenta. Se guarda en su propia copia («villa-videos»), aparte de las piezas del juego, la primera vez que se entra en el laboratorio. */
const LAB_LUNA={src:'videos/luna-1971.mp4',v:null,lento:46.2,fin:54.1,p:null}; // si cambia el vídeo, cámbiale el nombre
function labVideo(){ return LAB_LUNA.p=LAB_LUNA.p||(async()=>{ let r=null, c=null; try{ c=await caches.open('villa-videos'); r=await c.match(LAB_LUNA.src); }catch(e){}
    if(!r){ r=await fetch(LAB_LUNA.src); if(!r.ok) throw 0; try{ if(c) await c.put(LAB_LUNA.src,r.clone()); }catch(e){} }
    const v=document.createElement('video'); v.playsInline=true; v.preload='auto'; v.src=URL.createObjectURL(new Blob([await r.blob()],{type:'video/mp4'})); await new Promise((ok,mal)=>{ v.onloadeddata=ok; v.onerror=mal; setTimeout(mal,8000); v.load(); }); return LAB_LUNA.v=v; })().catch(()=>{ LAB_LUNA.p=null; return null; }); }
const LAB_SUBT=[[0.4,'«En la mano izquierda tengo una pluma…'],[3.7,'…y en la derecha, un martillo».'],[5.7,'«Estamos aquí gracias a Galileo, que descubrió algo importante sobre las caídas».'],[16.5,'«¿Qué mejor sitio para comprobarlo que la Luna?»'],[27.2,'«Vamos a probarlo aquí, para vosotros».'],[31.2,'«La pluma es de halcón, como el nombre de nuestra nave».'],[35.6,'«Los suelto los dos. A ver si llegan a la vez…»'],[39.4,'«¿Qué os parece?»'],[41.3,'«Galileo tenía razón».']];
async function maqLuna(){ const v=LAB_LUNA.v||await Promise.race([labVideo(),new Promise(r=>setTimeout(r,2500))]); return v?maqLunaVideo(v):maqLunaDibujo(); }
function maqLunaVideo(v){
  const T={modo:0,visto:{},mal:false}, para=()=>{ v.pause(); T.modo=0; labPie(); };
  const pon=m=>{ T.modo=m; v.currentTime=m===1?0:LAB_LUNA.lento; v.muted=m===2||!sndCfg().sfx; const q=v.play(); if(q&&q.catch) q.catch(()=>{ v.muted=true; v.play().catch(()=>{ T.mal=true; T.visto={1:1,2:1}; para(); }); }); labPie(); };
  v.currentTime=0;
  return labMaquina({ T, get texto(){ return T.modo===1?'Es la grabación de verdad. Fíjate en las dos manos.':T.modo===2?'Más despacio y de cerca: a la izquierda cae el martillo; a la derecha, la pluma.':T.mal?'El vídeo no se puede ver ahora. El martillo y la pluma llegaron a la vez.':T.visto[2]?'¡El martillo y la pluma llegan a la vez!':T.visto[1]?'Ha sido rápido. ¿Lo vemos más despacio?':'La Luna, agosto de 1971. El astronauta David Scott tiene una pluma y un martillo de verdad.'; },
    botones:()=>T.modo?[{t:'Saltar',f:()=>{ T.visto[T.modo]=1; para(); }}]:[{t:T.visto[1]?'Otra vez':'▶ Ver el vídeo',cls:T.visto[1]?'':'primary',f:()=>pon(1)}].concat(T.visto[1]?[{t:'🐢 Más despacio',cls:T.visto[2]?'':'primary',f:()=>pon(2)}]:[],T.visto[2]?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){}, cierra(){ v.pause(); },
    dibuja(c){ const s=v.currentTime; if(T.modo===1&&s>=LAB_LUNA.lento-0.15||T.modo===2&&(s>=LAB_LUNA.fin||v.ended)){ T.visto[T.modo]=1; para(); }
      c.fillStyle='#10121c'; c.fillRect(0,0,LAB_W,LAB_H); const h=LAB_H, w=h*4/3, x=(LAB_W-w)/2; try{ c.drawImage(v,x,0,w,h); }catch(e){}
      if(!T.modo){ c.fillStyle='rgba(16,18,28,.35)'; c.fillRect(x,0,w,h); }
      const L=T.modo===1?LAB_SUBT.filter(l=>l[0]<=s).pop():null, t=L&&L[1]; if(t){ c.font="700 21px 'Baloo 2',sans-serif"; const W=t.split(' '), R=['']; for(const p of W){ const u=(R[R.length-1]+' '+p).trim(); if(c.measureText(u).width>w-60) R.push(p); else R[R.length-1]=u; } c.fillStyle='rgba(16,18,28,.72)'; roundRect(c,x+16,h-18-R.length*28,w-32,R.length*28+10,12); c.fill(); R.forEach((r,i)=>labRotulo(c,r,LAB_W/2,h-R.length*28+i*28,21,'#fff')); }
      c.fillStyle='rgba(16,18,28,.6)'; roundRect(c,x+10,10,86,26,8); c.fill(); labRotulo(c,'NASA · 1971',x+53,23,13,'#fff'); } }); }
/* si no hay vídeo (sin wifi la primera vez), la misma prueba dibujada */
function maqLunaDibujo(){
  const T={t:0,cae:false,fin:false}, dur=Math.sqrt(2*1.6/1.62);
  return labMaquina({ T, get texto(){ return T.fin?'¡El martillo y la pluma llegan a la vez!':T.cae?'…':'La Luna, agosto de 1971. El astronauta David Scott tiene un martillo en una mano y una pluma en la otra.'; },
    botones:()=>[{t:T.fin?'Verlo otra vez':'▶ Verlo',cls:T.fin?'':'primary',no:T.cae,f:()=>{ Object.assign(T,{t:0,cae:true,fin:false}); labPie(); }}].concat(T.fin?[{t:'¡Lo tengo!',cls:'primary',f:()=>labCierraMaq(true)}]:[]),
    toca(){},
    dibuja(c,t,dt){ if(T.cae){ T.t+=dt; if(T.t>=dur+0.7){ T.cae=false; T.fin=true; beep(260,0.08); labPie(); } } const y=clamp((T.t-0.7)/dur,0,1)**2, caido=y*176;
      const g=c.createLinearGradient(0,0,0,LAB_H); g.addColorStop(0,'#0b0e20'); g.addColorStop(1,'#1d2344'); c.fillStyle=g; c.fillRect(0,0,LAB_W,LAB_H); c.fillStyle='#fff'; for(let i=0;i<46;i++){ c.globalAlpha=0.3+0.5*seeded(i+3); c.beginPath(); c.arc(seeded(i+11)*LAB_W,seeded(i+77)*270,1.2,0,7); c.fill(); } c.globalAlpha=1;
      c.fillStyle='#8d919d'; c.beginPath(); c.moveTo(0,290); c.quadraticCurveTo(180,230,380,284); c.quadraticCurveTo(600,240,760,300); c.lineTo(760,440); c.lineTo(0,440); c.fill(); c.fillStyle='#b9bcc6'; c.fillRect(0,330,760,110); c.fillStyle='rgba(80,84,98,.35)'; for(const [x,yy,r] of [[90,370,30],[640,400,44],[560,352,16],[210,420,24]]){ c.beginPath(); c.ellipse(x,yy,r,r*0.32,0,0,7); c.fill(); }
      const R=(x,yy,w,h,r,k)=>{ roundRect(c,x,yy,w,h,r); c.fillStyle=k; c.fill(); c.lineWidth=2.4; c.strokeStyle='rgba(60,64,84,.45)'; c.stroke(); };
      c.fillStyle='rgba(40,44,60,.35)'; c.beginPath(); c.ellipse(390,392,96,13,0,0,7); c.fill(); R(330,150,120,130,22,'#c9ccd6'); R(342,292,34,96,14,'#f4f5f8'); R(404,292,34,96,14,'#f4f5f8'); R(334,376,46,18,9,'#8d919d'); R(400,376,46,18,9,'#8d919d'); R(338,178,104,130,26,'#ffffff'); R(362,214,56,34,8,'#dfe3ea');
      for(const s of [-1,1]){ c.strokeStyle='#ffffff'; c.lineWidth=30; c.lineCap='round'; c.beginPath(); c.moveTo(390+s*50,202); c.lineTo(390+s*112,196); c.stroke(); c.fillStyle='#8d919d'; c.beginPath(); c.arc(390+s*124,196,15,0,7); c.fill(); }
      c.save(); c.translate(390,132); labBola(c,50,'#ffffff','#d5d9e2'); c.restore(); R(354,106,72,52,22,'#d9a23a'); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(372,120,9,14,0.5,0,7); c.fill();
      labObj(c,'martillo',266,214+caido-Math.min(16,caido),1.1); labObj(c,'pluma',514,214+caido-Math.min(16,caido),1.1);
      labRotulo(c,'Recreación dibujada de la prueba del Apolo 15',380,422,15,'#4a4f63'); } }); }
