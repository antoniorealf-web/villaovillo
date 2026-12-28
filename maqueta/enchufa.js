"use strict";
/* =========================================================
   PUEBLO EN MAQUETA · enchufarla al juego
   Se carga la última y cambia solo esto: el tamaño de la vista, el dibujo del pueblo y del mapa, y que los tejados también se toquen.
   El ajuste de profundidad es una orden del alcalde (campo hondo).
   ========================================================= */
{
  const antes={dibuja:drawVillage, tam:resizeVillage, toca:handleWorldTap, visita:visitTap, alcalde:renderAlcalde, mapa:openMap};
  resizeVillage=function(){ if(MQ.falla) return antes.tam();
    const r=$('#vwrap').getBoundingClientRect(); vDpr=dprJuego(); vcanvas.width=Math.round(r.width*vDpr); vcanvas.height=Math.round(r.height*vDpr);
    vScale=r.height/800; if(r.width/vScale<800) vScale=r.width/800; vScale=Math.max(0.45,Math.min(1.5,vScale)); viewW=r.width/vScale; viewH=r.height/vScale; fijaMundo(); cam.ok=false; };
  drawVillage=function(){ if(REMOTO&&!MQ.J&&!MQ.falla&&!MQ.pedida){ MQ.pedida=true; mqCarga(); } mqCambia();
    if(!mqHaySuelo()) return antes.dibuja(); // sin imágenes o sin la otra orilla: el pueblo de siempre
    if(MQ.lista){ mdSuelta(); return mqPueblo(); }
    const c=vctx, W=vcanvas.width, H=vcanvas.height, k=vDpr; c.setTransform(1,0,0,1,0,0); c.fillStyle=plNieve()?'#a9c4e2':'#9ccf70'; c.fillRect(0,0,W,H); c.fillStyle='#fffaf1'; c.textAlign='center'; c.textBaseline='middle'; c.font=`800 ${26*k}px 'Baloo 2',sans-serif`; c.fillText('Preparando el pueblo…',W/2,H/2-26*k); c.fillStyle='rgba(255,255,255,.4)'; roundRect(c,W/2-130*k,H/2,260*k,18*k,9*k); c.fill(); c.fillStyle='#fffaf1'; roundRect(c,W/2-130*k,H/2,Math.max(18,260*MQ.av)*k,18*k,9*k); c.fill(); };
  /* los tejados ahora sobresalen por arriba: tocarlos es tocar el edificio (si no hay delante un vecino u otra cosa que se toque) */
  const tejado=(x,y)=>{ if(!MQ.lista||!mqHaySuelo()||npcs.some(n=>Math.hypot(n.x-x,n.y-38-y)<44)||edificiosActivos().some(e=>edToca(e,x,y))) return y;
    for(const id of ['taller','tienda','ayto','panaderia','biblio','obras','houseA','houseB','casa_bellota','casa_roque','labVivo','cafVivo']){ if(id==='labVivo'&&!(zonaAbierta('lab')&&labLista())||id==='cafVivo'&&!(cfActiva()&&cfLista())) continue; const b=B[id], a=MQ.J.img[id.startsWith('house')?'casaNina':id]; if(!b||!a||(/^casa_/.test(id)&&!AMPLIO)) continue; const w=a.a[2]*0.34-12, al=a.a[1]*0.68, cx=b.x+b.w/2; if(id==='ayto'&&y<b.y+b.h-215&&Math.abs(x-cx)>34) continue; if(Math.abs(x-cx)<w&&y<b.y&&y>b.y+b.h-al+(id==='ayto'?0:26)) return b.y+b.h/2; } return y; };
  handleWorldTap=function(x,y){ const y2=tejado(x,y); return antes.toca(y2!==y?clamp(x,0,1e5):x,y2); };
  openMap=function(){ if(!MQ.lista||!mqHaySuelo()) return antes.mapa(); const b=BGC; BGC=MQ.im.get('suelo-mini'); try{ antes.mapa(); }finally{ BGC=b; } mqMapa(); };
  /* modo alcalde: elegir la profundidad */
  renderAlcalde=function(){ antes.alcalde(); const V=$('#alc-body'), ref=[...V.querySelectorAll('details')].find(d=>/Día y noche/.test(d.textContent.slice(0,40)))||V.lastChild, d=el('details','panel alc-sec'); d.style.marginBottom='14px'; d.open=true; d.append(el('summary','wsec','🏔️ Profundidad del pueblo'));
    d.append(el('div','counter','Al andar, las casas y los árboles se mueven un poquito, como en una maqueta de verdad. Aquí eliges cuánto.')); const r=el('div','choice'); r.style.cssText='justify-content:flex-start;margin-top:8px'; for(const k in MQ_HONDO){ const b=el('button',mqHondo()===k?'sel':'',MQ_HONDO[k][1]+(k==='suave'?' (de serie)':'')); b.onclick=async()=>{ if(await alcHaz('pueblo','set',{campo:'hondo',valor:k},'Profundidad del pueblo: '+MQ_HONDO[k][1])){ DB.hondo=k; DB.ajT=Date.now(); saveQuiet(); renderAlcalde(); } }; r.append(b); } d.append(r); ref.after(d); };
  if(!REMOTO) mqCarga().then(()=>{ if(MQ.lista&&curScreen==='profiles') renderProfiles(); }); // en el móvil del alcalde, solo si se da un paseo por el pueblo
}
