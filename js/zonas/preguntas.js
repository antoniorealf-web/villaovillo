"use strict";
/* =========================================================
   TIPOS DE PREGUNTA NUEVOS DE LA BIBLIOTECA (desde el 9 dic 2026)
   Se usan en los temas y capítulos igual que opcion, vf y ordenar (renderQuiz y answerQuiz los buscan aquí).
   - {t:'todas', q, opts:[…], a:[las buenas]}: elegir todas las correctas; un solo error = fallo.
       En las lecciones dice cuántas son («elige 3»); en los repasos, ya no (sube el nivel).
   - {t:'parejas', q, pares:[[izq,der],…]}: unir cada cosa con su pareja (3 a 5).
   - {t:'error', q, frases:[…], mal:índice}: Hilo ha escrito un resumen con un dato equivocado; tocar la frase mala.
   - {t:'cajas', q, cajas:['A','B'(,'C')], items:[[texto,índice de su caja],…]}: clasificar (6 a 8 cosas).
   - {t:'huecos', q, texto:'… ___ … ___ …', a:[palabras en orden], banco:[a + alguna de sobra]}: completar la frase.
   - {t:'escribe', q:'… ___ …', a:[respuestas válidas]} (desde el 10 dic 2026): la niña escribe la palabra que falta. Mayúsculas y espacios
       dan igual, los acentos no (si solo falla un acento, la pista lo dice: pista(q,v)). Botones con à è é í ò ó ú ç l·l.
   - {t:'mapa', q, mapa:'espana', nivel:'grupo'|'prov', zona?:[grupos], a:id, color?:true} (desde el 17 dic 2026; color: mapa en colores, para Cintia): «toca en el mapa». Tocar marca la pieza
       (se puede cambiar) y solo cuenta al pulsar «Comprobar», para que un toque sin querer no sea un fallo. El dibujo es mapaSVG (contenido/mapas/mapas.js).
   Cada tipo: pinta(q,A,B,listo) dibuja los botones en A y llama a listo(respuesta) cuando está completa;
   ok(q,v) dice si es correcta; sol(q) es el texto de la solución; solHTML(q,v), si lo hay, se enseña con la solución (el mapa con la buena en verde).
   Las reglas para escribir preguntas están en las Instrucciones vivas («Cómo se escriben las preguntas»).
   ========================================================= */
const PQ={sel:null};
function pqLang(){ return (LQ&&((LQ.qs[LQ.i]||{}).lang||LQ.c.lang))==='ca'; }
const PQ_TIPOS={
  todas:{
    pinta(q,A,B,listo){
      const dice=!(LQ&&LQ.mode==='repaso'), ca=pqLang(), n=q.a.length;
      B.append(el('div','counter pq-ayuda',dice?(ca?`Tria les ${n} correctes i prem «Comprova».`:`Elige las ${n} correctas y pulsa «Comprobar».`):(ca?'Tria totes les correctes. Quantes? Això ho has de pensar tu!':'Elige todas las correctas. ¿Cuántas? ¡Eso lo piensas tú!')));
      PQ.sel=PQ.sel||new Set(); PQ.orden=PQ.orden||shuffle(q.opts.slice(),Math.random);
      PQ.orden.forEach(o=>{ const b=el('button','btn pq-marca'+(PQ.sel.has(o)?' on':''),(PQ.sel.has(o)?'☑️ ':'⬜ ')+esc(o)); b.onclick=()=>{ PQ.sel.has(o)?PQ.sel.delete(o):PQ.sel.add(o); beep(600,0.04); renderQuiz(); }; A.append(b); });
      const ok=el('button','btn primary pq-ok',ca?'✔ Comprova':'✔ Comprobar'); ok.disabled=!PQ.sel.size; ok.onclick=()=>listo([...PQ.sel]); A.append(ok);
    },
    ok:(q,v)=>v.length===q.a.length&&q.a.every(x=>v.includes(x)),
    sol:q=>q.a.join(' · ')
  },
  parejas:{
    pinta(q,A,B,listo){
      const ca=pqLang(); PQ.izq=PQ.izq||shuffle(q.pares.map(x=>x[0]),Math.random); PQ.der=PQ.der||shuffle(q.pares.map(x=>x[1]),Math.random); PQ.un=PQ.un||{}; // un[izq]=der
      B.append(el('div','counter pq-ayuda',ca?'Toca una de l’esquerra i després la seua parella.':'Toca una de la izquierda y luego su pareja.'));
      const cols=['#4a8fdc','#e4574f','#5cb85c','#f29b38','#a678d6'], color=k=>cols[PQ.izq.indexOf(k)%cols.length];
      const g=el('div','pq-par'), L=el('div','pq-col'), R=el('div','pq-col');
      PQ.izq.forEach(k=>{ const b=el('button','btn pq-item'+(PQ.cog===k?' cog':''),esc(k)); if(PQ.un[k]) b.style.cssText=`background:${color(k)};color:#fff`; b.onclick=()=>{ PQ.cog=k; delete PQ.un[k]; beep(620,0.04); renderQuiz(); }; L.append(b); });
      PQ.der.forEach(d=>{ const k=Object.keys(PQ.un).find(x=>PQ.un[x]===d), b=el('button','btn pq-item',esc(d)); if(k) b.style.cssText=`background:${color(k)};color:#fff`;
        b.onclick=()=>{ if(!PQ.cog){ toast(ca?'Primer toca una de l’esquerra':'Primero toca una de la izquierda'); return; } Object.keys(PQ.un).forEach(x=>{ if(PQ.un[x]===d) delete PQ.un[x]; }); PQ.un[PQ.cog]=d; PQ.cog=null; beep(700,0.04);
          if(Object.keys(PQ.un).length===q.pares.length) listo(Object.assign({},PQ.un)); else renderQuiz(); }; R.append(b); });
      g.append(L,R); A.append(g);
    },
    ok:(q,v)=>q.pares.every(([i,d])=>v[i]===d),
    sol:q=>q.pares.map(([i,d])=>i+' → '+d).join(' · ')
  },
  error:{
    pinta(q,A,B,listo){
      const ca=pqLang(), h=el('div','pq-hilo'); h.append(npcIcon('hilo',44)); h.append(el('div','counter',ca?'Hilo ha escrit aquest resum, però s’ha equivocat en una frase. Toca-la!':'Hilo ha escrito este resumen, pero se ha equivocado en una frase. ¡Tócala!')); B.append(h);
      const t=el('div','pq-texto'); q.frases.forEach((f,i)=>{ const s=el('button','pq-frase',esc(f)); s.onclick=()=>listo(i); t.append(s); }); A.append(t);
    },
    ok:(q,v)=>v===q.mal,
    sol:q=>'«'+q.frases[q.mal]+'»'
  },
  cajas:{
    pinta(q,A,B,listo){
      const ca=pqLang(); PQ.en=PQ.en||{}; PQ.orden=PQ.orden||shuffle(q.items.map(x=>x[0]),Math.random);
      B.append(el('div','counter pq-ayuda',ca?'Posa cada cosa en el seu grup.':'Pon cada cosa en su grupo.'));
      const t=el('div','pq-cajas');
      PQ.orden.forEach(it=>{ const f=el('div','pq-fila'); f.append(el('div','pq-cosa',esc(it)));
        q.cajas.forEach((cj,ci)=>{ const b=el('button','btn pq-caja'+(PQ.en[it]===ci?' on':''),esc(cj)); b.onclick=()=>{ PQ.en[it]=ci; beep(600,0.04); renderQuiz(); }; f.append(b); }); t.append(f); });
      A.append(t);
      const ok=el('button','btn primary pq-ok',ca?'✔ Comprova':'✔ Comprobar'); ok.disabled=Object.keys(PQ.en).length<q.items.length; ok.onclick=()=>listo(Object.assign({},PQ.en)); A.append(ok);
    },
    ok:(q,v)=>q.items.every(([it,ci])=>v[it]===ci),
    sol:q=>q.cajas.map((cj,ci)=>cj+': '+q.items.filter(x=>x[1]===ci).map(x=>x[0]).join(', ')).join(' · ')
  },
  escribe:{
    pinta(q,A,B,listo){
      const ca=pqLang(); PQ.txt=PQ.txt||'';
      B.append(el('div','counter pq-ayuda',ca?'Escriu la paraula que falta. Compte amb els accents!':'Escribe la palabra que falta. ¡Cuidado con los acentos!'));
      const i=el('input','inputline pq-escribe'); i.value=PQ.txt; ['autocomplete','autocorrect','autocapitalize','spellcheck'].forEach(a=>i.setAttribute(a,'off'));
      const envia=()=>{ if(i.value.trim()) listo(i.value); };
      i.oninput=()=>{ PQ.txt=i.value; ok.disabled=!i.value.trim(); }; i.onkeydown=ev=>{ if(ev.key==='Enter') envia(); };
      const t=el('div','pq-teclas'); ['à','è','é','í','ò','ó','ú','ç','l·l',"'"].forEach(k=>{ const b=el('button','btn',k);
        b.onclick=()=>{ const s=i.selectionStart==null?i.value.length:i.selectionStart, e=i.selectionEnd==null?s:i.selectionEnd; i.value=i.value.slice(0,s)+k+i.value.slice(e); PQ.txt=i.value; ok.disabled=false; i.focus(); i.setSelectionRange(s+k.length,s+k.length); beep(600,0.03); }; t.append(b); });
      const ok=el('button','btn primary pq-ok',ca?'✔ Comprova':'✔ Comprobar'); ok.disabled=!PQ.txt.trim(); ok.onclick=envia;
      A.append(i,t,ok); setTimeout(()=>{ try{ i.focus(); }catch(e){} },50);
    },
    ok:(q,v)=>q.a.some(x=>pqNorm(x)===pqNorm(v)),
    pista:(q,v)=>q.a.some(x=>pqSinAcc(x)===pqSinAcc(v))?(pqLang()?'Gairebé! Mira l’accent i torna-ho a provar.':'¡Casi! Mira el acento y prueba otra vez.'):null,
    sol:q=>q.a[0]+(q.a.length>1?(pqLang()?' (també: ':' (también: ')+q.a.slice(1).join(', ')+')':'')
  },
  mapa:{
    pinta(q,A,B,listo){
      const ca=pqLang(); B.append(el('div','counter pq-ayuda',ca?'Toca en el mapa i després prem «Comprova».':'Toca en el mapa y luego pulsa «Comprobar».'));
      const m=el('div','pq-mapa'); m.style.cssText='width:100%;max-width:720px;margin:0 auto';
      m.innerHTML=mapaSVG(q.mapa,{zona:q.zona,nivel:q.nivel,toca:true,gris:!q.color,sel:PQ.mapa,alto:Math.max(260,Math.min(560,innerHeight-310))});
      m.onclick=ev=>{ const g=ev.target.closest&&ev.target.closest('[data-z]'); if(!g) return; PQ.mapa=g.getAttribute('data-z'); beep(620,0.04); renderQuiz(); };
      A.append(m);
      const ok=el('button','btn primary pq-ok',ca?'✔ Comprova':'✔ Comprobar'); ok.disabled=!PQ.mapa; ok.onclick=()=>{ if(PQ.mapa) listo(PQ.mapa); }; A.append(ok);
    },
    ok:(q,v)=>v===q.a,
    sol:q=>pqMapaNombre(q,q.a),
    solHTML:(q,v)=>mapaSVG(q.mapa,{zona:q.zona,nivel:q.nivel,gris:!q.color,bien:q.a,mal:v!==q.a?v:null,alto:300})
  },
  huecos:{
    pinta(q,A,B,listo){
      const ca=pqLang(), trozos=q.texto.split('___'); PQ.pon=PQ.pon||[]; PQ.banco=PQ.banco||shuffle(q.banco.slice(),Math.random);
      B.append(el('div','counter pq-ayuda',ca?'Toca les paraules per a omplir els buits. Toca un buit per a buidar-lo.':'Toca las palabras para rellenar los huecos. Toca un hueco para vaciarlo.'));
      const t=el('div','pq-texto');
      trozos.forEach((tr,i)=>{ t.append(document.createTextNode(tr)); if(i<trozos.length-1){ const h=el('button','pq-hueco'+(PQ.pon[i]?' lleno':''),PQ.pon[i]?esc(PQ.pon[i]):'＿＿'); h.onclick=()=>{ PQ.pon[i]=null; renderQuiz(); }; t.append(h); } });
      A.append(t);
      const usadas=PQ.pon.filter(Boolean), libres=PQ.banco.slice(); usadas.forEach(u=>{ const k=libres.indexOf(u); if(k>=0) libres.splice(k,1); });
      const w=el('div','pq-banco'); libres.forEach(pal=>{ const b=el('button','btn',esc(pal)); b.onclick=()=>{ const k=[...Array(trozos.length-1).keys()].find(j=>!PQ.pon[j]); if(k==null) return; PQ.pon[k]=pal; beep(600,0.04);
        if(PQ.pon.filter(Boolean).length===trozos.length-1) listo(PQ.pon.slice()); else renderQuiz(); }; w.append(b); });
      A.append(w);
    },
    ok:(q,v)=>q.a.every((x,i)=>v[i]===x),
    sol:q=>{ let k=0; return q.texto.replace(/___/g,()=>q.a[k++]); }
  }
};
function pqMapaNombre(q,id){ const M=window.MAPAS&&window.MAPAS[q.mapa]; if(!M) return id; return q.nivel==='grupo'?(M.grupos[id]||{}).n||id:(M.prov[id]||{}).n||id; }
function pqNorm(s){ return String(s||'').toLowerCase().replace(/[’`´]/g,"'").replace(/l\.l/g,'l·l').replace(/\s+/g,' ').trim(); }
function pqSinAcc(s){ return pqNorm(s).normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function pqLimpia(){ PQ.txt=null; PQ.sel=null; PQ.orden=null; PQ.izq=null; PQ.der=null; PQ.un=null; PQ.cog=null; PQ.en=null; PQ.pon=null; PQ.banco=null; PQ.mapa=null; }
function pqSol(q){ return PQ_TIPOS[q.t]?PQ_TIPOS[q.t].sol(q):q.t==='ordenar'?q.items.join(' → '):q.t==='vf'?(pqLang()?(q.a?'Vertader':'Fals'):(q.a?'Verdadero':'Falso')):q.a; }
