"use strict";
/* =========================================================
   EL LABORATORIO POR DENTRO 🧪 (pantalla scr-lab; ficha: guia/laboratorio.md)
   Una sala de 760×440 por la que la niña anda: se toca el suelo, a un personaje o una cosa, va hasta allí y pasa algo.
   Fondo: maqueta/img/esc_lab; piezas sueltas: lb_*. Sin imágenes sale un dibujo sencillo (labSencillo).
   Los casos: laboratorio-casos.js (motor), laboratorio-maquinas.js (balanza, tubo, mundos, Luna) y laboratorio-gravedad.js (guion).
   ========================================================= */
const LAB_W=760, LAB_H=440, LAB_SUELO=[394,430]; // franja por la que se anda (delante de todo)
const LAB_SITIO={ // dónde está cada uno y dónde se pone la niña para hablar
  mina:{x:128,y:360,ve:[196,404],dir:1}, nela:{x:418,y:352,ve:[362,404],dir:0}, teo:{x:690,y:372,ve:[618,416],dir:-1}, hilo:{x:274,y:372,ve:[330,414],dir:1} };
const LAB_COSA={ // zona que se toca [x0,y0,x1,y1], dónde se pone y lo que cuenta
  mesa:{z:[64,170,364,300],ve:[262,402],e:'⚖️',n:'La mesa de Mina',t:'Una balanza, matraces y tubos de colores. Mina lo pesa todo dos veces.'},
  tubo:{z:[446,166,542,326],ve:[494,404],e:'🧪',n:'El tubo de Nela',t:'Dos tubos de cristal, uno al lado del otro. Sirven para soltar dos cosas a la vez y ver cuál llega antes.'},
  cubeta:{z:[298,262,366,354],ve:[332,408],e:'💧',n:'La cubeta',t:'Está llena de agua. Nela ya ha mojado el suelo tres veces.'},
  jofaina:{z:[298,262,366,354],ve:[332,408],e:'🧼',n:'La jofaina',t:'Agua, jabón y una toalla. Nela ha dejado huellas verdes en el borde.'},
  cajon:{z:[298,262,366,354],ve:[332,408],e:'🦴',n:'El cajón de excavar',t:'Arena, un cepillo y un hueso que asoma. Nela dice que es de Paquito.'},
  pantalla:{z:[324,60,518,166],ve:[420,404],e:'📽️',n:'La pantalla',t:'Está apagada. Aquí se verán las pruebas de verdad: vídeos, fotos y documentos.'},
  cuaderno:{z:[574,284,650,384],ve:[606,410],e:'📖',n:'Tu cuaderno de científica',t:''},
  vitrina:{z:[586,64,752,264],ve:[668,412],e:'🏆',n:'La vitrina',t:'Seis peanas esperando. Cada vez que cierres un caso, ganarás un objeto para ponerlo aquí.'} };
const LAB_VIT=[[629.5,140.5],[705.5,140.5],[629.5,195.5],[705.5,195.5],[629.5,248.5],[705.5,248.5]]; // las seis peanas: los seis últimos trofeos
const LS={x:380,y:412,tx:380,ty:412,dir:1,act:null,t0:0,ult:0,anda:false,turno:0,ocup:false,maq:null};

const LAB_ATREZO={arquimedes:'cubeta',nightingale:'jofaina',anning:'cajon'}; // lo que solo está en la sala mientras dura su caso (imagen lb_<nombre> y LAB_COSA.<nombre>)
function labAtrezo(p){ if(!p) return null; const id=labId(p); return !labHecho(p,id)&&LAB_ATREZO[id]||null; }
function labListo(){ return typeof mdHay==='function'&&mdHay()&&mcListas(['esc_lab']); }
function labQuien(){ const p=P(), s=p&&labPaso(p); return s&&s.hilo||p&&labE(p).v===4?LAB_EQ.concat('hilo'):LAB_EQ; } // Hilo solo viene de visita en algunos pasos; siempre los tres: los casos necesitan a todo el equipo (el que pasea hoy ha vuelto al verla entrar)
/* una partida con los n primeros casos ya cerrados (papá de paseo y barra de prueba) */
function labHasta(n){ const casos={}; LAB_ORDEN.slice(0,n).forEach(id=>casos[id]={v:5,i:0,h:[],cu:Object.keys(LAB_CASOS[id].notas),bo:[],pr:{v1:0},retos:{},p1:1,p2:1,casa:{est:'validada'}}); return {casos}; }
async function openLab(){
  if(VISIT&&!REMOTO){ const i=await elegirNina('¿La versión de quién?'); if(i==null) return; DB.cur=i; const n=await say({center:true,face:'🎩',name:'¿Qué caso?',speak:false,buttons:LAB_ORDEN.map(id=>({t:LAB_CASOS[id].emoji+' '+LAB_CASOS[id].nombre}))}); LAB_TMP=labHasta(n); }
  const p=P(); if(!p) return; Object.assign(LS,{x:380,y:424,tx:380,ty:424,act:null,anda:false,ocup:false,maq:null,t0:performance.now(),ult:performance.now()}); LS.turno++;
  if(LAB_PRUEBA) $('#testbar').classList.add('min');
  show('lab'); labPie(); labBucle(); void labVideo(); // se va descargando para la visita 3
  void labCorre(async()=>{ if(!VISIT&&!labL(p).vista) await labPresenta(p); await labAvisos(p); await labSigue(p); }); }
function labBucle(){ const cv=$('#lab-cv'), c=cv.getContext('2d');
  const f=()=>{ if(curScreen!=='lab'||!cv.isConnected){ if(LAB_LUNA.v) LAB_LUNA.v.pause(); return; } const n=performance.now(), dt=Math.min(0.05,(n-LS.ult)/1000); LS.ult=n;
    const caja=cv.parentElement.getBoundingClientRect(), w=Math.max(200,Math.floor(Math.min(caja.width-12,(caja.height-12)*LAB_W/LAB_H))), d=dprJuego(2), W=Math.round(w*d), H=Math.round(w*LAB_H/LAB_W*d);
    if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; cv.style.width=w+'px'; cv.style.height=Math.round(w*LAB_H/LAB_W)+'px'; }
    c.setTransform(W/LAB_W,0,0,W/LAB_W,0,0); c.globalAlpha=1; if(LS.maq) LS.maq.dibuja(c,(n-LS.t0)/1000,dt); else { labMueve(dt); labDibuja(c,(n-LS.t0)/1000); } requestAnimationFrame(f); }; f(); }
function labMueve(dt){ const dx=LS.tx-LS.x, dy=LS.ty-LS.y, d=Math.hypot(dx,dy); if(d>2){ const v=Math.min(d,250*dt); LS.x+=dx/d*v; LS.y+=dy/d*v; LS.anda=true; if(Math.abs(dx)>2) LS.dir=dx>0?1:-1; return; }
  if(LS.anda){ LS.anda=false; const a=LS.act; LS.act=null; if(a) a(); } }
function labVe(x,y,act){ LS.tx=clamp(x,30,LAB_W-30); LS.ty=clamp(y,...LAB_SUELO); LS.act=act||null; if(Math.hypot(LS.tx-LS.x,LS.ty-LS.y)<=2&&act){ LS.act=null; act(); } }

function labDibuja(c,t){
  const im=labListo(); c.imageSmoothingQuality='high'; if(im) c.drawImage(MQ.im.get('esc_lab'),0,0,LAB_W,LAB_H); else labSencillo(c);
  const p=P();
  // pantalla apagada: una estrellita que respira
  c.globalAlpha=0.35+0.2*Math.sin(t*1.6); c.fillStyle='#ffe9a8'; c.font="700 30px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✦',420,113); c.globalAlpha=1;
  const gan=p?labGanados(p).slice(-6).map(id=>LAB_CASOS[id].objeto):[]; LAB_VIT.forEach(([x,y],i)=>{ const k=gan[i]; if(k&&im) mcSitio(c,'lb_'+k,x,y); else { c.fillStyle='rgba(255,240,190,.85)'; c.font="700 20px 'Baloo 2',sans-serif"; c.fillText('?',x,y-14); } });
  if(im){ mcSitio(c,'lb_martillo',473.5,232); mcSitio(c,'lb_pluma',514.5,232); } // colgados arriba del tubo, listos para soltarlos: son de la torre (en la vitrina, un solo trofeo por caso)
  const E=labQuien().map((k,i)=>{ const s=LAB_SITIO[k], cerca=Math.abs(LS.x-s.x)<150&&!LS.anda; return {y:s.y,d:()=>drawNPCFig(c,k,s.x,s.y,{t:t+i*1.3,sc:1.46,dir:cerca?(LS.x>s.x?1:-1):s.dir})}; });
  E.push({y:LS.y,d:()=>{ if(VISIT||!p) drawNPCFig(c,'alcalde',LS.x,LS.y,{t,sc:1.5,moving:LS.anda,dir:LS.dir}); else drawHero(c,LS.x,LS.y,{look:lookOf(p),t:t+0.01,sc:1.68,moving:LS.anda,dir:LS.dir,blink:blinkFor('nina',t)}); }});
  const duda=p&&!LS.ocup?labPregs(p).map(q=>q.k):[], s=p&&!LS.ocup&&labPeque(p)?labPaso(p):null, van=s?(s.todos?s.todos.filter(k=>!labE(p).h.includes(k)):[s.k]):[]; // a la pequeña la saludan con la mano
  const at=labAtrezo(p); if(at&&im&&mqIm('lb_'+at)) E.push({y:352,d:()=>mcSitio(c,'lb_'+at,332,352)});
  E.sort((a,b)=>a.y-b.y).forEach(e=>e.d());
  c.font='30px sans-serif'; c.textAlign='center'; c.textBaseline='middle'; for(const k of van) if(LAB_SITIO[k]){ const S=LAB_SITIO[k]; c.save(); c.translate(S.x+(k==='teo'?-34:34),S.y-104+Math.sin(t*3)*3); c.fillStyle='#fffaf1'; c.beginPath(); c.arc(0,0,25,0,7); c.fill(); ol(c,2.6); c.fillStyle='#4a3b2c'; c.rotate(Math.sin(t*7)*0.35); c.fillText('👋',0,2); c.restore(); }
  for(const k of labQuien()) if(duda.includes(k)&&!van.includes(k)){ const S=LAB_SITIO[k]; c.beginPath(); c.arc(S.x+(k==='teo'?-34:34),S.y-104+Math.sin(t*2+S.x)*2,14,0,7); c.fillStyle='#f2b632'; c.fill(); ol(c,2.2); c.fillStyle='#fff'; c.font="800 20px 'Baloo 2',sans-serif"; c.fillText('?',S.x+(k==='teo'?-34:34),S.y-102+Math.sin(t*2+S.x)*2); } // tiene preguntas nuevas que hacerle
  const nl=nightLevel(); if(nl>0.3){ c.fillStyle=`rgba(24,30,78,${(0.2*nl).toFixed(3)})`; c.fillRect(0,0,LAB_W,LAB_H); }
}
function labSencillo(c){ c.fillStyle='#d3ebe2'; c.fillRect(0,0,LAB_W,226); for(let y=0;y<4;y++) for(let x=0;x<14;x++){ c.fillStyle=(x+y)%2?'#544c57':'#f4f2ec'; c.fillRect(x*58,226+y*54,58,54); }
  const r=(x,y,w,h,k)=>{ roundRect(c,x,y,w,h,8); c.fillStyle=k; c.fill(); ol(c,2.6); }; r(324,60,194,106,'#1b2142'); r(590,66,156,198,'#48b3a4'); r(64,212,300,26,'#e9c48f'); r(76,238,10,60,'#a5743f'); r(342,238,10,60,'#a5743f'); r(448,168,92,158,'#e4574f'); r(458,196,34,112,'#d8f4fb'); r(498,196,34,112,'#d8f4fb'); r(576,290,72,44,'#fffaf1'); r(606,334,10,48,'#48b3a4'); }

/* ---------- toques ---------- */
const labXY=ev=>{ const r=$('#lab-cv').getBoundingClientRect(); return [(ev.clientX-r.left)/r.width*LAB_W,(ev.clientY-r.top)/r.height*LAB_H]; };
$('#lab-cv').addEventListener('pointerdown',ev=>{ if(LS.maq) try{ ev.target.setPointerCapture(ev.pointerId); }catch(e){} labToca(...labXY(ev)); });
$('#lab-cv').addEventListener('pointermove',ev=>{ if(LS.maq&&LS.maq.mueve) LS.maq.mueve(...labXY(ev)); });
['pointerup','pointercancel'].forEach(n=>$('#lab-cv').addEventListener(n,()=>{ if(LS.maq&&LS.maq.suelta) LS.maq.suelta(); }));
function labToca(x,y){ if(LS.maq) return LS.maq.toca(x,y); if(LS.ocup) return;
  const k=labQuien().find(k=>{ const s=LAB_SITIO[k]; return Math.abs(x-s.x)<46&&y>s.y-104&&y<s.y+14; });
  if(k){ beep(520,0.04); return labVe(...LAB_SITIO[k].ve,()=>void labCorre(()=>labHabla(k))); }
  const o=Object.entries(LAB_COSA).filter(([k])=>!Object.values(LAB_ATREZO).includes(k)||k===labAtrezo(P())).map(([,o])=>o).find(o=>x>=o.z[0]&&x<=o.z[2]&&y>=o.z[1]&&y<=o.z[3]);
  if(o){ beep(520,0.04); return labVe(...o.ve,()=>void labCorre(()=>labMira(o))); }
  if(y>LAB_SUELO[0]-40) labVe(x,y); }

/* ---------- lo que dicen fuera de los casos ---------- */
const LAB_QUIEN={
  teo:{g6:'Yo cuento historias de hace mucho, mucho tiempo. ¡Y de quien las descubrió!',g9:'Yo guardo las historias: qué se creía antes, quién lo puso en duda y cómo lo demostró. Aunque a veces me fío demasiado de los libros viejos.'},
  mina:{g6:'Yo miro, peso y mido. Y luego lo hago otra vez.',g9:'Yo observo, peso y mido. Si alguien dice «lo sabe todo el mundo», le pregunto cómo lo ha comprobado.'},
  nela:{g6:'¡Yo pruebo cosas! Si sale mal, también aprendo.',g9:'Yo hago los experimentos. Cambio una sola cosa cada vez… bueno, casi siempre. Mina me vigila.'} };
function labTxt(p,o){ return p&&p.age<=7?o.g6:o.g9; }
async function labHabla(k){ const p=P(), E=labE(p), s=labPaso(p), I=NPCS[k];
  if(s&&s.auto) return labSigue(p); if(s){ if(s.todos?s.todos.includes(k):s.k===k) return labAvanza(p,s,k); return labCharla(p,k,k==='hilo'&&s.hiloDi||(s.otros||{})[k]||pick(I.hi),'¡Vale!'); }
  if(E.v===4) return labCasa(p,k);
  if(labPregs(p,k).length) return labCharla(p,k,pick(I.hi));
  npcVoice(k); const r=await say({face:I.e,name:I.n,text:pick(I.hi),buttons:[{t:'¿Tú qué haces aquí?'},{t:'¡Hasta luego!',cls:'primary'}]}); if(r===0) await say({face:I.e,name:I.n,text:labTxt(p,LAB_QUIEN[k])}); }
/* las cosas de la sala: el cuaderno se abre y, con el caso cerrado, la torre sirve para probar lo que se quiera */
async function labMira(o){ const p=P(); if(o===LAB_COSA.cuaderno) return labCuaderno(p); if(o===LAB_COSA.vitrina) return labVitrina(p); if(o===LAB_COSA.tubo&&labHecho(p,'gravedad')) return maqTubo({a:'martillo',b:'pluma',libre:true,texto:'Elige qué sueltas y si hay aire.'});
  if(o===LAB_COSA.pantalla){ const v=(id,n)=>((labCasos(p)[id]||{}).cu||[]).includes(n), A=v('gravedad','scott'), B=v('arquimedes','marcas'); // lo que ya se ha visto se puede repetir
    if(A&&B){ const r=await say({face:o.e,name:o.n,text:'¿Qué quieres ver otra vez?',buttons:[{t:'El vídeo de la Luna'},{t:'Las marcas de los barcos'},{t:'Nada'}]}); return r===0?maqLuna():r===1?maqMarcas({texto:'Elige dónde está el barco.'}):null; }
    if(A) return maqLuna(); }
  return say({face:o.e,name:o.n,text:o.t}); }
/* la primera vez: el equipo se presenta discutiendo (una vez por niña) */
const LAB_INTRO=[
  ['teo','¡Una visita! Bienvenida al laboratorio. Aquí hacemos preguntas.'],
  ['mina','Y las comprobamos. Sin comprobar no vale.'],
  ['nela','¡Y rompemos cosas!'],
  ['mina','Eso solo lo haces tú, Nela.'],
  ['teo','No siempre estamos de acuerdo, ya lo ves. Por eso necesitamos a alguien que nos escuche a los tres y lo investigue.']];
async function labPresenta(p){ for(const [k,t] of LAB_INTRO){ if(curScreen!=='lab') return; npcVoice(k); await say({face:NPCS[k].e,name:NPCS[k].n,text:t,buttons:[{t:k==='teo'&&t.startsWith('No')?'¡Yo lo haré!':'Sigue',cls:'primary'}]}); }
  if(curScreen!=='lab') return; labD(p).vista=today(); save('Conoció el laboratorio'); }
