"use strict";
/* =========================================================
   PAQUETE: CUMPLEAÑOS 🎂 (para cualquiera de las niñas, cada año)
   Papá pone el día, las velas y un mensaje en el modo alcalde (orden 'paq' → cumple.dia). Aquí NUNCA se escribe una fecha
   ni un nombre: el repositorio es público y todo eso vive solo en la partida.
   - Ese día: tarta y globos en la plaza, y los vecinos felicitan (a la hermana le recuerdan que la felicite).
   - Ella toca la tarta, apaga las velas una a una y recibe unos globos para su casa, botones y el mensaje de papá.
   - Si ese día no juega, la tarta la espera CU_ESPERA días más.
   Lo que se guarda (p.paq.cumple): dia={md:'MM-DD', v:velas, y:año de esas velas, m:mensaje}, dado={año:fecha}, aviso=año
   Ficha: guia/cumple.md
   ========================================================= */
const CU_ESPERA=3, CU_BOTONES=30, CUX={ocupado:false,conf:0};
const CUMPLE=paquete({ id:'cumple', nombre:'Cumpleaños', emoji:'🎂', cuando:'siempre', enchufes:{},
  info(){ const L=DB.profiles.filter(q=>q&&cuDia(q)).map(q=>q.name+': '+cuDia(q).md.split('-').reverse().join('/')); return L.length?L.join(' · '):'Sin fechas: ponlas en «Cumpleaños»'; } })||PAQUETES.find(d=>d.id==='cumple');
function cuD(p){ return ((p&&p.paq)||{}).cumple||{}; }
function cuDia(p){ const d=cuD(p).dia; return d&&d.md?d:null; }
function cuDias(a,b){ return Math.round((Date.parse(b+'T12:00:00Z')-Date.parse(a+'T12:00:00Z'))/864e5); }
/* la fiesta de p: null, o {hoy, y:año, velas, m} mientras dura */
function cuFiesta(p){
  const d=cuDia(p); if(!d) return null; const t=today(), y0=+t.slice(0,4);
  for(const y of [y0,y0-1]){ const n=cuDias(y+'-'+d.md,t); // el año anterior, por si cae a finales de diciembre
    if(n>=0&&n<=CU_ESPERA&&y>=d.y){ const dado=!!((cuD(p).dado||{})[y]); if(n>0&&dado) return null; return {hoy:n===0,y,velas:Math.max(1,Math.min(12,d.v+y-d.y)),m:d.m||'',dado}; } }
  return null;
}
function cuQuien(){ const c=P(); if(c&&!VISIT&&cuFiesta(c)) return c; return DB.profiles.find(q=>q&&cuFiesta(q))||null; }
CUMPLE.ordenes={ dia(p,v){ v=v||{}; const D=paqDatosNina(p,'cumple'); if(!v.md){ delete D.dia; return true; }
  if(!/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(v.md)||!(+v.v>=1&&+v.v<=12)||!(+v.y>2000)) return false;
  D.dia={md:v.md,v:Math.round(+v.v),y:Math.round(+v.y),m:String(v.m||'').slice(0,200)}; return true; } };

/* ---------- dibujos (sin contorno, como la maqueta) ---------- */
const CU_COL=['#ef5f6b','#ffc93c','#4fb3e8','#6cc56f','#b07be0','#ff8fc0'];
function cuGlobo(c,x,y,r,col,bx,by){
  c.strokeStyle='rgba(90,61,34,.55)'; c.lineWidth=1.3; c.beginPath(); c.moveTo(x,y+r*1.2); c.quadraticCurveTo(x+(bx-x)*0.2,(y+by)/2,bx,by); c.stroke();
  const g=c.createRadialGradient(x-r*0.35,y-r*0.45,r*0.1,x,y,r*1.25); g.addColorStop(0,shade(col,0.45)); g.addColorStop(0.45,col); g.addColorStop(1,shade(col,-0.22));
  c.fillStyle=g; c.beginPath(); c.ellipse(x,y,r,r*1.18,0,0,7); c.fill(); c.fillStyle=shade(col,-0.2); c.beginPath(); c.moveTo(x,y+r*1.12); c.lineTo(x-3,y+r*1.34); c.lineTo(x+3,y+r*1.34); c.closePath(); c.fill();
  c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(x-r*0.38,y-r*0.5,r*0.16,r*0.28,0.5,0,7); c.fill(); }
function cuRamo(c,x,y,t,n,k){ for(let i=0;i<n;i++){ const a=(i-(n-1)/2); cuGlobo(c,x+a*19+Math.sin(t*1.1+i*1.7)*3,y-92-(i%2)*24+Math.sin(t*1.4+i)*2.5,14,CU_COL[(i+k)%6],x,y-16); }
  const g=c.createLinearGradient(x-10,0,x+10,0); g.addColorStop(0,'#f6c65a'); g.addColorStop(1,'#d39327'); c.fillStyle=g; roundRect(c,x-10,y-18,20,18,4); c.fill(); c.fillStyle='#ef5f6b'; c.fillRect(x-10,y-11,20,4); }
function cuPiso(c,y,rx,ry,h,a,b){ const g=c.createLinearGradient(-rx,0,rx,0); g.addColorStop(0,shade(a,0.12)); g.addColorStop(0.45,a); g.addColorStop(1,b); c.fillStyle=g;
  c.beginPath(); c.moveTo(-rx,y-h); c.lineTo(-rx,y); c.ellipse(0,y,rx,ry,0,Math.PI,0,true); c.lineTo(rx,y-h); c.closePath(); c.fill();
  c.fillStyle='#fffaf1'; c.beginPath(); c.ellipse(0,y-h,rx,ry,0,0,7); c.fill();
  const n=Math.round(rx/6); for(let i=0;i<=n;i++){ const u=Math.PI*i/n, x=Math.cos(u)*rx, yy=y-h+Math.sin(u)*ry; c.beginPath(); c.ellipse(x*0.97,yy+3,5.2,5+(i%3)*2.4,0,0,7); c.fill(); } }
/* tarta con el pie en (0,0); on(i) = ¿está encendida la vela i? */
function cuTarta(c,t,velas,on){
  cuPiso(c,0,54,17,34,'#f59ab5','#d9688c'); for(let i=0;i<9;i++){ const u=Math.PI*(i+0.5)/9; c.fillStyle=CU_COL[i%6]; c.beginPath(); c.arc(Math.cos(u)*52,-9+Math.sin(u)*16,2.7,0,7); c.fill(); }
  cuPiso(c,-36,36,11.5,26,'#ffe2a0','#e5b45c');
  const P2=cuVelas(velas).map((q,i)=>[q[0],q[1],i]).sort((a,b)=>a[1]-b[1]);
  P2.forEach(([x,y,i])=>{ c.fillStyle=CU_COL[i%6]; roundRect(c,x-2.3,y-20,4.6,20,2); c.fill(); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(x-1.4,y-18,1.3,16);
    if(on(i)){ const f=1+Math.sin(t*9+i*2)*0.12; const g=c.createRadialGradient(x,y-26,0,x,y-26,13); g.addColorStop(0,'rgba(255,205,90,.6)'); g.addColorStop(1,'rgba(255,190,70,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y-26,13,0,7); c.fill();
      c.fillStyle='#ff9d2e'; c.beginPath(); c.ellipse(x,y-25.5,2.9,5.6*f,Math.sin(t*6+i)*0.1,0,7); c.fill(); c.fillStyle='#fff0a8'; c.beginPath(); c.ellipse(x,y-24,1.5,3*f,0,0,7); c.fill(); } }); }
function cuVelas(n){ if(n===1) return [[0,-62]]; const out=[]; for(let i=0;i<n;i++){ const a=-Math.PI/2+i/n*Math.PI*2; out.push([Math.cos(a)*26,-62+Math.sin(a)*7]); } return out; }
function cuMesa(c){ c.fillStyle='rgba(30,40,60,.2)'; c.beginPath(); c.ellipse(5,4,78,20,0,0,7); c.fill();
  const g=c.createLinearGradient(-70,0,70,0); g.addColorStop(0,'#ffffff'); g.addColorStop(0.5,'#f3ecff'); g.addColorStop(1,'#cfc0ea'); c.fillStyle=g;
  c.beginPath(); c.moveTo(-70,-38); c.lineTo(-74,-4); for(let i=0;i<8;i++) c.quadraticCurveTo(-74+(i+0.5)*18.5,8+Math.sin((i+0.5)/8*Math.PI)*16,-74+(i+1)*18.5,-4+Math.sin((i+1)/8*Math.PI)*14); c.lineTo(70,-38); c.closePath(); c.fill();
  c.fillStyle='#fffdf8'; c.beginPath(); c.ellipse(0,-38,70,21,0,0,7); c.fill(); }

/* ---------- la tarta de la plaza ---------- */
const CUP={x:1470,y:1000}; // al este de la plaza; su base cubre dos sitios de TREE_SPOTS, que se apartan mientras dura la fiesta (edPisa)
edificio({ id:'tartaCumple', ritmo:110, caja:b=>[CUP.x-150,CUP.y-175,CUP.x+150,CUP.y+40], x:CUP.x-90, y:CUP.y-34, w:180, h:42, door:[CUP.x,CUP.y+34],
  activo:()=>!!cuQuien(), ve:()=>vis(CUP.x,CUP.y-60,240), toque:()=>({x:CUP.x-80,y:CUP.y-150,w:160,h:165}),
  dibuja:c=>{ const q=cuQuien(), f=q&&cuFiesta(q); if(!f) return; c.save(); c.translate(CUP.x,CUP.y); cuRamo(c,-100,8,tGlobal,4,0); cuRamo(c,100,8,tGlobal,4,3); cuMesa(c); c.translate(0,-30); cuTarta(c,tGlobal,f.velas,()=>!f.dado); c.restore(); },
  abre:()=>openTarta(), alcalde:()=>openTarta(), mapa:{etiqueta:'🎂'} });
function cuMelodia(){ // «Cumpleaños feliz» (melodía de 1893, dominio público)
  const N={G4:392,A4:440,B4:494,C5:523,D5:587,E5:659,F5:698,G5:784}, u=300; let t=0;
  [['G4',.75],['G4',.25],['A4',1],['G4',1],['C5',1],['B4',2],['G4',.75],['G4',.25],['A4',1],['G4',1],['D5',1],['C5',2],['G4',.75],['G4',.25],['G5',1],['E5',1],['C5',1],['B4',1],['A4',1],['F5',.75],['F5',.25],['E5',1],['C5',1],['D5',1],['C5',3]]
    .forEach(([n,d])=>{ setTimeout(()=>{ beep(N[n],Math.min(1.2,d*u/1000+0.25),'triangle',0.07); beep(N[n]*2,0.3,'sine',0.02); },t); t+=d*u; }); }
async function openTarta(){
  const q=cuQuien(), f=q&&cuFiesta(q), p=P(); if(!f) return;
  const mia=p===q&&!VISIT&&!REMOTO;
  if(!mia) return say({face:'🎂',name:'Tarta de cumpleaños',text:VISIT||REMOTO?`La tarta de ${q.name}. ${f.dado?'Ya ha soplado las velas.':'Todavía no ha soplado las velas.'}`:`${f.hoy?'¡Hoy es el cumpleaños de '+q.name+'!':'Esta es la tarta de '+q.name+'.'} Las velas las sopla ella. ¿Ya le has dado un abrazo?`,buttons:[{t:VISIT||REMOTO?'Cerrar':'¡Voy!',cls:'primary'}]});
  if(f.dado) { cuMelodia(); return say({face:'🎂',name:'Tu tarta',text:'¡Qué rica está! Todo el pueblo ha comido un trozo.',buttons:[{t:'¡Ñam!',cls:'primary'}]}); }
  if(CUX.ocupado) return; CUX.ocupado=true;
  try{
    const off=new Set(), humo=[]; let fin=false; cuMelodia();
    const pr=say({face:'🎂',name:'¡Feliz cumpleaños, '+p.name+'!',text:'Piensa un deseo y toca las velas para soplarlas.',
      html:'<div style="text-align:center"><canvas id="cu-cv" width="720" height="600" style="width:360px;max-width:100%;touch-action:manipulation;cursor:pointer"></canvas></div>',buttons:[{t:'Luego'}]});
    const cv=$('#cu-cv'), c=cv.getContext('2d'), K=4, V=cuVelas(f.velas), t0=performance.now();
    const pinta=()=>{ if(!cv.isConnected) return; const t=(performance.now()-t0)/1000; c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,720,600); c.setTransform(K,0,0,K,360,470); cuTarta(c,t,f.velas,i=>!off.has(i));
      humo.forEach(([x,y,h0])=>{ const a=(t-h0)/1.3; if(a<1) for(let k=0;k<3;k++){ c.fillStyle=`rgba(150,150,165,${0.45*(1-a)})`; c.beginPath(); c.arc(x+Math.sin(a*5+k)*4,y-24-a*24-k*4,2+a*4,0,7); c.fill(); } }); requestAnimationFrame(pinta); }; pinta();
    cv.onpointerdown=ev=>{ if(fin) return; const r=cv.getBoundingClientRect(), x=((ev.clientX-r.left)/r.width*720-360)/K, y=((ev.clientY-r.top)/r.height*600-470)/K;
      let m=-1, dm=24; V.forEach(([vx,vy],i)=>{ if(off.has(i)) return; const d=Math.hypot(vx-x,(vy-16-y)*0.6); if(d<dm){ dm=d; m=i; } }); if(m<0) return;
      off.add(m); humo.push([V[m][0],V[m][1],(performance.now()-t0)/1000]); beep(260,0.18,'sine',0.05);
      if(off.size>=V.length){ fin=true; setTimeout(()=>{ if(cv.isConnected) document.querySelector('#dlg.on .dlgbtns button').click(); },1100); } };
    await pr; if(!fin||P()!==p||VISIT||cuD(p).dado&&cuD(p).dado[f.y]) return;
    const D=paqDatosNina(p,'cumple'); D.dado=D.dado||{}; D.dado[f.y]=today(); p.inv.fu_cu_globos=(p.inv.fu_cu_globos||0)+1; p.coins+=CU_BOTONES; p.counters.earned=(p.counters.earned||0)+CU_BOTONES;
    addNews(p,'🎂','ha soplado las velas de su tarta de cumpleaños. ¡Felicidades!'); save('Sopló las velas de su cumpleaños'); updateHUD(); fanfare(); CUX.conf=Date.now()+14000;
    await say({center:true,html:`<div class="reward"><div style="font-size:76px">🎈🎁🎈</div><div style="font-size:26px;font-weight:800">¡Felicidades, ${esc(p.name)}!</div><div style="font-size:20px">El pueblo te regala unos <b>globos</b> para tu casa y ${CU_BOTONES} botones.</div>${f.m?`<div style="font-family:'Patrick Hand',cursive;font-size:24px;margin-top:10px">«${esc(f.m)}»<br>— Papá, el alcalde</div>`:''}</div>`,buttons:[{t:'¡Gracias!',cls:'primary'}]});
  } finally { CUX.ocupado=false; }
}

/* ---------- el pueblo de fiesta ---------- */
async function cuAviso(p){ // al entrar en el pueblo, una vez
  if(CUX.ocupado||!p||p!==P()||VISIT||REMOTO||curScreen!=='village'||document.querySelector('#dlg.on')) return;
  const f=cuFiesta(p); if(!f||f.dado||cuD(p).aviso===f.y) return; CUX.ocupado=true;
  try{ paqDatosNina(p,'cumple').aviso=f.y; save(); fanfare();
    const r=await say({face:'🧔',name:'Papá, el alcalde',text:`¡Feliz cumpleaños, ${p.name}! Los vecinos te han preparado una sorpresa en la plaza.`,buttons:[{t:'Luego'},{t:'🎂 ¡A la plaza!',cls:'primary'}]});
    if(r===1){ andarA(player,CUP.x,CUP.y+34); player.act=()=>openTarta(); } } finally { CUX.ocupado=false; } }
CUMPLE.enchufes.pueblo=function(ctx){ const q=cuQuien(); if(!q) return {}; if(ctx&&ctx.p) setTimeout(()=>cuAviso(ctx.p),0);
  return {luz:[[CUP.x,CUP.y-70,170,0.85,1]],encima:c=>{ if(Date.now()>CUX.conf) return; for(let i=0;i<70;i++){ const x=cam.x+(seeded(i+50)*viewW+Math.sin(tGlobal*2+i)*16), y=cam.y+((seeded(i+80)*viewH+tGlobal*(70+seeded(i+7)*60))%viewH); c.save(); c.translate(x,y); c.rotate(tGlobal*3+i); c.fillStyle=CU_COL[i%6]; c.fillRect(-4,-2.5,8,5); c.restore(); } }}; };
const CU_FRASES={rosa:'He cosido los manteles de la fiesta.',tomas:'He puesto flores en la mesa.',coco:'¡He hinchado todos los globos yo solo!',bruno:'La tarta la he hecho yo. Lleva fresa y mucho cariño.',lia:'He medido la mesa para que quepa la tarta.',rufo:'He montado la mesa de la plaza.',nube:'¡Me encantan las fiestas!',hilo:'Bip bip. Detecto una tarta en la plaza.'};
function cuSaludo(p){ const f=cuFiesta(p); return f&&f.hoy?`¡Feliz cumpleaños, ${p.name}!`:''; }
CUMPLE.enchufes.vecino=function(n,p){ const q=cuQuien(), f=q&&cuFiesta(q); if(!f||!f.hoy) return null; const x=CU_FRASES[n.k]||'';
  return q===p?`¡Feliz cumpleaños, ${p.name}! ${x}`:`¡Hoy es el cumpleaños de ${q.name}! ${x}`; };

/* ---------- el regalo: globos para casa (se ven siempre) ---------- */
FURN.some(x=>x.k==='cu_globos')||FURN.push({k:'cu_globos',e:'🎈',n:'Globos de cumpleaños',p:0,z:'floor',paq:'cumple',regalo:1,draw(c,t){ cuRamo(c,0,0,t||0,5,0); }});

/* ---------- modo alcalde ---------- */
CUMPLE.alcalde=function(box){
  const b=box('🎂 Cumpleaños'); b.append(el('div','counter','Pon el día y ese día habrá fiesta en la plaza. Se repite cada año, con una vela más. Si no juega ese día, la tarta la espera '+CU_ESPERA+' días.'));
  DB.profiles.filter(Boolean).forEach(q=>{ const d=cuDia(q), f=cuFiesta(q), card=el('div','panel'); card.style.cssText='margin:10px 0;background:#fffaf1'; card.append(el('div','wsec',esc(q.name)));
    const y=+today().slice(0,4), man=new Date(Date.parse(today()+'T12:00:00Z')+864e5).toISOString().slice(0,10);
    const campo=(t,i)=>{ const l=el('label','lbl',t); l.style.display='block'; card.append(l,i); return i; }, inp=(type,v)=>{ const i=el('input','inputline'); i.type=type; i.value=v; i.style.cssText='font-size:17px;min-height:42px;width:100%;max-width:360px;box-sizing:border-box'; return i; };
    const fd=campo('Día de la fiesta',inp('date',d?(f?f.y:cuDias(y+'-'+d.md,today())>0?y+1:y)+'-'+d.md:man));
    const fv=campo('Velas',inp('number',d?d.v+(+fd.value.slice(0,4)-d.y):(+q.age||6)+1)); fv.min=1; fv.max=12;
    const fm=campo('Tu mensaje (lo lee al soplar las velas)',inp('text',d?d.m:'')); fm.maxLength=200;
    const row=el('div'); row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:8px'; const ok=el('button','btn green',d?'Guardar cambios':'🎂 Preparar la fiesta');
    ok.onclick=async()=>{ const v=fd.value, n=+fv.value; if(!/^\d{4}-\d\d-\d\d$/.test(v)){ toast('Elige el día'); return; } if(!(n>=1&&n<=12)){ toast('Las velas, entre 1 y 12'); return; }
      if(await alcHaz(q.id,'paq',{id:'cumple',campo:'dia',valor:{md:v.slice(5),y:+v.slice(0,4),v:n,m:fm.value.trim()}},'Fiesta de cumpleaños de '+q.name)){ toast('🎂 Fiesta preparada para '+q.name); renderAlcalde(); } };
    row.append(ok); if(d){ const no=el('button','btn','Quitar'); no.onclick=async()=>{ if(await alcHaz(q.id,'paq',{id:'cumple',campo:'dia',valor:{}},'Quitar la fiesta de '+q.name)) renderAlcalde(); }; row.append(no); }
    card.append(row); if(d) card.append(el('div','counter',f&&f.dado?'✅ Ya ha soplado las velas':'✅ Preparada')); b.append(card); });
};
