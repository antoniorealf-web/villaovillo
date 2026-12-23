"use strict";
/* =========================================================
   GRANJA · el perro pastor (paso 10, desde el 15 dic 2026; reglas en «La granja» de las Instrucciones vivas)
   - Llega con la caseta: plano de Lía en el nivel 6 de granjera (GJ_INST.caseta, obra solo:true, 150 botones).
     Terminada, al entrar en el corral Remedios trae un cachorro (gjPerroLlega): perro o perra y nombre.
     No cuenta como tipo de animal (no está en G.an) y no se vende.
   - Cada niña tiene una raza (se guarda al llegar): Berta (grupo 9) border collie, Cintia (grupo 6) corgi.
     Collar del color de la niña. Dibujo en granja-perro-dibujo.js.
   - Datos en p.paq.granja.perro = {n, s, raza, dc, dcd, pts, ult, car, pel, tru, desde, pd, past}
     (past: pastoreo, en granja-pastoreo.js). Crece por días comidos (dc): joven con 10, adulto con 25.
     Cariño (pts, corazones como los demás): comer 2, mimos 1, pelota 2, truco 1 (una vez al día cada cosa),
     pastoreo de la semana 4. Desde el segundo día sin comer pierde 2 al día (como los demás animales).
   - Trucos por corazones (GJ_PERRO_TRUCOS): habla (0), siéntate (1), dame la pata (2), vuelta (3), hazte el muerto (4), salta (5).
   - En el corral (no se guarda, GC.pe): sigue a la niña, se sienta a su lado y la mira, ladea la cabeza, jadea,
     se tumba, olfatea, se rasca, invita a jugar, saluda a los otros animales, ladra junto a los que tienen hambre,
     espera junto a su cuenco si no ha comido, duerme en la caseta de noche, trae la pelota (tocar la pelota la
     vuelve a tirar), se pone contento con los mimos y hace sus trucos. De visita (hermana, alcalde) solo se mira.
   ========================================================= */
GJ_INST.caseta={id:'gjCaseta',n:'Caseta del perro',e:'🐕',p:150,txt:'Una caseta de madera con tejado y cojín. Cuando esté hecha, Remedios te traerá un cachorro de perro pastor.',
  forma:[{t:'r',x:-46,y:-6,w:92,h:6,c:'#7fc06a'},{t:'r',x:-26,y:-36,w:52,h:30,c:'#c99560'},{t:'p',p:[[-32,-34],[0,-58],[32,-34]],c:'#c8463c'},{t:'c',x:0,y:-14,r:10,c:'#4a2f1e'}]};
GJ_INST.caseta.obra=obra({ id:'gjCaseta', n:'Caseta del perro', e:'🐕', precio:150, txt:GJ_INST.caseta.txt, solo:true, forma:GJ_INST.caseta.forma, donde:'En tu corral de la granja.',
  cuando:()=>{ if(!gjGranjaLista()) return false; const q=P(); if(!q) return false; if(gjInst(q,'caseta')) return true; return typeof gjNivG!=='function'||gjNivG(q)>=gjNivReq('i:caseta'); } });
GJ_NIVG_X.caseta={n:'Perro pastor',e:'🐕'};

const GJ_PERRO_TRUCOS=[['habla',0,'🗣️ ¡Habla!','ladra'],['sienta',1,'🪑 ¡Siéntate!','se sienta'],['pata',2,'🐾 ¡Dame la pata!','da la pata'],['vuelta',3,'🌀 ¡Da una vuelta!','da una vuelta'],['muerto',4,'💤 ¡Hazte el muerto!','se hace el muerto'],['salta',5,'⭐ ¡Salta!','salta']];
const GJ_PERRO_IDEAS={h:['Luna','Nala','Kira','Canela','Mora','Pipa','Chispa','Lula','Brisa','Nube'],m:['Toby','Rayo','Bruno','Lucky','Nico','Trufo','Chispo','Copo','Pancho','Max']};

/* ---------- datos ---------- */
function gjPerro(q){ const G=gcLee(q); return G&&G.perro||null; }
function gjPerroRazaDe(q){ return q&&q.age<=7?'corgi':'collie'; }
function gjPerroEtapa(d){ return !d?0:(d.dc||0)>=25?2:(d.dc||0)>=10?1:0; }
function gjPerroNombreEtapa(d){ const e=gjPerroEtapa(d), h=d.s==='h'; return [h?'cachorra':'cachorro',h?'perra joven':'perro joven',h?'perra pastora':'perro pastor'][e]; }
function gjPerroTrucos(d){ const n=gcCorazones(d.pts||0); return GJ_PERRO_TRUCOS.filter(x=>n>=x[1]); }
function gjPerroMia(){ return typeof gcPuedeCuidar==='function'&&gcPuedeCuidar(); }
function gjGuau(d,n){ const cach=gjPerroEtapa(d)===0, f=cach?760:d&&d.raza==='corgi'?600:500; n=n||1;
  for(let i=0;i<n;i++) setTimeout(()=>{ beep(f,0.06,'square',0.035); setTimeout(()=>beep(f*0.78,0.08,'square',0.035),70); },i*260); }
/* subir cariño (con aviso de trucos nuevos) */
function gjPerroSube(p,n){
  const G=gcIni(p), d=G.perro; if(!d) return; const antes=gcCorazones(d.pts||0); d.pts=Math.min(100,(d.pts||0)+n); const ahora=gcCorazones(d.pts);
  const D=GC.pe; if(D) for(let i=0;i<Math.min(3,n);i++) GC_FX.push({x:D.x+(i-1)*14,y:D.y-60,t:0,d:i*0.15,e:'❤️'});
  if(ahora>antes){ if(typeof gjXp==='function') gjXp(p,'corazon'); sfxLevel(); const tr=GJ_PERRO_TRUCOS.find(x=>x[1]===ahora);
    toast(`${d.n} te quiere más: ${'❤️'.repeat(ahora)}${tr?` ¡Ha aprendido un truco: ${tr[2]}`:''}`,3600);
    if(ahora>=2) addNews(p,'🐕',`tiene a ${d.n} con ${ahora} corazones${tr?' (ya '+tr[3]+')':''}`); }
}

/* ---------- llega el cachorro ---------- */
async function gjPerroLlega(p){
  const G=gcIni(p); if(G.perro||!gjInst(p,'caseta')||curScreen!=='corral'||GC.vis) return;
  const raza=gjPerroRazaDe(p), R=GJ_PERRO_RAZA[raza];
  await say({face:'👒',name:'Remedios',text:`¡${p.name}! ¿Has visto qué caseta tan bonita te ha hecho Rufo? Pues tiene inquilino… Mira lo que traigo en la cesta.`,
    html:`<div style="text-align:center"><img src="${gjPerroMini(raza,0,'sentado',p.color)}" style="width:200px"></div><div class="counter" style="text-align:center">Es un cachorro de ${R.n.toLowerCase()}, un perro pastor.</div>`});
  await say({face:'👒',name:'Remedios',text:'Un perro pastor no es un animal más: es tu compañero. Te seguirá por el corral, avisará cuando alguien tenga hambre y, cuando crezca, te ayudará a llevar las ovejas al redil. Eso sí: necesita su comida, sus mimos y jugar contigo.'});
  let s=null;
  while(!s){ const r=await say({face:'👒',name:'Remedios',text:'¿Es perro o perra? ¡Elige tú!',buttons:[{t:'🐕 Perro',cls:'primary'},{t:'🐕 Perra',cls:'primary'}]}); s=r===1?'h':'m'; }
  const nombre=await gjPerroNombre(s,G); if(!nombre) return; // si cancela, Remedios lo vuelve a traer la próxima vez
  G.perro={n:nombre,s,raza,dc:0,pts:0,ult:null,desde:today(),past:{}};
  addNews(p,'🐕',`tiene ${s==='h'?'una cachorra':'un cachorro'} de perro pastor: ${nombre}`); save('Llegó el perro: '+nombre); fanfare();
  GC.pe=null; gjPerroPrepara(); const D=GC.pe; if(D){ D.x=GC.B-150; D.y=GC.H-70; D.st='saluda'; D.tm=2.5; }
  gcBarra();
  await say({face:'👒',name:'Remedios',text:`¡Bienvenid${s==='h'?'a':'o'}, ${nombre}! Tócal${s==='h'?'a':'o'} cuando quieras para darle de comer, hacerle mimos o tirarle la pelota. Con cada corazón aprenderá un truco nuevo.`});
}
async function gjPerroNombre(s,G){
  const ideas=GJ_PERRO_IDEAS[s].slice().sort(()=>Math.random()-.5).slice(0,6), usados=new Set(G.an.map(a=>a.n.toLowerCase()));
  const pr=say({face:'👒',name:'Remedios',speak:false,text:(s==='h'?'¿Cómo la quieres llamar?':'¿Cómo lo quieres llamar?')+' Escribe su nombre o elige una idea.',
    html:`<input class="inputline" id="gc-nom" maxlength="14" style="width:100%;font-size:22px" autocomplete="off"><div class="gc-ideas">${ideas.map(n=>`<button class="btn" data-n="${n}">${n}</button>`).join('')}</div>`,
    buttons:[{t:'Luego'},{t:'¡Ese nombre!',cls:'primary'}]});
  setTimeout(()=>document.querySelectorAll('.gc-ideas button').forEach(b=>b.onclick=()=>{ $('#gc-nom').value=b.dataset.n; }),30);
  const r=await pr; const v=(($('#gc-nom')||{}).value||'').trim().replace(/\s+/g,' '); if(r!==1) return null;
  if(!v){ await say({face:'👒',name:'Remedios',text:'¡Le hace falta un nombre! Escribe uno o elige una idea.'}); return gjPerroNombre(s,G); }
  const n=v.charAt(0).toUpperCase()+v.slice(1);
  if(usados.has(n.toLowerCase())){ await say({face:'👒',name:'Remedios',text:`Ya tienes un animal que se llama ${n}. Elige otro nombre para no confundirlos.`}); return gjPerroNombre(s,G); }
  return n;
}
/* al entrar la dueña (lo llama gcAlEntrar): llegada, y cariño que baja si lleva días sin comer */
function gjPerroAlEntrar(p){
  const G=gcIni(p), d=G.perro;
  if(!d){ if(gjInst(p,'caseta')) gcAviso(()=>gjPerroLlega(p),1400); return; }
  const hoy=today(), ult=d.ult||d.desde||hoy, debe=Math.max(0,dayNum(hoy)-dayNum(ult)-2);
  if(debe>(d.pd||0)){ d.pts=Math.max(0,(d.pts||0)-2*(debe-(d.pd||0))); d.pd=debe; saveQuiet(); }
}

/* ---------- la caseta (fondo del corral, lo llama gjInstFondo) ---------- */
const GJP_CASETA={x:112,yb:GC.H-44}, GJP_CUENCO={x:196,y:GC.H-48};
function gjPerroFondo(c,q,W,H,top){
  if(!gjInst(q,'caseta')) return; const x=GJP_CASETA.x, y=GJP_CASETA.yb, d=gcLee(q).perro, col=q.color||'#c8463c';
  c.fillStyle='rgba(60,40,20,.18)'; c.beginPath(); c.ellipse(x,y+2,70,12,0,0,Math.PI*2); c.fill();
  roundRect(c,x-54,y-74,108,74,6); c.fillStyle='#c99560'; c.fill(); ol(c,2.8);
  c.strokeStyle='rgba(120,80,40,.45)'; c.lineWidth=1.6; for(let k=1;k<5;k++){ c.beginPath(); c.moveTo(x-54,y-74+k*15); c.lineTo(x+54,y-74+k*15); c.stroke(); }
  c.beginPath(); c.moveTo(x-66,y-68); c.lineTo(x,y-118); c.lineTo(x+66,y-68); c.lineTo(x+58,y-62); c.lineTo(x,y-106); c.lineTo(x-58,y-62); c.closePath(); c.fillStyle=col; c.fill(); ol(c,2.6);
  c.beginPath(); c.moveTo(x-58,y-62); c.lineTo(x,y-106); c.lineTo(x+58,y-62); c.lineTo(x+54,y-60); c.lineTo(x-54,y-60); c.closePath(); c.fillStyle=shade(col,-0.15); c.fill();
  c.beginPath(); c.moveTo(x-26,y); c.lineTo(x-26,y-34); c.arc(x,y-34,26,Math.PI,0); c.lineTo(x+26,y); c.closePath(); c.fillStyle='#3a2416'; c.fill(); ol(c,2.4);
  c.beginPath(); c.ellipse(x,y-6,22,7,0,0,Math.PI*2); c.fillStyle='#e8c35a'; c.fill();
  // hueso en el tejado y cartel con su nombre
  c.save(); c.translate(x,y-96); c.fillStyle='#fffaf0'; roundRect(c,-12,-3,24,6,3); c.fill(); for(const s of [-1,1]) for(const t of [-1,1]){ c.beginPath(); c.arc(s*12,t*3,4,0,Math.PI*2); c.fill(); } c.restore();
  if(d){ c.font='bold 15px "Patrick Hand","Baloo 2",cursive'; const w=Math.max(54,c.measureText(d.n).width+16); roundRect(c,x-w/2,y-78,w,20,5); c.fillStyle='#fffaf0'; c.fill(); ol(c,1.8); c.fillStyle=OUT; c.textAlign='center'; c.fillText(d.n,x,y-63); }
}
function gjPerroCuenco(c,lleno){ const {x,y}=GJP_CUENCO; c.beginPath(); c.ellipse(x,y-7,18,6,0,0,Math.PI*2); c.fillStyle=lleno?'#a0622f':'#5a3a22'; c.fill(); ol(c,1.6);
  if(lleno){ c.fillStyle='#c98a4a'; for(let k=0;k<7;k++){ c.beginPath(); c.arc(x-10+k*3.3,y-9+(k%2)*2,2.4,0,Math.PI*2); c.fill(); } }
  c.beginPath(); c.moveTo(x-18,y-7); c.quadraticCurveTo(x-16,y+5,x,y+5); c.quadraticCurveTo(x+16,y+5,x+18,y-7); c.closePath(); c.fillStyle=GC.p&&GC.p.color||'#4a8fdc'; c.fill(); ol(c,1.8);
  c.fillStyle='#fff'; c.font='bold 9px sans-serif'; c.textAlign='center'; c.fillText('🦴',x,y+1); }
const GJP_TAPA=()=>GC.p&&gjInst(GC.p,'caseta')?[{x:GJP_CASETA.x-62,y:GJP_CASETA.yb-90,w:124,h:96}]:[];

/* ---------- comportamiento en el corral ---------- */
function gjPerroPrepara(){
  const q=GC.p, d=gjPerro(q); if(!d){ GC.pe=null; return; }
  if(GC.pe&&GC.pe.id===q.id) return;
  GC.pe={id:q.id,x:GJP_CASETA.x+70,y:GJP_CASETA.yb-6,tx:0,ty:0,dir:1,st:'idle',tm:1,ph:0,mv:0,z:0,cola:2,boca:1,ladea:0,mira:0,bub:null,avisoT:12,hambreT:6,flipT:0,feliz:0,pose:'sentado',sig:null};
  GC.pelota=null;
}
function gjpVa(D,x,y){ D.tx=x; D.ty=y; }
function gjpLibre(x,y){ return gcLibre(x,y)||Math.hypot(x-GJP_CASETA.x,y-GJP_CASETA.yb)<40; }
function gjpDice(D,txt,s){ D.bub={txt,t:s||1.8}; }
function gjPerroPaso(dt){
  const D=GC.pe; if(!D) return; const q=GC.p, d=gjPerro(q); if(!d){ GC.pe=null; return; }
  const yo=GC.yo, mia=gjPerroMia(), hoy=today(), noche=nightLevel()>0.55, e=gjPerroEtapa(d);
  D.tm-=dt; if(D.bub){ D.bub.t-=dt; if(D.bub.t<=0) D.bub=null; } D.flipT=Math.max(0,D.flipT-dt);
  // andar hacia el destino
  const anda=(vel)=>{ const dx=D.tx-D.x, dy=D.ty-D.y, L=Math.hypot(dx,dy); if(L<4){ D.mv=0; return true; }
    const v=Math.min(L,vel*dt); D.x+=dx/L*v; D.y+=dy/L*v; if(Math.abs(dx)>3) D.dir=dx>0?1:-1; D.mv=vel; D.ph+=dt*(vel>140?15:9)*(e===0?1.25:1); return false; };
  const cerca=(x,y,r)=>Math.hypot(D.x-x,D.y-y)<r;
  const atras=yo?[yo.x-(yo.dir||1)*84,Math.min(GC.H-36,yo.y+8)]:null;
  const bloqueante=['pelota','trae','truco','mimos','come','saluda','llega'];
  // la niña se va lejos: la sigue
  if(yo&&!bloqueante.includes(D.st)&&D.st!=='sigue'&&Math.hypot(yo.x-D.x,yo.y-D.y)>130&&!(noche&&(D.st==='duerme'||D.st==='acasa'))){ D.st='sigue'; }
  D.pose='quieto'; D.boca=0; D.cola=1.5; D.ladea=0; D.mira=0; D.feliz=0; D.z=0;
  switch(D.st){
    case 'saluda': gjpVa(D,yo?yo.x+80:GC.B*0.5,yo?yo.y:GC.H-80); { const ok=anda(200); D.pose=ok?'reverencia':'corre'; D.boca=1; D.cola=6; if(ok&&!D.sig){ D.sig=1; gjGuau(d,2); gjpDice(D,'¡Guau, guau!'); } if(D.tm<=0){ D.st='idle'; D.tm=3; D.sig=null; } } break;
    case 'sigue': { if(!yo){ D.st='idle'; break; } gjpVa(D,atras[0],atras[1]); const L=Math.hypot(D.tx-D.x,D.ty-D.y), ok=anda(L>170?210:105);
      D.pose=D.mv>140?'corre':'anda'; D.boca=D.mv>140?1:0; D.cola=4; if(ok&&!yo.mv){ D.st='idle'; D.tm=2+Math.random()*3; D.dir=yo.x>D.x?1:-1; } } break;
    case 'idle': { D.pose='sentado'; D.boca=Math.sin(GC.t*0.7)>-0.2?1:0; D.cola=yo?2.5:1.2; D.ladea=Math.sin(GC.t*0.45)>0.82?Math.sign(Math.sin(GC.t*0.9))||1:0;
      if(yo) D.dir=yo.x>D.x?1:-1;
      if(noche&&D.tm<=0){ D.st='acasa'; break; }
      D.avisoT-=dt; D.hambreT-=dt;
      if(mia&&D.avisoT<=0){ D.avisoT=22+Math.random()*10; const ham=gcLee(q).an.filter(a=>gcHambre(a)&&GC.st[a.id]); if(ham.length){ D.obj=ham[Math.floor(Math.random()*ham.length)].id; D.st='avisa'; break; } }
      if(mia&&d.ult!==hoy&&D.hambreT<=0){ D.hambreT=26; D.st='cuenco'; break; }
      if(D.tm<=0){ const r=Math.random(), cor=gcCorazones(d.pts||0);
        if(r<0.22){ D.st='tumba'; D.tm=5+Math.random()*6; }
        else if(r<0.4){ D.st='olfatea'; const a=Math.random()*6.28; let x=D.x+Math.cos(a)*110, y=D.y+Math.sin(a)*60; if(!gjpLibre(x,y)) [x,y]=gcSitio(); gjpVa(D,x,y); D.tm=6; }
        else if(r<0.52){ D.st='rasca'; D.tm=2.2; }
        else if(r<0.66&&cor>=1&&yo){ D.st='invita'; D.tm=2.4; gjGuau(d,1); gjpDice(D,'¿Jugamos?',2); }
        else if(r<0.8){ const an=gcLee(q).an.filter(a=>GC.st[a.id]); if(an.length){ D.obj=an[Math.floor(Math.random()*an.length)].id; D.st='amigo'; D.tm=9; } else D.tm=3; }
        else if(r<0.88&&cor>=3){ D.st='zoom'; D.tm=3.2; D.ang=0; D.cx=D.x; D.cy=D.y; }
        else D.tm=3+Math.random()*4; } } break;
    case 'tumba': D.pose='tumbado'; D.cola=0.6; D.boca=Math.sin(GC.t*0.5)>0.3?1:0; if(D.tm<=0){ D.st='idle'; D.tm=2; } break;
    case 'olfatea': { const ok=anda(48); D.pose=ok?'quieto':'anda'; D.mira=-1.6; D.cola=2; if(ok&&Math.random()<dt*0.8){ const a=Math.random()*6.28; gjpVa(D,D.x+Math.cos(a)*50,D.y+Math.sin(a)*30); if(!gjpLibre(D.tx,D.ty)) gjpVa(D,D.x,D.y); } if(D.tm<=0){ D.st='idle'; D.tm=2; } } break;
    case 'rasca': D.pose='rasca'; D.cola=0.5; if(D.tm<=0){ D.st='idle'; D.tm=3; } break;
    case 'invita': D.pose='reverencia'; D.boca=1; D.cola=6; if(yo) D.dir=yo.x>D.x?1:-1; if(D.tm<=0){ D.st='idle'; D.tm=4; } break;
    case 'zoom': { D.ang+=dt*4.2; gjpVa(D,D.cx+Math.cos(D.ang)*90,D.cy+Math.sin(D.ang)*40); if(!gjpLibre(D.tx,D.ty)){ D.st='idle'; D.tm=2; break; } anda(260); D.pose='corre'; D.boca=1; D.cola=7; if(D.tm<=0){ D.st='idle'; D.tm=3; } } break;
    case 'amigo': { const a=gcLee(q).an.find(x=>x.id===D.obj), s=a&&GC.st[a.id]; if(!s){ D.st='idle'; break; } gjpVa(D,s.x+(D.x<s.x?-55:55),s.y+4); const ok=anda(90); D.pose=ok?'quieto':'anda'; D.cola=3;
      if(ok){ D.dir=s.x>D.x?1:-1; D.mira=-0.8; D.boca=0; } if(D.tm<=0){ D.st='idle'; D.tm=3; } } break;
    case 'avisa': { const a=gcLee(q).an.find(x=>x.id===D.obj), s=a&&GC.st[a.id]; if(!s||!gcHambre(a)){ D.st='idle'; D.tm=2; break; } gjpVa(D,s.x+(D.x<s.x?-60:60),s.y+4); const ok=anda(170);
      D.pose=ok?'quieto':'corre'; D.boca=ok?2:1; D.cola=3; if(ok){ D.dir=s.x>D.x?1:-1; if(!D.sig){ D.sig=1; D.tm=2.4; gjGuau(d,3); gjpDice(D,`¡Guau! ¡${a.n} tiene hambre!`,2.4); } D.boca=Math.sin(GC.t*14)>0?2:0; if(D.tm<=0){ D.st='idle'; D.tm=4; D.sig=null; } } } break;
    case 'cuenco': { gjpVa(D,GJP_CUENCO.x+34,GJP_CUENCO.y+4); const ok=anda(110); D.pose=ok?'sentado':'anda'; D.dir=-1; D.cola=0.8; D.oreja=1;
      if(ok&&!D.sig){ D.sig=1; D.tm=4; gjpDice(D,'🦴 ¿Mi comida?',3); beep(880,0.12,'sine',0.02); } if(ok&&D.tm<=0){ D.st='idle'; D.tm=4; D.sig=null; } } break;
    case 'come': { gjpVa(D,GJP_CUENCO.x+30,GJP_CUENCO.y+2); const ok=anda(170); D.pose=ok?'quieto':'corre'; D.dir=-1; D.cola=5; if(ok){ D.mira=-1.8; if(Math.random()<dt*5) beep(300+Math.random()*80,0.03,'triangle',0.02); } if(D.tm<=0){ D.st='idle'; D.tm=3; GC.cuencoLleno=false; } } break;
    case 'mimos': D.pose='sentado'; D.feliz=2; D.cola=7; D.boca=1; D.ladea=Math.sin(GC.t*3); if(yo) D.dir=yo.x>D.x?1:-1; if(D.tm<=0){ D.st='idle'; D.tm=4; } break;
    case 'acasa': { if(!noche){ D.st='idle'; D.tm=2; break; } gjpVa(D,GJP_CASETA.x+6,GJP_CASETA.yb+4); const ok=anda(80); D.pose='anda'; if(ok){ D.st='duerme'; } } break;
    case 'duerme': D.pose='duerme'; D.cola=0.1; D.zzz=1; if(!noche){ D.st='idle'; D.tm=2; } break;
    case 'pelota': { const b=GC.pelota; if(!b){ D.st='idle'; break; } if(b.st==='vuela'){ gjpVa(D,b.tx,b.ty); anda(150); D.pose='corre'; D.boca=1; D.cola=6; break; }
      gjpVa(D,b.x-D.dir*8,b.y); const ok=anda(240); D.pose='corre'; D.boca=1; D.cola=7; if(ok){ b.st='boca'; D.st='trae'; } } break;
    case 'trae': { const b=GC.pelota; if(!yo||!b){ D.st='idle'; break; } gjpVa(D,yo.x+(D.x<yo.x?-72:72),yo.y+6); const ok=anda(205); D.pose='anda'; D.cola=7;
      if(ok){ b.st='pies'; b.x=D.x+(yo.x>D.x?16:-16); b.y=D.y+8; b.z=0; D.st='invita'; D.tm=2.2; D.dir=yo.x>D.x?1:-1; gjGuau(d,1); if(gjPerroMia()&&d.pel!==hoy){ d.pel=hoy; gjPerroSube(q,2); saveQuiet(); } } } break;
    case 'truco': { const T=D.seq&&D.seq[0]; if(!T){ D.st='idle'; D.tm=3; break; } T.d-=dt; D.pose=T.pose; D.boca=T.boca||1; D.cola=5; if(yo) D.dir=yo.x>D.x?1:-1;
      if(T.vuelta){ D.pose='anda'; D.ph+=dt*14; if(Math.floor(T.d*6)%2) D.dir=-D.dir; D.z=Math.abs(Math.sin(T.d*6))*6; }
      if(T.salto){ const u=1-T.d/T.dur; D.z=Math.max(0,Math.sin(u*Math.PI))*46; D.pose=u>0.1&&u<0.9?'salta':'sentado'; }
      if(T.guau&&!T.hecho){ T.hecho=1; gjGuau(d,2); gjpDice(D,'¡Guau!'); }
      if(T.d<=0) D.seq.shift(); } break;
  }
  if(D.st!=='duerme') D.zzz=0;
  // pelota volando
  const b=GC.pelota; if(b&&b.st==='vuela'){ b.u+=dt/b.dur; const u=Math.min(1,b.u); b.x=b.x0+(b.tx-b.x0)*u; b.y=b.y0+(b.ty-b.y0)*u; b.z=Math.sin(u*Math.PI)*b.alto; if(u>=1){ b.st='suelo'; b.z=0; beep(330,0.04,'sine',0.03); } }
  if(b&&b.st==='boca'){ const R=GJ_PERRO_RAZA[d.raza]; b.x=D.x; b.y=D.y; }
}
function gjPerroEntidades(E,c){
  const D=GC.pe, q=GC.p, d=gjPerro(q); if(!D||!d) return;
  const e=gjPerroEtapa(d), t=GC.t, sc=d.raza==='corgi'?1.5:1.32;
  E.push({y:D.y,d:()=>{ c.save(); c.translate(D.x,D.y-D.z);
    const pel=GC.pelota&&GC.pelota.st==='boca';
    const res=gjPerroDibuja(c,d.raza,e,{t,pose:D.pose,ph:D.ph,sc,flip:D.dir<0,blink:((t+1.7)%4.1)>3.95,boca:pel?0:D.boca,cola:D.cola,ladea:D.ladea,mira:D.mira,oreja:D.oreja||(D.mv>140?0.8:0),feliz:D.feliz,collar:q.color,pelota:pel,zzz:D.zzz,acc:typeof gjPerroAcc==='function'?gjPerroAcc(d):null});
    c.restore(); D.oreja=0;
    if(D.bub){ const hx=D.x+res.cabeza[0], hy=D.y-D.z+res.cabeza[1]-30; c.font='bold 16px "Baloo 2",sans-serif'; const w=c.measureText(D.bub.txt).width+18;
      c.globalAlpha=Math.min(1,D.bub.t*3); roundRect(c,hx-w/2,hy-30,w,28,12); c.fillStyle='#fff'; c.fill(); ol(c,2); c.beginPath(); c.moveTo(hx-6,hy-3); c.lineTo(hx+2,hy+8); c.lineTo(hx+6,hy-3); c.fillStyle='#fff'; c.fill();
      c.fillStyle=OUT; c.textAlign='center'; c.fillText(D.bub.txt,hx,hy-10); c.globalAlpha=1; } }});
  const b=GC.pelota; if(b&&b.st!=='boca'){ E.push({y:b.y,d:()=>{ c.fillStyle='rgba(60,40,20,.2)'; c.beginPath(); c.ellipse(b.x,b.y+1,8,3,0,0,Math.PI*2); c.fill(); gjpPelota(c,b.x,b.y-6-(b.z||0),7); }}); }
}
function gjPerroEncima(c){ // cuenco y etiqueta (después de las entidades)
  const D=GC.pe, q=GC.p, d=gjPerro(q); if(!D||!d) return;
  const h=(d.raza==='corgi'?60:82)*GJP_ESC[gjPerroEtapa(d)]*1.38*(D.pose==='tumbado'||D.pose==='duerme'?0.55:1);
  gcEtiqueta(c,D.x,D.y-D.z-h-14,d.n,d.pts,!GC.vis&&d.ult!==today());
}
function gjPerroFondoVivo(c){ const q=GC.p; if(!q||!gjInst(q,'caseta')) return; const d=gjPerro(q); gjPerroCuenco(c,!!d&&(d.ult===today()&&GC.cuencoLleno!==false&&GC.pe&&GC.pe.st==='come')); }
/* tocar: el perro o la pelota */
function gjPerroToca(x,y){
  const D=GC.pe, d=gjPerro(GC.p); if(!D||!d) return false; const b=GC.pelota;
  if(b&&b.st==='pies'&&Math.hypot(x-b.x,y-b.y+6)<26&&gjPerroMia()){ gjPerroTira(); return true; }
  const h=(d.raza==='corgi'?60:82)*GJP_ESC[gjPerroEtapa(d)]*1.38;
  if(Math.abs(x-D.x)<50&&y<D.y+14&&y>D.y-D.z-h-30){ gjPerroFicha(); return true; }
  return false;
}

/* ---------- acciones ---------- */
function gjPerroTira(){
  const D=GC.pe, yo=GC.yo; if(!D||!yo) return; let tx,ty; for(let i=0;i<30;i++){ tx=GC.cx+120+Math.random()*(GC.vw-240); ty=GC.top+170+Math.random()*(GC.H-GC.top-220); if(gcLibre(tx,ty)&&Math.hypot(tx-yo.x,ty-yo.y)>200) break; }
  GC.pelota={st:'vuela',x0:yo.x+(yo.dir||1)*20,y0:yo.y-4,x:yo.x,y:yo.y,tx,ty,u:0,dur:0.9+Math.hypot(tx-yo.x,ty-yo.y)/900,alto:110,z:0};
  D.st='pelota'; D.sig=null; beep(520,0.05,'triangle',0.03);
}
async function gjPerroFicha(){
  const q=GC.p, d=gjPerro(q); if(!d) return; const D=GC.pe, mia=gjPerroMia(), hoy=today(), e=gjPerroEtapa(d), n=gcCorazones(d.pts||0);
  const cor=GJ_CORAZON.map((th,i)=>i<n?(d.pts>=100?'💛':'❤️'):'🤍').join(''), dias=Math.max(0,dayNum(hoy)-dayNum(d.desde||hoy));
  const crece=e<2?`Días comidos: ${d.dc||0} de ${e===0?10:25} para ser ${e===0?(d.s==='h'?'perra joven':'perro joven'):(d.s==='h'?'perra pastora':'perro pastor')}.`:`Ya es ${d.s==='h'?'una perra pastora':'un perro pastor'} hech${d.s==='h'?'a':'o'} y derech${d.s==='h'?'a':'o'}.`;
  const tr=gjPerroTrucos(d), prox=GJ_PERRO_TRUCOS.find(x=>x[1]>n);
  const past=typeof gjPastPendiente==='function'&&gjPastPendiente(q);
  const btn=[{t:'¡Hasta luego!'}];
  if(mia){ if(d.ult!==hoy) btn.push({t:'🦴 Dar de comer',cls:'primary'}); btn.push({t:'👋 Mimos',cls:d.car!==hoy?'green':''}); btn.push({t:'🎾 Tirar la pelota'}); btn.push({t:'✨ Pedir un truco'}); if(typeof gjPerroArmario==='function') btn.push({t:'🎀 Su armario'});
    if(typeof gjPaseoPuede==='function'&&gjPaseoPuede(q)) btn.push({t:d.pasea?'🏡 Que se quede en la granja':'🦮 Llevármelo de paseo'});
    if(typeof gjPastoreo==='function') btn.push({t:past?'🐑 Pastoreo de la semana':'🐑 Practicar pastoreo',cls:past?'primary':''}); }
  if(D&&D.st==='duerme') { D.st='idle'; D.tm=1.5; gjpDice(D,'¿Mmm…?',1.5); }
  const r=await say({face:'🐕',name:d.n,speak:false,html:`<div style="text-align:center"><img src="${gjPerroMini(d.raza,e,'sentado',q.color,180,typeof gjPerroAcc==='function'?gjPerroAcc(d):null)}" style="width:190px"></div>
    <div style="font-size:20px;text-align:center"><b>${esc(d.n)}</b> · ${gjPerroNombreEtapa(d)} (${GJ_PERRO_RAZA[d.raza].n.toLowerCase()})</div>
    <div style="font-size:26px;text-align:center;margin:6px 0">${cor}</div>
    <div class="counter" style="text-align:center">${dias===0?'Ha llegado hoy.':dias===1?'Lleva 1 día contigo.':'Lleva '+dias+' días contigo.'} ${crece}</div>
    ${mia?`<div style="text-align:center;margin-top:4px">${d.ult===hoy?'✅ Hoy ya ha comido.':'🦴 Tiene hambre.'} ${d.car===hoy?'❤️ Mimos de hoy dados.':''} ${d.pel===hoy?'🎾 Ya habéis jugado.':''}</div>`:''}
    <div class="counter" style="text-align:center">✨ Trucos: ${tr.map(x=>x[2].split(' ')[0]+' '+x[3]).join(' · ')}${prox?` · con ${prox[1]} ${prox[1]===1?'corazón':'corazones'} aprenderá a ${prox[2].replace(/^\S+ ¡|!$/g,'').toLowerCase()}`:''}</div>
    ${typeof gjPastTexto==='function'?`<div class="counter" style="text-align:center">${gjPastTexto(q)}</div>`:''}`,buttons:btn});
  const t=btn[r]&&btn[r].t; if(!t||!gjPerroMia()) return;
  const p=P(), G=gcIni(p), dd=G.perro, Dn=GC.pe;
  if(t==='🦴 Dar de comer'){ if(dd.ult===hoy) return; dd.ult=hoy; dd.pd=0; const e0=gjPerroEtapa(dd); if(dd.dcd!==hoy){ dd.dc=(dd.dc||0)+1; dd.dcd=hoy; }
    gjPerroSube(p,2); logAct(p,'gc',1,0); save('Comida para '+dd.n); GC.cuencoLleno=true; if(Dn){ Dn.st='come'; Dn.tm=3.2; Dn.sig=null; } sfxBuy();
    const e1=gjPerroEtapa(dd); if(e1>e0){ if(typeof gjXp==='function') gjXp(p,'crece'); addNews(p,e1===2?'🎉':'🌱',`ha visto crecer a ${dd.n}: ya es ${gjPerroNombreEtapa(dd)}`); fanfare();
      gcAviso({face:'👒',name:'Remedios',text:`¡Mira a ${dd.n}! Ya no es ${dd.s==='h'?'una cachorra':'un cachorro'}: ahora es ${dd.s==='h'?'una':'un'} ${gjPerroNombreEtapa(dd)}.${e1===2?' ¡Y qué bien guía a las ovejas!':''}`,html:`<div style="text-align:center"><img src="${gjPerroMini(dd.raza,e1,'sentado',p.color)}" style="width:190px"></div>`},3600); } return; }
  if(t==='👋 Mimos'){ if(Dn){ Dn.st='mimos'; Dn.tm=2.8; } if(GC.yo&&Dn){ GC.yo.tx=Dn.x+(GC.yo.x<Dn.x?-72:72); GC.yo.ty=Dn.y+2; }
    for(let i=0;i<4;i++) GC_FX.push({x:(Dn?Dn.x:0)+(i-1.5)*14,y:(Dn?Dn.y:0)-70,t:0,d:i*0.25,e:i%2?'💕':'❤️'}); beep(990,0.08,'sine',0.03);
    if(dd.car!==hoy){ dd.car=hoy; gjPerroSube(p,1); saveQuiet(); } else toast(`A ${dd.n} le encantan los mimos. ¡Hoy ya te ha dado todo su cariño!`); return; }
  if(t==='🎾 Tirar la pelota'){ gjPerroTira(); if(dd.pel!==hoy) toast('🎾 ¡Cuando te traiga la pelota, tócala para tirarla otra vez!',3000); return; }
  if(t==='✨ Pedir un truco') return gjPerroTruco();
  if(t==='🎀 Su armario') return gjPerroArmario();
  if(t==='🦮 Llevármelo de paseo'||t==='🏡 Que se quede en la granja') return gjPaseoCambia(p);
  if(t.startsWith('🐑')) return gjPastoreo(p,!past);
}
async function gjPerroTruco(){
  const p=P(), G=gcIni(p), d=G.perro, D=GC.pe; if(!d||!D) return; const tr=gjPerroTrucos(d);
  const r=await say({face:'🐕',name:d.n,speak:false,text:`¿Qué le pides a ${d.n}?`,buttons:[{t:'Nada'}].concat(tr.map(x=>({t:x[2],cls:'primary'})))});
  if(!r) return; const k=tr[r-1][0];
  const S={habla:[{pose:'sentado',d:1.6,boca:2,guau:1}],sienta:[{pose:'sentado',d:2.2}],pata:[{pose:'sentado',d:0.5},{pose:'pata',d:2.2}],vuelta:[{vuelta:1,d:1.3},{pose:'sentado',d:1}],
    muerto:[{pose:'tumbado',d:0.5},{pose:'muerto',d:2.6,boca:1},{pose:'quieto',d:0.3},{pose:'sentado',d:0.8,guau:1}],salta:[{pose:'sentado',d:0.4},{salto:1,d:0.9,dur:0.9},{pose:'sentado',d:1,guau:1}]}[k];
  D.seq=S.map(x=>Object.assign({},x)); D.st='truco'; if(GC.yo){ GC.yo.dir=D.x>GC.yo.x?1:-1; }
  if(d.tru!==today()){ d.tru=today(); gjPerroSube(p,1); saveQuiet(); }
}
/* en el pueblo: el perro en el corral de su dueña (lo llama gjEnCorral) */
function gjPerroEnPueblo(c,r,q){
  const d=gjPerro(q); if(!d) return; if(typeof gjPaseoConmigo==='function'&&gjPaseoConmigo(q)) return; // está de paseo con ella
  const t=tGlobal, e=gjPerroEtapa(d), ph=q.id.length*1.3;
  const x=r.x+r.w*0.5+Math.sin(t*0.13+ph)*r.w*0.3, y=r.y+r.h*0.82+Math.sin(t*0.09+ph)*r.h*0.06, dir=Math.cos(t*0.13+ph)>0;
  const corre=Math.abs(Math.cos(t*0.13+ph))>0.35, noche=nightLevel()>0.55;
  c.save(); c.translate(noche?r.x+r.w*0.2:x,noche?r.y+r.h*0.85:y); gjPerroDibuja(c,d.raza,e,{t,pose:noche?'duerme':corre?'anda':'sentado',ph:t*9,sc:0.42,flip:!dir,collar:q.color,boca:1,cola:3,acc:typeof gjPerroAcc==='function'?gjPerroAcc(d):null}); c.restore();
}

/* ---------- alcalde e informe ---------- */
function gjPerroResumen(q){ const d=gjPerro(q); if(!d) return gjInst(q,'caseta')?{caseta:true,perro:null}:null;
  return {nombre:d.n,sexo:d.s,raza:GJ_PERRO_RAZA[d.raza].n,etapa:gjPerroNombreEtapa(d),corazones:gcCorazones(d.pts||0),cariño:d.pts||0,diasComidos:d.dc||0,comioHoy:d.ult===today(),trucos:gjPerroTrucos(d).map(x=>x[3]),
    pastoreo:typeof gjPastResumen==='function'?gjPastResumen(q):null}; }
