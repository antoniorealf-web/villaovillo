"use strict";
/* =========================================================
   EL LABORATORIO POR DENTRO 🧪 (pantalla scr-lab; ficha: guia/laboratorio.md)
   Una sala de 760×440 por la que la niña anda: se toca el suelo, a un personaje o una cosa, va hasta allí y pasa algo.
   Fondo: maqueta/img/esc_lab; piezas sueltas: lb_*. Sin imágenes sale un dibujo sencillo (labSencillo).
   LS.casos: de momento vacío; aquí se engancharán los casos (qué dice cada uno y qué se puede tocar).
   ========================================================= */
const LAB_W=760, LAB_H=440, LAB_SUELO=[394,430]; // franja por la que se anda (delante de todo)
const LAB_SITIO={ // dónde está cada uno y dónde se pone la niña para hablar
  mina:{x:128,y:360,ve:[196,404],dir:1}, nela:{x:418,y:352,ve:[362,404],dir:0}, teo:{x:690,y:372,ve:[618,416],dir:-1} };
const LAB_COSA={ // zona que se toca [x0,y0,x1,y1], dónde se pone y lo que cuenta
  mesa:{z:[64,170,364,300],ve:[262,402],e:'⚖️',n:'La mesa de Mina',t:'Una balanza, matraces y tubos de colores. Mina lo pesa todo dos veces.'},
  tubo:{z:[446,166,542,326],ve:[494,404],e:'🧪',n:'El tubo de Nela',t:'Dos tubos de cristal, uno al lado del otro. Sirven para soltar dos cosas a la vez y ver cuál llega antes.'},
  pantalla:{z:[324,60,518,166],ve:[420,404],e:'📽️',n:'La pantalla',t:'Está apagada. Aquí se verán las pruebas de verdad: vídeos, fotos y documentos.'},
  cuaderno:{z:[574,284,650,384],ve:[606,410],e:'📖',n:'Tu cuaderno de científica',t:'Las páginas están en blanco. Se llenarán con lo que vayas averiguando.'},
  vitrina:{z:[586,64,752,264],ve:[668,412],e:'🏆',n:'La vitrina',t:'Seis peanas esperando. Cada vez que cierres un caso, ganarás un objeto para ponerlo aquí.'} };
const LAB_VIT=[['manzana',629.5,140.5],['barco',705.5,140.5],['farol',629.5,195.5],['fosil',705.5,195.5]];
const LS={x:380,y:412,tx:380,ty:412,dir:1,act:null,t0:0,ult:0,anda:false};

function labListo(){ return typeof mdHay==='function'&&mdHay()&&mcListas(['esc_lab']); }
function labQuien(){ return LAB_EQ; } // siempre los tres: los casos necesitan a todo el equipo (el que pasea hoy ha vuelto al verla entrar)
function openLab(){
  const p=P(), ver=VISIT||REMOTO||!p; Object.assign(LS,{x:380,y:424,tx:380,ty:424,act:null,anda:false,t0:performance.now(),ult:performance.now()});
  if(LAB_PRUEBA) $('#testbar').classList.add('min');
  show('lab'); labBucle(); if(!ver&&!labL(p).vista) void labPresenta(p); }
function labBucle(){ const cv=$('#lab-cv'), c=cv.getContext('2d');
  const f=()=>{ if(curScreen!=='lab'||!cv.isConnected) return; const n=performance.now(), dt=Math.min(0.05,(n-LS.ult)/1000); LS.ult=n;
    const caja=cv.parentElement.getBoundingClientRect(), w=Math.max(200,Math.floor(Math.min(caja.width-12,(caja.height-12)*LAB_W/LAB_H))), d=dprJuego(2), W=Math.round(w*d), H=Math.round(w*LAB_H/LAB_W*d);
    if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; cv.style.width=w+'px'; cv.style.height=Math.round(w*LAB_H/LAB_W)+'px'; }
    labMueve(dt); c.setTransform(W/LAB_W,0,0,W/LAB_W,0,0); labDibuja(c,(n-LS.t0)/1000); requestAnimationFrame(f); }; f(); }
function labMueve(dt){ const dx=LS.tx-LS.x, dy=LS.ty-LS.y, d=Math.hypot(dx,dy); if(d>2){ const v=Math.min(d,250*dt); LS.x+=dx/d*v; LS.y+=dy/d*v; LS.anda=true; if(Math.abs(dx)>2) LS.dir=dx>0?1:-1; return; }
  if(LS.anda){ LS.anda=false; const a=LS.act; LS.act=null; if(a) a(); } }
function labVe(x,y,act){ LS.tx=clamp(x,30,LAB_W-30); LS.ty=clamp(y,...LAB_SUELO); LS.act=act||null; if(Math.hypot(LS.tx-LS.x,LS.ty-LS.y)<=2&&act){ LS.act=null; act(); } }

function labDibuja(c,t){
  const im=labListo(); c.imageSmoothingQuality='high'; if(im) c.drawImage(MQ.im.get('esc_lab'),0,0,LAB_W,LAB_H); else labSencillo(c);
  const p=P(), vit=(!VISIT&&labL(p).vit)||{};
  // pantalla apagada: una estrellita que respira
  c.globalAlpha=0.35+0.2*Math.sin(t*1.6); c.fillStyle='#ffe9a8'; c.font="700 30px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✦',420,113); c.globalAlpha=1;
  LAB_VIT.forEach(([k,x,y])=>{ if(vit[k]&&im) mcSitio(c,'lb_'+k,x,y); else { c.fillStyle='rgba(255,240,190,.85)'; c.font="700 20px 'Baloo 2',sans-serif"; c.fillText('?',x,y-14); } });
  if(im){ mcSitio(c,'lb_martillo',473.5,232); mcSitio(c,'lb_pluma',514.5,232); } // colgados arriba del tubo, listos para soltarlos
  const E=labQuien().map((k,i)=>{ const s=LAB_SITIO[k], cerca=Math.abs(LS.x-s.x)<150&&!LS.anda; return {y:s.y,d:()=>drawNPCFig(c,k,s.x,s.y,{t:t+i*1.3,sc:1.46,dir:cerca?(LS.x>s.x?1:-1):s.dir})}; });
  E.push({y:LS.y,d:()=>{ if(VISIT||!p) drawNPCFig(c,'alcalde',LS.x,LS.y,{t,sc:1.5,moving:LS.anda,dir:LS.dir}); else drawHero(c,LS.x,LS.y,{look:lookOf(p),t:t+0.01,sc:1.68,moving:LS.anda,dir:LS.dir,blink:blinkFor('nina',t)}); }});
  E.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
  const nl=nightLevel(); if(nl>0.3){ c.fillStyle=`rgba(24,30,78,${(0.2*nl).toFixed(3)})`; c.fillRect(0,0,LAB_W,LAB_H); }
}
function labSencillo(c){ c.fillStyle='#d3ebe2'; c.fillRect(0,0,LAB_W,226); for(let y=0;y<4;y++) for(let x=0;x<14;x++){ c.fillStyle=(x+y)%2?'#544c57':'#f4f2ec'; c.fillRect(x*58,226+y*54,58,54); }
  const r=(x,y,w,h,k)=>{ roundRect(c,x,y,w,h,8); c.fillStyle=k; c.fill(); ol(c,2.6); }; r(324,60,194,106,'#1b2142'); r(590,66,156,198,'#48b3a4'); r(64,212,300,26,'#e9c48f'); r(76,238,10,60,'#a5743f'); r(342,238,10,60,'#a5743f'); r(448,168,92,158,'#e4574f'); r(458,196,34,112,'#d8f4fb'); r(498,196,34,112,'#d8f4fb'); r(576,290,72,44,'#fffaf1'); r(606,334,10,48,'#48b3a4'); }

/* ---------- toques ---------- */
$('#lab-cv').addEventListener('pointerdown',ev=>{ const cv=$('#lab-cv'), r=cv.getBoundingClientRect(), x=(ev.clientX-r.left)/r.width*LAB_W, y=(ev.clientY-r.top)/r.height*LAB_H; labToca(x,y); });
function labToca(x,y){
  const k=labQuien().find(k=>{ const s=LAB_SITIO[k]; return Math.abs(x-s.x)<46&&y>s.y-104&&y<s.y+14; });
  if(k){ beep(520,0.04); return labVe(...LAB_SITIO[k].ve,()=>labHabla(k)); }
  const o=Object.values(LAB_COSA).find(o=>x>=o.z[0]&&x<=o.z[2]&&y>=o.z[1]&&y<=o.z[3]);
  if(o){ beep(520,0.04); return labVe(...o.ve,()=>say({face:o.e,name:o.n,text:o.t})); }
  if(y>LAB_SUELO[0]-40) labVe(x,y); }

/* ---------- lo que dicen (hasta que llegue el primer caso) ---------- */
const LAB_QUIEN={
  teo:{g6:'Yo cuento historias de hace mucho, mucho tiempo. ¡Y de quien las descubrió!',g9:'Yo guardo las historias: qué se creía antes, quién lo puso en duda y cómo lo demostró. Aunque a veces me fío demasiado de los libros viejos.'},
  mina:{g6:'Yo miro, peso y mido. Y luego lo hago otra vez.',g9:'Yo observo, peso y mido. Si alguien dice «lo sabe todo el mundo», le pregunto cómo lo ha comprobado.'},
  nela:{g6:'¡Yo pruebo cosas! Si sale mal, también aprendo.',g9:'Yo hago los experimentos. Cambio una sola cosa cada vez… bueno, casi siempre. Mina me vigila.'} };
function labTxt(p,o){ return p&&p.age<=7?o.g6:o.g9; }
async function labHabla(k){ const I=NPCS[k], p=P(); npcVoice(k); const r=await say({face:I.e,name:I.n,text:pick(I.hi),buttons:[{t:'¿Tú qué haces aquí?'},{t:'¡Hasta luego!',cls:'primary'}]}); if(r===0) await say({face:I.e,name:I.n,text:labTxt(p,LAB_QUIEN[k])}); }
/* la primera vez: el equipo se presenta discutiendo (una vez por niña) */
const LAB_INTRO=[
  ['teo','¡Una visita! Bienvenida al laboratorio. Aquí hacemos preguntas.'],
  ['mina','Y las comprobamos. Sin comprobar no vale.'],
  ['nela','¡Y rompemos cosas!'],
  ['mina','Eso solo lo haces tú, Nela.'],
  ['teo','No siempre estamos de acuerdo, ya lo ves. Por eso necesitamos a alguien que nos escuche a los tres y lo investigue.']];
async function labPresenta(p){ for(const [k,t] of LAB_INTRO){ if(curScreen!=='lab') return; npcVoice(k); await say({face:NPCS[k].e,name:NPCS[k].n,text:t,buttons:[{t:k==='teo'&&t.startsWith('No')?'¡Yo lo haré!':'Sigue',cls:'primary'}]}); }
  labD(p).vista=today(); save('Conoció el laboratorio'); }
