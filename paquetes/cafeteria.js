"use strict";
/* =========================================================
   PAQUETE: LA CAFETERÍA DE ULISES ☕ (en preparación desde el 28 dic 2026; reglas en «Cafetería» de las Instrucciones vivas)
   Dos llaves, como el laboratorio: 1) Antonio la enciende en «Paquetes del pueblo»; 2) una de las dos llega a Panadería 8 y sale el
   plano (CF_OBRA, 600 botones entre las dos). Hasta entonces no se insinúa nada. Ficha: guia/cafeteria.md.
   Para verla: ?prueba&cafe (ya construida) o ?prueba&cafe=obra (el plano y la obra).
   - Aquí: el edificio (cafVivo, en el solar s2 del bulevar), Ulises la morsa y los datos.
   - cafeteria-sala.js: por dentro (la vista se desplaza). cafeteria-maquina.js: la máquina de canciones. cafeteria-discos.js: cómo suenan.
   Datos de cada niña: paqDatosNina(p,'cafeteria') = {vista (ya conoce a Ulises), sel (sellos en la tarjeta), disc:{id: día en que lo consiguió},
     pon:{id:1 (suena en el pueblo)}, t, tn, h, tarta (el turno del día: cafeteria-turno.js)}.
   ========================================================= */
const CF_ID='cafeteria', CF_SOLAR='s2', CF_SELLOS=5, CF_BOTONES=40; // un disco: cinco sellos o cuarenta botones
const CF_PRUEBA=TEST&&new URLSearchParams(location.search).has('cafe'), CF_VEROBRA=CF_PRUEBA&&new URLSearchParams(location.search).get('cafe')==='obra';
const CF_OBRA=obra({ id:CF_ID, n:'Cafetería', e:'☕', precio:600, req:{area:'pan',nivel:8}, cuando:()=>cfActiva(), secreta:()=>!cfActiva(),
  txt:'Una taza gigante con nata por tejado. La lleva un cocinero de barco que busca ayudantes.', donde:'En el bulevar, al lado de la glorieta.',
  forma:[{t:'c',x:0,y:-6,r:40,c:'#8fd0c0'},{t:'r',x:-44,y:-6,w:88,h:44,c:'#fff6e6'},{t:'p',p:[[-32,-46],[32,-46],[24,-6],[-24,-6]],c:'#fff6e6'},{t:'c',x:0,y:-48,r:14,c:'#fffaf0'},{t:'r',x:-32,y:-50,w:64,h:6,c:'#e4574f'},{t:'r',x:-8,y:-26,w:16,h:20,c:'#4a8a80'}] });
paquete({ id:CF_ID, nombre:'La cafetería', emoji:'☕', cuando:{logro:()=>CF_PRUEBA, texto:'Cuando la enciendas'},
  info(){ const t=Math.min(600,obraTotal(CF_ID)); return !cfActiva()?'Al encenderla, saldrá el plano en el Taller (Panadería 8)':cfLista()?'Construida':obraPlano(CF_OBRA)?`Obra del Taller: ${t}/600`:'Esperando el plano: Panadería 8'; },
  enchufes:{ vecinos(){ return ampActivo()&&cfLista()&&cfActiva()?[{k:'ulises',home:[1590,1915]}]:[]; } },
  pruebas:[{t:'☕ La cafetería por dentro', q:'&fecha=2027-02-10&cafe'},{t:'🏗️ El plano y la obra de la cafetería', q:'&fecha=2027-02-10&cafe=obra'}] });
const CF_DEF=PAQUETES.find(d=>d.id===CF_ID);
function cfActiva(){ return ampActivo()&&paqActivo(CF_DEF); }
function cfLista(){ return CF_PRUEBA&&!CF_VEROBRA||obraHecha(CF_OBRA); }
function cfSeVe(){ return cfActiva()&&(cfLista()||obraPlano(CF_OBRA)); }
function bvSolarOcupado(id){ return id===CF_SOLAR&&cfSeVe(); }
function cfL(p){ return (p&&p.paq&&p.paq[CF_ID])||{}; } // solo leer
function cfD(p){ const d=paqDatosNina(p,CF_ID); d.sel=d.sel||0; d.disc=d.disc||{}; d.pon=d.pon||{}; return d; }

/* ---------- Ulises ---------- */
Object.assign(NPCS,{ ulises:{e:'☕',n:'Ulises, la morsa',hi:['Cuarenta años cocinando en un barco. ¡Y nunca se me cayó una sopa! Bueno, una. En la cabeza del capitán.','Yo mido a ojo, grumete. Por eso cada bizcocho me sale distinto.','Huele a pan recién hecho. O a mar. A mí casi todo me huele a mar.']} });
Object.assign(EMO2NPC,{'☕':'ulises'}); Object.assign(NPC_SCALE,{ulises:1.15}); Object.assign(NPC_VOICE,{ulises:180});
Object.assign(NPC_DRAW,{ ulises(c,t,mv,b){ feetN(c,t,mv,'#6f5f5b',5.5,4,2.6); ell(c,0,-13,13,12,'#fffaf0'); ell(c,0,-13,13,3,'#3f63b5',1); ell(c,0,-30,13,11,'#a08d87'); eyesN(c,-32,5,b,1.7,0); c.fillStyle='#fff8e6'; for(const s of [-1,1]) c.fillRect(s*3-1.2,-25,2.4,8); ell(c,-3,-26,4.5,3.4,'#cdbcb4',1.2); ell(c,3,-26,4.5,3.4,'#cdbcb4',1.2); ell(c,0,-41,11,4,'#fffaf0'); blushN(c,-27,9,0); } });

/* ---------- el edificio ---------- */
edificio({ id:'cafVivo', x:1395, y:1740, w:230, h:130, door:[1510,1900], luz:true, ritmo:1200, activo:()=>AMPLIO&&cfSeVe(),
  caja:b=>[b.x-50,b.y-180,b.x+b.w+50,b.y+b.h+20], ve:b=>vis(b.x+b.w/2,b.y,340),
  dibuja:(c,b)=>{ if(!cfLista()) return lockedX(c,b,'🏗️','Cafetería',`🔘 ${obraTotal(CF_ID)} de 600`); bldgX(c,{x:b.x+20,y:b.y-10,w:b.w-40,h:b.h+10},{wall:'#fff6e6',roof:'#7a4a2c',label:'☕ Cafetería',acc:'#e4574f'}); },
  abre:()=>cfLista()?openCafe():openTaller(CF_ID), alcalde:()=>cfLista()?openCafe():openTaller(CF_ID), mapa:{color:'#7a4a2c',etiqueta:()=>cfLista()?'☕ Cafetería':'🏗️ Cafetería'} });

/* botones del modo prueba */
if(CF_PRUEBA) addEventListener('load',()=>setTimeout(()=>{ const box=$('#tb-btns'); if(!box) return; const sal=(t,f)=>{ const x=el('button','',t); x.onclick=()=>{ const p=P(); if(!p||curScreen==='profiles'){ toast('Entra con una jugadora primero'); return; } f(p); }; return x; };
  const ir=sal('☕ Ir a la cafetería',p=>{ p.met=true; saveQuiet(); show('village'); player.x=player.tx=1510; player.y=player.ty=1935; player.path=[]; player.moving=false; cam.ok=false; setupNPCs(); });
  if(CF_VEROBRA) box.prepend(ir,sal('📐 Llegar a Panadería 8',p=>{ addMastery(p,'pan',Math.max(0,340-((p.mastery||{}).pan||0))); saveQuiet(); void afterRewards(); }),sal('+300 🔘',p=>{ p.coins+=300; saveQuiet(); updateHUD(); toast('+300 botones'); }));
  else box.prepend(ir,sal('⚓ +5 sellos',p=>{ cfD(p).sel+=5; saveQuiet(); toast('+5 sellos en la tarjeta de Ulises'); }),sal('🥕 Llenar la cesta',p=>{ const H=huIni(p); ['zanahoria','calabaza','fresa','tomate','maiz','lechuga','col','haba'].forEach(k=>H.cesta[k]=2); saveQuiet(); toast('Dos de cada en la cesta del huerto'); }),sal('🛋️ Otra tertulia',p=>{ const T=cfD(p).te; if(T&&T.pg) T.w=-1; else if(T){ cfTePaga(p,T); T.w=-1; } else { toast('La primera te está esperando en los sillones'); return; } saveQuiet(); toast('Ya puedes empezar la siguiente'); }),sal('🎂 Otro especial',p=>{ const T=cfD(p).es; if(!T){ toast('El primero te está esperando en la vitrina'); return; } if(!T.pg){ delete cfD(p).es; } else T.w=-1; saveQuiet(); toast('Ya puedes inventar otra tarta'); }),sal('🔁 Otro turno',p=>{ delete cfD(p).t; saveQuiet(); toast('Ulises tiene otra mesa. Para que sea distinta, salta un día.'); }),sal('+40 🔘',p=>{ p.coins+=40; saveQuiet(); updateHUD(); toast('+40 botones'); })); $('#testbar').classList.remove('min'); },60));
