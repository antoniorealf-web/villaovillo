"use strict";
/* =========================================================
   GRANJA · logros con regalo (paso 10, desde el 15 dic 2026)
   - Seis metas largas (GJ_LOGROS). Al cumplir una, Remedios le da un regalo para su corral, 15 botones y una noticia
     (gjLogrosMira, al entrar la dueña, por gcAviso). Se apunta en p.paq.granja.logros = {id: día} y no se quita nunca.
   - Los regalos se dibujan en el fondo del corral (gjLogrosFondo, lo llama gjInstFondo) en sitios fijos donde no
     andan los animales: espantapájaros, cartel con su nombre, nido dorado, veleta en el gallinero, campana junto a
     la caseta y estatua dorada de su perro (o de su animal con más cariño).
   - En la ventana del nivel de granjera (gjVerNivel) sale la lista con lo que lleva de cada uno (gjLogrosHtml).
   - Contadores: G.encN (encargos y retos hechos, en gjHacerEncargo) y G.nacN (crías nacidas, en gjNacimientos).
   ========================================================= */
function gjAlbPagCompletas(G){ let n=0; Object.values(G.alb||{}).forEach(x=>Object.values((x&&x.q)||{}).forEach(r=>{ if(r&&r[0]===1&&r[1]===1) n++; })); return n; }
const GJ_LOGROS=[
  {id:'espanta',e:'🌾',n:'Espantapájaros',txt:'Dar de comer a tus animales 20 días',meta:20,val:(p,G)=>Object.values(p.log||{}).filter(l=>l&&l.gc&&l.gc[0]>0).length},
  {id:'cartel',e:'🪧',n:'Cartel con tu nombre',txt:'Hacer 20 encargos o retos de Remedios',meta:20,val:(p,G)=>G.encN||0},
  {id:'nido',e:'🪺',n:'Nido dorado',txt:'Que nazcan 3 crías en tu corral',meta:3,val:(p,G)=>Math.max(G.nacN||0,G.an.filter(a=>a.madre).length)},
  {id:'veleta',e:'🐓',n:'Veleta del gallinero',txt:'Completar 10 páginas del álbum (las dos preguntas a la primera)',meta:10,val:(p,G)=>gjAlbPagCompletas(G)},
  {id:'campana',e:'🔔',n:'Campana de pastora',txt:'Hacer 5 pastoreos con tu perro',meta:5,val:(p,G)=>((G.perro||{}).past||{}).hechos||0},
  {id:'estatua',e:'🏆',n:'Estatua dorada',txt:'Llegar al nivel 10 de granjera',meta:10,val:(p,G)=>typeof gjNivG==='function'?gjNivG(p):1}
];
function gjLogroMini(id,q,w){ w=w||150; const cv=document.createElement('canvas'); cv.width=w*2; cv.height=w*2; const c=cv.getContext('2d'); c.scale(2,2); c.translate(w/2,w*0.88); c.scale(w/190,w/190);
  gjLogroDibuja(c,id,q,0,0); return cv.toDataURL(); }
function gjLogrosMira(p){
  const G=gcIni(p); G.logros=G.logros||{};
  const nuevos=GJ_LOGROS.filter(L=>!G.logros[L.id]&&L.val(p,G)>=L.meta); if(!nuevos.length) return;
  nuevos.forEach(L=>{ G.logros[L.id]=today(); p.coins+=15; p.counters.earned+=15; addNews(p,L.e,`ha ganado un regalo para su granja: ${L.n.toLowerCase()}`); });
  save('Logros de la granja'); GC.bgKey=null;
  nuevos.forEach(L=>gcAviso({face:'👒',name:'Remedios',text:`¡${p.name}! ${L.txt.charAt(0).toLowerCase()+L.txt.slice(1)}… ¡lo has conseguido! Te traigo un regalo para tu corral: ${L.n.toLowerCase()}. Y 15 botones. 🔘`,
    html:`<div style="text-align:center"><img src="${gjLogroMini(L.id,p,170)}" style="width:170px"></div><div class="counter" style="text-align:center">Ya está puesto en tu corral. ¡Búscalo!</div>`},1800));
  if(nuevos.length) setTimeout(()=>{ if(curScreen==='corral') fanfare(); },1900);
}
function gjLogrosHtml(q){ const G=gcLee(q), h=(G&&G.logros)||{};
  return `<div class="wsec">🎁 Regalos de Remedios</div>`+GJ_LOGROS.map(L=>{ const v=Math.min(L.meta,L.val(q,G)), hecho=!!h[L.id], pct=Math.round(v/L.meta*100);
    return `<div style="display:flex;gap:10px;align-items:center;margin:6px 0"><div style="font-size:30px;width:40px;text-align:center">${hecho?L.e:'🎁'}</div><div style="flex:1"><b>${hecho?L.n:'Regalo sorpresa'}</b> · <span class="counter">${L.txt}</span>
      <div class="pbar" style="height:10px;margin-top:3px"><i style="width:${pct}%"></i></div><small>${hecho?'✅ ¡Conseguido!':v+' de '+L.meta}</small></div></div>`; }).join(''); }

/* ---------- los regalos ---------- */
function gjLogroSitio(id,W,H,top){ return {espanta:[882,top+122],cartel:[92,top+112],nido:[880,top+222],veleta:[W-139,top+33],campana:[246,H-44],estatua:[700,top+114]}[id]; }
function gjLogrosFondo(c,q,W,H,top){ const G=gcLee(q), h=(G&&G.logros)||{};
  GJ_LOGROS.forEach(L=>{ if(!h[L.id]) return; const [x,y]=gjLogroSitio(L.id,W,H,top); c.save(); c.translate(x,y); gjLogroDibuja(c,L.id,q,0,0); c.restore(); }); }
function gjLogroDibuja(c,id,q,x,y){
  const col=(q&&q.color)||'#4a8fdc'; c.save(); c.translate(x,y);
  if(id==='espanta'){ c.fillStyle='rgba(60,40,20,.18)'; c.beginPath(); c.ellipse(0,2,26,6,0,0,Math.PI*2); c.fill();
    c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=8; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-96); c.moveTo(-40,-62); c.lineTo(40,-62); c.stroke(); c.strokeStyle='#9a6b3f'; c.lineWidth=4.5; c.stroke();
    c.beginPath(); c.moveTo(-22,-74); c.lineTo(22,-74); c.lineTo(28,-30); c.lineTo(-28,-30); c.closePath(); fillOl(c,col,2.2); // camisa del color de la niña
    c.fillStyle='rgba(255,255,255,.45)'; for(const [a,b] of [[-10,-60],[8,-50],[-4,-40]]) c.fillRect(a,b,8,7);
    for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*40,-66); c.lineTo(s*50,-58); c.lineTo(s*44,-54); c.closePath(); fillOl(c,'#e8c35a',1.6); }
    c.beginPath(); c.arc(0,-90,15,0,Math.PI*2); fillOl(c,'#f3e0b0',2.2); c.fillStyle=OUT; c.beginPath(); c.arc(-5,-92,2,0,Math.PI*2); c.arc(5,-92,2,0,Math.PI*2); c.fill();
    c.strokeStyle=OUT; c.lineWidth=1.8; c.beginPath(); c.arc(0,-87,6,0.3,Math.PI-0.3); c.stroke();
    c.beginPath(); c.ellipse(0,-103,24,6,0,0,Math.PI*2); fillOl(c,'#e8c35a',2); c.beginPath(); c.ellipse(0,-108,12,9,0,Math.PI,0); c.closePath(); fillOl(c,'#e8c35a',2); c.fillStyle='#e4574f'; c.fillRect(-12,-109,24,4);
    c.save(); c.translate(36,-72); c.beginPath(); c.ellipse(0,0,7,5,0,0,Math.PI*2); fillOl(c,'#3c3c46',1.4); c.beginPath(); c.arc(6,-3,3.5,0,Math.PI*2); fillOl(c,'#3c3c46',1.2); c.fillStyle='#f4c430'; c.beginPath(); c.moveTo(9,-3); c.lineTo(13,-2); c.lineTo(9,-1); c.fill(); c.restore(); }
  if(id==='cartel'){ c.lineCap='round'; for(const s of [-26,26]){ c.strokeStyle=OUT; c.lineWidth=8; c.beginPath(); c.moveTo(s,0); c.lineTo(s,-58); c.stroke(); c.strokeStyle='#9a6b3f'; c.lineWidth=4.5; c.stroke(); }
    roundRect(c,-44,-64,88,38,6); c.fillStyle='#c99560'; c.fill(); ol(c,2.4); c.strokeStyle='rgba(120,80,40,.4)'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-44,-45); c.lineTo(44,-45); c.stroke();
    c.fillStyle=OUT; c.textAlign='center'; c.font='bold 11px "Patrick Hand","Baloo 2",cursive'; c.fillText('Granja de',0,-49); c.font='bold 15px "Patrick Hand","Baloo 2",cursive'; c.fillText(((q&&q.name)||'').slice(0,11),0,-32);
    c.fillStyle=col; c.beginPath(); c.arc(-36,-56,3,0,Math.PI*2); c.arc(36,-56,3,0,Math.PI*2); c.fill(); }
  if(id==='nido'){ c.fillStyle='rgba(60,40,20,.18)'; c.beginPath(); c.ellipse(0,2,26,6,0,0,Math.PI*2); c.fill();
    c.beginPath(); c.ellipse(0,-8,26,12,0,0,Math.PI*2); fillOl(c,'#d4a23a',2.2); c.strokeStyle='#a87818'; c.lineWidth=1.6; for(let k=-20;k<=20;k+=6){ c.beginPath(); c.moveTo(k,-16); c.lineTo(k+5,0); c.stroke(); }
    for(const [a,b] of [[-9,-16],[2,-18],[11,-15]]){ c.beginPath(); c.ellipse(a,b,6,8,0,0,Math.PI*2); fillOl(c,'#ffd84a',1.6); c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(a-2,b-3,1.6,2.6,0,0,Math.PI*2); c.fill(); }
    c.fillStyle='#fff6b0'; for(const [a,b] of [[-22,-30],[18,-34],[26,-14]]){ c.beginPath(); c.moveTo(a,b-5); c.lineTo(a+1.5,b-1.5); c.lineTo(a+5,b); c.lineTo(a+1.5,b+1.5); c.lineTo(a,b+5); c.lineTo(a-1.5,b+1.5); c.lineTo(a-5,b); c.lineTo(a-1.5,b-1.5); c.closePath(); c.fill(); } }
  if(id==='veleta'){ c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-44); c.stroke(); c.strokeStyle='#5a5a66'; c.lineWidth=2.6; c.stroke();
    c.strokeStyle=OUT; c.lineWidth=2.2; c.beginPath(); c.moveTo(-14,-22); c.lineTo(14,-22); c.moveTo(0,-30); c.lineTo(0,-14); c.stroke();
    c.fillStyle=OUT; c.font='bold 8px sans-serif'; c.textAlign='center'; c.fillText('N',0,-32); c.fillText('S',0,-6); c.fillText('O',-18,-19); c.fillText('E',18,-19);
    c.save(); c.translate(0,-50); c.beginPath(); c.moveTo(-18,2); c.quadraticCurveTo(-24,-14,-12,-12); c.quadraticCurveTo(-6,-4,0,-6); c.quadraticCurveTo(4,-16,10,-14); c.lineTo(16,-12); c.lineTo(12,-9); c.quadraticCurveTo(12,0,6,4); c.closePath(); fillOl(c,'#3c3c46',1.8);
    c.fillStyle='#e4574f'; c.beginPath(); c.arc(8,-17,3,0,Math.PI*2); c.fill(); c.restore(); }
  if(id==='campana'){ c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-66); c.lineTo(22,-66); c.stroke(); c.strokeStyle='#9a6b3f'; c.lineWidth=4; c.stroke();
    c.save(); c.translate(18,-60); c.beginPath(); c.moveTo(-9,14); c.quadraticCurveTo(-9,0,0,0); c.quadraticCurveTo(9,0,9,14); c.lineTo(11,17); c.lineTo(-11,17); c.closePath(); fillOl(c,'#e8b83a',2);
    c.beginPath(); c.arc(0,19,3,0,Math.PI*2); fillOl(c,'#a87818',1.4); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(-5,4,2.5,10); c.restore();
    c.fillStyle=col; roundRect(c,-6,-40,12,9,3); c.fill(); }
  if(id==='estatua'){ c.fillStyle='rgba(60,40,20,.2)'; c.beginPath(); c.ellipse(0,2,40,8,0,0,Math.PI*2); c.fill();
    roundRect(c,-34,-24,68,24,4); c.fillStyle='#d8d2c4'; c.fill(); ol(c,2.4); roundRect(c,-40,-30,80,10,3); c.fillStyle='#e8e2d4'; c.fill(); ol(c,2.2);
    c.fillStyle='#8a8172'; c.font='bold 10px "Baloo 2",sans-serif'; c.textAlign='center'; c.fillText('★ Granjera de oro ★',0,-8);
    const cv=document.createElement('canvas'); cv.width=240; cv.height=200; const g=cv.getContext('2d'); g.translate(120,186);
    const G=gcLee(q), d=G&&G.perro; if(d) gjPerroDibuja(g,d.raza,2,{pose:'sentado',t:0.5,sc:1.25,boca:1,cola:0});
    else { const a=(G&&G.an||[]).slice().sort((x,y)=>(y.pts||0)-(x.pts||0))[0]; if(a) g.save(), g.scale(0.9,0.9), gjAnimal(g,a.k,2,{t:0.5,sc:GJ_ESP[a.k].sc,macho:a.s==='m'}), g.restore(); }
    g.globalCompositeOperation='source-atop'; const gr=g.createLinearGradient(0,-190,0,0); gr.addColorStop(0,'rgba(255,236,140,.88)'); gr.addColorStop(0.5,'rgba(236,184,46,.86)'); gr.addColorStop(1,'rgba(176,122,20,.88)'); g.fillStyle=gr; g.fillRect(-120,-190,240,200);
    g.globalCompositeOperation='source-over'; c.drawImage(cv,-78,-30-122,156,130);
    c.fillStyle='rgba(255,255,255,.9)'; for(const [a,b] of [[-38,-120],[32,-138],[42,-70]]){ c.beginPath(); c.moveTo(a,b-5); c.lineTo(a+1.5,b-1.5); c.lineTo(a+5,b); c.lineTo(a+1.5,b+1.5); c.lineTo(a,b+5); c.lineTo(a-1.5,b+1.5); c.lineTo(a-5,b); c.lineTo(a-1.5,b-1.5); c.closePath(); c.fill(); } }
  c.restore();
}
