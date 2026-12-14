"use strict";
/* =========================================================
   GRANJA · pastoreo con el perro (paso 10, desde el 15 dic 2026)
   - Una vez a la semana (de lunes a domingo; no se acumula) hay un reto: las ovejas se han escapado por el prado
     y el perro tiene que ir hasta cada una y ladrarle («🐶 ¡Guau!») para que corra al redil.
   - Es el motor del robot del huerto con el tema 'pastoreo' (RB_TEMAS, js/zonas/huerto/robot-pantalla.js):
     rbGenera(modo, nivel, semilla, ['mad']) → cada tarea es una oveja; 'peq' = corderito dormido (no se le ladra);
     las piedras son arbustos. Grupo 6: flechas; grupo 9: girar (avanza y gira).
   - Datos en p.paq.granja.perro.past = {niv, modo, sem (lunes de la semana hecha), hechos, perf, h:[{f,niv,st,att}]}.
     Nivel: empieza en 2 (grupo 6) o 3 (grupo 9); sube 1 con un perfecto (3★ en 1-2 intentos) y baja 1 con 1★ o 5 intentos.
     Papá lo cambia (órdenes paq pnv y pmo).
   - Premio del de la semana: 3★ 10 botones, 2★ 7, 1★ 5; 2 de maestría de Telar; 6 puntos de granjera; +4 de cariño
     del perro. Después se puede practicar sin premio. Registro: p.log[día].gp = [retos, 3★].
   ========================================================= */
GJ_XP.pastoreo=6;
function gjLunes(f){ const d=new Date((f||today())+'T12:00:00'); const w=(d.getDay()+6)%7; d.setDate(d.getDate()-w); return d.toISOString().slice(0,10); }
function gjPastIni(d,q){ const P_=d.past=d.past||{}; if(P_.niv==null){ P_.niv=q.age<=7?2:3; P_.modo=q.age<=7?'flechas':'girar'; P_.hechos=0; P_.perf=0; P_.h=[]; } return P_; }
function gjPastPendiente(q){ const d=gjPerro(q); return !!d&&(!d.past||d.past.sem!==gjLunes()); }
function gjPastTexto(q){ const d=gjPerro(q); if(!d) return ''; const P_=d.past||{};
  return gjPastPendiente(q)?'🐑 Esta semana toca pastoreo: ¡las ovejas te esperan!':`🐑 Pastoreo de esta semana hecho${P_.h&&P_.h.length?' ('+'⭐'.repeat(P_.h[P_.h.length-1].st)+')':''}. El lunes habrá otro.`; }
function gjPastResumen(q){ const d=gjPerro(q); if(!d) return null; const P_=d.past||{}; return {nivel:P_.niv||null,forma:P_.modo||null,semanaHecha:!gjPastPendiente(q),hechos:P_.hechos||0,perfectos:P_.perf||0,ultimos:(P_.h||[]).slice(-6)}; }

/* ---------- el reto ---------- */
function gjPastGenera(modo,niv,seed,perro){ const R=rbGenera(modo,niv,seed,['mad']); R.tema='pastoreo'; R.perro=perro; R.cel.forEach(c=>{ c.c=null; }); return R; }
function gjPastoreo(p,practica){
  const G=gcIni(p), d=G.perro; if(!d) return; const P_=gjPastIni(d,p);
  const perro={raza:d.raza,e:gjPerroEtapa(d),collar:p.color,n:d.n,s:d.s,acc:typeof gjPerroAcc==='function'?gjPerroAcc(d):null};
  const R=gjPastGenera(P_.modo,P_.niv,'past'+p.id+gjLunes()+(practica?Date.now():''),perro);
  openRobot(R,{volver:()=>openCorral(p),alGanar:fin=>gjPastGana(p,fin,practica)});
}
function gjPastGana(p,fin,practica){
  if(VISIT||REMOTO) return ''; const G=gcIni(p), d=G.perro; if(!d) return ''; const P_=gjPastIni(d,p), st=fin.estrellas;
  if(practica||P_.sem===gjLunes()) return `¡${d.n} está cada vez más ágil!`;
  P_.sem=gjLunes(); P_.hechos++; const perf=st===3&&fin.intentos<=2; if(perf) P_.perf++;
  P_.h.push({f:today(),niv:P_.niv,st,att:fin.intentos}); while(P_.h.length>12) P_.h.shift();
  const bot={3:10,2:7,1:5}[st]||5; p.coins+=bot; p.counters.earned+=bot; addMastery(p,'telar',2); logAct(p,'gp',1,st===3?1:0);
  if(typeof gjXp==='function') gjXp(p,'pastoreo'); gjPerroSube(p,4);
  let sube=''; if(perf&&P_.niv<RB_MAX_NIVEL){ P_.niv++; sube=` 📈 ¡Pastoreo nivel ${P_.niv}!`; } else if((st<=1||fin.intentos>=5)&&P_.niv>1) P_.niv--;
  addNews(p,'🐑',`ha llevado las ovejas al redil con ${d.n} (${'⭐'.repeat(st)})`); save('Pastoreo con '+d.n);
  return `+${bot} 🔘 · +2 de maestría de Telar.${sube}`;
}

/* ---------- el tema: prado, ovejas y perro ---------- */
const PT={raza:'collie',e:1,collar:'#4a8fdc',n:'',ovejas:[],guau:0,ult:{x:0,y:0},dir:1,cel:null,cs:60};
function ptOveja(c,x,y,s,t,dorm){ c.save(); c.translate(x,y+s*0.28); gjAnimal(c,'oveja',dorm?0:2,{t,sc:s/(dorm?78:105),blink:dorm||((t+x*0.01)%3.4)>3.2}); c.restore();
  if(dorm){ c.fillStyle='rgba(74,52,36,.7)'; c.font=`bold ${s*0.2}px "Baloo 2",sans-serif`; c.textAlign='left'; c.fillText('z',x+s*0.15,y-s*0.15-((t*8)%6)); c.fillText('z',x+s*0.27,y-s*0.3-((t*8+3)%6)); } }
RB_TEMAS.pastoreo={
  chip:'🐑 Pastoreo', cara:'🐕', get vacio(){ return 'Toca las tarjetas de abajo para darle órdenes a '+(PT.n||'tu perro')+'…'; }, listo:'¡Rebaño en el redil!', trabajando:'🐕 ¡El perro está pastoreando!',
  titulo:(R)=>`🐕 Pastoreo con ${R.perro?R.perro.n:'el perro'}`,
  get programa(){ return 'Órdenes para '+(PT.n||'el perro'); },
  paleta:['H'], ops:{H:{e:'🐶',n:'¡Guau!',paso:'🐶 ¡Guau! La oveja corre al redil'}},
  err:{nadarecoger:'¡Ahí no hay ninguna oveja! El perro ha ladrado al aire.',verde:'¡Shhh! Ese corderito está durmiendo: no hay que ladrarle.',
    valla:'¡Uy! El perro ha llegado a la cerca del prado.',piedra:'¡Ay! Hay un arbusto. El perro tiene que rodearlo.'},
  pend:n=>`¡Casi! Aún queda${n>1?'n':''} ${n} oveja${n>1?'s':''} por llevar al redil. Mira la que brilla.`,
  ayuda:R=>R.modo==='flechas'?`Toca las flechas para llevar a ${PT.n||'tu perro'} por el prado. Cuando esté encima de una oveja, dile 🐶 ¡Guau! y la oveja correrá al redil.`
    :`${PT.n||'Tu perro'} anda hacia donde mira (la flecha amarilla). 👣 Avanza una casilla; ↩️ y ↪️ lo giran sin moverse. Encima de una oveja: 🐶 ¡Guau!`,
  mision:R=>{ const n=R.cel.filter(c=>c.t==='mad').length, z=R.cel.filter(c=>c.t==='peq').length;
    return `Lleva al redil ${n} oveja${n>1?'s':''} perdida${n>1?'s':''} 🐑: ve hasta cada una y ladra.`+(z?` No despiertes ${z>1?'a los corderitos que duermen':'al corderito que duerme'} 💤.`:''); },
  genera:(R,seed)=>gjPastGenera(R.modo,R.nivel,seed,R.perro),
  alPreparar:(R)=>{ const pr=R.perro||{}; PT.raza=pr.raza||'collie'; PT.e=pr.e==null?1:pr.e; PT.collar=pr.collar||'#4a8fdc'; PT.n=pr.n||''; PT.acc=pr.acc||null; PT.ovejas=[]; PT.dir=1; },
  alLimpiar:()=>{ PT.ovejas=[]; PT.guau=0; },
  abajo:cs=>Math.round(cs*1.05),
  fondo:(c,bw,bh,cs,R)=>{ const y0=12+cs*R.h+4, W=Math.min(cs*2.9,bw-48), x0=bw*0.5-W/2, x1=bw*0.5+W/2, yt=y0+cs*0.3, yb=bh-14; // el redil, abajo
    c.fillStyle='#b8dc8a'; roundRect(c,12,y0,bw-24,bh-y0-10,12); c.fill();
    c.fillStyle='#e6cf8f'; roundRect(c,x0+4,yt,W-8,yb-yt,8); c.fill();
    c.lineCap='round'; [yt+cs*0.16,yt+cs*0.42].forEach(y=>{ c.strokeStyle=OUT; c.lineWidth=7; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke(); c.strokeStyle='#f6f1e6'; c.lineWidth=4; c.stroke(); });
    for(let k=0;k<=6;k++){ const x=x0+W*k/6; c.strokeStyle=OUT; c.lineWidth=7.5; c.beginPath(); c.moveTo(x,yt-4); c.lineTo(x,yb); c.stroke(); c.strokeStyle='#f6f1e6'; c.lineWidth=4.5; c.stroke(); } },
  casilla:(c,R,cel,i,x0,y0,cs,t,marca)=>{ const x=x0+(i%R.w)*cs, y=y0+Math.floor(i/R.w)*cs, m=cs*0.05, k=cel[i], cx=x+cs/2, cy=y+cs/2; PT.cs=cs;
    c.fillStyle=((i%R.w)+Math.floor(i/R.w))%2?'#9fd26f':'#a9da78'; roundRect(c,x+m,y+m,cs-2*m,cs-2*m,cs*0.14); c.fill();
    if(seeded(i*7+R.w)>0.72&&!k.p&&!k.t) drawFlower(c,x+cs*(0.2+seeded(i)*0.6),y+cs*(0.25+seeded(i+3)*0.5),['#ffffff','#f4c430','#e46fa8'][i%3]);
    if(marca){ c.strokeStyle='#f4c430'; c.lineWidth=cs*0.06; roundRect(c,x+m*1.5,y+m*1.5,cs-3*m,cs-3*m,cs*0.13); c.stroke(); }
    if(k.p){ for(const [dx,dy,r] of [[-0.14,0.06,0.2],[0.14,0.04,0.21],[0,-0.1,0.22]]){ c.beginPath(); c.arc(cx+dx*cs,cy+dy*cs,r*cs,0,Math.PI*2); c.fillStyle='#4f9a3e'; c.fill(); ol(c,2); }
      c.fillStyle='#e4574f'; [[-0.1,-0.05],[0.12,0.05],[0.02,-0.18]].forEach(([dx,dy])=>{ c.beginPath(); c.arc(cx+dx*cs,cy+dy*cs,cs*0.035,0,Math.PI*2); c.fill(); }); return; }
    if(k.t==='hueco'){ c.fillStyle='rgba(90,60,30,.3)'; for(const [dx,dy] of [[-0.12,0.1],[0.02,-0.02],[0.14,0.12]]){ c.beginPath(); c.ellipse(cx+dx*cs,cy+dy*cs,cs*0.035,cs*0.05,0,0,Math.PI*2); c.fill(); } return; }
    if(k.t==='peq'){ ptOveja(c,cx,cy,cs,t,true); return; }
    if(k.t==='mad'){ const b=Math.sin(t*2+i)*cs*0.02; ptOveja(c,cx,cy+b,cs,t,false);
      if(Math.sin(t*0.9+i*1.7)>0.8){ c.font=`bold ${cs*0.18}px "Baloo 2",sans-serif`; c.fillStyle=OUT; c.textAlign='center'; c.fillText('¡Bee!',cx+cs*0.22,y+cs*0.2); } } },
  robot:(c,x,y,s,d,t,choque)=>{ const dx=x-PT.ult.x, dy=y-PT.ult.y, mv=Math.hypot(dx,dy)>0.4; if(Math.abs(dx)>0.4) PT.dir=dx>0?1:-1; else if(!mv&&(d===1||d===3)) PT.dir=d===1?1:-1; PT.ult={x,y};
    c.save(); c.translate(x,y); c.save(); c.rotate(d*Math.PI/2); c.fillStyle='#f4c430'; c.strokeStyle='#b58a10'; c.lineWidth=s*0.025; c.beginPath(); c.moveTo(0,-s*0.47); c.lineTo(s*0.13,-s*0.33); c.lineTo(-s*0.13,-s*0.33); c.closePath(); c.fill(); c.stroke(); c.restore();
    if(choque) c.translate(Math.sin(t*60)*s*0.04,0); c.translate(0,s*0.3);
    const guau=PT.guau>0; gjPerroDibuja(c,PT.raza,PT.e,{t,pose:mv?'corre':guau?'quieto':'sentado',ph:t*16,sc:s/(PT.raza==='corgi'?112:122)/GJP_ESC[PT.e],flip:PT.dir<0,collar:PT.collar,boca:guau?2:1,cola:choque?0.3:4,oreja:choque?1:0,
      mira:guau?0.5:0,acc:PT.acc}); c.restore(); },
  alAccion:s=>{ PT.guau=0.7; gjGuau({raza:PT.raza,dc:PT.e===0?0:30},1); PT.ovejas.push({i:s.i,u:0}); },
  encima:(c,R,x0,y0,cs,bw,bh,t)=>{ const dt=1/60; if(PT.guau>0) PT.guau-=dt;
    const rx=bw*0.5, ry=y0+cs*R.h+cs*0.72, hechas=PT.ovejas.filter(o=>o.u>=1), W=Math.min(cs*2.9,bw-48), paso=Math.min(cs*0.5,(W-cs*0.5)/Math.max(1,Math.min(5,hechas.length)-1||1));
    hechas.forEach((o,k)=>{ const n=Math.min(5,hechas.length), px=rx+((k%5)-(n-1)/2)*paso, py=ry+(k>=5?-cs*0.12:0); ptOveja(c,px,py-cs*0.12,cs*0.55,t+k,false); });
    PT.ovejas.forEach(o=>{ if(o.u>=1) return; o.u=Math.min(1,o.u+dt*1.3); const sx=x0+(o.i%R.w+0.5)*cs, sy=y0+(Math.floor(o.i/R.w)+0.5)*cs, u=o.u;
      const px=sx+(rx-sx)*u, py=sy+(ry-sy)*u-Math.sin(u*Math.PI)*cs*0.4; ptOveja(c,px,py,cs*0.8,t*3,false); });
    c.fillStyle=OUT; c.font=`bold ${Math.max(13,cs*0.2)}px "Baloo 2",sans-serif`; c.textAlign='center'; c.fillText(`Redil · 🐑 ${hechas.length}`,rx,y0+cs*R.h+4+cs*0.22); }
};
/* ---------- alcalde: órdenes ---------- */
Object.assign(GJ_DEF.ordenes,{
  pnv(p,v){ const n=Math.round(+v); if(!(n>=1&&n<=RB_MAX_NIVEL)) return false; const d=(gcIni(p)).perro; if(!d) return false; gjPastIni(d,p).niv=n; return true; },
  pmo(p,v){ if(v!=='flechas'&&v!=='girar') return false; const d=(gcIni(p)).perro; if(!d) return false; gjPastIni(d,p).modo=v; return true; }
});
/* catálogo de pruebas */
function gjPastCatalogo(modo,niv){ ensureTestProfile(); openRobot(gjPastGenera(modo,niv,'cat'+Date.now(),{raza:modo==='flechas'?'corgi':'collie',e:2,collar:'#e46fa8',n:modo==='flechas'?'Canela':'Rayo'}),{catalog:true}); }
