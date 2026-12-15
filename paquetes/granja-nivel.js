"use strict";
/* =========================================================
   GRANJA · nivel de granjera (desde el 14 dic 2026; reglas en «La granja» de las Instrucciones vivas)
   - Cada niña tiene su nivel (1-10), que sale de sus puntos de granjera G.xp (empieza en el 1, con 0 puntos).
     Puntos (gjXp): día bien cuidado (todos comidos y bebedero lleno, una vez al día, G.xpDia) 3 · encargo 2 ·
     reto 4 · corazón nuevo de un animal 2 · un animal crece de etapa 5 · página del álbum completa 3 · cría nacida 5.
   - Umbrales en GJ_NIVG (mismos para las dos) y títulos en GJ_NIVG_T. Cada nivel abre cosas (GJ_NIVG_ABRE):
     animales (gcPuedeComprar mira gjNivReq) y mejoras del corral (cuando de las obras de GJ_INST mira gjNivInst).
     Lo que aún no se ha ganado sale como sorpresa con candado («❓ Sorpresa · Nivel N»), sin nombre ni dibujo.
   - Nivel 6: plano de la caseta del perro pastor (granja-perro.js).
   - Exóticos (pavo real 7, alpaca 8, avestruz 9) piden además 3 adultos con 3 corazones (gjExoticoOk); llegan en
     el paso 10: mientras no están en GJ_ESP salen como sorpresa (y «llega muy pronto» si ya tiene el nivel).
   - Al subir: diploma de Remedios (gjDiploma) con lo nuevo; se celebra una vez (G.nivGVisto), aunque suba fuera
     del corral (se enseña al entrar). Noticia para la hermana. Botón «🌾 Nivel N» en la barra del corral (gjVerNivel).
   ========================================================= */
const GJ_NIVG=[0,40,100,180,280,400,550,720,900,1100]; // puntos para llegar a cada nivel (1-10)
const GJ_NIVG_T=['Aprendiz','Ayudante','Cuidadora','Granjera','Buena granjera','Pastora','Granjera experta','Gran granjera','Maestra granjera','Granjera de oro'];
const GJ_NIVG_ABRE={1:['gallina','conejo'],2:['oveja','cabra','i:nidal'],3:['cerdo','pato','i:comedero','i:estanque'],4:['vaca','i:amp1'],5:['burro','caballo','i:establo'],
  6:['i:caseta'],7:['i:amp2','x:pavo'],8:['x:alpaca'],9:['x:avestruz'],10:['x:oro']};
const GJ_NIVG_X={perro:{n:'Perro pastor',e:'🐕'},pavo:{n:'Pavo real',e:'🦚'},alpaca:{n:'Alpaca',e:'🦙'},avestruz:{n:'Avestruz',e:'🪶'},oro:{n:'Diploma de oro',e:'🏅'}};
const GJ_XP={dia:3,encargo:2,reto:4,corazon:2,crece:5,pagina:3,cria:5};
function gjXpDe(q){ return (gcLee(q).xp)||0; }
function gjNivG(q){ const x=gjXpDe(q); let n=1; GJ_NIVG.forEach((u,i)=>{ if(x>=u) n=i+1; }); return n; }
function gjNivReq(clave){ for(const n in GJ_NIVG_ABRE) if(GJ_NIVG_ABRE[n].includes(clave)) return +n; return 1; } // 'vaca', 'i:nidal', 'x:pavo'
function gjExoticoOk(G){ return G.an.filter(a=>gjEtapa(a)===2&&gcCorazones(a.pts||0)>=3).length>=3; }
/* sumar puntos (solo la dueña en su partida) */
function gjXp(p,motivo,n){
  if(!p||VISIT||REMOTO) return; const G=gcIni(p), antes=gjNivG(p); n=n||GJ_XP[motivo]||0; if(!n) return;
  G.xp=(G.xp||0)+n; if(G.nivGVisto==null) G.nivGVisto=antes;
  if(gjNivG(p)>antes&&typeof gcAviso==='function'&&curScreen==='corral'&&GC.p===p) gcAviso(()=>gjCelebra(p),900);
}
/* día bien cuidado: todos han comido hoy y el bebedero está lleno */
function gjXpCuidado(p,G){ const hoy=today(); if(!G.an.length||G.xpDia===hoy||G.beb!==hoy||G.an.some(a=>a.ult!==hoy)) return; G.xpDia=hoy; gjXp(p,'dia'); toast(`🌾 ¡Todos bien cuidados hoy! +${GJ_XP.dia} puntos de granjera`,2800); }
/* lo que abre un nivel, para enseñarlo */
function gjAbreHtml(n,grande){ return (GJ_NIVG_ABRE[n]||[]).map(c=>{ let img='',nom='';
  if(c.startsWith('i:')){ const d=GJ_INST[c.slice(2)]; nom=d.n+' (plano de Lía)'; img=`<div style="font-size:${grande?54:36}px">${d.e}</div>`; }
  else if(c.startsWith('x:')){ const x=GJ_NIVG_X[c.slice(2)], k=c.slice(2); nom=x.n; img=GJ_ESP[k]?`<img src="${gcMini(k,2,false)}" style="width:${grande?110:80}px">`:`<div style="font-size:${grande?54:36}px">${x.e}</div>`; }
  else { nom=GJ_ESP[c].n; img=`<img src="${gcMini(c,0,false)}" style="width:${grande?110:80}px">`; }
  return `<div style="text-align:center;width:${grande?130:100}px">${img}<div style="font-weight:800;font-size:15px">${esc(nom)}</div></div>`; }).join(''); }
function gjSorpresa(n,txt){ return `<div class="gc-esp no" style="cursor:default"><div style="font-size:52px;line-height:84px">🎁</div><div>❓ Sorpresa</div><small>🔒 ${txt||'Nivel '+n+' de granjera'}</small></div>`; }
/* el diploma al subir */
async function gjCelebra(p){
  const G=gcIni(p), n=gjNivG(p); if(G.nivGVisto==null) G.nivGVisto=1; if(n<=G.nivGVisto) return;
  for(let m=G.nivGVisto+1;m<=n;m++){
    G.nivGVisto=m; saveQuiet(); fanfare(); addNews(p,'🌾',`ya es ${GJ_NIVG_T[m-1].toLowerCase()} (nivel ${m} de granjera)`);
    const dip=`<div style="margin:6px auto;max-width:420px;border:6px double #b98a2e;border-radius:16px;background:#fffaf0;padding:12px 16px;text-align:center;font-family:'Patrick Hand',cursive">
      <div style="font-size:16px;letter-spacing:2px">DIPLOMA DE LA GRANJA</div><div style="font-size:30px;font-weight:700">${'⭐'.repeat(Math.min(5,Math.ceil(m/2)))}</div>
      <div style="font-size:20px">${esc(p.name)}</div><div style="font-size:28px;font-weight:700;color:#7a5230">${GJ_NIVG_T[m-1]}</div><div style="font-size:16px">Nivel ${m} de granjera</div><div style="font-size:15px;margin-top:4px">Firmado: Remedios 👒</div></div>`;
    await say({face:'👒',name:'Remedios',text:`¡${p.name}, cuidas tan bien a tus animales que ya eres ${GJ_NIVG_T[m-1].toLowerCase()}! Toma tu diploma.`,html:dip,buttons:[{t:'¡Qué ilusión!',cls:'primary'}]});
    const ab=GJ_NIVG_ABRE[m]||[], hay=ab.filter(c=>!c.startsWith('x:')||GJ_ESP[c.slice(2)]||c==='x:oro');
    if(ab.length) await say({face:'👒',name:'Remedios',text:hay.length?'Y mira lo que te espera desde hoy:':'Te estoy preparando una sorpresa muy especial. ¡Llegará muy pronto!',
      html:`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px">${gjAbreHtml(m,true)}</div>${ab.some(c=>c.startsWith('i:'))?'<div class="counter" style="text-align:center;margin-top:6px">Los planos nuevos para tu corral te esperan en el Taller de Lía.</div>':''}`});
  }
  gcBarra();
}
/* ver mi nivel (botón de la barra del corral) */
async function gjVerNivel(q){
  q=q||GC.p; const n=gjNivG(q), x=gjXpDe(q), sig=GJ_NIVG[n], ini=GJ_NIVG[n-1], pct=sig?Math.round((x-ini)/(sig-ini)*100):100;
  const prox=[]; for(let m=n+1;m<=10&&prox.length<3;m++) prox.push(gjSorpresa(m));
  const html=`<div style="text-align:center;font-size:22px;font-weight:800">🌾 ${GJ_NIVG_T[n-1]} · nivel ${n}</div>
    <div class="pbar" style="height:16px;margin:6px 0"><i style="width:${pct}%"></i></div>
    <div class="counter" style="text-align:center">${sig?`${x} puntos · te faltan ${sig-x} para el nivel ${n+1}`:`${x} puntos · ¡has llegado a lo más alto!`}</div>
    <div style="font-size:16px;margin:8px 0;line-height:1.5">Ganas puntos de granjera:<br>🥕💧 todos bien cuidados en un día: ${GJ_XP.dia} · 📋 encargo: ${GJ_XP.encargo} · 🔥 reto: ${GJ_XP.reto}<br>❤️ un corazón nuevo: ${GJ_XP.corazon} · 🌱 un animal crece: ${GJ_XP.crece} · 📖 página completa: ${GJ_XP.pagina} · 🐣 nace una cría: ${GJ_XP.cria}</div>
    ${prox.length?`<div class="wsec">Lo que viene</div><div class="gc-tienda">${prox.join('')}</div>`:''}${typeof gjLogrosHtml==='function'?gjLogrosHtml(q):''}`;
  await say({face:'👒',name:'Remedios',speak:false,text:'',html});
}
/* sorpresas en el Taller de Lía (lo llama obPanel) */
function gjTallerSorpresas(box,p){
  if(!p||!gjGranjaLista()) return; const n=gjNivG(p), prox=Object.keys(GJ_INST).filter(k=>gjNivReq('i:'+k)>n).map(k=>gjNivReq('i:'+k));
  if(!prox.length) return;
  box.append(el('div','wsec','🐄 Para tu corral'));
  const d=el('div','gc-tienda'); d.style.maxHeight='none'; d.innerHTML=[...new Set(prox)].sort((a,b)=>a-b).map(m=>gjSorpresa(m)).join(''); box.append(d);
}
/* enchufe del Taller, modo alcalde e informe */
(GJ_DEF.enchufes=GJ_DEF.enchufes||{}).taller=(box,p)=>gjTallerSorpresas(box,p);
