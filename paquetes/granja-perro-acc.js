"use strict";
/* =========================================================
   GRANJA · accesorios del perro pastor (paso 10, desde el 15 dic 2026)
   - Catálogo GJ_PERRO_ACC: tres sitios (cuello, cabeza, lomo); precio en botones y corazones del perro que pide.
     El gorro de Navidad solo se vende del 1 dic al 7 ene (el que lo tiene se lo puede poner siempre).
   - Se compran y se ponen en el armario (gjPerroArmario: desde la ficha del perro o el puesto de Remedios).
     Datos en p.paq.granja.perro.acc = {t:[ids comprados], cuello, cabeza, lomo}. Uno por sitio.
   - Dibujo: gjpAccCuello / gjpAccCabeza / gjpAccLomo, que llama gjPerroDibuja con o.acc = {cuello, cabeza, lomo}.
     Valen para las dos razas (la cabeza en sus coordenadas: (0,0) = centro, r = radio).
   ========================================================= */
const GJ_PERRO_ACC=[
  {id:'panR',n:'Pañuelo rojo',e:'🧣',s:'cuello',p:12,c:0},
  {id:'panA',n:'Pañuelo de topos',e:'🧣',s:'cuello',p:12,c:0},
  {id:'panC',n:'Pañuelo de cuadros',e:'🧣',s:'cuello',p:15,c:1},
  {id:'paja',n:'Pajarita',e:'🎀',s:'cuello',p:18,c:2},
  {id:'estr',n:'Chapa de estrella',e:'⭐',s:'cuello',p:20,c:3},
  {id:'gorra',n:'Gorra',e:'🧢',s:'cabeza',p:25,c:1},
  {id:'lana',n:'Gorro de lana',e:'🧶',s:'cabeza',p:25,c:2},
  {id:'sombr',n:'Sombrero de paja',e:'👒',s:'cabeza',p:25,c:2},
  {id:'flor',n:'Corona de flores',e:'🌸',s:'cabeza',p:30,c:3},
  {id:'navi',n:'Gorro de Navidad',e:'🎅',s:'cabeza',p:20,c:0,nav:1},
  {id:'manta',n:'Mantita de cuadros',e:'🟫',s:'lomo',p:25,c:1},
  {id:'chub',n:'Chubasquero',e:'🧥',s:'lomo',p:30,c:2},
  {id:'capa',n:'Capa de héroe',e:'🦸',s:'lomo',p:35,c:4}
];
const GJ_PERRO_SITIOS={cuello:'🧣 Cuello',cabeza:'🧢 Cabeza',lomo:'🦸 Lomo'};
function gjAccNavidad(){ const f=today(), m=f.slice(5,7); return m==='12'||(m==='01'&&+f.slice(8,10)<=7); }
function gjPerroAcc(d){ const a=d&&d.acc; return a?{cuello:a.cuello||null,cabeza:a.cabeza||null,lomo:a.lomo||null}:null; }

/* ---------- dibujos ---------- */
function gjpTriangulo(c,col,motivo,t){ c.beginPath(); c.moveTo(-9,-6); c.lineTo(10,-8); c.lineTo(3,12+Math.sin(t*3)*0.6); c.closePath(); fillOl(c,col,2);
  c.save(); c.clip();
  if(motivo==='topos'){ c.fillStyle='#fff'; for(const [a,b] of [[-4,-3],[3,-4],[1,3],[5,1],[-1,-1]]){ c.beginPath(); c.arc(a,b,1.5,0,Math.PI*2); c.fill(); } }
  if(motivo==='cuadros'){ c.fillStyle='rgba(255,255,255,.55)'; for(let k=-10;k<12;k+=5){ c.fillRect(k,-9,2,22); c.fillRect(-10,k,22,2); } }
  c.restore(); }
function gjpAccCuello(c,id,t){
  if(id==='panR') return gjpTriangulo(c,'#e4574f','',t);
  if(id==='panA') return gjpTriangulo(c,'#f4c430','topos',t);
  if(id==='panC') return gjpTriangulo(c,'#4a8fdc','cuadros',t);
  if(id==='paja'){ c.save(); c.translate(1,-4); for(const s of [-1,1]){ c.beginPath(); c.moveTo(0,0); c.lineTo(s*9,-6); c.lineTo(s*9,6); c.closePath(); fillOl(c,'#8a5bd6',1.8); } c.beginPath(); c.arc(0,0,3,0,Math.PI*2); fillOl(c,'#6a3fb0',1.6); c.restore(); return; }
  if(id==='estr'){ c.save(); c.translate(1,2); c.beginPath(); for(let k=0;k<10;k++){ const r=k%2?2.8:6.5, a=-Math.PI/2+k*Math.PI/5; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.closePath(); fillOl(c,'#f2c94c',1.6);
    c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(-1.5,-2,1.2,0,Math.PI*2); c.fill(); c.restore(); }
}
function gjpAccCabeza(c,R,id,t,o){ const r=R.hr; c.save(); c.translate(r*0.12,-r*0.78); c.scale(1.22,1.22); c.translate(0,r*0.78); try{ gjpSombrero(c,R,id,t,o); }finally{ c.restore(); } }
function gjpSombrero(c,R,id,t,o){ const r=R.hr, ox=-r*0.08, oy=-r*0.8;
  if(id==='gorra'){ c.beginPath(); c.ellipse(ox+r*0.62,oy+r*0.18,r*0.55,r*0.13,0.1,0,Math.PI*2); fillOl(c,'#c8463c',2);
    c.beginPath(); c.ellipse(ox,oy+r*0.12,r*0.72,r*0.55,0,Math.PI,0); c.closePath(); fillOl(c,'#e4574f',2.2);
    c.beginPath(); c.arc(ox,oy-r*0.42,r*0.1,0,Math.PI*2); fillOl(c,'#fff',1.4); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(ox-r*0.25,oy-r*0.12,r*0.18,r*0.1,-0.5,0,Math.PI*2); c.fill(); return; }
  if(id==='lana'){ c.beginPath(); c.ellipse(ox,oy+r*0.14,r*0.74,r*0.72,0,Math.PI,0); c.closePath(); fillOl(c,'#7cc4e8',2.2);
    c.save(); c.clip(); c.fillStyle='#fffaf0'; for(const y of [-0.15,-0.42]) c.fillRect(ox-r,oy+y*r,r*2,r*0.12); c.restore();
    roundRect(c,ox-r*0.8,oy+r*0.02,r*1.6,r*0.26,r*0.12); fillOl(c,'#4a8fdc',2);
    c.beginPath(); c.arc(ox,oy-r*0.62,r*0.2,0,Math.PI*2); fillOl(c,'#fffaf0',1.8); return; }
  if(id==='sombr'){ c.beginPath(); c.ellipse(ox,oy+r*0.14,r*1.12,r*0.26,0,0,Math.PI*2); fillOl(c,'#e8c35a',2.2);
    c.beginPath(); c.ellipse(ox,oy+r*0.08,r*0.56,r*0.5,0,Math.PI,0); c.closePath(); fillOl(c,'#f0d27a',2.2);
    c.fillStyle='#e4574f'; c.fillRect(ox-r*0.56,oy-r*0.04,r*1.12,r*0.13); c.strokeStyle='rgba(150,110,40,.5)'; c.lineWidth=1; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(ox+k*r*0.2,oy+r*0.02); c.lineTo(ox+k*r*0.26,oy+r*0.32); c.stroke(); } return; }
  if(id==='flor'){ const cols=['#e46fa8','#f4c430','#ffffff','#ff9a5a','#e46fa8','#ffffff','#f4c430'];
    for(let k=0;k<7;k++){ const a=Math.PI*(1.1+k*0.13), x=ox+Math.cos(a)*r*0.78, y=oy+r*0.2+Math.sin(a)*r*0.62; if(k%2===0){ c.fillStyle='#5bbd52'; c.beginPath(); c.ellipse(x+r*0.12,y+r*0.05,r*0.12,r*0.06,a,0,Math.PI*2); c.fill(); }
      c.fillStyle=cols[k]; for(let j=0;j<5;j++){ const b=j*Math.PI*0.4+t*0.2; c.beginPath(); c.arc(x+Math.cos(b)*r*0.1,y+Math.sin(b)*r*0.1,r*0.08,0,Math.PI*2); c.fill(); } c.fillStyle='#f4a020'; c.beginPath(); c.arc(x,y,r*0.06,0,Math.PI*2); c.fill(); } return; }
  if(id==='navi'){ const sw=Math.sin(t*2)*0.06; c.beginPath(); c.moveTo(ox-r*0.7,oy+r*0.16); c.quadraticCurveTo(ox-r*0.2,oy-r*1.0,ox-r*(1.05+sw),oy-r*0.55); c.quadraticCurveTo(ox+r*0.2,oy-r*0.6,ox+r*0.7,oy+r*0.16); c.closePath(); fillOl(c,'#d93a35',2.2);
    roundRect(c,ox-r*0.82,oy+r*0.02,r*1.64,r*0.28,r*0.14); fillOl(c,'#fffaf0',2); c.beginPath(); c.arc(ox-r*(1.08+sw),oy-r*0.52,r*0.17,0,Math.PI*2); fillOl(c,'#fffaf0',1.8); }
}
function gjpAccLomo(c,id,g){ const {rx,ry,by,t}=g;
  const cuerpo=()=>{ c.beginPath(); c.ellipse(0,by,rx,ry,0,0,Math.PI*2); };
  if(id==='manta'||id==='chub'){ const x0=id==='chub'?-rx*0.95:-rx*0.55, x1=id==='chub'?rx*0.72:rx*0.42, yb=id==='chub'?by+ry*0.2:by-ry*0.05, col=id==='chub'?'#f4c430':'#c8463c';
    c.save(); cuerpo(); c.clip(); c.beginPath(); c.moveTo(x0,by-ry*1.2); c.lineTo(x1,by-ry*1.2); c.lineTo(x1,yb); c.quadraticCurveTo((x0+x1)/2,yb+ry*0.18,x0,yb); c.closePath(); c.fillStyle=col; c.fill();
    if(id==='manta'){ c.fillStyle='rgba(255,240,200,.55)'; for(let k=x0;k<x1;k+=7) c.fillRect(k,by-ry,2.2,ry*1.2); for(let k=by-ry;k<yb;k+=7) c.fillRect(x0,k,x1-x0,2.2); }
    else { c.fillStyle='#e0a820'; for(const k of [0.25,0.55]){ c.beginPath(); c.arc(x0+(x1-x0)*k,yb-ry*0.25,2,0,Math.PI*2); c.fill(); } c.fillStyle='rgba(255,255,255,.4)'; c.fillRect(x0,by-ry*0.75,x1-x0,2.5); }
    c.lineWidth=2.2; c.strokeStyle=OUT; c.stroke(); c.restore(); cuerpo(); ol(c,2.6); return; }
  if(id==='capa'){ const w=Math.sin(t*5)*ry*0.18; c.beginPath(); c.moveTo(rx*0.58,by-ry*0.8); c.quadraticCurveTo(-rx*0.2,by-ry*1.15,-rx*1.12,by-ry*0.55+w);
    c.quadraticCurveTo(-rx*1.2,by+ry*0.1+w,-rx*0.95,by+ry*0.35+w); c.quadraticCurveTo(-rx*0.2,by+ry*0.05,rx*0.38,by-ry*0.15); c.closePath(); fillOl(c,'#d93a35',2.2);
    c.save(); c.translate(-rx*0.3,by-ry*0.4); c.beginPath(); for(let k=0;k<10;k++){ const r=k%2?ry*0.14:ry*0.32, a=-Math.PI/2+k*Math.PI/5; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.closePath(); fillOl(c,'#f4c430',1.4); c.restore(); }
}

/* ---------- el armario ---------- */
async function gjPerroArmario(){
  for(;;){
    const p=P(); if(!p||!gjPerroMia()) return; const G=gcIni(p), d=G.perro; if(!d) return; const A=d.acc=d.acc||{t:[]}; A.t=A.t||[];
    const n=gcCorazones(d.pts||0), e=gjPerroEtapa(d), nav=gjAccNavidad();
    const cards=Object.keys(GJ_PERRO_SITIOS).map(s=>`<div class="wsec">${GJ_PERRO_SITIOS[s]}</div><div class="gc-tienda" style="max-height:none">${GJ_PERRO_ACC.filter(x=>x.s===s&&(!x.nav||nav||A.t.includes(x.id))).map(x=>{
      const tiene=A.t.includes(x.id), pone=A[s]===x.id, cand=!tiene&&n<x.c, img=gjPerroMini(d.raza,e,'sentado',p.color,110,{[s]:x.id});
      return `<div class="gc-esp${cand?' no':''}" data-a="${x.id}" style="${pone?'border-color:#5bbd52;background:#eefae9':''}"><img src="${img}" style="width:110px;height:99px"><div>${x.e} ${x.n}</div><small>${pone?'✅ Lo lleva puesto':tiene?'Toca para ponérselo':cand?`🔒 ${x.c} ${x.c===1?'corazón':'corazones'}`:'🔘 '+x.p}</small></div>`; }).join('')}</div>`).join('');
    let elegido=null;
    const pr=say({face:'🐕',name:d.n,speak:false,text:`El armario de ${d.n}. Tienes 🔘 ${p.coins}.`,html:`<div style="text-align:center"><img src="${gjPerroMini(d.raza,e,'sentado',p.color,200,gjPerroAcc(d))}" style="width:200px"></div><div style="max-height:46vh;overflow:auto">${cards}</div>`,
      buttons:[{t:'¡Listo!',cls:'primary'},{t:'Quitarle todo'}]});
    setTimeout(()=>document.querySelectorAll('.gc-esp[data-a]').forEach(dv=>dv.onclick=()=>{ elegido=dv.dataset.a; document.querySelector('#dlg.on .dlgbtns button').click(); }),30);
    const r=await pr;
    if(!elegido){ if(r===1){ A.cuello=A.cabeza=A.lomo=null; saveQuiet(); continue; } return; }
    const x=GJ_PERRO_ACC.find(y=>y.id===elegido); if(!x) return;
    if(A.t.includes(x.id)){ A[x.s]=A[x.s]===x.id?null:x.id; saveQuiet(); if(A[x.s]&&GC.pe){ GC.pe.st='invita'; GC.pe.tm=2; } continue; }
    if(n<x.c){ await say({face:'👒',name:'Remedios',text:`Cuando ${d.n} tenga ${x.c} ${x.c===1?'corazón':'corazones'} contigo, se dejará poner ${x.n.toLowerCase()}. ¡Dale mimos y juega con ${d.s==='h'?'ella':'él'}!`}); continue; }
    if(p.coins<x.p){ await say({face:'👒',name:'Remedios',text:`${x.n} cuesta ${x.p} botones y tienes ${p.coins}. ¡Vuelve cuando tengas más!`}); continue; }
    const ok=await say({face:'👒',name:'Remedios',text:`¿Le compras ${x.n.toLowerCase()} a ${d.n} por ${x.p} botones?`,buttons:[{t:'No'},{t:'¡Sí! 🔘 '+x.p,cls:'green'}]});
    if(ok!==1||p.coins<x.p) continue;
    p.coins-=x.p; A.t.push(x.id); A[x.s]=x.id; save('Accesorio para '+d.n+': '+x.n); sfxBuy(); if(GC.pe){ GC.pe.st='invita'; GC.pe.tm=2.2; gjGuau(d,2); }
    if(typeof updateHUD==='function') updateHUD();
  }
}
