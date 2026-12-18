"use strict";
/* =========================================================
   MAPAS DE LA BIBLIOTECA (desde el 17 dic 2026)
   window.MAPAS[id] = {w, h, prov:{id:{n, d, b:[x0,y0,x1,y1], c:[x,y], cap:[nombre,x,y]}}, grupos:{id:{n, p:[provincias], cap, color}}, marco?, otras?}
   Los datos de cada mapa vienen en su archivo (espana-datos.js lo genera una herramienta; ver guia/biblioteca.md, «Mapas»).
   mapaSVG(id, o) devuelve el dibujo como texto SVG. Lo usan los libros (al cargar el tema) y la pregunta «toca en el mapa»
   (js/zonas/preguntas.js, tipo 'mapa'). Opciones:
     zona:[grupos]     encuadra esos grupos (sin zona, el mapa entero); lo de fuera se ve en gris claro
     nivel:'grupo'|'prov'  qué es cada pieza (una comunidad entera o una provincia)
     nombres:true      escribe el nombre de cada pieza de la zona
     capitales:true    punto en la capital de cada provincia de la zona (capNombres:true le pone el nombre si no se llama como la provincia)
     numeros:true      un número en cada pieza, en el orden de la zona (para una leyenda debajo)
     capCom:true       estrella en la capital de cada comunidad de la zona (capComNombres:true, con su nombre); capCom:['mad'] solo en esas
     toca:true         piezas que se pueden tocar (data-z) · sel, bien, mal: piezas marcadas
     gris:true         piezas de la zona sin color (para preguntar sin dar pistas)
   ========================================================= */
const MAPA_GRIS='#ece6d8', MAPA_BORDE='#8a7a5c';
function mapaUnidades(M,o){ // [{id, n, provs, color, cap}]
  const zona=o.zona||Object.keys(M.grupos);
  if(o.nivel==='grupo') return zona.map(g=>({id:g,n:M.grupos[g].n,provs:M.grupos[g].p,color:M.grupos[g].color}));
  const out=[]; zona.forEach(g=>M.grupos[g].p.forEach(p=>out.push({id:p,n:M.prov[p].n,provs:[p],color:M.grupos[g].color,g})));
  if(o.nivel==='prov'&&o.zona&&o.zona.length===1){ const pal=['#f6c26b','#8fc7e8','#a8d98a','#f2a0a0','#c7a8e6','#f5d76e','#9adbc8','#f0b38a','#b8c4f0']; out.forEach((u,i)=>u.color=pal[i%pal.length]); }
  return out;
}
function mapaCaja(M,provs){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; provs.forEach(p=>{ const b=M.prov[p].b; x0=Math.min(x0,b[0]); y0=Math.min(y0,b[1]); x1=Math.max(x1,b[2]); y1=Math.max(y1,b[3]); }); return [x0,y0,x1,y1]; }
function mapaCentro(M,provs){ if(provs.length===1) return M.prov[provs[0]].c; // el centro de la provincia más grande del grupo
  let best=provs[0], ba=-1; provs.forEach(p=>{ const b=M.prov[p].b, a=(b[2]-b[0])*(b[3]-b[1]); if(a>ba){ ba=a; best=p; } }); const c=M.prov[best].c, k=mapaCaja(M,provs);
  return [(c[0]*2+(k[0]+k[2])/2)/3,(c[1]*2+(k[1]+k[3])/2)/3]; }
function mapaEstrella(x,y,r,sw){ let d=''; for(let i=0;i<10;i++){ const a=Math.PI/5*i-Math.PI/2, rr=i%2?r*0.45:r; d+=(i?'L':'M')+(x+rr*Math.cos(a)).toFixed(1)+' '+(y+rr*Math.sin(a)).toFixed(1); }
  return `<path d="${d}Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="${(sw*1.2).toFixed(2)}" pointer-events="none"/>`; }
function mapaSVG(id,o){
  o=o||{}; const M=window.MAPAS[id]; if(!M) return '';
  const uds=mapaUnidades(M,o), enZona=new Set(uds.flatMap(u=>u.provs));
  const k=mapaCaja(M,o.zona?[...enZona]:Object.keys(M.prov));
  const pw=Math.max(k[2]-k[0],40), ph=Math.max(k[3]-k[1],40), pad=Math.max(pw,ph)*0.09;
  let vx=k[0]-pad, vy=k[1]-pad, vw=pw+2*pad, vh=ph+2*pad;
  if(vw<vh*0.8){ vx-= (vh*0.8-vw)/2; vw=vh*0.8; } // que no quede demasiado estrecho
  const fs=Math.max(vw,vh)/30, sw=Math.max(vw,vh)/600, ESC=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  let s=`<svg viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-height:${o.alto||420}px;display:block;margin:6px auto;background:#dff0fb;border-radius:14px" font-family="Baloo 2, sans-serif">`;
  // fondo: lo que no es de la zona
  Object.keys(M.prov).forEach(p=>{ if(!enZona.has(p)) s+=`<path d="${M.prov[p].d}" fill="${MAPA_GRIS}" stroke="#c9bfa8" stroke-width="${sw}"/>`; });
  if(M.marco&&(!o.zona||o.zona.includes('cnr'))) s+=`<path d="${M.marco}" fill="none" stroke="#9ab" stroke-width="${sw*1.5}" stroke-dasharray="${sw*6} ${sw*4}"/>`;
  uds.forEach(u=>{
    const marca=u.id===o.bien?'#3fae49':u.id===o.mal?'#e4574f':u.id===o.sel?'#f29b38':null;
    const fill=marca||(o.gris?'#fbf6ea':u.color||'#f6e7c1');
    s+=`<g${o.toca?` data-z="${u.id}" style="cursor:pointer"`:''}>`;
    u.provs.forEach(p=>{ s+=`<path d="${M.prov[p].d}" fill="${fill}" stroke="${MAPA_BORDE}" stroke-width="${sw*(o.nivel==='grupo'?0.6:1.4)}" stroke-linejoin="round"/>`; });
    if(marca) u.provs.forEach(p=>{ s+=`<path d="${M.prov[p].d}" fill="none" stroke="${u.id===o.sel&&!o.bien?'#7a2e00':marca}" stroke-width="${sw*3.2}" stroke-linejoin="round" pointer-events="none"/>`; }); // contorno grueso: se ve también en los mapas de colores
    const b=mapaCaja(M,u.provs), chico=Math.hypot(b[2]-b[0],b[3]-b[1])<Math.max(vw,vh)/22;
    if(chico){ const c=mapaCentro(M,u.provs); s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${(Math.max(vw,vh)/30).toFixed(1)}" fill="${marca||'rgba(255,255,255,0.01)'}" fill-opacity="${marca?0.45:1}" stroke="${marca||MAPA_BORDE}" stroke-width="${sw*1.2}" stroke-dasharray="${sw*3} ${sw*2}"/>`; }
    s+='</g>';
  });
  if(o.nivel==='grupo') uds.forEach(u=>{ s+=`<path d="${u.provs.map(p=>M.prov[p].d).join('')}" fill="none" stroke="#5e5036" stroke-width="${sw*1.6}" stroke-linejoin="round" pointer-events="none"/>`; });
  const txt=(x,y,t,tam,peso)=>`<text x="${x}" y="${y}" font-size="${(tam).toFixed(1)}" font-weight="${peso||700}" text-anchor="middle" fill="#3b3020" stroke="#fff" stroke-width="${(tam/5).toFixed(2)}" paint-order="stroke" pointer-events="none">${ESC(t)}</text>`;
  if(o.nombres) uds.forEach(u=>{ const c=(u.provs.length===1&&M.ajuste&&M.ajuste[u.provs[0]])||mapaCentro(M,u.provs), b=mapaCaja(M,u.provs), t=Math.min(fs,Math.max(fs*0.55,(b[2]-b[0])*1.15/(u.n.length*0.55)));
    let y=c[1]+t*0.35; if(o.capitales&&u.provs.length===1){ const k=M.prov[u.provs[0]].cap; if(Math.abs(k[2]-c[1])<t*0.9&&Math.abs(k[1]-c[0])<u.n.length*t*0.3) y=k[2]+t*1.25; } s+=txt(c[0],y,u.n,t); });
  if(o.numeros) uds.forEach((u,i)=>{ const c=mapaCentro(M,u.provs), r=fs*0.62; s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${r.toFixed(1)}" fill="#fff" stroke="#5e5036" stroke-width="${sw*1.3}" pointer-events="none"/>`+`<text x="${c[0]}" y="${(c[1]+r*0.42).toFixed(1)}" font-size="${(r*1.15).toFixed(1)}" font-weight="800" text-anchor="middle" fill="#3b3020" pointer-events="none">${i+1}</text>`; });
  if(o.capitales) uds.forEach(u=>u.provs.forEach(p=>{ const P=M.prov[p], [n,x,y]=P.cap; s+=`<circle cx="${x}" cy="${y}" r="${(fs*0.28).toFixed(1)}" fill="#c0392b" stroke="#fff" stroke-width="${sw*1.2}" pointer-events="none"/>`;
    if(o.capNombres&&n!==P.n) s+=txt(x,y-fs*0.55,n,fs*0.72,600); }));
  if(o.capCom){ const gs=Array.isArray(o.capCom)?o.capCom:(o.zona||Object.keys(M.grupos)); gs.forEach(g=>{ const G=M.grupos[g]; (G.capitales||[]).forEach(([n,x,y])=>{ s+=mapaEstrella(x,y,fs*0.62,sw); if(o.capComNombres) s+=txt(x,y-fs*0.75,n,fs*0.8,700); }); }); }
  return s+'</svg>';
}
