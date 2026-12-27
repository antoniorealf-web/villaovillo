"use strict";
/* =========================================================
   PAQUETE: EL LABORATORIO 🔭 (en preparación desde el 25 dic 2026; reglas en «Laboratorio» de las Instrucciones vivas)
   Dos llaves: 1) Antonio lo enciende en «Paquetes del pueblo» (apagado, sigue el solar de «muy pronto»); 2) una de las dos llega a
   Biblioteca 9 y Lía dibuja el plano (LAB_OBRA, 600 botones entre las dos). Con la obra terminada (labLista) se abre.
   Para verlo: ?prueba&lab (ya construido) o ?prueba&lab=obra (el plano y la obra). Ficha: guia/laboratorio.md.
   - Aquí: el edificio (labVivo, en AMP.zonas.lab) y el equipo, que también son vecinos: Teo la tortuga, Mina la ratona
     y Nela la ajolota. Cada día pasea uno por el pueblo; dentro están siempre los tres.
   - Por dentro: paquetes/laboratorio-sala.js. Casos: laboratorio-casos.js (motor) y laboratorio-gravedad.js; Arquímedes, Nightingale y Mary Anning, todavía no.
   Datos de cada niña: paqDatosNina(p,'laboratorio') = {vista (ya conoce al equipo), vit: {manzana, barco, farol, fosil} (trofeos ganados), casos:{…} (ver laboratorio-casos.js)}.
   ========================================================= */
const LAB_ID='laboratorio', LAB_EQ=['teo','mina','nela'];
const LAB_PRUEBA=TEST&&new URLSearchParams(location.search).has('lab'), LAB_VEROBRA=LAB_PRUEBA&&new URLSearchParams(location.search).get('lab')==='obra';
const LAB_OBRA=obra({ id:LAB_ID, n:'Laboratorio', e:'🔭', precio:600, req:{area:'bib',nivel:9}, cuando:()=>labActivo(), secreta:()=>!labActivo(),
  txt:'Una torre con cúpula y un taller lleno de experimentos. Ya hay tres científicos haciendo la maleta.', donde:'Al otro lado del río, abajo del todo.',
  forma:[{t:'r',x:-44,y:-6,w:88,h:6,c:'#d9b77e'},{t:'r',x:-36,y:-42,w:26,h:36,c:'#f4ecdc'},{t:'c',x:-23,y:-42,r:14,c:'#48b3a4'},{t:'r',x:-37,y:-42,w:28,h:4,c:'#e2ab45'},{t:'r',x:-26,y:-60,w:6,h:16,c:'#27304f'},
    {t:'r',x:-8,y:-30,w:46,h:24,c:'#f4ecdc'},{t:'p',p:[[-13,-29],[15,-52],[43,-29]],c:'#4c5aa8'},{t:'r',x:10,y:-21,w:11,h:15,c:'#a4643a'},{t:'c',x:29,y:-19,r:5,c:'#9fd6f2'}] });
paquete({ id:LAB_ID, nombre:'El laboratorio', emoji:'🔭', cuando:{logro:()=>LAB_PRUEBA, texto:'Cuando lo enciendas'},
  info(){ const t=Math.min(600,obraTotal(LAB_ID)); return !labActivo()?'Al encenderlo, Lía podrá dibujar el plano (Biblioteca 9)':labLista()?'Construido':obraPlano(LAB_OBRA)?`Obra del Taller: ${t}/600`:'Esperando el plano: Biblioteca 9'; },
  enchufes:{ vecinos(){ return ampActivo()&&labLista()?[{k:labPasea(),home:[2610,1345]}]:[]; } },
  pruebas:[{t:'🔭 El laboratorio por dentro', q:'&fecha=2027-02-10&lab'},{t:'🏗️ El plano y la obra del laboratorio', q:'&fecha=2027-02-10&lab=obra'}] });
function labActivo(){ const d=PAQUETES.find(x=>x.id===LAB_ID); return ampActivo()&&!!d&&paqActivo(d); }
function labLista(){ return LAB_PRUEBA&&!LAB_VEROBRA||obraHecha(LAB_OBRA); } // la obra está terminada
function labObraPaso(){ return obraTotal(LAB_ID)>=300?2:1; } // el solar cambia a mitad de la obra
function labD(p){ return paqDatosNina(p,LAB_ID); }
function labL(p){ return (p&&p.paq&&p.paq[LAB_ID])||{}; } // solo leer
function labPasea(){ return LAB_EQ[dayNum(today())%LAB_EQ.length]; } // quién pasea hoy por el pueblo (igual en las dos tablets)

/* ---------- el equipo ---------- */
Object.assign(NPCS,{
  teo:{e:'🐢',n:'Teo, la tortuga',hi:['Hace más de dos mil años ya se hacían las mismas preguntas que tú. ¡Y yo casi estaba allí!','Voy despacio porque así me da tiempo a pensar.','A mis años todavía cambio de opinión. Eso sí: solo si me lo demuestran.']},
  mina:{e:'🐭',n:'Mina, la ratona',hi:['¿Has mirado bien? Mira otra vez, que siempre hay algo más.','Hoy he contado las tablas del puente. Dos veces, por si acaso.','Una sola prueba no basta. ¡Hay que repetir!']},
  nela:{e:'🦎',n:'Nela, la ajolota',hi:['¡Hoy me han salido mal tres experimentos! Ya sé tres cosas más.','¿Y si…? Es mi pregunta favorita.','Soy una ajolota. No es que esté despeinada, ¡son mis branquias!']}
});
Object.assign(EMO2NPC,{'🐢':'teo','🐭':'mina','🦎':'nela'});
Object.assign(NPC_SCALE,{teo:1.15,mina:1.1,nela:1.15});
Object.assign(NPC_VOICE,{teo:210,mina:760,nela:560});
/* dibujos sencillos, por si faltan las imágenes de maqueta/ */
Object.assign(NPC_DRAW,{
  teo(c,t,mv,b){ ell(c,0,-14,14,14,'#a9743f'); feetN(c,t,mv,'#7cb26a',5.5,4,2.6); ell(c,0,-13,10,12,'#8cc27a'); ell(c,0,-11,6.5,8,'#f1e2ae',2); ell(c,0,-30,11,10,'#9ed08a');
    for(const s of [-1,1]) ell(c,s*11,-30,3,4,'#f8f5ee',1.4); eyesN(c,-31,4.4,b,1.7,0); c.strokeStyle='#5a4030'; c.lineWidth=1.5; for(const s of [-1,1]){ c.beginPath(); c.arc(s*4.4,-31,3.8,0,Math.PI*2); c.stroke(); } blushN(c,-26,7.5,0); smile(c,0,-26,1.8); },
  mina(c,t,mv,b){ feetN(c,t,mv,'#eab0a8',5.5,4,2.6); ell(c,0,-13,11,12,'#fdfdf9'); ell(c,0,-11,5.5,8,'#f4c430',2); for(const s of [-1,1]){ ell(c,s*10,-39,7,7,'#b9a6a0'); ell(c,s*10,-39,4,4,'#f3bdb8',1); } ell(c,0,-29,11,10,'#b9a6a0');
    eyesN(c,-30,4.4,b,1.7,0); c.fillStyle='#ee8b96'; c.beginPath(); c.arc(0,-26.4,1.8,0,Math.PI*2); c.fill(); blushN(c,-25,7.5,0); smile(c,0,-24.4,1.5); },
  nela(c,t,mv,b){ c.strokeStyle='#f0607f'; c.lineWidth=3.4; c.lineCap='round'; for(const s of [-1,1]) for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(s*9,-33+i*4); c.lineTo(s*19,-40+i*7+Math.sin(t*2+i)); c.stroke(); } c.lineCap='butt';
    feetN(c,t,mv,'#ffb0be',5.5,4,2.6); ell(c,0,-13,11,12,'#fdfdf9'); ell(c,0,-11,5.5,8,'#6cc0ea',2); ell(c,0,-30,13,10,'#ffc0cb'); eyesN(c,-30,6.5,b,1.7,0); blushN(c,-26,9,0); smile(c,0,-26,2); }
});

/* ---------- el edificio ---------- */
edificio({ id:'labVivo', x:2300, y:1110, w:380, h:140, door:[2541,1284], otroLado:true, luz:true, ritmo:1200, activo:()=>labActivo()&&(labLista()||obraPlano(LAB_OBRA)),
  caja:b=>[b.x-20,b.y-190,b.x+b.w+30,b.y+b.h+20], ve:b=>vis(b.x+b.w/2,b.y,360),
  dibuja:(c,b)=>{ if(!labLista()){ lockedX(c,b,'🏗️','Laboratorio',`🔘 ${obraTotal(LAB_ID)} de 600`); return; } const r={x:b.x+130,y:b.y-20,w:220,h:b.h+20}; roundRect(c,b.x+10,b.y-90,110,b.h+90,14); c.fillStyle='#f4ecdc'; c.fill(); ol(c,3); c.beginPath(); c.arc(b.x+65,b.y-88,60,Math.PI,0); c.closePath(); c.fillStyle='#48b3a4'; c.fill(); ol(c,3); c.fillStyle='#27304f'; c.fillRect(b.x+56,b.y-146,18,56); bldgX(c,r,{wall:'#f4ecdc',roof:'#4c5aa8',label:'🔭 Laboratorio',acc:'#f4c430'}); },
  abre:()=>labLista()?openLab():openTaller(LAB_ID), alcalde:()=>labLista()?openLab():openTaller(LAB_ID), mapa:{color:'#4c5aa8',etiqueta:()=>labLista()?'🔭 Laboratorio':'🏗️ Laboratorio'} });

/* en el modo prueba (?prueba&lab), un botón para ir directamente a la puerta */
if(LAB_PRUEBA) addEventListener('load',()=>setTimeout(()=>{ const box=$('#tb-btns'); if(!box) return; const b=el('button','','🔭 Ir al laboratorio');
  b.onclick=()=>{ const p=P(); if(!p||curScreen==='profiles'){ toast('Entra con una jugadora primero'); return; } if(!bridgeDone()) p.bridge=BRIDGE_GOAL; p.met=true; saveQuiet(); show('village'); player.x=player.tx=2700; player.y=player.ty=1330; player.path=[]; player.moving=false; cam.ok=false; setupNPCs(); };
  const sal=(t,f)=>{ const x=el('button','',t); x.onclick=()=>{ const p=P(); if(!p||curScreen==='profiles'){ toast('Entra con una jugadora primero'); return; } f(p); }; return x; };
  const pon=(n,v)=>p=>{ const D=labD(p), id=LAB_ORDEN[n]; D.vista=D.vista||today(); D.casos=labHasta(n).casos; D.vit={}; LAB_ORDEN.slice(0,n).forEach(x=>D.vit[LAB_CASOS[x].objeto]=1); if(v>1) D.casos[id]={v,i:0,h:[],cu:[],bo:[],pr:{v1:0},retos:{}}; saveQuiet(); $('#dlg').classList.remove('on'); void openLab(); };
  if(LAB_VEROBRA){ box.prepend(b,sal('📐 Llegar a Biblioteca 9',p=>{ addMastery(p,'bib',Math.max(0,340-((p.mastery||{}).bib||0))); saveQuiet(); void afterRewards(); }),sal('+300 🔘',p=>{ p.coins+=300; saveQuiet(); updateHUD(); toast('+300 botones'); })); $('#testbar').classList.remove('min'); return; }
  box.prepend(b,...LAB_ORDEN.flatMap((id,n)=>[1,2,3].map(v=>sal(`${LAB_CASOS[id].emoji} ${LAB_CASOS[id].corto}: visita ${v}`,pon(n,v)))),sal('🎩 Validar experimento',p=>{ void labValida(p).then(ok=>{ if(!ok) toast('Antes tiene que contarle a Nela el experimento de casa'); else labPie(); }); })); $('#testbar').classList.remove('min'); },60));
