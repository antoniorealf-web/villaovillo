"use strict";
/* =========================================================
   VECINOS DEL BULEVAR: BELLOTA LA ARDILLA 🐿️ Y ROQUE EL ZORRO 🦊 (desde el 20 dic 2026; llegan el 8 ene 2027)
   Contenido en contenido/bellota.js (BELLOTA, BELLOTA_RESP) y contenido/roque.js (ROQUE_PAISES, ROQUE_TROLAS).
   - Bellota, «la del porqué»: cada día ofrece tres preguntas curiosas sin ver; la niña elige una, Bellota la contesta
     (texto del grupo 6 o 9) y hace una pregunta. A la primera: 1 botón y 1 de maestría de Biblioteca (una al día).
     «Preguntarle algo»: la niña escribe su pregunta (como mucho 3 sin contestar); sale en el informe con su id.
     Claude prepara la respuesta como un cuento corto con dibujos en BELLOTA_RESP[id] = {e, tit, pags:[{t, im, z}], p, fin, adios} (o {e, r}, solo texto),
     el alcalde la revisa y se publica; Bellota la cuenta al hablar con ella y se puede releer en «Mis preguntas».
   - Roque, «el viajero»: está todos los días. Cada país es un viaje de tres días (capítulos de ROQUE_PAISES; el primero
     con el mapa del mundo y la ficha del país). Cada día, una pregunta: a la primera, 1 botón y 1 de Biblioteca. La postal
     llega al acertar a la primera las tres; las falladas se repasan otro día. Tras cada postal, un día de «¿verdad o trola?»
     (2 botones y 1 de Biblioteca a la primera). «Mis postales»: el álbum y el mapa con los sitios visitados.
     Sin países nuevos, recuerda uno sin premio. Si no juega un día, no se pierde nada: sigue donde lo dejó.
   Datos en paqDatosNina(p,'bulevar'): bel {vistas, hoy:{f, ops, hecha, id}}, roq {postales, pais:{id, cap, ok:[3]}, trolaToca, trolas, hoy:{f, tipo, id, cap, hecho}},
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
/* La respuesta es un cuento corto con dibujos (BELLOTA_RESP[id] = {e, tit, pags:[{t, im, z}], p}); si faltan las imágenes, lo cuenta con diálogos */
async function belCuento(p,R){ const g6=bvG6(p), tit=R.tit||'¡Ya lo he averiguado!';
  if(typeof rqLibro==='function'&&typeof MQ!=='undefined'&&MQ.lista){ const v=MQ.J&&MQ.J.v||1; return rqLibro(tit,R.pags.map(x=>({t:x.t,im:`${MQ.dir}ct_${x.im}.webp?v=${v}`,z:x.z||null})),g6,R.fin||'¡Vale!','🐿️'); }
  for(const x of R.pags) await say({face:'🐿️',name:tit,text:x.t,html:R.e?bvDibujoGrande(R.e):''}); return true; }
async function belRespuestas(p){ const d=bvVec(p);
  for(const q of d.preg.filter(x=>!x.vista&&(window.BELLOTA_RESP||{})[x.id])){ const R=BELLOTA_RESP[q.id];
    if(R.pags){ const r=await say({face:'🐿️',name:'¡Ya lo he averiguado!',text:`¡${p.name}, tengo tu respuesta! Me preguntaste: «${R.tit||q.txt}». He investigado un montón y te lo voy a contar como un cuento.`,html:R.e?bvDibujoGrande(R.e):'',buttons:[{t:'Luego'},{t:'📖 ¡Cuéntamelo!',cls:'primary'}]}); if(r!==1) return;
      while(!await belCuento(p,R)){ const s=await say({face:'🐿️',name:'Bellota la ardilla',text:'¡Espera, que falta un trozo! ¿Seguimos?',buttons:[{t:'Luego'},{t:'📖 Seguir con el cuento',cls:'primary'}]}); if(s!==1) return; }
      if(R.p) await bvQuiz(p,'🐿️','Bellota pregunta',R.p,bvDibujoGrande(R.e||'🤔')); }
    else await say({face:'🐿️',name:'¡Ya lo he averiguado!',text:`Me preguntaste: «${q.txt}». ${R.r}`,html:R.e?bvDibujoGrande(R.e):''});
    q.vista=today(); addNews(p,'🐿️','ha recibido la respuesta de Bellota a su pregunta'); save('Respuesta de Bellota');
    if(R.pags) await say({face:'🐿️',name:'Bellota la ardilla',text:R.adios||'¡Me ha encantado investigar tu pregunta! Si quieres volver a leerla, pídemelo cuando quieras.'}); } }
/* volver a leer las respuestas ya contadas (sin premio) */
async function belMisPreguntas(p){ const L=bvVec(p).preg.filter(x=>x.vista&&(window.BELLOTA_RESP||{})[x.id]);
  const r=await say({face:'🐿️',name:'Tus preguntas',text:'¿Cuál quieres que te vuelva a contar?',buttons:L.map(q=>{ const R=BELLOTA_RESP[q.id]; return {t:`${R.e||'❓'} ${R.tit||q.txt}`,cls:'primary'}; }).concat([{t:'Ahora no'}])}); if(r>=L.length) return;
  const R=BELLOTA_RESP[L[r].id]; if(R.pags) return belCuento(p,R); return say({face:'🐿️',name:'Bellota la ardilla',text:R.r,html:R.e?bvDibujoGrande(R.e):''}); }
async function bellotaHabla(){ const p=bvYo();
  if(!p){ const X=pick(window.BELLOTA||[{q:'¿Por qué?',t9:''}]); return say({face:'🐿️',name:'Bellota la ardilla',text:'¡Hola! Me encanta averiguar el porqué de las cosas. Por ejemplo: '+X.q+' '+(X.t9||'')}); }
  await belRespuestas(p); const H=belHoy(p), mias=bvVec(p).preg.some(x=>x.vista&&(window.BELLOTA_RESP||{})[x.id]);
  const r=await say({face:'🐿️',name:'Bellota la ardilla',text:H.hecha?`¡Hola, ${p.name}! Hoy ya hemos averiguado un porqué. ¿Quieres preguntarme tú algo?`:`¡Hola, ${p.name}! ¿Sabes por qué…? ¡Me encanta averiguar el porqué de las cosas! Tengo tres preguntas curiosas para hoy.`,
    buttons:[{t:'🤔 Preguntas curiosas',cls:H.hecha?'':'primary'},{t:'✏️ Preguntarle algo',cls:'primary'}].concat(mias?[{t:'📖 Mis preguntas'}]:[],[{t:'¡Adiós!'}])});
  if(r===0) return belCuriosa(p); if(r===1) return belPregunta(p); if(mias&&r===2) return belMisPreguntas(p); }

/* ---------- Roque ---------- */
function roqPais(id){ return (window.ROQUE_PAISES||[]).find(x=>x.id===id); }
function roqTrola(id){ return (window.ROQUE_TROLAS||[]).find(x=>x.id===id); }
function roqD(p){ const R=bvVec(p).roq; R.postales=R.postales||[]; R.trolas=R.trolas||[]; return R; }
/* La novedad de hoy: capítulo del país en curso (o repaso de una pregunta fallada) o, tras cada postal, una trola */
function roqHoy(p){ const R=roqD(p); if(R.hoy&&R.hoy.f===today()) return R.hoy;
  const ts=(window.ROQUE_TROLAS||[]).filter(x=>!R.trolas.includes(x.id)); let h;
  if(R.trolaToca&&ts.length) h={tipo:'trola',id:ts[0].id};
  else { R.trolaToca=false;
    if(!R.pais){ const sig=(window.ROQUE_PAISES||[]).find(x=>!R.postales.includes(x.id)); if(sig) R.pais={id:sig.id,cap:0,ok:[0,0,0]}; }
    if(R.pais){ const P0=R.pais, cap=P0.cap<3?P0.cap:P0.ok.findIndex(x=>!x); h={tipo:P0.cap<3?'cap':'repasa',id:P0.id,cap:Math.max(0,cap)}; }
    else h={tipo:'recuerdo',id:pick(window.ROQUE_PAISES||[]).id,cap:Math.floor(Math.random()*3)}; }
  R.hoy={f:today(),...h,hecho:false}; saveQuiet(); return R.hoy; }
/* mapa del mundo (contenido/mapas/mundo-datos.js) con un país resaltado y chinchetas [ll, color, etiqueta] */
function roqXY(ll){ return [(ll[0]+180)/360*1000,(90-ll[1])/180*500]; }
function roqMapa(resalta,pins,col){ const M=window.MUNDO; if(!M) return ''; let s=`<svg viewBox="0 0 1000 500" style="width:100%;max-width:640px;display:block;margin:4px auto;border-radius:14px;border:3px solid var(--line);background:#bfe3f5">`;
  for(const id in M.p){ const r=id===resalta; s+=`<path d="${M.p[id].d}" fill="${r?(col||'#e4574f'):'#f1e8cf'}" stroke="${r?'#7a3a20':'#b9a98a'}" stroke-width="${r?1.6:0.6}"/>`; }
  (pins||[]).forEach(([ll,c,et])=>{ const [x,y]=roqXY(ll); s+=`<circle cx="${x}" cy="${y}" r="13" fill="${c||'#e4574f'}" opacity=".35"/><circle cx="${x}" cy="${y}" r="7" fill="${c||'#e4574f'}" stroke="#fff" stroke-width="2.5"/>`+(et?`<text x="${x}" y="${y-16}" text-anchor="middle" font-size="22" font-weight="800" fill="#3a2a20" stroke="#fffaf1" stroke-width="5" paint-order="stroke" font-family="Baloo 2,sans-serif">${esc(et)}</text>`:''); });
  return s+'</svg>'; }
function roqFicha(X){ return `<div style="font-size:16px;text-align:center;margin:2px 0 6px">🌍 ${esc(X.cont)} · 🏛️ Capital: ${esc(X.capital)} · 💬 ${esc(X.idioma)}</div>`; }
function roqPostal(X,w){ w=w||140; return `<div style="display:inline-block;width:${w}px;margin:5px;border-radius:12px;background:${X.col};border:4px solid #fffaf1;box-shadow:0 2px 0 rgba(0,0,0,.25);padding:6px 4px;text-align:center;vertical-align:top"><div style="font-size:${Math.round(w*0.36)}px;line-height:1.2">${X.e}</div><div style="font-weight:800;font-size:${w>120?17:14}px;color:#3a2a20;background:rgba(255,255,255,.7);border-radius:8px">${esc(X.lugar)}</div></div>`; }
function roqPostalGris(){ return `<div style="display:inline-block;width:90px;height:96px;margin:5px;border-radius:12px;background:#e6ddd0;border:4px dashed #c9b9a2;vertical-align:top;font-size:34px;line-height:96px;text-align:center;color:#b0a08a">?</div>`; }
async function roqCuenta(p,X,c,tit,cab){ const C=X.caps[c]; await say({face:'🦊',name:tit,text:bvG6(p)?C.t6:C.t9,html:cab}); }
async function roqCapitulo(p,X,c,modo){ // modo: 'cap' (día nuevo), 'repasa' (pregunta fallada) o 'recuerdo' (sin premio)
  const C=X.caps[c], R=roqD(p);
  const cab=c===0?roqMapa(X.iso,[[X.ll,'#e4574f',X.lugar]],'#f29b38')+roqFicha(X):`<div style="text-align:center">${roqPostal(X,110)}</div>`;
  const tit=modo==='repasa'?`Repaso de mi viaje a ${X.lugar}`:`${X.lugar} · día ${c+1} de 3`;
  if(modo==='repasa') await say({face:'🦊',name:'Roque el zorro',text:`¿Te acuerdas de mi viaje a ${X.lugar}? Hay una pregunta que se te resistió. Te lo vuelvo a contar y, si la aciertas a la primera, ¡la postal es tuya!`});
  await roqCuenta(p,X,c,tit,cab,modo);
  const n=await bvQuiz(p,'🦊','Roque pregunta',C.p,c===0?roqMapa(X.iso,[[X.ll,'#e4574f']],'#f29b38'):`<div style="text-align:center">${roqPostal(X,100)}</div>`);
  if(modo==='recuerdo'){ R.hoy.hecho=true; saveQuiet(); return say({face:'🦊',name:'Roque el zorro',text:'¡Qué bien recuerdas mis viajes! Pronto tendré viajes nuevos.'}); }
  const P0=R.pais; if(!P0||P0.id!==X.id) return; R.hoy.hecho=true;
  if(n===1){ P0.ok[c]=1; bvPremio(p,1); sfxBuy(); } else logAct(p,'bv',1,0);
  if(P0.cap<3) P0.cap++;
  if(P0.cap>=3&&P0.ok.every(Boolean)){ R.postales.push(X.id); R.pais=null; R.trolaToca=true; save('Postal de Roque: '+X.lugar); fanfare();
    addNews(p,'📮',`ha conseguido la postal de ${X.lugar} de Roque`);
    await say({face:'🦊',name:`📮 ¡Postal de ${X.lugar}!`,text:`${n===1?'¡A la primera! ':''}Has acertado todas las preguntas de mi viaje a ${X.lugar}. ¡Esta postal es para tu colección! Mañana te propongo un juego.`,html:`<div style="text-align:center">${roqPostal(X,170)}</div>`+roqFicha(X),center:true}); }
  else { save('Viaje de Roque');
    const quedan=P0.cap<3?`Mañana te cuento el día ${P0.cap+1} de mi viaje.`:'Has terminado el viaje, pero alguna pregunta se te resistió: mañana la repasamos y, si la aciertas a la primera, te doy la postal.';
    await say({face:'🦊',name:'Roque el zorro',text:(n===1?'¡A la primera! Toma un botón. ':'¡Eso es! La próxima vez, seguro que a la primera. ')+quedan}); }
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }
async function roqJuegaTrola(p,T){
  await say({face:'🦊',name:'¿Verdad o trola?',text:`Hoy toca jugar. Te voy a decir tres cosas sobre ${T.tema.toLowerCase()}. Dos son verdad y una es una trola. ¿Me pillas?`,html:bvDibujoGrande(T.e)});
  const fr=T.f.map(([t,v],i)=>({t,v,i})); let n=0;
  while(true){ const r=await say({face:'🦊',name:'¿Cuál es la trola?',text:fr.map((x,i)=>`${i+1}. ${x.t}`).join('   '),html:bvDibujoGrande(T.e).replace('84px','48px'),buttons:fr.map((x,i)=>({t:`La ${i+1} es trola`,cls:'primary'}))}); n++;
    if(!fr[r].v) break; beep(300,0.12,'triangle'); await say({face:'🦊',name:'Roque el zorro',text:'¡Jeje, esa es verdad! Piensa bien: ¿cuál te suena rara? ¿Qué sabes de eso?'}); }
  const R=roqD(p); if(!R.trolas.includes(T.id)) R.trolas.push(T.id); R.trolaToca=false; if(R.hoy) R.hoy.hecho=true;
  if(n===1){ bvPremio(p,2); sfxBuy(); } else logAct(p,'bv',1,0); save('Verdad o trola de Roque');
  await say({face:'🦊',name:n===1?'¡Me has pillado a la primera!':'¡Me has pillado!',text:T.exp+(n===1?' Toma dos botones.':'')+' Recuerda: aunque algo suene bien, ¡siempre conviene comprobarlo! Mañana empiezo un viaje nuevo.'});
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }
async function roqPostales(p){ const R=roqD(p), T=window.ROQUE_PAISES||[], L=T.filter(x=>R.postales.includes(x.id)), cur=R.pais&&roqPais(R.pais.id);
  const pins=L.map(x=>[x.ll,x.col]).concat(cur?[[cur.ll,'#e4574f',cur.lugar]]:[]);
  const prog=cur?`<div class="counter" style="text-align:center">Viaje en curso: ${esc(cur.lugar)} · ${cur.caps.map((_,i)=>R.pais.ok[i]?'✅':i<R.pais.cap?'🔁':'⬜').join(' ')}</div>`:'';
  await say({face:'🦊',name:`📮 Mis postales: ${L.length} de ${T.length}`,text:L.length?'Estas son las postales de mis viajes. En el mapa están los sitios donde he estado.':'Todavía no tienes postales. Cada viaje dura tres días: si aciertas las tres preguntas, ¡la postal es tuya!',
    html:roqMapa(null,pins)+prog+`<div style="text-align:center;max-height:34vh;overflow:auto">${T.map(x=>R.postales.includes(x.id)?roqPostal(x,96):roqPostalGris()).join('')}</div>`}); }
async function roqueHabla(){ const p=bvYo();
  if(!p){ const X=pick(window.ROQUE_PAISES||[]); return say({face:'🦊',name:'Roque el zorro',text:'¡Hola! He dado la vuelta al mundo con mi mochila. '+(X?X.caps[0].t9:'')}); }
  const H=roqHoy(p);
  if(H.hecho){ const r=await say({face:'🦊',name:'Roque el zorro',text:`¡Hola, ${p.name}! Hoy ya hemos charlado. ¡Mañana tengo más!`,buttons:[{t:'📮 Mis postales',cls:'primary'},{t:'¡Adiós!'}]}); if(r===0) return roqPostales(p); return; }
  const X=H.tipo!=='trola'&&roqPais(H.id);
  const t=H.tipo==='trola'?'¡Hola! Hoy quiero jugar a «¿verdad o trola?». Yo te cuento tres cosas y tú descubres cuál es mentira. ¿Te atreves?':
    H.tipo==='repasa'?`¡Hola! ¿Repasamos mi viaje a ${X.lugar}? Si aciertas lo que se te resistió, ¡la postal es tuya!`:
    H.tipo==='recuerdo'?'¡Ya te he contado todos mis viajes! Pronto volveré de otros nuevos. Mientras tanto, ¿recordamos uno?':
    H.cap===0?'¡Hola! Me voy de viaje y esta vez te lo voy a contar en tres días. ¿Quieres saber adónde voy?':`¡Hola! ¿Seguimos con mi viaje a ${X.lugar}? Hoy te cuento el día ${H.cap+1}.`;
  const r=await say({face:'🦊',name:'Roque el zorro',text:t,buttons:[{t:H.tipo==='trola'?'🤥 ¡A jugar!':'🗺️ Cuéntamelo',cls:'primary'},{t:'📮 Mis postales'},{t:'Ahora no'}]});
  if(r===1) return roqPostales(p); if(r!==0) return;
  if(H.tipo==='trola') return roqJuegaTrola(p,roqTrola(H.id));
  return roqCapitulo(p,X,H.cap,H.tipo); }

/* ---------- informe y alcalde ---------- */
{ const prev=BVP.informe; BVP.informe=function(q){ if(!q) return null; const r=prev?prev(q):{}; const d=bvL(q);
  r.bellota={vistas:(d.bel&&d.bel.vistas||[]).length,de:(window.BELLOTA||[]).length,hoy:d.bel&&d.bel.hoy&&d.bel.hoy.f===today()?(d.bel.hoy.hecha?'hecha':'sin hacer'):null};
  r.preguntasParaBellota=(d.preg||[]).map(x=>({id:x.id,dia:x.f,pregunta:x.txt,contestada:!!(window.BELLOTA_RESP||{})[x.id],vista:!!x.vista}));
  r.roque={postales:(d.roq&&d.roq.postales||[]).length,de:(window.ROQUE_PAISES||[]).length,viajeEnCurso:d.roq&&d.roq.pais?{pais:(roqPais(d.roq.pais.id)||{}).lugar,dia:d.roq.pais.cap,aciertos:d.roq.pais.ok}:null,trolas:(d.roq&&d.roq.trolas||[]).length,deTrolas:(window.ROQUE_TROLAS||[]).length};
  r.quedan={bellota:(window.BELLOTA||[]).length-(d.bel&&d.bel.vistas||[]).length,paises:(window.ROQUE_PAISES||[]).length-(d.roq&&d.roq.postales||[]).length-(d.roq&&d.roq.pais?1:0),trolas:(window.ROQUE_TROLAS||[]).length-(d.roq&&d.roq.trolas||[]).length};
  return r; }; }
{ const prev=BVP.alcalde; BVP.alcalde=function(box){ if(prev) prev(box); const b=box('🐿️🦊 Bellota y Roque');
  b.append(el('div','counter','Bellota contesta una pregunta curiosa al día y Roque cuenta un viaje (con postal) o juega a «verdad o trola». Las preguntas que las niñas le escriben a Bellota salen aquí y en el informe: pégame el informe y te preparo las respuestas para que las revises.'));
  DB.profiles.filter(Boolean).forEach(q=>{ const d=bvL(q), pr=d.preg||[];
    b.append(el('div','',`<b>${esc(q.name)}</b>: 🐿️ ${(d.bel&&d.bel.vistas||[]).length} de ${(window.BELLOTA||[]).length} porqués · 📮 ${(d.roq&&d.roq.postales||[]).length} de ${(window.ROQUE_PAISES||[]).length} postales · 🤥 ${(d.roq&&d.roq.trolas||[]).length} trolas`));
    { const qb=(window.BELLOTA||[]).length-(d.bel&&d.bel.vistas||[]).length, qp=(window.ROQUE_PAISES||[]).length-(d.roq&&d.roq.postales||[]).length, qt=(window.ROQUE_TROLAS||[]).length-(d.roq&&d.roq.trolas||[]).length, poco=qb<10||qp<3||qt<3;
      b.append(el('div','counter',`${poco?'⚠️ ':''}Le quedan sin ver: ${qb} porqués de Bellota, ${qp} viajes y ${qt} trolas de Roque.${poco?' Pídele a Claude una tanda nueva.':''}`)); }
    if(pr.length) b.append(el('div','counter','✏️ Sus preguntas: '+pr.map(x=>`«${esc(x.txt)}» (${x.f.slice(8)}/${x.f.slice(5,7)}${(window.BELLOTA_RESP||{})[x.id]?x.vista?', ya contestada':', respuesta publicada':', esperando respuesta'})`).join(' · '))); }); }; }
