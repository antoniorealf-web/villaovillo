"use strict";
/* =========================================================
   EL LABORATORIO · papá y el informe (27 dic 2026; ficha: guia/laboratorio.md)
   - LAB_DEF.alcalde(box): apartado «🔭 El laboratorio» del modo alcalde (también a distancia): la obra, por dónde va cada niña,
     lo que ha contado del experimento en casa y el botón para validarlo, con una nota opcional.
   - LAB_DEF.ordenes.valida(p,{caso,nota}): cierra el caso (15 botones y el trofeo). Todo pasa por alcHaz.
   - LAB_DEF.informe(p): lo mismo en datos para el «Informe para Claude» (perfiles[i].paq.laboratorio).
   - Registro por día: p.log[día].lb = [visitas terminadas, preguntas hechas al equipo].
   ========================================================= */
const LAB_DEF=PAQUETES.find(d=>d.id===LAB_ID);
LAB_DEF.ordenes={ valida(p,v){ return !!v&&labCierra(p,String(v.caso||''),ordTexto(v.nota,200).trim()); } };
function labFase(E){ return E.v===5?'cerrado ⭐':E.v===4?(E.casa?'experimento en casa hecho':'falta el experimento en casa'):E.v===1&&!E.i&&!E.cu.length?'sin empezar':`visita ${E.v} de 3`; }
LAB_DEF.informe=function(q){ const D=labL(q), K=D.casos||{}, ids=LAB_ORDEN.filter(id=>K[id]); if(!ids.length) return null;
  return { casos:Object.fromEntries(ids.map(id=>{ const E=K[id], R=LAB_CASOS[id].retos; return [id,{fase:labFase(E),visita:E.v,notas:(E.cu||[]).length,preguntas:(E.pq||[]).length,sello:E.sello||null,retosDificiles:Object.keys(E.retos||{}).map(n=>R[n]?R[n].t:n),casa:E.casa||null,cerrado:E.fin||null}]; })), trofeos:Object.keys(D.vit||{}) }; };
LAB_DEF.alcalde=function(box){ const nin=DB.profiles.filter(Boolean), pend=nin.flatMap(q=>LAB_ORDEN.filter(id=>{ const E=(labL(q).casos||{})[id]; return E&&E.casa&&E.v===4; }));
  const b=box('🔭 El laboratorio'+(pend.length?` (${pend.length} por validar)`:''));
  if(!labLista()){ b.append(el('div','counter',obraPlano(LAB_OBRA)?`Es una obra del Taller: llevan ${Math.min(600,obraTotal(LAB_ID))} de 600 botones (${nin.map(q=>esc(q.name)+' '+obraAport(q,LAB_ID)).join(' · ')}).`:`Lía dará el plano cuando una de las dos llegue a Biblioteca 9 (340 preguntas): ${nin.map(q=>esc(q.name)+' lleva '+((q.mastery||{}).bib||0)).join(' · ')}.`)); return; }
  b.append(el('div','counter','Cada caso termina con un experimento en casa. Cuando te lo enseñe, valídalo: gana 15 botones y el trofeo.'));
  nin.forEach(q=>{ const K=labL(q).casos||{}, card=el('div','panel'); card.style.cssText='margin:10px 0;background:#fdf6ec'; card.append(el('div','wsec',esc(q.name))); const ids=LAB_ORDEN.filter(id=>K[id]); if(!ids.length) card.append(el('div','counter','Todavía no ha entrado.'));
    ids.forEach(id=>{ const E=K[id], C=LAB_CASOS[id], d=el('div','',`<b>${C.emoji} ${esc(C.nombre)}</b> · ${labFase(E)}${(E.pq||[]).length?` · 💬 ${E.pq.length} ${E.pq.length===1?'pregunta':'preguntas'}`:''}${Object.keys(E.retos||{}).length?` · 🏅 ${Object.keys(E.retos).length} ${Object.keys(E.retos).length===1?'reto difícil':'retos difíciles'}`:''}`); d.style.cssText='margin:8px 0'; card.append(d);
      if(E.casa) card.append(el('div','counter',C.casa.preguntas.filter(x=>E.casa[x.id]).map(x=>`${esc(x.t)} <b>${esc(E.casa[x.id])}</b>`).join('<br>')+(E.casa.porque?`<br>Por qué: «${esc(E.casa.porque)}»`:'')));
      if(E.casa&&E.v===4){ const f=el('div'); f.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:8px 0'; const i=el('input','inputline'); i.maxLength=200; i.placeholder='Una nota para ella (si quieres)'; i.style.cssText='flex:1 1 220px'; const v=el('button','btn green','✅ Validar el experimento');
        v.onclick=async()=>{ v.disabled=true; if(await alcHaz(q.id,'paq',{id:LAB_ID,campo:'valida',valor:{caso:id,nota:i.value}},`Experimento «${C.corto}» de ${q.name} validado`)){ toast(REMOTO?'✅ Enviado: lo verá al entrar en el laboratorio':'✅ Experimento validado'); renderAlcalde(); } else v.disabled=false; }; f.append(i,v); card.append(f); } });
    b.append(card); }); };
