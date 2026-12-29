"use strict";
/* =========================================================
   LA CAFETERÍA POR DENTRO (pantalla scr-cafe; ficha: guia/cafeteria.md)
   Un local de 1300×440, más ancho que la pantalla: la niña anda y la vista la sigue. Fondo: maqueta/img/esc_caf.
   ========================================================= */
const CF_W=1300, CF_H=440, CF_SUELO=[402,432];
const CF_BARRA=[[24,205,344,82],[50,164,72,60],[214,192,44,40],[286,190,38,34]]; // trozos del fondo que tapan a Ulises (mostrador y lo que hay encima)
const CF_SITIO={ ulises:{x:168,y:232,ve:[188,410],dir:1}, a:{x:654,y:356,ve:[612,416],dir:1}, b:{x:786,y:356,ve:[836,416],dir:-1}, c:{x:930,y:352,ve:[968,418],dir:1}, d:{x:1196,y:352,ve:[1158,418],dir:-1} };
const CF_COSA={ tertulia:{z:[1000,326,1130,412],ve:[1066,428]}, // zona que se toca, dónde se pone y lo que cuenta
  maquina:{z:[1168,140,1264,262],ve:[1222,408]}, vitrina:{z:[376,184,516,288],ve:[446,408],e:'🍰',n:'La vitrina',t:'Tartas recién hechas. Ulises dice que la de naranja le salió torcida por culpa de una ola. Aquí no hay olas.'},
  pizarra:{z:[408,48,552,142],ve:[480,406],e:'📋',n:'La carta de hoy',t:'Bizcocho, 3,20 €. Batido, 2,50 €. Zumo, 1,80 €.'}, cafetera:{z:[50,160,122,232],ve:[90,408],e:'☕',n:'La cafetera',t:'Hace un ruido como de barco entrando en el puerto.'},
  chimenea:{z:[862,144,1010,256],ve:[936,406],e:'🔥',n:'La chimenea',t:'¡Qué calentita! Es el mejor sitio para escuchar una historia.'}, timon:{z:[900,40,974,106],ve:[936,404],e:'⚓',n:'El timón',t:'Es del barco de Ulises. Si lo giras no pasa nada, pero él mira de reojo por si acaso.'} };
const CF_GENTE=['nube','rosa','tomas','coco','lia','rufo','bellota','roque']; // cada día vienen cuatro
const CF_DICE={ nube:'Un batido, por favor. ¡Y con mucha nata!', rosa:'Aquí se teje la mar de bien. Y nunca mejor dicho.', tomas:'He venido a por un zumo y ya voy por el tercero.', coco:'¡Coc! Ulises me deja probar las migas.', lia:'Después de medir puentes, un bizcocho.', rufo:'¿Sabes que la barra la he lijado yo?', bellota:'Me siento cerca de la chimenea. Así pienso mejor.', roque:'En mis viajes no he visto una taza tan grande como esta.' };
const CS={x:560,y:424,tx:560,ty:424,dir:1,act:null,anda:false,ocup:false,cam:0,vw:760,t0:0,ult:0};

function cfHoy(){ const n=dayNum(today()), L=[]; for(let i=0;L.length<4;i++){ const k=CF_GENTE[(n*3+i*(i>3?1:5))%CF_GENTE.length]; if(!L.includes(k)) L.push(k); } return {a:L[0],b:L[1],c:L[2],d:L[3]}; }
function cfImagen(){ return typeof mdHay==='function'&&mdHay()&&mcListas(['esc_caf']); }
function openCafe(){ const p=P(); if(!p&&!VISIT) return; Object.assign(CS,{x:330,y:426,tx:330,ty:426,dir:-1,act:null,anda:false,ocup:false,cam:0,t0:performance.now(),ult:performance.now()}); if(CF_PRUEBA) $('#testbar').classList.add('min'); CFT.run++; cfCierra(); show('cafe'); cfBucle(); void cfCorre(cfBienvenida); }
async function cfCorre(f){ if(CS.ocup) return; CS.ocup=true; try{ await f(); }finally{ CS.ocup=false; } }
async function cfBienvenida(){ const p=P(); if(VISIT||!p||cfL(p).vista) return; cfD(p).vista=today(); saveQuiet(); const U=NPCS.ulises, di=(t,b='¡Hola!')=>{ npcVoice('ulises'); return say({face:U.e,name:U.n,text:t,buttons:[{t:b,cls:'primary'}]}); };
  await di(p.age<=7?`¡Bienvenida, ${p.name}! Soy Ulises. Antes cocinaba en un barco.`:`¡Bienvenida a bordo, ${p.name}! Soy Ulises. He cocinado cuarenta años en un barco y ahora tengo una taza con puerta.`); await di(p.age<=7?'Si me ayudas con una mesa, te pongo un sello. Con cinco sellos, ¡una canción de la máquina!':'Cada día hay una mesa que servir. Si me ayudas, te pongo un sello, y con cinco te llevas una canción de la máquina del fondo.','¡Voy!'); }

function cfBucle(){ const cv=$('#cafe-cv'), c=cv.getContext('2d');
  const f=()=>{ if(curScreen!=='cafe'||!cv.isConnected){ cfPara(); return; } const n=performance.now(), dt=Math.min(.05,(n-CS.ult)/1000); CS.ult=n; if(CFT.on){ requestAnimationFrame(f); return; }
    const K=cv.parentElement.getBoundingClientRect(), h=Math.max(150,Math.floor(Math.min(K.height-12,(K.width-12)/1.1))), w=Math.floor(Math.min(K.width-12,h*CF_W/CF_H)), d=dprJuego(2), W=Math.round(w*d), H=Math.round(h*d);
    if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; cv.style.width=w+'px'; cv.style.height=h+'px'; CS.cam=null; } CS.vw=w*CF_H/h;
    cfMueve(dt); const m=clamp(CS.x-CS.vw/2,0,CF_W-CS.vw); CS.cam=CS.cam==null?m:CS.cam+(m-CS.cam)*Math.min(1,dt*5); c.setTransform(H/CF_H,0,0,H/CF_H,-CS.cam*H/CF_H,0); cfDibuja(c,(n-CS.t0)/1000); requestAnimationFrame(f); }; CS.cam=null; f(); }
function cfMueve(dt){ const dx=CS.tx-CS.x, dy=CS.ty-CS.y, d=Math.hypot(dx,dy); if(d>2){ const v=Math.min(d,270*dt); CS.x+=dx/d*v; CS.y+=dy/d*v; CS.anda=true; if(Math.abs(dx)>2) CS.dir=dx>0?1:-1; return; } if(CS.anda){ CS.anda=false; const a=CS.act; CS.act=null; if(a) a(); } }
function cfVe(x,y,act){ CS.tx=clamp(x,30,CF_W-30); CS.ty=clamp(y,...CF_SUELO); CS.act=act||null; if(Math.hypot(CS.tx-CS.x,CS.ty-CS.y)<=2&&act){ CS.act=null; act(); } }
function cfDibuja(c,t){ const im=cfImagen(), I=im&&MQ.im.get('esc_caf'), p=P(); c.imageSmoothingQuality='high'; if(im) c.drawImage(I,0,0,CF_W,CF_H); else cfSencillo(c);
  const fig=(k,s,i)=>drawNPCFig(c,k,s.x,s.y,{t:t+i*1.3,sc:1.46,dir:Math.abs(CS.x-s.x)<150&&!CS.anda?(CS.x>s.x?1:-1):s.dir}); fig('ulises',CF_SITIO.ulises,0);
  if(im){ const e=I.width/CF_W; for(const [x,y,w,h] of CF_BARRA) c.drawImage(I,x*e,y*e,w*e,h*e,x,y,w,h); } else cfMostrador(c);
  if(p&&!VISIT&&cfL(p).vista&&!cfHecho(p)) cfGlobito(c,232,112,t); const H=cfHoy(); ['a','b','c','d'].forEach((s,i)=>fig(H[s],CF_SITIO[s],i+1)); if(p&&!VISIT&&cfL(p).vista&&cfEsToca(p)) cfGlobito(c,446,166,t); if(p&&!VISIT&&cfL(p).vista&&cfTertToca(p)) cfGlobito(c,1066,312,t); if(cfSonando()){ c.font="700 26px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; ['#e4574f','#4a8fdc','#f2b632'].forEach((k,i)=>{ const u=(t*.55+i/3)%1; c.globalAlpha=1-u; c.fillStyle=k; c.fillText('♪',1216+Math.sin(u*6+i*2)*22,140-u*70); }); c.globalAlpha=1; }
  if(VISIT||!p) drawNPCFig(c,'alcalde',CS.x,CS.y,{t,sc:1.5,moving:CS.anda,dir:CS.dir}); else drawHero(c,CS.x,CS.y,{look:lookOf(p),t:t+.01,sc:1.68,moving:CS.anda,dir:CS.dir,blink:blinkFor('nina',t)});
  const nl=nightLevel(); if(nl>.3){ c.fillStyle=`rgba(24,30,78,${(.16*nl).toFixed(3)})`; c.fillRect(0,0,CF_W,CF_H); } }
function cfMostrador(c){ roundRect(c,24,205,344,82,8); c.fillStyle='#e0a878'; c.fill(); ol(c,2.6); }
function cfSencillo(c){ c.fillStyle='#fbe9d2'; c.fillRect(0,0,CF_W,226); c.fillStyle='#4f9a8c'; c.fillRect(0,170,CF_W,56); c.fillStyle='#f4f2ec'; c.fillRect(0,226,850,214); c.fillStyle='#dfa56c'; c.fillRect(850,226,450,214); const r=(x,y,w,h,k)=>{ roundRect(c,x,y,w,h,8); c.fillStyle=k; c.fill(); ol(c,2.6); }; r(376,190,136,96,'#fff6e6'); r(672,320,96,20,'#e9c48f'); r(1016,350,96,20,'#e9c48f'); r(872,150,128,104,'#e8d9c2'); r(1178,150,78,108,'#b8405a'); }

const cfXY=ev=>{ const r=$('#cafe-cv').getBoundingClientRect(); return [(ev.clientX-r.left)/r.width*CS.vw+CS.cam,(ev.clientY-r.top)/r.height*CF_H]; };
$('#cafe-cv').addEventListener('pointerdown',ev=>cfToque(...cfXY(ev)));
function cfToque(x,y){ if(CS.ocup) return; const k=Object.keys(CF_SITIO).find(k=>{ const s=CF_SITIO[k]; return Math.abs(x-s.x)<46&&y>s.y-108&&y<s.y+14; }); if(k){ beep(520,.04); return cfVe(...CF_SITIO[k].ve,()=>void cfCorre(()=>cfHabla(k))); }
  const o=Object.values(CF_COSA).find(o=>x>=o.z[0]&&x<=o.z[2]&&y>=o.z[1]&&y<=o.z[3]); if(o){ beep(520,.04); return cfVe(...o.ve,()=>void cfCorre(()=>o===CF_COSA.maquina?cfMaquina():o===CF_COSA.tertulia?cfTertulia():o===CF_COSA.vitrina?cfVitrina():say({face:o.e,name:o.n,text:o.t}))); } if(y>CF_SUELO[0]-40) cfVe(x,y); }
async function cfHabla(s){ const k=s==='ulises'?s:cfHoy()[s], I=NPCS[k]; npcVoice(k); if(s==='ulises'&&!VISIT&&P()){ const T=cfT(P()), a=!T?'El turno de hoy':T.pg?(T.re?'':'¿Y mi tarta?'):'Seguir con el turno', r=await say({face:I.e,name:I.n,text:pick(I.hi),buttons:[...(a?[{t:a,cls:'primary'}]:[]),{t:'¡Hasta luego!'}]}); if(a&&r===0) await cfTurno(); return; } if((s==='c'||s==='d')&&!VISIT&&P()&&cfTertToca(P())){ if(await say({face:I.e,name:I.n,text:'¡Llegas justo a tiempo! Vamos a empezar la tertulia de esta semana.',buttons:[{t:'¡Me siento!',cls:'primary'},{t:'Luego'}]})===0) await cfTertulia(); return; } return say({face:I.e,name:I.n,text:s==='ulises'?pick(I.hi):CF_DICE[k]||pick(I.hi),buttons:[{t:'¡Hasta luego!',cls:'primary'}]}); }
function cfGlobito(c,x,y0,t){ const y=y0+Math.sin(t*4)*4; c.fillStyle='#fffaf1'; c.beginPath(); c.arc(x,y,17,0,7); c.fill(); c.strokeStyle='#e0b84a'; c.lineWidth=3; c.stroke(); c.fillStyle='#d9534f'; c.font="800 25px 'Baloo 2',sans-serif"; c.textAlign='center'; c.textBaseline='middle'; c.fillText('!',x,y+2); } // hay algo que hacer aquí
