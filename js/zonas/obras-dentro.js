"use strict";
/* =========================================================
   TALLER DE OBRAS POR DENTRO (desde el 9 dic 2026)
   Pantalla scr-obras: Lía y Rufo detrás del banco de carpintero (escena de RECINTOS.obras) y, al lado,
   las obras en marcha, los planos que faltan y lo construido.
   - Cada obra trae un solo dibujo, o.forma: piezas en una caja de 100×80 con el origen abajo en el centro
     ({t:'r',x,y,w,h,c} rectángulo, {t:'c',x,y,r,c} círculo, {t:'p',p:[[x,y]…],c} polígono). Con él se dibujan
     el boceto del plano (obBoceto), la maqueta que se pinta según lo pagado (obMaqueta) y las miniaturas.
   - En el banco, una sola maqueta grande: la obra elegida (p.obras.sel), o la última en la que puso botones
     (p.obras.ult), o la más avanzada. Las demás, pequeñas, en la estantería (las terminadas con una estrella).
   - Diálogos (doc «Villaovillo · Taller de obras: diálogos»): primera visita (p.obras.vista), «¿Cómo funciona?»,
     momentos y comentarios de Lía y de Rufo sin repetir hasta verlos todos (p.obras.vistos). Plano nuevo:
     al entrar, Lía enseña los planos que esa niña aún no ha visto (p.obras.planos).
   ========================================================= */
const OB_TXT={
  intro:[['lia','¡Hola, {n}! Bienvenida al Taller de obras. Pasa, pasa, pero cuidado con las virutas.'],
    ['rufo','¡Hola! Yo soy Rufo, el maestro de obras. ¿Ves este casco? Es para cuando se me cae algún tronco… que pasa más de lo que parece.'],
    ['lia','Yo ya no construyo puentes. Ahora soy la arquitecta: dibujo los planos de los edificios nuevos del pueblo.'],
    ['rufo','Y yo los construyo. Ella piensa, yo serro. ¡Somos un equipo!'],
    ['lia','Los planos no me salen solos. Me inspiro viendo cómo aprendéis: cuando subís de nivel en el telar, la panadería o la biblioteca, a veces se me ocurre un edificio nuevo.'],
    ['rufo','¡Pero no te diremos cuál! Es sorpresa. Cuando haya un plano nuevo, lo verás colgado en esta pared.'],
    ['lia','Construir cuesta botones: madera, clavos, pintura… Cada una pone los que quiera, cuando quiera. No hace falta ponerlo todo de golpe.'],
    ['rufo','Lo que pongas queda apuntado con tu nombre y nunca se pierde. Cuando entre las dos lleguéis a lo que cuesta, ¡a construir!'],
    ['lia','Y cada edificio que terminéis servirá para algo: no será solo para mirarlo.'],
    ['rufo','Ahora estamos con el primero: un gran Belén para la plaza. Solo se puede hacer en Navidad. Si no da tiempo, lo guardamos y seguimos la Navidad que viene.'],
    ['lia','¿Te animas a poner la primera piedra?']],
  como:[['lia','Primero, el plano. Aparece cuando una de vosotras sube de nivel. ¡Nunca sabéis cuál toca!'],
    ['rufo','Después, los botones. Cada una pone los que quiera en la obra que más le guste. La barra dice cuánto falta.'],
    ['lia','Lo que ponéis no se pierde nunca, aunque tardéis días o meses.'],
    ['rufo','Y cuando la barra se llena, ¡a construir! El edificio aparece en el pueblo con vuestros nombres.']],
  aporta:[['rufo','¡Gracias! Con esto me llega para unas cuantas tablas.'],['rufo','¡Toc, toc, toc! ¿Oyes? Ya estoy clavando lo que has traído.'],['lia','¡Mira la maqueta! Ha crecido un poquito.'],['rufo','Poquito a poco se hace un pueblo entero.']],
  mucho:[['rufo','¡Madre mía! Con esto tengo madera para una semana.']],
  casi:[['lia','¡Ya casi está! Me muero de ganas de verlo terminado.'],['rufo','Me quedan los últimos clavos. ¿Quién pondrá el último botón?']],
  sinBotones:[['rufo','¡No pasa nada! Los botones se ganan en el telar, la panadería y la biblioteca. La obra te espera aquí.']],
  plano:[['lia','¡{n}! Viendo lo mucho que has aprendido se me ha ocurrido algo. Mira la pared: ¡plano nuevo!'],['rufo','¿Y eso qué es? ¡Aún no sé ni por dónde empezar! Habrá que juntar botones.']],
  hecha:[['rufo','¡Último clavo! ¡Terminado!'],['lia','Lo habéis construido entre las dos. Id a verlo: lleva vuestros nombres.']],
  navidad:[['lia','Rufo dice que no tiene frío, pero lleva tres bufandas.'],['rufo','¿Sabías que los castores no hibernamos? Pasamos el invierno en casa, con la despensa llena.']],
  noche:[['lia','¡Uy, qué tarde! Rufo ya está bostezando, pero yo sigo dibujando.']],
  ausente:[['rufo','¡Cuánto tiempo! Te he guardado un sitio en el banco.']],
  hermana:[['lia','¡{h} ha pasado hoy por aquí! Entre las dos vais muy bien.']],
  lia:['Un plano es como una receta: dice qué va dónde antes de empezar. ¡Igual que tus tarjetas del telar!',
    'Antes de construir algo de verdad, hago una maqueta pequeñita. Si algo sale mal en la maqueta, lo arreglo sin gastar mucha madera.',
    'Si cada día ponéis unos pocos botones, la obra crece sin que os quedéis sin nada para la tienda.',
    'Cuando un plano no me sale, lo dejo y vuelvo otro día. Muchas veces la idea llega sola.',
    'Los triángulos son las figuras más fuertes. Por eso los puentes y las grúas están llenos de ellos. ¡Fíjate cuando veas uno!',
    '¿Sabes por qué los planos son azules? Antes se copiaban con un papel especial que se volvía azul con la luz del sol y dejaba las líneas en blanco.',
    'Mis primas, las nutrias marinas, duermen flotando y se dan la mano para que la corriente no las separe.',
    'Las nutrias marinas guardan su piedra favorita en un bolsillo de piel que tienen bajo el brazo, y la usan para abrir conchas. Yo guardo mi lápiz favorito.',
    'La Gran Pirámide de Egipto fue el edificio más alto del mundo durante casi 4.000 años. ¡Eso sí que es un buen plano!',
    'El acueducto de Segovia tiene unos 2.000 años y sus piedras se sostienen sin nada que las pegue: solo bien colocadas, empujándose unas a otras.',
    'La torre Eiffel se construyó para una feria y casi la desmontan a los 20 años. Hoy es uno de los monumentos más visitados del mundo.'],
  rufo:['Los carpinteros tenemos un refrán: «mide dos veces y corta una». Pensar antes de hacer ahorra mucha madera.',
    'Si te equivocas, no pasa nada: se desclava y se vuelve a clavar. ¡Yo me equivoco todos los días!',
    'Un buen equipo no es el que lo hace todo igual, sino el que se reparte el trabajo. Lía piensa, yo serro.',
    'Las obras grandes se hacen de tabla en tabla. Si miras solo el final, parece imposible; si miras la tabla de hoy, es fácil.',
    'Mis dientes son naranjas porque tienen hierro, y nunca dejan de crecer. Por eso tengo que roer madera: ¡si no, me llegarían al suelo!',
    'Cuando un castor ve un peligro, golpea el agua con la cola: ¡PLAF! Y todos los castores de alrededor se esconden.',
    'La entrada de mi madriguera está debajo del agua. Así ningún zorro puede entrar.',
    'En Canadá hay una presa de castores tan larga que se ve desde el espacio. ¡Mide casi un kilómetro!',
    'Los castores podemos aguantar bajo el agua unos quince minutos sin respirar.',
    'Mi casco me lo regaló Lía el día que se me cayó un tronco en la cabeza. Desde entonces no me lo quito ni para dormir.']
};
const OB_CARA={lia:'🦦',rufo:'🦫'};
const OB={sel:null,habla:'lia'};
function obDatos(p){ p.obras=p.obras||{a:{}}; const o=p.obras; o.a=o.a||{}; o.vistos=o.vistos||{lia:[],rufo:[]}; o.planos=o.planos||[]; return o; }
function obTxt(s,p){ const h=DB.profiles.find(q=>q&&p&&q.id!==p.id); return s.replace('{n}',p?p.name:'').replace('{h}',h?h.name:'tu hermana'); }
function obUno(lista){ return lista[Math.floor(Math.random()*lista.length)]; }
async function obCharla(lineas,p,html){ // una conversación: un bocadillo por línea
  for(let i=0;i<lineas.length;i++){ const [k,t]=lineas[i];
    await say({face:OB_CARA[k],name:NPCS[k].n,text:obTxt(t,p),html:i===lineas.length-1&&html?html:'',buttons:[{t:i<lineas.length-1?'▶':'¡Vale!',cls:'primary'}]}); } }
function obProg(o){ return Math.min(1,obraTotal(o.id)/o.precio); }
function obEnMarcha(){ return obrasVisibles().filter(o=>!obraHecha(o)); }
function obBanco(p){ // la obra que está en el banco
  const vis=obrasVisibles(); if(!vis.length) return null; const d=p?obDatos(p):{};
  return vis.find(o=>o.id===OB.sel)||vis.find(o=>o.id===d.sel&&!obraHecha(o))||vis.find(o=>o.id===d.ult&&!obraHecha(o))||obEnMarcha().sort((x,y)=>obProg(y)-obProg(x))[0]||vis[vis.length-1]; }

/* ---------- dibujos: boceto, maqueta y miniatura con la misma forma ---------- */
function obTrazo(c,f){ c.beginPath(); if(f.t==='r') c.rect(f.x,f.y,f.w,f.h); else if(f.t==='c') c.arc(f.x,f.y,f.r,0,Math.PI*2); else { f.p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); } }
function obForma(o){ return (o&&o.forma)||[{t:'r',x:-30,y:-40,w:60,h:40,c:'#e9c48f'},{t:'p',p:[[-38,-38],[0,-62],[38,-38]],c:'#e4574f'}]; }
function obBoceto(c,x,y,w,h,o,rot,nombre){
  c.save(); c.translate(x,y); c.rotate(rot||0);
  roundRect(c,-w/2,-h/2,w,h,3); c.fillStyle='#3d6fc4'; c.fill(); ol(c,2.2);
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=0.8;
  for(let gx=-w/2+6;gx<w/2;gx+=8){ c.beginPath(); c.moveTo(gx,-h/2+3); c.lineTo(gx,h/2-3); c.stroke(); }
  for(let gy=-h/2+6;gy<h/2;gy+=8){ c.beginPath(); c.moveTo(-w/2+3,gy); c.lineTo(w/2-3,gy); c.stroke(); }
  const fs=nombre?Math.max(10,h*0.12):0, mb=nombre?fs+14:6, s=Math.min((w-12)/100,(h-mb-10)/80);
  c.save(); c.translate(0,h/2-mb); c.scale(s,s); c.strokeStyle='#fff'; c.lineWidth=1.6/s; c.lineJoin='round';
  obForma(o).forEach(f=>{ obTrazo(c,f); c.stroke(); });
  c.setLineDash([3/s,3/s]); c.lineWidth=1/s; c.beginPath(); c.moveTo(-46,6); c.lineTo(46,6); c.stroke(); c.setLineDash([]); c.restore();
  if(nombre){ c.fillStyle='#fff'; c.font=`400 ${fs}px "Patrick Hand",cursive`; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText(nombre,0,h/2-7); }
  c.fillStyle='#e4574f'; c.beginPath(); c.arc(0,-h/2+2,3.5,0,Math.PI*2); c.fill(); c.restore();
}
function obMaqueta(c,x,y,s,o,prog){
  c.save(); c.translate(x,y); c.scale(s,s);
  roundRect(c,-52,-2,104,8,3); c.fillStyle='#e9c48f'; c.fill(); ol(c,2/s);
  c.save(); c.globalAlpha=0.35; c.strokeStyle='#3d6fc4'; c.lineWidth=1.2/s; c.setLineDash([3/s,3/s]); obForma(o).forEach(f=>{ obTrazo(c,f); c.stroke(); }); c.restore();
  c.save(); c.beginPath(); c.rect(-60,-82*prog,120,82*prog+2); c.clip();
  obForma(o).forEach(f=>{ obTrazo(c,f); c.fillStyle=f.c; c.fill(); c.strokeStyle=OUT; c.lineWidth=2/s; c.stroke(); }); c.restore();
  if(prog<1){ c.strokeStyle='#e0a030'; c.lineWidth=2/s; for(const xx of [-46,46]){ c.beginPath(); c.moveTo(xx,0); c.lineTo(xx,-74); c.stroke(); } for(let yy=-14;yy>-76;yy-=18){ c.beginPath(); c.moveTo(-46,yy); c.lineTo(46,yy); c.stroke(); } }
  c.restore();
}
function obMiniPlano(o){ const cv=document.createElement('canvas'); cv.width=180; cv.height=140; cv.className='ob-mini';
  const c=cv.getContext('2d'), pinta=()=>{ c.setTransform(2,0,0,2,0,0); c.clearRect(0,0,90,70); obBoceto(c,45,35,84,64,o,0); }; pinta();
  if(document.fonts&&document.fonts.load) document.fonts.load('20px "Patrick Hand"').then(pinta).catch(()=>{}); return cv; }
function obPlanoGrande(o){ const cv=document.createElement('canvas'); cv.width=760; cv.height=540; cv.className='ob-grande';
  const c=cv.getContext('2d'), pinta=()=>{ c.setTransform(2,0,0,2,0,0); c.clearRect(0,0,380,270); obBoceto(c,190,135,360,256,o,-0.02,o.n); }; pinta();
  if(document.fonts&&document.fonts.load) document.fonts.load('30px "Patrick Hand"').then(pinta).catch(()=>{}); return cv; }

/* ---------- la escena (RECINTOS.obras) ---------- */
function fondoObras(c,t,capa){
  if(capa==='fondo'){
    for(let y=0,i=0;y<330;y+=26,i++){ roundRect(c,-20,y,ESC_W+40,26,13); c.fillStyle=i%2?'#c9955f':'#b98552'; c.fill(); c.strokeStyle='#6b4426'; c.lineWidth=1.6; c.stroke(); }
    roundRect(c,18,30,140,104,14); c.fillStyle='#8a5a36'; c.fill(); ol(c,3); // ventana con el río y la rueda
    c.save(); roundRect(c,28,40,120,84,8); c.clip(); const nt=nightLevel()>0.5;
    c.fillStyle=nt?'#2c3566':'#bfe3f7'; c.fillRect(28,40,120,84); c.fillStyle=nt?'#3f6a3a':'#7fc06a'; c.fillRect(28,86,120,40); c.fillStyle=nt?'#2f5f8a':'#5aa9e6'; c.fillRect(28,98,120,30);
    c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2; for(let k=0;k<3;k++){ const x=30+((t*25+k*45)%110); c.beginPath(); c.moveTo(x,108+k*5); c.lineTo(x+12,108+k*5); c.stroke(); }
    c.save(); c.translate(140,98); c.rotate(t*0.9); c.strokeStyle='#9a6338'; c.lineWidth=5; c.beginPath(); c.arc(0,0,34,0,Math.PI*2); c.stroke();
    for(let k=0;k<8;k++){ c.save(); c.rotate(k*Math.PI/4); c.fillStyle='#a8743f'; c.fillRect(-3,22,6,16); c.restore(); } for(let k=0;k<4;k++){ c.save(); c.rotate(k*Math.PI/4); c.fillStyle='#c98f5a'; c.fillRect(-32,-2,64,4); c.restore(); } c.restore();
    c.restore(); c.strokeStyle='#8a5a36'; c.lineWidth=5; c.beginPath(); c.moveTo(88,40); c.lineTo(88,124); c.stroke();
    roundRect(c,205,6,190,36,10); c.fillStyle='#e9c48f'; c.fill(); ol(c,2.6);
    c.fillStyle=OUT; c.font='700 20px "Baloo 2",sans-serif'; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillText('Taller de obras',300,31);
    // planos en la pared: uno por obra y uno tapado por cada plano que falta (como mucho 4)
    const vis=obrasVisibles(), falta=OBRAS.filter(o=>obraAhora(o)&&!obraPlano(o)).length;
    const pared=vis.slice(-4).map(o=>['o',o]).concat(Array(Math.min(falta,Math.max(0,4-Math.min(4,vis.length)))).fill(['?']));
    if(!pared.length) pared.push(['?']);
    const x0=300-(pared.length-1)*31;
    pared.forEach(([k,o],i)=>{ const x=x0+i*62, y=82+(i%2?-4:3), r=[-0.06,0.04,-0.03,0.05][i%4];
      if(k==='o') obBoceto(c,x,y,52,44,o,r);
      else { c.save(); c.translate(x,y); c.rotate(r); roundRect(c,-26,-22,52,44,6); c.fillStyle='#e8dcc4'; c.fill(); ol(c,2.2);
        c.strokeStyle='rgba(120,90,60,.35)'; c.lineWidth=1.4; for(let kx=-18;kx<26;kx+=11){ c.beginPath(); c.moveTo(kx,-20); c.quadraticCurveTo(kx+4,0,kx-2,20); c.stroke(); }
        c.fillStyle='#8a5a36'; c.font='800 24px "Baloo 2",sans-serif'; c.textAlign='center'; c.fillText('?',0,9); c.fillStyle='#e4574f'; c.beginPath(); c.arc(0,-20,3.5,0,Math.PI*2); c.fill(); c.restore(); } });
    // estantería: las demás obras (en marcha primero; las terminadas, con estrella)
    roundRect(c,436,36,148,206,8); c.fillStyle='#8a5a36'; c.fill(); ol(c,3);
    for(const yy of [130,226]){ roundRect(c,442,yy,136,8,3); c.fillStyle='#6d4426'; c.fill(); }
    const banco=obBanco(P()), otras=vis.filter(o=>o!==banco).sort((x,y)=>obraHecha(x)-obraHecha(y));
    otras.slice(0,4).forEach((o,i)=>{ const x=476+(i%2)*68, y=i<2?130:226, h=obraHecha(o); obMaqueta(c,x,y,0.55,o,obProg(o));
      roundRect(c,x-20,y-62,40,15,7); c.fillStyle=h?'#f4c430':'#fffaf1'; c.fill(); ol(c,1.6);
      c.fillStyle=OUT; c.font='700 11px "Baloo 2",sans-serif'; c.textAlign='center'; c.fillText(h?'⭐ hecho':Math.round(obProg(o)*100)+'%',x,y-51); });
    for(let i=Math.min(4,otras.length);i<4;i++){ const x=476+(i%2)*68, y=i<2?130:226; // huecos libres: cosas del taller
      if(i===0||i===3){ [['#e4574f',-12],['#4a8fdc',12]].forEach(([col,dx])=>{ roundRect(c,x+dx-10,y-24,20,24,4); c.fillStyle='#d5dbe0'; c.fill(); ol(c,1.8); c.fillStyle=col; c.fillRect(x+dx-10,y-24,20,7); c.strokeStyle=OUT; c.lineWidth=1.2; c.strokeRect(x+dx-10,y-24,20,7); }); }
      else if(i===1){ for(let k=0;k<3;k++){ roundRect(c,x-24,y-9-k*9,48,9,4.5); c.fillStyle=k%2?'#5b86d4':'#3d6fc4'; c.fill(); ol(c,1.6); c.beginPath(); c.ellipse(x+24,y-4.5-k*9,3,4.5,0,0,Math.PI*2); c.fillStyle='#e8eefc'; c.fill(); ol(c,1.2); } }
      else { roundRect(c,x-20,y-18,40,18,3); c.fillStyle='#c98f5a'; c.fill(); ol(c,1.8); c.fillStyle=OUT; c.font='700 10px "Baloo 2",sans-serif'; c.textAlign='center'; c.fillText('CLAVOS',x,y-6); } }
    for(let k=0;k<10;k++){ const ph=(t*0.12+k/10)%1, x=120+seeded(k+40)*300+Math.sin(t+k)*10; c.fillStyle=`rgba(255,240,200,${0.7*Math.sin(ph*Math.PI)})`; c.beginPath(); c.arc(x,320-ph*200,2,0,Math.PI*2); c.fill(); }
    c.textAlign='left'; return;
  }
  roundRect(c,80,258,440,86,12); c.fillStyle='#a8743f'; c.fill(); ol(c,3); // banco de carpintero
  for(let x=96;x<510;x+=36){ c.strokeStyle='rgba(90,55,25,.3)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(x,262); c.lineTo(x,340); c.stroke(); }
  roundRect(c,66,240,468,26,8); c.fillStyle='#d6a66e'; c.fill(); ol(c,3);
  const o=obBanco(P());
  if(o){ obBoceto(c,140,222,96,44,o,0); obMaqueta(c,300,242,1.25,o,obProg(o)); }
  else { roundRect(c,250,226,100,14,4); c.fillStyle='#e9c48f'; c.fill(); ol(c,2); }
  roundRect(c,488,226,34,18,4); c.fillStyle='#8a9096'; c.fill(); ol(c,2); c.fillStyle='#6b7075'; c.fillRect(498,214,14,12);
  c.textAlign='left';
}
RECINTOS.obras={npc:'lia',npcs:[['lia',150,252],['rufo',410,266]],sc:2.3,nombre:()=>NPCS[OB.habla].n,pared:'#c9955f',dibujo:fondoObras};

/* ---------- la pantalla ---------- */
function obPanel(){
  const p=P(), ver=VISIT||REMOTO||!p, box=$('#ob-opc'); if(!box) return; box.innerHTML='';
  const ch=$('#ob-coins'); ch.textContent=p&&!ver?'🔘 '+p.coins:''; ch.style.display=p&&!ver?'':'none';
  const vis=obrasVisibles(), marcha=vis.filter(o=>!obraHecha(o)), hechas=vis.filter(o=>obraHecha(o)), banco=obBanco(p);
  box.append(el('div','wsec','🏗️ En obras'+(marcha.length>1?' <span class="counter">· toca una para ponerla en el banco</span>':'')));
  if(!marcha.length) box.append(el('div','ecard',`<div class="counter">${vis.length?'¡Todo lo de los planos está construido!':'Todavía no hay ninguna obra.'} Lía está dibujando ideas nuevas.</div>`));
  marcha.forEach(o=>{
    const d=el('div','ecard ob-card'+(o===banco?' sel':'')), top=el('div','ob-top'); top.append(obMiniPlano(o));
    const partes=o.solo?(p?'Para tu corral · la pagas tú':''):DB.profiles.filter(Boolean).map(q=>`${esc(q.name)} ${obraAport(q,o.id)}`).join(' · ');
    top.append(el('div','ob-info',`<div class="ob-nom">${o.e} ${esc(o.n)}</div>${o===banco?'<div class="counter">🔨 En el banco de Rufo</div>':''}<div class="pbar" style="height:14px;margin-top:4px"><i style="width:${Math.round(obProg(o)*100)}%"></i></div><div class="counter">🔘 ${Math.min(o.precio,obraTotal(o.id))} de ${o.precio} · ${partes}</div>${o.txt?`<div class="counter">${esc(o.txt)}</div>`:''}`));
    d.append(top);
    if(o===banco&&!ver){ const b=el('div','ob-btns'), falta=o.precio-obraTotal(o.id);
      [[10,'Poner 10','green'],[50,'Poner 50','green'],[falta,'Lo que falta','primary']].forEach(([n,t,cls])=>{ const x=el('button','btn '+cls,t); x.onclick=e=>{ e.stopPropagation(); obAporta(o,n); }; b.append(x); });
      d.append(b); }
    if(o!==banco) d.onclick=()=>{ OB.sel=o.id; if(p&&!ver){ obDatos(p).sel=o.id; saveQuiet(); } beep(620,0.05); obHabla('rufo','¡Marchando! Saco la maqueta de «'+o.n+'» al banco.'); obPanel(); };
    box.append(d); });
  const falta=OBRAS.filter(o=>obraAhora(o)&&!obraPlano(o)).length;
  box.append(el('div','wsec','📐 Planos de Lía'));
  box.append(el('div','ecard',`<div style="font-size:30px;letter-spacing:6px">${'📜'.repeat(Math.min(3,vis.length))}${'❓'.repeat(Math.max(1,Math.min(3,falta)))}</div><div class="counter">Lía está dibujando planos nuevos. Cuando subáis de nivel en el telar, la panadería o la biblioteca, puede aparecer uno. ¡Es sorpresa!</div>`));
  if(!ver) enchufe('taller',box,p); // p. ej. las sorpresas de la granja
  box.append(el('div','wsec','🏡 Construido entre las dos'));
  if(!hechas.length) box.append(el('div','ecard',`<div class="counter">Todavía nada.${marcha[0]?' ¡Ánimo con «'+esc(marcha[0].n)+'»!':''}</div>`));
  hechas.forEach(o=>{ const d=el('div','ecard ob-card'), top=el('div','ob-top'); top.append(obMiniPlano(o)); top.append(el('div','ob-info',`<div class="ob-nom">${o.e} ${esc(o.n)} ⭐</div>${o.donde?`<div class="counter">${esc(o.donde)}</div>`:''}`)); d.append(top); box.append(d); });
  const bb=el('div','ob-btns');
  [['💬 Hablar con Lía',()=>obComenta('lia')],['💬 Hablar con Rufo',()=>obComenta('rufo')],['❓ ¿Cómo funciona?',()=>obCharla(OB_TXT.como,p)]].forEach(([t,f])=>{ const x=el('button','btn',t); x.onclick=f; bb.append(x); });
  box.append(bb);
}
function obHabla(k,txt){ OB.habla=k; const b=$('#ob-esc .esc-boca'); if(!b) return; b.querySelector('.esc-nom').textContent=NPCS[k].n; b.querySelector('.esc-txt').textContent=txt; const sp=b.querySelector('.speak'); if(sp) sp.onclick=()=>speakNow(txt); }
async function obComenta(k){ // un comentario sin repetir hasta haberlos visto todos
  const p=P(), lista=OB_TXT[k], d=p&&!VISIT&&!REMOTO?obDatos(p):null, vistos=d?d.vistos[k]:[];
  let libres=lista.map((x,i)=>i).filter(i=>!vistos.includes(i)); if(!libres.length){ if(d) d.vistos[k]=[]; libres=lista.map((x,i)=>i); }
  const i=obUno(libres); if(d){ d.vistos[k].push(i); saveQuiet(); }
  obHabla(k,lista[i]); await say({face:OB_CARA[k],name:NPCS[k].n,text:lista[i]});
}
async function obAporta(o,want){
  const p=P(); if(!o||!p||VISIT||REMOTO) return;
  const falta=o.precio-obraTotal(o.id); if(falta<=0) return obPanel();
  const give=Math.min(want,p.coins,falta);
  if(give<=0){ const [k,t]=OB_TXT.sinBotones[0]; obHabla(k,t); return say({face:OB_CARA[k],name:NPCS[k].n,text:t}); }
  const d=obDatos(p); d.a[o.id]=(d.a[o.id]||0)+give; d.ult=o.id; d.sel=o.id; if(!o.solo) d.hoy={dia:today(),n:((d.hoy&&d.hoy.dia===today())?d.hoy.n:0)+give};
  p.coins-=give; addNews(p,'🪵',`ha puesto ${give} botones para «${o.n}»`);
  const hecha=obraHecha(o); if(hecha) addNews(p,o.e,o.solo?`ha terminado «${o.n}» para su corral`:`¡«${o.n}» está terminado! Lo habéis construido entre las dos`);
  save(`Aportó ${give} botones para ${o.n}`); updateHUD(); sfxBuy(); obPanel();
  if(hecha){ fanfare(); OB.sel=null; d.sel=null; obPanel(); await obCharla(OB_TXT.hecha,p,`<div class="reward"><div style="font-size:60px">${o.e}</div><div style="font-size:26px;font-weight:800">¡${esc(o.n)} terminado!</div>${o.donde?`<div class="counter">${esc(o.donde)}</div>`:''}</div>`); return; }
  const r=obProg(o)>=0.8?OB_TXT.casi:give>=50?OB_TXT.mucho:OB_TXT.aporta, [k,t]=obUno(r); obHabla(k,obTxt(t,p)); toast(`🪵 +${give} · van ${obraTotal(o.id)} de ${o.precio}`);
}
async function openTaller(selId){
  const p=P(), ver=VISIT||REMOTO||!p; OB.sel=selId||null;
  let txt=p&&!ver?`${saludoHora()}, ${p.name}! ¿Qué construimos hoy?`:'¡Hola! Aquí dibujamos y construimos los edificios nuevos del pueblo.', quien='lia';
  if(p&&!ver){ const d=obDatos(p), extra=[];
    if(paqActivo(NAV)) extra.push(...OB_TXT.navidad); if(nightLevel()>0.5) extra.push(...OB_TXT.noche);
    if(d.dia&&diasEntre(d.dia,today())>=4) extra.push(...OB_TXT.ausente);
    if(DB.profiles.some(q=>q&&q.id!==p.id&&q.obras&&q.obras.hoy&&q.obras.hoy.dia===today())) extra.push(...OB_TXT.hermana);
    if(extra.length&&Math.random()<0.5){ [quien,txt]=obUno(extra); txt=obTxt(txt,p); }
    d.dia=today(); saveQuiet(); }
  OB.habla=quien; show('obras'); obPanel(); lugarEscena('obras',$('#ob-esc'),txt);
  if(ver) return;
  const d=obDatos(p);
  if(!d.vista){ // primera visita: la charla y, al final, los planos que ya hay
    const ya=obrasVisibles(); d.vista=true; ya.forEach(o=>{ if(!d.planos.includes(o.id)) d.planos.push(o.id); }); saveQuiet();
    await obCharla(OB_TXT.intro.slice(0,-1),p); const [k,t]=OB_TXT.intro[OB_TXT.intro.length-1];
    await obConPlano({face:OB_CARA[k],name:NPCS[k].n,text:obTxt(t,p)},ya[0]); return; }
  for(const o of obrasVisibles()) if(!d.planos.includes(o.id)){ // planos que esta niña aún no ha visto
    d.planos.push(o.id); saveQuiet(); const pl=OB_TXT.plano;
    await obConPlano({face:OB_CARA[pl[0][0]],name:NPCS[pl[0][0]].n,text:obTxt(pl[0][1],p),buttons:[{t:'▶',cls:'primary'}]},o);
    await say({face:OB_CARA[pl[1][0]],name:NPCS[pl[1][0]].n,text:obTxt(pl[1][1],p)}); obPanel(); }
}
function obConPlano(opc,o){ // un bocadillo con el plano grande debajo (say pinta el diálogo al momento)
  const pr=say(Object.assign({html:o?'<div class="ob-plano"></div>':''},opc)); const h=document.querySelector('#dlgbox .ob-plano'); if(h&&o) h.append(obPlanoGrande(o)); return pr; }

function diasEntre(a,b){ return Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5); }
