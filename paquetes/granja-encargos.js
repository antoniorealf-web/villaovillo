"use strict";
/* =========================================================
   GRANJA · productos, cesto, libreta y encargos de la granjera (paso 7, desde el 14 dic 2026)
   - Productos (gjProduce, al contar un día bien comido de un adulto): gallina y pata, 1 huevo; vaca, 4000 ml de
     leche; cabra, 750 ml; oveja, 300 g de lana cada 7 días comidos; conejo, burro y caballo, 1 dosis de abono para
     el jardín (p.inv.sh_abono) cada 3 días; cerdo, a veces una seta (1 de cada 4). Van al cesto de la granja
     (G.cesto) y al diario (G.hist[día].pr). Lo recogido en el huerto también se apunta (gjApuntaCosecha → .rec).
   - Libreta de la granjera (openLibreta): gráficas con sus datos de verdad (huevos y leche de la semana,
     corazones de cada animal, verduras gastadas y recogidas).
   - Encargo de Remedios: uno al día (G.enc = {f, e, r}), de 2 o 3 preguntas encadenadas. No es cálculo ni dinero:
     tablas y gráficas, planificar, medidas, dato que sobra y previsiones que se comprueban solas (G.prev).
     Con datos de su granja cuando los hay (una semana de diario o animales suficientes); si no, inventados.
     Cada acierto a la primera: 2 botones y 1 de maestría de Panadería; después, 1 botón.
   ========================================================= */
const GJ_PROD={huevo:{e:'🥚',n:'huevos',u:''},leche:{e:'🥛',n:'leche',u:'ml'},lana:{e:'🧶',n:'lana',u:'g'},seta:{e:'🍄',n:'setas',u:''}};
function gjFmtLeche(ml){ return ml>=1000?(ml/1000).toLocaleString('es-ES',{maximumFractionDigits:2})+' l':ml+' ml'; }
function gjProduce(p,G,a){
  if(gjEtapa(a)<2) return; const d=gcDiario(G); d.pr=d.pr||{}; d.pa=d.pa||{}; G.cesto=G.cesto||{};
  const pon=(k,n)=>{ G.cesto[k]=(G.cesto[k]||0)+n; d.pr[k]=(d.pr[k]||0)+n; d.pa[a.id]=[k,n]; const s=GC.st&&GC.st[a.id]; if(s) GC_FX.push({x:s.x,y:s.y-20,t:0,d:0.5,e:GJ_PROD[k].e}); };
  if((a.k==='gallina'||a.k==='pato')&&a.s==='h') pon('huevo',1);
  else if(a.k==='vaca'&&a.s==='h') pon('leche',4000);
  else if(a.k==='cabra'&&a.s==='h') pon('leche',750);
  else if(a.k==='oveja'&&a.dc%7===0) pon('lana',300);
  else if(['conejo','burro','caballo'].includes(a.k)&&a.dc%3===0){ p.inv.sh_abono=(p.inv.sh_abono||0)+1; d.pr.abono=(d.pr.abono||0)+1; setTimeout(()=>toast(`🌿 ${a.n} te ha dejado abono para tu jardín (+1 dosis)`,3000),1800); }
  else if(a.k==='cerdo'&&Math.random()<0.25) pon('seta',1);
}
function gjApuntaCosecha(p,cult,n){ try{ const G=gcIni(p); const d=gcDiario(G); d.rec=d.rec||{}; d.rec[cult]=(d.rec[cult]||0)+n; }catch(e){} }

/* ---------- datos de los últimos días ---------- */
function gjDias(n){ const out=[], h=dayNum(today()); for(let i=n-1;i>=0;i--){ const d=new Date((h-i)*864e5); out.push(d.toISOString().slice(0,10)); } return out; }
const GJ_DSEM=['dom','lun','mar','mié','jue','vie','sáb'], GJ_DLARGO={dom:'domingo',lun:'lunes',mar:'martes','mié':'miércoles',jue:'jueves',vie:'viernes','sáb':'sábado'};
const GJ_SING={gallina:'gallina',pato:'pato',conejo:'conejo',oveja:'oveja',cabra:'cabra',cerdo:'cerdo',burro:'burro',vaca:'vaca',caballo:'caballo'};
function gjCuantos(n,k){ return n+' '+(n===1?GJ_SING[k]:GJ_ESP[k].n.toLowerCase()); }
function gjDiaCorto(f){ return GJ_DSEM[new Date(f+'T12:00:00').getDay()]; }
function gjSerie(G,campo,k,n){ const H=G.hist||{}; return gjDias(n).map(f=>((H[f]||{})[campo]||{})[k]||0); }
function gjDatosReales(G){ return Object.keys(G.hist||{}).length>=7; }

/* ---------- gráficas (lienzo → imagen) ---------- */
function gjGrafica(o){ // {titulo, etiquetas, valores, unidad, icono, picto, color}
  const W=560, H=o.picto?250:280, cv=document.createElement('canvas'); cv.width=W*2; cv.height=H*2; const c=cv.getContext('2d'); c.scale(2,2);
  c.fillStyle='#fffaf0'; roundRect(c,2,2,W-4,H-4,16); c.fill(); ol(c,2.4);
  c.fillStyle=OUT; c.font='bold 18px "Baloo 2",sans-serif'; c.textAlign='center'; c.textBaseline='top'; c.fillText(o.titulo,W/2,10);
  const n=o.valores.length, x0=56, x1=W-20, y0=H-36, y1=46, bw=(x1-x0)/n;
  if(o.picto){ // pictograma: un dibujito por unidad
    c.font='22px serif'; c.textBaseline='alphabetic';
    o.valores.forEach((v,i)=>{ const cx=x0+bw*i+bw/2; for(let k=0;k<v;k++){ c.fillStyle='#000'; c.fillText(o.icono,cx,y0-6-k*26); }
      c.fillStyle=OUT; c.font='bold 15px "Baloo 2",sans-serif'; c.fillText(o.etiquetas[i],cx,y0+22); c.font='22px serif'; });
    c.strokeStyle='rgba(74,52,36,.4)'; c.lineWidth=2; c.beginPath(); c.moveTo(x0-6,y0+2); c.lineTo(x1,y0+2); c.stroke();
    return cv.toDataURL(); }
  const max=Math.max(1,...o.valores), paso=[1,2,5,10,20,50,100,200,500,1000,2000,5000].find(s=>max/s<=6)||10000, top=Math.ceil(max/paso)*paso;
  c.font='13px "Baloo 2",sans-serif'; c.textAlign='right'; c.textBaseline='middle';
  for(let v=0;v<=top;v+=paso){ const y=y0-(y0-y1)*v/top; c.strokeStyle='rgba(74,52,36,.15)'; c.lineWidth=1; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.fillStyle='#7a5a3a'; c.fillText(v+(o.unidad?' '+o.unidad:''),x0-6,y); }
  o.valores.forEach((v,i)=>{ const h=(y0-y1)*v/top, bx=x0+bw*i+bw*0.18; roundRect(c,bx,y0-h,bw*0.64,Math.max(h,0.01),5); c.fillStyle=o.color||'#e4a23a'; c.fill(); if(h>0) ol(c,1.8);
    c.fillStyle=OUT; c.textAlign='center'; c.font='bold 14px "Baloo 2",sans-serif'; c.fillText(o.etiquetas[i],bx+bw*0.32,y0+16); });
  c.strokeStyle=OUT; c.lineWidth=2; c.beginPath(); c.moveTo(x0,y1-6); c.lineTo(x0,y0); c.lineTo(x1,y0); c.stroke();
  return cv.toDataURL();
}

/* ---------- la libreta de la granjera ---------- */
async function openLibreta(q){
  q=q||GC.p; const G=gcLee(q), dias=gjDias(7), et=dias.map(gjDiaCorto), img=[];
  const hue=gjSerie(G,'pr','huevo',7), lec=gjSerie(G,'pr','leche',7);
  if(hue.some(v=>v)) img.push(gjGrafica({titulo:'🥚 Huevos de esta semana',etiquetas:et,valores:hue,color:'#f4d58a'}));
  if(lec.some(v=>v)) img.push(gjGrafica({titulo:'🥛 Leche de esta semana (en litros)',etiquetas:et,valores:lec.map(v=>Math.round(v/100)/10),unidad:'l',color:'#9fc7e8'}));
  if(G.an.length) img.push(gjGrafica({titulo:'❤️ Corazones de cada animal',etiquetas:G.an.slice(0,8).map(a=>a.n.slice(0,7)),valores:G.an.slice(0,8).map(a=>gcCorazones(a.pts)),color:'#e4574f'}));
  const gas=dias.map(f=>Object.keys(((G.hist||{})[f]||{}).c||{}).length), rec=dias.map(f=>Object.values(((G.hist||{})[f]||{}).rec||{}).reduce((s,v)=>s+v,0));
  if(gas.some(v=>v)||rec.some(v=>v)){ img.push(gjGrafica({titulo:'🥕 Verduras que han comido',etiquetas:et,valores:gas,color:'#8cc46a'})); img.push(gjGrafica({titulo:'🧺 Verduras recogidas en el huerto',etiquetas:et,valores:rec,color:'#d9a05a'})); }
  const ces=G.cesto||{}, cesTxt=Object.keys(GJ_PROD).filter(k=>ces[k]).map(k=>GJ_PROD[k].e+' '+(k==='leche'?gjFmtLeche(ces[k]):ces[k]+(k==='lana'?' g':''))).join(' · ');
  await say({face:'👒',name:'📒 Libreta de la granja de '+q.name,speak:false,html:`<div class="counter">Cesto de la granja: ${cesTxt||'vacío'}</div>${img.length?img.map(u=>`<img src="${u}" style="width:100%;max-width:560px;display:block;margin:8px auto">`).join(''):'<div style="margin:14px 0">Todavía no hay datos. Cuando des de comer a tus animales, aquí aparecerán tus gráficas.</div>'}`,buttons:[{t:'Cerrar'}]});
}

/* ---------- encargos ---------- */
function gjAzar(seed){ let s=seed>>>0||1; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function gjOpc(ok,malas){ return {ok:String(ok),ops:[...new Set([String(ok),...malas.map(String)])].slice(0,4)}; }
function gjNums(ok,r,dist){ const m=new Set(); for(const d of (dist||[1,2,-1,3,-2,5,10])){ const v=ok+d; if(v>=0&&v!==ok) m.add(v); if(m.size>=3) break; } return gjOpc(ok,[...m]); }
const GJ_NOMBRES_INV={gallina:['Pipa','Clueca','Margarita'],vaca:['Lola','Canela'],cabra:['Brinco','Nube'],oveja:['Copito','Bola'],conejo:['Bolita','Saltarín'],cerdo:['Rosi','Trufa']};
function gjAnimalesDe(G,R){ // los suyos o unos inventados
  if(G.an.length>=3) return G.an.map(a=>({n:a.n,k:a.k,e:gjEtapa(a),dc:a.dc||0,cor:gcCorazones(a.pts),s:a.s}));
  return ['gallina','vaca','cabra','conejo'].map((k,i)=>({n:GJ_NOMBRES_INV[k][Math.floor(R()*GJ_NOMBRES_INV[k].length)],k,e:i%3,dc:Math.floor(R()*15),cor:1+Math.floor(R()*4),s:'h'}));
}
/* Plantillas: cada una devuelve {titulo, intro, img?, preguntas:[{q, ok, ops}], prev?} o null si no se puede */
const GJ_ENC9=[
  function grafHuevos(G,R,real){ const dias=gjDias(7), et=dias.map(gjDiaCorto); let v=gjSerie(G,'pr','huevo',7); const mio=real&&v.reduce((s,x)=>s+x,0)>=5; if(!mio) v=et.map(()=>1+Math.floor(R()*5));
    const tot=v.reduce((s,x)=>s+x,0), imax=v.indexOf(Math.max(...v)), imin=v.indexOf(Math.min(...v)), dif=v[imax]-v[imin];
    return {titulo:'Los huevos de la semana',intro:mio?'Mira la gráfica con los huevos que han puesto TUS gallinas esta semana.':'Esta es la gráfica de huevos de la granja de mi prima.',img:gjGrafica({titulo:'🥚 Huevos de la semana',etiquetas:et,valores:v,color:'#f4d58a'}),
      preguntas:[Object.assign({q:'¿Qué día se pusieron más huevos?'},gjOpc(GJ_DLARGO[et[imax]],et.filter((x,i)=>v[i]<v[imax]).slice(0,3).map(x=>GJ_DLARGO[x]))),Object.assign({q:'¿Cuántos huevos se pusieron en toda la semana?'},gjNums(tot,R,[-2,3,-5,7])),Object.assign({q:`¿Cuántos huevos más hubo el ${GJ_DLARGO[et[imax]]} que el ${GJ_DLARGO[et[imin]]}?`},gjNums(dif,R,[1,-1,2,v[imax]-dif]))]}; },
  function planComida(G,R,real,p){ const ces=gcCesta(p)||{}, tot=Object.values(ces).reduce((s,x)=>s+x,0); const mio=real&&tot>=4&&G.an.length>=2;
    const N=mio?tot:8+Math.floor(R()*12), M=mio?G.an.length:2+Math.floor(R()*4), d=Math.floor(N/M), sobra=N-d*M, falta5=Math.max(0,5*M-N);
    return {titulo:'¿Para cuántos días hay comida?',intro:`${mio?'En tu cesta del huerto hay':'Imagina que en la cesta hay'} ${N} verduras y ${mio?'tienes':'hay'} ${M} animales. Cada animal come 1 verdura al día.`,
      preguntas:[Object.assign({q:'¿Para cuántos días enteros llega la comida?'},gjNums(d,R,[1,-1,2])),Object.assign({q:'Cuando ya no llegue para todos, ¿cuántas verduras sobrarán?'},gjNums(sobra,R,[1,2,3,-1])),Object.assign({q:'¿Cuántas verduras más hacen falta para tener comida para 5 días?'},gjNums(falta5,R,[M,-M,1,5]))]}; },
  function medidaLeche(G,R){ const vaca=[3000,4000,5000][Math.floor(R()*3)], lechera=[15,20,24][Math.floor(R()*3)], cabra=[500,750][Math.floor(R()*2)];
    const dv=Math.ceil(lechera*1000/vaca), mlC=cabra*4;
    return {titulo:'Litros y mililitros',intro:`La vaca da ${vaca/1000} litros de leche al día y la cabra, ${cabra} mililitros. Recuerda: 1 litro son 1000 mililitros.`,
      preguntas:[Object.assign({q:`¿Cuántos días tarda la vaca en llenar una lechera de ${lechera} litros?`},gjNums(dv,R,[1,-1,2])),Object.assign({q:'¿Cuántos mililitros da la cabra en 4 días?'},gjNums(mlC,R,[-cabra,cabra,1000])),Object.assign({q:'¿Cuántos litros y mililitros son eso?'},gjOpc(gjFmtLeche(mlC),[gjFmtLeche(mlC+500),gjFmtLeche(Math.max(250,mlC-250)),(mlC/100)+' l']))]}; },
  function tablaCrecer(G,R,real){ const as=gjAnimalesDe(G,R).filter(a=>a.e<2).slice(0,4); if(as.length<2) return null;
    const th=a=>GJ_CRECE[GJ_ESP[a.k].tam][a.e], falta=as.map(a=>Math.max(1,th(a)-a.dc)), i=falta.indexOf(Math.min(...falta)), a=as[i];
    const fila=as.map((x,j)=>`<tr><td>${esc(x.n)}</td><td>${x.dc}</td><td>${th(x)}</td></tr>`).join('');
    const hoyN=dayNum(today()), fecha=new Date((hoyN+falta[i])*864e5).toISOString().slice(0,10);
    return {titulo:'¿Quién crecerá antes?',intro:`Esta tabla dice cuántos días bien comidos lleva cada animal y cuántos necesita para su siguiente etapa.`,
      html:`<table style="margin:8px auto;border-collapse:collapse;font-size:18px" border="1" cellpadding="6"><tr><th>Animal</th><th>Días comidos</th><th>Necesita</th></tr>${fila}</table>`,
      preguntas:[Object.assign({q:'¿Quién crecerá antes si todos comen cada día?'},gjOpc(a.n,as.filter((x,j)=>j!==i).map(x=>x.n))),Object.assign({q:`¿Cuántos días le faltan a ${a.n}?`},gjNums(falta[i],R,[1,-1,2]))],
      prev:real&&G.an.length>=3?{n:a.n,f:fecha}:null}; },
  function datoSobra(G,R){ const h1=2+Math.floor(R()*4), h2=2+Math.floor(R()*4), cor=1+Math.floor(R()*4);
    return {titulo:'Un dato de más',intro:`Pipa puso ${h1} huevos el lunes y ${h2} el martes. El gallo Kiko tiene ${cor} ${cor===1?'corazón':'corazones'}. Lola, la vaca, bebió mucha agua.`,
      preguntas:[Object.assign({q:'¿Cuántos huevos puso Pipa entre los dos días?'},gjNums(h1+h2,R,[1,-1,cor])),Object.assign({q:'Para responder, ¿qué dato NO hacía falta?'},gjOpc(`Que Kiko tiene ${cor} ${cor===1?'corazón':'corazones'}`,[`Que Pipa puso ${h1} huevos el lunes`,`Que Pipa puso ${h2} huevos el martes`]))]}; },
  function lana(G,R){ const g=300, kg=[1.2,1.5,1.8][Math.floor(R()*3)], veces=Math.round(kg*1000/g);
    return {titulo:'La lana de las ovejas',intro:`Cada vez que esquilamos a una oveja sacamos ${g} gramos de lana. Para tejer una manta grande hace falta ${kg.toLocaleString('es-ES')} kilos. Recuerda: 1 kilo son 1000 gramos.`,
      preguntas:[Object.assign({q:`¿Cuántos gramos son ${kg.toLocaleString('es-ES')} kilos?`},gjNums(kg*1000,R,[-200,300,1000])),Object.assign({q:'¿Cuántas veces hay que esquilar para tener lana suficiente?'},gjNums(veces,R,[1,-1,2]))]}; }
];
const GJ_ENC6=[
  function picto(G,R,real){ const dias=gjDias(5), et=dias.map(gjDiaCorto); let v=gjSerie(G,'pr','huevo',5); const mio=real&&v.reduce((s,x)=>s+x,0)>=3; if(!mio) v=et.map(()=>1+Math.floor(R()*4));
    const imax=v.indexOf(Math.max(...v)), imin=v.indexOf(Math.min(...v));
    return {titulo:'¡Cuenta los huevos!',intro:mio?'Estos son los huevos de TUS gallinas.':'Estos son los huevos de la granja de mi prima.',img:gjGrafica({titulo:'Huevos de cada día',etiquetas:et,valores:v,picto:true,icono:'🥚'}),
      preguntas:[Object.assign({q:'¿Qué día hubo más huevos?'},gjOpc(GJ_DLARGO[et[imax]],et.filter((x,i)=>v[i]<v[imax]).slice(0,2).map(x=>GJ_DLARGO[x]))),Object.assign({q:`¿Cuántos huevos hubo el ${GJ_DLARGO[et[imin]]}?`},gjNums(v[imin],R,[1,2,-1]))]}; },
  function cuenta(G,R,real){ const mio=real&&G.an.length>=3; const por={};
    if(mio) G.an.forEach(a=>por[a.k]=(por[a.k]||0)+1); else ['gallina','conejo','oveja'].forEach(k=>por[k]=1+Math.floor(R()*4));
    const ks=Object.keys(por); if(ks.length<2) return null; const as={length:ks.reduce((s,k)=>s+por[k],0)};
    const [a,b]=ks; return {titulo:'¿Cuántos hay?',intro:`${mio?'En tu corral':'En el corral de mi prima'} hay: ${ks.map(k=>gjCuantos(por[k],k)).join(', ')}.`,
      preguntas:[Object.assign({q:'¿Cuántos animales hay en total?'},gjNums(as.length,R,[1,-1,2])),Object.assign({q:`¿Hay más ${GJ_ESP[a].n.toLowerCase()} o más ${GJ_ESP[b].n.toLowerCase()}?`},gjOpc(por[a]===por[b]?'Hay los mismos':por[a]>por[b]?'Más '+GJ_ESP[a].n.toLowerCase():'Más '+GJ_ESP[b].n.toLowerCase(),['Más '+GJ_ESP[a].n.toLowerCase(),'Más '+GJ_ESP[b].n.toLowerCase(),'Hay los mismos']))]}; },
  function planSencillo(G,R){ const z=3+Math.floor(R()*5), c=2+Math.floor(R()*2), sobra=z-2*c;
    return {titulo:'¿Llega la comida?',intro:`Tienes ${z} zanahorias 🥕 y ${c} conejos 🐇. Cada conejo come 2 zanahorias.`,
      preguntas:[Object.assign({q:'¿Cuántas zanahorias comen entre todos?'},gjNums(2*c,R,[1,-1,2])),Object.assign({q:sobra>=0?'¿Cuántas zanahorias sobran?':'¿Cuántas zanahorias faltan?'},gjNums(Math.abs(sobra),R,[1,2,-1]))]}; },
  function medir(G,R){ const cubos=3+Math.floor(R()*4), ya=1+Math.floor(R()*(cubos-1));
    return {titulo:'Medir el agua',intro:`Para llenar el bebedero hacen falta ${cubos} cubos de agua 🪣. Ya has echado ${ya}.`,
      preguntas:[Object.assign({q:'¿Cuántos cubos faltan?'},gjNums(cubos-ya,R,[1,-1,2])),Object.assign({q:'¿Quién pesa más?'},gjOpc('La vaca',['La gallina','El conejo'])),Object.assign({q:'¿Qué es más pequeño?'},gjOpc('Un pollito',['Una oveja','Un caballo']))]}; }
];
function gjEncargoHoy(p){
  const G=gcIni(p), hoy=today(); if(G.enc&&G.enc.f===hoy) return G.enc;
  const R=gjAzar(dayNum(hoy)*31+p.name.length*7), real=gjDatosReales(G)||G.an.length>=3, L=p.age<=7?GJ_ENC6:GJ_ENC9;
  let e=null; for(let i=0;i<L.length&&!e;i++){ const f=L[(dayNum(hoy)+i)%L.length]; try{ e=f(G,R,real,p); }catch(err){ e=null; } }
  e.preguntas.forEach(x=>{ x.ops=x.ops.sort(()=>R()-.5); });
  G.enc={f:hoy,e,r:[]}; saveQuiet(); return G.enc;
}
async function gjHacerEncargo(E){ // sin E: el encargo de hoy; con E: un reto pendiente (gjRetoSiguiente, en granja-retos.js)
  const p=P(); if(!p||GC.vis||VISIT||REMOTO) return; const G=gcIni(p); E=E||gjEncargoHoy(p); const e=E.e;
  if(E.r.length>=e.preguntas.length&&!e.reto) return say({face:'👒',name:'Remedios',text:'¡Ya me has ayudado hoy! Mañana tendré otro encargo para ti.'});
  const cab=`${e.img?`<img src="${e.img}" style="width:100%;max-width:560px;display:block;margin:6px auto">`:''}${e.html||''}`;
  const datos=`<div style="background:#fff3cf;border-radius:12px;padding:8px 12px;margin:4px 0 6px;font-size:18px">📋 ${esc(e.intro)}</div>`+cab;
  const r0=await say({face:'👒',name:(e.reto?'🔥 Reto: ':'📋 ')+e.titulo,text:(e.reto?'Hoy te traigo un reto de los difíciles. Piensa con calma: si te atascas, te daré una pista. ':'')+e.intro,html:cab,buttons:[{t:'Ahora no'},{t:'¡Vamos!',cls:'primary'}]}); if(r0!==1) return;
  let ganados=0;
  for(let i=E.r.length;i<e.preguntas.length;i++){ const Q=e.preguntas[i]; let intento=0;
    while(true){ const r=await say({face:'👒',name:`Pregunta ${i+1} de ${e.preguntas.length}`,text:Q.q,html:datos,buttons:Q.ops.map(o=>({t:o,cls:'primary'}))}); intento++;
      if(Q.ops[r]===Q.ok){ const b=intento===1?(e.reto?3:2):1; p.coins+=b; p.counters.earned+=b; ganados+=b; if(intento===1) addMastery(p,'pan',1); E.r[i]=intento; logAct(p,'ge',1,intento===1?1:0); sfxBuy(); toast(intento===1?`✅ ¡Muy bien! +${b} botones`:`✅ ¡Eso es! +${b}`); save('Encargo de la granja'); break; }
      const pista=Q.pista||e.pista; await say({face:'👒',name:'Remedios',text:'Mmm, no es eso. Vuelve a mirar los datos con calma y piensa qué te preguntan.',html:(pista?`<div style="background:#e4f3ff;border-radius:12px;padding:8px 12px;margin:4px 0 6px;font-size:18px">💡 Pista: ${esc(pista)}</div>`:'')+datos,buttons:[{t:'Otra vez',cls:'primary'}]});
    } }
  if(e.prev){ G.prev={n:e.prev.n,f:e.prev.f,de:today()}; }
  if(e.reto&&typeof gjRetoHecho==='function') gjRetoHecho(p,G,E);
  G.encH=(G.encH||[]).filter(x=>x.f!==today()||!!x.reto!==!!e.reto).concat([{f:today(),t:e.titulo,n:e.preguntas.length,a:E.r.filter(x=>x===1).length,reto:!!e.reto}]).slice(-40); // historial para el alcalde y el informe
  await say({face:'👒',name:'Remedios',text:`¡Gracias por tu ayuda! Has ganado ${ganados} botones.${e.prev?` Por cierto: si das de comer cada día a ${e.prev.n}, crecerá el día que has calculado. ¡Ya veremos si aciertas!`:''}`});
  addNews(p,e.reto?'🔥':'📋',e.reto?'ha resuelto un reto de Remedios en la granja':'ha ayudado a Remedios con un encargo de la granja'); save('Encargo de la granja hecho'); if(typeof showRankUps==='function') await showRankUps(); gcBarra();
}
/* previsión: si el animal crece el día que calculó, premio (lo llama gcCuenta al cambiar de etapa) */
function gjPrevision(p,G,a){ const v=G.prev; if(!v||v.n!==a.n) return; G.prev=null;
  if(v.f===today()){ p.coins+=5; p.counters.earned+=5; setTimeout(()=>say({face:'👒',name:'Remedios',text:`¡${a.n} ha crecido justo el día que calculaste! Tu previsión era perfecta. Te doy 5 botones de premio.`}),2500); }
  else setTimeout(()=>toast(`${a.n} ha crecido. ¡Tu previsión decía otro día, pero casi!`,3200),2500); }
