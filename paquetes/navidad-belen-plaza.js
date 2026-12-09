"use strict";
/* =========================================================
   NAVIDAD · el gran Belén de la plaza (desde el 9 dic 2026)
   Primera obra del Taller de obras (js/zonas/obras.js): 500 botones entre las dos, solo en Navidad.
   Mientras no esté pagado se ve el solar vallado en la plaza con lo que llevan. Si el 7 de enero no está
   terminado, lo aportado se guarda (p.obras.a.belenPlaza) y se sigue la Navidad siguiente.
   Terminado, sale cada Navidad en la plaza. Se dibuja con las mismas piezas del Belén de casa (BL_PIEZAS).
   ========================================================= */
const BPZ={x:950,y:878,w:140,h:106};
const BPZ_OBRA=obra({ id:'belenPlaza', n:'Belén de la plaza', e:'🌟', precio:500,
  txt:'Un gran Belén en la plaza del pueblo, para todas las Navidades.', donde:'Lo veréis en la plaza cada Navidad.',
  forma:[{t:'r',x:-44,y:-6,w:88,h:6,c:'#7fc06a'},{t:'r',x:-30,y:-40,w:60,h:34,c:'#c98f5a'},{t:'p',p:[[-38,-38],[0,-62],[38,-38]],c:'#8a5a36'},{t:'r',x:-10,y:-30,w:20,h:24,c:'#4a3424'},{t:'c',x:0,y:-72,r:5,c:'#f4c430'}],
  cuando:()=>paqActivo(NAV) });
// piezas del Belén grande: [id, x, y (pie, desde el centro abajo), tamaño, volteada]
const BPZ_PIEZAS=[['montana',-48,-30,0.42,0],['portal',4,-8,0.55,0],['palmera',-58,-6,0.42,0],['estrella',6,-98,0.36,0],
  ['buey',-14,-18,0.5,0],['mula',26,-18,0.5,1],['jose',-14,-10,0.62,0],['maria',22,-10,0.62,1],['nino',4,-8,0.6,0],['angel',4,-68,0.5,0],
  ['oveja',-52,10,0.6,0],['oveja2',-36,14,0.6,1],['pastor',-62,12,0.6,0],['fuego',52,10,0.6,0],['pastora',62,12,0.6,1]];
function bpzDibuja(c,b){
  const cx=b.x+b.w/2, by=b.y+b.h, hecha=obraHecha(BPZ_OBRA);
  c.fillStyle='rgba(40,70,20,.2)'; c.beginPath(); c.ellipse(cx+6,by+2,b.w*0.56,12,0,0,Math.PI*2); c.fill();
  if(!hecha){ // el solar vallado, con troncos y el cartel de la obra
    roundRect(c,b.x+6,by-46,b.w-12,40,8); c.fillStyle='#d9c3a0'; c.fill(); ol(c,2.4);
    tallerTroncos(c,cx-30,by-18,5);
    c.strokeStyle=OUT; c.lineWidth=2.4; for(let px=b.x+4;px<=b.x+b.w-4;px+=22){ c.beginPath(); c.moveTo(px,by-4); c.lineTo(px,by-34); c.stroke(); }
    for(const yy of [by-28,by-14]){ c.beginPath(); c.moveTo(b.x+4,yy); c.lineTo(b.x+b.w-4,yy); c.strokeStyle=OUT; c.lineWidth=4.6; c.stroke(); c.strokeStyle='#f4c430'; c.lineWidth=2.6; c.stroke(); }
    signX(c,cx,by-66,'🌟 '+Math.min(BPZ_OBRA.precio,obraTotal('belenPlaza'))+'/'+BPZ_OBRA.precio);
    return;
  }
  roundRect(c,b.x,by-30,b.w,26,10); c.fillStyle='#8a5a36'; c.fill(); ol(c,2.6); // mesa con musgo
  c.beginPath(); c.ellipse(cx,by-30,b.w/2+2,10,0,0,Math.PI*2); c.fillStyle='#5f9a3e'; c.fill(); ol(c,2.4);
  BPZ_PIEZAS.forEach(([id,x,y,s,f])=>{ const pz=blPieza(id); if(!pz) return; c.save(); c.translate(cx+x,by-30+y); c.scale(f?-s:s,s); try{ pz.d(c,null,tGlobal,!!f); }catch(e){ apuntaFallo(e,'belenPlaza:'+id); } c.restore(); });
}
async function bpzAbre(){
  if(!obraHecha(BPZ_OBRA)) return openTaller('belenPlaza');
  const partes=DB.profiles.filter(Boolean).map(q=>`<div class="rw-item">${esc(q.name)}: 🔘 ${obraAport(q,'belenPlaza')}</div>`).join('');
  return say({face:'🦫',name:NPCS.rufo.n,text:'¡El gran Belén de la plaza! Lo construisteis entre las dos. Cada Navidad volverá a estar aquí.',html:`<div class="rw-items">${partes}</div>`,buttons:[{t:'¡Qué bonito!',cls:'primary'}]});
}
edificio({ id:'belenPlaza', x:BPZ.x, y:BPZ.y, w:BPZ.w, h:BPZ.h, door:[BPZ.x+BPZ.w/2,BPZ.y+BPZ.h+12],
  activo:()=>paqActivo(NAV), ve:b=>vis(b.x+b.w/2,b.y+b.h/2-30,160),
  toque:b=>({x:b.x,y:b.y-80,w:b.w,h:b.h+80}),
  dibuja:(c,b)=>bpzDibuja(c,b), abre:()=>bpzAbre(), alcalde:()=>bpzAbre(), mapa:{etiqueta:'🌟'} });
