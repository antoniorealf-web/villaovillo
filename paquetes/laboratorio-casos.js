"use strict";
/* =========================================================
   LOS CASOS DEL LABORATORIO 🔎 (motor; ficha: guia/laboratorio.md)
   labCaso({id, nombre, notas, bolsa, v6:[visitas], v9:[visitas], retos, casa}). Una visita es {pasos:[…]} y un paso:
     {auto:1, run}                      pasa solo al llegar
     {k:'mina', q:'pregunta del momento', run, otros:{teo:'…',nela:'…'}}   hay que hablar con k; los otros dan una pista
     {todos:['mina','nela','teo'], q, runs:{…}, ya:{…}}     hay que hablar con todos, en el orden que quiera
   run(L) recibe las ayudas de abajo; si devuelve false, el paso no cuenta y se repite. Solo se avanza al terminar el paso.
   Datos: paqDatosNina(p,'laboratorio').casos[id] = {v (visita: 1-3, 4 = experimento en casa, 5 = cerrado), i (paso), h (hechos de «todos»),
     d (día en que acabó la última visita), cu [notas], bo [bolsillo], pr {predicciones}, retos {}, fin (día en que se cerró), pq [preguntas hechas], sello, casa {…, dia, est}, p1, p2 (premios ya dados), aviso, nota (al validar papá)}.
   Con VISIT (papá) se juega con una copia en memoria (LAB_TMP) y no se guarda nada.
   ========================================================= */
const LAB_CASOS={}; let LAB_TMP=null; const LAB_FUERA={fuera:1};
function labCaso(C){ LAB_CASOS[C.id]=C; LAB_ORDEN.push(C.id); }
const LAB_ORDEN=[]; // los casos, en el orden en que se cargan. El siguiente se abre al contar el experimento en casa, sin esperar a que papá lo valide
function labCasos(p){ return (VISIT?LAB_TMP&&LAB_TMP.casos:labL(p).casos)||{}; } // solo leer
function labHecho(p,id){ const e=labCasos(p)[id]; return !!(e&&e.casa&&e.v>=4); }
function labId(p){ return LAB_ORDEN.find(id=>!labHecho(p,id))||LAB_ORDEN[LAB_ORDEN.length-1]; } // el caso de ahora
function labC(p){ return LAB_CASOS[labId(p)]; }
function labE(p,id=labId(p)){ const D=VISIT?(LAB_TMP=LAB_TMP||{}):labD(p); D.casos=D.casos||{}; return D.casos[id]=D.casos[id]||{v:1,i:0,h:[],cu:[],bo:[],pr:{},retos:{}}; }
function labPeque(p){ return p.age<=7; }
function labVisita(p,C,E){ return (labPeque(p)?C.v6:C.v9)[E.v-1]||null; }
function labEspera(p,E){ const id=labId(p), a=labCasos(p)[LAB_ORDEN[LAB_ORDEN.indexOf(id)-1]]; return E.v<=3&&E.i===0&&!LAB_PRUEBA&&!VISIT&&(E.d===today()||E.v===1&&!!a&&!!a.casa&&a.casa.dia===today()); } // una visita al día (en el modo prueba, seguidas)
function labPaso(p){ const C=labC(p), E=labE(p), V=labVisita(p,C,E); return V&&!labEspera(p,E)?V.pasos[E.i]||null:null; }
function labGuarda(ev){ if(!VISIT) save(ev); }

/* ---------- ayudas para los guiones ---------- */
function labL2(p,E,C){ const turno=LS.turno, vivo=()=>{ if(turno!==LS.turno||curScreen!=='lab') throw LAB_FUERA; };
  const N=k=>({face:NPCS[k].e,name:NPCS[k].n});
  const di=async(k,text,o)=>{ vivo(); if(k) npcVoice(k); const pr=say(Object.assign(k?N(k):{face:'📓',name:'Tu cuaderno'},{text},o)); if((o.buttons||[]).some(b=>b.t.length>20)) $('#dlgbox .dlgbtns').classList.add('labops'); if(o.monta) o.monta($('#dlgbox')); const r=await pr; vivo(); return r; };
  const L={ p, E, C, n:p.name, peque:labPeque(p),
    di:(k,t,b='Sigue',html)=>di(k,t,{html,buttons:[{t:b,cls:'primary'}]}),
    /* opinión o predicción: todas valen */
    opina:(k,t,ops,html)=>di(k,t,{html,buttons:ops.map(t=>({t}))}),
    /* pregunta con respuesta: ops=[[texto, null si es buena | por qué no]]; la que falla desaparece */
    async pregunta(k,t,ops,html){ let Q=ops.slice(), T=t, f=0; for(;;){ const r=await di(k,T,{html,buttons:Q.map(o=>({t:o[0]}))}), o=Q[r]; if(!o[1]){ beep(880,0.08); return f; } f++; beep(260,0.08); Q=Q.filter(x=>x!==o); T=o[1]; } },
    /* elegir varias: ops=[[texto, buena]]; a la tercera se enseñan las buenas */
    async elige(k,t,ops,pista){ const n=ops.filter(o=>o[1]).length; let T=t, f=0, S=new Set(); for(;;){ const r=await di(k,T,{html:'<div class="labsel">'+ops.map((o,i)=>`<button class="btn${S.has(i)?' blue':''}" data-i="${i}">${esc(o[0])}</button>`).join('')+'</div>',buttons:[{t:`Comprobar (${n})`,cls:'primary'}],
        monta:b=>b.querySelectorAll('.labsel .btn').forEach(x=>x.onclick=()=>{ const i=+x.dataset.i; S.has(i)?S.delete(i):S.add(i); x.classList.toggle('blue',S.has(i)); beep(520,0.03); })});
        if(ops.every((o,i)=>!!o[1]===S.has(i))){ beep(880,0.08); return f; } f++; beep(260,0.08); if(f>=3){ await L.di(k,'Eran estas: '+ops.filter(o=>o[1]).map(o=>'«'+o[0].replace(/\.$/,'')+'»').join(' y ')+'.','Entendido'); return f; } T=S.size!==n?`Elige ${n}, ni más ni menos.`:pista; } },
    /* escribir un número con teclado propio; null si lo deja para luego */
    async numero(k,t,ok,pistas,html=''){ let T=t, f=0; for(;;){ let v=''; const r=await di(k,T,{html:html+`<div class="labnum"><output>?</output>${[1,2,3,4,5,6,7,8,9,'⌫',0].map(d=>`<button class="btn" data-d="${d}">${d}</button>`).join('')}</div>`,buttons:[{t:'Otro día'},{t:'Comprobar',cls:'primary'}],
        monta:b=>b.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{ const d=x.dataset.d; v=d==='⌫'?v.slice(0,-1):(v+d).slice(0,4); b.querySelector('output').textContent=v||'?'; beep(520,0.03); })});
        if(r===0) return null; if(+v===ok&&v){ beep(880,0.08); return f; } beep(260,0.08); T=pistas[Math.min(f,pistas.length-1)]; f++; } },
    nota(id){ if(!E.cu.includes(id)){ E.cu.push(id); toast('📓 Apuntado en tu cuaderno'); } }, da(id){ if(!E.bo.includes(id)) E.bo.push(id); toast('🎒 '+C.bolsa[id]); labPie(); }, quita(id){ E.bo=E.bo.filter(x=>x!==id); labPie(); },
    async maquina(f,o){ vivo(); const r=await f(o); vivo(); return r; },
    /* predicción que se guarda (la primera vez que contesta) */
    guarda(k,v){ if(E.pr[k]===undefined) E.pr[k]=v; } };
  return L; }

/* ---------- avanzar ---------- */
async function labCorre(fn){ if(LS.ocup) return; const turno=LS.turno; LS.ocup=true; try{ await fn(); }catch(e){ if(e!==LAB_FUERA) throw e; } finally{ if(turno===LS.turno){ LS.ocup=false; labPie(); } } }
async function labSigue(p){ // pasos que van solos
  for(;;){ const E=labE(p), C=labC(p), V=labVisita(p,C,E); if(!V||labEspera(p,E)) return;
    if(E.i>=V.pasos.length){ await labFinVisita(p,C,E); return; }
    const s=V.pasos[E.i]; if(!s.auto) return; const r=await s.run(labL2(p,E,C)); if(r===false) return; E.i++; E.h=[]; labGuarda(); labPie(); } }
async function labAvanza(p,s,k){ const E=labE(p), C=labC(p), L=labL2(p,E,C), antes=E.cu.slice();
  const ofrece=async()=>{ const N=labPregs(p,k).filter(q=>!antes.includes(q.tras)).map(q=>q.id); if(N.length) await labCharla(p,k,L.peque?'¿Quieres preguntarme algo?':'Antes de irte, ¿quieres preguntarme algo?','¡Ahora no!',N); }; // solo lo que ha abierto esta parada
  if(s.todos){ if(E.h.includes(k)){ await L.di(k,(s.ya||{})[k]||'Yo ya te he ayudado. ¿Has hablado con los demás?','¡Voy!'); return; } if(await s.runs[k](L)===false) return; E.h.push(k); if(E.h.length<s.todos.length){ labGuarda(); return; } }
  else if(await s.run(L)===false) return;
  E.i++; E.h=[]; labGuarda('Investigó en el laboratorio'); labPie(); await ofrece(); await labSigue(p); }
async function labFinVisita(p,C,E){ const n=E.v; E.v++; E.i=0; E.h=[]; E.d=today(); if(!VISIT) logAct(p,'lb',1,0); let b=0; if(n===3&&!E.p1){ E.p1=1; b=15; }
  if(b) labPaga(p,b); labGuarda(n===3?'Resolvió un caso del laboratorio':'Terminó una visita al laboratorio'); const L=labL2(p,E,C);
  if(b) await say({center:true,face:'🔘',name:'¡Caso resuelto!',text:`Has ganado ${b} botones. Falta la última prueba, y esa se hace en casa.`,buttons:[{t:'¡Bien!',cls:'primary'}]});
  if(!L.peque&&C.retos[n]) await labReto(p,n);
  if(n<3) await say({face:'🔭',name:'Fin de la visita',text:LAB_PRUEBA||VISIT?'En la partida de verdad se sigue otro día. En esta prueba puedes seguir ya: habla con cualquiera del equipo.':'Hoy has investigado mucho. ¡Mañana seguimos con el caso!',buttons:[{t:'¡Hasta luego!',cls:'primary'}]});
  else await L.di('nela',C.casa.aviso); }
function labPaga(p,b){ if(VISIT) return; p.coins+=b; p.counters.earned+=b; }
async function labReto(p,n,pedido,id=labId(p)){ const C=LAB_CASOS[id], E=labE(p,id), R=C.retos[n], L=labL2(p,E,C);
  if(!pedido){ const r=await say({face:NPCS[R.k].e,name:NPCS[R.k].n,text:`${p.name}, tengo un reto difícil para ti: «${R.t}». ¿Te atreves ahora o lo guardas en el cuaderno?`,buttons:[{t:'Otro día'},{t:'¡Ahora!',cls:'primary'}]}); if(r===0) return; }
  if(await R.run(L)===false) return; const nuevo=!E.retos[n]; E.retos[n]=1; labGuarda('Superó un reto difícil del laboratorio'); if(nuevo) await say({center:true,face:'🏅',name:'Reto difícil superado',text:`Sello nuevo en tu cuaderno: «${R.t}».`,buttons:[{t:'¡Toma ya!',cls:'primary'}]}); }

/* ---------- el experimento en casa ---------- */
async function labCasa(p,k){ const C=labC(p), E=labE(p), L=labL2(p,E,C), H=C.casa;
  if(E.casa&&k!=='nela') return labCharla(p,k,'Papá, el alcalde, tiene que mirar tu experimento. ¡Seguro que le gusta!','¡Vale!');
  if(k!=='nela') return labCharla(p,k,H.otros[k]||'Bip. Estoy repasando todas mis reglas. Por si acaso.','¡Voy!');
  const duda=labPregs(p,k).length?['💬 Tengo una pregunta']:[], r=await L.opina('nela',E.casa?'Tu experimento está esperando al alcalde. ¿Quieres verlo o cambiarlo?':'¿Has hecho ya el experimento en casa?',E.casa?['Ver qué había que hacer','Cambiar lo que apunté','Está bien así'].concat(duda):['Dime qué hay que hacer','¡Sí, ya lo he hecho!','Todavía no'].concat(duda));
  if(r===3) return labCharla(p,k,'¡Dispara!');
  if(r===0) return L.di('nela',H.pasos.map((t,i)=>(i+1)+'. '+t).join(' '),'¡Entendido!'); if(r===2) return;
  const R={}; for(const q of H.preguntas) R[q.id]=q.ops[await L.opina('nela',q.t,q.ops)];
  if(!L.peque){ let v=''; await say(Object.assign({face:'🦎',name:NPCS.nela.n,text:'¿Por qué crees que ha pasado eso? Escríbelo con tus palabras.',html:'<textarea id="lab-porque" maxlength="300" rows="3"></textarea>',buttons:[{t:'Listo',cls:'primary'}]})); v=($('#lab-porque')||{}).value||''; R.porque=v.trim(); }
  E.casa=Object.assign(R,{t:now(),dia:today(),est:'hecha'}); labGuarda('Hizo un experimento en casa'); await L.di('nela',`${H.sorpresa} Ahora el alcalde lo mira y cierra el caso.`,'¡Genial!'); }
/* Lo valida el alcalde: orden 'paq' {id:'laboratorio', campo:'valida', valor:{caso, nota}} (laboratorio-alcalde.js). Se puede aplicar dos veces sin efecto.
   La niña lo ve la próxima vez que entra (E.aviso → labAvisos). */
function labCierra(p,id,nota){ const C=LAB_CASOS[id], E=((labL(p).casos)||{})[id]; if(!C||!E||!E.casa||E.v<4) return false; if(E.v===5) return true;
  E.casa.est='validada'; E.v=5; E.fin=today(); if(!E.p2){ E.p2=1; p.coins+=15; p.counters.earned+=15; } const D=labD(p); D.vit=D.vit||{}; D.vit[C.objeto]=1; E.aviso=1; if(nota) E.nota=nota; touchLog(p); return true; }
async function labAvisos(p){ if(VISIT) return; for(const id of LAB_ORDEN){ const E=((labL(p).casos)||{})[id]; if(!E||!E.aviso) continue; const C=LAB_CASOS[id]; delete E.aviso; addNews(p,C.emoji,'ha cerrado un caso del laboratorio: '+C.nombre); save('Cerró un caso del laboratorio'); fanfare();
    await say({center:true,face:C.emoji,name:'¡Caso cerrado!',text:`El alcalde ha validado tu experimento de «${C.corto}». Has ganado 15 botones y ${C.premio} para la vitrina.${E.nota?` Te dice: «${E.nota}».`:''}`,html:labTrofeo(C,170),buttons:[{t:'¡Bien!',cls:'primary'}]}); labPie(); } }
/* barra de prueba */
async function labValida(p){ const id=LAB_ORDEN.find(id=>{ const e=labCasos(p)[id]; return e&&e.casa&&e.v===4; }); if(!id||VISIT||!labCierra(p,id)) return false; await labAvisos(p); return true; }

/* ---------- el cuaderno ---------- */
async function labCuaderno(p,id=labId(p)){ const C=LAB_CASOS[id], E=labE(p,id), g=labPeque(p)?0:1, s=id===labId(p)?labPaso(p):null, otros=LAB_ORDEN.filter(x=>x!==id&&(labCasos(p)[x]||{}).cu);
  const notas=E.cu.map(id=>`<li>${esc([].concat(C.notas[id])[g]||[].concat(C.notas[id])[0])}</li>`).join(''), sellos=[]; if(E.sello) sellos.push(E.sello); if((E.pq||[]).length>=(labPeque(p)?5:8)) sellos.push('🙋 «Hago buenas preguntas»'); for(const n in E.retos) sellos.push('🏅 '+C.retos[n].t);
  const html=`<div class="labcu"><b>${esc(C.nombre)}</b>${s&&s.q?`<p class="ahora">🔎 ${esc(s.q)}</p>`:''}${notas?`<ol>${notas}</ol>`:'<p>Todavía no has apuntado nada. Habla con el equipo.</p>'}${(E.pq||[]).length?`<p>💬 Has hecho ${E.pq.length} ${E.pq.length===1?'pregunta':'preguntas'} al equipo.</p>`:''}${E.bo.length?`<p>🎒 En el bolsillo: ${E.bo.map(b=>esc(C.bolsa[b])).join(', ')}</p>`:''}${sellos.length?`<p class="sellos">${sellos.map(esc).join('<br>')}</p>`:''}</div>`;
  const pend=labPeque(p)?[]:Object.keys(C.retos).filter(n=>n<E.v&&!E.retos[n]);
  const r=await say({face:'📓',name:'Cuaderno de científica',html,buttons:pend.map(n=>({t:'🏅 Reto: '+C.retos[n].t})).concat(otros.map(x=>({t:LAB_CASOS[x].emoji+' '+LAB_CASOS[x].nombre})),{t:'Cerrar',cls:'primary'})}); if(pend[r]) await labReto(p,+pend[r],true,id); else if(otros[r-pend.length]) await labCuaderno(p,otros[r-pend.length]); }

/* ---------- la vitrina en grande: un trofeo por caso, y al tocarlo, el resumen (idea de Antonio, 27 dic) ----------
   Cada caso trae resumen:{6:[…],9:[…]} y quien:'…' (el personaje). Caben todos los casos que haya; en la sala se ven los seis últimos. */
function labGanados(p){ return LAB_ORDEN.filter(id=>VISIT?(labCasos(p)[id]||{}).v===5:(labL(p).vit||{})[LAB_CASOS[id].objeto]); }
function labTrofeo(C,w,st=''){ return `<div style="text-align:center"><img src="maqueta/img/lbg_${C.objeto}.webp?v=${(MQ.J&&MQ.J.v)||1}" alt="${esc(C.premio)}" draggable="false" style="width:${w}px;height:${w}px;object-fit:contain;${st}" onerror="this.outerHTML='<span style=&quot;font-size:${Math.round(w*0.6)}px&quot;>${C.emoji}</span>'"></div>`; }
async function labVitrina(p){ for(;;){ const G=labGanados(p), id0=labId(p); let toca=null;
    const html='<div class="labvit">'+LAB_ORDEN.map(id=>{ const C=LAB_CASOS[id], s=G.includes(id), ya=s||id===id0||(labCasos(p)[id]||{}).v>1; return `<button class="${s?'ya':'no'}" data-id="${id}">${labTrofeo(C,112,s?'':'filter:brightness(0);opacity:.3')}<i></i><b>${s?esc(C.corto):ya?'🔎 En ello':'¿…?'}</b></button>`; }).join('')+'</div>';
    const pr=say({center:true,face:'🏆',name:`Mi vitrina · ${G.length} de ${LAB_ORDEN.length}`,text:G.length?'Toca un trofeo para recordar el caso.':'Cada caso que cierres dejará aquí su trofeo.',html,buttons:[{t:'Cerrar',cls:'primary'}]});
    $('#dlgbox').querySelectorAll('.labvit button').forEach(b=>b.onclick=()=>{ toca=b.dataset.id; beep(620,0.05); $('#dlgbox .dlgbtns .btn').click(); }); await pr; if(!toca) return;
    if(G.includes(toca)) await labFicha(p,toca); else await say({center:true,face:'🔎',name:'Caso por resolver',text:toca===id0||(labCasos(p)[toca]||{}).v>1?'Todavía lo estás investigando. Cuando lo cierres, aquí podrás leer qué descubriste.':'Este caso todavía no ha empezado. ¡Qué intriga!',buttons:[{t:'Volver',cls:'primary'}]}); } }
async function labFicha(p,id){ const C=LAB_CASOS[id], E=labE(p,id), L=C.resumen[labPeque(p)?6:9], f=E.fin&&E.fin.split('-').reverse().join('/');
  const r=await say({center:true,face:C.emoji,name:C.nombre,text:L.join(' '),html:`${labTrofeo(C,190)}<div class="labfi"><p>👤 ${esc(C.quien)}</p>${E.sello?`<p>${esc(E.sello)}</p>`:''}${f?`<p>📅 Caso cerrado el ${f}</p>`:''}</div>`,buttons:[{t:'📓 Leer mis notas'},{t:'Volver',cls:'primary'}]}); if(r===0) await labCuaderno(p,id); }

/* ---------- el pie: pregunta del momento, bolsillo y cuaderno, o los botones de la máquina ---------- */
function labPie(){ const pie=$('#lab-pie'); if(!pie) return; const M=LS.maq, p=P(); pie.innerHTML=''; const tx=el('div','tx'), bs=el('div','bs');
  if(M){ tx.textContent=M.texto||''; for(const b of M.botones()){ const x=el('button','btn '+(b.cls||''),b.t); x.disabled=!!b.no; x.onclick=b.f; bs.append(x); } }
  else if(p){ const E=labE(p), C=labC(p), s=labPaso(p); tx.textContent=s&&s.q?'🔎 '+s.q:E.v<=3&&!LS.ocup?(s?'💬 Habla con el equipo para seguir':E.v===1?'🌙 ¡Mañana llega un caso nuevo!':'🌙 Mañana seguimos con el caso'):E.v===4?(E.casa?'🎩 El alcalde está mirando tu experimento':'🏠 Te falta el experimento en casa. Habla con Nela'):E.v===5?'🏆 ¡Todos los casos cerrados! La torre de Nela es tuya: prueba lo que quieras':'';
    if(E.bo.length) bs.append(el('div','bol','🎒 '+E.bo.map(b=>C.bolsa[b]).join(' · '))); const x=el('button','btn','📓 Cuaderno'); x.onclick=()=>void labCorre(()=>labCuaderno(p)); bs.append(x); }
  pie.append(tx,bs); }
