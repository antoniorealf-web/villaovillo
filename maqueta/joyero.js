"use strict";
/* =========================================================
   PAQUETE: EL JOYERO 💎 (reglas en «Cambios que se estrenan con el estilo nuevo» de las Instrucciones vivas; ficha en guia/joyero.md)
   ---------------------------------------------------------
   De momento solo se carga en la página escondida. El día del estreno pasa a paquetes/.
   Se abre tocando la pulsera. Con las cuentas que ya gana cada niña se hacen gemas (3 cuentas), con gemas, joyas (3 gemas),
   y con joyas y un dije de maestría, joyas legendarias (3 joyas + 1 dije). Cada receta se descubre con una pista y queda en el
   libro de joyas. También: pulseras por encargo de los vecinos (patrones), pulseras propias y para regalar a la hermana.
   NUNCA se toca p.beads (solo se le añaden cuentas): lo gastado se apunta en J.us. Las pulseras de 24 cuentas ya cerradas se ven siempre.
   Datos de cada niña en paqDatosNina(p,'joyero') = J:
     ini (día que lo abrió), us:{color o 'c:🧶': gastadas}, gem:{id:n}, joy:{id:n}, leg:{id:n} (lo que tiene ahora),
     lib:{id:{f:día, n:hechas, int:intentos}} (libro: no se borra nunca), pis:{id: intentos fallidos con esa pista},
     pul:[{id, m:[colores], f, para}] (pulseras inventadas; para = id de la hermana si es regalo), regV:[ids de regalos ya vistos],
     pue (lo que lleva puesto: id de joya, 'p:<pulsera>' o 'r:<regalo>'), niv, run, mal, n, enc (encargo), ult (última pulsera entregada), hist.
   Los regalos se leen de la partida de la hermana (como las pegatinas del Belén): así funciona con dos tablets sin juntar nada.
   ========================================================= */
const JY_ID='joyero', JY_PUL=24, JY_CADA=2;
const JY_COL={r:['roja','rojas','#e4574f'],b:['azul','azules','#4a8fdc'],y:['amarilla','amarillas','#f4c430'],g:['verde','verdes','#55b05a'],w:['blanca','blancas','#f7f2e8'],p:['lila','lilas','#a678d6'],o:['naranja','naranjas','#f29b38']};
/* ---------- recetas ---------- r = cuentas; t6/t9 = pista de cada grupo; f6/f9 = lo que cuenta el libro */
const JY_GEMAS=[
 {id:'rubi',n:'Rubí',r:'rrr',t6:'Tres cuentas rojas, como tres fresas.',t9:'Los tres tercios son del color de las fresas.',f6:'El rubí es rojo y durísimo. ¡Casi nada lo raya!',f9:'El rubí y el zafiro son la misma piedra, el corindón. Solo cambia el color.'},
 {id:'zafiro',n:'Zafiro',r:'bbb',t6:'Tres cuentas azules, como el cielo.',t9:'Ninguna cuenta es distinta: todas del color del cielo.',f6:'El zafiro es azul, como el mar cuando está hondo.',f9:'Hay zafiros de muchos colores, pero los más famosos son los azules.'},
 {id:'topacio',n:'Topacio',r:'yyy',t6:'Tres cuentas amarillas, como el sol.',t9:'Las tres iguales y del color del limón.',f6:'El topacio brilla como un trocito de sol.',f9:'El topacio puede ser amarillo, azul, rosa o transparente como el agua.'},
 {id:'esmeralda',n:'Esmeralda',r:'ggg',t6:'Tres cuentas verdes, como la hierba.',t9:'Las tres iguales. Es el color que sale al mezclar azul y amarillo.',f6:'La esmeralda es verde como una hoja nueva.',f9:'Muchas de las mejores esmeraldas del mundo vienen de las montañas de Colombia.'},
 {id:'perla',n:'Perla',r:'www',t6:'Tres cuentas blancas, como la nieve.',t9:'Ningún color: todas como la nieve.',f6:'¡La perla no es una piedra! La hacen las ostras dentro de su concha.',f9:'La perla no es una piedra: la ostra la fabrica capa a capa alrededor de algo que se le ha metido dentro.'},
 {id:'amatista',n:'Amatista',r:'ppp',t6:'Tres cuentas lilas, como las uvas.',t9:'Las tres iguales. Es el color que sale al mezclar rojo y azul.',f6:'La amatista es lila y crece dentro de algunas rocas.',f9:'La amatista es un cuarzo lila. A veces una roca fea por fuera está llena de amatistas por dentro.'},
 {id:'coral',n:'Coral',r:'rrw',t6:'Dos rojas y una blanca.',t9:'Dos tercios son rojas. La otra es blanca.',f6:'El coral lo hacen animalitos del mar, muy muy pequeños.',f9:'El coral lo construyen miles de animales diminutos que viven juntos en el mar.'},
 {id:'aguamarina',n:'Aguamarina',r:'bbw',t6:'Dos azules y una blanca.',t9:'Un tercio es blanca y el resto, azules.',f6:'Aguamarina quiere decir «agua de mar».',f9:'Su nombre viene del latín y significa «agua de mar». Es prima de la esmeralda: las dos son berilo.'},
 {id:'jade',n:'Jade',r:'ggw',t6:'Dos verdes y una blanca.',t9:'Hay el doble de verdes que de blancas, y ningún otro color.',f6:'Con el jade se hacen figuritas y anillos desde hace miles de años.',f9:'En China se talla el jade desde hace miles de años. Es tan resistente que antes se hacían hachas con él.'},
 {id:'cuarzo',n:'Cuarzo rosa',r:'rww',t6:'Una roja y dos blancas.',t9:'Hay una blanca más que rojas, y ningún otro color.',f6:'El cuarzo rosa parece un caramelo de fresa.',f9:'El cuarzo es uno de los minerales que más abundan. ¡Muchos relojes llevan uno dentro para no atrasarse!'},
 {id:'turquesa',n:'Turquesa',r:'bbg',t6:'Dos azules y una verde.',t9:'El doble de azules que de verdes, y ningún otro color.',f6:'En el antiguo Egipto ya hacían collares con turquesas.',f9:'La turquesa da nombre a un color. Los antiguos egipcios ya la usaban en sus joyas.'},
 {id:'granate',n:'Granate',r:'prr',t6:'Dos rojas y una lila.',t9:'Un tercio es lila y el resto, rojas.',f6:'El granate se llama así porque se parece a los granos de la granada.',f9:'Su nombre viene de la granada, porque sus cristales parecen granos de esa fruta.'},
 {id:'opalo',n:'Ópalo',r:'bry',t6:'Tres distintas: una roja, una azul y una amarilla.',t9:'Tres colores distintos: los que no se pueden conseguir mezclando otros.',f6:'El ópalo tiene muchos colores a la vez. ¡Muévelo y cambian!',f9:'El ópalo está hecho de bolitas diminutas que parten la luz en colores, como las gotas de lluvia en el arcoíris.'},
 {id:'ambar',n:'Ámbar',r:'oyy',t6:'Una naranja y dos amarillas. Las naranjas se ganan con las tareas del alcalde.',t9:'Un tercio es naranja y el resto, amarillas. Las naranjas se ganan con las tareas del alcalde.',f6:'El ámbar es resina de árboles muy antiguos. ¡A veces tiene un bichito dentro!',f9:'El ámbar no es una piedra: es resina de árboles de hace millones de años. Algunos trozos guardan insectos dentro.'}];
const JY_JOYAS=[
 {id:'anilloRio',n:'Anillo del río',r:['zafiro','aguamarina','turquesa'],cl:'pulsera',cols:['#f6c445','#2f6fe0','#26b8b4'],t6:'Tres gemas distintas, las tres azuladas: una es toda azul, otra lleva un poco de blanco y otra, un poco de verde.',t9:'Suma 7 cuentas azules, 1 blanca y 1 verde.',f:'Dicen que Lía lo encontró dibujado en una piedra del río.'},
 {id:'mariposa',n:'Broche de la mariposa',r:['amatista','amatista','cuarzo'],cl:'broche',cols:['#f6c445','#9a55e0','#ff9ec4'],t6:'Dos gemas lilas para las alas y un corazón rosa.',t9:'Dos tercios de sus cuentas son lilas. Las otras tres son 1 roja y 2 blancas.',f:'Si te quedas muy quieta, parece que mueve las alas.'},
 {id:'luna',n:'Colgante de la luna',r:['perla','perla','zafiro'],cl:'colgante',cols:['#e9eef6','#fbf5ee','#2f6fe0'],t6:'Dos gemas blancas como la luna y una azul como la noche.',t9:'Lleva el doble de cuentas blancas que de azules, y ningún otro color.',f:'De noche se ve un poquito más blanco.'},
 {id:'tiaraFlores',n:'Tiara de flores',r:['cuarzo','jade','topacio'],cl:'tiara',cols:['#f6c445','#ff7fb0','#ffd84a'],t6:'Tres gemas distintas: el corazón rosa, el anillo verde y la que brilla como el sol.',t9:'Suma 3 amarillas, 3 blancas, 2 verdes y 1 roja.',f:'Tomás la olió y estornudó. ¡Y eso que son flores de piedra!'},
 {id:'cereza',n:'Pendientes de cereza',r:['rubi','rubi','esmeralda'],cl:'pendientes',cols:['#f6c445','#e8344a','#22b368'],t6:'Dos gemas rojas para las cerezas y una verde para las hojas.',t9:'Hay 6 cuentas de un color y 3 de otro, como en las cerezas: el fruto gana a las hojas.',f:'Bruno intentó comérselos. Menos mal que son muy duros.'},
 {id:'sol',n:'Broche del sol',r:['topacio','topacio','rubi'],cl:'broche',cols:['#f6c445','#ffc21f','#ff7a3c'],t6:'Dos gemas amarillas y una roja, como el sol al atardecer.',t9:'Lleva el doble de amarillas que de rojas, y ningún otro color.',f:'Nube lo usa de despertador: por la mañana brilla antes que nadie.'},
 {id:'hojas',n:'Brazalete de hojas',r:['esmeralda','esmeralda','jade'],cl:'pulsera',cols:['#f6c445','#22b368','#7fcf9a'],t6:'Dos gemas verdes iguales y un anillo verde clarito.',t9:'Todas sus cuentas son verdes menos una, que es blanca.',f:'Cada hoja es diferente. Cuéntalas: hay doce.'},
 {id:'estrella',n:'Colgante de la estrella',r:['topacio','perla','opalo'],cl:'colgante',cols:['#f6c445','#ffc21f','#cdb2ff'],t6:'Tres gemas distintas: una blanca, una amarilla y la que tiene muchos colores.',t9:'Suma 4 amarillas, 3 blancas, 1 roja y 1 azul.',f:'Se parece a la estrella más brillante que se ve desde la plaza.'},
 {id:'peineta',n:'Peineta de coral',r:['coral','coral','perla'],cl:'tiara',cols:['#f6c445','#ff7a6b','#fbf5ee'],t6:'Dos corales y la gema que hacen las ostras.',t9:'Suma 5 cuentas blancas y 4 rojas. Una gema la hacen las ostras y las otras dos son iguales.',f:'Si la acercas a la oreja, casi se oyen las olas.'},
 {id:'abeja',n:'Broche de la abeja',r:['ambar','ambar','topacio'],cl:'broche',cols:['#4a3424','#f58a1f','#ffd84a'],t6:'Dos gemas de resina de árbol y una amarilla.',t9:'Suma 7 cuentas amarillas y 2 naranjas.',f:'No pica. Pero las flores del jardín se ponen contentas al verla.'},
 {id:'hielo',n:'Diadema de hielo',r:['aguamarina','aguamarina','perla'],cl:'tiara',cols:['#e9eef6','#bfeaff','#6fd0f0'],t6:'Dos gemas de agua de mar y la que hacen las ostras.',t9:'Suma 5 cuentas blancas y 4 azules.',f:'Está fresquita, pero no se derrite nunca.'},
 {id:'arcoiris',n:'Medallón arcoíris',r:['opalo','amatista','esmeralda'],cl:'colgante',cols:['#f6c445','#cdb2ff','#22b368'],t6:'Tres gemas distintas: una lila, una verde y la que tiene muchos colores.',t9:'Lleva 5 colores: 3 lilas, 3 verdes y una de cada color primario.',f:'Gíralo al sol y busca los siete colores del arcoíris.'}];
const JY_LEG=[
 {id:'mareas',n:'Collar de las Mareas',r:['anilloRio','luna','peineta'],d:'c:🧶',cl:'colgante',cols:['#e9eef6','#2f6fe0','#ff7a6b'],t:'El río baja hasta el mar, la luna mueve las olas y el coral crece en el fondo. Átalo todo con un dije de tejedora.',f:'Cuentan que quien lo lleva siempre sabe si la marea sube o baja.'},
 {id:'bosque',n:'Corona del Bosque',r:['hojas','tiaraFlores','cereza'],d:'c:🥐',cl:'corona',cols:['#f6c445','#22b368','#e8344a'],t:'Primero salen las hojas, luego las flores y al final, la fruta. Con esa fruta, Bruno hace una tarta: pídele su dije.',f:'La hicieron los árboles más viejos del pueblo para quien los riega.'},
 {id:'aurora',n:'Tiara de la Aurora',r:['hielo','mariposa','estrella'],d:'c:🦉',cl:'corona',cols:['#e9eef6','#c9a0ff','#7fd4ff'],t:'En el país del hielo, de noche, las estrellas ven volar luces de colores como mariposas. Sabina lo leyó en un libro: usa su dije.',f:'Tiene los colores de las luces que bailan en el cielo del norte.'},
 {id:'solDorado',n:'Medallón del Sol',r:['sol','abeja','tiaraFlores'],d:'c:⭐',cl:'colgante',cols:['#f6c445','#ffc21f','#e8344a'],t:'Sale el sol, se abren las flores y llega quien hace la miel. Ponle la estrella que ganaste en el telar.',f:'Calienta un poquito las manos, incluso en enero.'},
 {id:'estrellaVilla',n:'Estrella de Villaovillo',r:['arcoiris','estrella','sol'],d:'c:🦉',cl:'corona',cols:['#f6c445','#e8344a','#2f6fe0'],t:'Mira al cielo: de día brilla uno, de noche brillan muchas y, después de la lluvia, salen siete colores. Pide a la biblioteca su dije.',f:'Es la joya del pueblo. El alcalde guarda un dibujo de ella en su despacho.'},
 {id:'ovilloOro',n:'Ovillo de Oro',r:['arcoiris','mariposa','luna'],d:'c:🎨',cl:'corona',cols:['#f6c445','#9a55e0','#ffe08a'],t:'La más difícil de todas. Un hilo de siete colores, unas alas para volar y la luz de la noche. Se remata con un dije de artista.',f:'Dicen que con su hilo se tejió la primera casa de Villaovillo.'}];
const JY_TODO={}; [[1,JY_GEMAS],[2,JY_JOYAS],[3,JY_LEG]].forEach(([v,L])=>L.forEach(x=>{ x.v=v; JY_TODO[x.id]=x; }));
const JY_DIJE={'c:🧶':'dije de tejedora (Telar)','c:🥐':'dije de panadera (Panadería)','c:🦉':'dije de lectora (Biblioteca)','c:⭐':'estrella del telar','c:🎨':'dije de artista','c:👑':'corona de maestra'};
const JY_NIV=['','Gemas','Joyas','Legendarias'];

/* ---------- datos ---------- */
paquete({ id:JY_ID, nombre:'El joyero', emoji:'💎', cuando:'siempre', info(){ return '14 gemas, 12 joyas y 6 legendarias; una pulsera por encargo cada '+JY_CADA+' días'; } });
const JY_DEF=PAQUETES.find(d=>d.id===JY_ID);
function jyLee(p){ return (p&&p.paq&&p.paq[JY_ID])||{}; }
function jyDatos(p){ const J=paqDatosNina(p,JY_ID); for(const k of ['us','gem','joy','leg','lib','pis']) J[k]=J[k]||{}; J.pul=J.pul||[]; J.regV=J.regV||[]; J.hist=J.hist||[]; if(J.niv==null) J.niv=p.age<=7?1:2; J.run=J.run||0; J.mal=J.mal||0; J.n=J.n||0; return J; }
function jyG6(p){ return p.age<=7; }
/* color de una cuenta guardada: clave del telar o, en las de las tareas, su color */
function jyCol(b){ return b.startsWith('c:')||JY_COL[b]?b:b==='#4a8fdc'?'b':b==='#f29b38'?'o':null; }
function jyGanadas(p){ const N={}; (p.beads||[]).forEach(b=>{ const k=jyCol(b); if(k) N[k]=(N[k]||0)+1; }); return N; }
function jyTiene(p){ const N=jyGanadas(p), us=jyLee(p).us||{}; for(const k in N) N[k]=Math.max(0,N[k]-(us[k]||0)); return N; }
/* material disponible para hacer algo del escalón v: {id: cuántos} */
function jyMat(p,v){ const J=jyLee(p); if(v===1){ const N=jyTiene(p), M={}; for(const k in JY_COL) if(N[k]) M[k]=N[k]; return M; } const o=v===2?J.gem:J.joy, M={}; (v===2?JY_GEMAS:JY_JOYAS).forEach(x=>{ if(o&&o[x.id]>0) M[x.id]=o[x.id]; }); return M; }
function jyRec(x){ return x.v===1?x.r.split(''):x.r; }
const jyClave=L=>L.slice().sort().join('|');
const jyCuenta=L=>L.reduce((o,k)=>(o[k]=(o[k]||0)+1,o),{});
function jyBusca(v,sel){ const k=jyClave(sel); return (v===1?JY_GEMAS:v===2?JY_JOYAS:JY_LEG).find(x=>jyClave(jyRec(x))===k)||null; }
function jyPuede(p,x){ const M=jyMat(p,x.v), n=jyCuenta(jyRec(x)); return Object.keys(n).every(k=>(M[k]||0)>=n[k])&&(x.v<3||(jyTiene(p)[x.d]||0)>0); }
function jySabe(p,id){ return !!((jyLee(p).lib||{})[id]); }
function jyHechas(p){ return Object.keys(jyLee(p).lib||{}).filter(k=>JY_TODO[k]).length; }
/* cuentas de un color que suma una joya */
function jySuma(gs){ return jyCuenta(gs.flatMap(g=>JY_TODO[g].r.split(''))); }
/* Hace la pieza x: gasta lo suyo y la guarda. Solo para P(), nunca en el paseo. */
function jyHaz(p,x,azar){ if(VISIT||REMOTO||p!==P()||!jyPuede(p,x)) return null; const J=jyDatos(p), n=jyCuenta(jyRec(x));
  for(const k in n){ if(x.v===1) J.us[k]=(J.us[k]||0)+n[k]; else { const o=x.v===2?J.gem:J.joy; o[k]-=n[k]; if(!(o[k]>0)) delete o[k]; } }
  if(x.v===3) J.us[x.d]=(J.us[x.d]||0)+1;
  if(J.pue&&JY_TODO[J.pue]&&!jyHay(J,J.pue)) J.pue=null;
  const o=x.v===1?J.gem:x.v===2?J.joy:J.leg; o[x.id]=(o[x.id]||0)+1;
  const nueva=!J.lib[x.id], perfecta=nueva&&!azar&&!J.pis[x.id]; if(nueva) J.lib[x.id]={f:today(),n:0,int:(J.pis[x.id]||0)+1}; J.lib[x.id].n++;
  logAct(p,'jy',1,perfecta?1:0); if(perfecta) addMastery(p,'pan',1); // descubrirla a la primera con su pista (azar: salió otra sin querer): es contar y pensar en partes
  if(nueva&&x.v>1) addNews(p,x.v===3?'🌟':'💎',x.v===3?`ha hecho una joya legendaria: ${x.n}`:`ha descubierto una joya: ${x.n}`);
  save((nueva?'Descubrió: ':'Hizo otra: ')+x.n); return {nueva,perfecta}; }
function jyHay(J,id){ const x=JY_TODO[id]; return !!x&&(((x.v===1?J.gem:x.v===2?J.joy:J.leg)||{})[id]||0)>0; }

/* ---------- lo que lleva puesto ---------- */
function jyRegalos(p){ const L=[]; DB.profiles.forEach(q=>{ if(!q||q===p) return; (jyLee(q).pul||[]).forEach(u=>{ if(u.para===p.id) L.push(Object.assign({de:q.name},u)); }); }); return L; }
function jyPuesta(p){ const J=jyLee(p), k=J.pue; if(!k) return null;
  if(k.startsWith('p:')||k.startsWith('r:')){ const u=(k[0]==='p'?J.pul||[]:jyRegalos(p)).find(z=>z.id===k.slice(2)); if(!u) return null; const c=[...new Set(u.m)]; return {cl:'pulsera',cols:['#f6c445',JY_COL[c[0]][2],JY_COL[c[1]||c[0]][2]],n:'pulsera'}; }
  const x=JY_TODO[k]; return x&&x.cl&&jyHay(J,k)?{cl:x.cl,cols:x.cols,n:x.n,leg:x.v===3,id:x.id}:null; }
const jyLookAntes=lookOf; lookOf=function(p){ const L=jyLookAntes(p), j=p&&jyPuesta(p); if(j) L.joya=j; return L; };

/* ---------- dibujos ---------- */
function jyImg(n,w,o){ o=o||{}; return `<img src="maqueta/img/jy_${n}.webp?v=${(typeof MQ!=='undefined'&&MQ.J&&MQ.J.v)||1}" alt="${esc(o.alt||'')}" draggable="false" style="width:${w}px;height:${w}px;object-fit:contain;${o.st||''}">`; }
function jyMini(k,w,o){ return k.startsWith('c:')?`<span style="display:inline-block;width:${w}px;font-size:${Math.round(w*0.72)}px;line-height:${w}px;text-align:center">${k.slice(2)}</span>`:JY_COL[k]?jyImg('c_'+k,w,Object.assign({alt:'cuenta '+JY_COL[k][0]},o)):jyImg(k,w,Object.assign({alt:JY_TODO[k].n},o)); }
function jyNom(k){ return k.startsWith('c:')?JY_DIJE[k]||'dije':JY_COL[k]?JY_COL[k][0]:JY_TODO[k].n; }
function jyHilera(L,w){ return `<span class="jy-hil">${L.map(k=>jyMini(k,w||20)).join('')}</span>`; }
/* pulsera cerrada, en redondo */
function jyRueda(L,w){ const n=L.length, r=w*0.4, b=Math.min(w*0.2,2*Math.PI*r/n*1.12); return `<span class="jy-rue" style="width:${w}px;height:${w}px">${L.map((k,i)=>{ const a=i/n*6.2832-1.5708; return `<i style="left:${(w/2+Math.cos(a)*r-b/2).toFixed(1)}px;top:${(w/2+Math.sin(a)*r-b/2).toFixed(1)}px">${jyMini(k,Math.round(b))}</i>`; }).join('')}</span>`; }
function jyRepite(m,n){ const L=[]; for(let i=0;i<n;i++) L.push(m[i%m.length]); return L; }

(function(){ if(document.getElementById('scr-joyero')) return;
  const s=document.createElement('section'); s.id='scr-joyero'; s.className='screen';
  s.innerHTML='<div class="topbar"><button class="btn" id="jy-back">← Volver</button><div class="ttl" id="jy-ttl">💎 Mi joyero</div><div class="chip" id="jy-chip"></div></div><div class="jy-tabs" id="jy-tabs"></div><div class="jy-cuerpo" id="jy-cuerpo"></div>';
  (document.querySelector('.screen')||document.body).parentNode.append(s);
  const st=document.createElement('style'); st.textContent=`#scr-joyero{display:none;flex-direction:column}#scr-joyero.on{display:flex}
  .jy-tabs{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:8px 10px 4px}.jy-tabs .btn{font-size:20px;min-height:52px;position:relative}
  .jy-cuerpo{flex:1;overflow:auto;padding:8px 14px 24px;-webkit-overflow-scrolling:touch}.jy-ancho{max-width:1080px;margin:0 auto}
  .jy-car{background:#fffaf1;border:3px solid var(--line);border-radius:22px;padding:12px 16px;margin-bottom:12px}
  .jy-pista{background:#fff3cf;border-color:#ecd49a;display:flex;gap:12px;align-items:center}.jy-pista .tx{flex:1;font-size:21px;line-height:1.35}.jy-pista .tx small{display:block;font-size:16px;color:#8a6d3b;font-weight:800}
  .jy-pista .btn{min-width:56px;padding:4px 10px;font-size:24px}
  .jy-mesa{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;background:radial-gradient(ellipse at 50% 40%,#8a5fc4,#5b3a91);border-color:#4a2e78;padding:18px 12px;min-height:150px}
  .jy-hue{width:112px;height:112px;border-radius:26px;border:4px dashed rgba(255,255,255,.55);background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;padding:0}.jy-hue.ll{border-style:solid;background:rgba(255,255,255,.9)}.jy-hue.dj{border-radius:50%}
  .jy-mesa b{color:#fff;font-size:30px}.jy-mesa .btn{font-size:23px;min-height:64px}
  .jy-mat{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.jy-m{position:relative;background:#fff;border:3px solid var(--line);border-radius:18px;padding:6px 8px 4px;min-width:96px;text-align:center;font-weight:800;font-size:15px;line-height:1.15}.jy-m img{display:block;margin:0 auto 2px}.jy-m em{position:absolute;right:-6px;top:-8px;background:#5b3a91;color:#fff;border-radius:14px;min-width:28px;height:28px;line-height:28px;font-style:normal;padding:0 5px}.jy-m:disabled{opacity:.35}
  .jy-lib{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:12px}.jy-l{background:#fff;border:3px solid var(--line);border-radius:20px;padding:10px 6px 8px;text-align:center;font-weight:800;font-size:16px;line-height:1.15;min-height:158px;position:relative}.jy-l.no{background:#f3eadb;border-style:dashed;color:#9a8568}.jy-l.no img{filter:brightness(0);opacity:.16}.jy-l.ya{border-color:#e0b84a}.jy-l.leg{background:linear-gradient(160deg,#fff7d9,#ffe9f4 60%,#e6f1ff)}.jy-l .ok{position:absolute;right:6px;top:6px;font-size:18px}
  .jy-sec{font-size:22px;font-weight:800;margin:14px 0 8px;display:flex;gap:10px;align-items:baseline}.jy-sec small{font-size:16px;color:var(--soft)}
  .jy-hil{display:inline-flex;flex-wrap:wrap;gap:1px;vertical-align:middle;align-items:center}.jy-rue{position:relative;display:inline-block}.jy-rue i{position:absolute;line-height:0}
  .jy-tira{display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin:8px 0}.jy-b{width:58px;height:58px;border-radius:50%;border:3px dashed #c9b28c;background:#fff;padding:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:#b89c70}.jy-b.fj,.jy-b.ll{border-color:transparent;background:none}.jy-b.mal{border:4px solid #e4574f}.jy-b.bien{border:4px solid #55b05a}
  .jy-pal{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.jy-pal button{width:70px;height:70px;border-radius:20px;border:4px solid var(--line);background:#fff;padding:0;display:flex;align-items:center;justify-content:center}.jy-pal button.sel{border-color:#5b3a91;background:#efe6fb}
  .jy-prog{display:inline-flex;align-items:center;gap:8px;flex-wrap:wrap;background:#e8f1fd;border:3px solid #a9c8ee;border-radius:18px;padding:8px 12px;font-weight:800;font-size:20px}.jy-prog .jy-prog{background:#fff}
  .jy-punto{position:absolute;right:-5px;top:-7px;width:20px;height:20px;border-radius:50%;background:#e4574f;border:3px solid #fff}
  .jy-hud{display:flex;align-items:center;gap:7px;position:relative;cursor:pointer;font-weight:800}.jy-hud img{display:block}
  @keyframes jyPop{0%{transform:scale(.2) rotate(-25deg);opacity:0}60%{transform:scale(1.18) rotate(6deg);opacity:1}100%{transform:none}}@keyframes jyGira{to{transform:rotate(360deg)}}@keyframes jyJunta{to{transform:translate(var(--dx),0) scale(.3);opacity:.2}}
  .jy-pop{position:relative;height:230px;display:flex;align-items:center;justify-content:center}.jy-pop img{animation:jyPop .7s ease-out both;position:relative;z-index:1}.jy-pop:before{content:"";position:absolute;width:300px;height:300px;border-radius:50%;background:repeating-conic-gradient(rgba(255,205,80,.55) 0 12deg,transparent 12deg 30deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%);animation:jyGira 14s linear infinite}
  .jy-hue.va{animation:jyJunta .55s ease-in both}`;
  document.head.append(st); })();

/* ---------- abrir ---------- */
const JYU={tab:'mesa',v:1,sel:[],dije:null,obj:null,ver:null,vuelve:'village',msg:''};
function openJoyero(tab,o){ o=o||{}; const p=P(); if(REMOTO) return; if(VISIT){ toast('El joyero es de ella. Lo que lleva hecho está en el modo alcalde.',2600); return; }
  if(!p) return; if(curScreen!=='joyero') JYU.vuelve=curScreen==='house'?'house':'village'; JYU.ver=null; JYU.tab=tab||'mesa'; JYU.msg='';
  const J=jyDatos(p), primera=!J.ini; if(primera){ J.ini=today(); jyAlDia(p); saveQuiet(); }
  if(!JYU.obj||!JY_TODO[JYU.obj]||JYU.pid!==p.id){ JYU.pid=p.id; jyElige(jySugiere(p,1)||JY_GEMAS[0]); }
  jyPinta(); show('joyero'); if(primera) setTimeout(()=>jyBienvenida(p),300); }
$('#jy-back').onclick=()=>{ stopSpeak(); if(JYU.ver){ JYU.ver=null; JYU.tab='libro'; jyPinta(); return; } if(JYU.vuelve==='house') openHouse(DB.cur); else show('village'); updateHUD(); };
async function jyBienvenida(p){ const n=(p.beads||[]).filter(b=>JY_COL[jyCol(b)]).length, c=Math.floor(n/JY_PUL), a=(p.beads||[]).filter(b=>String(b).startsWith('c:')).length;
  await say({face:'🐑',name:'Rosa la oveja',text:`¡Hola, ${p.name}! He guardado todas las cuentas de tu pulsera en este joyero. ${n?`Tienes ${n}${c?`, ¡dan para ${c} ${c===1?'pulsera entera':'pulseras enteras'}!`:'.'}${a?` Y también están tus ${a} adornos especiales.`:''}`:'Cada encargo del telar te dará una.'}`});
  if(curScreen!=='joyero') return;
  await say({face:'🐑',name:'Rosa la oveja',text:'Y ahora viene lo mejor: si juntas 3 cuentas que cumplan una pista, se convierten en una gema. Con 3 gemas sale una joya. ¡Y con 3 joyas, una joya legendaria! Todas se apuntan en tu libro de joyas.'}); }
/* la pista que se propone: la primera sin descubrir que ya puede hacer; si no, la primera sin descubrir */
function jySugiere(p,v){ const L=(v===1?JY_GEMAS:v===2?JY_JOYAS:JY_LEG).filter(x=>!jySabe(p,x.id)); return L.find(x=>jyPuede(p,x))||L[0]||null; }
function jyElige(x,llena){ JYU.v=x.v; JYU.obj=x.id; JYU.sel=[]; JYU.dije=null; JYU.msg=''; if(llena){ JYU.sel=jyRec(x).slice(); if(x.v===3) JYU.dije=x.d; } }

/* ---------- pantalla ---------- */
function jyAvisos(p){ const J=jyLee(p); return {pul:!!(J.enc&&!J.enc.hecho), joy:jyRegalos(p).some(u=>!(J.regV||[]).includes(u.id))}; }
function jyPinta(){ const p=JYU.ver||P(), box=$('#jy-cuerpo'); if(!p) return; const sc=box.scrollTop; box.innerHTML=''; const W=el('div','jy-ancho'); box.append(W);
  $('#jy-ttl').textContent=JYU.ver?'📖 El libro de '+p.name:'💎 Mi joyero'; $('#jy-chip').textContent=`📖 ${jyHechas(p)} de ${JY_GEMAS.length+JY_JOYAS.length+JY_LEG.length}`;
  const T=$('#jy-tabs'), A=jyAvisos(P()); T.innerHTML=''; T.style.display=JYU.ver?'none':'';
  [['mesa','🔮 Juntar'],['libro','📖 Libro de joyas'],['pul','📿 Pulseras'],['joyas','✨ Mis joyas']].forEach(([k,t])=>{ const b=el('button','btn'+(JYU.tab===k?' blue':''),t); if((k==='pul'&&A.pul)||(k==='joyas'&&A.joy)) b.append(el('span','jy-punto')); b.onclick=()=>{ JYU.tab=k; JYU.msg=''; beep(600,0.04); stopSpeak(); jyPinta(); box.scrollTop=0; }; T.append(b); });
  ({mesa:jyMesa,libro:jyLibro,pul:jyPulseras,joyas:jyMisJoyas})[JYU.tab](W,p); box.scrollTop=sc; }

/* ---------- juntar ---------- */
function jyPista(p,x){ return x.v===3?x.t:jyG6(p)?x.t6:x.t9; }
function jyMesa(W,p){
  const x=JY_TODO[JYU.obj], v=JYU.v, sabe=jySabe(p,x.id), M=jyMat(p,v), us=jyCuenta(JYU.sel);
  const niv=el('div','jy-tabs'); [1,2,3].forEach(n=>{ const b=el('button','btn'+(v===n?' primary':''),['','🔴 Gema: 3 cuentas','💎 Joya: 3 gemas','🌟 Legendaria: 3 joyas'][n]); b.onclick=()=>{ beep(600,0.04); jyElige(jySugiere(p,n)||(n===1?JY_GEMAS:n===2?JY_JOYAS:JY_LEG)[0]); jyPinta(); }; niv.append(b); }); W.append(niv);
  // la pista
  const L=(v===1?JY_GEMAS:v===2?JY_JOYAS:JY_LEG), porHacer=L.filter(z=>!jySabe(p,z.id)), txt=jyPista(p,x), C=el('div','jy-car jy-pista');
  const mueve=d=>{ const Q=porHacer.length?porHacer:L; let i=Q.findIndex(z=>z.id===x.id); i=i<0?0:(i+d+Q.length)%Q.length; jyElige(Q[i]); beep(520,0.04); jyPinta(); };
  const a=el('button','btn','◀'), z=el('button','btn','▶'); a.onclick=()=>mueve(-1); z.onclick=()=>mueve(1);
  const pu=!sabe&&jyPuede(p,x), t=el('div','tx',`<small>${sabe?'✅ '+esc(x.n):`🔎 Pista ${porHacer.findIndex(q=>q.id===x.id)+1} de ${porHacer.length}${pu?' · ✅ tienes lo que hace falta':' · todavía te falta algo'}`}</small>${esc(txt)}`), so=el('button','speak','🔊'); so.onclick=()=>speakNow(txt);
  C.append(a,el('div','',jyMini(x.id,74,sabe?{}:{st:'filter:brightness(0);opacity:.2'})),t,so,z); W.append(C);
  // la mesa
  const m=el('div','jy-car jy-mesa'); for(let i=0;i<3;i++){ if(i) m.append(el('b','','+')); const k=JYU.sel[i], h=el('button','jy-hue'+(k?' ll':''),k?jyMini(k,86):String(i+1)); h.setAttribute('aria-label',k?'quitar '+jyNom(k):'hueco '+(i+1)); if(k) h.onclick=()=>{ JYU.sel.splice(i,1); JYU.msg=''; beep(420,0.04); jyPinta(); }; m.append(h); }
  if(v===3){ m.append(el('b','','+')); const h=el('button','jy-hue dj'+(JYU.dije?' ll':''),JYU.dije?jyMini(JYU.dije,84):'dije'); if(JYU.dije) h.onclick=()=>{ JYU.dije=null; beep(420,0.04); jyPinta(); }; m.append(h); }
  const g=el('button','btn green','✨ ¡Juntar!'); g.disabled=JYU.sel.length<3||(v===3&&!JYU.dije); g.onclick=()=>jyIntenta(p); m.append(g); W.append(m);
  if(JYU.msg) W.append(el('div','jy-car',`<div style="font-size:20px;text-align:center">💡 ${esc(JYU.msg)}</div>`));
  // el material
  const S=el('div','jy-car'); S.append(el('div','jy-sec',['','Tus cuentas','Tus gemas','Tus joyas'][v]+(v===1?'':`<small>${v===2?'cada una vale 3 cuentas':'cada una vale 9 cuentas'}</small>`)));
  const G=el('div','jy-mat'), ks=v===1?Object.keys(JY_COL).filter(k=>k!=='o'||(jyGanadas(p).o||0)>0):Object.keys(M);
  if(!ks.length) G.append(el('div','counter',v===2?'Todavía no tienes gemas. Haz alguna con tus cuentas en «Gema».':'Todavía no tienes joyas. Haz alguna con tus gemas en «Joya».'));
  ks.forEach(k=>{ const q=(M[k]||0)-(us[k]||0), b=el('button','jy-m',`${jyMini(k,v===1?56:74)}${esc(v===1?JY_COL[k][1]:jyNom(k))}${v===2?`<div>${jyHilera(jyRec(JY_TODO[k]),18)}</div>`:''}<em>${q}</em>`); b.disabled=q<=0; b.onclick=()=>{ if(JYU.sel.length>=3){ toast('Ya hay tres. Toca una de la mesa para quitarla.',1800); return; } JYU.sel.push(k); JYU.msg=''; beep(700,0.04); jyPinta(); }; G.append(b); });
  S.append(G);
  if(v===3){ S.append(el('div','jy-sec','Tus dijes<small>se ganan al subir de maestría</small>')); const D=el('div','jy-mat'), N=jyTiene(p), ds=Object.keys(JY_DIJE).filter(k=>N[k]>0); if(!ds.length) D.append(el('div','counter','Todavía no tienes dijes. Sube de maestría en el telar, la panadería o la biblioteca.'));
    ds.forEach(k=>{ const b=el('button','jy-m',`${jyMini(k,56)}<div style="font-size:13px">${esc(JY_DIJE[k])}</div><em>${N[k]-(JYU.dije===k?1:0)}</em>`); b.style.maxWidth='130px'; b.onclick=()=>{ JYU.dije=k; JYU.msg=''; beep(700,0.04); jyPinta(); }; D.append(b); }); S.append(D); }
  W.append(S); }

/* qué falla respecto a la pista (nunca dice la solución entera) */
function jyFallo(p,x,sel,dije){ const R=jyRec(x), n=jyCuenta(R), m=jyCuenta(sel), bien=Object.keys(n).reduce((s,k)=>s+Math.min(n[k],m[k]||0),0);
  if(x.v===3) return bien===3?'Las tres joyas son las buenas. ¡El dije es otro!':`${bien===0?'Ninguna de esas joyas va aquí':bien===1?'Una de las tres es buena':'Dos de las tres son buenas'}. Vuelve a leer la pista${dije===x.d?' (el dije sí es ese)':''}.`;
  if(x.v===1){ for(const k in m) if(!n[k]) return `Aquí no va ninguna cuenta ${JY_COL[k][0]}.`; for(const k in n) if((m[k]||0)<n[k]) return (m[k]||0)?`Faltan cuentas ${JY_COL[k][1]}.`:`Falta alguna cuenta ${JY_COL[k][0]}.`; }
  if(!jyG6(p)){ const q=jySuma(R), s=jySuma(sel); for(const k in s) if(!q[k]) return `Tus gemas llevan cuentas ${JY_COL[k][1]} y esta joya no tiene ninguna.`; for(const k in q) if((s[k]||0)!==q[k]) return `Cuenta otra vez las ${JY_COL[k][1]}: tus tres gemas suman ${s[k]||0}.`; }
  return bien===2?'¡Casi! Dos de las tres gemas son buenas.':bien===1?'Una de las tres gemas es buena.':'Ninguna de esas gemas va aquí. Vuelve a leer la pista.'; }
async function jyIntenta(p){ if(p!==P()||JYU.ocup) return; const v=JYU.v, x=JY_TODO[JYU.obj], y=jyBusca(v,JYU.sel);
  const sale=y&&(v<3||JYU.dije===y.d)?y:null;
  if(!sale||(sale.id!==x.id&&jySabe(p,sale.id)&&!jySabe(p,x.id))){ const J=jyDatos(p); if(!jySabe(p,x.id)) J.pis[x.id]=(J.pis[x.id]||0)+1; saveQuiet(); beep(300,0.12,'triangle');
    JYU.msg=(sale?`Eso es ${sale.n}, que ya la tienes en el libro. Para la pista: `:'')+jyFallo(p,x,JYU.sel,JYU.dije)+' No has gastado nada.'; jyPinta(); return; }
  JYU.ocup=1; const hs=[...document.querySelectorAll('.jy-hue')]; hs.forEach((h,i)=>{ h.style.setProperty('--dx',((hs.length-1)/2-i)*130+'px'); h.classList.add('va'); }); beep(520,0.1,'triangle'); setTimeout(()=>beep(780,0.12,'triangle'),220);
  await new Promise(r=>setTimeout(r,520)); JYU.ocup=0;
  const r=jyHaz(p,sale,sale.id!==x.id); if(!r){ jyPinta(); return; }
  const otra=sale.id!==x.id; await jyCelebra(p,sale,r,otra);
  if(curScreen!=='joyero') return; const sig=jySugiere(p,v); if(r.nueva&&!otra&&sig) jyElige(sig); else jyElige(JY_TODO[x.id]); jyPinta(); }
async function jyCelebra(p,x,r,otra){ if(x.v===3) sfxLevel(); else fanfare(); const val=[0,3,9,27][x.v], rec=jyRec(x);
  await say({center:true,speak:false,html:`<div class="reward"><div class="jy-pop">${jyMini(x.id,x.v===3?210:170)}</div><div style="font-size:27px;font-weight:800">${r.nueva?(x.v===3?'🌟 ¡Joya legendaria!':'¡Descubierto!'):'¡Otra más!'}<br>${esc(x.n)}</div>${otra&&r.nueva?'<div style="font-size:18px">No es lo que decía la pista… ¡pero has descubierto otra cosa!</div>':''}
    <div style="font-size:19px;margin:6px 0">${esc(x.v===1?(jyG6(p)?x.f6:x.f9):x.f)}</div>${x.v>1&&!jyG6(p)?`<div class="counter">${x.v===2?'3 gemas × 3 cuentas = 9 cuentas':'3 joyas × 9 cuentas = 27 cuentas, y un dije'}</div>`:''}${r.perfecta?'<div class="rw-items"><div class="rw-item">🥐 +1 maestría, ¡a la primera!</div></div>':''}</div>`,buttons:[{t:'¡Qué bonita!',cls:'primary'}]});
  if(x.v>1&&r.nueva&&jyLee(p).pue!==x.id){ const s=await say({face:'🐑',name:'Rosa la oveja',text:`¿Quieres ponerte ${/^(Tiara|Corona|Diadema|Peineta|Estrella)/.test(x.n)?'la':/^Pendientes/.test(x.n)?'los':'el'} ${x.n[0].toLowerCase()+x.n.slice(1)}? Te lo verán por todo el pueblo.`,buttons:[{t:'Ahora no'},{t:'¡Me lo pongo!',cls:'primary'}]}); if(s===1){ jyDatos(p).pue=x.id; save('Se puso: '+x.n); } }
  if(typeof showRankUps==='function') await showRankUps(); updateHUD(); }

/* ---------- libro ---------- */
function jyLibro(W,p){ const mio=p===P();
  if(mio){ const o=DB.profiles.find(q=>q&&q!==p); if(o&&jyLee(o).ini){ const b=el('button','btn','👀 El libro de '+o.name+` · ${jyHechas(o)}`); b.style.cssText='float:right'; b.onclick=()=>{ JYU.ver=o; jyPinta(); $('#jy-cuerpo').scrollTop=0; }; W.append(b); } }
  [[JY_LEG,'🌟 Joyas legendarias'],[JY_JOYAS,'💎 Joyas'],[JY_GEMAS,'🔴 Gemas']].forEach(([L,t])=>{ const n=L.filter(x=>jySabe(p,x.id)).length; W.append(el('div','jy-sec',`${t}<small>${n} de ${L.length}${n===L.length?' · ¡completo! 🎉':''}</small>`)); const G=el('div','jy-lib');
    L.forEach(x=>{ const s=jySabe(p,x.id), b=el('button','jy-l'+(s?' ya':' no')+(s&&x.v===3?' leg':''),`${jyMini(x.id,92)}<div>${s?esc(x.n):'¿…?'}</div>${s&&jyLee(p).lib[x.id].n>1?`<small>×${jyLee(p).lib[x.id].n}</small>`:''}${!s&&mio&&jyPuede(p,x)?'<span class="ok">✅</span>':''}`); b.onclick=()=>jyFicha(p,x,mio); G.append(b); }); W.append(G); });
  if(mio) W.append(el('div','counter','✅ = ya tienes lo que hace falta para descubrirla.')); }
async function jyFicha(p,x,mio){ const s=jySabe(p,x.id);
  if(!s){ if(!mio){ toast('Todavía no la ha descubierto.',1600); return; } const t=jyPista(p,x); const r=await say({face:'🔎',name:['','Gema por descubrir','Joya por descubrir','Joya legendaria por descubrir'][x.v],text:t,html:`<div style="text-align:center">${jyMini(x.id,130,{st:'filter:brightness(0);opacity:.16'})}</div>`,buttons:[{t:'Cerrar'},{t:'🔮 Intentarlo',cls:'primary'}]}); if(r===1){ jyElige(x); JYU.tab='mesa'; jyPinta(); $('#jy-cuerpo').scrollTop=0; } return; }
  const L=jyLee(p).lib[x.id], pu=mio&&jyPuede(p,x), f=x.v===1?(jyG6(p)?x.f6:x.f9):x.f;
  const r=await say({face:'📖',name:x.n,text:f,html:`<div style="text-align:center">${jyMini(x.id,180)}<div style="font-size:19px;margin:6px 0">Se hace con: ${jyRec(x).concat(x.v===3?[x.d]:[]).map(k=>jyMini(k,x.v===1?34:52)).join(' ')}</div><div class="counter">Descubierta el ${L.f.split('-').reverse().join('/')} · hechas: ${L.n}</div></div>`,buttons:mio?[{t:'Cerrar'}].concat(pu?[{t:'✨ Hacer otra',cls:'primary'}]:[]):[{t:'Cerrar'}]});
  if(r===1){ jyElige(x,true); JYU.tab='mesa'; jyPinta(); $('#jy-cuerpo').scrollTop=0; } }

/* ---------- mis joyas ---------- */
function jyMisJoyas(W,p){ const J=jyDatos(p), pue=jyPuesta(p), R=jyRegalos(p), nuevos=R.filter(u=>!J.regV.includes(u.id));
  if(nuevos.length){ nuevos.forEach(u=>J.regV.push(u.id)); J.regV=J.regV.slice(-200); saveQuiet(); const u=nuevos[nuevos.length-1]; setTimeout(()=>{ if(curScreen==='joyero') say({face:'🎁',name:'¡Un regalo de '+u.de+'!',text:`${u.de} ha hecho esta pulsera para ti.`,html:`<div style="text-align:center">${jyRueda(jyRepite(u.m,JY_PUL),190)}</div>`,center:true}).then(()=>jyPinta()); },250); }
  const c=el('div','jy-car'); c.append(el('div','jy-sec','Llevas puesto')); const q=el('div',''); q.style.cssText='display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap';
  const cv=document.createElement('canvas'); cv.width=360; cv.height=400; cv.style.cssText='width:180px;height:200px'; q.append(cv); const pinta=()=>{ const g=cv.getContext('2d'); g.setTransform(2,0,0,2,0,0); g.clearRect(0,0,180,200); try{ drawHero(g,90,176,{look:lookOf(p),t:0,sc:2.3,dir:1,moving:false,blink:false}); }catch(e){} }; pinta(); let n=0; const iv=setInterval(()=>{ if(++n>12||!cv.isConnected) clearInterval(iv); else pinta(); },350); // las imágenes pueden tardar en llegar
  const tx=el('div','',`<div style="font-size:21px;font-weight:800">${pue?esc(J.pue.startsWith('p:')||J.pue.startsWith('r:')?'Una pulsera':pue.n):'Nada todavía'}</div>`); if(pue){ const b=el('button','btn','Quitármela'); b.onclick=()=>{ J.pue=null; save('Se quitó la joya'); jyPinta(); }; tx.append(b); } else tx.append(el('div','counter','Toca una joya para ponértela.')); q.append(tx); c.append(q); W.append(c);
  const pon=k=>{ J.pue=J.pue===k?null:k; beep(760,0.07,'triangle'); save('Joya puesta'); jyPinta(); $('#jy-cuerpo').scrollTop=0; };
  const caja=(t,L)=>{ const b=el('div','jy-car'); b.append(el('div','jy-sec',t)); const G=el('div','jy-mat'); L.forEach(x=>G.append(x)); if(!L.length) G.append(el('div','counter','Aún no hay nada aquí.')); b.append(G); W.append(b); };
  const tar=(x,n)=>{ const b=el('button','jy-m',`${jyMini(x.id,92)}${esc(x.n)}<em>${n}</em>`); b.style.maxWidth='140px'; if(J.pue===x.id) b.style.borderColor='#5b3a91'; b.onclick=()=>pon(x.id); return b; };
  const pul=(u,k,t)=>{ const b=el('button','jy-m',`${jyRueda(jyRepite(u.m,JY_PUL),104)}<div>${esc(t)}</div>`); if(J.pue===k) b.style.borderColor='#5b3a91'; b.onclick=()=>pon(k); return b; };
  caja('🌟 Legendarias y joyas',JY_LEG.filter(x=>J.leg[x.id]>0).map(x=>tar(x,J.leg[x.id])).concat(JY_JOYAS.filter(x=>J.joy[x.id]>0).map(x=>tar(x,J.joy[x.id]))));
  if(R.length) caja('🎁 Regalos',R.slice().reverse().map(u=>pul(u,'r:'+u.id,'De '+u.de)));
  caja('📿 Mis pulseras inventadas',J.pul.filter(u=>!u.para).slice().reverse().map(u=>pul(u,'p:'+u.id,'Mía')));
  caja('🔴 Gemas',JY_GEMAS.filter(x=>J.gem[x.id]>0).map(x=>{ const b=el('button','jy-m',`${jyMini(x.id,70)}${esc(x.n)}<em>${J.gem[x.id]}</em>`); b.onclick=()=>jyFicha(p,x,true); return b; }));
  // la pulsera de siempre: todas las cuentas ganadas, en pulseras de 24
  const B=(p.beads||[]).map(jyCol).filter(k=>JY_COL[k]), cer=Math.floor(B.length/JY_PUL), L=[]; for(let i=cer-1;i>=0&&i>=cer-24;i--) L.push(el('div','jy-m',`${jyRueda(B.slice(i*JY_PUL,(i+1)*JY_PUL),104)}<div>Pulsera ${i+1}</div>`));
  const r=B.slice(cer*JY_PUL); caja(`🏆 Pulseras cerradas<small>${cer} · has ganado ${B.length} cuentas en total</small>`,L); W.append(el('div','jy-car',`<div style="text-align:center;font-weight:800">La que estás llenando: ${r.length} de ${JY_PUL}<br>${jyHilera(r,26)}</div>`)); }

/* ---------- pulseras: encargos con patrones ---------- */
const jyAz=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), jyEl=a=>a[Math.floor(Math.random()*a.length)];
function jyPaleta(n){ return shuffle(['r','b','y','g','p','w'],Math.random).slice(0,n); }
/* un programa: lista de colores o de {n:veces, d:[…]} */
function jyExp(P0){ return P0.flatMap(x=>typeof x==='string'?[x]:Array.from({length:x.n},()=>jyExp(x.d)).flat()); }
function jyProgHtml(P0){ return P0.map(x=>typeof x==='string'?jyMini(x,34):`<span class="jy-prog">🔁 ${x.n} veces ${jyProgHtml(x.d)}</span>`).join(' '); }
const JY_FRAC=[[[2,'La mitad'],[4,'Un cuarto'],[4,'Un cuarto']],[[3,'Un tercio'],[3,'Un tercio'],[3,'Un tercio']],[[2,'La mitad'],[3,'Un tercio'],[6,'Un sexto']]];
function jyGenera(g6,niv){ const [a,b,c,d]=jyPaleta(4), E={niv};
  const serie=(m,n,tapa)=>{ const S=jyRepite(m,n); return Object.assign(E,{tipo:'serie',S,fija:S.map((_,i)=>!tapa(i)),pal:shuffle([...new Set(m)],Math.random),txt:'Sigue la serie: pon las cuentas que faltan.'}); };
  const hilo=(S,prog,m)=>{ const i=jyAz(prog?0:m.length,S.length-1), otros=[...new Set(S)].filter(k=>k!==S[i]), M=S.slice(); M[i]=jyEl(otros); return Object.assign(E,{tipo:'hilo',S,M,falla:i,prog:prog||null,txt:prog?'Hilo ha ensartado esta pulsera siguiendo el programa, pero se ha equivocado en una cuenta. ¿Cuál es?':'Hilo ha seguido la serie, pero se ha equivocado en una cuenta. ¿Cuál es?'}); };
  const prog=P0=>{ const S=jyExp(P0); return Object.assign(E,{tipo:'prog',S,prog:P0,fija:S.map(()=>false),pal:[...new Set(S)],txt:'Ensarta la pulsera siguiendo este programa.'}); };
  const espejo=n=>{ const m=Array.from({length:n},()=>jyEl([a,b,c])); if(new Set(m).size<2) m[0]=m[0]===a?b:a; const S=m.concat(m.slice().reverse()); return Object.assign(E,{tipo:'espejo',S,fija:S.map((_,i)=>i<n),pal:shuffle([a,b,c],Math.random),txt:'Haz la otra mitad como en un espejo.'}); };
  const frac=(T,sep)=>{ const cs=[a,b,c], n=12; return Object.assign(E,{tipo:'frac',n,fr:T.map((q,i)=>[cs[i],n/q[0],q[1]]),sep:!!sep,pal:shuffle(cs,Math.random),S:null,fija:Array(n).fill(false),txt:`Una pulsera de 12 cuentas. ${T.map((q,i)=>q[1]+', '+JY_COL[cs[i]][1]).join('. ')}.${sep?' Y que no haya dos iguales seguidas.':' En el orden que quieras.'}`}); };
  if(g6){ const f=(m,n,q)=>serie(m,n,i=>i>=n-q);
    if(niv<=1) return f([a,b],10,4); if(niv===2) return f(jyEl([[a,a,b],[a,b,b]]),12,4);
    if(niv===3) return Math.random()<.5?f([a,b,c],12,5):hilo(jyRepite([a,b],10),null,[a,b]);
    if(niv===4){ const m=jyEl([[a,a,b,b],[a,b,c,b]]); return Math.random()<.5?serie(m,12,i=>i>4&&i%2===1||i>9):espejo(4); }
    return Math.random()<.5?hilo(jyRepite(jyEl([[a,a,b],[a,b,c]]),12),null,[a,b,c]):espejo(5); }
  const m4=()=>jyEl([[a,a,b,c],[a,b,b,c],[a,b,a,c],[a,b,c,c]]);
  if(niv<=1) return prog([{n:3,d:m4()}]); if(niv===2) return Math.random()<.5?espejo(6):prog([a,{n:3,d:[b,c,c]},a]);
  if(niv===3) return Math.random()<.5?hilo(jyRepite(m4(),12),null,m4()):frac(JY_FRAC[jyAz(0,1)]);
  if(niv===4){ if(Math.random()<.5) return prog([{n:2,d:[{n:2,d:[a,b]},c,c]}]); const S=[]; for(let i=1;i<=4;i++){ S.push(a); for(let k=0;k<i;k++) S.push(b); } return Object.assign(E,{tipo:'serie',S,fija:S.map((_,i)=>i<9),pal:shuffle([a,b],Math.random),txt:'La serie crece. ¿Cómo sigue?'}); }
  if(Math.random()<.5) return frac(JY_FRAC[2],true); const P0=[{n:2,d:[a,{n:3,d:[b]},c,d]}]; return hilo(jyExp(P0),P0,[a]); }
function jyMal(E,L){ // primera posición mal (−1: todo bien); en las fracciones, un texto
  if(E.tipo!=='frac') return E.S.findIndex((k,i)=>L[i]!==k);
  const n=jyCuenta(L); for(const [k,q,t] of E.fr) if((n[k]||0)!==q) return `${t} de 12 son ${q} ${JY_COL[k][1]}: tú has puesto ${n[k]||0}.`;
  if(E.sep){ const i=L.findIndex((k,j)=>j&&k===L[j-1]); if(i>0) return `Las cuentas ${i} y ${i+1} son iguales y van seguidas.`; } return -1; }
const JY_MOT={rosa:'Es para estrenarla el domingo.',tomas:'Quiero llevarla cuando ordene mis bellotas.',coco:'Quiero lucirla en la tienda.',bruno:'Es para mi madre, que viene a verme.',lia:'Tiene que aguantar bajo el agua.',rufo:'Es para celebrar que acabamos una obra.',nube:'Es para la fiesta de mi madriguera.',bellota:'Quiero saber por qué gustan tanto las pulseras.',roque:'Me la llevaré a mi próximo viaje.'};
function jyVecinos(){ const lv=townLv(); return ['rosa','tomas','coco'].concat(lv>=2?['bruno','lia','rufo']:[],lv>=3?['nube']:[],typeof ampActivo==='function'&&ampActivo()?['bellota','roque']:[]); }
function jyAlDia(p){ if(!p||p!==P()||VISIT||REMOTO) return null; const J=jyLee(p), E=J.enc; if(!J.ini) return null; if(E&&!E.hecho) return E; const t=dayNum(today()); if(E&&!(t>=dayNum(E.f)+JY_CADA&&t>dayNum(E.hecho))) return null;
  const D=jyDatos(p), v=jyEl(jyVecinos().filter(k=>!E||k!==E.v)); D.enc=Object.assign(jyGenera(jyG6(p),D.niv),{f:today(),v,int:0,hecho:null}); saveQuiet(); return D.enc; }
function jyNV(v){ return NPCS[v].n.split(' ')[0]; }
function jyPulseras(W,p){ const J=jyDatos(p), E=jyAlDia(p)||J.enc;
  if(E&&!E.hecho) jyEncargo(W,p,E); else { const d=E?Math.max(1,dayNum(E.f)+JY_CADA-dayNum(today())):1; W.append(el('div','jy-car',`<div style="font-size:20px;text-align:center">📿 El próximo encargo llega ${d===1?'mañana':`en ${d} días`}.</div>`)); }
  jyInventa(W,p,J); }
function jyEncargo(W,p,E){ const C=el('div','jy-car'), U=JYU.enc&&JYU.enc.f===E.f+p.id?JYU.enc:JYU.enc={f:E.f+p.id,L:E.tipo==='hilo'?null:E.fija.map((q,i)=>q?E.S[i]:null),col:null,mal:-1,msg:''}; if(E.pal&&!E.pal.includes(U.col)) U.col=E.pal[0];
  const h=el('div','dlghead'); h.append(faceEl(NPCS[E.v].e,64),el('div','dlgname',`📿 Pulsera para ${esc(jyNV(E.v))}`)); const so=el('button','speak','🔊'); so.onclick=()=>speakNow(E.txt); h.append(so); C.append(h);
  C.append(el('div','',`<div style="font-size:21px;margin:4px 0 8px">${esc(E.txt)}</div><div class="counter">${esc(JY_MOT[E.v]||'')} ${jyNV(E.v)} pone las cuentas: no gastas las tuyas.</div>`)); if(E.prog) C.append(el('div','',`<div style="text-align:center;margin:8px 0">${jyProgHtml(E.prog)}</div>`));
  const T=el('div','jy-tira'), pon=i=>{ const b=T.children[i]; U.L[i]=U.L[i]===U.col?null:U.col; U.mal=-1; b.className='jy-b'+(U.L[i]?' ll':''); b.innerHTML=U.L[i]?jyMini(U.L[i],54):String(i+1); beep(U.L[i]?700:420,0.04); };
  if(E.tipo==='hilo') E.M.forEach((k,i)=>{ const b=el('button','jy-b fj'+(U.mal===i?' mal':''),jyMini(k,54)); b.setAttribute('aria-label','cuenta '+(i+1)); b.onclick=()=>jyRevisa(p,E,i,U); T.append(b); });
  else U.L.forEach((k,i)=>{ const f=E.fija[i], b=el('button','jy-b'+(f?' fj':k?' ll':'')+(U.mal===i?' mal':''),k?jyMini(k,54):String(i+1)); if(!f) b.onclick=()=>pon(i); T.append(b); }); C.append(T);
  if(E.pal){ const Pq=el('div','jy-pal'); E.pal.forEach(k=>{ const b=el('button',U.col===k?'sel':'',jyMini(k,52)); b.setAttribute('aria-label','cuenta '+JY_COL[k][0]); b.onclick=()=>{ U.col=k; beep(600,0.04); [...Pq.children].forEach(x=>x.classList.toggle('sel',x===b)); }; Pq.append(b); }); C.append(Pq); }
  if(U.msg) C.append(el('div','',`<div style="font-size:20px;text-align:center;margin-top:10px;background:#e4f3ff;border-radius:14px;padding:8px">💡 ${esc(U.msg)}</div>`));
  if(E.tipo!=='hilo'){ const b=el('button','btn green','✅ Entregar la pulsera'); b.style.cssText='display:block;margin:12px auto 0;font-size:22px'; b.onclick=()=>{ if(U.L.some(k=>!k)){ toast('Faltan cuentas por poner.',1600); return; } const m=jyMal(E,U.L); E.int++; if(m===-1){ jyEntrega(p,E,U.L); return; } saveQuiet(); beep(300,0.12,'triangle');
      if(typeof m==='string') U.msg=m; else if(E.int===1) U.msg='Hay alguna cuenta que no va ahí. Léela en voz alta desde el principio y la encontrarás.'; else { U.mal=m; U.msg=`Mira la cuenta número ${m+1}.`; } jyPinta(); }; C.append(b); }
  else C.append(el('div','counter','Toca la cuenta que está mal.')); W.append(C); }
function jyRevisa(p,E,i,U){ if(p!==P()) return; E.int++; if(i===E.falla){ jyEntrega(p,E,E.S); return; } saveQuiet(); beep(300,0.12,'triangle'); U.mal=-1; U.msg=E.int===1?'Esa está bien. Compruébalas una a una desde el principio.':`Esa está bien. El fallo está ${i<E.falla?'después':'antes'}.`; jyPinta(); }
async function jyEntrega(p,E,L){ const J=jyDatos(p), nv=jyNV(E.v), ok=E.int<=1, b=ok?3:1; p.coins+=b; p.counters.earned+=b; if(ok) addMastery(p,'telar',1); logAct(p,'jp',1,ok?1:0); E.hecho=today(); J.n++; J.ult={v:E.v,f:today(),cols:L.slice(0,12)}; J.hist=J.hist.concat([{f:today(),v:E.v,niv:E.niv,tipo:E.tipo,int:E.int}]).slice(-40);
  if(ok){ J.mal=0; if(++J.run>=3&&J.niv<5){ J.niv++; J.run=0; } } else { J.run=0; if(E.int>=3){ if(++J.mal>=2&&J.niv>1){ J.niv--; J.mal=0; } } else J.mal=0; }
  save('Pulsera para '+nv); fanfare(); JYU.enc=null; addNews(p,'📿',`ha hecho una pulsera para ${nv}`);
  await say({face:NPCS[E.v].e,name:nv,text:`${E.tipo==='hilo'?'¡Era esa! Hilo ya la ha cambiado.':'¡Me encanta!'} ${ok?'¡Y a la primera! Toma 3 botones.':'Toma 1 botón.'} La llevaré puesta por el pueblo.`,html:`<div style="text-align:center">${jyRueda(L.concat(L).slice(0,JY_PUL),190)}</div>`});
  const cs=Object.keys(JY_COL).filter(k=>k!=='o'); const r=await say({face:NPCS[E.v].e,name:'🎁 Elige una cuenta',text:'Y además, te regalo una cuenta para tu joyero. ¿De qué color la quieres?',html:`<div style="text-align:center">${jyHilera(cs,44)}</div>`,buttons:cs.map(k=>({t:JY_COL[k][0],cls:''}))});
  p.beads.push(cs[r]); save('Cuenta '+JY_COL[cs[r]][0]); if(typeof showRankUps==='function') await showRankUps(); if(curScreen==='joyero') jyPinta(); updateHUD(); }

/* ---------- pulseras inventadas ---------- */
function jyInventa(W,p,J){ const C=el('div','jy-car'), N=jyTiene(p), m=JYU.mot=JYU.mot&&JYU.mot.pid===p.id?JYU.mot:Object.assign([],{pid:p.id}), us=jyCuenta(m), o=DB.profiles.find(q=>q&&q!==p);
  C.append(el('div','jy-sec','✏️ Inventa tu pulsera')); C.append(el('div','',`<div style="font-size:19px">Elige de 2 a 6 cuentas. Ese trocito se repite hasta dar la vuelta. Solo gastas las cuentas que elijas.</div>`));
  const T=el('div','jy-tira'); for(let i=0;i<6;i++){ const k=m[i], b=el('button','jy-b'+(k?' ll':''),k?jyMini(k,54):''); if(k) b.onclick=()=>{ m.splice(i,1); beep(420,0.04); jyPinta(); }; T.append(b); } C.append(T);
  const G=el('div','jy-mat'); Object.keys(JY_COL).filter(k=>N[k]>0).forEach(k=>{ const q=N[k]-(us[k]||0), b=el('button','jy-m',`${jyMini(k,48)}<em>${q}</em>`); b.style.minWidth='72px'; b.disabled=q<=0||m.length>=6; b.onclick=()=>{ m.push(k); beep(700,0.04); jyPinta(); }; G.append(b); }); C.append(G);
  if(m.length>=2){ const n=Math.floor(JY_PUL/m.length), re=JY_PUL%m.length; C.append(el('div','',`<div style="text-align:center;margin-top:10px">${jyRueda(jyRepite(m,JY_PUL),210)}<div class="jy-prog">🔁 ${n} veces ${jyHilera(m,30)}</div>${!jyG6(p)&&re?`<div class="counter">24 : ${m.length} = ${n} y sobran ${re}. Con 2, 3, 4 o 6 cuentas sale justa.</div>`:''}</div>`));
    const f=el('div','jy-tabs'), haz=para=>{ if(m.some((k,i)=>m.indexOf(k)===i&&us[k]>(N[k]||0))) return; const g=jyCuenta(m); for(const k in g) J.us[k]=(J.us[k]||0)+g[k]; const u={id:uid(),m:m.slice(),f:today()}; if(para) u.para=para.id; J.pul.push(u); if(!para) J.pue='p:'+u.id; else addNews(p,'🎁',`ha regalado una pulsera a ${para.name}`); m.length=0; logAct(p,'jp',1,1); save(para?'Pulsera de regalo para '+para.name:'Pulsera inventada'); fanfare(); toast(para?`🎁 ¡Regalo enviado! ${para.name} lo verá en su joyero.`:'📿 ¡Te la has puesto!',2600); updateHUD(); jyPinta(); };
    const a=el('button','btn green','📿 Es para mí'); a.onclick=()=>haz(null); f.append(a); if(o){ const b=el('button','btn primary','🎁 Regalar a '+esc(o.name)); b.onclick=()=>haz(o); f.append(b); } C.append(f); }
  W.append(C); }

/* ---------- la pulsera de la pantalla del pueblo: abre el joyero ---------- */
renderBracelet=function(box,p){ const B=(p.beads||[]).map(jyCol).filter(k=>JY_COL[k]), r=B.slice(Math.floor(B.length/JY_PUL)*JY_PUL), A=jyAvisos(p), mio=p===P(), nuevo=mio&&!VISIT&&(!jyLee(p).ini||A.pul||A.joy);
  box.innerHTML=`<span class="jy-hud">💎 ${mio?'Mi joyero':'Joyero'} ${jyHilera(r.slice(-14),17)}<small style="color:#8a6d3b">${r.length}/${JY_PUL}</small>${nuevo?'<span class="jy-punto" style="top:-12px;right:-14px"></span>':''}</span>`; box.style.cursor='pointer'; box.onclick=mio?()=>openJoyero():null; };

/* ---------- enchufes ---------- */
JY_DEF.enchufes.buzon=function(p){ if(!p||VISIT) return []; const L=[], J=jyLee(p);
  if(!J.ini) return [{icono:'💎',titulo:'Rosa: ¡un joyero para ti!',texto:'He guardado las cuentas de tu pulsera en un joyero mágico. Ven a ver qué se puede hacer con ellas.',nuevo:true,boton:'💎 Abrir mi joyero',fn:()=>openJoyero()}];
  const E=p===P()?jyAlDia(p)||J.enc:J.enc; if(E&&!E.hecho) L.push({icono:'📿',titulo:'Encargo de '+jyNV(E.v),texto:'¿Me haces una pulsera? '+(JY_MOT[E.v]||''),nuevo:true,boton:'📿 Hacer la pulsera',fn:()=>openJoyero('pul')});
  jyRegalos(p).filter(u=>!(J.regV||[]).includes(u.id)).slice(-1).forEach(u=>L.push({icono:'🎁',titulo:'Un regalo de '+u.de,texto:`${u.de} ha hecho una pulsera para ti.`,nuevo:true,boton:'🎁 Verla',fn:()=>openJoyero('joyas')})); return L; };
/* los vecinos comentan la joya legendaria: cada uno, una vez al día (no se guarda) */
const JY_DICE=['¡Hala! ¿Eso es {n}? ¡Pensaba que solo salía en los cuentos!','¡Cómo brilla! Con {n} se te ve desde el otro lado del río.','¿Me dejas mirar {n} de cerca? ¡Es la joya más bonita del pueblo!','Dicen que muy poca gente ha conseguido hacer {n}. ¡Y tú lo has hecho!'], JY_DICHO={};
JY_DEF.enchufes.vecino=function(n,p){ const j=jyPuesta(p); if(!j||!j.leg||n.k==='alcalde') return null; const k=p.id+n.k+today()+j.id; if(JY_DICHO[k]) return null; JY_DICHO[k]=1; const a=/^(Tiara|Corona|Estrella)/.test(j.n)?'la ':'el '; return JY_DICE[(n.k.charCodeAt(0)+n.k.length+dayNum(today()))%JY_DICE.length].replace('{n}',a+j.n); };
/* el vecino lleva puesta la pulsera 3 días: lo mira maqueta/escena.js */
function jyLleva(k){ const t=dayNum(today()); for(const q of DB.profiles){ const u=jyLee(q).ult; if(u&&u.v===k&&t-dayNum(u.f)<=2) return u.cols; } return null; }

/* ---------- alcalde, órdenes e informe ---------- */
JY_DEF.ordenes={ niv(p,v){ const n=Math.round(+v); if(!(n>=1&&n<=5)) return false; const J=jyDatos(p); J.niv=n; J.run=0; J.mal=0; return true; } };
function jyResumen(q){ const J=jyLee(q), h=L=>L.filter(x=>jySabe(q,x.id)); return {abierto:J.ini||null,cuentasGanadas:(q.beads||[]).filter(b=>JY_COL[jyCol(b)]).length,cuentasLibres:Object.entries(jyTiene(q)).filter(([k])=>JY_COL[k]).reduce((s,[,n])=>s+n,0),
  gemas:h(JY_GEMAS).length+' de '+JY_GEMAS.length,joyas:h(JY_JOYAS).map(x=>x.n),legendarias:h(JY_LEG).map(x=>x.n),descubrimientos:Object.entries(J.lib||{}).map(([k,o])=>({que:(JY_TODO[k]||{}).n||k,dia:o.f,intentos:o.int})).slice(-20),
  pulseras:{nivel:J.niv||(q.age<=7?1:2),hechas:J.n||0,ultimas:(J.hist||[]).slice(-10)},inventadas:(J.pul||[]).filter(u=>!u.para).length,regaladas:(J.pul||[]).filter(u=>u.para).length}; }
JY_DEF.informe=q=>q?jyResumen(q):null;
JY_DEF.alcalde=function(box){ const b=box('💎 El joyero'); b.append(el('div','counter',`Con 3 cuentas se hace una gema; con 3 gemas, una joya; con 3 joyas y un dije de maestría, una legendaria. Cada receta se descubre con una pista. Cada ${JY_CADA} días, un vecino pide una pulsera con un patrón.`));
  DB.profiles.filter(Boolean).forEach(q=>{ const r=jyResumen(q); b.append(el('div','',`<b>${esc(q.name)}</b>: 🔴 ${r.gemas} gemas · 💎 ${r.joyas.length} de ${JY_JOYAS.length} joyas · 🌟 ${r.legendarias.length} de ${JY_LEG.length} legendarias · 📿 ${r.pulseras.hechas} encargos (nivel ${r.pulseras.nivel})${r.regaladas?` · 🎁 ${r.regaladas} regaladas`:''}`));
    const f=el('div'); f.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0 10px'; f.append(el('span','','📈 Nivel de las pulseras: <b>'+r.pulseras.nivel+'</b> de 5')); const sel=el('select'); for(let n=1;n<=5;n++){ const o=el('option','',''+n); o.value=n; if(n===r.pulseras.nivel) o.selected=true; sel.append(o); }
    const bn=el('button','btn','Cambiar nivel'); bn.onclick=async()=>{ if(+sel.value===r.pulseras.nivel){ toast('Ya tiene ese nivel'); return; } if(await alcHaz(q.id,'paq',{id:JY_ID,campo:'niv',valor:+sel.value},'Pulseras de '+q.name+': nivel '+sel.value)){ toast('Nivel cambiado'); renderAlcalde(); } }; f.append(sel,bn); b.append(f); }); };
