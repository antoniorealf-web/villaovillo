"use strict";
/* =========================================================
   GRANJA · instalaciones, familias, crías nacidas y vender (paso 8, desde el 14 dic 2026)
   - Instalaciones: obras del Taller con solo:true (las paga y las tiene solo la dueña del corral, p.obras.a[id]),
     visibles cuando la granja está terminada. gjInst(q,k) dice si la tiene:
       estanque 120 (patos), establo 180 (burros y caballos), comedero 90 (con 4 tipos: «Comida para todos»),
       nidal 60 (con gallinas: más pollitos), amp1 200 y amp2 350 (ampliaciones: 8 y 10 tipos, gcTiposMax).
   - Crías nacidas (gjNacimientos, una vez al día al entrar la dueña): hace falta pareja adulta (macho y hembra)
     con 3 corazones o más, que los dos hayan comido los 3 días anteriores, sitio en la familia (GJ_FAMILIA) y
     14 días (pequeños) o 30 (grandes) desde la última cría de esa especie (G.ultNac[k]); cumplido todo,
     1 posibilidad entre 10 cada día (1 entre 5 con el nidal, en gallinas y patos). Gallinas y patas: nido con
     huevos 3 días (se ve junto al gallinero); los demás: Remedios avisa y nace a los 3 días (G.espera[k] = {f, madre}).
     La cría nace sin saber si es macho o hembra (s:null, comp:0, madre) y se descubre al pasar a joven.
   - Vender (gjVender): «Remedios se lo lleva a la granja de su prima», mitad del precio de su cría, una venta
     cada 7 días (G.ventas.ult), dos confirmaciones (aviso con 4-5 corazones); se apunta en G.idos y sigue en el álbum.
   ========================================================= */
const GJ_INST={
  estanque:{id:'gjEstanque',n:'Estanque',e:'💧',p:120,txt:'Un estanque en tu corral. Con él, Remedios te podrá traer patos.',forma:[{t:'r',x:-46,y:-8,w:92,h:8,c:'#7fc06a'},{t:'c',x:0,y:-20,r:22,c:'#7cc4e8'},{t:'c',x:-16,y:-30,r:6,c:'#8cc46a'},{t:'c',x:20,y:-14,r:5,c:'#bdb19a'}]},
  establo:{id:'gjEstablo',n:'Establo',e:'🐴',p:180,txt:'Un establo de madera con paja para que duerman burros y caballos.',forma:[{t:'r',x:-46,y:-6,w:92,h:6,c:'#7fc06a'},{t:'r',x:-32,y:-40,w:64,h:34,c:'#b98552'},{t:'p',p:[[-38,-40],[0,-62],[38,-40]],c:'#7a5230'},{t:'r',x:-10,y:-28,w:20,h:22,c:'#e8c35a'}]},
  comedero:{id:'gjComedero',n:'Comedero grande',e:'🥕',p:90,txt:'Un comedero largo: con un toque das de comer a todos tus animales.',forma:[{t:'r',x:-46,y:-6,w:92,h:6,c:'#7fc06a'},{t:'r',x:-40,y:-24,w:80,h:16,c:'#9a6b3f'},{t:'r',x:-34,y:-28,w:68,h:6,c:'#e8c35a'}]},
  nidal:{id:'gjNidal',n:'Nidal grande',e:'🪺',p:60,txt:'Nidos blanditos en el gallinero: tus gallinas y patas pondrán nidos más a menudo.',forma:[{t:'r',x:-46,y:-6,w:92,h:6,c:'#7fc06a'},{t:'r',x:-30,y:-34,w:60,h:28,c:'#e46fa8'},{t:'c',x:-12,y:-18,r:7,c:'#e8c35a'},{t:'c',x:12,y:-18,r:7,c:'#e8c35a'}]},
  amp1:{id:'gjAmp1',n:'Corral más grande',e:'🧱',p:200,txt:'Rufo alarga la valla: caben 8 tipos de animales.',forma:[{t:'r',x:-46,y:-6,w:92,h:6,c:'#7fc06a'},{t:'r',x:-44,y:-26,w:88,h:4,c:'#f6f1e6'},{t:'r',x:-44,y:-16,w:88,h:4,c:'#f6f1e6'},{t:'r',x:-44,y:-30,w:6,h:26,c:'#f6f1e6'},{t:'r',x:38,y:-30,w:6,h:26,c:'#f6f1e6'}]},
  amp2:{id:'gjAmp2',n:'Corral enorme',e:'🏞️',p:350,txt:'Todavía más sitio: caben 10 tipos de animales.',forma:[{t:'r',x:-46,y:-6,w:92,h:6,c:'#7fc06a'},{t:'r',x:-46,y:-30,w:92,h:4,c:'#f6f1e6'},{t:'r',x:-46,y:-18,w:92,h:4,c:'#f6f1e6'},{t:'c',x:0,y:-40,r:8,c:'#f4c430'}]}
};
function gjGranjaLista(){ return typeof GJ_OBRA!=='undefined'&&obraHecha(GJ_OBRA)&&(typeof ampActivo!=='function'||ampActivo()); } // terminada y con el pueblo ampliado
Object.entries(GJ_INST).forEach(([k,d])=>{ d.obra=obra({ id:d.id, n:d.n, e:d.e, precio:d.p, txt:d.txt, solo:true, forma:d.forma, donde:'En tu corral de la granja.',
  cuando:()=>{ if(!gjGranjaLista()) return false; const q=P(); if(!q) return false; const G=gcLee(q); if(gjInst(q,k)) return true;
    if(typeof gjNivG==='function'&&gjNivG(q)<gjNivReq('i:'+k)) return false; // nivel de granjera (granja-nivel.js)
    if(k==='nidal') return G.an.some(a=>a.k==='gallina'||a.k==='pato');
    if(k==='amp2') return gjInst(q,'amp1');
    return true; } }); });
function gjInst(q,k){ const d=GJ_INST[k]; return !!q&&!!d&&obraAport(q,d.id)>=d.p; }
function gcTiposMax(q){ return GJ_TIPOS+(gjInst(q,'amp1')?2:0)+(gjInst(q,'amp2')?2:0); }

/* ---------- dibujos de las instalaciones en el corral ---------- */
function gjInstFondo(c,q,W,H,top){
  if(gjInst(q,'estanque')){ const x=W*0.36, y=H-150; c.beginPath(); c.ellipse(x,y,120,44,0,0,Math.PI*2); c.fillStyle='#7cc4e8'; c.fill(); c.strokeStyle='#bdb19a'; c.lineWidth=8; c.stroke(); ol(c,2.4);
    c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x-30,y-10,34,6,0,0,Math.PI*2); c.fill();
    for(const [dx,dy] of [[-90,-10],[95,6],[60,-30]]){ c.beginPath(); c.ellipse(x+dx,y+dy,12,6,0,0,Math.PI*2); c.fillStyle='#6fae46'; c.fill(); ol(c,1.6); } }
  if(gjInst(q,'establo')){ const x=40, y=top+330; roundRect(c,x,y-90,130,90,6); c.fillStyle='#b98552'; c.fill(); ol(c,2.6);
    c.strokeStyle='#7c522d'; c.lineWidth=1.6; for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(x+k*22,y-90); c.lineTo(x+k*22,y); c.stroke(); }
    c.beginPath(); c.moveTo(x-10,y-86); c.lineTo(x+65,y-130); c.lineTo(x+140,y-86); c.closePath(); c.fillStyle='#7a5230'; c.fill(); ol(c,2.6);
    roundRect(c,x+42,y-56,46,56,4); c.fillStyle='#4a2f1e'; c.fill(); ol(c,2); c.fillStyle='#e8c35a'; c.fillRect(x+46,y-16,38,14); }
  if(gjInst(q,'comedero')){ const cx=W*0.18, cy=top+150; roundRect(c,cx-110,cy-30,220,32,8); c.fillStyle='#8a5a36'; c.fill(); ol(c,2.6); c.fillStyle='#e8c35a'; c.beginPath(); c.ellipse(cx,cy-26,98,9,0,0,Math.PI*2); c.fill();
    ['🥕','🥬','🥦','🫘'].forEach((e,i)=>{ c.font='16px serif'; c.textAlign='center'; c.fillStyle='#000'; c.fillText(e,cx-66+i*44,cy-22); });
    c.fillStyle=OUT; c.font='bold 13px "Baloo 2",sans-serif'; c.textAlign='center'; c.fillText('Comedero grande',cx,cy+16); }
  if(typeof gjPerroFondo==='function') gjPerroFondo(c,q,W,H,top); // caseta del perro (granja-perro.js)
  if(typeof gjLogrosFondo==='function') gjLogrosFondo(c,q,W,H,top); // regalos de Remedios (granja-logros.js)
  if(gjInst(q,'nidal')){ const x=W-190-30, y=top+190; roundRect(c,x,y,46,26,8); c.fillStyle='#c99560'; c.fill(); ol(c,2); c.fillStyle='#e8c35a'; c.fillRect(x+4,y+4,38,8); }
}
function gjNidoDibujo(c,q){ const G=gcLee(q); if(!G.espera) return; ['gallina','pato'].forEach((k,i)=>{ const e=G.espera[k]; if(!e) return;
  const x=GC.B-60-i*62-30, y=GC.top+292; c.beginPath(); c.ellipse(x,y,26,10,0,0,Math.PI*2); c.fillStyle='#c49a35'; c.fill(); ol(c,2);
  for(let j=0;j<3;j++){ c.beginPath(); c.ellipse(x-12+j*12,y-6,6,8,0,0,Math.PI*2); c.fillStyle='#fffaf0'; c.fill(); ol(c,1.6); } }); }

/* ---------- comida para todos (comedero grande) ---------- */
async function gjComidaTodos(){
  if(!gcPuedeCuidar()) return; const p=P(), G=gcIni(p), hoy=today(), ces=gcCesta(p)||{}, ham=G.an.filter(gcHambre);
  if(!ham.length){ toast('🍽️ Hoy ya han comido todos.'); return; }
  let n=0, fav=0;
  ham.forEach(a=>{ const ks=Object.keys(ces).filter(k=>ces[k]>0); if(!ks.length) return; const k=ks.find(x=>gcFav(a,x))||ks.sort((x,y)=>ces[y]-ces[x])[0];
    ces[k]--; a.ult=hoy; a.pd=0; gcDiario(G).c[a.id]=k; const f=gcFav(a,k); if(f) fav++; logAct(p,'gc',1,f?1:0); gcSube(p,G,a,f?3:2,'comer'); gcCuenta(p,G,a); n++; });
  if(!n) return say({face:'👒',name:'Remedios',text:'Tu cesta está vacía. Recoge verduras en tu huerto y vuelve.'});
  if(typeof gjXpCuidado==='function') gjXpCuidado(p,G); save('Comida para todos'); sfxBuy(); toast(`🥕 ${n} ${n===1?'animal ha':'animales han'} comido${fav?` (${fav} con su favorita)`:''}.${n<ham.length?' ¡Faltan verduras para el resto!':''}`,3200); gcBarra();
}

/* ---------- crías que nacen en el corral ---------- */
function gjComioDias(G,a,n){ const h=dayNum(today()); for(let i=1;i<=n;i++){ const f=new Date((h-i)*864e5).toISOString().slice(0,10); if(!(((G.hist||{})[f]||{}).c||{})[a.id]) return false; } return true; }
async function gjNacimientos(p){
  const G=gcIni(p), hoy=today(); G.espera=G.espera||{}; G.ultNac=G.ultNac||{};
  // 1) las que ya tocan
  for(const k of Object.keys(G.espera)){ const e=G.espera[k]; if(dayNum(hoy)-dayNum(e.f)<3) continue;
    delete G.espera[k]; if(G.an.filter(a=>a.k===k).length>=GJ_FAMILIA) continue;
    const E=GJ_ESP[k], madre=G.an.find(a=>a.id===e.madre);
    await say({face:'👒',name:'Remedios',text:k==='gallina'||k==='pato'?`¡${madre?madre.n:'Tu '+E.adulto[1].toLowerCase()} ha estado empollando y han roto el cascarón! Ha nacido ${k==='gallina'?'un pollito':'un patito'}.`:`¡Qué alegría! ${madre?madre.n:'Tu '+E.adulto[1].toLowerCase()} ha tenido una cría de ${GJ_SING[k]}.`,
      html:`<div style="text-align:center"><img src="${gcMini(k,0,false)}" style="width:150px"></div><div class="counter" style="text-align:center">Todavía no se sabe si es macho o hembra: lo descubrirás cuando crezca.</div>`});
    const nombre=await gcPideNombre('?',G)||(E.cria[0]+' '+(G.an.length+1));
    const a={id:'a'+Date.now().toString(36)+Math.floor(Math.random()*100),k,s:null,n:nombre,v:0,dc:0,pts:10,ult:null,desde:hoy,comp:0,madre:e.madre};
    G.an.push(a); G.ultNac[k]=hoy; G.nacN=(G.nacN||0)+1; if(typeof gjXp==='function') gjXp(p,'cria'); addNews(p,'🐣',`ha visto nacer a ${nombre} en su corral`); fanfare(); save('Nació '+nombre); gcBarra();
  }
  // 2) ¿empieza alguna? (una vez al día)
  if(G.nacChk===hoy) return; G.nacChk=hoy;
  for(const k of gcTipos(G)){ if(G.espera[k]) continue; const E=GJ_ESP[k], fam=G.an.filter(a=>a.k===k);
    if(fam.length>=GJ_FAMILIA) continue; if(G.ultNac[k]&&dayNum(hoy)-dayNum(G.ultNac[k])<(E.tam==='p'?14:30)) continue;
    const ok=a=>gjEtapa(a)===2&&(a.pts||0)>=45&&gjComioDias(G,a,3), m=fam.find(a=>a.s==='m'&&ok(a)), h=fam.find(a=>a.s==='h'&&ok(a));
    if(!m||!h) continue; const prob=(k==='gallina'||k==='pato')&&gjInst(p,'nidal')?0.2:0.1; if(Math.random()>=prob) continue;
    G.espera[k]={f:hoy,madre:h.id}; saveQuiet();
    gcAviso({face:'👒',name:'Remedios',text:k==='gallina'||k==='pato'?`¡Mira junto al gallinero! ${h.n} ha puesto un nido y se ha sentado encima a dar calor a los huevos. Dentro de 3 días…`:`Creo que ${h.n} va a tener una cría muy pronto. ¡Cuídala mucho estos días!`});
  }
}

/* ---------- vender: a la granja de la prima de Remedios ---------- */
async function gjVender(){
  const p=P(); if(!p||GC.vis) return; const G=gcIni(p), hoy=today(); G.ventas=G.ventas||{};
  if(G.ventas.ult&&dayNum(hoy)-dayNum(G.ventas.ult)<7) return say({face:'👒',name:'Remedios',text:`Esta semana ya me llevé un animal a la granja de mi prima. Podré llevarme otro dentro de ${7-(dayNum(hoy)-dayNum(G.ventas.ult))} días.`});
  if(!G.an.length) return say({face:'👒',name:'Remedios',text:'Todavía no tienes animales.'});
  let id=null;
  const pr=say({face:'👒',name:'¿A quién me llevo?',speak:false,text:'Mi prima tiene una granja con mucho campo. Allí estará muy bien cuidado.',html:`<div class="gc-tienda">${G.an.map(a=>`<div class="gc-esp" data-id="${a.id}"><img src="${gcMini(a.k,gjEtapa(a),a.s==='m')}"><div>${esc(a.n)}</div><small>🔘 ${Math.floor(GJ_ESP[a.k].p/2)} · ${'❤️'.repeat(gcCorazones(a.pts))||'🤍'}</small></div>`).join('')}</div>`,buttons:[{t:'Ninguno'}]});
  setTimeout(()=>document.querySelectorAll('.gc-esp[data-id]').forEach(d=>d.onclick=()=>{ id=d.dataset.id; document.querySelector('#dlg.on .dlgbtns button').click(); }),30);
  await pr; const a=G.an.find(x=>x.id===id); if(!a) return;
  const precio=Math.floor(GJ_ESP[a.k].p/2), cor=gcCorazones(a.pts);
  const r1=await say({face:'👒',name:'Remedios',text:`${cor>=4?`¿Seguro? ${a.n} te quiere mucho. `:''}¿Quieres que lleve a ${a.n} a la granja de mi prima? Te daré ${precio} botones.`,buttons:[{t:'No, se queda'},{t:'Sí',cls:'primary'}]}); if(r1!==1) return;
  const r2=await say({face:'👒',name:'Remedios',text:`Última pregunta: ${a.n} se irá y no volverá a tu corral. ¿Estás segura?`,buttons:[{t:'Me lo pienso'},{t:'Sí, estoy segura',cls:'primary'}]}); if(r2!==1) return;
  G.an=G.an.filter(x=>x!==a); G.idos=G.idos||[]; G.idos.push({n:a.n,k:a.k,s:a.s,f:hoy}); G.ventas.ult=hoy; delete GC.st[a.id];
  p.coins+=precio; p.counters.earned+=precio; save('Llevó a '+a.n+' a la granja de la prima'); updateHUD(); gcBarra();
  say({face:'👒',name:'Remedios',text:`Me llevo a ${a.n}. ¡Le encantará el campo de mi prima! Aquí tienes ${precio} botones. Lo verás siempre en tu álbum.`});
}
