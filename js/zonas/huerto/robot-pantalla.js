"use strict";
/* =========================================================
   ROBOT DEL HUERTO · pantalla (scr-robot)
   ---------------------------------------------------------
   openRobot(R, opts): enseña un reto (de rbGenera) con el huerto dibujado, el programa y las tarjetas.
   opts: {catalog, volver(), alGanar({estrellas, tarjetas, cesta, intentos}) → texto extra (premios), una sola vez al acabar bien}.
   Las tarjetas y Repetir funcionan como el cabezal del telar (mismas clases: cbox, repblk, ccard opc):
   tocar una tarjeta de abajo la añade donde está el recuadro azul; tocar una del programa la quita.
   Por partes (23 dic 2026): si quien abre pasa alParcial({cel, hechas}), al acabar un programa sin fallos pero con cosas
   pendientes sale «Guardar esta parte y seguir»; quien abre apunta lo hecho y vuelve a abrir la pantalla con lo que falta.
   ▶ ejecuta, 🐢 despacio, 👣 paso a paso. Esta pantalla no guarda nada: quien la abre decide qué se gana.
   Temas (R.tema, RB_TEMAS[tema]): otro aspecto con el mismo motor (el pastoreo de la granja: paquetes/granja-pastoreo.js).
   Un tema puede traer: titulo, chip, ayuda(R), mision(R), paleta [ops], ops {op:{e,n,paso}}, err {tipo:texto},
   pend(n), listo, trabajando, fondo(c,bw,bh), casilla(...como rbCasilla), robot(c,x,y,s,d,t,choque),
   abajo (alto extra bajo el tablero), encima(c,R,x0,y0,cs,bw,bh,t), alAccion(paso), alPreparar(), genera(R,seed).
   ========================================================= */
const RB_TEMAS={};
function rbTema(){ return RBZ.R&&RBZ.R.tema&&RB_TEMAS[RBZ.R.tema]||null; }
function rbOp(op){ const T=rbTema(); return (T&&T.ops&&T.ops[op])||RB_OPS[op]; }
const RBZ={vi:0,varOk:[],R:null,prog:[],sel:[],running:false,step:null,att:0,opts:{},cel:null,rob:null,vis:null,choque:null,falla:-1,brillo:-1,parte:0,raf:null,t:0,last:0,fin:null};

/* ---------- dibujo ---------- */
function rbGota(c,x,y,s){ c.beginPath(); c.moveTo(x,y-s); c.bezierCurveTo(x+s*0.9,y,x+s*0.7,y+s*0.9,x,y+s*0.9); c.bezierCurveTo(x-s*0.7,y+s*0.9,x-s*0.9,y,x,y-s); c.closePath(); c.fillStyle='#4aa3df'; c.fill(); c.strokeStyle='#2f78ad'; c.lineWidth=Math.max(1,s*0.15); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(x-s*0.25,y+s*0.25,s*0.18,0,Math.PI*2); c.fill(); }
function rbHoja(c,x,y,a,l,col){ c.save(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(l*0.5,-l*0.35,l,0); c.quadraticCurveTo(l*0.5,l*0.35,0,0); c.fillStyle=col; c.fill(); c.restore(); }
function rbBrote(c,x,y,s,triste){
  const col=triste?'#a9b54a':'#4fae4a', tallo=triste?'#8a8f3a':'#3a8a3a';
  c.strokeStyle=tallo; c.lineWidth=s*0.06; c.beginPath(); c.moveTo(x,y+s*0.18); c.lineTo(x,y-s*0.05); c.stroke();
  if(triste){ rbHoja(c,x,y-s*0.04,2.4,s*0.24,col); rbHoja(c,x,y-s*0.04,0.75,s*0.24,col); }
  else { rbHoja(c,x,y-s*0.04,-2.5,s*0.26,col); rbHoja(c,x,y-s*0.04,-0.65,s*0.26,col); }
}
function rbPlanta(c,x,y,s){ rbBrote(c,x,y,s,false); rbHoja(c,x,y+s*0.08,-2.9,s*0.2,'#5bbd52'); rbHoja(c,x,y+s*0.08,-0.25,s*0.2,'#5bbd52'); }
function rbVerdura(c,x,y,s,cul){
  if(cul==='zanahoria'){
    rbHoja(c,x,y-s*0.06,-2.1,s*0.24,'#3f9e3f'); rbHoja(c,x,y-s*0.06,-1.57,s*0.26,'#4fae4a'); rbHoja(c,x,y-s*0.06,-1.0,s*0.24,'#3f9e3f');
    c.fillStyle='#f08a24'; c.beginPath(); c.moveTo(x-s*0.15,y-s*0.04); c.lineTo(x+s*0.15,y-s*0.04); c.lineTo(x,y+s*0.3); c.closePath(); c.fill();
    c.strokeStyle='#c96a12'; c.lineWidth=s*0.03; for(const k of [0.06,0.14]){ c.beginPath(); c.moveTo(x-s*0.09+k*s*0.3,y+s*k); c.lineTo(x+s*0.03,y+s*k); c.stroke(); }
  } else if(cul==='lechuga'){
    for(const [dx,dy,r,col] of [[-0.13,0.05,0.17,'#7cc65a'],[0.13,0.05,0.17,'#7cc65a'],[0,-0.06,0.18,'#93d66b'],[0,0.1,0.15,'#a8e07c']]){ c.fillStyle=col; c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,Math.PI*2); c.fill(); }
    c.strokeStyle='#5ea544'; c.lineWidth=s*0.025; c.beginPath(); c.arc(x,y+s*0.02,s*0.09,0,Math.PI*2); c.stroke();
  } else if(cul==='tomate'){
    rbPlanta(c,x,y,s*1.05);
    for(const [dx,dy] of [[-0.14,0.02],[0.13,-0.06],[0.04,0.14]]){ c.fillStyle='#e4423a'; c.beginPath(); c.arc(x+dx*s,y+dy*s,s*0.1,0,Math.PI*2); c.fill(); c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.arc(x+dx*s-s*0.03,y+dy*s-s*0.03,s*0.025,0,Math.PI*2); c.fill(); }
  } else if(cul==='col'){
    for(const [dx,dy,r,col] of [[-0.12,0.06,0.16,'#9fd39a'],[0.12,0.06,0.16,'#9fd39a'],[0,-0.05,0.2,'#c4e8b5'],[0,0.05,0.16,'#b2e0a5']]){ c.fillStyle=col; c.beginPath(); c.arc(x+dx*s,y+dy*s,r*s,0,Math.PI*2); c.fill(); }
    c.strokeStyle='#7fb878'; c.lineWidth=s*0.025; for(const a of [-0.6,0,0.6]){ c.beginPath(); c.moveTo(x,y+s*0.08); c.quadraticCurveTo(x+Math.sin(a)*s*0.08,y-s*0.04,x+Math.sin(a)*s*0.17,y-s*0.15); c.stroke(); }
  } else if(cul==='haba'){
    rbPlanta(c,x,y-s*0.04,s*0.9);
    for(const [dx,a] of [[-0.12,0.5],[0.12,-0.5]]){ c.save(); c.translate(x+dx*s,y+s*0.12); c.rotate(a); c.fillStyle='#6cbf4a'; c.beginPath(); c.ellipse(0,0,s*0.07,s*0.2,0,0,Math.PI*2); c.fill(); c.fillStyle='#8fd66a'; for(const k of [-0.1,0,0.1]){ c.beginPath(); c.arc(0,k*s,s*0.035,0,Math.PI*2); c.fill(); } c.restore(); }
  } else if(cul==='fresa'){
    rbHoja(c,x-s*0.04,y-s*0.04,-2.6,s*0.22,'#4fae4a'); rbHoja(c,x+s*0.04,y-s*0.04,-0.5,s*0.22,'#4fae4a');
    for(const [dx,dy] of [[-0.12,0.1],[0.12,0.08]]){ const fx=x+dx*s, fy=y+dy*s; c.fillStyle='#e2343f'; c.beginPath(); c.moveTo(fx-s*0.09,fy-s*0.05); c.quadraticCurveTo(fx,fy-s*0.1,fx+s*0.09,fy-s*0.05); c.quadraticCurveTo(fx+s*0.08,fy+s*0.08,fx,fy+s*0.13); c.quadraticCurveTo(fx-s*0.08,fy+s*0.08,fx-s*0.09,fy-s*0.05); c.fill();
      c.fillStyle='#ffe28a'; for(const [a,b] of [[-0.04,0],[0.03,0.02],[0,0.07],[-0.02,0.04]]){ c.beginPath(); c.arc(fx+a*s,fy+b*s,s*0.012,0,Math.PI*2); c.fill(); } c.fillStyle='#3f9e3f'; c.beginPath(); c.ellipse(fx,fy-s*0.07,s*0.06,s*0.025,0,0,Math.PI*2); c.fill(); }
  } else if(cul==='maiz'){
    rbHoja(c,x,y+s*0.18,-2.2,s*0.3,'#5aa845'); rbHoja(c,x,y+s*0.18,-0.9,s*0.3,'#5aa845');
    c.fillStyle='#f6cf3d'; c.beginPath(); c.ellipse(x,y-s*0.02,s*0.09,s*0.22,0,0,Math.PI*2); c.fill();
    c.strokeStyle='#d9a91c'; c.lineWidth=s*0.015; for(const k of [-0.12,-0.04,0.04,0.12]){ c.beginPath(); c.moveTo(x-s*0.08,y+k*s); c.lineTo(x+s*0.08,y+k*s); c.stroke(); } c.beginPath(); c.moveTo(x,y-s*0.22); c.lineTo(x,y+s*0.18); c.stroke();
    rbHoja(c,x-s*0.02,y+s*0.15,-1.95,s*0.2,'#7cc65a'); rbHoja(c,x+s*0.02,y+s*0.15,-1.2,s*0.2,'#7cc65a');
  } else {
    rbHoja(c,x+s*0.05,y-s*0.12,-0.8,s*0.22,'#4fae4a');
    c.fillStyle='#f39a2b'; c.beginPath(); c.ellipse(x,y+s*0.06,s*0.24,s*0.18,0,0,Math.PI*2); c.fill();
    c.strokeStyle='#d07a14'; c.lineWidth=s*0.03; for(const k of [-0.1,0,0.1]){ c.beginPath(); c.ellipse(x+k*s,y+s*0.06,s*0.05,s*0.17,0,0,Math.PI*2); c.stroke(); }
    c.fillStyle='#6b8e23'; c.fillRect(x-s*0.02,y-s*0.15,s*0.04,s*0.06);
  }
}
function rbBrillo(c,x,y,s,t){ const a=0.5+0.5*Math.sin(t*4+x*0.1); c.fillStyle=`rgba(255,236,120,${0.55*a})`; c.beginPath(); for(let k=0;k<8;k++){ const r=k%2?s*0.05:s*0.13, an=k*Math.PI/4+t; c.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r); } c.closePath(); c.fill(); }
function rbRobot(c,x,y,s,d,t,choque){
  const bob=Math.sin(t*5)*s*0.015;
  c.save(); c.translate(x,y+bob);
  if(choque) c.translate(Math.sin(t*60)*s*0.04,0);
  // flecha amarilla: hacia dónde mira
  c.save(); c.rotate(d*Math.PI/2); c.fillStyle='#f4c430'; c.strokeStyle='#b58a10'; c.lineWidth=s*0.025;
  c.beginPath(); c.moveTo(0,-s*0.47); c.lineTo(s*0.13,-s*0.33); c.lineTo(-s*0.13,-s*0.33); c.closePath(); c.fill(); c.stroke(); c.restore();
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,s*0.3,s*0.26,s*0.07,0,0,Math.PI*2); c.fill();
  // ruedas
  c.fillStyle='#3d4a5c'; roundRect(c,-s*0.3,s*0.12,s*0.14,s*0.2,s*0.05); c.fill(); roundRect(c,s*0.16,s*0.12,s*0.14,s*0.2,s*0.05); c.fill();
  // cuerpo
  c.fillStyle=choque?'#e4574f':'#5bb7b0'; c.strokeStyle='#2f7d78'; c.lineWidth=s*0.035;
  roundRect(c,-s*0.24,-s*0.2,s*0.48,s*0.44,s*0.12); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.3)'; roundRect(c,-s*0.19,-s*0.16,s*0.2,s*0.08,s*0.04); c.fill();
  // antena
  c.strokeStyle='#2f7d78'; c.lineWidth=s*0.03; c.beginPath(); c.moveTo(0,-s*0.2); c.lineTo(0,-s*0.3); c.stroke();
  c.fillStyle='#e4574f'; c.beginPath(); c.arc(0,-s*0.32,s*0.04,0,Math.PI*2); c.fill();
  // pantalla y ojos (miran hacia d)
  c.fillStyle='#24323f'; roundRect(c,-s*0.17,-s*0.08,s*0.34,s*0.2,s*0.06); c.fill();
  const ox=RB_DIRS[d][0]*s*0.04, oy=RB_DIRS[d][1]*s*0.03;
  c.fillStyle=choque?'#ffd0cc':'#8ff0e6';
  if(choque){ c.font=`bold ${s*0.12}px sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('× ×',0,s*0.02); }
  else { c.beginPath(); c.arc(-s*0.07+ox,s*0.02+oy,s*0.035,0,Math.PI*2); c.arc(s*0.07+ox,s*0.02+oy,s*0.035,0,Math.PI*2); c.fill(); }
  c.restore();
}
function rbCasilla(c,R,cel,i,x0,y0,cs,t,marca){
  const x=x0+(i%R.w)*cs, y=y0+Math.floor(i/R.w)*cs, m=cs*0.05, s=cs, cx=x+cs/2, cy=y+cs/2, k=cel[i];
  c.fillStyle=k.t==='hueco'?'#94633b':'#a8754a'; roundRect(c,x+m,y+m,cs-2*m,cs-2*m,cs*0.14); c.fill();
  c.strokeStyle='rgba(80,45,20,.25)'; c.lineWidth=cs*0.03; for(const f of [0.3,0.5,0.7]){ c.beginPath(); c.moveTo(x+cs*0.18,y+cs*f); c.lineTo(x+cs*0.82,y+cs*f); c.stroke(); }
  if(marca) { c.strokeStyle='#f4c430'; c.lineWidth=cs*0.06; roundRect(c,x+m*1.5,y+m*1.5,cs-3*m,cs-3*m,cs*0.13); c.stroke(); }
  if(k.p){ c.fillStyle='#9aa3ad'; c.beginPath(); c.ellipse(cx,cy+s*0.05,s*0.3,s*0.22,0,0,Math.PI*2); c.fill(); c.fillStyle='#b9c1c9'; c.beginPath(); c.ellipse(cx-s*0.05,cy-s*0.01,s*0.2,s*0.13,0,0,Math.PI*2); c.fill(); c.strokeStyle='#6f7882'; c.lineWidth=s*0.03; c.beginPath(); c.ellipse(cx,cy+s*0.05,s*0.3,s*0.22,0,0,Math.PI*2); c.stroke(); return; }
  const t_=k.t;
  if(t_==='hueco'){ c.fillStyle='#6e4426'; c.beginPath(); c.ellipse(cx,cy+s*0.05,s*0.16,s*0.08,0,0,Math.PI*2); c.fill(); return; }
  if(t_==='sem'||t_==='sw'){
    c.setLineDash([s*0.06,s*0.05]); c.strokeStyle='#fff6dc'; c.lineWidth=s*0.04; c.beginPath(); c.arc(cx,cy,s*0.24,0,Math.PI*2); c.stroke(); c.setLineDash([]);
    c.fillStyle='#6b4423'; c.beginPath(); c.ellipse(cx,cy,s*0.07,s*0.045,0.5,0,Math.PI*2); c.fill(); c.fillStyle='#8a5a30'; c.beginPath(); c.ellipse(cx-s*0.01,cy-s*0.01,s*0.035,s*0.02,0.5,0,Math.PI*2); c.fill();
    if(t_==='sw') rbGota(c,x+cs*0.78,y+cs*0.24,s*0.1);
    if(k.c&&RB_CULT_E[k.c]){ c.font=`${s*0.24}px sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(RB_CULT_E[k.c],x+cs*0.24,y+cs*0.76); } // qué semilla es
    return;
  }
  if(t_==='sed'||t_==='sed2'){ if(t_==='sed2') rbBrote(c,cx,cy+s*0.05,s*0.8,true); else rbBrote(c,cx,cy+s*0.02,s,true);
    c.fillStyle='#fff'; c.strokeStyle='#4aa3df'; c.lineWidth=s*0.025; c.beginPath(); c.arc(x+cs*0.76,y+cs*0.25,s*0.14,0,Math.PI*2); c.fill(); c.stroke(); rbGota(c,x+cs*0.76,y+cs*0.24,s*0.08); return; }
  if(t_==='ok'){ rbPlanta(c,cx,cy+s*0.03,s*0.95); return; }
  if(t_==='peq'){ rbPlanta(c,cx,cy+s*0.03,s*0.8); return; }
  if(t_==='mad'){ rbVerdura(c,cx,cy+s*0.02,s,k.c); rbBrillo(c,x+cs*0.8,y+cs*0.2,s,t); }
}
function rbV(){ const R=RBZ.R; return R&&R.vars?R.vars[RBZ.vi]||R.vars[0]:R; } // el huerto que se está mirando
function rbDibuja(){
  const cv=$('#rb-cv'); if(!cv||!RBZ.R) return;
  const R=rbV(), W=Math.min(640,(cv.parentElement&&cv.parentElement.clientWidth)||400), dpr=dprJuego(2);
  const T=rbTema(), cs=Math.min(96,(W-24)/R.w), bw=cs*R.w+24, bh=cs*R.h+24+(T&&T.abajo?T.abajo(cs):0);
  if(cv.width!==Math.round(bw*dpr)||cv.height!==Math.round(bh*dpr)){ cv.width=Math.round(bw*dpr); cv.height=Math.round(bh*dpr); cv.style.width=bw+'px'; cv.style.height=bh+'px'; }
  const c=cv.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0); c.clearRect(0,0,bw,bh);
  // valla de madera y césped
  c.fillStyle='#8ccf6c'; roundRect(c,0,0,bw,bh,18); c.fill(); if(T&&T.fondo) T.fondo(c,bw,bh,cs,R);
  c.strokeStyle='#b07a45'; c.lineWidth=6; roundRect(c,5,5,bw-10,bh-10,14); c.stroke();
  c.fillStyle='#c99560'; for(let k=0;k<=R.w;k++){ roundRect(c,12+k*cs-4,2,8,12,3); c.fill(); roundRect(c,12+k*cs-4,bh-14,8,12,3); c.fill(); }
  for(let k=0;k<=R.h;k++){ roundRect(c,2,12+k*cs-4,12,8,3); c.fill(); roundRect(c,bw-14,12+k*cs-4,12,8,3); c.fill(); }
  const cel=RBZ.cel||R.cel;
  for(let i=0;i<R.w*R.h;i++) (T&&T.casilla||rbCasilla)(c,R,cel,i,12,12,cs,RBZ.t,i===RBZ.brillo);
  if(RBZ.falla>=0){ const x=12+(RBZ.falla%R.w)*cs, y=12+Math.floor(RBZ.falla/R.w)*cs; c.strokeStyle='#e4423a'; c.lineWidth=cs*0.08; roundRect(c,x+4,y+4,cs-8,cs-8,cs*0.14); c.stroke(); }
  const v=RBZ.vis||{x:R.ini.x,y:R.ini.y,d:R.ini.d};
  (T&&T.robot||rbRobot)(c,12+(v.x+0.5)*cs,12+(v.y+0.5)*cs,cs,v.d,RBZ.t,!!RBZ.choque);
  if(T&&T.encima) T.encima(c,R,12,12,cs,bw,bh,RBZ.t);
  if(RBZ.choque){ c.font=`${cs*0.4}px sans-serif`; c.textAlign='center'; c.textBaseline='middle'; const [dx,dy]=RB_DIRS[v.d]; c.fillText('💥',12+(v.x+0.5+dx*0.5)*cs,12+(v.y+0.5+dy*0.5)*cs); }
}
function rbBucle(now){
  if(curScreen!=='robot'){ RBZ.raf=null; return; }
  const dt=Math.min(0.05,(now-(RBZ.last||now))/1000); RBZ.last=now; RBZ.t+=dt;
  if(RBZ.rob){ RBZ.vis=RBZ.vis||Object.assign({},RBZ.rob); const k=Math.min(1,dt*12); RBZ.vis.x+=(RBZ.rob.x-RBZ.vis.x)*k; RBZ.vis.y+=(RBZ.rob.y-RBZ.vis.y)*k; RBZ.vis.d=RBZ.rob.d; }
  rbDibuja(); RBZ.raf=requestAnimationFrame(rbBucle);
}

/* ---------- programa (como el cabezal) ---------- */
/* RBZ.sel: camino hasta la caja donde se añade; un número = el cuerpo de ese bloque, «3e» = el «si no» del bloque 3 */
function rbCurList(){ let l=RBZ.prog; for(const s of RBZ.sel){ const e=typeof s==='string', n=l[parseInt(s)]; if(!n||!(e?n.els:n.body)){ RBZ.sel=[]; return RBZ.prog; } l=e?n.els:n.body; } return l; }
function rbCondBtn(n,R,locked){ const C=RB_CONDS[n.cond]||RB_CONDS.sed, b=el('button','sicond',`${C.e} ${C.c}`); b.title=C.n;
  b.onclick=ev=>{ ev.stopPropagation(); if(locked) return; const L=(R.conds&&R.conds.length?R.conds:['sed']); n.cond=L[(L.indexOf(n.cond)+1)%L.length]; beep(560,0.04); rbLimpiaEstado(); rbRender(); }; return b; }
function rbCarta(op){ const o=rbOp(op), c=el('div','ccard opc rbc rb-'+op); c.innerHTML=`<span>${o.e}</span><small>${o.n}</small>`; return c; }
function rbRenderProg(list,path,locked){
  const box=el('div','cbox'+(!locked&&path.join(',')===RBZ.sel.join(',')?' sel':''));
  if(!list.length) box.append(el('span','empty',path.length?'Toca aquí y añade lo que se repite':((rbTema()||{}).vacio||'Toca las tarjetas de abajo para programar al robot…')));
  list.forEach((n,i)=>{
    if(n.op==='if'){
      const b=el('div','repblk siblk'); n._el=b;
      const del=el('button','','✖'); del.onclick=ev=>{ ev.stopPropagation(); if(locked) return; list.splice(i,1); RBZ.sel=[]; beep(300,0.05); rbRender(); };
      const hd=el('div','rephead'); hd.append(el('span','','❓ Si'),rbCondBtn(n,RBZ.R,locked),el('span','','→'),del); b.append(hd);
      b.append(rbRenderProg(n.body,path.concat(i),locked));
      if(n.els){ b.append(el('div','sino','si no →')); b.append(rbRenderProg(n.els,path.concat(i+'e'),locked)); }
      box.append(b); return;
    }
    if(n.op==='hasta'){
      const b=el('div','repblk hastablk'); n._el=b;
      const vu=el('span','vuelta',''); n._cnt=vu;
      const del=el('button','','✖'); del.onclick=ev=>{ ev.stopPropagation(); if(locked) return; list.splice(i,1); RBZ.sel=[]; beep(300,0.05); rbRender(); };
      const hd=el('div','rephead'); hd.append(el('span','','🔁 Repetir hasta la valla'),del,vu); b.append(hd);
      b.append(rbRenderProg(n.body,path.concat(i),locked)); box.append(b); return;
    }
    if(n.op==='rep'){
      const b=el('div','repblk'); n._el=b;
      const hd=el('div','rephead'); hd.append(el('span','','🔁 Repetir ×'));
      const vu=el('span','vuelta',''); n._cnt=vu;
      const mi=el('button','','–'), num=el('span','n',String(n.n)), pl=el('button','',' +'), del=el('button','','✖');
      mi.onclick=ev=>{ ev.stopPropagation(); if(locked) return; n.n=Math.max(2,n.n-1); rbRender(); };
      pl.onclick=ev=>{ ev.stopPropagation(); if(locked) return; n.n=Math.min(12,n.n+1); rbRender(); };
      del.onclick=ev=>{ ev.stopPropagation(); if(locked) return; list.splice(i,1); RBZ.sel=[]; beep(300,0.05); rbRender(); };
      hd.append(mi,num,pl,del,vu); b.append(hd);
      b.append(rbRenderProg(n.body,path.concat(i),locked)); box.append(b);
    } else {
      const c=rbCarta(n.op); n._el=c;
      c.onclick=ev=>{ ev.stopPropagation(); if(locked) return; list.splice(i,1); beep(300,0.05); rbRender(); };
      box.append(c);
    }
  });
  box.onclick=ev=>{ ev.stopPropagation(); if(locked) return; RBZ.sel=path; rbRender(); };
  return box;
}
/* tope de tarjetas: 40; el trabajo de hoy puede necesitar más (parcela llena), y siempre cabe la solución con holgura */
function rbTope(R){ return Math.max(40,(R.best||0)+12); }
function rbAdd(node){
  if(RBZ.running||RBZ.step) return;
  const n=rbCuenta(RBZ.prog);
  if(n>=rbTope(RBZ.R)){ toast(RBZ.opts.alParcial?'¡Qué programa tan largo! Pulsa ▶ y haz el resto en otra parte.':'¡Programa demasiado largo! Usa 🔁 Repetir.'); return; }
  if(RBZ.R.max&&n>=RBZ.R.max){ toast(`¡Solo caben ${RBZ.R.max} tarjetas! Usa 🔁 Repetir.`); return; }
  const l=rbCurList(); l.push(node); if(node.body) RBZ.sel=RBZ.sel.concat(l.length-1);
  rbLimpiaEstado(); beep(640,0.05); rbRender();
}
function rbLimpiaEstado(){ if(RBZ.running||RBZ.step) return; const V=rbV(); RBZ.cel=null; RBZ.rob={x:V.ini.x,y:V.ini.y,d:V.ini.d}; RBZ.choque=null; RBZ.falla=-1; RBZ.brillo=-1; RBZ.fin=null; RBZ.parte=0; const T=rbTema(); if(T&&T.alLimpiar) T.alLimpiar(); }
function rbPaleta(){
  const R=RBZ.R, T=rbTema(), ops=(R.modo==='flechas'?['U','R','D','L']:['F','TL','TR']).concat(T&&T.paleta?T.paleta:['P','W','H']);
  const pal=el('div','palette'); ops.forEach(op=>{ const c=rbCarta(op); c.onclick=()=>rbAdd({op}); pal.append(c); });
  if(rbConRepetir(R.modo,R.nivel)){ const rc=el('div','ccard opc'); rc.style.background='#fff3e0'; rc.innerHTML='<span>🔁</span><small>Repetir</small>'; rc.onclick=()=>rbAdd({op:'rep',n:2,body:[]}); pal.append(rc); }
  if(R.modo==='si'){ // condiciones
    const C=(R.conds&&R.conds.length?R.conds:['sed']);
    if(R.nivel>=5||R.trabajo){ const h=el('div','ccard opc'); h.style.background='#fff3e0'; h.innerHTML='<span>🔁</span><small>Hasta la valla</small>'; h.onclick=()=>rbAdd({op:'hasta',body:[]}); pal.append(h); }
    const si=el('div','ccard opc'); si.style.background='#f3ecff'; si.innerHTML='<span>❓</span><small>Si…</small>'; si.onclick=()=>rbAdd({op:'if',cond:C[0],body:[]}); pal.append(si);
    if(R.sino||R.nivel>=6||R.trabajo){ const sn=el('div','ccard opc'); sn.style.background='#f3ecff'; sn.innerHTML='<span>❓</span><small>Si… / si no</small>'; sn.onclick=()=>rbAdd({op:'if',cond:C[0],body:[],els:[]}); pal.append(sn); }
  }
  return pal;
}
function rbRender(){
  const R=RBZ.R, Rt=$('#rb-right'); Rt.innerHTML='';
  const locked=RBZ.running||!!RBZ.step||!!(RBZ.fin&&RBZ.fin.ok);
  rbPestanas(locked);
  Rt.append(el('div','lbl',(rbTema()||{}).programa||'Programa del robot'));
  Rt.append(rbRenderProg(RBZ.prog,[],locked));
  Rt.append(el('div','counter',`Tarjetas usadas: ${rbCuenta(RBZ.prog)}`+(R.max?` · 📦 caben ${R.max}`:'')+` · ⭐⭐⭐ con ${R.best} o menos`));
  Rt.append(el('div','lbl','Tarjetas'));
  Rt.append(rbPaleta());
  const act=el('div','actions');
  if(RBZ.fin&&RBZ.fin.ok){
    if(RBZ.opts.catalog){ const ot=el('button','btn primary','🔁 Otro reto'); ot.onclick=()=>openRobot(rbTema()&&rbTema().genera?rbTema().genera(R,'cat'+Date.now()):rbGenera(R.modo,R.nivel,'cat'+Date.now()),RBZ.opts); act.append(ot); }
    if(RBZ.opts.volver&&!RBZ.opts.catalog){ const sg=el('button','btn primary','Seguir ➜'); sg.onclick=()=>RBZ.opts.volver(); act.append(sg); }
    Rt.append(act); return;
  }
  if(RBZ.parte&&!RBZ.running&&!RBZ.step){ const g=el('button','btn green','✅ Guardar esta parte y seguir'); g.id='rb-parte'; g.onclick=()=>{ if(!RBZ.parte) return; const fin={cel:RBZ.cel.map(c=>({t:c.t,c:c.c})),hechas:RBZ.parte}; RBZ.parte=0; RBZ.opts.alParcial(fin); }; Rt.append(g); }
  if(RBZ.att>=3&&!RBZ.step){ const h=el('button','btn blue','💡 Pista'); h.onclick=rbPista; act.append(h); }
  if(TEST||VISIT){ const sb=el('button','btn','👁️ Solución'); sb.onclick=()=>{ RBZ.prog=rbClona(R.sol); RBZ.sel=[]; rbLimpiaEstado(); rbRender(); rbMsg(`Solución cargada (${rbCuenta(RBZ.prog)} tarjetas). Pulsa ▶.`,'good'); }; act.append(sb); }
  if(RBZ.step){
    const stop=el('button','btn','⏹ Parar'); stop.onclick=()=>{ RBZ.step=null; rbLimpiaEstado(); rbRender(); rbMsg(''); };
    const nx=el('button','btn primary','👣 Siguiente paso'); nx.onclick=rbPasoSig;
    act.append(stop,nx); Rt.append(act); return;
  }
  const clr=el('button','btn','↺ Borrar todo'); clr.onclick=()=>{ if(RBZ.running) return; RBZ.prog=[]; RBZ.sel=[]; rbLimpiaEstado(); rbRender(); rbMsg(''); };
  const stp=el('button','btn','👣 Paso a paso'); stp.onclick=rbPasoIni; stp.disabled=RBZ.running;
  const slow=el('button','btn','🐢 Despacio'); slow.onclick=()=>rbEjecuta(true); slow.disabled=RBZ.running;
  const run=el('button','btn primary','▶ ¡Adelante!'); run.onclick=()=>rbEjecuta(false); run.disabled=RBZ.running;
  act.append(clr,stp,slow,run); Rt.append(act);
}
function rbPestanas(locked){ // con varios huertos: una pestaña por huerto (✓ cuando el programa ya funciona en él)
  const box=$('#rb-vars'); if(!box) return; box.innerHTML=''; const R=RBZ.R; if(!R||!R.vars||R.vars.length<2){ box.style.display='none'; return; }
  box.style.display='';
  R.vars.forEach((V,i)=>{ const ok=RBZ.varOk[i], b=el('button',(i===RBZ.vi?'sel ':'')+(ok===true?'ok':ok===false?'mal':''),`🏡 Huerto ${i+1}${ok===true?' ✓':ok===false?' ✗':''}`);
    b.onclick=()=>{ if(locked||RBZ.running) return; RBZ.vi=i; rbLimpiaEstado(); RBZ.vis=null; rbRender(); }; box.append(b); });
}
function rbMsg(t,cls){ const m=$('#rb-msg'); m.className=cls||''; m.textContent=t||''; }

/* ---------- ejecutar ---------- */
function rbPrepara(vi){ if(vi!=null) RBZ.vi=vi; { const T=rbTema(); if(T&&T.alLimpiar) T.alLimpiar(); } const V=rbV(); RBZ.cel=V.cel.map(c=>({p:c.p,t:c.t,c:c.c})); RBZ.rob={x:V.ini.x,y:V.ini.y,d:V.ini.d}; RBZ.vis=Object.assign({},RBZ.rob); RBZ.choque=null; RBZ.falla=-1; RBZ.brillo=-1; RBZ.fin=null; RBZ.parte=0;
  return {res:rbRun(V,RBZ.prog),idx:0,vi:RBZ.vi}; }
function rbLimpiaHL(){ document.querySelectorAll('#rb-right .run').forEach(e=>e.classList.remove('run')); document.querySelectorAll('#rb-right .loopon').forEach(e=>e.classList.remove('loopon')); document.querySelectorAll('#rb-right .vuelta').forEach(e=>e.textContent=''); }
function rbAplica(S){
  const s=S.res.steps[S.idx]; rbLimpiaHL();
  (s.loops||[]).forEach(([n,k])=>{ if(n._el) n._el.classList.add('loopon'); if(n._cnt) n._cnt.textContent=n.op==='hasta'?`vuelta ${k}`:`vuelta ${k} de ${n.n}`; });
  if(s.node._el){ s.node._el.classList.add('run'); s.node._el.classList.remove('si-si','si-no'); if(s.pregunta&&!s.fin) s.node._el.classList.add(s.v?'si-si':'si-no'); }
  RBZ.rob={x:s.x,y:s.y,d:s.d};
  if(s.pregunta){ beep(s.v?760:300,0.04,'sine',0.03); }
  else if(s.choca){ RBZ.choque=true; }
  else if(s.falla){ RBZ.falla=s.y*rbV().w+s.x; }
  else if(s.act){ RBZ.cel[s.i].t=s.t; const T=rbTema(); if(T&&T.alAccion) T.alAccion(s); beep(s.act==='P'?520:s.act==='W'?700:880,0.06,'triangle',0.05); }
  else if(s.mv) beep(420,0.03,'sine',0.03);
  S.idx++;
}
function rbFin(S,todos){ // todos = lista de resultados de los huertos que se han probado (con varios huertos)
  const {err,pend}=S.res, varios=RBZ.R.vars&&RBZ.R.vars.length>1, en=varios?`En el huerto ${S.vi+1}: `:'';
  rbLimpiaHL(); RBZ.running=false; RBZ.step=null;
  if(varios) RBZ.varOk[S.vi]=!err&&!pend;
  if(err){
    rbRender(); if(err.node&&err.node._el) err.node._el.classList.add('shake');
    const T=rbTema(), m=en+((T&&T.err&&T.err[err.t])||RB_ERR[err.t]||'¡Uy! Algo no ha salido bien.'); rbMsg(m,'bad'); speakAuto(m); beep(220,0.2,'sawtooth',0.03); return;
  }
  if(pend){
    const i=RBZ.cel.findIndex(c=>RB_PEND.includes(c.t)); RBZ.brillo=i;
    if(RBZ.opts.alParcial&&!varios){ const h=RBZ.R.cel.filter((c,k)=>c.t!==RBZ.cel[k].t).length; RBZ.parte=h; // lo que ya ha quedado hecho en esta parte
      if(h){ rbRender(); const m=`¡Bien! ${h} casilla${h>1?'s':''} con trabajo hecho y ${pend>1?'quedan':'queda'} ${pend}. Guarda esta parte y haz otro programa para el resto, o añade más tarjetas a este.`; rbMsg(m,'good'); speakAuto(m); beep(660,0.1); return; } }
    rbRender(); const m=en+(rbTema()&&rbTema().pend?rbTema().pend(pend):`¡Casi! Aún queda${pend>1?'n':''} ${pend} cosa${pend>1?'s':''} por hacer. Mira la casilla que brilla.`);
    rbMsg(m,'bad'); speakAuto(m); beep(260,0.15,'sawtooth',0.03); return;
  }
  if(varios&&!todos){ rbRender(); const m=`¡En el huerto ${S.vi+1} funciona! Pulsa ▶ para probarlo en todos.`; rbMsg(m,'good'); speakAuto(m); return; }
  const cesta=(todos||[S.res]).reduce((a,r)=>a+(r.cesta||0),0);
  const n=rbCuenta(RBZ.prog), st=rbEstrellas(RBZ.R,n,RBZ.prog);
  RBZ.fin={ok:true,estrellas:st,tarjetas:n,cesta,intentos:RBZ.att,prog:rbClona(RBZ.prog),cel:RBZ.cel.map(c=>({t:c.t,c:c.c}))};
  let extra=''; if(RBZ.opts.alGanar){ try{ extra=RBZ.opts.alGanar(RBZ.fin)||''; }catch(e){ try{ apuntaFallo(e,'robot'); }catch(_){} } }
  rbRender();
  const m=(varios?`¡Funciona en los ${RBZ.R.vars.length} huertos! `:'')+(st===3?`¡Perfecto! ⭐⭐⭐ Lo has hecho con ${n} tarjetas.`:`${(rbTema()||{}).listo||'¡Huerto listo!'} ${'⭐'.repeat(st)} Con ${RBZ.R.best} tarjetas o menos conseguirías las tres estrellas.`)+(extra?' '+extra:'');
  rbMsg(m,'good'); speakAuto(m); try{ fanfare(); }catch(e){ beep(880,0.1); }
}
async function rbEjecuta(slow){
  if(RBZ.running||RBZ.step) return;
  if(!RBZ.prog.length){ rbMsg('El programa está vacío. ¡Toca las tarjetas!','bad'); return; }
  RBZ.att++; RBZ.running=true; const nv=rbVariantes(RBZ.R).length, todos=[]; RBZ.varOk=[];
  for(let vi=0;vi<nv;vi++){
    const S=rbPrepara(vi); rbRender(); rbMsg((nv>1?`🏡 Huerto ${vi+1} de ${nv}. `:'')+(slow?'🐢 Mira qué tarjeta se ilumina en cada momento…':(rbTema()||{}).trabajando||'🤖 El robot está trabajando…'));
    const n=S.res.steps.length, delay=slow?650:Math.max(nv>1?120:180,Math.min(420,(nv>1?3500:5000)/Math.max(1,n)));
    while(S.idx<n){ rbAplica(S); await new Promise(r=>setTimeout(r,delay)); if(curScreen!=='robot'){ RBZ.running=false; return; } }
    todos.push(S.res);
    if(S.res.err||S.res.pend||vi===nv-1){ rbFin(S,todos); return; }
    RBZ.varOk[vi]=true; RBZ.running=true; await new Promise(r=>setTimeout(r,500));
  }
}
function rbPasoIni(){
  if(RBZ.running) return;
  if(!RBZ.prog.length){ rbMsg('El programa está vacío. ¡Toca las tarjetas!','bad'); return; }
  RBZ.att++; RBZ.step=rbPrepara(RBZ.vi); rbRender();
  rbMsg('👣 Pulsa «Siguiente paso» y mira qué tarjeta se ilumina y qué hace el robot.');
  if(!RBZ.step.res.steps.length) rbFin(RBZ.step);
}
function rbPasoSig(){
  const S=RBZ.step; if(!S) return;
  if(S.idx<S.res.steps.length){ rbAplica(S); const s=S.res.steps[S.idx-1], o=s.node.op;
    if(s.pregunta){ rbMsg(s.fin?'🧱 Hay valla delante: se acaba el Repetir.':`❓ ¿${(RB_CONDS[s.node.cond]||{}).n||''}? ${s.v?'Sí → hace lo de dentro.':'No → '+(s.node.els?'hace lo del «si no».':'se lo salta.')}`); }
    else rbMsg(s.choca?'💥 ¡Choca!':s.falla?'❌ Ahí no puede hacer eso':o==='P'?'🌱 Planta la semilla':o==='W'?'💧 Riega':o==='H'?(rbOp('H').paso||'🧺 Recoge la verdura'):o==='TL'?'↩️ Gira a la izquierda':o==='TR'?'↪️ Gira a la derecha':'👣 Avanza una casilla'); }
  if(S.idx>=S.res.steps.length) setTimeout(()=>rbFin(S),350);
}
function rbPista(){
  const R=RBZ.R, primero=R.sol[0];
  if(R.modo==='si'){ const m=primero.op==='hasta'||(primero.body&&primero.body[0].op==='hasta')?'💡 Pista: usa 🔁 Repetir hasta la valla y, dentro, 👣 Avanza y un ❓ Si… para cada cosa que puede pasar.':'💡 Pista: dentro de un 🔁 Repetir: 👣 Avanza y luego un ❓ Si… para cada cosa (¿tiene sed?, ¿está madura?…).'; rbMsg(m); speakAuto(m); return; }
  const op=primero.op==='rep'?primero.body[0].op:primero.op;
  const m=primero.op==='rep'?`💡 Pista: puedes empezar con un 🔁 Repetir ×${primero.n} que empiece por ${rbOp(op).e} ${rbOp(op).n}.`:`💡 Pista: la primera tarjeta puede ser ${rbOp(op).e} ${rbOp(op).n}.`;
  rbMsg(m); speakAuto(m);
}

/* ---------- abrir ---------- */
function rbAyuda(R){
  const T=R.tema&&RB_TEMAS[R.tema]; if(T&&T.ayuda) return T.ayuda(R);
  if(R.modo==='si') return 'El robot anda hacia donde mira y no sabe qué se va a encontrar. Con ❓ Si… mira la casilla donde está: si se cumple, hace lo de dentro. Toca la condición del bloque para cambiarla.';
  return R.modo==='flechas'
    ? 'Toca las flechas para llevar al robot por el huerto. Cuando esté encima de una casilla, dile qué hacer: 🌱 plantar, 💧 regar o 🧺 recoger.'
    : 'El robot anda hacia donde mira (la flecha amarilla). 👣 Avanza una casilla; ↩️ y ↪️ lo giran sin moverse. Cuando esté encima de una casilla: 🌱 planta, 💧 riega o 🧺 recoge.';
}
function openRobot(R,opts={}){
  RBZ.R=R; RBZ.opts=opts; const T=rbTema(); if(T&&T.alPreparar) T.alPreparar(R,opts); RBZ.prog=opts.prog?rbClona(opts.prog):[]; RBZ.sel=[]; RBZ.running=false; RBZ.step=null; RBZ.att=0; RBZ.vis=null; RBZ.vi=0; RBZ.varOk=[]; rbLimpiaEstado();
  { const f=document.querySelector('#scr-robot .npcline .face'); if(f) f.textContent=T&&T.cara||'🤖'; }
  $('#rb-title').textContent=T&&T.titulo?T.titulo(R,opts):'🤖 Huerto del robot';
  $('#rb-chip').textContent=(opts.catalog?'🧪 ':'')+(R.trabajo?'🌱 Trabajo de hoy · ':'')+(T&&T.chip?T.chip+' · ':'')+(R.modo==='flechas'?'Flechas':R.modo==='si'?'Condiciones':'Girar')+' · nivel '+R.nivel;
  $('#rb-ask').textContent=rbAyuda(R);
  $('#rb-mision').innerHTML=`<div class="rbmis"><b>Hoy toca:</b> ${esc(T&&T.mision?T.mision(R):rbMision(R))}${R.max?` <span class="counter">· como mucho ${R.max} tarjetas</span>`:''}${opts.alParcial&&R.best>20?'<div class="counter">💡 ¿Mucho trabajo? Hazlo por partes: primero regar, luego recoger… o una zona cada vez.</div>':''}</div>`;
  rbMsg(''); show('robot'); rbRender();
  if(!RBZ.raf){ RBZ.last=0; RBZ.raf=requestAnimationFrame(rbBucle); }
  speakAuto(T&&T.mision?T.mision(R):rbMision(R));
}
$('#rb-back').onclick=()=>{ if(RBZ.running) RBZ.running=false; RBZ.step=null; if(RBZ.opts.volver) RBZ.opts.volver(); else if(RBZ.opts.catalog) openCatalog(); else show('village'); };
$('#rb-speak').onclick=()=>{ const T=rbTema(); speakNow(rbAyuda(RBZ.R)+' '+(T&&T.mision?T.mision(RBZ.R):rbMision(RBZ.R))); };
window.addEventListener('resize',()=>{ if(curScreen==='robot') rbDibuja(); });

/* ---------- catálogo de pruebas ---------- */
function rbCatCard(){
  const c=el('div','ecard'); c.style.cursor='default';
  c.innerHTML=`<div class="who">🤖</div><div class="t">Huerto del robot</div><div class="badge">Programar · nuevo</div><div class="counter">Plantar, regar y recoger con tarjetas. Usa el nivel de reto de arriba (1-10).</div>`;
  const row=el('div','choice'); row.style.justifyContent='flex-start';
  [['flechas','👧 6-7 años · flechas'],['girar','👧 8-10 años · girar'],['si','🧠 Condiciones (si…)']].forEach(([m,t])=>{ const b=el('button','',t); b.onclick=()=>{ ensureTestProfile(); openRobot(rbGenera(m,CAT_L,'cat'+Date.now()),{catalog:true}); }; row.append(b); });
  if(typeof gjPastCatalogo==='function'){ [['flechas','🐕 Pastoreo · flechas'],['girar','🐕 Pastoreo · girar']].forEach(([m,t])=>{ const b=el('button','',t); b.onclick=()=>gjPastCatalogo(m,CAT_L); row.append(b); }); }
  c.append(row); return c;
}
