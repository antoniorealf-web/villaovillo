"use strict";
/* =========================================================
   LOS CUENTOS DE ROQUE (se estrenan con el estilo nuevo)
   Ficha: guia/maqueta.md («Cuentos de Roque»). Textos en roque-cuentos.js, ilustraciones maqueta/img/ct_<país>_<día>.webp y postales ctp_<país>.webp
   (herramientas/maqueta/cuentos.js y cuentos.py). La mecánica (un día, una pregunta, la postal) sigue en paquetes/bulevar-vecinos.js:
   aquí solo se cambia roqCuenta (cómo se cuenta), roqPostal (cómo es la postal) y se deja releer lo ganado. No guarda nada nuevo.
   ========================================================= */
{ const s=document.createElement('style'); s.textContent=`
#cuento{position:fixed;inset:0;z-index:60;background:#f3e6cc;display:flex;align-items:center;justify-content:center;padding:12px}
#cuento .rqhoja{background:#fffaf1;border:4px solid var(--line);border-radius:28px;box-shadow:0 8px 0 rgba(0,0,0,.08);width:100%;max-width:900px;height:100%;max-height:760px;display:flex;flex-direction:column;overflow:hidden;position:relative}
#cuento .rqcab{display:flex;align-items:center;gap:10px;padding:8px 14px;font-weight:800;font-size:20px}
#cuento .rqcab b{flex:1}
#cuento .rqim{flex:1 1 0;min-height:0;margin:0 14px;border-radius:20px;overflow:hidden;position:relative;background:#dfeaf0}
#cuento .rqim img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.6s ease-in-out}
#cuento .rqtx{padding:12px 24px 4px;font-size:25px;line-height:1.4;min-height:5.8em;overflow-y:auto;flex:0 0 auto;max-height:42%}
#cuento.g6 .rqtx{font-size:29px;min-height:4.4em}
#cuento .rqpie{display:flex;align-items:center;gap:12px;padding:8px 16px 14px}
#cuento .rqpun{flex:1;display:flex;justify-content:center;gap:8px}
#cuento .rqpun i{width:13px;height:13px;border-radius:50%;background:#e3d5bb}#cuento .rqpun i.on{background:#e8813a}
#cuento .rqmapa{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px;box-sizing:border-box}
#cuento .rqmapa svg{height:100%;max-width:100%!important;width:auto!important;min-height:0}
@media (max-width:700px),(max-height:560px){#cuento .rqtx,#cuento.g6 .rqtx{font-size:20px;padding:10px 16px 2px;min-height:0}}
.rqpost{display:inline-block;margin:5px;border-radius:6px;background:#fffdf7;box-shadow:0 2px 6px rgba(70,40,10,.35);vertical-align:top;position:relative;box-sizing:border-box;text-align:center}
.rqpost img{display:block;width:100%;height:auto;border-radius:3px;background:#e6ddd0;aspect-ratio:1.4}
.rqpost span{display:block;font-weight:800;color:#3a2a20;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rqpost em{position:absolute;font-style:normal;background:#fffdf7;border:2px dotted #cdbb9b;border-radius:3px;line-height:1.15}`; document.head.append(s); }

function rqIm(id,c){ return `${MQ.dir}ct_${id}_${c}.webp?v=${MQ.J&&MQ.J.v||1}`; }
/* enseña un cuento página a página. pág = {t (texto), im, z:[x,y,aumento]} o {t, mapa:html}. Devuelve true si ha llegado al final */
function rqLibro(tit,pags,g6,fin){ return new Promise(ok=>{ const O=el('div',g6?'g6':''); O.id='cuento'; O.innerHTML=`<div class="rqhoja"><div class="rqcab"><span style="font-size:30px;line-height:1">🦊</span><b></b><button class="speak" aria-label="Escuchar">🔊</button><button class="btn" aria-label="Cerrar" style="min-width:52px">✕</button></div><div class="rqim"></div><div class="rqtx"></div><div class="rqpie"><button class="btn">◀</button><div class="rqpun"></div><button class="btn primary"></button></div></div>`;
  const q=s=>O.querySelector(s), [bo,bx]=O.querySelectorAll('.rqcab button'), [ba,bs]=O.querySelectorAll('.rqpie button'), I=q('.rqim'); q('.rqcab b').textContent=tit; let n=0, cual='', im=null; q('.rqpun').innerHTML=pags.map(()=>'<i></i>').join('');
  const cierra=v=>{ stopSpeak(); O.remove(); ok(v); }, pinta=()=>{ const g=pags[n]; if(g.mapa){ I.innerHTML=`<div class="rqmapa">${g.mapa}</div>`; cual=''; im=null; } else { if(cual!==g.im){ I.innerHTML=''; im=new Image(); im.alt=''; im.src=g.im; I.append(im); cual=g.im; } const [x,y,k]=g.z||[0.5,0.5,1], f=v=>Math.max(-(k-1)/2,Math.min((k-1)/2,(0.5-v)*k))*100; im.style.transform=`translate(${f(x).toFixed(1)}%,${f(y).toFixed(1)}%) scale(${k})`; }
    const T=q('.rqtx'); T.textContent=g.t; T.scrollTop=0; ba.style.visibility=n?'visible':'hidden'; bs.textContent=n<pags.length-1?'Pasar página ▶':(fin||'¡Vale!'); O.querySelectorAll('.rqpun i').forEach((i,j)=>i.classList.toggle('on',j===n)); stopSpeak(); speakAuto(g.t); };
  bo.onclick=()=>speakNow(pags[n].t); bx.onclick=()=>cierra(false); ba.onclick=()=>{ n--; beep(520,0.05); pinta(); }; bs.onclick=()=>{ if(n>=pags.length-1) return cierra(true); n++; beep(660,0.05); pinta(); }; document.body.append(O); pinta(); pags.forEach(g=>{ if(g.im) new Image().src=g.im; }); }); }
function rqPags(X,c,g6,mapa){ const Q=(window.ROQUE_CUENTOS||{})[X.id], C=Q&&Q[c]; if(!C) return null; const im=rqIm(X.id,c); return (mapa&&c===0?[{t:`Destino: ${X.lugar}. ${X.cont} · Capital: ${X.capital} · Idioma: ${X.idioma}.`,mapa:roqMapa(X.iso,[[X.ll,'#e4574f',X.lugar]],'#f29b38')}]:[]).concat((g6?C.g6:C.g9).map((t,i)=>({t,im,z:i?[...C.f[i-1],i===1?1.55:1.4]:null}))); }
/* para la pregunta hay que leerlo entero: si cierra con la ✕, se le ofrece seguir */
{ const f=roqCuenta; roqCuenta=async function(p,X,c,tit,cab,modo){ const g=rqPags(X,c,bvG6(p),modo!=='repasa'); if(!g) return f(p,X,c,tit,cab,modo); while(!await rqLibro(tit,g,bvG6(p),'¡A la pregunta! ▶')){ const r=await say({face:'🦊',name:'Roque el zorro',text:'¡Espera, que falta un trozo! ¿Seguimos con el cuento o vamos ya a la pregunta?',buttons:[{t:'📖 Seguir con el cuento',cls:'primary'},{t:'Ir a la pregunta'}]}); if(r===1) break; } }; }
{ const f=roqPostal; roqPostal=function(X,w){ if(!(window.ROQUE_CUENTOS||{})[X.id]) return f(X,w); w=Math.round((w||140)*1.12); const b=Math.max(4,Math.round(w*0.045)), e=Math.round(w*0.15); return `<div class="rqpost" data-id="${X.id}" style="width:${w}px;padding:${b}px ${b}px 2px"><img src="${MQ.dir}ctp_${X.id}.webp?v=${MQ.J&&MQ.J.v||1}" alt=""><em style="right:${b+3}px;top:${b+3}px;font-size:${e}px;padding:1px 2px">${X.e}</em><span style="font-size:${w>150?19:w>115?16:14}px">${esc(X.lugar)}</span></div>`; }; }
/* las postales ganadas (en el álbum de Roque y en el mapa de casa) se tocan para volver a leer el viaje entero, sin premio */
async function rqRelee(id){ const X=roqPais(id), p=typeof bvYo==='function'&&bvYo()||GD.p||P(), g6=p?bvG6(p):false; if(!X) return; const pags=[0,1,2].flatMap(c=>rqPags(X,c,g6,true)||[]); if(pags.length) await rqLibro('Mi viaje a '+X.lugar,pags,g6,'¡Fin! 📮'); }
function rqAlbum(){ const D=$('#dlgbox'), L=D.querySelectorAll('.rqpost'); if(!L.length) return; L.forEach(b=>{ b.style.cursor='pointer'; b.onclick=()=>{ beep(700,0.05); rqRelee(b.dataset.id); }; }); L[0].parentElement.insertAdjacentElement('beforebegin',el('div','counter','Toca una postal para volver a leer el viaje.')).style.textAlign='center'; }
{ const f=roqPostales; roqPostales=function(p){ const r=f(p); rqAlbum(); return r; }; }
{ const f=cvMapa; cvMapa=function(p){ const r=f(p); rqAlbum(); return r; }; }
/* para la página de muestra: elegir viaje, sin tocar la partida */
async function rqMuestra(){ const T=window.ROQUE_PAISES; say({face:'🦊',name:'Los cuentos de Roque (muestra)',speak:false,html:`<div style="text-align:center">${T.map(X=>roqPostal(X,104)).join('')}</div>`,text:'Salen con el texto de la niña que esté jugando.'}); $('#dlgbox').querySelectorAll('.rqpost').forEach(b=>b.onclick=()=>rqRelee(b.dataset.id)); }
