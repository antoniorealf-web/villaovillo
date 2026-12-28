"use strict";
/* =========================================================
   LOS DISCOS DE LA MÁQUINA DE CANCIONES (cafetería) 💿
   Obras de dominio público, tocadas por el juego (ninguna grabación). Notas sacadas con herramientas/discos.py de partituras libres (CC0) del Proyecto Mutopia.
   Un disco: {id, n:título, a:autor, e:emoji, ins:instrumento, b:tiempos, t:[[tiempo,velocidad]…], s:notas}
   notas: «espera nota dura voz» seguidas; espera y dura en 1/24 de tiempo, en base 36; nota MIDI en base 36; voz: m melodía · b bajo · a acompañamiento.
   ========================================================= */
const CF_DISCOS=[];
const CF_INS={ // armónicos, cuánto tarda en apagarse (s) y volumen
  pizzicato:{h:[1,.55,.28,.14,.06],baja:.34,cola:.10,v:1}, pianola:{h:[1,.6,.34,.22,.12,.07],baja:.75,cola:.13,v:.9}, piano:{h:[1,.32,.12,.05],baja:2.6,cola:.9,v:1}, caja:{h:[1,0,.22,0,.1],baja:1.3,cola:.7,v:1} };
function cfDisco(id){ return CF_DISCOS.find(d=>d.id===id); }
/* tiempo (de la partitura) → segundos; entre dos marcas la velocidad cambia poco a poco */
function cfSegundos(t,b){ let s=0; for(let i=0;i<t.length-1;i++){ const [a,x]=t[i],[z,y]=t[i+1], u=Math.min(b,z)-a; if(u<=0) break; const v=x+(y-x)*u/(z-a); s+=Math.abs(v-x)<0.01?u*60/x:60*(z-a)/(y-x)*Math.log(v/x); } return s; }
/* los sonidos, con el mismo formato que buildSong (js/nucleo/musica.js) */
function cfMonta(D,hasta){ const q=D.s.split(' '), ev=[]; let b=0; for(let i=0;i+3<q.length;i+=4){ b+=parseInt(q[i],36)/24; if(hasta&&b>=hasta) break; const t=cfSegundos(D.t,b), d=cfSegundos(D.t,Math.min(D.b,b+parseInt(q[i+2],36)/24))-t, k=q[i+3]; ev.push({t,f:440*Math.pow(2,(parseInt(q[i+1],36)-69)/12),d:Math.max(.07,d),v:k==='m'?.1:k==='b'?.085:.036,k:k==='m'?'mel':k==='b'?'bass':'',ins:D.ins}); } return {ev,len:cfSegundos(D.t,hasta||D.b)+.4}; }
/* un sonido con instrumento: un solo oscilador por nota, para que no pese en la tablet */
function cfNota(e,t,bus){ const I=CF_INS[e.ins]||CF_INS.piano, S=SND; S.ondas=S.ondas||{}; const w=S.ondas[e.ins]||(S.ondas[e.ins]=AC.createPeriodicWave(new Float32Array(I.h.length+1),Float32Array.from([0,...I.h])));
  const o=AC.createOscillator(), g=AC.createGain(), baja=I.baja*Math.min(1.5,Math.max(.45,Math.pow(300/e.f,.35))), fin=Math.min(e.d,baja*2.2), v=e.v*I.v;
  o.setPeriodicWave(w); o.frequency.value=e.f; g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.setTargetAtTime(v*.05,t+.012,baja*.5); g.gain.setTargetAtTime(.0001,t+fin,I.cola*.4); o.connect(g); g.connect(bus||S.mus); o.start(t); o.stop(t+fin+I.cola*2.2); }
