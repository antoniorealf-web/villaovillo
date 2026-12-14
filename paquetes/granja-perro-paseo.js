"use strict";
/* =========================================================
   GRANJA · de paseo con el perro por el pueblo (paso 10, desde el 15 dic 2026)
   - En la ficha del perro: «🦮 Llevármelo de paseo» / «🏡 Que se quede en la granja» (p.paq.granja.perro.pasea).
   - Con pasea, el perro va detrás de su dueña por el pueblo (enchufe pueblo de la granja): sigue sus huellas
     (PV.rastro), así que va por el mismo camino que ella y nunca cruza casas ni el río; corre si se queda atrás,
     se sienta cuando ella se para, a ratos se tumba o se rasca, invita a jugar cuando ella saluda y lleva sus
     accesorios. Mientras pasea no se ve en su corral del pueblo. En el paseo del alcalde no sale.
   - Pasear juntos un buen rato (unos 2500 px andados) da 2 de cariño una vez al día (perro.pase = día).
   - No se guarda nada más: PV es solo para dibujar.
   ========================================================= */
const PV={id:null,rastro:[],x:0,y:0,dir:1,ph:0,idle:0,pose:'sentado',t:0,dist:0,ult:null,boca:1};
function gjPaseoPuede(q){ return !!gjPerro(q)&&!VISIT&&!REMOTO&&q===P(); }
function gjPaseoConmigo(q){ const d=gjPerro(q); return !!d&&!!d.pasea&&!VISIT&&!REMOTO&&q===P(); }
async function gjPaseoCambia(p){
  const G=gcIni(p), d=G.perro; if(!d) return; d.pasea=!d.pasea; saveQuiet();
  if(d.pasea){ PV.id=null; await say({face:'🐕',name:d.n,text:`¡Guau! ${d.n} se pone tan content${d.s==='h'?'a':'o'} que da vueltas. A partir de ahora irá contigo por el pueblo. Cuando quieras que se quede en la granja, tócal${d.s==='h'?'a':'o'} en tu corral.`}); }
  else await say({face:'🐕',name:d.n,text:`${d.n} se queda en la granja, en su corral. ¡Hasta luego, ${d.n}!`});
}
function gjPaseoPaso(p,d){
  const t=tGlobal, dt=Math.min(0.1,Math.max(0,t-(PV.t||t))); PV.t=t;
  if(PV.id!==p.id){ PV.id=p.id; PV.rastro=[[player.x,player.y]]; PV.x=player.x-60*(player.dir||1); PV.y=player.y+6; PV.dist=0; PV.idle=0; }
  const R=PV.rastro, u=R[R.length-1];
  if(!u||Math.hypot(player.x-u[0],player.y-u[1])>6){ if(u) PV.dist+=Math.hypot(player.x-u[0],player.y-u[1]); R.push([player.x,player.y]); if(R.length>120) R.shift(); }
  // el punto del rastro que queda unos 70 px detrás de ella
  let tx=player.x-60*(player.dir||1), ty=player.y+6, acc=0;
  for(let i=R.length-1;i>0;i--){ const a=R[i], b=R[i-1], L=Math.hypot(a[0]-b[0],a[1]-b[1]); if(acc+L>=72){ const k=(72-acc)/L; tx=a[0]+(b[0]-a[0])*k; ty=a[1]+(b[1]-a[1])*k+4; break; } acc+=L; if(i===1){ tx=b[0]; ty=b[1]+4; } }
  const dx=tx-PV.x, dy=ty-PV.y, L=Math.hypot(dx,dy);
  if(L>520){ PV.x=tx; PV.y=ty; } // se ha quedado muy atrás (entrar y salir de una casa): aparece a su lado
  const v=Math.min(L*6,560)*dt; if(L>1){ PV.x+=dx/L*Math.min(L,v); PV.y+=dy/L*Math.min(L,v); }
  const vel=dt>0?Math.min(L,v)/dt:0; if(Math.abs(dx)>2&&vel>20) PV.dir=dx>0?1:-1;
  PV.ph+=dt*(vel>220?15:9);
  if(vel>220){ PV.pose='corre'; PV.idle=0; PV.boca=1; }
  else if(vel>25){ PV.pose='anda'; PV.idle=0; PV.boca=0; }
  else { PV.idle+=dt; PV.dir=player.x>PV.x?1:-1; PV.boca=Math.sin(t*0.7)>-0.2?1:0;
    const c=Math.floor(PV.idle/7)%5; PV.pose=player.waving?'reverencia':PV.idle<7?'sentado':['sentado','tumbado','sentado','rasca','tumbado'][c]; if(PV.pose==='rasca'&&(PV.idle%7)>2.2) PV.pose='sentado'; }
  // pasear juntos un rato: cariño una vez al día
  if(PV.dist>2500&&d.pase!==today()){ d.pase=today(); PV.dist=0; gjPerroSube(p,2); saveQuiet(); toast(`🦮 ¡A ${d.n} le ha encantado el paseo contigo!`,3200); }
}
/* enchufe pueblo de la granja: el perro de paseo */
(GJ_DEF.enchufes=GJ_DEF.enchufes||{});
(function(){ const antes=GJ_DEF.enchufes.pueblo;
  GJ_DEF.enchufes.pueblo=function(ctx){ const prev=antes?antes.call(this,ctx):{}; const p=ctx&&ctx.p;
    if(!p||!gjPaseoConmigo(p)||curScreen!=='village') return prev; const d=gjPerro(p);
    gjPaseoPaso(p,d);
    const sc=d.raza==='corgi'?1.28:1.12, e=gjPerroEtapa(d), acc=typeof gjPerroAcc==='function'?gjPerroAcc(d):null;
    const ent={x:PV.x,y:PV.y,m:160,d:c=>{ c.save(); c.translate(PV.x,PV.y); gjPerroDibuja(c,d.raza,e,{t:tGlobal,pose:PV.pose,ph:PV.ph,sc,flip:PV.dir<0,boca:PV.boca,cola:PV.pose==='sentado'?2.5:4,collar:p.color,acc,blink:((tGlobal+0.7)%4.3)>4.15}); c.restore(); }};
    return Object.assign({},prev,{ent:(prev.ent||[]).concat([ent])}); };
})();
