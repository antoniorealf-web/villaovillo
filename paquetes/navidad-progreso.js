"use strict";
/* =========================================================
   NAVIDAD · cómo van (desde el 15 dic 2026)
   - navProgreso(p): lo que lleva cada niña de lo que da la Navidad, por apartados [hecho, total], y un % que es
     la media de los apartados (100 % = no le queda nada que conseguir ni comprar esta Navidad).
     Apartados: árbol de la plaza y Belén de la plaza (entre las dos), piezas del Belén que se venden (las de su grupo),
     mejoras del Belén (ampliaciones, luces y movimiento), tienda de Navidad (lo de su grupo; no lo que solo regala el
     calendario), calendario de Adviento (24), Chispín (días del 1 dic al 5 ene), carta a los Reyes y el tema de Navidad.
   - Solo lee (navD, sin crear nada en la partida): vale en el modo alcalde y a distancia.
   - Sale en el modo alcalde (apartado «🎄 Navidad: cómo van», antes del de las cartas) y en el informe (paq.navidad).
   ========================================================= */
function navGrupo(p){ return p&&p.age<=7?'6':'9'; }
function navProgreso(p){
  const D=navD(p), t=navTemp(), g=navGrupo(p), B=D.belen||{}, own=B.own||{};
  const piezas=(typeof BL_PIEZAS!=='undefined'?BL_PIEZAS:[]).filter(x=>x.p>0&&!x.regalo&&(!x.para||x.para===g));
  const tienda=[].concat(FURN.filter(f=>f.paq==='navidad'&&!f.regalo&&(!f.para||f.para===g)).map(f=>({n:f.n,e:f.e,t:tieneMueble(p,f)})),
    SHOP.filter(s=>s.paq==='navidad'&&!s.regalo&&(!s.para||s.para===g)).map(s=>({n:s.n,e:s.e,t:tieneJardin(p,s)})));
  const luz=typeof BL_LUZ!=='undefined'?BL_LUZ:[], anim=typeof BL_ANIM!=='undefined'?BL_ANIM:[];
  const arb=typeof navArbolN==='function'?navArbolN():0, bpz=typeof BPZ_OBRA!=='undefined'?Math.min(500,obraTotal('belenPlaza')):0;
  const adv=Object.keys(((D.adv||{}).abiertas)||{}).length, chi=Object.keys((((D.duende||{})[t]||{}).dias)||{}).length;
  const temaId=g==='6'?'navidad-6':'navidad-9', tema=((p.lec||{}).t||{})[temaId];
  const A=[
    {k:'arbol',e:'🎄',n:'Árbol de la plaza (entre las dos)',h:arb,t:10},
    {k:'belenPlaza',e:'🌟',n:'Belén de la plaza (entre las dos)',h:Math.round(bpz/5),t:100,u:'%'},
    {k:'piezas',e:'🐑',n:'Piezas de su Belén',h:piezas.filter(x=>own[x.id]).length,t:piezas.length},
    {k:'mejoras',e:'💡',n:'Mejoras de su Belén',h:Math.min(2,B.amp||0)+luz.filter(x=>(B.luz||{})[x.id]).length+anim.filter(x=>(B.anim||{})[x.id]).length,t:2+luz.length+anim.length},
    {k:'tienda',e:'🛍️',n:'Tienda de Navidad',h:tienda.filter(x=>x.t).length,t:tienda.length,falta:tienda.filter(x=>!x.t).map(x=>x.e+' '+x.n)},
    {k:'adviento',e:'📅',n:'Calendario de Adviento',h:Math.min(24,adv),t:24},
    {k:'chispin',e:'🧝',n:'Chispín encontrado',h:Math.min(36,chi),t:36},
    {k:'carta',e:'💌',n:'Carta a los Reyes',h:navCarta(p)?1:0,t:1},
    {k:'tema',e:'📚',n:'Tema de Navidad de la Biblioteca',h:tema&&tema.ap?1:0,t:1}
  ].filter(a=>a.t>0);
  const pct=Math.round(A.reduce((s,a)=>s+Math.min(1,a.h/a.t),0)/A.length*100);
  return {pct,apartados:A};
}
function navProgresoHtml(p){
  const R=navProgreso(p), barra=(v,alto,col)=>`<div class="pbar" style="height:${alto}px;margin:3px 0"><i style="width:${v}%;${col?'background:'+col:''}"></i></div>`;
  return `<div style="font-weight:800;font-size:18px">${esc(p.name)} · ${R.pct}%</div>${barra(R.pct,16,'#2e9e5b')}
    <div style="display:grid;grid-template-columns:1fr;gap:2px;margin-top:6px">${R.apartados.map(a=>{ const v=Math.round(Math.min(1,a.h/a.t)*100);
      return `<div style="font-size:14px">${a.e} ${a.n}: <b>${a.u?v+' %':a.h+' de '+a.t}</b>${barra(v,8)}${a.falta&&a.falta.length&&a.falta.length<=6?`<span class="counter">Le falta: ${a.falta.map(esc).join(', ')}</span>`:''}</div>`; }).join('')}</div>`;
}
(function(){ const antes=NAV.alcalde;
  NAV.alcalde=function(box){
    const b=box('🎄 Navidad: cómo van');
    b.append(el('div','counter','Lo que lleva cada una de todo lo que da esta Navidad. 100 % = ya no le queda nada que conseguir ni comprar. El calendario y Chispín van día a día, así que suben solos hasta Reyes.'));
    DB.profiles.filter(Boolean).forEach(q=>{ const card=el('div','panel'); card.style.cssText='margin:10px 0;background:#fffaf1'; card.innerHTML=navProgresoHtml(q); b.append(card); });
    if(antes) return antes.call(this,box);
  };
  const inf=NAV.informe;
  NAV.informe=function(p){ const prev=inf?inf.call(this,p):null, R=navProgreso(p);
    return Object.assign({},prev||{},{progreso:R.pct,apartados:Object.fromEntries(R.apartados.map(a=>[a.k,[a.h,a.t]])),tiendaFalta:(R.apartados.find(a=>a.k==='tienda')||{}).falta||[]}); };
})();
