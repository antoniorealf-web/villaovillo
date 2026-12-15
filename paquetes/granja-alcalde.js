"use strict";
/* =========================================================
   GRANJA · el alcalde y el informe (paso 9, desde el 14 dic 2026)
   - GJ_DEF.alcalde(box): apartado «🐄 La granja» del modo alcalde (también a distancia): la obra, y por niña
     sus animales (corazones, etapa, si ha comido hoy), bebedero, instalaciones, encargos de Remedios (G.encH),
     álbum, cesto, crías en camino y los que se fueron. «Ver su corral» lo abre en solo mirar (openCorral con alcalde).
     Papá aquí solo mira: no hay órdenes que cambien la granja.
   - GJ_DEF.informe(p): lo mismo en datos para el «Informe para Claude» (perfiles[i].paq.granja).
   - Registro por día (p.log): gc = [comidas dadas, con su favorita], ge = [preguntas de encargos, a la primera],
     ga = [preguntas del álbum, a la primera].
   ========================================================= */
const GJ_DEF=PAQUETES.find(d=>d.id==='granja');
function gjDiasSin(a){ return a.ult?dayNum(today())-dayNum(a.ult):null; }
function gjResumenNina(q){
  const G=gcLee(q); if(!G) return null;
  const hoy=today(), alb=G.alb||{};
  return {
    animales:(G.an||[]).map(a=>({nombre:a.n,especie:a.k,sexo:a.s||'?',etapa:['cría','joven','adulto'][gjEtapa(a)],corazones:gcCorazones(a.pts||0),cariño:a.pts||0,diasComidos:a.dc||0,comioHoy:a.ult===hoy,diasSinComer:gjDiasSin(a),nacioAqui:!!a.madre})),
    tipos:gcTipos(G).length, tiposMax:typeof gcTiposMax==='function'?gcTiposMax(q):GJ_TIPOS, bebederoHoy:G.beb===hoy,
    instalaciones:typeof GJ_INST!=='undefined'?Object.fromEntries(Object.entries(GJ_INST).map(([k,d])=>[k,[Math.min(d.p,obraAport(q,d.id)),d.p]])):{},
    nivelEncargos:gjNivE(q), nivelGranjera:typeof gjNivG==='function'?gjNivG(q):null, puntosGranjera:G.xp||0, encargos:(G.encH||[]).slice(-14), retosPendientes:typeof gjRetosPend==='function'?gjRetosPend(q).length:0, encargoHoy:G.enc&&G.enc.f===hoy?{titulo:G.enc.e.titulo,hechas:G.enc.r.length,de:G.enc.e.preguntas.length}:null,
    album:Object.fromEntries(Object.entries(alb).map(([k,e])=>[k,{paginasAbiertas:e.pag||0,completas:[1,2,3,4,5].filter(n=>gjAlbHecha(e,n)).length}])),
    cesto:G.cesto||{}, criasEnCamino:Object.keys(G.espera||{}), seFueron:(G.idos||[]).map(x=>x.n+' ('+x.k+', '+x.f+')'), prevision:G.prev||null
  };
}
GJ_DEF.ordenes={ nivE(p,v){ const n=Math.round(+v); if(!(n>=1&&n<=5)) return false; const G=gcIni(p); G.nivE=n; G.nivRun=0; return true; } };
GJ_DEF.informe=function(q){ const r=gjResumenNina(q); if(!r) return null; r.granjaTerminada=gjGranjaLista(); if(typeof gjPerroResumen==='function') r.perro=gjPerroResumen(q); if(typeof GJ_LOGROS!=='undefined'){ const G=gcLee(q); r.regalos=GJ_LOGROS.map(L=>({regalo:L.n,meta:L.txt,lleva:Math.min(L.meta,L.val(q,G)),de:L.meta,conseguido:!!(G.logros||{})[L.id]})); } return r; };

GJ_DEF.alcalde=function(box){
  const b=box('🐄 La granja');
  const nin=DB.profiles.filter(Boolean);
  if(!gjGranjaLista()){
    b.append(el('div','counter',obraPlano(GJ_OBRA)?`La granja es una obra del Taller: llevan ${Math.min(GJ_OBRA.precio,obraTotal('granja'))} de ${GJ_OBRA.precio} botones (${nin.map(q=>esc(q.name)+' '+obraAport(q,'granja')).join(' · ')}). Cuando esté terminada verás aquí los corrales.`:`Lía dará el plano de la granja cuando una de las dos llegue a Telar nivel 7.`));
    return; }
  b.append(el('div','counter','Cada niña cuida su corral: da de comer con las verduras de su huerto, llena el bebedero, ayuda a Remedios con un encargo al día y completa el álbum. Aquí solo se mira; nada cambia su partida.'));
  nin.forEach(q=>{
    const R=gjResumenNina(q), G=gcLee(q), card=el('div','panel'); card.style.cssText='margin:10px 0;background:#fdf6ec';
    card.append(el('div','wsec',esc(q.name)));
    if(!R||!R.animales.length){ card.append(el('div','counter','Todavía no tiene animales.')); b.append(card); return; }
    const ham=R.animales.filter(a=>!a.comioHoy).length;
    if(R.nivelGranjera) card.append(el('div','',`🌾 <b>${GJ_NIVG_T[R.nivelGranjera-1]}</b> · nivel ${R.nivelGranjera} de granjera (${R.puntosGranjera} puntos${R.nivelGranjera<10?', le faltan '+(GJ_NIVG[R.nivelGranjera]-R.puntosGranjera)+' para el siguiente':''})`));
    card.append(el('div','',`<b>${R.animales.length} ${R.animales.length===1?'animal':'animales'} · ${R.tipos} de ${R.tiposMax} tipos</b> · hoy: ${ham?`🥕 ${ham===1?'falta 1':'faltan '+ham} por comer`:'🥕 todos han comido'} · ${R.bebederoHoy?'💧 bebedero lleno':'💧 bebedero vacío'}`));
    const grid=el('div'); grid.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:8px 0';
    (G.an||[]).forEach(a=>{ const ds=gjDiasSin(a), e=gjEtapa(a), th=GJ_CRECE[GJ_ESP[a.k].tam];
      const f=el('div','',`<img src="${gcMini(a.k,e,a.s==='m')}" style="width:96px;display:block;margin:0 auto"><div style="font-weight:700">${esc(a.n)}</div><div class="counter">${gjNombreDe(a)}${a.s?'':' (¿?)'}</div><div>${'❤️'.repeat(gcCorazones(a.pts||0))||'🤍'}</div><div class="counter">${a.ult===today()?'✅ comió hoy':ds==null?'aún no ha comido':`⚠️ ${ds} ${ds===1?'día':'días'} sin comer`}</div><div class="counter">${e<2?`crece: ${a.dc||0}/${th[e]} días`:'adulto'}</div>`);
      f.style.cssText='width:130px;text-align:center;background:#fff;border-radius:14px;padding:6px;border:2px solid #e6d6bd;font-size:15px'; grid.append(f); });
    card.append(grid);
    const ins=Object.entries(R.instalaciones).map(([k,[v,p]])=>`${GJ_INST[k].e} ${GJ_INST[k].n} ${v>=p?'✓':v+'/'+p}`).join(' · ');
    if(ins) card.append(el('div','counter','🧰 Corral: '+ins));
    { const fila=el('div'); fila.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0';
      fila.append(el('span','',`📈 Nivel de los encargos: <b>${R.nivelEncargos}</b> de 5 (los retos van un nivel más)`));
      const sel=el('select'); for(let n=1;n<=5;n++){ const o=el('option','',''+n); o.value=n; if(n===R.nivelEncargos) o.selected=true; sel.append(o); }
      const bn=el('button','btn','Cambiar nivel'); bn.onclick=async()=>{ if(+sel.value===R.nivelEncargos){ toast('Ya tiene ese nivel'); return; } if(await alcHaz(q.id,'paq',{id:'granja',campo:'nivE',valor:+sel.value},'Encargos de la granja de '+q.name+': nivel '+sel.value)){ toast('Nivel cambiado'); renderAlcalde(); } };
      fila.append(sel,bn); card.append(fila); }
    const enc=R.encargos.slice(-7).reverse();
    card.append(el('div','counter','📋 Encargos de Remedios: '+(enc.length?enc.map(x=>`${x.f.slice(8)}/${x.f.slice(5,7)} ${x.reto?'🔥 ':''}${esc(x.t)} ${x.a}/${x.n}`).join(' · '):'todavía ninguno')+(R.retosPendientes?` · 🔥 ${R.retosPendientes} ${R.retosPendientes===1?'reto pendiente':'retos pendientes'}`:'')+(R.encargoHoy&&R.encargoHoy.hechas<R.encargoHoy.de?` · hoy: «${esc(R.encargoHoy.titulo)}» a medias (${R.encargoHoy.hechas}/${R.encargoHoy.de})`:'')));
    const al=Object.entries(R.album); card.append(el('div','counter','📖 Álbum: '+(al.length?al.map(([k,e])=>`${GJ_ESP[k].n} ${e.paginasAbiertas}/5 páginas${e.completas?' ('+'⭐'.repeat(e.completas)+')':''}`).join(' · '):'vacío')));
    const ce=Object.entries(R.cesto).filter(([,n])=>n>0); if(ce.length) card.append(el('div','counter','🧺 Cesto: '+ce.map(([k,n])=>GJ_PROD[k].e+' '+(k==='leche'?gjFmtLeche(n):n+(GJ_PROD[k].u?' '+GJ_PROD[k].u:''))).join(' · ')));
    if(R.criasEnCamino.length) card.append(el('div','counter','🐣 Cría en camino: '+Object.entries(G.espera).map(([k,e])=>{ const m=(G.an||[]).find(x=>x.id===e.madre); return (m?esc(m.n):GJ_ESP[k].n)+(k==='gallina'||k==='pato'?' está empollando':' espera una cría')+' (desde el '+e.f.slice(8)+'/'+e.f.slice(5,7)+')'; }).join(' · ')));
    if(typeof GJ_LOGROS!=='undefined'){ const Gl=gcLee(q), h=Gl.logros||{}; card.append(el('div','',`🎁 Regalos de Remedios: ${GJ_LOGROS.map(L=>h[L.id]?L.e+' '+L.n:`<span class="counter">${L.n} ${Math.min(L.meta,L.val(q,Gl))}/${L.meta}</span>`).join(' · ')}`)); }
    if(typeof gjPerroResumen==='function'){ const pr=gjPerroResumen(q);
      if(pr&&pr.nombre){ const d=gjPerro(q), ps=pr.pastoreo||{};
        card.append(el('div','',`🐕 <b>${esc(pr.nombre)}</b>, ${pr.etapa} (${pr.raza.toLowerCase()}) · ${'❤️'.repeat(pr.corazones)||'🤍'} · ${pr.comioHoy?'✅ comió hoy':'🦴 hoy aún no ha comido'} · trucos: ${pr.trucos.join(', ')}`));
        const fila=el('div'); fila.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0';
        fila.append(el('span','',`🐑 Pastoreo (uno por semana): ${ps.semanaHecha?'esta semana hecho':'esta semana pendiente'} · ${ps.hechos||0} hechos · ${ps.forma==='flechas'?'flechas':'girar'}, nivel <b>${ps.nivel||'—'}</b> de 10`));
        const sel=el('select'); for(let n=1;n<=10;n++){ const o=el('option','',''+n); o.value=n; if(n===ps.nivel) o.selected=true; sel.append(o); }
        const bn=el('button','btn','Cambiar nivel'); bn.onclick=async()=>{ if(await alcHaz(q.id,'paq',{id:'granja',campo:'pnv',valor:+sel.value},'Pastoreo de '+q.name+': nivel '+sel.value)){ toast('Nivel cambiado'); renderAlcalde(); } };
        const otra=ps.forma==='flechas'?'girar':'flechas', bm=el('button','btn',otra==='girar'?'Pasar a girar':'Volver a flechas'); bm.onclick=async()=>{ if(await alcHaz(q.id,'paq',{id:'granja',campo:'pmo',valor:otra},'Pastoreo de '+q.name+': '+otra)){ toast('Cambiado'); renderAlcalde(); } };
        if(ps.nivel) fila.append(sel,bn,bm); card.append(fila); }
      else if(pr&&pr.caseta) card.append(el('div','counter','🐕 Tiene la caseta: el cachorro llega la próxima vez que entre en su corral.')); }
    if(R.seFueron.length) card.append(el('div','counter','🚚 En la granja de la prima de Remedios: '+(G.idos||[]).map(x=>esc(x.n)).join(', ')));
    const v=el('button','btn','👀 Ver su corral'); v.style.marginTop='6px'; v.onclick=()=>openCorral(q,{alcalde:1}); card.append(v);
    b.append(card);
  });
};
