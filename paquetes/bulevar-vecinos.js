"use strict";
/* =========================================================
   VECINOS DEL BULEVAR: BELLOTA LA ARDILLA 🐿️ Y ROQUE EL ZORRO 🦊 (desde el 20 dic 2026; llegan el 8 ene 2027)
   Contenido en contenido/bellota.js (BELLOTA, BELLOTA_RESP) y contenido/roque.js (ROQUE_VIAJES, ROQUE_TROLAS).
   - Bellota, «la del porqué»: cada día ofrece tres preguntas curiosas sin ver; la niña elige una, Bellota la contesta
     (texto del grupo 6 o 9) y hace una pregunta. A la primera: 1 botón y 1 de maestría de Biblioteca (una al día).
     «Preguntarle algo»: la niña escribe su pregunta (como mucho 3 sin contestar); sale en el informe con su id.
     Claude prepara la respuesta en BELLOTA_RESP[id] = {e, r}, el alcalde la revisa y se publica; Bellota la cuenta al hablar con ella.
   - Roque, «el viajero»: una novedad al día. Dos de cada tres, un viaje (deja una postal y hace una pregunta:
     1 botón y 1 de Biblioteca a la primera); uno de cada tres, «¿verdad o trola?» (encontrar la frase falsa: 2 botones
     y 1 de Biblioteca a la primera). «Mis postales» enseña la colección. Cuando se acaban, repasa sin premio.
   Datos en paqDatosNina(p,'bulevar'): bel {vistas, hoy:{f, ops, hecha, id}}, roq {vistas, trolas, n, hoy:{f, tipo, id, hecho}},
   preg [{id, f, txt, vista}]. Registro p.log[día].bv = [hechas, a la primera].
   ========================================================= */
function bvG6(p){ return p.age<=7; }
function bvVec(p){ const d=bvD(p); d.bel=d.bel||{vistas:[]}; d.roq=d.roq||{vistas:[],trolas:[],n:0}; d.preg=d.preg||[]; return d; }
function bvPremio(p,b){ p.coins+=b; p.counters.earned+=b; addMastery(p,'bib',1); logAct(p,'bv',1,1); }
async function bvQuiz(p,face,nombre,P0,html){ // pregunta con 3 opciones; devuelve el número de intentos
  const ops=shuffle(P0.slice(1),Math.random); let n=0;
  while(true){ const r=await say({face,name:nombre,text:P0[0],html:html||'',buttons:ops.map(o=>({t:o,cls:'primary'}))}); n++;
    if(ops[r]===P0[1]) return n; beep(300,0.12,'triangle'); await say({face,name:nombre,text:'Mmm, no es eso. ¡Piénsalo otra vez! La respuesta estaba en lo que te he contado.'}); } }
function bvDibujoGrande(e){ return `<div style="text-align:center;font-size:84px;line-height:1.15;margin:4px 0">${e}</div>`; }

/* ---------- Bellota ---------- */
function belPorId(id){ return (window.BELLOTA||[]).find(x=>x.id===id); }
function belHoy(p){ const d=bvVec(p), B=d.bel; if(B.hoy&&B.hoy.f===today()) return B.hoy;
  const todas=(window.BELLOTA||[]).map(x=>x.id); let libres=todas.filter(id=>!B.vistas.includes(id)); if(libres.length<3) libres=libres.concat(shuffle(todas.filter(id=>!libres.includes(id)),Math.random));
  B.hoy={f:today(),ops:libres.slice(0,3),hecha:false}; saveQuiet(); return B.hoy; }
async function belContesta(p,X,premio){ const g6=bvG6(p);
  await say({face:'🐿️',name:X.q,text:g6?X.t6:X.t9,html:bvDibujoGrande(X.e)});
  const n=await bvQuiz(p,'🐿️','Bellota pregunta',X.p,bvDibujoGrande(X.e));
  if(premio){ const d=bvVec(p); if(!d.bel.vistas.includes(X.id)) d.bel.vistas.push(X.id); d.bel.hoy.hecha=true; d.bel.hoy.id=X.id;
    if(n===1){ bvPremio(p,1); sfxBuy(); toast('✅ ¡A la primera! +1 botón',2200); } else logAct(p,'bv',1,0);
    addNews(p,'🐿️',`ha descubierto con Bellota: ${X.q.toLowerCase()}`); save('Pregunta curiosa de Bellota'); }
  await say({face:'🐿️',name:'Bellota la ardilla',text:'¡Qué bien me lo paso averiguando cosas contigo! Mañana tendré más porqués.'});
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }
async function belCuriosa(p){ const H=belHoy(p);
  if(H.hecha){ const X=belPorId(H.id); const r=await say({face:'🐿️',name:'Bellota la ardilla',text:'Hoy ya hemos averiguado un porqué. ¡Mañana tendré preguntas nuevas!'+(X?' ¿Quieres que te repita el de hoy?':''),buttons:X?[{t:'No, gracias'},{t:'Repítemelo',cls:'primary'}]:[{t:'¡Vale!',cls:'primary'}]}); if(X&&r===1) await say({face:'🐿️',name:X.q,text:bvG6(p)?X.t6:X.t9,html:bvDibujoGrande(X.e)}); return; }
  const L=H.ops.map(belPorId).filter(Boolean);
  const r=await say({face:'🐿️',name:'Bellota la ardilla',text:'Hoy tengo tres preguntas que me tienen intrigada. ¿Cuál averiguamos juntas?',buttons:L.map(X=>({t:X.e+' '+X.q,cls:'primary'})).concat([{t:'Ahora no'}])});
  if(r>=L.length) return; await belContesta(p,L[r],true); }
async function belPregunta(p){ const d=bvVec(p), pend=d.preg.filter(x=>!x.vista);
  if(pend.length>=3) return say({face:'🐿️',name:'Bellota la ardilla',text:'¡Ya me has hecho tres preguntas y todavía las estoy averiguando! Cuando te conteste alguna, me puedes preguntar otra.'});
  const pr=say({face:'🐿️',name:'Pregúntale a Bellota',text:'¿Qué te gustaría saber? Escríbelo y lo averiguaré. Tardaré unos días, ¡pero te lo contaré!',
    html:`<textarea id="bel-txt" maxlength="200" rows="3" style="width:100%;font-size:20px;border-radius:12px;padding:8px;border:3px solid var(--line);font-family:inherit" placeholder="Por ejemplo: ¿por qué las vacas comen hierba?"></textarea>`,buttons:[{t:'Cancelar'},{t:'✉️ Enviar',cls:'primary'}]});
  setTimeout(()=>{ const t=$('#bel-txt'); if(t) t.focus(); },50);
  const r=await pr, txt=(($('#bel-txt')||{}).value||'').trim(); if(r!==1) return;
  if(txt.length<4) return say({face:'🐿️',name:'Bellota la ardilla',text:'¡Uy, no me ha llegado ninguna pregunta! Escríbela otra vez cuando quieras.'});
  d.preg.push({id:p.id+'-'+Date.now().toString(36),f:today(),txt:txt.slice(0,200)}); addNews(p,'✏️','le ha hecho una pregunta a Bellota'); save('Pregunta para Bellota');
  await say({face:'🐿️',name:'Bellota la ardilla',text:'¡Qué pregunta tan buena! Me la apunto en mi libreta. Voy a investigar y dentro de unos días te cuento lo que averigüe.'}); }
async function belRespuestas(p){ const d=bvVec(p);
  for(const q of d.preg.filter(x=>!x.vista&&(window.BELLOTA_RESP||{})[x.id])){ const R=BELLOTA_RESP[q.id];
    await say({face:'🐿️',name:'¡Ya lo he averiguado!',text:`Me preguntaste: «${q.txt}». ${R.r}`,html:R.e?bvDibujoGrande(R.e):''});
    q.vista=today(); addNews(p,'🐿️','ha recibido la respuesta de Bellota a su pregunta'); save('Respuesta de Bellota'); } }
async function bellotaHabla(){ const p=bvYo();
  if(!p){ const X=pick(window.BELLOTA||[{q:'¿Por qué?',t9:''}]); return say({face:'🐿️',name:'Bellota la ardilla',text:'¡Hola! Me encanta averiguar el porqué de las cosas. Por ejemplo: '+X.q+' '+(X.t9||'')}); }
  await belRespuestas(p); const H=belHoy(p);
  const r=await say({face:'🐿️',name:'Bellota la ardilla',text:H.hecha?`¡Hola, ${p.name}! Hoy ya hemos averiguado un porqué. ¿Quieres preguntarme tú algo?`:`¡Hola, ${p.name}! ¿Sabes por qué…? ¡Me encanta averiguar el porqué de las cosas! Tengo tres preguntas curiosas para hoy.`,
    buttons:[{t:'🤔 Preguntas curiosas',cls:H.hecha?'':'primary'},{t:'✏️ Preguntarle algo',cls:'primary'},{t:'¡Adiós!'}]});
  if(r===0) return belCuriosa(p); if(r===1) return belPregunta(p); }

/* ---------- Roque ---------- */
function roqViaje(id){ return (window.ROQUE_VIAJES||[]).find(x=>x.id===id); }
function roqTrola(id){ return (window.ROQUE_TROLAS||[]).find(x=>x.id===id); }
function roqHoy(p){ const d=bvVec(p), R=d.roq; if(R.hoy&&R.hoy.f===today()) return R.hoy;
  const vs=(window.ROQUE_VIAJES||[]).filter(x=>!R.vistas.includes(x.id)), ts=(window.ROQUE_TROLAS||[]).filter(x=>!R.trolas.includes(x.id));
  let tipo=(R.n%3===2&&ts.length)||!vs.length?'trola':'viaje'; if(tipo==='trola'&&!ts.length) tipo='repaso';
  const id=tipo==='viaje'?vs[0].id:tipo==='trola'?ts[0].id:pick(window.ROQUE_VIAJES||[]).id;
  R.hoy={f:today(),tipo,id,hecho:false}; saveQuiet(); return R.hoy; }
function roqPostal(X,w){ w=w||140; return `<div style="display:inline-block;width:${w}px;margin:5px;border-radius:12px;background:${X.col};border:4px solid #fffaf1;box-shadow:0 2px 0 rgba(0,0,0,.25);padding:6px 4px;text-align:center;vertical-align:top"><div style="font-size:${Math.round(w*0.36)}px;line-height:1.2">${X.e}</div><div style="font-weight:800;font-size:${w>120?17:14}px;color:#3a2a20;background:rgba(255,255,255,.7);border-radius:8px">${esc(X.lugar)}</div></div>`; }
async function roqCuentaViaje(p,X,premio){ const g6=bvG6(p);
  await say({face:'🦊',name:`Mi viaje a ${X.lugar}`,text:g6?X.t6:X.t9,html:`<div style="text-align:center">${roqPostal(X,170)}</div>`});
  const n=await bvQuiz(p,'🦊','Roque pregunta',X.p,`<div style="text-align:center">${roqPostal(X,110)}</div>`);
  if(premio){ const d=bvVec(p); if(!d.roq.vistas.includes(X.id)) d.roq.vistas.push(X.id); d.roq.n++; d.roq.hoy.hecho=true;
    if(n===1){ bvPremio(p,1); sfxBuy(); } else logAct(p,'bv',1,0);
    addNews(p,'📮',`tiene una postal nueva de Roque: ${X.lugar}`); save('Viaje de Roque');
    await say({face:'🦊',name:'Roque el zorro',text:`${n===1?'¡A la primera! Toma un botón. ':''}Y toma, para tu colección: ¡una postal de ${X.lugar}! Mañana te cuento otra aventura.`,html:`<div style="text-align:center">${roqPostal(X,150)}</div>`}); }
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }
async function roqJuegaTrola(p,T){
  await say({face:'🦊',name:'¿Verdad o trola?',text:`Hoy toca jugar. Te voy a decir tres cosas sobre ${T.tema.toLowerCase()}. Dos son verdad y una es una trola. ¿Me pillas?`,html:bvDibujoGrande(T.e)});
  const fr=T.f.map(([t,v],i)=>({t,v,i})); let n=0;
  while(true){ const r=await say({face:'🦊',name:'¿Cuál es la trola?',text:fr.map((x,i)=>`${i+1}. ${x.t}`).join('   '),html:bvDibujoGrande(T.e).replace('84px','48px'),buttons:fr.map((x,i)=>({t:`La ${i+1} es trola`,cls:'primary'}))}); n++;
    if(!fr[r].v) break; beep(300,0.12,'triangle'); await say({face:'🦊',name:'Roque el zorro',text:'¡Jeje, esa es verdad! Piensa bien: ¿cuál te suena rara? ¿Qué sabes de eso?'}); }
  const d=bvVec(p); if(!d.roq.trolas.includes(T.id)) d.roq.trolas.push(T.id); d.roq.n++; d.roq.hoy.hecho=true;
  if(n===1){ bvPremio(p,2); sfxBuy(); } else logAct(p,'bv',1,0); save('Verdad o trola de Roque');
  await say({face:'🦊',name:n===1?'¡Me has pillado a la primera!':'¡Me has pillado!',text:T.exp+(n===1?' Toma dos botones.':'')+' Recuerda: aunque algo suene bien, ¡siempre conviene comprobarlo!'});
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }
async function roqPostales(p){ const d=bvVec(p), L=(window.ROQUE_VIAJES||[]).filter(x=>d.roq.vistas.includes(x.id));
  await say({face:'🦊',name:`📮 Mis postales: ${L.length} de ${(window.ROQUE_VIAJES||[]).length}`,text:L.length?'Estas son las postales de los sitios que te he contado.':'Todavía no tienes postales. ¡Cada viaje que te cuente te dará una!',html:`<div style="text-align:center;max-height:52vh;overflow:auto">${L.map(x=>roqPostal(x,118)).join('')}</div>`}); }
async function roqueHabla(){ const p=bvYo();
  if(!p){ const X=pick(window.ROQUE_VIAJES||[]); return say({face:'🦊',name:'Roque el zorro',text:'¡Hola! He dado la vuelta al mundo con mi mochila. '+(X?X.t9:'')}); }
  const H=roqHoy(p);
  if(H.hecho){ const r=await say({face:'🦊',name:'Roque el zorro',text:`¡Hola, ${p.name}! Hoy ya te he contado mi historia. Mañana tendré otra, ¡o a lo mejor una trola!`,buttons:[{t:'📮 Mis postales',cls:'primary'},{t:'¡Adiós!'}]}); if(r===0) return roqPostales(p); return; }
  const t=H.tipo==='trola'?'¡Hola! Hoy quiero jugar a «¿verdad o trola?». Yo te cuento tres cosas y tú descubres cuál es mentira. ¿Te atreves?':H.tipo==='repaso'?'¡Ya te he contado todos mis viajes! Pero me encanta recordarlos. ¿Te cuento uno otra vez?':'¡Hola! Acabo de volver de un viaje. ¿Quieres que te lo cuente?';
  const r=await say({face:'🦊',name:'Roque el zorro',text:t,buttons:[{t:H.tipo==='trola'?'🤥 ¡A jugar!':'🗺️ Cuéntamelo',cls:'primary'},{t:'📮 Mis postales'},{t:'Ahora no'}]});
  if(r===1) return roqPostales(p); if(r!==0) return;
  if(H.tipo==='trola') return roqJuegaTrola(p,roqTrola(H.id));
  if(H.tipo==='repaso'){ const X=roqViaje(H.id); const d=bvVec(p); d.roq.hoy.hecho=true; saveQuiet(); return roqCuentaViaje(p,X,false); }
  return roqCuentaViaje(p,roqViaje(H.id),true); }

/* ---------- informe y alcalde ---------- */
{ const prev=BVP.informe; BVP.informe=function(q){ if(!q) return null; const r=prev?prev(q):{}; const d=bvL(q);
  r.bellota={vistas:(d.bel&&d.bel.vistas||[]).length,de:(window.BELLOTA||[]).length,hoy:d.bel&&d.bel.hoy&&d.bel.hoy.f===today()?(d.bel.hoy.hecha?'hecha':'sin hacer'):null};
  r.preguntasParaBellota=(d.preg||[]).map(x=>({id:x.id,dia:x.f,pregunta:x.txt,contestada:!!(window.BELLOTA_RESP||{})[x.id],vista:!!x.vista}));
  r.roque={postales:(d.roq&&d.roq.vistas||[]).length,de:(window.ROQUE_VIAJES||[]).length,trolas:(d.roq&&d.roq.trolas||[]).length,deTrolas:(window.ROQUE_TROLAS||[]).length};
  return r; }; }
{ const prev=BVP.alcalde; BVP.alcalde=function(box){ if(prev) prev(box); const b=box('🐿️🦊 Bellota y Roque');
  b.append(el('div','counter','Bellota contesta una pregunta curiosa al día y Roque cuenta un viaje (con postal) o juega a «verdad o trola». Las preguntas que las niñas le escriben a Bellota salen aquí y en el informe: pégame el informe y te preparo las respuestas para que las revises.'));
  DB.profiles.filter(Boolean).forEach(q=>{ const d=bvL(q), pr=d.preg||[];
    b.append(el('div','',`<b>${esc(q.name)}</b>: 🐿️ ${(d.bel&&d.bel.vistas||[]).length} de ${(window.BELLOTA||[]).length} porqués · 📮 ${(d.roq&&d.roq.vistas||[]).length} de ${(window.ROQUE_VIAJES||[]).length} postales · 🤥 ${(d.roq&&d.roq.trolas||[]).length} trolas`));
    if(pr.length) b.append(el('div','counter','✏️ Sus preguntas: '+pr.map(x=>`«${esc(x.txt)}» (${x.f.slice(8)}/${x.f.slice(5,7)}${(window.BELLOTA_RESP||{})[x.id]?x.vista?', ya contestada':', respuesta publicada':', esperando respuesta'})`).join(' · '))); }); }; }
