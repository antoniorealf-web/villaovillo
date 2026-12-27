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
#cuento .rqim{flex:1 1 0;min-height:0;margin:0 14px;display:flex;align-items:center;justify-content:center;overflow:hidden}
#cuento .rqmarco{position:relative;overflow:hidden;border-radius:20px;background:#dfeaf0;flex:none;width:100%;aspect-ratio:16/9}
#cuento .rqim img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.6s ease-in-out}
#cuento .rqtx{padding:12px 24px 4px;font-size:25px;line-height:1.4;min-height:5.8em;overflow-y:auto;flex:0 0 auto;max-height:42%}
#cuento.g6 .rqtx{font-size:29px;min-height:4.4em}
#cuento .rqpie{display:flex;align-items:center;gap:12px;padding:8px 16px 14px}
#cuento .rqpun{flex:1;display:flex;justify-content:center;gap:8px}
#cuento .rqpun i{width:13px;height:13px;border-radius:50%;background:#e3d5bb}#cuento .rqpun i.on{background:#e8813a}
#cuento .rqmapa{position:absolute;inset:0;background:#bfe3f5}#cuento .rqmapa svg{display:block;width:100%;height:100%}
#cuento .rqmapa svg.rqmini{position:absolute;left:10px;bottom:10px;width:25%;height:auto;border-radius:10px;border:3px solid #fffaf1;box-shadow:0 2px 6px rgba(40,60,80,.35);background:#bfe3f5;opacity:0;transition:opacity .6s;overflow:hidden}#cuento .rqmapa svg.rqmini.on{opacity:1}
@media (max-width:700px),(max-height:560px){#cuento{padding:6px}#cuento .rqtx,#cuento.g6 .rqtx{font-size:20px;padding:10px 16px 2px;min-height:0}}
/* pantalla de pie: el dibujo a todo lo ancho y el texto ocupa lo demás */
@media (max-aspect-ratio:1/1){#cuento .rqhoja{max-height:980px}#cuento .rqim{flex:0 0 auto}#cuento .rqtx{flex:1 1 0;max-height:none}}
/* móvil tumbado: dibujo a un lado y texto al otro */
@media (max-height:560px) and (min-aspect-ratio:1/1){#cuento .rqhoja{display:grid;grid-template-columns:54% 1fr;grid-template-rows:auto 1fr auto;border-radius:18px}#cuento .rqim{grid-row:1/4;grid-column:1;margin:8px 0 8px 8px}#cuento .rqcab{grid-column:2;padding:4px 10px;font-size:16px}#cuento .rqtx,#cuento.g6 .rqtx{grid-column:2;max-height:none;font-size:18px}#cuento .rqpie{grid-column:2;padding:4px 10px 8px}#cuento .rqpun{gap:4px}#cuento .rqpun i{width:8px;height:8px}}
.rqpost{display:inline-block;margin:5px;border-radius:6px;background:#fffdf7;box-shadow:0 2px 6px rgba(70,40,10,.35);vertical-align:top;position:relative;box-sizing:border-box;text-align:center}
.rqpost img{display:block;width:100%;height:auto;border-radius:3px;background:#e6ddd0;aspect-ratio:1.4}
.rqpost span{display:block;font-weight:800;color:#3a2a20;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rqpost em{position:absolute;font-style:normal;background:#fffdf7;border:2px dotted #cdbb9b;border-radius:3px;line-height:1.15}`; document.head.append(s); }

function rqIm(id,c){ return `${MQ.dir}ct_${id}_${c}.webp?v=${MQ.J&&MQ.J.v||1}`; }
/* mapa del destino: primero el mundo entero y, al momento, se acerca al país (con el mundo en pequeño en una esquina). Las chinchetas y el letrero no crecen */
const RQ_CANARIAS=[[-13.62,29.03,1,0.5,-50],[-13.5,29.27,0.3,0.18,0],[-14.02,28.4,1.35,0.5,-60],[-15.6,27.95,0.68,0.66,0],[-16.6,28.28,1.05,0.55,-35],[-17.23,28.12,0.36,0.34,0],[-17.86,28.68,0.42,0.66,0],[-18.02,27.73,0.42,0.3,-30]]; // el mapa del mundo no las trae
function rqMapa(D,X){ const M=window.MUNDO; if(!M) return; const [px,py]=roqXY(X.ll), camino=(id,c,b,g)=>`<path d="${M.p[id].d}" fill="${c}" stroke="${b}" stroke-width="${g}" vector-effect="non-scaling-stroke"/>`, ids=Object.keys(M.p).filter(id=>id!==X.iso);
  D.innerHTML=`<div class="rqmapa"><svg viewBox="0 -62.5 1000 562.5" preserveAspectRatio="none">${ids.map(id=>camino(id,'#f1e8cf','#b9a98a',0.8)).join('')}${M.p[X.iso]?camino(X.iso,'#f29b38','#7a3a20',2):''}${X.id==='r16'?RQ_CANARIAS.map(([lo,la,a,b,g])=>{ const [x,y]=roqXY([lo,la]); return `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${g} ${x} ${y})" fill="#f29b38" stroke="#7a3a20" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`; }).join(''):''}<g><circle r="13" fill="#e4574f" opacity=".35"/><circle r="7" fill="#e4574f" stroke="#fff" stroke-width="2.5"/><text y="-17" text-anchor="middle" font-size="27" font-weight="800" fill="#3a2a20" stroke="#fffaf1" stroke-width="6" paint-order="stroke" font-family="Baloo 2,sans-serif">${esc(X.lugar)}</text></g></svg><svg class="rqmini" viewBox="0 0 1000 500"><path d="${Object.values(M.p).map(o=>o.d).join('')}" fill="#e3d6b4"/><rect fill="rgba(228,87,79,.22)" stroke="#e4574f" stroke-width="14" rx="8"/></svg></div>`;
  const [S,m]=D.querySelectorAll('svg'), g=S.querySelector('g'), pais=S.querySelector('path[stroke-width="2"]'), A=[0,-62.5,1000]; let cx=px, cy=py, h=62, k=1; // k: lo que se estrecha el mapa a esa latitud, para que el país salga con su forma
  if(X.id==='r16'){ [cx,cy]=roqXY([-9.5,35.5]); h=54; k=0.85; g.querySelectorAll('circle').forEach(c=>c.remove()); g.querySelector("text").setAttribute("y",-26); Object.assign(m.style,{left:"auto",right:"10px"}); }
  else if(X.id==='r12'){ cx=500+(px-500)*0.5; h=315; }
  else if(pais){ const b=pais.getBBox(); cx=b.x+b.width/2; cy=b.y+b.height/2; k=Math.max(0.42,Math.cos((90-cy/500*180)*Math.PI/180)); h=Math.max(44,b.height*1.7,b.width*k*1.7*9/16); }
  const w=h*16/9/k, Z=[Math.max(0,Math.min(1000-w,cx-w/2)),Math.max(-62.5,Math.min(500-h,cy-h/2)),w,h], pon=V=>{ S.setAttribute('viewBox',V.join(' ')); g.setAttribute('transform',`translate(${px} ${py}) scale(${V[2]/1000} ${V[3]/562.5})`); };
  A.push(562.5); const R=m.querySelector('rect'); ['x','y','width','height'].forEach((q,i)=>R.setAttribute(q,Z[i])); pon(A); let t0=0;
  const paso=t=>{ if(!S.isConnected) return; if(!t0) t0=t; const u=Math.max(0,Math.min(1,(t-t0-1500)/1700)), e=u*u*(3-2*u); if(u>0){ const W=A[2]*Math.pow(Z[2]/A[2],e), H=A[3]*Math.pow(Z[3]/A[3],e), q=(A[2]-W)/(A[2]-Z[2]), v=(A[3]-H)/(A[3]-Z[3]); pon([A[0]+(Z[0]-A[0])*q,A[1]+(Z[1]-A[1])*v,W,H]); } if(u<1) requestAnimationFrame(paso); else m.classList.add('on'); }; requestAnimationFrame(paso); }
/* enseña un cuento página a página. pág = {t (texto), im, z:[x,y,aumento]} o {t, mapa:país}. Devuelve true si ha llegado al final */
function rqLibro(tit,pags,g6,fin,cara){ return new Promise(ok=>{ const O=el('div',g6?'g6':''); O.id='cuento'; O.innerHTML=`<div class="rqhoja"><div class="rqcab"><span style="font-size:30px;line-height:1">${cara||"🦊"}</span><b></b><button class="speak" aria-label="Escuchar">🔊</button><button class="btn" aria-label="Cerrar" style="min-width:52px">✕</button></div><div class="rqim"><div class="rqmarco"></div></div><div class="rqtx"></div><div class="rqpie"><button class="btn">◀</button><div class="rqpun"></div><button class="btn primary"></button></div></div>`;
  const q=s=>O.querySelector(s), [bo,bx]=O.querySelectorAll('.rqcab button'), [ba,bs]=O.querySelectorAll('.rqpie button'), I=q('.rqmarco'), caja=q('.rqim'); q('.rqcab b').textContent=tit; let n=0, cual='', im=null; q('.rqpun').innerHTML=pags.map(()=>'<i></i>').join('');
  /* el marco es siempre 16:9, como las ilustraciones: lo más grande que quepa, sin recortar */
  const mide=()=>{ if(!O.isConnected) return window.removeEventListener('resize',mide); I.style.width='100%'; if(getComputedStyle(caja).flexGrow==='1') I.style.width=Math.floor(Math.min(caja.clientWidth,caja.clientHeight*16/9))+'px'; }; window.addEventListener('resize',mide);
  const cierra=v=>{ stopSpeak(); O.remove(); ok(v); }, pinta=()=>{ const g=pags[n]; if(g.mapa){ rqMapa(I,g.mapa); cual=''; im=null; } else { if(cual!==g.im){ I.innerHTML=''; im=new Image(); im.alt=''; im.src=g.im; I.append(im); cual=g.im; } const [x,y,k]=g.z||[0.5,0.5,1], f=v=>Math.max(-(k-1)/2,Math.min((k-1)/2,(0.5-v)*k))*100; im.style.transform=`translate(${f(x).toFixed(1)}%,${f(y).toFixed(1)}%) scale(${k})`; }
    const T=q('.rqtx'); T.textContent=g.t; T.scrollTop=0; mide(); ba.style.visibility=n?'visible':'hidden'; bs.textContent=n<pags.length-1?'Pasar página ▶':(fin||'¡Vale!'); O.querySelectorAll('.rqpun i').forEach((i,j)=>i.classList.toggle('on',j===n)); stopSpeak(); speakAuto(g.t); };
  bo.onclick=()=>speakNow(pags[n].t); bx.onclick=()=>cierra(false); ba.onclick=()=>{ n--; beep(520,0.05); pinta(); }; bs.onclick=()=>{ if(n>=pags.length-1) return cierra(true); n++; beep(660,0.05); pinta(); }; document.body.append(O); pinta(); pags.forEach(g=>{ if(g.im) new Image().src=g.im; }); }); }
function rqPags(X,c,g6,mapa){ const Q=(window.ROQUE_CUENTOS||{})[X.id], C=Q&&Q[c]; if(!C) return null; const im=rqIm(X.id,c); return (mapa&&c===0?[{t:`Destino: ${X.lugar}. ${X.cont} · Capital: ${X.capital} · Idioma: ${X.idioma}.`,mapa:X}]:[]).concat((g6?C.g6:C.g9).map((t,i)=>({t,im,z:i?[...C.f[i-1],i===1?1.55:1.4]:null}))); }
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
