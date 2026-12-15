"use strict";
/* =========================================================
   GRANJA · cuidar los animales (paso 5, desde el 13 dic 2026; reglas en «La granja» de las Instrucciones vivas)
   - Dar de comer: una vez al día por animal, con una verdura de la cesta del huerto (p.paq.huerto.cesta).
     Comer +2 puntos de cariño; su comida favorita (GJ_ESP.fav, cualquiera de las dos) +3. a.ult = día que comió.
   - Llenar el bebedero: una vez al día por corral (G.beb). Un día cuenta como «bien comido» (a.dc +1, a.dcd = ese
     día) cuando el animal ha comido y el bebedero está lleno; con esos días crece (gjEtapa, GJ_CRECE).
   - Acariciar: una vez al día por animal, +1 (a.car = día).
   - Corazones: 10/25/45/70/100 puntos (GJ_CORAZON), como mucho 100. Bajan despacio: el primer día sin comer
     no pasa nada; desde el segundo, −2 al día (a.pd = días de bajada ya aplicados desde la última comida).
     Se aplica al entrar la dueña en su corral (gcAlEntrar). Lo ganado (accesorios, álbum) no se pierde nunca.
   - Diario (para la libreta y los encargos): G.hist[día] = {c:{id:cultivo}, k:[ids acariciados], b:1, p:{id:pts}};
     se guardan los últimos 60 días.
   Sin botones: el premio es verlos crecer y quererla. Nada de esto se hace en una visita ni en el paseo.
   ========================================================= */
const GC_FX=[]; // corazones y verduras que flotan en el corral
/* avisos que llegan con retraso (crecer, nidos, corazones que bajan…): esperan a que no haya otro diálogo abierto,
   para no tapar una pregunta o una compra a medias, y salen de uno en uno. Si la niña ya ha salido del corral, no salen. */
function gcAviso(o,espera){ GC.cola=(GC.cola||Promise.resolve()).then(()=>new Promise(res=>{ let n=0;
  const t=()=>{ if(curScreen!=='corral'||GC.vis) return res(); if($('#dlg').classList.contains('on')){ if(++n>200) return res(); return setTimeout(t,500); } (typeof o==='function'?Promise.resolve(o()):say(o)).then(res,res); };
  setTimeout(t,espera||600); })); return GC.cola; }
function gcHoy(){ return today(); }
function gcHambre(a){ return a.ult!==gcHoy(); }
function gcFav(a,cult){ return GJ_ESP[a.k].fav.includes(cult); }
function gcCesta(p){ const H=(typeof huLee==='function')&&huLee(p); return H?(H.cesta||(H.cesta={})):null; }
function gcDiario(G){ const h=gcHoy(); G.hist=G.hist||{}; const d=G.hist[h]=G.hist[h]||{c:{},k:[],p:{}};
  const ks=Object.keys(G.hist).sort(); while(ks.length>60) delete G.hist[ks.shift()]; return d; }
function gcApunta(G,a){ gcDiario(G).p[a.id]=a.pts||0; }
/* al entrar la dueña: bajan los corazones de los que llevan más de un día sin comer */
function gcAlEntrar(p){
  const G=gcIni(p), hoy=gcHoy(), tristes=[];
  if(typeof gjAlbAlDia==='function') gjAlbAlDia(G);
  G.an.forEach(a=>{ const ult=a.ult||a.desde||hoy, sin=dayNum(hoy)-dayNum(ult)-1, debe=Math.max(0,sin-1);
    if(debe>(a.pd||0)){ const antes=gcCorazones(a.pts); a.pts=Math.max(0,(a.pts||0)-2*(debe-(a.pd||0))); a.pd=debe; if(gcCorazones(a.pts)<antes) tristes.push(a.n); } });
  if(typeof gjRetoIni==='function') gjRetoIni(G);
  if(typeof gjPerroAlEntrar==='function') gjPerroAlEntrar(p); // el perro pastor (granja-perro.js)
  if(typeof gjLogrosMira==='function') gjLogrosMira(p); // regalos de Remedios (granja-logros.js)
  if(typeof gjCelebra==='function'&&G.nivGVisto!=null&&gjNivG(p)>G.nivGVisto) gcAviso(()=>gjCelebra(p),1200);
  if(typeof gjNacimientos==='function') GC.cola=(GC.cola||Promise.resolve()).then(()=>new Promise(res=>{ let n=0; const t=()=>{ if(curScreen!=='corral'||GC.vis||GC.p!==p) return res(); if($('#dlg').classList.contains('on')){ if(++n>200) return res(); return setTimeout(t,500); } gjNacimientos(p).then(res,res); }; setTimeout(t,1600); }));
  if(tristes.length){ saveQuiet(); gcAviso({face:'👒',name:'Remedios',text:`${tristes.slice(0,3).join(', ')} ${tristes.length>1?'te han echado':'te ha echado'} de menos. Si les das de comer cada día, el cariño vuelve enseguida.`},900); }
}
function gcSube(p,G,a,n,motivo){
  const antes=gcCorazones(a.pts); a.pts=Math.min(100,(a.pts||0)+n); const ahora=gcCorazones(a.pts);
  gcApunta(G,a); const s=GC.st[a.id]; if(s) for(let i=0;i<Math.min(3,n);i++) GC_FX.push({x:s.x+(i-1)*14,y:s.y-GJ_ESP[a.k].alto*GJ_ESP[a.k].sc*0.6,t:0,d:i*0.15,e:'❤️'});
  if(ahora>antes&&typeof gjAlbAbre==='function'&&gjAlbAbre(G,a.k,ahora)) setTimeout(()=>toast('📖 ¡Página nueva en el álbum de la granja!',3000),3300);
  if(ahora>antes&&typeof gjXp==='function') gjXp(p,'corazon');
  if(ahora>antes){ sfxLevel(); const extra=ahora===5?' ¡Su corazón brilla dorado!':ahora===1?' Ahora vendrá a saludarte.':'';
    toast(`${a.n} te quiere más: ${'❤️'.repeat(ahora)}${extra}`,3200); if(ahora>=3) addNews(p,'❤️',`tiene a ${a.n} con ${ahora} corazones`); }
}
function gcCuenta(p,G,a){ // ¿cuenta hoy como día bien comido?
  const hoy=gcHoy(); if(a.ult!==hoy||G.beb!==hoy||a.dcd===hoy) return;
  const e0=gjEtapa(a); a.dc=(a.dc||0)+1; a.dcd=hoy; const e1=gjEtapa(a);
  if(typeof gjProduce==='function') gjProduce(p,G,a);
  if(e1>e0&&typeof gjPrevision==='function') gjPrevision(p,G,a);
  let descubre=''; if(e1===1&&e0===0&&!a.s){ a.s=Math.random()<.5?'m':'h'; descubre=a.s==='h'?'¡Y ya se sabe: es hembra! ':'¡Y ya se sabe: es macho! '; }
  if(e1>e0&&typeof gjXp==='function') gjXp(p,'crece');
  if(e1>e0){ const nom=gjNombreDe(a); addNews(p,e1===2?'🎉':'🌱',`ha visto crecer a ${a.n}: ya es ${e1===2?'adult'+(a.s==='h'?'a':'o'):'joven'} (${nom.toLowerCase()})`); fanfare();
    gcAviso({face:'👒',name:'Remedios',text:`¡Mira a ${a.n}! Ya no es una cría: ahora es ${a.s==='h'?'una':'un'} ${nom.toLowerCase()}. ${descubre}¡Cómo ha crecido gracias a tus cuidados!`,
      html:`<div style="text-align:center"><img src="${gcMini(a.k,e1,a.s==='m')}" style="width:180px"></div>`}); }
}
/* ---------- acciones ---------- */
function gcPuedeCuidar(){ const p=P(); return !!p&&!GC.vis&&!VISIT&&!REMOTO&&GC.p===p; }
function gcBebedero(){
  if(!gcPuedeCuidar()) return; const p=P(), G=gcIni(p), hoy=gcHoy();
  if(G.beb===hoy){ toast('💧 El bebedero ya está lleno hoy'); return; }
  G.beb=hoy; gcDiario(G).b=1; G.an.forEach(a=>gcCuenta(p,G,a)); if(typeof gjXpCuidado==='function') gjXpCuidado(p,G); save('Llenó el bebedero'); beep(700,0.08,'sine',0.05); setTimeout(()=>beep(900,0.08,'sine',0.05),90);
  GC_FX.push({x:GC.W*0.64,y:GC.top+120,t:0,d:0,e:'💧'}); toast('💧 ¡Bebedero lleno! Los animales tienen agua fresca.'); gcBarra();
}
async function gcAcariciar(a){
  if(!gcPuedeCuidar()) return; const p=P(), G=gcIni(p), hoy=gcHoy();
  if(a.car===hoy){ toast(`${a.n} ya ha recibido sus mimos de hoy`); return; }
  a.car=hoy; gcDiario(G).k.push(a.id); gcSube(p,G,a,1,'caricia'); save('Acarició a '+a.n); beep(880,0.06,'triangle',0.05); setTimeout(()=>beep(1100,0.06,'triangle',0.05),80);
}
async function gcComer(a){
  if(!gcPuedeCuidar()) return; const p=P(), G=gcIni(p), hoy=gcHoy();
  if(a.ult===hoy){ toast(`${a.n} ya ha comido hoy. ¡Mañana más!`); return; }
  const ces=gcCesta(p), ks=ces?Object.keys(ces).filter(k=>ces[k]>0):[];
  if(!ks.length) return say({face:'👒',name:'Remedios',text:huAbierta(p)?'Tu cesta está vacía. Recoge verduras en tu huerto, al otro lado del río, y vuelve a darles de comer.':'Para darles de comer hacen falta verduras de tu huerto. Cuando tu parcela esté abierta, el robot te ayudará a cultivarlas.'});
  const html=`<div style="text-align:center;margin-bottom:6px"><img src="${gcMini(a.k,gjEtapa(a),a.s==='m')}" style="width:140px"></div><div class="gc-ideas" style="justify-content:center">${ks.map(k=>`<button class="btn" data-c="${k}" style="font-size:20px;min-height:52px">${HU_CULT[k].e} ${HU_CULT[k].n} <small>(${ces[k]})</small></button>`).join('')}</div>`;
  let cult=null;
  const pr=say({face:'👒',name:'¿Qué le das a '+a.n+'?',speak:false,html,buttons:[{t:'Ahora no'}]});
  setTimeout(()=>document.querySelectorAll('.gc-ideas button[data-c]').forEach(b=>b.onclick=()=>{ cult=b.dataset.c; document.querySelector('#dlg.on .dlgbtns button').click(); }),30);
  await pr; if(!cult||a.ult===hoy||!(ces[cult]>0)) return;
  ces[cult]--; a.ult=hoy; a.pd=0; gcDiario(G).c[a.id]=cult;
  const fav=gcFav(a,cult); gcSube(p,G,a,fav?3:2,'comer'); gcCuenta(p,G,a); logAct(p,'gc',1,fav?1:0); if(typeof gjXpCuidado==='function') gjXpCuidado(p,G);
  const s=GC.st[a.id]; if(s) GC_FX.push({x:s.x,y:s.y-30,t:0,d:0,e:HU_CULT[cult].e});
  save(`Dio de comer a ${a.n}`); sfxBuy();
  toast(fav?`😋 ¡A ${a.n} le encanta! +3 de cariño`:`🍽️ ${a.n} ha comido. +2 de cariño`,3000);
  setTimeout(()=>{ if(G.beb!==gcHoy()&&curScreen==='corral') toast('💧 ¡No olvides llenar el bebedero! Sin agua no crecen.',3200); },3100);
  gcBarra();
}
async function gcDarDeComer(){ // botón de la barra: elige a quién
  if(!gcPuedeCuidar()) return; const G=gcIni(P()), ham=G.an.filter(gcHambre);
  if(!ham.length){ toast('🍽️ Hoy ya han comido todos. ¡Qué bien cuidados!'); return; }
  let id=null;
  const pr=say({face:'👒',name:'¿A quién le das de comer?',speak:false,html:`<div class="gc-tienda">${ham.map(a=>`<div class="gc-esp" data-id="${a.id}"><img src="${gcMini(a.k,gjEtapa(a),a.s==='m')}"><div>${esc(a.n)}</div><small>${'❤️'.repeat(gcCorazones(a.pts))||'🤍'}</small></div>`).join('')}</div>`,buttons:[{t:'Ahora no'}]});
  setTimeout(()=>document.querySelectorAll('.gc-esp[data-id]').forEach(d=>d.onclick=()=>{ id=d.dataset.id; document.querySelector('#dlg.on .dlgbtns button').click(); }),30);
  await pr; const a=G.an.find(x=>x.id===id); if(a) await gcComer(a);
}
/* ---------- lo que se dibuja encima ---------- */
function gcEfectos(c,dt){
  for(let i=GC_FX.length-1;i>=0;i--){ const f=GC_FX[i]; f.t+=dt; const u=f.t-f.d; if(u<0) continue; if(u>1.4){ GC_FX.splice(i,1); continue; }
    c.globalAlpha=Math.max(0,1-u/1.4); c.font='26px serif'; c.textAlign='center'; c.fillStyle='#000'; c.fillText(f.e,f.x+Math.sin(u*6)*6,f.y-u*50); c.globalAlpha=1; }
}
function gcBebederoVacio(c){ const bx=GC.W*0.64, byy=GC.top+170; roundRect(c,bx-52,byy-27,104,12,6); c.fillStyle='#d8cdb6'; c.fill(); c.strokeStyle='rgba(74,52,36,.35)'; c.lineWidth=1.4; c.stroke(); }
function gcCuenco(c,x,y){ // «tiene hambre»: cuenco vacío dibujado
  c.beginPath(); c.ellipse(x,y-6,11,4,0,0,Math.PI*2); c.fillStyle='#7a5230'; c.fill(); ol(c,1.6);
  c.beginPath(); c.moveTo(x-11,y-6); c.quadraticCurveTo(x-10,y+5,x,y+5); c.quadraticCurveTo(x+10,y+5,x+11,y-6); c.closePath(); c.fillStyle='#e4574f'; c.fill(); ol(c,1.8);
  c.fillStyle='#fff'; c.beginPath(); c.arc(x-4,y-1,1.6,0,Math.PI*2); c.fill(); }
