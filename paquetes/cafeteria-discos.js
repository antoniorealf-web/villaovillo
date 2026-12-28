"use strict";
/* =========================================================
   LOS DISCOS DE LA MÁQUINA DE CANCIONES (cafetería) 💿
   Obras de dominio público, tocadas por el juego (ninguna grabación). Notas sacadas con herramientas/discos.py de partituras libres (CC0) del Proyecto Mutopia.
   El piano y las cuerdas son grabaciones nota a nota de VSCO 2 Community Edition (Versilian Studios, licencia CC0), preparadas con herramientas/sonidos.py; si no llegan a
   cargarse, el juego dibuja un sonido parecido con un oscilador.
   Un disco: {id, n:título, a:autor, e:emoji, ins:instrumento, b:tiempos, t:[[tiempo,velocidad]…], s:notas}
   notas: «espera nota dura voz» seguidas; espera y dura en 1/24 de tiempo, en base 36; nota MIDI en base 36; voz: m melodía · b bajo · a acompañamiento.
   ========================================================= */
const CF_DISCOS=[];
const CF_INS={ // de qué banco de grabaciones sale, cuánto suena al soltar la tecla (s) y volumen; para el oscilador de reserva: armónicos (h) y cuánto tarda en apagarse
  pizzicato:{de:'pizzicato',suelta:.5,g:1.15, h:[1,.55,.28,.14,.06],baja:.34,cola:.10,v:1}, pianola:{de:'piano',suelta:.09,g:1, h:[1,.6,.34,.22,.12,.07],baja:.75,cola:.13,v:.9},
  piano:{de:'piano',suelta:.45,g:1, h:[1,.32,.12,.05],baja:2.6,cola:.9,v:1}, caja:{h:[1,0,.22,0,.1],baja:1.3,cola:.7,v:1} };
/* bancos de grabaciones (maqueta/img/s_*.mp3): qué notas llevan y cada cuántos segundos empieza una */
const CF_BANCO={ piano:{n:[36,43,48,55,60,67,72,79,84,91,96],paso:3.2,dura:[3,3,3,3,2.6,2.6,2.6,2.6,1.6,1.6,1.6]}, pizzicato:{n:[36,43,47,50,57,60,64,67,71,76,81,88,93],paso:1.3,dura:[1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,.8,.8,.8,.8]} };
function cfCarga(ins){ const B=CF_BANCO[(CF_INS[ins]||{}).de]; if(!B) return Promise.resolve(); if(B.p) return B.p; B.t=performance.now(); const de=CF_INS[ins].de;
  return B.p=fetch(`maqueta/img/s_${de}.mp3`).then(r=>{ if(!r.ok) throw 0; return r.arrayBuffer(); }).then(b=>new Promise((si,no)=>AC.decodeAudioData(b,si,no))).then(b=>{ const c=b.getChannelData(0); let i=0; while(i<c.length&&Math.abs(c[i])<.02) i++; B.ini=Math.max(0,i/b.sampleRate-.004); B.b=b; }).catch(()=>{ B.falla=true; setTimeout(()=>{ B.p=null; },30000); }); }
/* ¿puede empezar? (cargado, fallido o más de cuatro segundos esperando: entonces, el sonido de reserva) */
function cfListoIns(ins){ const B=CF_BANCO[(CF_INS[ins]||{}).de]; if(!B||B.b||B.falla) return true; void cfCarga(ins); return performance.now()-B.t>4000; }
function cfDisco(id){ return CF_DISCOS.find(d=>d.id===id); }
/* tiempo (de la partitura) → segundos; entre dos marcas la velocidad cambia poco a poco */
function cfSegundos(t,b){ let s=0; for(let i=0;i<t.length-1;i++){ const [a,x]=t[i],[z,y]=t[i+1], u=Math.min(b,z)-a; if(u<=0) break; const v=x+(y-x)*u/(z-a); s+=Math.abs(v-x)<0.01?u*60/x:60*(z-a)/(y-x)*Math.log(v/x); } return s; }
/* los sonidos, con el mismo formato que buildSong (js/nucleo/musica.js) */
function cfMonta(D,hasta){ const q=D.s.split(' '), ev=[]; let b=0; for(let i=0;i+3<q.length;i+=4){ b+=parseInt(q[i],36)/24; if(hasta&&b>=hasta) break; const t=cfSegundos(D.t,b), d=cfSegundos(D.t,Math.min(D.b,b+parseInt(q[i+2],36)/24))-t, k=q[i+3]; ev.push({t,f:440*Math.pow(2,(parseInt(q[i+1],36)-69)/12),d:Math.max(.07,d),v:k==='m'?.1:k==='b'?.085:.036,k:k==='m'?'mel':k==='b'?'bass':'',ins:D.ins}); } return {ev,len:cfSegundos(D.t,hasta||D.b)+.4}; }
/* un sonido con instrumento: un solo oscilador por nota, para que no pese en la tablet */
function cfNota(e,t,bus){ const I=CF_INS[e.ins]||CF_INS.piano, S=SND, B=CF_BANCO[I.de]; if(B&&B.b) return cfGrabada(e,t,bus||S.mus,I,B); S.ondas=S.ondas||{}; const w=S.ondas[e.ins]||(S.ondas[e.ins]=AC.createPeriodicWave(new Float32Array(I.h.length+1),Float32Array.from([0,...I.h])));
  const o=AC.createOscillator(), g=AC.createGain(), baja=I.baja*Math.min(1.5,Math.max(.45,Math.pow(300/e.f,.35))), fin=Math.min(e.d,baja*2.2), v=e.v*I.v;
  o.setPeriodicWave(w); o.frequency.value=e.f; g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.setTargetAtTime(v*.05,t+.012,baja*.5); g.gain.setTargetAtTime(.0001,t+fin,I.cola*.4); o.connect(g); g.connect(bus||S.mus); o.start(t); o.stop(t+fin+I.cola*2.2); }
/* la grabación más cercana, un poco más rápida o más lenta hasta dar la nota */
function cfGrabada(e,t,bus,I,B){ const m=69+12*Math.log2(e.f/440); let j=0; B.n.forEach((n,i)=>{ if(Math.abs(n-m)<Math.abs(B.n[j]-m)) j=i; }); const o=AC.createBufferSource(), g=AC.createGain(), r=Math.pow(2,(m-B.n[j])/12), L=B.dura[j]/r, d=Math.min(I.de==='pizzicato'?L:Math.max(.12,e.d),L), v=e.v*3.2*I.g;
  o.buffer=B.b; o.playbackRate.value=r; g.gain.setValueAtTime(v,t); g.gain.setTargetAtTime(0,t+d,I.suelta*.35); o.connect(g); g.connect(bus); o.start(t,B.ini+j*B.paso,Math.min(L,d+I.suelta*2)*r); }
