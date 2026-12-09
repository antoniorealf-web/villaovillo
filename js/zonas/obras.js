"use strict";
/* =========================================================
   TALLER DE OBRAS (desde el 9 dic 2026)
   Cabaña de troncos junto al puente, arriba del camino. Trabajan Lía (la arquitecta: dibuja los planos)
   y Rufo el castor (el maestro de obras). Funciona como el puente: cada obra se paga entre las dos.
   - Una obra se apunta con obra({id, n, e, precio, txt, cuando?, req?, hecha?}):
       cuando()  → si se puede ver y aportar ahora (p. ej. solo en Navidad); por defecto, siempre.
       req       → plano por maestría: {area:'telar'|'pan'|'bib', nivel, grupo?:'6'|'9'}. Basta con que una de
                   las dos lo alcance. Es sorpresa: en la maestría solo pone «Lía tiene algo preparado».
   - Lo que aporta cada niña se guarda en SU partida: p.obras.a[id] = botones (como p.bridge).
     Una obra está hecha cuando lo aportado entre las dos llega al precio. No caduca: si una obra de
     temporada no se termina, lo aportado se guarda para la temporada siguiente.
   - Los ids no se cambian nunca (están en las partidas).
   ========================================================= */
const OBRAS=[];
const OBRAS_SITIO={x:1615,y:590,w:230,h:180,door:[1730,778]};
function obra(def){ if(!def||!def.id||OBRAS.some(o=>o.id===def.id)) throw new Error('obra repetida o sin id'); OBRAS.push(def); return def; }
function obraDe(id){ return OBRAS.find(o=>o.id===id); }
function obraAport(p,id){ return (p&&p.obras&&p.obras.a&&p.obras.a[id])||0; }
function obraTotal(id){ return DB.profiles.filter(Boolean).reduce((s,p)=>s+obraAport(p,id),0); }
function obraHecha(o){ o=typeof o==='string'?obraDe(o):o; return !!o&&obraTotal(o.id)>=o.precio; }
function obraGrupo(p){ return p.age<=7?'6':'9'; }
function obraPlano(o){ const r=o.req; if(!r) return true; return DB.profiles.some(p=>p&&(!r.grupo||obraGrupo(p)===r.grupo)&&mLevel(p,r.area)>=r.nivel); }
function obraAhora(o){ try{ return !o.cuando||!!o.cuando(); }catch(e){ return false; } }
function obrasVisibles(){ return OBRAS.filter(o=>obraAhora(o)&&obraPlano(o)); }
function obraPlanoEn(a,l,p){ return OBRAS.find(o=>o.req&&o.req.area===a&&o.req.nivel===l&&(!p||!o.req.grupo||obraGrupo(p)===o.req.grupo)); }
function obrasNiveles(a){ return OBRAS.filter(o=>o.req&&o.req.area===a).map(o=>o.req.nivel); } // para la pantalla de maestría (sorpresa)

/* ---------- planos nuevos (los llama addMastery al subir de nivel) ---------- */
function obrasPlanoNuevo(p,a,l){
  OBRAS.filter(o=>o.req&&o.req.area===a&&o.req.nivel===l&&(!o.req.grupo||obraGrupo(p)===o.req.grupo)).forEach(o=>{
    addNews(p,'📐','ha conseguido un plano nuevo para el Taller de obras: '+o.n); });
}

/* ---------- la pantalla del taller ---------- */
function obraFila(o){
  const t=Math.min(o.precio,obraTotal(o.id)), pct=Math.round(t/o.precio*100), hecha=t>=o.precio;
  const partes=DB.profiles.filter(Boolean).map(q=>`${esc(q.name)}: 🔘 ${obraAport(q,o.id)}`).join(' · ');
  return `<div class="ecard" style="text-align:left;margin:6px 0;padding:10px 12px"><div style="display:flex;align-items:center;gap:10px"><div style="font-size:34px">${o.e}</div><div style="flex:1"><div style="font-weight:800;font-size:19px">${esc(o.n)}</div><div class="counter">${esc(o.txt||'')}</div></div></div>
    <div class="pbar" style="height:14px;margin-top:6px"><i style="width:${pct}%"></i></div><div class="counter">${hecha?'✅ ¡Construido!':'🔘 '+t+' de '+o.precio+' botones'} · ${partes}</div>
    ${hecha||VISIT||REMOTO?'':`<button class="btn green" data-obra="${o.id}" style="margin-top:6px">🪵 Aportar botones</button>`}</div>`;
}
async function openTaller(){
  const p=P(), vis=obrasVisibles(), pend=vis.filter(o=>!obraHecha(o)), ver=VISIT||REMOTO||!p;
  let text;
  if(!vis.length) text='¡Hola! Aquí dibujamos los planos de los edificios nuevos del pueblo. Ahora mismo estoy pensando en el siguiente… ¡Volved pronto!';
  else if(!pend.length) text='¡Todo lo que teníamos en los planos está construido! Estoy dibujando ideas nuevas. ¡Volved pronto!';
  else text='¡Bienvenida al Taller de obras! Yo dibujo los planos y Rufo construye. Si aportáis botones entre las dos, ¡el pueblo crecerá!';
  const pr=say({face:'🦦',name:NPCS.lia.n,text,speak:!ver,html:(vis.length?vis.map(obraFila).join(''):'')+(ver?'':`<div class="counter" style="text-align:center;margin-top:4px">Tú tienes 🔘 ${p.coins}</div>`),buttons:[{t:'Cerrar',cls:'primary'}]});
  document.querySelectorAll('#dlgbox [data-obra]').forEach(b=>b.onclick=()=>{ $('#dlgbox .dlgbtns button').click(); obraAportar(obraDe(b.dataset.obra)); });
  return pr;
}
async function obraAportar(o){
  const p=P(); if(!o||!p||VISIT||REMOTO) return;
  const falta=o.precio-obraTotal(o.id); if(falta<=0){ toast('¡Ya está construido!'); return openTaller(); }
  const r=await say({face:'🦫',name:NPCS.rufo.n,speak:false,text:`¡A trabajar! Para «${o.n}» faltan ${falta} botones. ¿Cuántos pones?`,
    html:`<div style="font-size:18px;font-weight:800;text-align:center">Tú tienes 🔘 ${p.coins}</div>`,
    buttons:[{t:'Ahora no'},{t:'Aportar 10',cls:'green'},{t:'Aportar 50',cls:'green'},{t:'Aportar lo que falta',cls:'primary'}]});
  if(!r) return openTaller();
  const want=r===1?10:r===2?50:falta, give=Math.min(want,p.coins,falta);
  if(give<=0){ toast('No tienes botones suficientes. ¡Completa encargos!'); return; }
  p.obras=p.obras||{a:{}}; p.obras.a=p.obras.a||{};
  p.coins-=give; p.obras.a[o.id]=(p.obras.a[o.id]||0)+give;
  addNews(p,'🪵',`ha puesto ${give} botones para «${o.n}»`);
  const hecha=obraHecha(o);
  if(hecha) addNews(p,o.e,`¡«${o.n}» está terminado! Lo habéis construido entre las dos`);
  save(`Aportó ${give} botones para ${o.n}`); updateHUD(); sfxBuy();
  if(hecha){ fanfare(); await say({center:true,html:`<div class="reward"><div style="font-size:60px">${o.e}</div><div style="font-size:28px;font-weight:800">¡${esc(o.n)} terminado!</div><div style="font-size:18px">Rufo: «¡Gracias, ${esc(p.name)}! Lo habéis construido entre las dos.»</div>${o.donde?`<div class="counter">${esc(o.donde)}</div>`:''}</div>`,buttons:[{t:'¡Qué bien!',cls:'primary'}]}); }
  else { toast(`🪵 ¡Gracias! Van ${obraTotal(o.id)} de ${o.precio}`); openTaller(); }
}

/* ---------- el edificio: cabaña de troncos con rueda de agua y chimenea ---------- */
function tallerRueda(c,cx,cy,r){
  c.save(); c.translate(cx,cy); c.rotate(tGlobal*0.9);
  for(let i=0;i<8;i++){ c.save(); c.rotate(i*Math.PI/4); roundRect(c,-4,r-14,8,22,2); c.fillStyle='#a8743f'; c.fill(); ol(c,2); c.restore(); }
  c.beginPath(); c.arc(0,0,r-6,0,Math.PI*2); c.strokeStyle=OUT; c.lineWidth=7; c.stroke(); c.strokeStyle='#9a6338'; c.lineWidth=4; c.stroke();
  for(let i=0;i<4;i++){ c.save(); c.rotate(i*Math.PI/4); c.beginPath(); c.moveTo(-r+8,0); c.lineTo(r-8,0); c.strokeStyle=OUT; c.lineWidth=5; c.stroke(); c.strokeStyle='#c98f5a'; c.lineWidth=3; c.stroke(); c.restore(); }
  c.beginPath(); c.arc(0,0,7,0,Math.PI*2); c.fillStyle='#6b4a2e'; c.fill(); ol(c,2); c.restore();
  for(let k=0;k<3;k++){ const ph=(tGlobal*0.8+k/3)%1; c.fillStyle=`rgba(255,255,255,${0.7*(1-ph)})`; c.beginPath(); c.arc(cx-6+k*8,cy+r-4+ph*6,3+ph*4,0,Math.PI*2); c.fill(); }
}
function tallerPlano(c,x,y,w,h){ roundRect(c,x,y,w,h,3); c.fillStyle='#3d6fc4'; c.fill(); ol(c,2.2);
  c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.4; c.strokeRect(x+5,y+5,w-10,h-10);
  c.beginPath(); c.moveTo(x+10,y+h-10); c.lineTo(x+10,y+h*0.45); c.lineTo(x+w/2,y+10); c.lineTo(x+w-10,y+h*0.45); c.lineTo(x+w-10,y+h-10); c.stroke(); c.strokeRect(x+w/2-5,y+h-20,10,10); }
function tallerTroncos(c,x,y,n){ for(let i=0;i<n;i++){ const px=x+(i%3)*16+(i>=3?8:0), py=y-(i>=3?13:0); roundRect(c,px-20,py-6,36,13,6); c.fillStyle='#a8743f'; c.fill(); ol(c,2);
  c.beginPath(); c.ellipse(px+16,py,5,6.5,0,0,Math.PI*2); c.fillStyle='#e9c48f'; c.fill(); ol(c,1.8); c.beginPath(); c.arc(px+16,py,2.2,0,Math.PI*2); c.strokeStyle='#a8743f'; c.lineWidth=1; c.stroke(); } }
function tallerDibuja(c,b){
  const {x,y,w,h}=b, rh=h*0.42, wy=y+rh-6, wh=h-rh+6;
  c.fillStyle='rgba(40,70,20,.2)'; c.beginPath(); c.ellipse(x+w/2+8,y+h+2,w*0.55,14,0,0,Math.PI*2); c.fill();
  c.save(); roundRect(c,x+12,wy,w-24,wh,8); c.clip(); // paredes de troncos
  for(let ly=wy,i=0; ly<y+h; ly+=15,i++){ roundRect(c,x+4,ly,w-8,15,7); c.fillStyle=i%2?'#b98552':'#a8743f'; c.fill(); c.strokeStyle='#6b4426'; c.lineWidth=1.6; c.stroke(); }
  c.restore(); roundRect(c,x+12,wy,w-24,wh,8); ol(c,3);
  for(let ly=wy+7; ly<y+h-4; ly+=15) for(const ex of [x+12,x+w-12]){ c.beginPath(); c.ellipse(ex,ly,6,7,0,0,Math.PI*2); c.fillStyle='#e9c48f'; c.fill(); ol(c,1.8); }
  { const cx=x+w*0.68, ch=rh+18; // chimenea de piedra (antes del tejado, que tapa su base)
    roundRect(c,cx,y-26,30,ch,4); c.fillStyle='#a3a8ad'; c.fill(); ol(c,3);
    c.save(); roundRect(c,cx,y-26,30,ch,4); c.clip(); c.strokeStyle='#7d8287'; c.lineWidth=1.4;
    for(let r=0;r<7;r++){ c.beginPath(); c.moveTo(cx,y-26+r*11); c.lineTo(cx+30,y-26+r*11); c.stroke(); for(let k=0;k<2;k++){ const bx=cx+(r%2?7:15)+k*15; c.beginPath(); c.moveTo(bx,y-26+r*11); c.lineTo(bx,y-15+r*11); c.stroke(); } }
    c.restore(); roundRect(c,cx-4,y-32,38,10,3); c.fillStyle='#8a9096'; c.fill(); ol(c,2.6);
    adorna(c,'chimenea',{x:cx-5,y:y-37,w:40}); smoke(c,cx+15,y-36); }
  roofPath(c,x,y,w,rh); c.fillStyle='#7c5a3a'; c.fill(); // tejado de tablas
  c.save(); roofPath(c,x,y,w,rh); c.clip(); c.strokeStyle='#5d4027'; c.lineWidth=2; for(let px=x-20;px<x+w+20;px+=18){ c.beginPath(); c.moveTo(px,y-10); c.lineTo(px+6,y+rh+10); c.stroke(); } c.restore();
  roofPath(c,x,y,w,rh); ol(c,3);
  adorna(c,'tejado',{x,y,w,h,rh});
  const dw=70, dh=56, dx=x+w/2-dw/2, dy=y+h-dh-2, nt=nightLevel()>0.4; // portón abierto con el banco de trabajo
  roundRect(c,dx,dy,dw,dh,6); c.fillStyle=nt?'#c98a3a':'#4a3424'; c.fill(); ol(c,2.6);
  if(nt&&curScreen==='village') NIGHTWINS.push([dx,dy,dw,dh]);
  roundRect(c,dx+8,dy+28,dw-16,10,2); c.fillStyle='#c98f5a'; c.fill(); ol(c,1.8); c.font='16px serif'; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText('🔨',dx+22,dy+24); c.fillText('📐',dx+48,dy+24);
  c.fillStyle='#9a6338'; c.beginPath(); c.moveTo(dx,dy); c.lineTo(dx-16,dy+6); c.lineTo(dx-16,dy+dh); c.lineTo(dx,dy+dh); c.closePath(); c.fill(); ol(c,2.4);
  c.beginPath(); c.moveTo(dx+dw,dy); c.lineTo(dx+dw+16,dy+6); c.lineTo(dx+dw+16,dy+dh); c.lineTo(dx+dw,dy+dh); c.closePath(); c.fill(); ol(c,2.4);
  adorna(c,'fachada',{x,y,w,h,rh,wy,wh,dw,dh});
  tallerPlano(c,x+22,wy+14,38,30);
  tallerTroncos(c,x+6,y+h+4,5);
  tallerRueda(c,x+w+22,y+h-34,40);
  signX(c,x+w/2,wy-2,'🦫 Taller de obras');
}
ROADS.push([[OBRAS_SITIO.door[0],OBRAS_SITIO.door[1]-4],[OBRAS_SITIO.door[0],832]]); // caminito hasta el camino del puente
edificio({ id:'obras', x:OBRAS_SITIO.x, y:OBRAS_SITIO.y, w:OBRAS_SITIO.w, h:OBRAS_SITIO.h, door:OBRAS_SITIO.door, luz:true,
  ve:b=>vis(b.x+b.w/2+20,b.y+b.h/2,Math.max(b.w,b.h)),
  toque:b=>({x:b.x,y:b.y-30,w:b.w+60,h:b.h+30}),
  dibuja:(c,b)=>tallerDibuja(c,b),
  abre:()=>openTaller(), alcalde:()=>openTaller(),
  mapa:{color:'#a8743f',etiqueta:'🦫 Obras'} });
