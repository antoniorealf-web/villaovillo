"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · motor (cargar imágenes, colocarlas y dar profundidad)
   Es el aspecto del juego desde el 24 dic 2026. Ficha: guia/maqueta.md. Si las imágenes no cargan, sale el dibujo de siempre.
   Las imágenes (maqueta/img) salen de herramientas/maqueta/. Las posiciones son las del juego: aquí no cambia ni un camino.
   ========================================================= */
const MQ={dir:'maqueta/img/', J:null, im:new Map(), pide:new Map(), tin:new Map(), bal:new Map(), lista:false, falla:'', av:0, k:1, cx:0, cy:0, W:1, H:1, kx:0, n:0, luces:[], ms:16, nieve:false, N:new Set()}; // nieve: en Navidad se usan las imágenes nevadas (img/nieve, los mismos nombres); N = cuáles hay
/* Profundidad: a cuántas unidades está «el ojo» (menos = más efecto). DB.hondo lo elige papá; de serie, suave. */
const MQ_HONDO={no:[0,'Sin efecto'],suave:[75,'Suave'],media:[46,'Media'],fuerte:[28,'Fuerte']};
function mqHondo(){ return MQ_HONDO[DB.hondo]?DB.hondo:'suave'; }
const MQ_U=68; // píxeles del mundo por unidad del modelo

/* ---------- cargar ---------- */
function mqPide(n){ // pide una imagen una sola vez; si falla la wifi, se vuelve a intentar a los 4 segundos
  if(MQ.im.has(n)) return Promise.resolve(MQ.im.get(n)); if(MQ.pide.has(n)) return MQ.pide.get(n);
  const p=(async()=>{ const r=await fetch(MQ.dir+(MQ.N.has(n.replace(/\.[ms]$/,''))?'nieve/':'')+n+'.webp?v='+(MQ.J.v||1)); if(!r.ok) throw new Error('falta la imagen '+n); let b=await createImageBitmap(await r.blob());
    if(/^suelo-\d/.test(n)){ const k0=MQ.k, e=MQ_U/100*k0, v=b; b=await createImageBitmap(v,{resizeWidth:Math.ceil(v.width*e),resizeHeight:Math.ceil(v.height*e),resizeQuality:'high'}); v.close(); b._k=k0; } // las baldosas, ya a la medida de esta pantalla: se copian tal cual, que es lo más rápido
    MQ.im.set(n,b); MQ.pide.delete(n); if(/^(corral_|comedero|bebedero1|estanque|establo|casetaPerro|nidal$|nidoOro|espantaN|cartelN|veleta|campana|pedestal|gallineroG|gn_|pe_|arbolito)/.test(n)) GC.bgKey=null; /* el fondo del corral, igual */ if(/^(f_|o_|h_|a_|bancal|paja)/.test(n)) pzRefresca(); /* jardines y bancales, que se guardan dibujados */ return b; })();
  MQ.pide.set(n,p); p.catch(()=>setTimeout(()=>MQ.pide.delete(n),4000)); return p;
}
function mqIm(n){ const b=MQ.im.get(n); if(!b) mqPide(n).catch(()=>{}); return b; } // la imagen, o la pide y ya saldrá
const MQ_LUEGO=/^(f_|o_|h_|a_|an_|gn_|pe_|pa_|vg_|g_|jv_|j_|bancal|paja$|nina_|comedero|bebedero|estanque|establo|casetaPerro|cuenco|nidal|nido|espantaN|cartelN|veleta|campana|pedestal|gallineroG|m_|most_|esc_|pared_|piso_|punto|vt_|bl_|aq_|pz_|chispin|jy_|jn_|ct|lbg?_|labVivo$|labObra|cafVivo$|cf_|ulises$|teo$|mina$|nela$)/; // no se cargan al empezar: cada partida usa solo unas pocas
function mqEstilo(p){ const s=lookOf(p).style; return ['coletas','melena','mono','corto'].includes(s)?s:'coletas'; }
addEventListener('pagehide',()=>{ MQ.adios=true; }); addEventListener('pageshow',()=>{ MQ.adios=false; }); // si se cierra o se recarga a media descarga, no es un fallo
async function mqCarga(){
  try{
    MQ.J=await (await fetch(MQ.dir+'mapa.json?v='+VILLA_VERSION)).json(); const J=MQ.J, l=['suelo-mini']; mqTemporada();
    for(const n in J.img){ if(MQ_LUEGO.test(n)) continue; if(n.startsWith('almendro_')&&n!=='almendro_'+almEstacion()) continue; l.push(n); if(J.img[n].m) l.push(n+'.m'); if(J.img[n].s) l.push(n+'.s'); }
    for(const n in J.hoja) if(!MQ_LUEGO.test(n)) l.push(n);
    DB.profiles.filter(Boolean).forEach(p=>{ const n='nina_'+mqEstilo(p); if(!l.includes(n)) l.push(n,n+'.m'); });
    let k=0; const trae=async(n,v)=>{ try{ return await mqPide(n); }catch(e){ if(v>=4||MQ.adios) throw e; await new Promise(r=>setTimeout(r,4200)); return trae(n,v+1); } }; // con la wifi floja se insiste unas cuantas veces
    await Promise.all(l.map(n=>trae(n,1).then(()=>{ MQ.av=++k/l.length; }))); await document.fonts.load("700 30px 'Baloo 2'");
    MQ.lista=true; mdAdelanta();
  }catch(e){ if(MQ.adios) return; MQ.falla=String(e&&e.message||e); apuntaFallo(e,'maqueta:carga'); }
}
/* en Navidad manda lo nevado; el resto del año, lo de siempre */
function mqTemporada(){ const J=MQ.J; J.b=J.b||{img:J.img,hoja:J.hoja,suelo:J.suelo}; const v=J.nieve, si=!!v&&plNieve(); MQ.nieve=si; MQ.N=new Set(si?[...Object.keys(v.img),...Object.keys(v.hoja),...v.otras]:[]); J.img=si?{...J.b.img,...v.img}:J.b.img; J.hoja=si?{...J.b.hoja,...v.hoja}:J.b.hoja; J.suelo=si?v.suelo:J.b.suelo; }
/* ¿hay suelo para el pueblo de hoy? Solo se ha hecho el ampliado, con y sin nieve; si papá apaga «La otra orilla», sale el dibujo de siempre */
function mqHaySuelo(){ return !MQ.falla&&ampActivo(); }
/* si empieza o acaba la Navidad con el juego abierto: se suelta todo y se vuelve a cargar */
function mqCambia(){ if(!MQ.lista||MQ.nieve===(!!MQ.J.nieve&&plNieve())) return; MQ.lista=false; MQ.av=0; [MQ.im,MQ.pide,MQ.tin,MQ.bal].forEach(m=>m.clear()); MQ_FIJO=null; GC.bgKey=null; MC.cuarto=null; MC.clave=''; if(typeof BL_PULGAR!=='undefined') for(const k in BL_PULGAR) delete BL_PULGAR[k]; pzRefresca(); mqCarga(); }
/* ---------- teñir: imagen en gris claro × color de cada parte (rojo, verde y azul de la máscara) ---------- */
function mqTinte(n,cols,texto){
  const id=n+'|'+cols.join()+'|'+(texto||''); let v=MQ.tin.get(id); if(v) return v;
  const u=MQ.im.get(n), m=MQ.im.get(n+'.m'); if(!u||!m){ mqIm(n); mqIm(n+'.m'); return null; }
  v=document.createElement('canvas'); v.width=u.width; v.height=u.height; const g=v.getContext('2d',{willReadFrequently:true}); g.drawImage(m,0,0); const M=g.getImageData(0,0,v.width,v.height).data; g.clearRect(0,0,v.width,v.height); g.drawImage(u,0,0);
  const I=g.getImageData(0,0,v.width,v.height), D=I.data, C=cols.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255)), [A,B,E]=[C[0]||[1,1,1],C[1]||[1,1,1],C[2]||[1,1,1]];
  for(let i=0;i<D.length;i+=4){ if(!D[i+3]) continue; const a=M[i]/255, b=M[i+1]/255, e=M[i+2]/255, s=a+b+e; if(s<0.02) continue; const r=s>1?1/s:1, o=Math.max(0,1-s);
    for(let j=0;j<3;j++) D[i+j]*=o+(a*A[j]+b*B[j]+e*E[j])*r; }
  g.putImageData(I,0,0); { const v2=[...MQ.tin.keys()].filter(q=>q.startsWith(n+'|')); if(/^(nina|pe)_/.test(n)&&v2.length>3) MQ.tin.delete(v2[0]); } if(texto) mqRotula(g,MQ.J.img[n],texto,n==='casaNina'?150:0); const f=document.createElement('canvas'); f.width=v.width; f.height=v.height; f.getContext('2d').drawImage(v,0,0); MQ.tin.set(id,f); return f; // copia normal: la que se lee por píxeles se dibuja despacio
}
function mqRotula(g,a,texto,ancho,punto){ if(!a.rot) return; const x=a.a[0]+a.rot[0]*100, y=a.a[1]-a.rot[1]*100, w=ancho||a.a[2]-44; let t=26; g.setTransform(1,0,0,1,0,0); g.textAlign='center'; g.textBaseline='middle';
  do g.font=`700 ${t--}px 'Baloo 2',sans-serif`; while(t>11&&g.measureText(texto).width+(punto?26:0)>w);
  if(punto){ const tw=g.measureText(texto).width; g.fillStyle=punto; g.beginPath(); g.arc(x-tw/2-3,y,8,0,7); g.fill(); } g.fillStyle='#5a3d22'; g.fillText(texto,x+(punto?11:0),y+2); }
function mqLetrero(n,texto,punto){ const id=n+'|'+texto+'|'+(punto||''); let v=MQ.tin.get(id); if(v) return v; const u=MQ.im.get(n); if(!u) return null; v=document.createElement('canvas'); v.width=u.width; v.height=u.height; const g=v.getContext('2d'); g.drawImage(u,0,0); mqRotula(g,MQ.J.img[n],texto,0,punto); MQ.tin.set(id,v); return v; }

/* ---------- colocar ---------- */
function mqInicio(c){ const k=vDpr*vScale; if(k!==MQ.k){ [...MQ.bal.keys()].forEach(n=>{ const b=MQ.im.get(n); if(b) b.close(); MQ.im.delete(n); }); MQ.bal.clear(); MQ.k=k; } MQ.cx=PIE.cx; MQ.cy=PIE.cy; MQ.W=vcanvas.width; MQ.H=vcanvas.height; MQ.n++; MQ.luces.length=0; const L=MQ_HONDO[mqHondo()][0]; MQ.kp=L?1/(MQ.J.CE*L*k*MQ_U):0; }
function mqNormal(c){ c.setTransform(MQ.k,0,0,MQ.k,-MQ.cx,-MQ.cy); }
/* a = [ancla x, ancla y, ancho, alto]; la base queda fija en (x,y) y lo alto se separa del centro de la pantalla: esa es la profundidad */
function mqPon(c,im,a,x,y,o,sx,sy){
  const s=MQ.k*MQ_U/(o&&o.q||100)*(o&&o.s||1), f=o&&o.fl?-1:1, X=x*MQ.k-MQ.cx, Y=y*MQ.k-MQ.cy, al=o&&o.al!=null?o.al:1, yy=o&&o.yy||1;
  if(o&&o.plano||!MQ.kp) c.setTransform(f*s,0,0,s*yy,X-f*a[0]*s,Y-a[1]*s*yy);
  else { const kx=(X-MQ.W/2)*MQ.kp, ky=(1-(Y-MQ.H/2)*MQ.kp)*yy; c.setTransform(f*s,0,-kx*s,s*ky,X-f*a[0]*s+kx*a[1]*s,Y-a[1]*s*ky); }
  if(al<1) c.globalAlpha=al; if(sx==null) c.drawImage(im,0,0); else c.drawImage(im,sx,sy,a[2],a[3],0,0,a[2],a[3]); if(al<1) c.globalAlpha=1;
}
function mqVe(a,x,y,s,m){ const e=MQ_U/100*(s||1); m=m||20; return x-a[0]*e<cam.x+viewW+m&&x+(a[2]-a[0])*e>cam.x-m&&y-a[1]*e<cam.y+viewH+m&&y+(a[3]-a[1])*e>cam.y-m; }
/* apunta una pieza en la lista del fotograma: sombra aparte, orden por la base (y) y luces de noche */
function mqPieza(E,n,x,y,o){ const a=MQ.J.img[n]; if(!a) return; const s=o&&o.s||1; if(!mqVe(a.a,x,y,s,60)) return; const im=o&&o.im||mqIm(n); if(!im) return; if(a.s) MQ.som.push([n,x,y,s]);
  const e={y:o&&o.y!=null?o.y:y,x,by:y,n,im,a:a.a,s,o,p:a}; E.push(e); return e; }
function mqPinta(c,e){ let al=1; const alto=e.a[1]*MQ_U/100*e.s; if(alto>80&&player.y<e.y-6&&player.y>e.by-alto+14){ const an=e.a[2]*MQ_U/200*e.s, cx=e.x+(e.a[2]/2-e.a[0])*MQ_U/100*e.s; if(Math.abs(player.x-cx)<an-10) al=0.45; } // se ve a la niña detrás
  e.tr=e.tr||0; mqPon(c,e.im,e.a,e.x,e.by,{s:e.s,al,fl:e.o&&e.o.fl});
  if(e.p.bo) mqBombillas(c,e); if(e.p.luz&&NIGHTN>0) for(const [lx,ly,r] of e.p.luz) MQ.luces.push([e.x+lx*MQ_U*e.s,e.by-ly*MQ_U*e.s,r]); }
/* ---------- suelo por baldosas: solo están en memoria las que se ven y sus vecinas ---------- */
function mqSueloListo(){ const S=MQ.J.suelo, T=S.t*MQ_U/100, y0=S.y0*MQ_U/100; for(let j=Math.max(0,Math.floor((cam.y-y0)/T));j<=(cam.y+viewH-y0)/T&&j*S.t<S.h;j++) for(let i=Math.max(0,Math.floor(cam.x/T));i<=(cam.x+viewW)/T&&i*S.t<S.w;i++) if(!MQ.im.has('suelo-'+i+'-'+j)) return false; return true; }
function mqSuelo(c){
  const S=MQ.J.suelo, e=MQ_U/100, T=S.t*e, y0=S.y0*e; let mini=false;
  const i0=Math.max(0,Math.floor(cam.x/T)), i1=Math.min(Math.ceil(S.w/S.t)-1,Math.floor((cam.x+viewW)/T)), j0=Math.max(0,Math.floor((cam.y-y0)/T)), j1=Math.min(Math.ceil(S.h/S.t)-1,Math.floor((cam.y+viewH-y0)/T));
  for(let j=Math.max(0,j0-1);j<=j1+1&&j*S.t<S.h;j++) for(let i=Math.max(0,i0-1);i<=i1+1&&i*S.t<S.w;i++){ const n='suelo-'+i+'-'+j, ve=i>=i0&&i<=i1&&j>=j0&&j<=j1, im0=MQ.im.get(n), im=im0&&im0._k===MQ.k?im0:null; if(im0&&!im){ im0.close(); MQ.im.delete(n); MQ.bal.delete(n); }
    if(!im){ if(ve||MQ.n%20===0) mqPide(n).catch(()=>{}); if(ve&&!mini){ mini=true; mqNormal(c); c.globalCompositeOperation='destination-over'; c.drawImage(MQ.im.get('suelo-mini'),0,y0,S.w*e,S.h*e); c.globalCompositeOperation='source-over'; } continue; } MQ.bal.set(n,MQ.n); if(!ve) continue;
c.setTransform(1,0,0,1,0,0); c.drawImage(im,Math.round(i*T*MQ.k)-MQ.cx,Math.round((y0+j*T)*MQ.k)-MQ.cy); }
  if(MQ.bal.size>20) [...MQ.bal].sort((a,b)=>a[1]-b[1]).slice(0,MQ.bal.size-16).forEach(([n,t])=>{ if(t===MQ.n) return; const im=MQ.im.get(n); if(im&&im.close) im.close(); MQ.im.delete(n); MQ.bal.delete(n); });
  mqNormal(c);
}
/* ---------- gente: hoja con 5 direcciones (la izquierda, en espejo) y los pasos ---------- */
function mqGente(c,n,x,y,q,o){
  const h=MQ.J.hoja[n], im=o&&o.im||mqIm(n); if(!h||!im) return; const t=tGlobal; q.mq=q.mq||{x,y,a:0,f:0,st:9,t}; const m=q.mq, dt=Math.min(0.1,Math.max(0,t-m.t)); m.t=t;
  const dx=x-m.x, dy=y-m.y, d=Math.hypot(dx,dy); m.x=x; m.y=y; if(d>0.15&&d<60){ m.f+=d/(o&&o.paso||58); m.st=0; const a=Math.atan2(dx,dy/MQ.J.SE); let da=a-m.a; da=Math.atan2(Math.sin(da),Math.cos(da)); m.a+=da*Math.min(1,dt*14); } else { m.st+=dt; if(m.st>0.7){ const b=Math.abs(m.a)>0.9?Math.sign(m.a)*0.5:m.a*0.5; m.a+=(b-m.a)*Math.min(1,dt*5); } }
  const r=Math.min(4,Math.round(Math.abs(Math.atan2(Math.sin(m.a),Math.cos(m.a)))/0.785)), izq=Math.sin(m.a)<0, anda=m.st<0.12, k=anda?Math.floor(((m.f%1)+1)%1*h.p):o&&o.cerr?h.p+1:h.p, s=o&&o.s||1, w=(o&&o.som||34)*s, hop=o&&o.hop||0;
  c.globalAlpha=0.26*(1-Math.min(0.5,hop/20)); c.fillStyle='#1c3422'; c.beginPath(); c.ellipse(x+5*s,y-3*s,w*0.62,w*0.27,-0.12,0,7); c.fill(); c.globalAlpha=1;
  const u={s,q:h.q,fl:izq&&r>0&&r<4,yy:anda?1:1+Math.sin(t*2.2+x*0.1)*0.006}; mqPon(c,im,h.a,x,y-hop,u,k*h.a[2],r*h.a[3]); if(o&&o.capas) for(let p of o.capas){ let b; if(Array.isArray(p)) [p,b]=p; const g=MQ.J.hoja[p]; b=g&&(b||mqIm(p)); if(b) mqPon(c,b,g.a,x,y-hop,Object.assign({},u,{q:g.q}),k*g.a[2],r*g.a[3]); } mqNormal(c);
}
