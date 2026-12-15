"use strict";
/* =========================================================
   GRANJA · montar a caballo (o en burro) (paso 10, desde el 15 dic 2026)
   - Un caballo o burro adulto con 3 corazones se puede montar: botón «🐴 Montar» en su ficha (gjMontaPuede).
     Si aún no puede, la ficha lo explica (gjMontaPista).
   - Montada (GC.monta = id del animal, no se guarda): la niña lleva silla de su color y se mueve tocando el
     suelo, más deprisa (gjMontaVel); el animal la lleva y trota. Para bajar: «⬇️ Bajarme» en la barra o en la ficha.
   - Dibujo: la niña detrás, el animal encima (le tapa las piernas), la silla y la pierna de este lado (gjMontaJinete).
   - Montar un rato da 1 de cariño al animal una vez al día (a.mon = día).
   ========================================================= */
const GJ_MONTA={caballo:{lomo:-0.63,x:-8},burro:{lomo:-0.63,x:-6}}; // alto del lomo respecto a GJ_ESP.alto y lo que se corre hacia atrás
function gjMontaPuede(a){ return !!GJ_MONTA[a.k]&&gjEtapa(a)===2&&gcCorazones(a.pts||0)>=3; }
function gjMontaPista(a){ if(!GJ_MONTA[a.k]) return ''; if(gjMontaPuede(a)) return '';
  return `🐴 Cuando sea ${gjEtapa(a)<2?'adult'+(a.s==='h'?'a':'o')+' y tenga':'tenga'} 3 corazones contigo, podrás montar${a.k==='burro'?' en '+(a.s==='h'?'ella':'él'):'l'+(a.s==='h'?'a':'o')}.`; }
function gjMontaVel(){ return GC.monta?260:150; }
function gjMonta(a){ if(GC.vis||!gjMontaPuede(a)) return; GC.monta=a.id; GC.montaT=0; const s=GC.st[a.id];
  if(s&&GC.yo){ GC.yo.x=s.x; GC.yo.y=s.y; GC.yo.tx=s.x; GC.yo.ty=s.y; GC.yo.dir=s.dir; }
  beep(520,0.08,'triangle',0.03); setTimeout(()=>beep(660,0.1,'triangle',0.03),100); gcBarra();
  toast(`🐴 ¡Arriba! Toca el suelo para ir con ${a.n} por el corral.`,2800); }
function gjBaja(){ const id=GC.monta; GC.monta=null; const s=id&&GC.st[id]; if(s&&GC.yo){ GC.yo.x=s.x+44*(s.dir||1); GC.yo.tx=GC.yo.x; s.w=2; } gcBarra(); }
/* lo llama gcPaso después de mover a la niña */
function gjMontaPaso(dt){
  const id=GC.monta; if(!id) return; const G=gcLee(GC.p), a=G.an.find(x=>x.id===id), s=a&&GC.st[id], y=GC.yo;
  if(!a||!s||!y){ GC.monta=null; return; }
  s.x=y.x; s.y=y.y+2; s.tx=s.x; s.ty=s.y; s.dir=y.dir; s.mv=y.mv; s.w=0.3;
  if(y.mv){ GC.montaT=(GC.montaT||0)+dt; if(Math.random()<dt*6) beep(220+Math.random()*40,0.03,'triangle',0.02); }
  if(GC.montaT>6&&a.mon!==today()&&!GC.vis){ const p=P(), Gp=gcIni(p), an=Gp.an.find(x=>x.id===id); if(an){ an.mon=today(); gcSube(p,Gp,an,1,'paseo'); saveQuiet(); toast(`🐴 ¡A ${an.n} le encanta pasear contigo!`,2600); } }
}
/* dibujo: lo llama gcDibuja en vez del animal y la niña sueltos */
function gjMontaJinete(c,a,s,q,t){
  const Es=GJ_ESP[a.k], M=GJ_MONTA[a.k], sc=Es.sc, alto=Es.alto*sc, dir=s.dir<0?-1:1;
  const trote=s.mv?Math.abs(Math.sin(t*12))*5:0, lomo=alto*M.lomo-trote, x=s.x+M.x*dir, col=q.color||'#4a8fdc';
  // la niña, detrás (las piernas quedan tapadas por el animal)
  drawHero(c,x,s.y+lomo+34,{look:lookOf(q),t,sc:1.6,dir:s.dir,moving:false,blink:(t%3.4)>3.25});
  c.save(); c.translate(s.x,s.y-trote); gjPinta(c,a,{sc:Es.sc,flip:s.dir<0,t:t+s.x/50,blink:((t+s.x)%3.6)>3.45}); c.restore();
  // la silla y la pierna de este lado
  c.save(); c.translate(x,s.y+lomo+4);
  c.beginPath(); c.ellipse(0,0,24,8,0,Math.PI,0); c.lineTo(24,3); c.quadraticCurveTo(0,10,-24,3); c.closePath(); fillOl(c,col,2.2);
  c.beginPath(); c.moveTo(-26,-2); c.quadraticCurveTo(-30,-12,-22,-14); c.lineWidth=5; c.strokeStyle=OUT; c.stroke(); c.lineWidth=3; c.strokeStyle=shade(col,-0.25); c.stroke();
  roundRect(c,-12,4,24,20,5); c.fillStyle=shade(col,-0.2); c.fill(); ol(c,1.8);
  c.lineCap='round'; c.strokeStyle=OUT; c.lineWidth=11; c.beginPath(); c.moveTo(2*dir,-2); c.lineTo(5*dir,22); c.lineTo(3*dir,32); c.stroke(); c.strokeStyle=shade(col,-0.35); c.lineWidth=7; c.stroke();
  c.beginPath(); c.ellipse(5*dir,34,6.5,4,0,0,Math.PI*2); c.fillStyle='#5a3a22'; c.fill(); ol(c,1.6);
  c.strokeStyle='#8a8a90'; c.lineWidth=2; c.beginPath(); c.moveTo(0,8); c.lineTo(4*dir,33); c.stroke();
  c.restore();
}
