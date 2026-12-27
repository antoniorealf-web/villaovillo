"use strict";
/* =========================================================
   PAQUETE: EL BULEVAR 🌳 (desde el 20 dic 2026; se enciende con el pueblo ampliado, el 8 ene 2027)
   Reglas en «Reglas vigentes» de las Instrucciones vivas. El sitio y el dibujo fijo están en js/mundo/bulevar.js (BV).
   - Casas de Bellota la ardilla y Roque el zorro (sus charlas: paquetes/bulevar-vecinos.js).
   - Árboles: 16 huecos en el andén central, de las dos (planta la que llega primero). Se puede trasplantar
     un árbol del jardín (con lo crecido), plantar una semilla de árbol de la cesta o comprar en el Taller
     un olivo (40), una jacaranda (50) o un magnolio (60). Crecen solos (un riego por día) y no se quitan.
     Cada árbol se guarda en la partida de quien lo plantó: paqDatosNina(p,'bulevar').arb = [{h, k, rg, f, t}].
     bvArboles() junta los de las dos; si las dos tablets plantan en el mismo hueco sin conexión, el más
     antiguo se queda y el otro pasa al siguiente hueco libre (siempre igual en las dos tablets).
   - Glorieta: votan las dos en el Taller (fuente 300, reloj de flores 350, quiosco 400). Si coinciden, se
     elige y se guarda (elegida) en la partida; si no, el alcalde puede decidir (orden 'paq' voto para las dos).
     La obra es una obra del Taller (glFuente, glReloj, glQuiosco) que solo se ve si es la elegida.
   Datos de cada niña: paqDatosNina(p,'bulevar') = {voto, elegida, arb, deseo, reloj, ...} (vecinos: bel, roq, preg).
   ========================================================= */
const BVP_ID='bulevar';
paquete({ id:BVP_ID, nombre:'El bulevar', emoji:'🌳', cuando:{logro:()=>ampActivo(), texto:'Con la otra orilla (8 de enero)'},
  info(){ const e=bvElegida(); return `Árboles: ${bvArboles().length} de ${BV.huecos.length} · glorieta: ${e?GL_OPC[e].n+(obraHecha(GL_OPC[e].obra)?' (hecha)':' (en obras)'):'sin elegir'}`; },
  pruebas:[{t:'🌳 El bulevar (10 ene)', q:'&fecha=2027-01-10'}] });
const BVP=PAQUETES.find(d=>d.id===BVP_ID);
function bvD(p){ const d=paqDatosNina(p,BVP_ID); d.arb=d.arb||[]; return d; }
function bvL(p){ return (p&&p.paq&&p.paq[BVP_ID])||{}; }
function bvYo(){ const p=P(); return p&&!VISIT&&!REMOTO?p:null; }

/* ---------- casas de Bellota y Roque ---------- */
function bvCasaDibuja(c,b,k){ const o=k==='bellota'?{wall:'#f6e4cc',roof:'#b5651d',label:'🐿️ Casa de Bellota',acc:'#f4c430',chimney:true}:{wall:'#eef2e2',roof:'#4f8a5b',label:'🦊 Casa de Roque',acc:'#e8813a'};
  bldgX(c,b,o);
  if(k==='bellota'){ c.font='18px serif'; c.textAlign='center'; c.fillText('📚',b.x+30,b.y+b.h-6); c.fillText('🌰',b.x+b.w-26,b.y+b.h-6); }
  else { c.font='18px serif'; c.textAlign='center'; c.fillText('🧳',b.x+28,b.y+b.h-6); c.fillText('🗺️',b.x+b.w-28,b.y+b.h-6); } }
for(const k of ['bellota','roque']){ const R=BV.casas[k];
  edificio({ id:'casa_'+k, x:R.x, y:R.y, w:R.w, h:R.h, door:R.door, luz:true, ritmo:1200, otroLado:k==='roque', activo:()=>AMPLIO,
    dibuja:(c,b)=>bvCasaDibuja(c,b,k), abre:()=>k==='bellota'?bellotaHabla():roqueHabla(),
    alcalde:()=>say({face:NPCS[k].e,name:NPCS[k].n,text:k==='bellota'?'¡Hola, señor alcalde! Aquí contesto los porqués de las niñas. ¡Y si me preguntan algo que no sé, lo averiguo!':'¡Hola, señor alcalde! Les cuento historias de mis viajes… y a veces les cuelo una trola para ver si me pillan.'}),
    mapa:{color:'#c8743a',etiqueta:k==='bellota'?'🐿️ Bellota':'🦊 Roque'} }); }

/* ---------- árboles del bulevar ---------- */
const BV_ARB_TIENDA=[
  {k:'bv_olivo',esp:'olivo',n:'Olivo',p:40,txt:'Un árbol que vive cientos de años. Sus hojas son verde plateado y da aceitunas.'},
  {k:'bv_jacaranda',esp:'jacaranda',n:'Jacaranda',p:50,txt:'En primavera se llena de flores moradas. ¡El bulevar parecerá un cuento!'},
  {k:'bv_magnolio',esp:'magnolio',n:'Magnolio',p:60,txt:'Hojas brillantes y unas flores blancas enormes que huelen de maravilla.'}];
BV_ARB_TIENDA.forEach(x=>{ PL_ARB[x.k]=x.esp; }); // se dibujan con plArbol (js/zonas/casa/jardin-plantas.js)
function bvNomArbol(k){ const t=BV_ARB_TIENDA.find(x=>x.k===k); if(t) return t.n; const n=itemInfo(k).n; return n==='?'?'Árbol':n; }
/* Todos los árboles plantados: [{h (id del hueco), k, rg (riegos de hoy), quien, color, f}] */
function bvArboles(){ const todos=[]; DB.profiles.filter(Boolean).forEach(q=>(bvL(q).arb||[]).forEach(a=>todos.push({...a,quien:q.name,color:q.color,pid:q.id})));
  todos.sort((a,b)=>(a.t||0)-(b.t||0)); const usado={}, out=[];
  todos.forEach(a=>{ let h=a.h; if(usado[h]){ const libre=BV.huecos.find(x=>!usado[x.id]); if(!libre) return; h=libre.id; } usado[h]=1;
    const dias=Math.max(0,dayNum(today())-dayNum(a.f||today())); out.push({...a,h,rg:Math.min(plTope(a.k)||70,(a.rg||0)+dias)}); });
  return out; }
function bvHuecosLibres(){ const oc=new Set(bvArboles().map(a=>a.h)); return BV.huecos.filter(h=>!oc.has(h.id)); }
function bvPlanta(p,h,k,rg){ const d=bvD(p); d.arb.push({h,k,rg:rg||0,f:today(),t:Date.now()}); }
function bvEtapaTxt(a){ const e=plEtapa({k:a.k,rg:a.rg,g:0,need:0}); return e?e.n:''; }
/* árboles de la cesta que se pueden plantar (semillas de árbol y árboles de premio) */
function bvSemillas(p){ return Object.keys(p.inv||{}).filter(k=>p.inv[k]>0&&plTipo(jdK(k))==='arbol'); }
/* árboles del jardín (para trasplantar) */
function bvDelJardin(p){ const out=[]; (p.jardin&&p.jardin.cel||[]).forEach((o,i)=>{ if(o&&plTipo(o.k)==='arbol') out.push({i,o}); }); return out; }
function bvSacaDelJardin(p,i){ const o=p.jardin.cel[i]; if(!o) return null; p.jardin.cel[i]=null; (o.en||[]).forEach(k2=>{ if(k2) p.inv[k2]=(p.inv[k2]||0)+1; }); return o; }
async function bvHueco(hid){
  const H=BV.huecos.find(x=>x.id===hid), num=+hid.slice(1), a=bvArboles().find(x=>x.h===hid), p=bvYo();
  if(a) return say({face:'🌳',name:`${bvNomArbol(a.k)} · hueco ${num}`,text:`Lo plantó ${a.quien} el ${a.f.slice(8)}/${a.f.slice(5,7)}. Ahora es ${/^[aeiou]/.test(bvEtapaTxt(a))?'un ':'un '}${bvEtapaTxt(a)}. Los árboles del bulevar crecen solos: no hace falta regarlos.`});
  if(!p) return say({face:'🕳️',name:`Hueco ${num}`,text:'Un hueco libre para plantar un árbol. Lo pueden llenar las niñas.'});
  const sem=bvSemillas(p), jar=bvDelJardin(p), ops=[];
  sem.forEach(k=>ops.push({t:`🌱 ${itemInfo(jdK(k)).n} de mi cesta`,fn:()=>{ p.inv[k]--; if(!p.inv[k]) delete p.inv[k]; return {k:jdK(k),rg:plPremio(jdK(k))?30:0}; }}));
  jar.forEach(({i,o})=>ops.push({t:`🌳 ${itemInfo(o.k).n} de mi jardín (${plEtapa(o).n})`,fn:()=>{ const x=bvSacaDelJardin(p,i); return x&&{k:jdK(x.k),rg:plRiegos(x)}; }}));
  const html=`<div class="counter">Puedes trasplantar un árbol de tu jardín (Rufo lo trae con lo que haya crecido), plantar una semilla de árbol de tu cesta o comprar un árbol especial en el Taller de obras. Lo que plantes aquí se queda para siempre, con un cartel con tu nombre.</div>`;
  const r=await say({face:'🦫',name:`Hueco ${num} del bulevar`,text:ops.length?'¿Qué plantamos aquí?':'Para plantar aquí necesitas una semilla de árbol en tu cesta o un árbol en tu jardín. ¡O comprar uno especial en el Taller!',html,
    buttons:ops.map(o=>({t:o.t,cls:'primary'})).concat([{t:'🛒 Ver árboles en el Taller'},{t:'Ahora no'}])});
  if(r===ops.length){ void openTaller(); return; } if(r>ops.length) return;
  const ok=await say({face:'🦫',name:'Rufo',text:'¿Seguro? Lo que se planta en el bulevar ya no se puede quitar ni mover.',buttons:[{t:'No'},{t:'¡Sí, plántalo!',cls:'primary'}]}); if(ok!==1) return;
  if(bvArboles().some(x=>x.h===hid)) return say({face:'🦫',name:'Rufo',text:'¡Vaya! Alguien acaba de plantar aquí. Elige otro hueco.'});
  const t=ops[r].fn(); if(!t) return; bvPlanta(p,hid,t.k,t.rg); fanfare(); addNews(p,'🌳',`ha plantado ${/a$/.test(bvNomArbol(t.k))?'una':'un'} ${bvNomArbol(t.k).toLowerCase()} en el bulevar`); save('Plantó un árbol en el bulevar');
  await say({face:'🦫',name:'Rufo',text:`¡Listo! Ya está plantado en el hueco ${num}, con un cartel con tu nombre. Crecerá solo, día a día.`}); }
// cada hueco se puede tocar (sin ocupar sitio: se puede pasar por encima)
BV.huecos.forEach(H=>edificio({ id:'bv_'+H.id, x:H.x, y:H.y, w:0, h:0, door:[H.x,H.y+46], ritmo:200, caja:b=>[b.x-62,b.y-140,b.x+62,b.y+32], activo:()=>AMPLIO, otroLado:H.x>1990,
  ve:b=>vis(b.x,b.y-60,200), toque:b=>({x:b.x-30,y:b.y-110,w:60,h:124}), dibuja:(c)=>bvDibujaHueco(c,H), abre:()=>bvHueco(H.id), alcalde:()=>bvHueco(H.id) }));
let BV_CACHE={t:0,l:[]};
function bvArbolesCache(){ if(Date.now()-BV_CACHE.t>2000){ BV_CACHE={t:Date.now(),l:bvArboles()}; } return BV_CACHE.l; }
function bvDibujaHueco(c,H){ const a=bvArbolesCache().find(x=>x.h===H.id); if(!a) return;
  plDibuja(c,{k:a.k,rg:a.rg,g:0,need:0},H.x,H.y,tGlobal,0.85,+H.id.slice(1));
  // cartelito con el nombre
  c.font="700 12px 'Baloo 2',sans-serif"; const tw=c.measureText(a.quien).width+12; roundRect(c,H.x-tw/2,H.y+8,tw,16,5); c.fillStyle='#fff3c4'; c.fill(); ol(c,1.4);
  c.fillStyle=a.color||'#5a3d22'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(a.quien,H.x,H.y+16.5); }
/* trasplantar desde el jardín: botón cuando se lleva un árbol en la mano (enchufe 'jardin') */
async function bvTrasplanta(p){ const i=GD.mano, o=i!=null&&p.jardin.cel[i]; if(!o||plTipo(o.k)!=='arbol') return;
  const libre=bvHuecosLibres()[0]; if(!libre) return say({face:'🦫',name:'Rufo',text:'¡El bulevar ya está lleno de árboles! No queda ningún hueco libre.'});
  const r=await say({face:'🦫',name:'Rufo',text:`¿Llevo tu ${itemInfo(o.k).n.toLowerCase()} al bulevar? Lo planto en el hueco ${+libre.id.slice(1)}, con lo que ha crecido y un cartel con tu nombre. Allí ya no se puede quitar ni mover.`,buttons:[{t:'No'},{t:'¡Sí, llévalo!',cls:'primary'}]}); if(r!==1) return;
  const x=bvSacaDelJardin(p,i); if(!x) return; jdSoltar(); bvPlanta(p,libre.id,jdK(x.k),plRiegos(x)); fanfare(); addNews(p,'🌳','ha llevado un árbol de su jardín al bulevar'); save('Trasplantó un árbol al bulevar'); renderHouse();
  toast(`🌳 ¡Plantado en el hueco ${+libre.id.slice(1)} del bulevar! Ya tienes sitio libre en tu jardín.`,3200); }
BVP.enchufes.jardin=function(p){ if(!AMPLIO||VISIT||REMOTO) return []; const o=GD.mano!=null&&p.jardin&&p.jardin.cel[GD.mano];
  if(o&&plTipo(o.k)==='arbol') return [{t:'🌳 Llevar al bulevar',cls:'green',fn:()=>bvTrasplanta(p),nota:'Rufo lo planta en un hueco libre del bulevar, con lo que ha crecido.'}]; return []; };

/* ---------- la glorieta ---------- */
const GL_OPC={
  fuente:{n:'Fuente de los peces',e:'⛲',precio:300,txt:'Un surtidor con peces de piedra que echan agua y que de noche se ilumina. Una vez al día puedes echar un botón y pedir un deseo.',
    forma:[{t:'c',x:0,y:-14,r:34,c:'#cfd8dc'},{t:'c',x:0,y:-16,r:26,c:'#6cb8f0'},{t:'r',x:-5,y:-56,w:10,h:42,c:'#cfd8dc'},{t:'c',x:0,y:-60,r:9,c:'#6cb8f0'},{t:'p',p:[[-30,-30],[-18,-40],[-14,-28]],c:'#f29b38'},{t:'p',p:[[30,-30],[18,-40],[14,-28]],c:'#f29b38'}]},
  reloj:{n:'Reloj de flores',e:'🕰️',precio:350,txt:'Un reloj gigante hecho de flores que marca la hora de verdad. Tócalo y practica la hora: ¡te pondrá retos!',
    forma:[{t:'c',x:0,y:-30,r:36,c:'#7fbf5e'},{t:'c',x:0,y:-30,r:28,c:'#fffaf1'},{t:'r',x:-2,y:-52,w:4,h:22,c:'#3a2a20'},{t:'r',x:0,y:-32,w:18,h:4,c:'#3a2a20'},{t:'c',x:0,y:-60,r:5,c:'#e4574f'},{t:'c',x:28,y:-30,r:5,c:'#f4c430'},{t:'c',x:-28,y:-30,r:5,c:'#e46fa8'},{t:'c',x:0,y:-2,r:5,c:'#a678d6'}]},
  quiosco:{n:'Quiosco de música',e:'🎵',precio:400,txt:'Un templete donde suena la música del pueblo. Tú eliges la canción y los domingos los vecinos salen a bailar.',
    forma:[{t:'r',x:-36,y:-10,w:72,h:10,c:'#e9c48f'},{t:'r',x:-30,y:-46,w:6,h:36,c:'#fffaf1'},{t:'r',x:24,y:-46,w:6,h:36,c:'#fffaf1'},{t:'r',x:-3,y:-46,w:6,h:36,c:'#fffaf1'},{t:'p',p:[[-42,-44],[0,-72],[42,-44]],c:'#d9534f'},{t:'c',x:0,y:-74,r:4,c:'#f4c430'}]}
};
const GL_IDS={fuente:'glFuente',reloj:'glReloj',quiosco:'glQuiosco'};
for(const k in GL_OPC){ const d=GL_OPC[k]; d.k=k; d.obra=obra({ id:GL_IDS[k], n:d.n, e:d.e, precio:d.precio, txt:d.txt, forma:d.forma, donde:'En la glorieta del bulevar.', cuando:()=>AMPLIO&&bvElegida()===k }); }
/* La elegida: la guardada en alguna partida o, si las dos votan lo mismo (o solo hay una niña), su voto */
function bvElegida(){ const ns=DB.profiles.filter(Boolean); const g=ns.map(q=>bvL(q).elegida).find(Boolean); if(g&&GL_OPC[g]) return g;
  const v=ns.map(q=>bvL(q).voto); if(ns.length&&v.every(x=>x&&x===v[0])) return v[0]; return null; }
function bvFijaElegida(){ const p=bvYo(), e=bvElegida(); if(p&&e&&!bvL(p).elegida){ bvD(p).elegida=e; saveQuiet(); } }
async function bvVota(k){ const p=bvYo(); if(!p) return; const d=bvD(p); d.voto=k; save('Votó para la glorieta'); sfxBuy();
  const otra=DB.profiles.find(q=>q&&q.id!==p.id), vo=otra&&bvL(otra).voto;
  if(bvElegida()===k){ bvFijaElegida(); addNews(p,GL_OPC[k].e,`¡La glorieta del bulevar tendrá ${GL_OPC[k].n.toLowerCase()}!`);
    await say({face:'🦦',name:'Lía',text:`¡Decidido! Las dos queréis ${GL_OPC[k].n.toLowerCase()}. Ya tengo el plano: cuando quieras, pon botones para la obra.`}); }
  else if(vo) await say({face:'🦦',name:'Lía',text:`Tú has votado ${GL_OPC[k].n.toLowerCase()}, pero ${otra.name} ha votado ${GL_OPC[vo].n.toLowerCase()}. Habladlo entre las dos: cuando votéis lo mismo, empezamos. Si no os ponéis de acuerdo, decidirá el alcalde.`});
  else await say({face:'🦦',name:'Lía',text:`¡Apuntado! Ahora falta que vote ${otra?otra.name:'tu hermana'}. Si votáis lo mismo, empezamos la obra.`});
  obPanel(); }
BVP.enchufes.taller=function(box,p){ if(!AMPLIO) return;
  bvFijaElegida();
  if(!bvElegida()){ box.append(el('div','wsec','🌳 La glorieta del bulevar: ¿qué ponemos?'));
    box.append(el('div','counter','En el centro del bulevar hay una glorieta vacía. Votad entre las dos qué queréis construir. Cuando votéis lo mismo, empieza la obra.'));
    const otra=DB.profiles.find(q=>q&&q.id!==p.id), vo=otra&&bvL(otra).voto, yo=bvL(p).voto;
    for(const k in GL_OPC){ const o=GL_OPC[k], d=el('div','ecard ob-card'+(yo===k?' sel':'')), top=el('div','ob-top'); top.append(obMiniPlano(o.obra));
      top.append(el('div','ob-info',`<div class="ob-nom">${o.e} ${esc(o.n)}</div><div class="counter">🔘 ${o.precio} botones entre las dos</div><div class="counter">${esc(o.txt)}</div><div class="counter">${yo===k?'✅ Tu voto':''}${vo===k?` · 🗳️ Voto de ${esc(otra.name)}`:''}</div>`));
      d.append(top); const b=el('div','ob-btns'), x=el('button','btn '+(yo===k?'':'primary'),yo===k?'Votado':'🗳️ Votar esta'); x.disabled=yo===k; x.onclick=e=>{ e.stopPropagation(); bvVota(k); }; b.append(x); d.append(b); box.append(d); } }
  // árboles especiales para el bulevar
  box.append(el('div','wsec','🌳 Árboles para el bulevar'));
  const libres=bvHuecosLibres().length;
  box.append(el('div','counter',libres?`Rufo los planta en el primer hueco libre del bulevar (quedan ${libres}).`:'El bulevar ya está lleno de árboles.'));
  BV_ARB_TIENDA.forEach(t=>{ const d=el('div','ecard ob-card'), top=el('div','ob-top'); const cv=document.createElement('canvas'), dpr=window.devicePixelRatio||1; cv.width=72*dpr; cv.height=72*dpr; cv.style.width='72px'; cv.style.height='72px';
    const c2=cv.getContext('2d'); c2.setTransform(dpr*72/180,0,0,dpr*72/180,0,0); try{ plDibuja(c2,{k:t.k,rg:45,g:0,need:0},90,170,0,1,0,true); }catch(e){} top.append(cv);
    top.append(el('div','ob-info',`<div class="ob-nom">${esc(t.n)} · 🔘 ${t.p}</div><div class="counter">${esc(t.txt)}</div>`)); d.append(top);
    const b=el('div','ob-btns'), x=el('button','btn green','🛒 Comprar y plantar'); x.disabled=!libres||p.coins<t.p; x.onclick=e=>{ e.stopPropagation(); bvCompra(t); }; b.append(x); d.append(b); box.append(d); }); };
async function bvCompra(t){ const p=bvYo(); if(!p) return; const libre=bvHuecosLibres()[0]; if(!libre) return; if(p.coins<t.p) return say({face:'🦫',name:'Rufo',text:'No te llegan los botones. ¡Vuelve cuando tengas algunos más!'});
  const r=await say({face:'🦫',name:'Rufo',text:`¿Compro ${/a$/.test(t.n)?'una':'un'} ${t.n.toLowerCase()} por ${t.p} botones y lo planto en el hueco ${+libre.id.slice(1)} del bulevar? Allí se queda para siempre.`,buttons:[{t:'No'},{t:'¡Sí!',cls:'primary'}]}); if(r!==1) return;
  p.coins-=t.p; bvPlanta(p,libre.id,t.k,30); sfxBuy(); fanfare(); addNews(p,'🌳',`ha plantado ${/a$/.test(t.n)?'una':'un'} ${t.n.toLowerCase()} en el bulevar`); save('Compró un árbol para el bulevar'); obPanel(); updateHUD();
  await say({face:'🦫',name:'Rufo',text:`¡Plantado en el hueco ${+libre.id.slice(1)}! Ve a verlo al bulevar: lleva un cartel con tu nombre.`}); }

/* dibujo de la glorieta (encima del suelo de js/mundo/bulevar.js) */
function glReloj(c,x,y,t){ const R=84; c.fillStyle='rgba(40,70,20,.2)'; c.beginPath(); c.ellipse(x+6,y+R*0.72+6,R+14,16,0,0,Math.PI*2); c.fill();
  c.fillStyle='#4f9a42'; c.beginPath(); c.ellipse(x,y+8,R+12,(R+12)*0.72,0,0,Math.PI*2); c.fill(); ol(c,2.6); c.fillStyle='#5aa64a'; c.beginPath(); c.ellipse(x,y,R+10,(R+10)*0.72,0,0,Math.PI*2); c.fill(); ol(c,2.6);
  c.fillStyle='#8fd16a'; c.beginPath(); c.ellipse(x,y,R,R*0.72,0,0,Math.PI*2); c.fill();
  const cols=['#e4574f','#f4c430','#fffaf1','#e46fa8','#a678d6','#f28c28'];
  for(let i=0;i<12;i++){ const a=i/12*Math.PI*2-Math.PI/2, fx=x+Math.cos(a)*R*0.82, fy=y+Math.sin(a)*R*0.82*0.72; c.fillStyle=cols[i%6]; for(let k=0;k<5;k++){ const b=k/5*Math.PI*2; c.beginPath(); c.arc(fx+Math.cos(b)*5,fy+Math.sin(b)*3.6,4,0,Math.PI*2); c.fill(); } c.fillStyle='#f4c430'; c.beginPath(); c.arc(fx,fy,2.6,0,Math.PI*2); c.fill(); }
  const d=new Date(now()), hh=d.getHours()%12+d.getMinutes()/60, mm=d.getMinutes()+d.getSeconds()/60;
  const hand=(ang,L,w,col)=>{ c.strokeStyle=OUT; c.lineWidth=w+3; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(ang)*L,y+Math.sin(ang)*L*0.72); c.stroke(); c.strokeStyle=col; c.lineWidth=w; c.stroke(); };
  hand(hh/12*Math.PI*2-Math.PI/2,R*0.45,7,'#3a2a20'); hand(mm/60*Math.PI*2-Math.PI/2,R*0.7,5,'#5a3d22');
  c.fillStyle='#f4c430'; c.beginPath(); c.arc(x,y,5,0,Math.PI*2); c.fill(); ol(c,1.6); c.lineCap='butt'; }
function glQuiosco(c,x,y,t){ c.fillStyle='#e9c48f'; c.beginPath(); c.ellipse(x,y,64,24,0,0,Math.PI*2); c.fill(); ol(c,2.6);
  for(const dx of [-48,-16,16,48]){ roundRect(c,x+dx-4,y-74,8,70,3); c.fillStyle='#fffaf1'; c.fill(); ol(c,2); }
  c.beginPath(); c.moveTo(x-66,y-70); c.quadraticCurveTo(x,y-122,x+66,y-70); c.quadraticCurveTo(x,y-80,x-66,y-70); c.fillStyle='#d9534f'; c.fill(); ol(c,2.6);
  c.fillStyle='#f4c430'; c.beginPath(); c.arc(x,y-108,5,0,Math.PI*2); c.fill(); ol(c,1.6);
  if(sndCfg().music){ c.font='20px serif'; c.textAlign='center'; for(let i=0;i<3;i++){ const ph=(t*0.5+i/3)%1; c.globalAlpha=1-ph; c.fillText(i%2?'🎵':'🎶',x-30+i*30+Math.sin(t*2+i)*6,y-120-ph*50); } c.globalAlpha=1; }
  if(new Date(now()).getDay()===0){ ['rosa','tomas','coco','nube'].filter(k=>npcs.some(n=>n.k===k)||k!=='nube').slice(0,3).forEach((k,i)=>{ const a=t*0.8+i*2.1; drawNPCFig(c,k,x+Math.cos(a)*100,y+40+Math.sin(a)*30,{t,moving:true,dir:Math.sin(a)>0?-1:1,sc:0.9}); }); } }
function glFuente(c,x,y,t){ fountainX(c,x,y,3); const nl=nightLevel();
  for(const s of [-1,1]){ c.save(); c.translate(x+s*58,y-6); c.scale(s,1); c.beginPath(); c.ellipse(0,0,14,8,0,0,Math.PI*2); c.fillStyle='#f29b38'; c.fill(); ol(c,1.8); c.beginPath(); c.moveTo(12,0); c.lineTo(22,-7); c.lineTo(22,7); c.closePath(); c.fill(); ol(c,1.6);
    c.fillStyle='#3a2a20'; c.beginPath(); c.arc(-6,-2,1.6,0,Math.PI*2); c.fill(); c.strokeStyle='rgba(120,190,255,.9)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-14,-2); c.quadraticCurveTo(-30,-16,-44,-2); c.stroke(); c.restore(); }
  if(nl>0.3){ c.save(); c.globalCompositeOperation='lighter'; const g=c.createRadialGradient(x,y-20,4,x,y-20,90); g.addColorStop(0,`rgba(120,200,255,${0.5*nl})`); g.addColorStop(1,'rgba(120,200,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y-20,90,0,Math.PI*2); c.fill(); c.restore(); } }
function glDibuja(c,b){ const G=BV.glorieta, e=bvElegida(), x=G.x, y=G.y+8;
  if(!e){ c.strokeStyle='#9a6338'; c.lineWidth=5; c.setLineDash([14,9]); c.beginPath(); c.ellipse(x,y-6,72,44,0,0,Math.PI*2); c.stroke(); c.setLineDash([]); signX(c,x,y-14,'❓ ¿Qué pondremos aquí?'); return; }
  const o=GL_OPC[e]; if(!obraHecha(o.obra)){ obMaqueta(c,x,y+10,1.5,o.obra,Math.min(1,obraTotal(o.obra.id)/o.precio)); signX(c,x,y+44,'🚧 '+o.n); return; }
  if(e==='reloj') glReloj(c,x,y-10,tGlobal); else if(e==='quiosco') glQuiosco(c,x,y+10,tGlobal); else glFuente(c,x,y+6,tGlobal); }
edificio({ id:'glorieta', x:BV.glorieta.x-90, y:BV.glorieta.y-40, w:180, h:70, door:[BV.glorieta.x,BV.glorieta.y+84], luz:true, activo:()=>AMPLIO,
  ve:b=>vis(BV.glorieta.x,BV.glorieta.y,260), toque:()=>({x:BV.glorieta.x-110,y:BV.glorieta.y-140,w:220,h:220}), dibuja:(c,b)=>glDibuja(c,b),
  abre:()=>glToca(), alcalde:()=>glToca(), mapa:{color:'#efe1bd',etiqueta:'🌳 Glorieta'} });
async function glToca(){ const e=bvElegida(), p=bvYo();
  if(!e) { const r=await say({face:'🦦',name:'Lía',text:'Esta glorieta está esperando algo bonito. Votad entre las dos en el Taller de obras qué queréis: una fuente de los peces, un reloj de flores o un quiosco de música.',buttons:p?[{t:'Luego'},{t:'🗳️ Ir a votar',cls:'primary'}]:[{t:'¡Vale!',cls:'primary'}]}); if(p&&r===1) void openTaller(); return; }
  const o=GL_OPC[e]; if(!obraHecha(o.obra)){ const r=await say({face:'🦫',name:'Rufo',text:`Aquí estamos construyendo ${o.n.toLowerCase()}. Llevamos ${Math.min(o.precio,obraTotal(o.obra.id))} de ${o.precio} botones. ¡Cada botón cuenta!`,buttons:p?[{t:'Luego'},{t:'🪵 Ir al Taller',cls:'primary'}]:[{t:'¡Vale!',cls:'primary'}]}); if(p&&r===1) void openTaller(GL_IDS[e]); return; }
  if(e==='fuente') return glDeseo(p); if(e==='reloj') return glRetoHora(p); return typeof cqListo==='function'&&cqListo()?openQuiosco():glElegirCancion(p); }
/* fuente: un deseo al día (1 botón; a veces un pez te devuelve 3) */
const GL_DESEOS=['¡Plof! Los peces de piedra te guiñan un ojo. Dicen que los deseos se cumplen más si trabajas un poquito para conseguirlos.','¡Plof! El agua hace burbujas de colores. Tu deseo está guardado en el fondo de la fuente.','¡Plof! Un pececito de piedra ha sonreído. ¡Qué buena señal!','¡Plof! El botón brilla en el fondo junto a los de los vecinos. Hoy es un buen día para un deseo.'];
async function glDeseo(p){ if(!p) return say({face:'⛲',name:'Fuente de los peces',text:'Las niñas echan aquí un botón al día para pedir un deseo.'}); const d=bvD(p);
  if(d.deseo===today()) return say({face:'⛲',name:'Fuente de los peces',text:'Ya has pedido tu deseo de hoy. ¡Mañana puedes pedir otro!'});
  if(p.coins<1) return say({face:'⛲',name:'Fuente de los peces',text:'Para pedir un deseo hace falta echar un botón.'});
  const r=await say({face:'⛲',name:'Fuente de los peces',text:'¿Echas un botón y pides un deseo? Cierra los ojos y piénsalo fuerte… ¡no se lo digas a nadie!',buttons:[{t:'Ahora no'},{t:'🔘 Echar un botón',cls:'primary'}]}); if(r!==1) return;
  p.coins-=1; d.deseo=today(); const premio=Math.random()<0.2; if(premio){ p.coins+=3; p.counters.earned+=3; } save('Pidió un deseo'); beep(880,0.12,'sine');
  await say({face:'⛲',name:'Fuente de los peces',text:premio?'¡Plof! Un pez de piedra salta y te devuelve tres botones. ¡Hoy es tu día de suerte!':pick(GL_DESEOS)}); updateHUD(); }
/* reloj de flores: un reto de la hora al día (1 botón y 1 de maestría de Panadería a la primera) */
function glHoraTxt(h,m){ const H=['doce','una','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once'], art=x=>x%12===1?'la':'las', hs=x=>H[x%12];
  if(m===0) return `${art(h)} ${hs(h)} en punto`; if(m===30) return `${art(h)} ${hs(h)} y media`; if(m===15) return `${art(h)} ${hs(h)} y cuarto`; if(m===45) return `${art(h+1)} ${hs(h+1)} menos cuarto`;
  const M={5:'cinco',10:'diez',20:'veinte',25:'veinticinco'}, mn=x=>M[x]||x;
  return m<30?`${art(h)} ${hs(h)} y ${mn(m)}`:`${art(h+1)} ${hs(h+1)} menos ${mn(60-m)}`; }
function glRelojCanvas(h,m,tam){ tam=tam||220; const cv=document.createElement('canvas'), dpr=window.devicePixelRatio||1; cv.width=tam*dpr; cv.height=tam*dpr; cv.style.width=tam+'px'; cv.style.height=tam+'px';
  const c=cv.getContext('2d'); c.scale(dpr*tam/220,dpr*tam/220); const x=110,y=110,R=96;
  c.beginPath(); c.arc(x,y,R+8,0,Math.PI*2); c.fillStyle='#5aa64a'; c.fill(); ol(c,3); c.beginPath(); c.arc(x,y,R,0,Math.PI*2); c.fillStyle='#fffaf1'; c.fill();
  const cols=['#e4574f','#f4c430','#e46fa8','#a678d6','#f28c28','#5aa0e8'];
  for(let i=1;i<=12;i++){ const a=i/12*Math.PI*2-Math.PI/2, fx=x+Math.cos(a)*R*0.82, fy=y+Math.sin(a)*R*0.82; c.fillStyle=cols[i%6]; for(let k=0;k<5;k++){ const b=k/5*Math.PI*2; c.beginPath(); c.arc(fx+Math.cos(b)*7,fy+Math.sin(b)*7,6,0,Math.PI*2); c.fill(); } c.fillStyle='#fffaf1'; c.beginPath(); c.arc(fx,fy,7,0,Math.PI*2); c.fill(); c.fillStyle='#3a2a20'; c.font="800 12px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText(i,fx,fy+1); }
  for(let i=0;i<60;i++){ if(i%5===0) continue; const a=i/60*Math.PI*2-Math.PI/2; c.fillStyle='#8a7a66'; c.beginPath(); c.arc(x+Math.cos(a)*R*0.62,y+Math.sin(a)*R*0.62,1.4,0,Math.PI*2); c.fill(); }
  const hand=(ang,L,w,col)=>{ c.strokeStyle=OUT; c.lineWidth=w+3; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+Math.cos(ang)*L,y+Math.sin(ang)*L); c.stroke(); c.strokeStyle=col; c.lineWidth=w; c.stroke(); };
  hand(((h%12)+m/60)/12*Math.PI*2-Math.PI/2,R*0.42,8,'#3a2a20'); hand(m/60*Math.PI*2-Math.PI/2,R*0.68,5,'#e4574f'); c.fillStyle='#f4c430'; c.beginPath(); c.arc(x,y,7,0,Math.PI*2); c.fill(); ol(c,2); return cv; }
async function glRetoHora(p){
  if(!p) return say({face:'🕰️',name:'Reloj de flores',text:'Marca la hora de verdad. Las niñas practican aquí la hora con un reto al día.'});
  const d=bvD(p), d0=new Date(now());
  const r0=await say({face:'🕰️',name:'Reloj de flores',text:`Ahora mismo marco ${glHoraTxt(d0.getHours()%12||12,d0.getMinutes())}.`+(d.reloj===today()?' Ya has hecho el reto de hoy, pero puedes practicar sin premio.':' ¿Hacemos el reto de la hora?'),html:'<div id="gl-r0" style="text-align:center"></div>',buttons:[{t:'Ahora no'},{t:d.reloj===today()?'Practicar':'¡Reto!',cls:'primary'}]});
  if(r0!==1) return;
  const g6=p.age<=7, ms=g6?[0,30,0,30,15,45]:[0,5,10,15,20,25,30,35,40,45,50,55], h=1+Math.floor(Math.random()*12), m=ms[Math.floor(Math.random()*ms.length)];
  const ok=glHoraTxt(h,m), set=new Set([ok]); let guard=0; while(set.size<3&&guard++<50){ const h2=g6?(Math.random()<0.5?h:1+Math.floor(Math.random()*12)):1+Math.floor(Math.random()*12), m2=Math.random()<0.5?m:ms[Math.floor(Math.random()*ms.length)]; set.add(glHoraTxt(h2,m2)); if(set.size<3) set.add(glHoraTxt((h%12)+1,m)); }
  const ops=shuffle([...set].slice(0,3),Math.random); let intento=0;
  while(true){ const pr=say({face:'🕰️',name:'¿Qué hora marco?',text:'',html:'<div id="gl-r" style="text-align:center"></div>',buttons:ops.map(o=>({t:o.replace(/^./,x=>x.toUpperCase()),cls:'primary'})),speak:false});
    const bx=$('#gl-r'); if(bx) bx.append(glRelojCanvas(h,m,220)); const r=await pr; intento++;
    if(ops[r]===ok){ if(d.reloj!==today()){ d.reloj=today(); if(intento===1){ p.coins+=1; p.counters.earned+=1; addMastery(p,'pan',1); } save('Reto del reloj de flores'); } sfxBuy();
      await say({face:'🕰️',name:'Reloj de flores',text:`¡Muy bien! Son ${ok}.`+(intento===1&&d.reloj===today()?' Toma un botón.':'')}); break; }
    await say({face:'🕰️',name:'Reloj de flores',text:g6?'Casi. Mira primero la aguja corta: señala la hora. Luego la larga: si está arriba, es «en punto»; si está abajo, «y media».':'Casi. La aguja corta marca la hora y la larga, los minutos: cada número son 5 minutos.'}); }
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }
/* quiosco: elegir la canción que suena en el pueblo */
async function glElegirCancion(p){ const lista=SONGS.map((s,i)=>({s,i})).filter(x=>!x.s.solo||x.s.solo());
  if(!sndCfg().music) return say({face:'🎵',name:'Quiosco de música',text:'La música del juego está apagada. Enciéndela con el botón de la música para oírla.'});
  const r=await say({face:'🎵',name:'Quiosco de música',text:`¿Qué canción quieres que suene en el pueblo?${new Date(now()).getDay()===0?' ¡Hoy es domingo y los vecinos bailan!':' Los domingos los vecinos salen a bailar.'}`,buttons:lista.map(x=>({t:x.s.n})).concat([{t:'Nada, gracias',cls:'primary'}])});
  if(r>=lista.length) return; const S=sndInit(); if(!S) return; S.song=lista[r].i; S.rep=1; S.cur=buildSong(S.song); S.idx=0; S.t0=AC.currentTime+0.3; musicStart(); toast('🎵 Suena: '+lista[r].s.n,2600); }

/* ---------- órdenes, alcalde e informe ---------- */
BVP.ordenes={ voto(p,v){ if(!GL_OPC[v]) return false; const d=bvD(p); d.voto=v; return true; } };
function bvResumen(q){ const L=bvL(q); return {voto:L.voto||null, elegida:bvElegida(), arboles:bvArboles().filter(a=>a.pid===q.id).map(a=>({hueco:+a.h.slice(1),arbol:bvNomArbol(a.k),etapa:bvEtapaTxt(a),dia:a.f})), deseoHoy:L.deseo===today(), retoRelojHoy:L.reloj===today()}; }
BVP.informe=function(q){ return q?bvResumen(q):null; };
BVP.alcalde=function(box){ const b=box('🌳 El bulevar'), ns=DB.profiles.filter(Boolean), e=bvElegida();
  b.append(el('div','counter',`Árboles plantados: ${bvArboles().length} de ${BV.huecos.length} huecos. Glorieta: ${e?GL_OPC[e].n+(obraHecha(GL_OPC[e].obra)?' (construida)':` (en obras: ${Math.min(GL_OPC[e].precio,obraTotal(GL_OPC[e].obra.id))} de ${GL_OPC[e].precio} botones)`):'sin elegir todavía'}.`));
  if(!e){ b.append(el('div','',`🗳️ Votos: ${ns.map(q=>esc(q.name)+': '+(bvL(q).voto?GL_OPC[bvL(q).voto].n:'sin votar')).join(' · ')}`));
    const fila=el('div'); fila.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0'; fila.append(el('span','','Si no se ponen de acuerdo, decide tú:'));
    const sel=el('select'); for(const k in GL_OPC){ const o=el('option','',GL_OPC[k].n); o.value=k; sel.append(o); }
    const bn=el('button','btn','Decidir'); bn.onclick=async()=>{ let ok=true; for(const q of ns){ ok=await alcHaz(q.id,'paq',{id:BVP_ID,campo:'voto',valor:sel.value},'Glorieta del bulevar: '+GL_OPC[sel.value].n)&&ok; } if(ok){ toast('Decidido'); renderAlcalde(); } };
    fila.append(sel,bn); b.append(fila); }
  const arb=bvArboles(); if(arb.length) b.append(el('div','counter','🌳 '+arb.map(a=>`hueco ${+a.h.slice(1)}: ${esc(bvNomArbol(a.k))} de ${esc(a.quien)} (${esc(bvEtapaTxt(a))})`).join(' · '))); };
