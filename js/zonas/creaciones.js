"use strict";
/* =========================================================
   CREAR PARA LA HERMANA (habilidad de la maestría 11, desde el 9 dic 2026)
   ---------------------------------------------------------
   Con Telar 11 se inventa un reto de tejer, con Panadería 11 un problema y con Biblioteca 11 una pregunta.
   Siempre se propone primero la solución: el programa que teje la tela, la respuesta del problema
   (y cómo se resuelve) o la respuesta buena de la pregunta (y por qué).
   Se guardan en DB.creas = [{id, de, nombre, para, paraNombre, area, dato, t, estado:'pendiente'|'ok'|'no', resp}]
   (común, sube con el pueblo). Papá las aprueba o las devuelve con una nota en el modo alcalde (orden 'crea');
   al aprobar, a la hermana le llega al buzón un reto (tipo 'reto' con extra.de) o una pregunta (tipo 'pregunta').
   Un problema para papá solo se aprueba (lo resuelve él).
   ========================================================= */
const CREA_NIV=11, CREA_MAX=3;
const CREA_AREA={telar:{e:'🧶',n:'reto de tejer'},pan:{e:'🥐',n:'problema'},bib:{e:'🦉',n:'pregunta'}};
function creas(){ DB.creas=DB.creas||[]; return DB.creas; }
function creaHermana(p){ return DB.profiles.find(q=>q&&p&&q.id!==p.id)||null; }
function creaPuede(p,area){ return !!p&&!VISIT&&!(typeof REMOTO!=='undefined'&&REMOTO)&&(p.mastery?mLevel(p,area):0)>=CREA_NIV; }
function creaPend(p,area){ return creas().filter(c=>c.de===p.id&&c.area===area&&c.estado==='pendiente').length; }
function creaGuarda(p,area,para,dato){
  creas().push({id:'c'+Date.now().toString(36),de:p.id,nombre:p.name,para:para?para.id:'alcalde',paraNombre:para?para.name:'papá',area,dato,t:Date.now(),estado:'pendiente'});
  if(creas().length>100) creas().splice(0,creas().length-100);
  saveQuiet(); scheduleCloudSafe(); fanfare();
}
// botón para la pantalla de cada sitio (null si aún no tiene el nivel)
function creaBoton(p,area,fn){
  if(!creaPuede(p,area)) return null;
  const h=creaHermana(p), A=CREA_AREA[area], pend=creaPend(p,area);
  const txt=area==='telar'?`✏️ Inventa un reto para ${h?h.name:'tu hermana'}`:area==='pan'?'✏️ Inventa un problema':`✏️ Inventa una pregunta para ${h?h.name:'tu hermana'}`;
  const b=el('button','btn',txt+(pend?` · ${pend} esperando al alcalde`:'')); b.style.fontSize='20px';
  b.onclick=()=>{ if(creaPend(p,area)>=CREA_MAX){ say({face:'🧔',name:'El alcalde',text:`Tienes ${CREA_MAX} ${A.n}s esperando a que los mire. ¡En cuanto los apruebe podrás inventar más!`}); return; } fn(); };
  return b;
}
function creaMias(p,area){
  const L=creas().filter(c=>c.de===p.id&&c.area===area).slice(-3).reverse(); if(!L.length) return '';
  return `<div class="lbl" style="margin-top:10px">Tus últimos inventos</div>`+L.map(c=>`<div class="counter">${CREA_AREA[c.area].e} Para ${esc(c.paraNombre)} · ${c.estado==='pendiente'?'📬 Esperando al alcalde':c.estado==='ok'?'✅ ¡Aprobado!':'✏️ Devuelto'+(c.resp?': «'+esc(c.resp)+'»':'')}</div>`).join('');
}
TYPE_NAMES.crear='Inventar un reto';
HELP.crear='Pon tarjetas de colores en el programa (y Repetir o motivos, si quieres) y pulsa «Tejer». La tela que salga será el reto de tu hermana: tu programa es la solución.';
ASK.crear='¡Inventa un reto de tejer!';
const creaNum=s=>{ const t=String(s||'').trim().replace(/\s/g,'').replace(',','.'); return /^\d+(\.\d{1,2})?$/.test(t)?+t:null; };
const creaVal=id=>((document.getElementById(id)||{}).value||'').trim();

/* ---------- Telar: primero el programa (la solución), después la tela sale sola ---------- */
async function openCrearTelar(){
  const p=P(), h=creaHermana(p); if(!h){ toast('Hace falta otra vecina para mandarle el reto'); return; }
  const r=await say({face:'🧶',name:'Reto para '+h.name,text:`Primero haz el programa: esa es tu solución. Al tejer, la tela que salga será el reto de ${h.name}. ¿De qué ancho la quieres?`,buttons:[{t:'Volver'},{t:'4 puntos'},{t:'6 puntos'},{t:'8 puntos',cls:'primary'}]});
  if(!r) return;
  const w=[0,4,6,8][r];
  openPuzzle({id:'crear',kind:'crear',type:'crear',npc:'lia',title:'Reto para '+h.name,ask:`Haz el programa de tu reto: cada fila mide ${w} puntos. Cuando lo tejas, la tela será el pedido de ${h.name}.`,v6:{w,sol:{main:[],rep:1}},v9:{w,sol:{main:[],rep:1}}});
}
async function creaTelarListo(out){
  const p=P(), h=creaHermana(p), w=PZ.v.w;
  const mal=t=>{ setMsg(t,'bad'); speakAuto(t); renderPuzzle(); };
  if(out.length%w) return mal(`La última fila no está completa: tu tela tiene ${out.length} puntos y cada fila mide ${w}. Añade o quita puntos.`);
  if(out.length<w*2) return mal('Tu reto necesita al menos dos filas.');
  if(out.length>100) return mal('¡Es demasiado larga! Como mucho, 100 puntos.');
  if(new Set(out).size<2) return mal('Usa al menos dos colores.');
  PZ.target=out.slice(); renderTarget(); renderPuzzle();
  const n=cardCount(PZ.prog);
  const html=`<div style="text-align:center" id="cr-tela"></div><div class="counter" style="text-align:center">Tu solución usa ${n} tarjeta${n===1?'':'s'}. Se lo diremos a ${esc(h.name)} como reto.</div>
    <div class="lbl">Un mensaje para ${esc(h.name)} (si quieres)</div><input class="inputline" id="cr-msg" maxlength="120" style="width:100%" placeholder="¡A ver si te sale!">`;
  const pr=say({face:'🧶',name:'¿Mandamos tu reto?',speak:false,html,buttons:[{t:'Seguir cambiando'},{t:'📮 Mandar al alcalde',cls:'primary'}]});
  const box=document.getElementById('cr-tela'); if(box) box.append(fabricCanvas(out,w,{s:Math.max(14,Math.min(26,Math.floor(260/w)))}));
  const r=await pr, msg=creaVal('cr-msg');
  if(r!==1){ setMsg('Cambia tu programa y vuelve a tejer.'); return; }
  creaGuarda(p,'telar',h,{w,t:out.join(''),prog:clone(PZ.prog),cartas:n,msg});
  await say({face:'🧔',name:'El alcalde',text:`¡Qué buen reto! Lo miro y, si está bien, se lo mando a ${h.name}.`});
  openWorkshop();
}

/* ---------- Panadería: el problema, la respuesta y cómo se resuelve ---------- */
async function openCrearCuenta(){
  const p=P(), h=creaHermana(p); let para=h?'h':'a';
  const html=`<div style="font-size:18px">Inventa un problema de la panadería. Antes de mandarlo, resuélvelo tú: pon la respuesta y explica cómo se hace.</div>
    <div class="lbl">¿Para quién?</div><div class="choice" id="cr-para">${h?`<button data-k="h" class="sel">👧 ${esc(h.name)}</button>`:''}<button data-k="a"${h?'':' class="sel"'}>🧔 Papá</button></div>
    <div class="lbl">El problema</div><textarea class="inputline" id="cr-q" maxlength="240" rows="3" style="width:100%;resize:none;font-family:inherit" placeholder="Bruno tiene 24 magdalenas y vende la mitad… ¿cuántas le quedan?"></textarea>
    <div class="lbl">La respuesta (un número)</div><input class="inputline" id="cr-a" inputmode="decimal" maxlength="9" style="width:160px">
    <div class="lbl">¿Cómo se resuelve?</div><input class="inputline" id="cr-exp" maxlength="160" style="width:100%" placeholder="24 : 2 = 12">${creaMias(p,'pan')}`;
  const pr=say({face:'🥐',name:'Inventa un problema',speak:false,html,buttons:[{t:'Cerrar'},{t:'📮 Mandar al alcalde',cls:'primary'}]});
  const ch=document.getElementById('cr-para'); if(ch) ch.onclick=ev=>{ const b=ev.target.closest('button'); if(!b) return; para=b.dataset.k; ch.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b)); };
  const r=await pr, q=creaVal('cr-q'), a=creaNum(creaVal('cr-a')), exp=creaVal('cr-exp');
  if(r!==1) return;
  if(q.length<15){ toast('Escribe el problema entero'); return openCrearCuenta(); }
  if(a==null){ toast('La respuesta tiene que ser un número'); return openCrearCuenta(); }
  if(exp.length<3){ toast('Explica cómo se resuelve'); return openCrearCuenta(); }
  creaGuarda(p,'pan',para==='h'?h:null,{k:'cuenta',q,a,exp});
  await say({face:'🐻',name:'Bruno',text:`¡Qué problema tan bueno! Se lo llevo al alcalde${para==='h'?' y, si le parece bien, se lo dará a '+h.name:''}.`});
}

/* ---------- Biblioteca: la pregunta, la respuesta buena y por qué ---------- */
async function openCrearPregunta(){
  const p=P(), h=creaHermana(p); if(!h){ toast('Hace falta otra vecina para mandarle la pregunta'); return; }
  const temas=(window.TEMAS||[]).filter(t=>(t.para===h.name||t.para===(h.age<=7?'6':'9'))&&(!t.activo||t.activo())&&!t.serie).map(t=>t.titulo);
  let tipo='vf', vf=null, buena=0;
  const html=`<div style="font-size:18px">Inventa una pregunta para ${esc(h.name)}. Antes de mandarla, marca tú la respuesta buena y explica por qué.</div>
    ${temas.length?`<div class="lbl">¿De qué tema? (si quieres)</div><select class="inputline" id="cr-tema" style="width:100%"><option value="">Otro tema</option>${temas.map(t=>`<option>${esc(t)}</option>`).join('')}</select>`:''}
    <div class="lbl">¿Cómo es la pregunta?</div><div class="choice" id="cr-tipo"><button data-k="vf" class="sel">✅❌ Verdadero o falso</button><button data-k="opcion">🔤 Tres opciones</button></div>
    <div class="lbl" id="cr-ql">La frase</div><input class="inputline" id="cr-q" maxlength="160" style="width:100%" placeholder="Las plantas necesitan luz para vivir.">
    <div id="cr-vf"><div class="lbl">¿Es verdadera o falsa?</div><div class="choice" id="cr-vfb"><button data-k="1">✅ Verdadera</button><button data-k="0">❌ Falsa</button></div></div>
    <div id="cr-op" style="display:none"><div class="lbl">Las tres respuestas: toca ⭕ en la buena</div>${[0,1,2].map(i=>`<div style="display:flex;gap:6px;align-items:center;margin:4px 0"><button class="btn cr-ok" data-i="${i}" style="min-width:48px">${i===0?'🟢':'⭕'}</button><input class="inputline" id="cr-o${i}" maxlength="60" style="flex:1"></div>`).join('')}</div>
    <div class="lbl">¿Por qué es esa la respuesta?</div><input class="inputline" id="cr-exp" maxlength="160" style="width:100%">${creaMias(p,'bib')}`;
  const pr=say({face:'🦉',name:'Inventa una pregunta',speak:false,html,buttons:[{t:'Cerrar'},{t:'📮 Mandar al alcalde',cls:'primary'}]});
  const tb=document.getElementById('cr-tipo');
  if(tb) tb.onclick=ev=>{ const b=ev.target.closest('button'); if(!b) return; tipo=b.dataset.k; tb.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));
    document.getElementById('cr-vf').style.display=tipo==='vf'?'':'none'; document.getElementById('cr-op').style.display=tipo==='vf'?'none':''; document.getElementById('cr-ql').textContent=tipo==='vf'?'La frase':'La pregunta'; };
  const vb=document.getElementById('cr-vfb'); if(vb) vb.onclick=ev=>{ const b=ev.target.closest('button'); if(!b) return; vf=b.dataset.k==='1'; vb.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b)); };
  document.querySelectorAll('#dlg .cr-ok').forEach(b=>b.onclick=()=>{ buena=+b.dataset.i; document.querySelectorAll('#dlg .cr-ok').forEach(x=>x.textContent=+x.dataset.i===buena?'🟢':'⭕'); });
  const r=await pr; if(r!==1) return;
  const q=creaVal('cr-q'), exp=creaVal('cr-exp'), tema=creaVal('cr-tema'), opts=[0,1,2].map(i=>creaVal('cr-o'+i));
  if(q.length<8){ toast('Escribe la pregunta entera'); return openCrearPregunta(); }
  if(tipo==='vf'&&vf==null){ toast('Marca si es verdadera o falsa'); return openCrearPregunta(); }
  if(tipo==='opcion'&&(opts.some(o=>!o)||new Set(opts).size<3)){ toast('Escribe tres respuestas distintas'); return openCrearPregunta(); }
  if(exp.length<3){ toast('Explica por qué'); return openCrearPregunta(); }
  creaGuarda(p,'bib',h,tipo==='vf'?{k:'vf',q,a:vf,exp,tema}:{k:'opcion',q,opts,a:opts[buena],exp,tema});
  await say({face:'🦉',name:'Sabina',text:`¡Una pregunta estupenda! Se la llevo al alcalde y, si le parece bien, se la dará a ${h.name}.`});
}

/* ---------- La hermana la recibe en el buzón ---------- */
async function answerPregunta(m){
  const p=P(), x=m.extra||{}; if(!p||m.estado==='completado') return;
  const ask=async()=>{
    if(x.k==='cuenta'){ let v='';
      const pr=say({face:'❓',name:'Pregunta de '+(x.de||'tu hermana'),text:m.texto,html:`<div class="mdisp" id="cr-disp">&nbsp;</div><div class="mpad" id="cr-pad" style="margin:6px auto">${['1','2','3','4','5','6','7','8','9',',','0','⌫'].map(k=>`<button class="btn" data-k="${k}">${k}</button>`).join('')}</div>`,buttons:[{t:'Volver'},{t:'✔ Comprobar',cls:'green'}]});
      const pad=document.getElementById('cr-pad'); if(pad) pad.onclick=ev=>{ const b=ev.target.closest('button'); if(!b) return; const k=b.dataset.k; if(k==='⌫') v=v.slice(0,-1); else if(k===','){ if(!v.includes(',')) v=(v||'0')+','; } else if(v.length<8) v+=k; beep(600,0.03); document.getElementById('cr-disp').innerHTML=v||'&nbsp;'; };
      const r=await pr; if(r!==1) return null; const n=creaNum(v); return n==null?'':n; }
    const opts=x.k==='vf'?[['✅ Verdadero',true],['❌ Falso',false]]:shuffle(x.opts.map(o=>[o,o]),Math.random);
    const r=await say({face:'❓',name:'Pregunta de '+(x.de||'tu hermana'),text:m.texto,buttons:[{t:'Volver'}].concat(opts.map(o=>({t:o[0]})))});
    return r?opts[r-1][1]:null;
  };
  const bien=v=>x.k==='cuenta'?(typeof v==='number'&&Math.abs(v-x.a)<0.001):v===x.a;
  let v=await ask(); if(v===null) return;
  let primera=true;
  if(!bien(v)){ primera=false; beep(220,0.2,'sawtooth',0.03); await say({face:'❓',name:'¡Casi!',text:'Vuelve a leerla con calma y prueba otra vez.'}); v=await ask(); if(v===null) return; }
  const sol=x.k==='vf'?(x.a?'verdadero':'falso'):x.k==='cuenta'?String(x.a).replace('.',','):x.a;
  if(bien(v)){
    let premio=0; if(primera&&!p.rewarded[m.id]){ p.rewarded[m.id]=1; premio=m.premio||5; p.coins+=premio; p.counters.earned+=premio; }
    setMsgState(m,'completado'); addNews(p,'❓',`ha resuelto ${x.k==='cuenta'?'el problema':'la pregunta'} de ${x.de||'su hermana'}`); fanfare();
    await say({center:true,html:`<div class="reward"><div style="font-size:56px">🎉</div><div style="font-size:26px;font-weight:800">¡Correcto!</div>${x.exp?`<div style="font-size:18px">${esc(x.de||'')} dice: «${esc(x.exp)}»</div>`:''}<div class="rw-items">${premio?`<div class="rw-item">🔘 +${premio} botones</div>`:''}</div></div>`});
  } else {
    setMsgState(m,'completado');
    await say({face:'❓',name:'La respuesta',text:`Era ${sol}. ${x.exp?(x.de||'Tu hermana')+' lo explica así: '+x.exp:''}`});
  }
  renderMail();
}

/* ---------- Modo alcalde: aprobar o devolver ---------- */
function creaVista(c){
  const d=c.dato||{};
  if(c.area==='telar') return `<div class="counter">Solución: ${d.cartas} tarjetas${d.msg?' · «'+esc(d.msg)+'»':''}</div>`;
  const sol=d.k==='vf'?(d.a?'Verdadero':'Falso'):d.k==='cuenta'?String(d.a).replace('.',','):esc(d.a);
  return `<div>${esc(d.q)}</div>${d.k==='opcion'?`<div class="counter">Opciones: ${d.opts.map(esc).join(' · ')}</div>`:''}<div class="counter">Su respuesta: <b>${sol}</b> · ${esc(d.exp||'')}${d.tema?' · tema: '+esc(d.tema):''}</div>`;
}
function renderCreaBox(box){
  const L=creas().slice().reverse(), pend=L.filter(c=>c.estado==='pendiente');
  if(!L.length) return; // aparece cuando alguna llega a la maestría 11 e inventa algo
  const b=box('✏️ Inventos de las niñas'+(pend.length?` (${pend.length} por mirar)`:''),!!pend.length);
  L.slice(0,10).forEach(c=>{ const A=CREA_AREA[c.area], dd=new Date(c.t);
    const row=el('div','msgrow'); const tx=el('div','mt',`<b>${A.e} ${esc(c.nombre)} → ${esc(c.paraNombre)} · ${A.n} · ${dd.getDate()}/${dd.getMonth()+1}</b>${creaVista(c)}`);
    if(c.area==='telar'&&c.dato&&c.dato.t) tx.append(fabricCanvas(c.dato.t.split(''),c.dato.w,{s:Math.max(10,Math.min(20,Math.floor(180/c.dato.w)))}));
    row.append(tx);
    if(c.estado==='pendiente'){
      const ok=el('button','btn green',c.para==='alcalde'?'✅ Resuelto':'✅ Aprobar'); ok.onclick=async()=>{
        if(!await alcHaz('pueblo','crea',{id:c.id,ok:true},`${A.n} de ${c.nombre} aprobado`)) return;
        await alcHaz(c.de,'tarea',{tipo:'carta',texto:c.para==='alcalde'?`¡He resuelto tu problema! Estaba muy bien pensado. Aquí tienes un premio por inventarlo.`:`¡He aprobado tu ${A.n} para ${c.paraNombre}! Ya lo tiene en su buzón. Aquí tienes un premio por inventarlo.`,premio:5},'Carta para '+c.nombre);
        toast('✅ Aprobado'); renderAlcalde(); };
      const no=el('button','btn','✏️ Devolver'); no.onclick=async()=>{
        const r=await say({face:'✏️',name:'Devolver a '+c.nombre,speak:false,html:`<div class="counter">Dile qué cambiar. Le llega como carta.</div><textarea class="inputline" id="cr-r" maxlength="240" rows="3" style="width:100%;resize:none;font-family:inherit" placeholder="Casi: revisa la respuesta…"></textarea>`,buttons:[{t:'Cancelar'},{t:'Devolver',cls:'primary'}]});
        const t=creaVal('cr-r'); if(r!==1||!t) return;
        if(!await alcHaz('pueblo','crea',{id:c.id,ok:false,resp:t},`${A.n} de ${c.nombre} devuelto`)) return;
        await alcHaz(c.de,'tarea',{tipo:'carta',texto:`Sobre tu ${A.n} para ${c.paraNombre}: ${t}`,premio:0},'Carta para '+c.nombre);
        renderAlcalde(); };
      row.append(ok,no);
    } else row.append(el('span','chip',c.estado==='ok'?'✅ Aprobado':'✏️ Devuelto'));
    b.append(row); });
}
// orden 'crea' (pueblo): se aplica dos veces sin efecto
function creaAplica(d){
  const c=creas().find(x=>x.id===d.id); if(!c) return false;
  if(c.estado!=='pendiente') return true;
  c.estado=d.ok?'ok':'no'; if(d.resp) c.resp=ordTexto(d.resp,240);
  if(!d.ok||c.para==='alcalde'||!DB.profiles.some(q=>q&&q.id===c.para)) return true;
  const id='LC'+c.id+'-'+c.para; if(localMsgs().some(m=>m.id===id)) return true;
  const x=c.dato||{};
  if(c.area==='telar'){ const w=ordNum(x.w,2,10,6), t=String(x.t||'').replace(/[^rbygwp]/g,'').slice(0,100); if(!t||t.length%w) return true;
    localMsgs().push({id,para:c.para,tipo:'reto',texto:x.msg||`¡${c.nombre} ha inventado este reto para ti! Puede hacerse con ${x.cartas} tarjetas.`,premio:10,estado:'nuevo',t:Date.now(),extra:{w,t,de:c.nombre,best:x.cartas}}); }
  else localMsgs().push({id,para:c.para,tipo:'pregunta',texto:ordTexto(x.q,240),premio:5,estado:'nuevo',t:Date.now(),extra:{k:x.k,a:x.a,opts:x.opts,exp:ordTexto(x.exp||'',160),de:c.nombre}});
  return true;
}
