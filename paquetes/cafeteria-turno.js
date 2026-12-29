"use strict";
/* =========================================================
   EL TURNO DEL DÍA (cafetería; ficha: guia/cafeteria.md)
   Una mesa al día en tres pasos: comanda (cafeteria-comanda.js) → obrador (cafeteria-obrador.js) → cuenta (cafeteria-cuenta.js).
   Todo sale de servir la misma mesa: lo que piden es lo que sale en el tique. El azar depende del día y de la niña, así que se puede salir y seguir luego.
   Guardado: cfD(p).t = {f:día, lv:turnos hechos antes, pl:plato, hu:1 (de su huerto), s:paso (0-3), n:preguntas, ok:bien a la primera, pg:1 (cobrado), re:'casa'|vecino};
     tn: turnos hechos; h:[{f,pl,n,ok}] (últimos 30); tarta:{k,f} (la que se llevó a casa: se ve tres días).
   Premio: 5 botones (2 más si el plato lleva algo de su huerto) y un sello.
   ========================================================= */
const CF_NOM={nube:'Nube',rosa:'Rosa',tomas:'Tomás',coco:'Coco',lia:'Lía',rufo:'Rufo',bellota:'Bellota',roque:'Roque'};
/* la carta: p = precio en céntimos (Berta); r = precio redondo en euros (Cintia) */
const CF_CARTA={ batidoP:{n:'Batido de plátano',u:'un batido de plátano',e:'🍌',p:250,r:3,b:1,leche:1,fruta:1}, batidoF:{n:'Batido de fresa',u:'un batido de fresa',e:'🍓',p:250,r:3,b:1,leche:1,fruta:1}, zumo:{n:'Zumo de naranja',u:'un zumo de naranja',e:'🧃',p:180,r:2,b:1,fruta:1}, choco:{n:'Chocolate caliente',u:'un chocolate caliente',e:'☕',p:220,r:2,b:1,leche:1},
  tostada:{n:'Tostada',u:'una tostada',e:'🍞',p:160,r:2}, galleta:{n:'Plato de galletas',u:'un plato de galletas',e:'🍪',p:120,r:1}, magdalena:{n:'Magdalena',u:'una magdalena',e:'🧁',p:140,r:1}, hoy:{n:'Trozo de lo de hoy',u:'un trozo de lo de hoy',e:'🍰',p:320,r:4} };
const CF_BEBE=['batidoP','batidoF','zumo','choco'], CF_COME=['tostada','galleta','magdalena','hoy'];
/* los platos: hu = cultivo del huerto; i = ingredientes para cada dos personas */
const CF_PLATO={ zanahoria:{hu:1,n:'Tarta de zanahoria',i:[['harina','g',100],['leche','ml',50],['huevos','',1]]}, calabaza:{hu:1,n:'Bizcocho de calabaza',i:[['harina','g',120],['leche','ml',40],['huevos','',1]]}, fresa:{hu:1,n:'Tarta de fresas',i:[['harina','g',100],['nata','ml',60],['huevos','',1]]},
  tomate:{hu:1,n:'Tarta salada de tomate',i:[['queso','g',60],['nata','ml',50],['huevos','',2]]}, maiz:{hu:1,n:'Pan de maíz',i:[['harina','g',120],['leche','ml',60],['huevos','',1]]}, lechuga:{hu:1,n:'Empanada verde',i:[['harina','g',100],['caldo','ml',40],['huevos','',1]]},
  col:{hu:1,n:'Empanada de col',i:[['harina','g',100],['caldo','ml',50],['huevos','',1]]}, haba:{hu:1,n:'Tortilla de habas',i:[['queso','g',40],['leche','ml',30],['huevos','',2]]},
  limon:{n:'Tarta de limón',i:[['harina','g',100],['nata','ml',50],['huevos','',1]]}, chocolate:{n:'Tarta de chocolate',i:[['harina','g',80],['leche','ml',60],['huevos','',1]]}, yogur:{n:'Bizcocho de yogur',i:[['harina','g',120],['leche','ml',50],['huevos','',1]]}, manzana:{n:'Tarta de manzana',i:[['harina','g',100],['leche','ml',40],['huevos','',1]]} };
const CF_DESPENSA=['limon','chocolate','yogur','manzana'];
const CFT={on:false,run:0,figs:[]};
const cfPlatoU=k=>(CF_PLATO[k].n[0].toLowerCase()+CF_PLATO[k].n.slice(1)), cfUn=k=>(/^(Tarta|Empanada|Tortilla)/.test(CF_PLATO[k].n)?'una ':'un ')+cfPlatoU(k);
const cfEur=c=>(c/100).toFixed(2).replace('.',',')+' €';
function cfNombre(k,T){ return k==='hoy'?'Trozo de '+cfPlatoU(T.pl):CF_CARTA[k].n; }
function cfUno(k,T){ return k==='hoy'?'un trozo de '+cfPlatoU(T.pl):CF_CARTA[k].u; }
function cfFoto(k,T,h=70){ const q=k==='hoy'?T.pl:k, i=el('img','cf-foto'); i.alt=''; i.draggable=false; i.style.height=h+'px'; i.src=`${MQ.dir}cf_p_${q}.webp`; i.onerror=()=>{ const s=el('span','cf-foto',(CF_CARTA[q]||CF_CARTA.hoy).e); s.style.fontSize=Math.round(h*.7)+'px'; i.replaceWith(s); }; return i; }
function cfPeque(p){ return p.age<=7; }
/* el turno de hoy, si ya lo ha empezado */
function cfT(p){ const T=cfL(p).t; return T&&T.f===today()?T:null; }
function cfHecho(p){ const T=cfT(p); return !!(T&&T.pg); }
/* los cultivos de su cesta con los que se puede cocinar */
function cfCesta(p){ const H=huLee(p); return H?Object.keys(H.cesta||{}).filter(k=>H.cesta[k]>0&&CF_PLATO[k]&&HU_CULT[k]):[]; }

/* ---------- ir de paso en paso ---------- */
async function cfTurno(){ const p=P(); if(!p||VISIT) return; const U=NPCS.ulises, dice=(t,b)=>{ npcVoice('ulises'); return say({face:U.e,name:U.n,text:t,buttons:b||[{t:'¡Vamos!',cls:'primary'}]}); }, peq=cfPeque(p);
  let T=cfT(p); if(T&&T.pg){ if(!T.re) return cfReparto(p,T); await dice(peq?'¡Hoy ya has trabajado! Vuelve mañana.':'Por hoy ya está todo servido, grumete. Mañana habrá otra mesa esperando.',[{t:'¡Hasta mañana!',cls:'primary'}]); return; }
  if(!T){ const R=rng(p.id+'|caf|'+today()), hu=shuffle(cfCesta(p).slice(),R).slice(0,2), pl=shuffle(CF_DESPENSA.slice(),R), op=[...hu,...pl.slice(0,hu.length?1:2)], tn=cfL(p).tn||0;
    const r=await dice(!tn?(peq?'¿Me ayudas con una mesa? Primero apuntas, luego cocinas y al final cobras. ¿Qué preparamos hoy?':'Cada día te guardo una mesa: tomas nota, cocinas y cobras. Lo primero, ¿qué preparamos hoy?'):hu.length?(peq?'¿Qué preparamos hoy? ¡Has traído cosas del huerto!':'¿Qué preparamos hoy? Veo que traes cosas del huerto. Lo de tu cesta sabe mejor… y da 2 botones más.'):'¿Qué preparamos hoy?',
      [...op.map(k=>({t:(CF_PLATO[k].hu?HU_CULT[k].e+' ':'')+CF_PLATO[k].n,cls:CF_PLATO[k].hu?'green':''})),{t:'Luego'}]); if(r>=op.length) return;
    T={f:today(),lv:tn,pl:op[r],s:0,n:0,ok:0}; if(CF_PLATO[op[r]].hu) T.hu=1; cfD(p).t=T; save('Empezó un turno en la cafetería'); }
  const run=++CFT.run, vivo=()=>CFT.run===run&&curScreen==='cafe'; cfAbre(); const M=cfMesa(p,T);
  const PASOS=[cfComanda,cfObrador,cfCuenta]; while(T.s<3){ cfPasos(T.s); const box=$('#cft-c'); box.innerHTML=''; box.scrollTop=0; CFT.figs=[]; const r=await PASOS[T.s](p,T,M,box,vivo); if(!vivo()) return; T.n+=r.n; T.ok+=r.ok; T.s++; save(); }
  if(!T.pg) cfCobra(p,T); cfCierra(); await cfReparto(p,T); }
/* el premio: una sola vez */
function cfCobra(p,T){ if(VISIT||T.pg) return; const d=cfD(p); let b=5; if(T.hu){ const H=huLee(p); if(H&&H.cesta&&H.cesta[T.pl]>0){ b+=2; if(!--H.cesta[T.pl]) delete H.cesta[T.pl]; } else delete T.hu; } T.pg=1; T.b=b; d.tn=(d.tn||0)+1; d.sel++; p.coins+=b; p.counters.earned+=b; d.h=(d.h||[]).concat([{f:T.f,pl:T.pl,n:T.n,ok:T.ok}]).slice(-30); logAct(p,'cf',T.n,T.ok); save('Terminó el turno de la cafetería'); updateHUD(); }
/* la tarta es suya: se regala o se lleva a casa */
async function cfReparto(p,T){ if(T.re||!T.pg) return; const sel=cfL(p).sel||0, caja=el('div','cft-fin'), it=el('div','cft-pre'); caja.append(cfFoto('hoy',T,150)); it.append(el('b','',esc(CF_PLATO[T.pl].n)),el('div','',`🔘 ${T.b} botones${T.b>5?' <small>(2 por traerlo de tu huerto)</small>':''}`)); const F=el('div','cf-sel'); const u=sel%CF_SELLOS||(sel?CF_SELLOS:0); for(let i=0;i<CF_SELLOS;i++) F.append(el('span',i<u?'si':'',i<u?'⚓':'')); it.append(F,el('small','',sel>=CF_SELLOS?`¡Tienes sellos para ${sel>=2*CF_SELLOS?Math.floor(sel/CF_SELLOS)+' discos':'un disco'}! Ve a la máquina.`:`${CF_SELLOS-sel===1?'Te falta 1 sello':'Te faltan '+(CF_SELLOS-sel)+' sellos'} para un disco.`)); caja.append(it);
  fanfare(); const pr=say({face:NPCS.ulises.e,name:'¡Mesa servida!',speak:false,html:'<div id="cft-fin"></div><div class="dlgtext">Ha sobrado y es para ti. ¿Qué haces?</div>',buttons:[{t:'🎁 Regalarlo',cls:'blue'},{t:'🏠 Llevármelo a casa',cls:'green'}]}); $('#cft-fin').append(caja); const r=await pr;
  if(r===1){ T.re='casa'; cfD(p).tarta={k:T.pl,f:today()}; save(); toast('🏠 Lo tienes en tu casa. ¡Durará tres días!'); return; }
  const G=Object.values(cfHoy()), q=await say({face:NPCS.ulises.e,name:NPCS.ulises.n,text:'¿A quién se lo damos?',buttons:G.map(k=>({t:CF_NOM[k]}))}), k=G[q], gr=CF_GRACIAS[(dayNum(today())+q)%CF_GRACIAS.length]; T.re=k; addNews(p,'🎁',`ha regalado ${cfUn(T.pl)} a ${CF_NOM[k]}. «${gr}»`); save(); npcVoice(k); await say({face:NPCS[k].e,name:NPCS[k].n,text:gr,buttons:[{t:'¡De nada!',cls:'primary'}]}); }
const CF_GRACIAS=['¡Está riquísimo! No he dejado ni las migas.','¡Qué sorpresa! Lo he compartido con todo el bulevar.','¡Gracias! Hacía mucho que nadie cocinaba para mí.','¡Mmm! ¿Me darás la receta?','¡Qué detalle! Hoy ha sido un día estupendo.'];

/* ---------- la pantalla del turno (encima de la sala) ---------- */
function cfAbre(){ CFT.on=true; $('#cafe-sala').style.display='none'; let t=$('#cf-turno'); if(!t){ t=el('div','','<div id="cft-p"></div><div id="cft-c" class="scroll"></div>'); t.id='cf-turno'; $('#scr-cafe').append(t); } t.style.display='flex'; cfAnima(); }
function cfCierra(){ CFT.on=false; CFT.figs=[]; const t=$('#cf-turno'); if(t){ t.style.display='none'; $('#cft-c').innerHTML=''; } $('#cafe-sala').style.display=''; }
function cfPasos(s,L){ $('#cft-p').innerHTML=(L||['📝 Comanda','⚖️ Obrador','🧾 Cuenta']).map((t,i)=>`<span class="${i===s?'si':i<s?'ya':''}">${i<s?'✅ '+t.slice(t.indexOf(' ')+1):t}</span>`).join(''); }
/* figuras de los vecinos */
function cfFigura(k,h=120,w=120){ const cv=el('canvas','cf-fig'), d=Math.min(2,window.devicePixelRatio||1); cv.width=w*d; cv.height=h*d; cv.style.width=w+'px'; cv.style.height=h+'px'; CFT.figs.push({k,cv,c:cv.getContext('2d'),d,h,w,i:CFT.figs.length}); return cv; }
function cfAnima(){ if(CFT.raf) return; const f=()=>{ if(!CFT.on||curScreen!=='cafe'){ CFT.raf=0; return; } const t=performance.now()/1000; CFT.figs.forEach(g=>{ g.c.setTransform(g.d,0,0,g.d,0,0); g.c.clearRect(0,0,g.w,g.h); if(g.dib) g.dib(g.c,t); else drawNPCFig(g.c,g.k,g.w/2,g.h-7,{t:t+g.i*1.7,sc:g.h/74}); }); CFT.raf=setTimeout(()=>requestAnimationFrame(f),45); }; f(); }
/* una línea de aviso debajo de cada actividad */
function cfAviso(box,t,c){ let m=box.querySelector('.cft-av'); if(!m){ m=el('div','cft-av'); const q=box.querySelector('.cft-pie'); if(q) q.before(m); else box.append(m); } m.className='cft-av '+(c||''); m.textContent=t; if(t) m.scrollIntoView({block:'nearest',behavior:'smooth'}); }
/* espera un toque en un botón */
function cfBoton(t,c){ return el('button','btn '+(c||''),t); }
const cfPulsa=b=>new Promise(r=>{ b.onclick=()=>r(b); });
function cfTitulo(box,t,sub){ const h=el('div','cft-t'); h.append(el('b','',esc(t))); const s=el('button','speak','🔊'); s.onclick=()=>speakNow(t+'. '+(sub||'')); h.append(s); box.append(h); if(sub) box.append(el('div','cft-s',esc(sub))); speakAuto(t+'. '+(sub||'')); }

/* ---------- en casa: lo que se llevó, en una mesita, tres días ---------- */
function cfTarta(p){ const t=cfL(p).tarta; return t&&CF_PLATO[t.k]&&dayNum(today())-dayNum(t.f)<3&&dayNum(today())>=dayNum(t.f)?t:null; }
function cfHueco(R){ for(const q of [0,1,-1]){ const l=cvZona(q,()=>{ const m=suMapa(cvZR(R,q).suelo); for(let r=0;r<4;r++) for(let a=0;a<10;a++) if(m[r*10+a]<0||m[r*10+a]==null){ const s=suCentro(r,a,1); return {q,x:s.x+q*760,y:s.y,s:s.s}; } return null; }); if(l) return l; } return null; }
function cfTartaCasa(c,p,R){ const t=cfTarta(p), n=t&&'cf_p_'+t.k, a=n&&MQ.J&&MQ.J.img[n]; CFT.casa=null; if(!a) return null; const h=cfHueco(R), im=mqIm(n); if(!h||!im) return null; CFT.casa=h;
  return {y:h.y,d:()=>{ c.save(); c.translate(h.x,h.y); c.scale(h.s,h.s); c.fillStyle='rgba(60,35,15,.2)'; c.beginPath(); c.ellipse(0,-3,30,9,0,0,7); c.fill(); c.fillStyle='#9a6338'; c.fillRect(-3,-40,6,38); c.beginPath(); c.ellipse(0,-4,17,5,0,0,7); c.fill(); c.fillStyle='#b97a48'; c.beginPath(); c.ellipse(0,-39,33,11,0,0,7); c.fill(); c.fillStyle='#e9c48f'; c.beginPath(); c.ellipse(0,-43,33,11,0,0,7); c.fill(); const e=58/a.a[2]; c.imageSmoothingQuality='high'; c.drawImage(im,-29,-34-a.a[3]*e,a.a[2]*e,a.a[3]*e); c.restore(); }}; }
function cfTocaTarta(p,x,y){ const h=CFT.casa, t=cfTarta(p); if(!h||!t||Math.abs(x-h.x)>32*h.s||y>h.y||y<h.y-95*h.s) return false; beep(620,.06); const dias=3-(dayNum(today())-dayNum(t.f)); void say({face:'🍽️',name:CF_PLATO[t.k].n,text:`${GD.mine?'Lo cocinaste tú con Ulises':'Lo cocinó '+p.name+' con Ulises'}. ${dias>1?'Quedan trozos para '+dias+' días.':'¡Es el último trozo!'}`,buttons:[{t:'¡Mmm! Un trocito',cls:'primary'}]}); return true; }

/* ---------- papá y el informe ---------- */
function cfResumen(q){ const d=cfL(q), h=d.h||[]; if(!d.vista) return null; return {turnos:d.tn||0,sellos:d.sel||0,discos:Object.keys(d.disc||{}),tertulias:(d.teh||[]).map(x=>({id:x.id,titulo:(TERTULIAS.nueve.concat(TERTULIAS.seis).find(y=>y.id===x.id)||{}).tit||x.id,dia:x.f,preguntas:x.n,bienALaPrimera:x.ok})),especiales:(d.esh||[]).map(x=>({dia:x.f,tarta:x.K.nm,preguntas:x.n,bienALaPrimera:x.ok,gana:x.g/100})),especialesHechos:d.en||0,ultimos:h.slice(-7).map(x=>({dia:x.f,plato:x.pl,preguntas:x.n,bienALaPrimera:x.ok}))}; }
CF_DEF.informe=q=>q?cfResumen(q):null;
CF_DEF.alcalde=function(box){ const nin=DB.profiles.filter(Boolean), b=box('☕ La cafetería'); if(!cfLista()){ b.append(el('div','counter',obraPlano(CF_OBRA)?`Es una obra del Taller: llevan ${Math.min(600,obraTotal(CF_ID))} de 600 botones.`:'Saldrá el plano cuando una de las dos llegue a Panadería 8.')); return; }
  nin.forEach(q=>{ const r=cfResumen(q); b.append(el('div','',`<b>${esc(q.name)}</b>: `+(!r?'todavía no ha entrado.':`${r.turnos} ${r.turnos===1?'turno':'turnos'} · ${r.tertulias.length} ${r.tertulias.length===1?'tertulia':'tertulias'} (quedan ${cfTertLista(q).length-r.tertulias.length} nuevas) · ${r.especialesHechos} ${r.especialesHechos===1?'tarta inventada':'tartas inventadas'} · ${r.sellos} ${r.sellos===1?'sello':'sellos'} · ${r.discos.length} ${r.discos.length===1?'disco':'discos'}${r.ultimos.length?`. En el último, ${r.ultimos.at(-1).bienALaPrimera} de ${r.ultimos.at(-1).preguntas} a la primera (${esc(CF_PLATO[r.ultimos.at(-1).plato]?CF_PLATO[r.ultimos.at(-1).plato].n.toLowerCase():'')})`:''}.`))); }); };
