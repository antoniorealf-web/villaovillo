"use strict";
/* =========================================================
   LA MÁQUINA DE CANCIONES 💿 (cafetería)
   Regla de Antonio (28 dic): es un premio, no una actividad. Se escucha un trocito gratis; el disco cuesta 5 sellos de la tarjeta de Ulises o
   40 botones, y puede sonar como música del pueblo (cfSuena → SONGS, con solo:). Las canciones del quiosco se escuchan aquí, pero no van al pueblo.
   ========================================================= */
let CF_TOCA=null;
function cfSonando(){ return CF_TOCA&&CF_TOCA.id; }
function cfPara(){ const X=CF_TOCA; CF_TOCA=null; if(!X) return; clearTimeout(X.tm); try{ X.g.gain.setTargetAtTime(0,AC.currentTime,.05); setTimeout(()=>X.g.disconnect(),500); }catch(e){} if(SND){ SND.duck=X.duck; musicStartSuave(); } if(X.fin) X.fin(); }
function musicStartSuave(){ if(SND&&SND.on) SND.mus.gain.setTargetAtTime(musicTarget(),AC.currentTime,.8); }
/* toca un disco (o un trocito, con segundos) por encima de la música del pueblo, que se calla mientras tanto */
function cfToca(id,seg,fin){ cfPara(); const S=sndInit(), D=cfDisco(id); if(!S||!D) return null; try{ if(AC.state==='suspended') AC.resume(); }catch(e){} const M=cfMonta(D), L=seg?Math.min(seg,M.len):M.len, g=AC.createGain(), X={id,g,fin,duck:S.duck}; g.gain.value=.9; g.connect(S.master); S.duck=0; S.mus.gain.setTargetAtTime(0,AC.currentTime,.12);
  let t0=0, i=0; const sigue=()=>{ if(CF_TOCA!==X) return; if(!t0){ if(!cfListoIns(D.ins)){ X.tm=setTimeout(sigue,60); return; } t0=AC.currentTime+.35; if(seg&&L<M.len){ g.gain.setValueAtTime(.9,t0+L-1.5); g.gain.linearRampToValueAtTime(.0001,t0+L); } } const h=AC.currentTime+1.2; while(i<M.ev.length&&M.ev[i].t<L&&t0+M.ev[i].t<h){ const e=M.ev[i++]; cfNota(e,t0+e.t,g); } if(AC.currentTime>t0+L+.6) return cfPara(); X.tm=setTimeout(sigue,250); }; CF_TOCA=X; sigue(); return X; }

function cfTiene(p,id){ return !!(cfL(p).disc||{})[id]; }
function cfSuena(id){ const p=P(); return !!p&&cfActiva()&&cfTiene(p,id)&&!!(cfL(p).pon||{})[id]; } // ¿va en la música del pueblo de esta niña?
CF_DISCOS.forEach(D=>SONGS.push({n:`${D.n} (${D.a})`,cf:D.id,noche:!!D.noche,solo:()=>cfSuena(D.id)}));
/* consigue un disco: con 's' (sellos) o 'b' (botones) */
function cfConsigue(p,id,con){ if(VISIT||!cfDisco(id)||cfTiene(p,id)) return false; const d=cfD(p); if(con==='s'){ if(d.sel<CF_SELLOS) return false; d.sel-=CF_SELLOS; } else { if(p.coins<CF_BOTONES) return false; p.coins-=CF_BOTONES; } d.disc[id]=today(); d.pon[id]=1; save('Consiguió la canción '+cfDisco(id).n); updateHUD(); return true; }
function cfPonQuita(p,id){ if(VISIT||!cfTiene(p,id)) return; const d=cfD(p); if(d.pon[id]) delete d.pon[id]; else d.pon[id]=1; saveQuiet(); }

async function cfMaquina(){ const p=P(); if(!p) return; const pr=say({face:'💿',name:'La máquina de canciones',speak:false,html:'<div id="cf-maq"></div>',buttons:[{t:'Salir',cls:'primary'}]}), box=$('#cf-maq'); cfPinta(p,box); await pr; cfPara(); }
function cfPinta(p,box){ const d=cfL(p), sel=d.sel||0, vuelve=()=>{ if(box.isConnected) cfPinta(p,box); }, y=box.querySelector('.cf-l'), top=y?y.scrollTop:0; box.innerHTML='';
  const T=el('div','cf-tar'); T.append(el('b','','Tarjeta de Ulises')); const F=el('div','cf-sel'); for(let i=0;i<CF_SELLOS;i++) F.append(el('span',i<sel?'si':'',i<sel?'⚓':'')); T.append(F); if(sel>CF_SELLOS) T.append(el('span','counter',`y ${sel-CF_SELLOS} más`)); T.append(el('span','cf-bot',`🔘 ${p.coins}`)); box.append(T);
  const L=el('div','cf-l'); box.append(L); const fila=(D,mia)=>{ const son=cfSonando()===D.id, f=el('div','cf-f'+(mia?' mia':'')); const b=el('button','btn cf-play',son?'⏹':'▶'); b.setAttribute('aria-label',(son?'Parar ':'Escuchar ')+D.n); b.onclick=()=>{ if(cfSonando()===D.id) return cfPara(); cfToca(D.id,mia?0:15,vuelve); vuelve(); }; const n=el('div','cf-n'); n.append(el('b','',D.e+' '+esc(D.n)),el('span','',esc(D.a))); f.append(b,n);
    const a=el('div','cf-a'); if(mia){ const on=!!(d.pon||{})[D.id], x=el('button','btn'+(on?' primary':''),on?'🎵 Suena en el pueblo':'Que suene en el pueblo'); x.onclick=()=>{ beep(600,.05); cfPonQuita(p,D.id); vuelve(); }; a.append(x); }
    else { const c=(t,si,con)=>{ const x=el('button','btn'+(si?' green':''),t); x.disabled=!si||!!VISIT; x.onclick=()=>{ if(!cfConsigue(p,D.id,con)) return; cfPara(); sfxLevel(); toast(`💿 ¡«${D.n}» ya es tuya!`); vuelve(); }; a.append(x); }; c('⚓ 5 sellos',sel>=CF_SELLOS,'s'); c('🔘 40',p.coins>=CF_BOTONES,'b'); } f.append(a); L.append(f); };
  CF_DISCOS.filter(D=>cfTiene(p,D.id)).forEach(D=>fila(D,true)); CF_DISCOS.filter(D=>!cfTiene(p,D.id)).forEach(D=>fila(D,false));
  if(cqListo()) DB.profiles.filter(Boolean).forEach(q=>cqLista(q).forEach(s=>{ const f=el('div','cf-f'), son=()=>CQ_SUENA&&CQ_SUENA.s.id===s.id, b=el('button','btn cf-play',son()?'⏹':'▶'); b.setAttribute('aria-label','Escuchar '+s.t); b.onclick=()=>{ cfPara(); if(son()) return cqPara(); cqToca(s,vuelve); vuelve(); }; const n=el('div','cf-n'); n.append(el('b','','🎼 '+esc(s.t)),el('span','','de '+esc(q.name)+' · quiosco')); f.append(b,n); L.append(f); }));
  L.scrollTop=top; }
