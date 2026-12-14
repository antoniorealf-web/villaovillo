"use strict";
/* =========================================================
   GRANJA · retos de Remedios para el grupo 9 (desde el 14 dic 2026)
   - Además del encargo de cada día (que sigue igual), los martes, jueves y sábados (gjDiaReto) Remedios trae un reto:
     problemas de varios pasos, lógica, revisar el trabajo de Hilo y datos que faltan. Grupo 9: GJ_RETO9; grupo 6:
     GJ_RETO6 (más corto y sencillo: leer y pensar). Mismo formato que GJ_ENC9 ({titulo, intro, img?, html?,
     preguntas:[{q, ok, ops, pista?}], pista?}) con e.reto.
   - Se acumulan: los retos de esos días que no ha hecho siguen pendientes (como mucho los 3 últimos, GJ_RETO_MAX).
     Datos en G.retos = {ini, hechos:[días], act:{f, e, r}}: ini = primer día que entró en su corral (antes no cuenta),
     act = el reto empezado (no cambia hasta terminarlo). Botón «🔥 Reto de Remedios (n)» en la barra del corral.
   - Premio: 3 botones por acierto a la primera (1 después) y 1 de maestría de Panadería. Tras un fallo,
     Remedios enseña la pista de esa pregunta (o la del reto).
   ========================================================= */
function gjDiaReto(f){ return [2,4,6].includes(new Date(f+'T12:00:00').getDay()); }
const GJ_FEM={gallina:1,oveja:1,cabra:1,vaca:1};
function gjEl(k,may){ const a=GJ_FEM[k]?'la':'el'; return (may?a[0].toUpperCase()+a.slice(1):a)+' '+GJ_SING[k]; } // la vaca, El cerdo
function gjDeEl(k){ return GJ_FEM[k]?'de la '+GJ_SING[k]:'del '+GJ_SING[k]; }
function gjLos(k){ return (GJ_FEM[k]?'las ':'los ')+GJ_ESP[k].n.toLowerCase(); }
function gjHora(min){ return Math.floor(min/60)+':'+String(min%60).padStart(2,'0'); }
const GJ_RETO9=[
  /* 1. Revisar el trabajo de Hilo: copió mal un dato de la gráfica y sumó con ese dato */
  function hiloCopia(G,R,real,p,nv=4){ const dias=gjDias(6), et=dias.map(gjDiaCorto); let v=gjSerie(G,'pr','huevo',6); const mio=real&&v.reduce((s,x)=>s+x,0)>=6; if(!mio) v=et.map(()=>2+Math.floor(R()*6));
    const i=Math.floor(R()*6), mal=v.slice(), d=[2,3,-2,4][Math.floor(R()*4)]; mal[i]=Math.max(0,v[i]+d); if(mal[i]===v[i]) mal[i]=v[i]+2;
    const dos=nv>=5, i2=dos?(i+1+Math.floor(R()*5))%6:-1; if(dos){ mal[i2]=v[i2]+[1,-1,2][Math.floor(R()*3)]; if(mal[i2]<0||mal[i2]===v[i2]) mal[i2]=v[i2]+1; }
    const tot=v.reduce((s,x)=>s+x,0), totH=mal.reduce((s,x)=>s+x,0);
    const tabla=`<table style="margin:8px auto;border-collapse:collapse;font-size:17px;font-family:'Patrick Hand',cursive" border="1" cellpadding="5"><tr><th colspan="2">📓 Cuaderno de Hilo</th></tr>${et.map((x,j)=>`<tr><td>${GJ_DLARGO[x]}</td><td>${mal[j]} ${mal[j]===1?'huevo':'huevos'}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>${totH} huevos</b></td></tr></table>`;
    return {titulo:'Revisa el cuaderno de Hilo',intro:`Hilo ha copiado en su cuaderno los huevos de ${mio?'tus gallinas':'las gallinas de mi prima'} y ha hecho la suma. ${dos?'Pero creo que ha copiado mal más de un número':'Pero creo que ha copiado mal un número'}. ¡Compáralo con la gráfica!`,
      img:gjGrafica({titulo:'🥚 Huevos de cada día',etiquetas:et,valores:v,color:'#f4d58a'}),html:tabla,
      preguntas:[dos?Object.assign({q:'¿Cuántos días copió mal Hilo?',pista:'Mira día por día: el número de la barra y el del cuaderno tienen que ser iguales.'},gjOpc('2',['1','3','4'])):Object.assign({q:'¿Qué día copió mal Hilo?',pista:'Mira día por día: el número de la barra y el del cuaderno tienen que ser iguales.'},gjOpc(GJ_DLARGO[et[i]],et.filter((x,j)=>j!==i).slice(0,3).map(x=>GJ_DLARGO[x]))),
        Object.assign({q:dos?'Con los números bien copiados, ¿cuántos huevos hubo en total?':'Con el número bien copiado, ¿cuántos huevos hubo en total?',pista:dos?'Suma otra vez los números de la gráfica, no los del cuaderno.':`Puedes sumar todo de nuevo o arreglar la suma de Hilo: quita lo que puso de más (o añade lo que le faltó) el ${GJ_DLARGO[et[i]]}.`},gjNums(tot,R,[totH-tot,1,-1,2])),
        Object.assign({q:'¿Cuántos huevos de diferencia hay entre el total de Hilo y el de verdad?'},gjNums(Math.abs(totH-tot),R,[1,-1,2,tot-Math.abs(totH-tot)]))]}; },
  /* 2. Patas y cabezas */
  function patas(G,R,real,p,nv=4){ const par=[['gallina','conejo'],['pato','oveja'],['gallina','cerdo']][Math.floor(R()*3)], mx=nv<=2?3:nv>=5?11:6, a=2+Math.floor(R()*mx), b=2+Math.floor(R()*mx);
    const cab=a+b, pat=2*a+4*b, A=GJ_ESP[par[0]].n.toLowerCase(), B=GJ_ESP[par[1]].n.toLowerCase();
    return {titulo:'Cabezas y patas',intro:`Remedios ha contado ${gjLos(par[0])} y ${gjLos(par[1])} del corral de su prima. Ha contado ${cab} cabezas y ${pat} patas.`,
      pista:`Imagina que todos fueran ${A}: ¿cuántas patas habría? Cada ${GJ_SING[par[1]]} tiene 2 patas más que ${GJ_FEM[par[0]]?'una':'un'} ${GJ_SING[par[0]]}. Las patas que sobran te dicen cuántos ${B} hay.`,
      preguntas:[Object.assign({q:`Si todos fueran ${A} (2 patas cada ${GJ_FEM[par[0]]?'una':'uno'}), ¿cuántas patas habría?`},gjNums(2*cab,R,[2,-2,cab])),
        Object.assign({q:`¿${GJ_FEM[par[1]]?'Cuántas':'Cuántos'} ${B} hay?`},gjNums(b,R,[1,-1,a-b||2])),Object.assign({q:`¿Y ${GJ_FEM[par[0]]?'cuántas':'cuántos'} ${A}?`},gjNums(a,R,[1,-1,2]))]}; },
  /* 3. Horario de la tarde */
  function horario(G,R,real,p,nv=4){ const n=real&&G.an.length>=2?G.an.length:3+Math.floor(R()*3), ini=17*60+(nv<=3?[0,10,20,30]:[5,20,35,40,50])[Math.floor(R()*(nv<=3?4:5))];
    const com=2*n, beb=5, car=3*n, lim=nv>=5?12:0, fin=ini+com+beb+car+lim, merienda=fin+[7,12,-6,-9][Math.floor(R()*4)], sobra=merienda-fin;
    return {titulo:'La tarde en el corral',intro:`Empiezas a cuidar ${real&&G.an.length>=2?'a tus':'a'} ${n} animales a las ${gjHora(ini)}. Dar de comer tarda 2 minutos por animal, llenar el bebedero 5 minutos y acariciar 3 minutos por animal.${lim?' Además, limpiar el gallinero tarda '+lim+' minutos.':''} La merienda es a las ${gjHora(merienda)}.`,
      preguntas:[Object.assign({q:'¿Cuántos minutos tardas en hacerlo todo?',pista:'Calcula cada cosa por separado (comida, bebedero, caricias'+(lim?', gallinero':'')+') y súmalo.'},gjNums(com+beb+car+lim,R,[-beb,n,5,-n])),
        Object.assign({q:'¿A qué hora terminas?',pista:`Suma los minutos a las ${gjHora(ini)}. Si pasas de 60 minutos, cambia de hora.`},gjOpc(gjHora(fin),[gjHora(fin+10),gjHora(fin-5),gjHora(fin+1),gjHora(ini+com+car)].filter(x=>x!==gjHora(fin)))),
        Object.assign({q:sobra>=0?'¿Cuántos minutos te sobran antes de la merienda?':'¿Cuántos minutos llegas tarde a la merienda?'},gjNums(Math.abs(sobra),R,[1,-1,5,10]))]}; },
  /* 4. La cesta que crece y que se gasta */
  function cestaCrece(G,R,real,p,nv=4){ const M=3+Math.floor(R()*(nv>=5?4:3)), k=1+Math.floor(R()*(M-1)), N=M+2+Math.floor(R()*(nv>=5?14:6));
    let st=N, d=0, q3=null; for(let dia=1;dia<=30;dia++){ st+=k; if(st<M) break; st-=M; d++; if(dia===3) q3=st; }
    if(q3===null) return null;
    return {titulo:'¿Para cuántos días hay comida?',intro:`En la cesta hay ${N} verduras. Cada mañana el huerto da ${k} ${k===1?'verdura más':'verduras más'}, y luego das de comer a ${M} animales: 1 verdura cada uno.`,
      pista:'Haz una tabla con una fila por día: lo que había, lo que recoges, lo que comen y lo que queda.',
      preguntas:[Object.assign({q:'Al final de cada día, ¿cuántas verduras hay menos que el día anterior?'},gjNums(M-k,R,[1,-1,k])),
        Object.assign({q:'¿Cuántas verduras quedan al final del tercer día?'},gjNums(q3,R,[k,-1,M,1])),
        Object.assign({q:'¿Cuántos días seguidos puedes dar de comer a todos?'},gjNums(d,R,[1,-1,2]))]}; },
  /* 5. Lógica: quién vive en cada cercado */
  function cercados(G,R,real,p,nv=4){ const C=nv>=5?5:4, ks=['vaca','oveja','cerdo','cabra','gallina','conejo'].sort(()=>R()-.5).slice(0,C);
    const perms=[]; (function pm(a,r){ if(!r.length) return perms.push(a); r.forEach((x,i)=>pm(a.concat([x]),r.filter((_,j)=>j!==i))); })([],ks);
    const sol=perms[Math.floor(R()*perms.length)], pos=(p,k)=>p.indexOf(k);
    const tipos=[()=>{ const k=ks[Math.floor(R()*C)]; const e=pos(sol,k)===0||pos(sol,k)===C-1; return e?{t:`${gjEl(k,1)} está en un extremo.`,f:p=>pos(p,k)===0||pos(p,k)===C-1}:{t:`${gjEl(k,1)} no está en ningún extremo.`,f:p=>pos(p,k)>0&&pos(p,k)<C-1}; },
      ()=>{ const i=Math.floor(R()*(C-1)), a=sol[i], b=sol[i+1]; return {t:`${gjEl(a,1)} está justo a la izquierda ${gjDeEl(b)}.`,f:p=>pos(p,a)+1===pos(p,b)}; },
      ()=>{ const a=ks[Math.floor(R()*C)], b=ks.filter(x=>x!==a)[Math.floor(R()*(C-1))]; if(Math.abs(pos(sol,a)-pos(sol,b))===1) return null; return {t:`${gjEl(a,1)} no está al lado ${gjDeEl(b)}.`,f:p=>Math.abs(pos(p,a)-pos(p,b))!==1}; },
      ()=>{ const k=ks[Math.floor(R()*C)]; return {t:`${gjEl(k,1)} está en el cercado ${pos(sol,k)+1}.`,f:p=>pos(p,k)===pos(sol,k),fija:1}; }];
    let pistas=[], vale=perms, fijas=0;
    for(let n=0;n<(C>4?90:40)&&vale.length>1;n++){ const c=tipos[Math.floor(R()*4)](); if(!c||pistas.some(x=>x.t===c.t)) continue; if(c.fija&&fijas) continue; const v2=vale.filter(c.f); if(v2.length===vale.length) continue; vale=v2; pistas.push(c); if(c.fija) fijas++; }
    if(vale.length!==1||pistas.length<3||pistas.length>(C>4?6:5)) return null;
    const caja=`<div style="display:flex;gap:6px;justify-content:center;margin:8px 0">${[...Array(C)].map((_,i0)=>{ const i=i0+1; return `<div style="width:80px;height:60px;border:3px solid #8a5a36;border-radius:8px;background:#e9f5d9;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700">${i}</div>`; }).join('')}</div><div style="font-size:18px;line-height:1.5">${pistas.map(x=>'• '+esc(x.t)).join('<br>')}</div>`;
    const op=k=>ks.filter(x=>x!==k).map(x=>gjEl(x,1)), q1=sol[0], q3=sol[2];
    return {titulo:'¿Quién vive en cada cercado?',intro:`La prima de Remedios tiene ${C} cercados en fila, del 1 (a la izquierda) al ${C}. En cada uno vive un animal: ${ks.map(k=>gjEl(k)).join(', ').replace(/, ([^,]*)$/,' y $1')}. Lee las pistas.`,html:caja,
      pista:'Empieza por la pista más segura y prueba a colocar los animales. Si una colocación rompe otra pista, cámbiala.',
      preguntas:[Object.assign({q:'¿Quién vive en el cercado 1?'},gjOpc(gjEl(q1,1),op(q1))),Object.assign({q:'¿Y en el cercado 3?'},gjOpc(gjEl(q3,1),op(q3)))]}; },
  /* 6. Leche en botellas: unidades y lo que sobra */
  function botellas(G,R,real,p,nv=4){ const v=3+Math.floor(R()*3), c=(nv>=5?[250,750]:[500,750])[Math.floor(R()*2)], d=3+Math.floor(R()*3), tot=(v*1000+c)*d, bot=nv<=3?1000:nv>=5?[750,500][Math.floor(R()*2)]:[500,1000][Math.floor(R()*2)], nb=Math.floor(tot/bot), sob=tot-nb*bot;
    return {titulo:'Embotellar la leche',intro:`La vaca da ${v} litros al día y la cabra ${c} mililitros. Remedios guarda la leche de ${d} días y la mete en botellas de ${bot===1000?'1 litro':bot+' mililitros'}.`,
      preguntas:[Object.assign({q:'¿Cuántos mililitros dan entre las dos en un día?',pista:'1 litro son 1000 mililitros: pasa primero los litros de la vaca a mililitros.'},gjOpc(v*1000+c,[v*1000,v*100+c,v+c])),
        Object.assign({q:`¿Y en los ${d} días?`},gjNums(tot,R,[v*1000+c,-1000,500])),
        Object.assign({q:'¿Cuántas botellas llenas del todo?',pista:`Cuenta cuántas veces caben ${bot} ml en el total (puedes ir sumando ${bot} en ${bot}).`},gjNums(nb,R,[1,-1,2])),
        Object.assign({q:'¿Cuántos mililitros sobran sin botella?'},gjNums(sob,R,[250,-250,500,bot]))]}; },
  /* 7. El dato que falta */
  function datoFalta(G,R){ const hoyH=8+Math.floor(R()*10), g=2+Math.floor(R()*4), d=2+Math.floor(R()*4);
    return {titulo:'¿Se puede calcular?',intro:`Remedios dice: «Hoy tengo ${hoyH} huevos en la cesta. Cada gallina pone 1 huevo al día. ¿Cuántos huevos tendré dentro de ${d} días si no gasto ninguno?»`,
      preguntas:[Object.assign({q:'Para responder, ¿qué dato le falta a Remedios?',pista:'Piensa qué tendrías que multiplicar: huevos por gallina × gallinas × días.'},gjOpc('Cuántas gallinas tiene',['De qué color son los huevos','Cuántos huevos tiene hoy','Cuántos días faltan'])),
        Object.assign({q:`Remedios te dice que tiene ${g} gallinas. ¿Cuántos huevos pondrán en ${d} días?`},gjNums(g*d,R,[g,d,-g,hoyH])),
        Object.assign({q:'¿Cuántos huevos tendrá entonces en la cesta?'},gjNums(hoyH+g*d,R,[-hoyH,g,d,1]))]}; }
];

/* ---------- retos que se acumulan ---------- */
const GJ_RETO_MAX=3;
function gjRetoIni(G){ G.retos=G.retos||{ini:today(),hechos:[]}; return G.retos; }
function gjRetosPend(q){ const G=gcLee(q); if(!G) return []; const Rt=G.retos||{ini:today(),hechos:[]}, h=dayNum(today()), ini=Math.max(dayNum(Rt.ini),h-21), out=[];
  for(let d=ini;d<=h;d++){ const f=new Date(d*864e5).toISOString().slice(0,10); if(gjDiaReto(f)&&!Rt.hechos.includes(f)) out.push(f); }
  const res=out.slice(-GJ_RETO_MAX); if(Rt.act&&!res.includes(Rt.act.f)&&!Rt.hechos.includes(Rt.act.f)) res.unshift(Rt.act.f); return res; }
function gjRetoSiguiente(p){ const G=gcIni(p), Rt=gjRetoIni(G), pend=gjRetosPend(p); if(!pend.length) return null;
  if(Rt.act&&pend.includes(Rt.act.f)) return Rt.act;
  const f=pend[0], nv=Math.min(5,gjNivE(p)+1), L=p.age<=7?gjPool([GJ_RETO6],GJ_NIVR6,nv):gjPool([GJ_RETO9],GJ_NIVR9,nv), R=gjAzar(dayNum(f)*53+p.name.length*11), real=gjDatosReales(G)||G.an.length>=3;
  let e=null; for(let i=0;i<L.length*2&&!e;i++){ const fn=L[(Rt.hechos.length+i)%L.length]; try{ e=fn(G,R,real,p,nv); }catch(err){ e=null; } }
  if(!e) return null; e.reto=true; e.nv=nv; e.preguntas.forEach(x=>{ if(p.age<=7) x.ops=[x.ok,...x.ops.filter(o=>o!==x.ok)].slice(0,3); x.ops=x.ops.sort(()=>R()-.5); });
  Rt.act={f,e,r:[]}; saveQuiet(); return Rt.act; }
function gjRetoHecho(p,G,E){ const Rt=gjRetoIni(G); if(!Rt.hechos.includes(E.f)) Rt.hechos.push(E.f); Rt.hechos=Rt.hechos.slice(-60); Rt.act=null; }
async function gjHacerReto(){ const p=P(); if(!p||GC.vis||VISIT||REMOTO) return; const E=gjRetoSiguiente(p);
  if(!E) return say({face:'👒',name:'Remedios',text:'No tengo ningún reto ahora. ¡Los traigo los martes, jueves y sábados!'});
  await gjHacerEncargo(E); gcBarra(); }

/* ---------- retos para el grupo 6: leer con calma y pensar un poquito ---------- */
const GJ_RETO6=[
  /* 1. Hilo contó mal un día (pictograma) */
  function hiloCuenta6(G,R,real,p,nv=2){ const nd=nv>=3?5:3, dias=gjDias(nd), et=dias.map(gjDiaCorto); let v=gjSerie(G,'pr','huevo',nd); if(!(real&&v.reduce((s,x)=>s+x,0)>=3)) v=et.map(()=>1+Math.floor(R()*(nv>=4?6:4)));
    const i=Math.floor(R()*nd), mal=v.slice(); mal[i]=v[i]+1;
    return {titulo:'Hilo ha contado mal',intro:'Hilo ha contado los huevos de cada día. Pero en un día se ha equivocado. ¡Míralo bien!',
      img:gjGrafica({titulo:'Huevos de cada día',etiquetas:et,valores:v,picto:true,icono:'🥚'}),
      html:`<div style="font-family:'Patrick Hand',cursive;font-size:21px;text-align:center;line-height:1.5">📓 Hilo dice:<br>${et.map((x,j)=>`${GJ_DLARGO[x]}: ${mal[j]} ${mal[j]===1?'huevo':'huevos'}`).join('<br>')}</div>`,
      pista:'Cuenta los huevos de cada día con el dedo y compara con lo que dice Hilo.',
      preguntas:[Object.assign({q:'¿Qué día se equivocó Hilo?'},gjOpc(GJ_DLARGO[et[i]],et.filter((x,j)=>j!==i).slice(0,2).map(x=>GJ_DLARGO[x]))),
        Object.assign({q:`¿Cuántos huevos hubo de verdad el ${GJ_DLARGO[et[i]]}?`},gjNums(v[i],R,[1,2,-1]))]}; },
  /* 2. ¿Quién está en medio? (3 cercados) */
  function cercados6(G,R){ const ks=['vaca','oveja','cerdo','cabra','gallina','conejo'].sort(()=>R()-.5).slice(0,3), sol=ks.slice().sort(()=>R()-.5);
    const pistas=[`${gjEl(sol[0],1)} está a la izquierda del todo.`,`${gjEl(sol[2],1)} no está al lado ${gjDeEl(sol[0])}.`];
    return {titulo:'¿Quién está en medio?',intro:`Hay 3 corrales en fila. En cada uno vive un animal: ${gjEl(ks[0])}, ${gjEl(ks[1])} y ${gjEl(ks[2])}. Lee las pistas.`,
      html:`<div style="display:flex;gap:6px;justify-content:center;margin:8px 0">${[1,2,3].map(()=>'<div style="width:80px;height:56px;border:3px solid #8a5a36;border-radius:8px;background:#e9f5d9"></div>').join('')}</div><div style="font-size:21px;line-height:1.5">${pistas.map(x=>'• '+esc(x)).join('<br>')}</div>`,
      pista:'Coloca primero el animal de la izquierda. Luego piensa: ¿quién no puede estar a su lado?',
      preguntas:[Object.assign({q:'¿Quién está a la derecha del todo?'},gjOpc(gjEl(sol[2],1),[gjEl(sol[0],1),gjEl(sol[1],1)])),Object.assign({q:'¿Y quién está en medio?'},gjOpc(gjEl(sol[1],1),[gjEl(sol[0],1),gjEl(sol[2],1)]))]}; },
  /* 3. Contar patas */
  function patas6(G,R,real,p,nv=3){ const g=1+Math.floor(R()*(nv>=4?4:nv<=2?2:3)), c=1+Math.floor(R()*(nv>=4?3:nv<=2?1:2)), tot=2*g+4*c;
    return {titulo:'¡Cuántas patas!',intro:`En el corral hay ${g} ${g===1?'gallina':'gallinas'} 🐔 y ${c} ${c===1?'conejo':'conejos'} 🐇. Las gallinas tienen 2 patas. Los conejos tienen 4.`,
      pista:'Cuenta primero las patas de las gallinas, luego las de los conejos, y júntalas.',
      preguntas:[Object.assign({q:'¿Cuántas patas tienen las gallinas entre todas?'},gjNums(2*g,R,[1,2,-1])),Object.assign({q:'¿Cuántas patas hay en total?'},gjNums(tot,R,[2,-2,1]))]}; },
  /* 4. Repartir */
  function reparto6(G,R,real,p,nv=3){ const n=2+Math.floor(R()*(nv>=4?3:2)), cada=2+Math.floor(R()*(nv>=4?3:2)), z=n*cada;
    return {titulo:'Repartir la comida',intro:`Tienes ${z} zanahorias 🥕 y ${n} conejos 🐇. Quieres darles a todos lo mismo, sin que sobre ninguna.`,
      pista:'Da una zanahoria a cada conejo, luego otra a cada uno… hasta que se acaben.',
      preguntas:[Object.assign({q:'¿Cuántas zanahorias le tocan a cada conejo?'},gjNums(cada,R,[1,-1,2])),Object.assign({q:'Si llega otro conejo más, ¿le tocarían más o menos a cada uno?'},gjOpc('Menos',['Más','Lo mismo']))]}; },
  /* 5. Leer una historia y ordenar */
  function historia6(G,R,real){ const a=real&&G.an.length?G.an[Math.floor(R()*G.an.length)]:{n:'Pipa',k:'gallina'}, ac=[['bebe agua','💧'],['come una zanahoria','🥕'],['se echa la siesta','😴']].sort(()=>R()-.5);
    return {titulo:'Lee la historia',intro:`Por la mañana, ${a.n} ${ac[0][0]}. Después, ${ac[1][0]}. Al final, ${ac[2][0]}.`,
      pista:'Vuelve a leer la historia despacio. Fíjate en las palabras «después» y «al final».',
      preguntas:[Object.assign({q:`¿Qué hace ${a.n} primero?`},gjOpc(ac[0][1]+' '+ac[0][0],[ac[1][1]+' '+ac[1][0],ac[2][1]+' '+ac[2][0]])),
        Object.assign({q:`¿Qué hace ${a.n} justo después de ${ac[0][0].replace(/^(bebe|come|se echa)/,m=>({bebe:'beber',come:'comer','se echa':'echarse'})[m])}?`},gjOpc(ac[1][1]+' '+ac[1][0],[ac[0][1]+' '+ac[0][0],ac[2][1]+' '+ac[2][0]]))]}; },
  /* 6. La frase que no sirve */
  function sobra6(G,R,real,p,nv=3){ const h=2+Math.floor(R()*(nv>=3?12:4)), m=1+Math.floor(R()*(nv>=3?6:3));
    return {titulo:'Una frase de más',intro:`En la cesta hay ${h} huevos 🥚. La vaca Lola es muy grande. Pipa pone ${m} ${m===1?'huevo más':'huevos más'}.`,
      pista:'Para contar los huevos, ¿qué frases hablan de huevos?',
      preguntas:[Object.assign({q:'¿Cuántos huevos hay ahora?'},gjNums(h+m,R,[1,-1,2])),Object.assign({q:'¿Qué frase NO sirve para contar los huevos?'},gjOpc('La vaca Lola es muy grande',[`En la cesta hay ${h} huevos`,`Pipa pone ${m} ${m===1?'huevo más':'huevos más'}`]))]}; },
  /* 7. Horas en punto */
  function hora6(G,R,real,p,nv=3){ const h=4+Math.floor(R()*3), d=1+Math.floor(R()*2), med=nv>=4&&R()<.6, y=med?' y media':'';
    return {titulo:'¿A qué hora?',intro:`Remedios empieza a dar de comer a los animales a las ${h}${med?' y media':' en punto'} 🕓. Tarda ${d} ${d===1?'hora':'horas'}.`,
      pista:'Cuenta con los dedos desde la hora de empezar: una hora más, otra más…',
      preguntas:[Object.assign({q:'¿A qué hora termina?'},gjOpc(`A las ${h+d}${y}`,[`A las ${h}${y}`,`A las ${h+d+1}${y}`,...(med?[`A las ${h+d}`]:[])])),Object.assign({q:'¿Termina antes o después de las ' +(h+d+2)+'?'},gjOpc('Antes',['Después','A la misma hora']))]}; }
];
