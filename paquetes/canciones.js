"use strict";
/* =========================================================
   PAQUETE: LAS CANCIONES DEL QUIOSCO 🎵 (27 dic 2026; ficha: guia/canciones.md)
   Las niñas componen pintando casillas en el quiosco de música del bulevar (cuando está construido).
   Reglas de Antonio: componen todas las que quieran, sin premio en botones (la canción es el premio); el domingo suena UNA de cada
   niña, la que ella elija, todo el día y solo al acercarse al quiosco; no entran en la música del pueblo (se volverán a oír en la
   máquina de canciones de la cafetería).
   Este archivo: datos, sonido, domingo, Tomás, informe y alcalde. La pantalla: canciones-pantalla.js.
   Datos en paqDatosNina(p,'canciones') = { l:[canción], n (cuántas ha hecho, para los ids), dom:{'2027-01-24': copia de la canción de ese domingo},
     bor (lo que tiene a medias) }. Canción = {id, t (título), a ('nana'|'marcha'|'caja'), A, B (8 casillas: '0'-'7' = do…do agudo, '-' = silencio),
     o (orden de las partes, 'AABA'), f (día en que se hizo), x (1 = quitada del cancionero; no se borra nunca)}.
   Con VISIT (papá de paseo) se trabaja con una copia (CQ_TMP) y no se guarda nada.
   ========================================================= */
const CQ_ID='canciones', CQ_PRUEBA=TEST&&new URLSearchParams(location.search).has('quiosco');
paquete({ id:CQ_ID, nombre:'Las canciones del quiosco', emoji:'🎵', cuando:{logro:()=>CQ_PRUEBA, texto:'Cuando lo enciendas'},
  info(){ return cqHecho()?`Canciones guardadas: ${DB.profiles.filter(Boolean).map(q=>`${q.name} ${cqLista(q).length}`).join(' · ')}`:'Se componen en el quiosco de música, cuando esté construido'; },
  pruebas:[{t:'🎵 Componer en el quiosco (un viernes)', q:'&quiosco&fecha=2027-01-22&dia'},{t:'🌞 El domingo en el quiosco', q:'&quiosco&fecha=2027-01-24&dia'}] });
const CQ_DEF=PAQUETES.find(d=>d.id===CQ_ID);
const CQ_NOTAS=[{n:'do',m:60,c:'#e4574f'},{n:'re',m:62,c:'#f0843c'},{n:'mi',m:64,c:'#eab320'},{n:'fa',m:65,c:'#6fba5c'},{n:'sol',m:67,c:'#35a898'},{n:'la',m:69,c:'#4a8fdc'},{n:'si',m:71,c:'#a678d6'},{n:'do',m:72,c:'#e46fa8',agudo:1}];
const CQ_FILAS={6:[5,4,2,1,0],9:[7,6,5,4,3,2,1,0]}, CQ_VACIA='--------'; // a la pequeña, cinco notas que siempre suenan bien juntas
const CQ_ACOMP={nana:{e:'🌙',n:'Nana',s:0.46},marcha:{e:'🥁',n:'Marcha',s:0.31},caja:{e:'🎁',n:'Caja de música',s:0.38}};
function cqActivo(){ return paqActivo(CQ_DEF); }
function cqHecho(){ return bvElegida()==='quiosco'&&obraHecha(GL_OPC.quiosco.obra); }
function cqListo(){ return cqActivo()&&cqHecho(); }

/* ---------- datos ---------- */
let CQ_TMP=null;
function cqL(p){ return VISIT&&p&&CQ_TMP&&CQ_TMP.v===VISIT&&CQ_TMP[p.id]||p&&p.paq&&p.paq[CQ_ID]||{}; } // solo leer
function cqD(p){ let d; if(VISIT){ if(!CQ_TMP||CQ_TMP.v!==VISIT) CQ_TMP={v:VISIT}; d=CQ_TMP[p.id]=CQ_TMP[p.id]||JSON.parse(JSON.stringify((p.paq&&p.paq[CQ_ID])||{})); } else d=paqDatosNina(p,CQ_ID); d.l=d.l||[]; d.dom=d.dom||{}; return d; }
function cqLista(p){ return (cqL(p).l||[]).filter(s=>!s.x); }
function cqPeque(p){ return p.age<=7; }
function cqNueva(p){ return {id:'',t:'',a:'nana',A:CQ_VACIA,B:CQ_VACIA,o:cqPeque(p)?'AA':'AABA',f:today()}; }
function cqCopia(s){ return JSON.parse(JSON.stringify(s)); }
function cqCuantas(s){ return (s.A+(s.o.includes('B')?s.B:'')).replace(/-/g,'').length; }
/* el domingo que viene (si hoy es domingo, el de la semana próxima) */
function cqDomingo(){ return new Date(now()).getDay()===0; }
function cqProximo(f=today()){ const d=new Date(f+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()+((7-d.getUTCDay())%7||7)); return d.toISOString().slice(0,10); }
function cqGuarda(p,s,titulo){ const d=cqD(p); s.t=String(titulo).trim().slice(0,40); let v=d.l.find(x=>x.id&&x.id===s.id); const nueva=!v;
  if(nueva){ d.n=(d.n||0)+1; s.id=(p.id+'-'+d.n); s.f=today(); v=cqCopia(s); d.l.push(v); } else Object.assign(v,cqCopia(s),{x:0});
  const q=cqProximo(); if(d.dom[q]&&d.dom[q].id===s.id) d.dom[q]=cqCopia(v); // si es la del domingo que viene, sonará como ha quedado
  d.bor=cqCopia(s); if(!VISIT){ if(nueva) logAct(p,'ca',1,0); save(nueva?'Compuso una canción':'Cambió una canción'); } return v; }
function cqElige(p,s,dia){ const d=cqD(p); d.dom[dia]=cqCopia(s); if(VISIT) return; if(dia!==today()) addNews(p,'🎵',`ha elegido su canción para el domingo: «${s.t}»`); else addNews(p,'🎵',`estrena hoy «${s.t}» en el quiosco`); save('Eligió su canción del domingo'); }
/* las canciones de hoy: una de cada niña */
function cqHoy(){ if(!cqDomingo()) return []; const f=today(); return DB.profiles.filter(Boolean).map(q=>{ const s=(cqL(q).dom||{})[f]; return s?{q,s}:null; }).filter(Boolean); }

/* ---------- el sonido: melodía + acompañamiento ----------
   Cada media parte (4 casillas) lleva el acorde que mejor le va a sus notas; al final siempre vuelve a casa (do). */
const CQ_ACORDES={C:[0,4,7],F:[5,9,12],G:[7,11,14],Am:[9,12,16],Dm:[2,5,9]};
function cqAcorde(notas,antes){ let mejor='C', pts=-99; for(const k in CQ_ACORDES){ const pc=CQ_ACORDES[k].map(x=>x%12); let v={C:0.4,G:0.25,F:0.25,Am:0.1,Dm:0}[k]-(k===antes?0.3:0); notas.forEach((n,i)=>{ if(n==='-') return; const w=[3,1,2,1][i]; v+=pc.includes(CQ_NOTAS[+n].m%12)?w:-w*0.5; }); if(v>pts){ pts=v; mejor=k; } } return mejor; }
function cqHz(m){ return 440*Math.pow(2,(m-69)/12); }
function cqMonta(s){ const A=CQ_ACOMP[s.a]?s.a:'nana', q=CQ_ACOMP[A].s, ev=[], P0=[...s.o].map(k=>s[k]||CQ_VACIA), T=P0.join(''); let ac='';
  const pon=(i,m,d,v,k)=>ev.push({t:i*q,f:cqHz(m),d:d*q,v,k});
  for(let i=0;i<T.length;i+=4){ ac=cqAcorde([...T.slice(i,i+4)],ac); const [a,b,c]=CQ_ACORDES[ac].map(x=>x+48);
    if(A==='nana'){ pon(i,a-12,3.6,0.075,'bass'); [a,b,c,b].forEach((m,j)=>pon(i+j,m,1.5,0.032)); }
    else if(A==='marcha'){ pon(i,a-12,0.9,0.1,'bass'); pon(i+2,c-24,0.9,0.085,'bass'); for(const j of [1,3]){ pon(i+j,a,0.5,0.036); pon(i+j,b,0.5,0.036); pon(i+j,c,0.5,0.03); } }
    else { pon(i,a,3.5,0.03,'bass'); [c,a+12,b,c].forEach((m,j)=>pon(i+j+0.5,m+12,1.1,0.024)); } }
  [...T].forEach((n,i)=>{ if(n==='-') return; let d=1; while(i+d<T.length&&T[i+d]==='-'&&d<3) d++; pon(i,CQ_NOTAS[+n].m+(A==='caja'?12:0),Math.min(d,3)*0.95,A==='caja'?0.07:0.085,'mel'); }); // un silencio detrás alarga la nota
  const F=T.length; pon(F,48,3,0.07,'bass'); [60,64,67].forEach(m=>pon(F,m,3,0.035)); pon(F,A==='caja'?84:72,2.6,0.05,'mel');
  ev.sort((x,y)=>x.t-y.t); return {ev,len:(F+4)*q,q,pasos:F}; }

/* tocar una vez, al momento (el quiosco y el modo alcalde). Devuelve {para(), paso()} o null si no se puede */
let CQ_SUENA=null;
function cqPara(){ const X=CQ_SUENA; CQ_SUENA=null; if(!X) return; clearTimeout(X.tm); try{ X.g.gain.cancelScheduledValues(AC.currentTime); X.g.gain.setTargetAtTime(0,AC.currentTime,0.03); setTimeout(()=>X.g.disconnect(),250); }catch(e){} if(X.fin) X.fin(); }
function cqToca(s,fin){ cqPara(); const S=sndInit(); if(!S) return null; try{ if(AC.state==='suspended') AC.resume(); }catch(e){} const M=cqMonta(s), g=AC.createGain(); g.gain.value=1.5; g.connect(S.master); const t0=AC.currentTime+0.12;
  M.ev.forEach(e=>playNote(e,t0+e.t,g)); const X={g,fin,s,paso:()=>{ const i=Math.floor((AC.currentTime-t0)/M.q); return i>=0&&i<M.pasos?i:-1; }}; X.tm=setTimeout(()=>{ if(CQ_SUENA===X) cqPara(); },(M.len+0.2)*1000); CQ_SUENA=X; return X; }
function cqNota(n){ const S=sndInit(); if(!S) return; try{ if(AC.state==='suspended') AC.resume(); }catch(e){} const g=AC.createGain(); g.gain.value=1.5; g.connect(S.master); playNote({f:cqHz(CQ_NOTAS[n].m),d:0.35,v:0.085,k:'mel'},AC.currentTime+0.01,g); setTimeout(()=>g.disconnect(),1500); }

/* ---------- el domingo: suenan al acercarse al quiosco ----------
   musicTick (js/nucleo/musica.js) toca SND.esp mientras exista, en vez de la música del pueblo; al alejarse, vuelve la de siempre. */
const CQ_CERCA=330, CQ_LEJOS=400; let CQ_CART=null;
function cqCerca(){ if(curScreen!=='village'||!AMPLIO||!cqDomingo()||!cqListo()) return false; const d=Math.hypot(player.x-BV.glorieta.x,player.y-BV.glorieta.y); return d<(CQ_CART?CQ_LEJOS:CQ_CERCA); }
function cqRonda(){ const L=cqCerca()?cqHoy():[], S=SND, si=L.length>0;
  if(!si){ if(CQ_CART){ CQ_CART.remove(); CQ_CART=null; } if(S&&S.esp){ S.esp=null; S.cur=null; S.rep=2; } return; }
  const firma=JSON.stringify(L.map(x=>x.s)); if(S&&S.on&&sndCfg().music){ if(!S.esp||S.esp.firma!==firma){ S.esp={firma,i:-1,L,sig(){ this.i=(this.i+1)%this.L.length; return cqMonta(this.L[this.i].s); }}; S.cur=null; } }
  if(!CQ_CART){ CQ_CART=el('div'); CQ_CART.id='cq-cartel'; CQ_CART.dataset.t=''; $('#scr-village').append(CQ_CART); }
  const i=S&&S.esp?Math.max(0,S.esp.i):0, a=L[i%L.length], b=L.length>1?L[(i+1)%L.length]:null, t=!sndCfg().music?`🎶 Hoy hay concierto<small>La música está apagada. Enciéndela con el botón 🎵 para oírlo.</small>`:`🎶 Suena «${esc(a.s.t)}», de ${esc(a.q.name)}${b?`<small>Después: «${esc(b.s.t)}», de ${esc(b.q.name)}</small>`:''}`;
  if(CQ_CART.dataset.t!==t){ CQ_CART.dataset.t=t; CQ_CART.innerHTML=t; } }
setInterval(()=>{ try{ cqRonda(); }catch(e){ PAQ_ERR[CQ_ID]=String(e.message||e); } },300);

/* ---------- Tomás y el tablón ---------- */
CQ_DEF.enchufes={
  vecino(n,p){ if(n.k!=='tomas'||!p||!cqListo()) return null; const w=new Date(now()).getDay(), d=cqL(p); if(w===0){ const L=cqHoy(); return L.length?`¡Hoy hay concierto en el quiosco! ${L.map(x=>`«${x.s.t}», de ${x.q.name}`).join(', y ')}. Acércate a oírlo.`:null; }
    return w>=4&&!(d.dom||{})[cqProximo()]?(cqLista(p).length?'El domingo hay concierto en el quiosco. ¿Ya sabes qué canción tuya quieres que suene?':'El domingo hay concierto en el quiosco. ¿Te vienes a componer una canción? Yo te ayudo.'):null; },
  tablon(){ if(!cqListo()) return []; const L=cqHoy(); return L.length?[{key:'cq'+today(),tipo:'evento',estilo:'kraft',emoji:'🎵',titulo:'Hoy, concierto en el quiosco',texto:`Programa: ${L.map(x=>`«${x.s.t}», de ${x.q.name}`).join(' · ')}. Todo el día, en el bulevar. Los vecinos bailan.`,firma:'Tomás, músico del quiosco',prio:40}]:[]; } };

/* ---------- informe y alcalde ---------- */
CQ_DEF.informe=function(q){ const d=(q&&q.paq&&q.paq[CQ_ID])||{}, L=(d.l||[]).filter(s=>!s.x); if(!L.length) return null; return {canciones:L.map(s=>({titulo:s.t,dia:s.f,acompanamiento:s.a,orden:s.o,A:s.A,B:s.o.includes('B')?s.B:undefined})),domingos:Object.fromEntries(Object.entries(d.dom||{}).slice(-6).map(([f,s])=>[f,s.t]))}; };
CQ_DEF.alcalde=function(box){ const b=box('🎵 Las canciones del quiosco'); if(!cqHecho()){ b.append(el('div','counter','Compondrán canciones cuando el quiosco de música del bulevar esté construido.')); return; }
  b.append(el('div','counter','Componen las que quieran. Cada domingo suena una de cada niña al acercarse al quiosco: la que ella elija.'));
  DB.profiles.filter(Boolean).forEach(q=>{ const d=(q.paq&&q.paq[CQ_ID])||{}, L=(d.l||[]).filter(s=>!s.x), f=cqDomingo()?today():cqProximo(), s0=(d.dom||{})[f]; b.append(el('div','wsec',esc(q.name)),el('div','counter',s0?`🌞 ${cqDomingo()?'Hoy suena':'Para el domingo'}: «${esc(s0.t)}»`:'Aún no ha elegido canción para el domingo.'));
    if(!L.length) b.append(el('div','counter','Todavía no ha guardado ninguna canción.')); const fila=el('div'); fila.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:6px 0'; L.slice().reverse().forEach(s=>{ const x=el('button','btn'), pon=v=>x.textContent=(v?'⏹ ':'▶ ')+s.t; pon(false); x.onclick=()=>{ if(CQ_SUENA&&CQ_SUENA.s===s) return cqPara(); if(cqToca(s,()=>pon(false))) pon(true); }; fila.append(x); }); b.append(fila); }); };
