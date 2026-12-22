"""El pueblo ligero (js/mundo/piezas.js) se ve igual que dibujado trazo a trazo.

1) Ningún edificio ni adorno se sale de su «caja» (lo que se sale, se cortaría).
2) El mismo fotograma, con piezas guardadas y sin ellas, en muchos sitios, de día y de noche, en Navidad y sin ella:
   casi ningún píxel cambia (solo se admite la inclinación de los árboles con el viento).
3) Cuánto baja el número de trazos por fotograma.

Uso:  python3 pruebas/pueblo_ligero.py [ruta a index.html] [carpeta para guardar las parejas de imágenes]
"""
import asyncio, os, sys, base64
from playwright.async_api import async_playwright
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREPARA = r"""()=>{ window.__a=setInterval(()=>{ const b=document.querySelectorAll('#dlg.on .dlgbtns button'); if(b.length) b[b.length-1].click(); },40);
  DB.profiles[0]=newProfile('Berta',9,'#4a8fdc'); DB.profiles[1]=newProfile('Cintia',6,'#e4574f');
  DB.profiles.forEach((p,i)=>{ p.met=true; p.code='1111'; p.coins=900; p.bridge=9999; p.obras=p.obras||{a:{}}; p.obras.a=p.obras.a||{}; OBRAS.forEach(o=>{ p.obras.a[o.id]=o.precio; });
    p.fabrics=[{w:6,cells:'rrbbrrbbrrbbrrbbrr'.split('')},{w:5,cells:'ryryryryryryryr'.split('')}]; p.stars=Object.assign({},p.stars); for(let k=0;k<60;k++) p.stars['x'+k]=3; });
  saveQuiet(); show('profiles'); renderProfiles(); enterGame(0); }"""
LLENA = r"""()=>{ const mal=[]; const intenta=(n,f)=>{ try{ f(); }catch(e){ mal.push(n+': '+e); } };
  DB.profiles.forEach((p,i)=>{
    intenta('jardín',()=>{ [['sh_rosa',3],['sh_cam_baldosa',1]].forEach(()=>0); });
    if(typeof gcIni==='function') intenta('granja',()=>{ const G=gcIni(p); ['vaca','oveja','gallina','caballo','cerdo'].forEach((k,j)=>G.an.push({id:'r'+i+j,k,s:j%2?'m':'h',n:'A'+j,v:0,dc:30,pts:60,ult:null,desde:today()})); });
    if(typeof bvPlanta==='function') intenta('bulevar',()=>{ BV.huecos.slice(i*4,i*4+4).forEach((h,j)=>bvPlanta(p,h.id,['bv_olivo','bv_jacaranda','bv_magnolio'][j%3],60)); }); });
  if(typeof navPuestos==='function') intenta('árbol',()=>{ NAV_ADORNOS.forEach(a=>{ navDatos(P())[a.id]=today(); }); });
  if(typeof BV_CACHE!=='undefined') BV_CACHE.t=0; return mal; }"""
CAJAS = r"""()=>{ stopLoop(); const mal=[]; player.x=1200; player.y=820; cam.ok=false; drawVillage(); PIE.on=false; const M=260;
  const st=progressStats(P()), ctx={p:P(),pA:DB.profiles[0],pB:DB.profiles[1],st};
  const mira=(id,caja,fn)=>{ const [x0,y0,x1,y1]=caja, w=Math.ceil(x1-x0)+2*M, h=Math.ceil(y1-y0)+2*M, cv=document.createElement('canvas'); cv.width=w; cv.height=h; const g=cv.getContext('2d',{willReadFrequently:true}); g.translate(M-x0,M-y0);
    const cam0={...cam}; Object.assign(cam,{x:x0-100,y:y0-100}); PIE.humo=[]; const res=[0,0,0,0]; for(const t of [0.3,1.1,2.2,3.9]){ tGlobal=t; g.save(); fn(g); g.restore(); } PIE.humo=null; Object.assign(cam,cam0);
    const d=g.getImageData(0,0,w,h).data; let a=w,b=h,c=-1,e=-1; for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(d[(y*w+x)*4+3]>8){ if(x<a)a=x; if(x>c)c=x; if(y<b)b=y; if(y>e)e=y; }
    if(c<0) return; const s=[M-a,M-b,c-(w-M)+1,e-(h-M)+1].map(Math.ceil); if(s.some(v=>v>0)) mal.push(id+' se sale (izq, arriba, der, abajo): '+s); };
  edificiosActivos().forEach(e=>{ const b=edRect(e); mira(e.id,e.caja?e.caja(b):[b.x-50,b.y-80,b.x+b.w+50,b.y+b.h+40],g=>e.dibuja(g,b,ctx)); });
  DECO.ent.filter(e=>e.caja).forEach((e,i)=>mira(e.id||i,e.caja,g=>e.d(g)));
  [['A',0],['B',1]].forEach(([k,i])=>{ const b=B['plot'+k]; mira('plot'+k,[b.x-30,b.y-70,b.x+b.w+30,b.y+b.h+16],g=>drawPlot(g,b,DB.profiles[i])); });
  PIE.on=true; return mal; }"""
COMPARA = r"""async([x,y,t])=>{ stopLoop(); tapFx=null; const pinta=on=>{ PIE.on=on; pzVacia(); tGlobal=t; player.x=player.tx=x; player.y=player.ty=y; player.moving=false; player.blinkT=1; cam.ok=false; if(typeof PV!=='undefined') PV.t=t; drawVillage(); if(on) drawVillage(); return vctx.getImageData(0,0,vcanvas.width,vcanvas.height); };
  pinta(true); const a=pinta(false), ua=vcanvas.toDataURL('image/jpeg',.8), b=pinta(true), ub=vcanvas.toDataURL('image/jpeg',.8); let n=0; for(let i=0;i<a.data.length;i+=4) if(Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2])>90) n++;
  const P0=CanvasRenderingContext2D.prototype, f=P0.fill, s=P0.stroke; let tr=0; P0.fill=function(...q){ tr++; return f.apply(this,q); }; P0.stroke=function(...q){ tr++; return s.apply(this,q); };
  PIE.on=false; drawVillage(); const antes=tr; PIE.on=true; drawVillage(); let ahora=0; for(let i=0;i<20;i++){ tr=0; await new Promise(r=>setTimeout(r,33)); drawVillage(); ahora+=tr/20; } P0.fill=f; P0.stroke=s;
  return {dif:n/(a.data.length/4)*100, antes, ahora:Math.round(ahora), ua, ub, mb:Math.round(PIE.px*4/1048576)}; }"""
async def main(path, carpeta):
    fallos = 0
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        for q in ['&fecha=2026-12-22&dia', '&fecha=2026-12-22&noche', '&fecha=2027-02-10&dia', '&fecha=2027-02-10&noche', '&fecha=2027-10-10&dia']:
            pg = await b.new_page(viewport={'width': 1280, 'height': 752}, device_scale_factor=1.5)
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('**/*google*/**', lambda r: r.abort())
            await pg.goto('file://' + os.path.abspath(path) + '?prueba' + q)
            await pg.evaluate(PREPARA); await pg.wait_for_timeout(1500)
            errs += await pg.evaluate(LLENA)
            errs += await pg.evaluate(CAJAS)
            peor = 0; tr = []
            for i, (x, y) in enumerate([(600, 600), (1200, 900), (1700, 700), (2450, 600), (2450, 1300), (1200, -150), (700, 2000), (2300, 2000), (500, 1300)]):
                r = await pg.evaluate(COMPARA, [x, y, 3.25 + i])
                peor = max(peor, r['dif']); tr.append((r['antes'], r['ahora']))
                if r['dif'] > 0.8: errs.append(f"en {x},{y} cambia el {r['dif']:.2f} % de la imagen")
                if carpeta:
                    os.makedirs(carpeta, exist_ok=True)
                    for k, u in (('antes', r['ua']), ('ahora', r['ub'])): open(f"{carpeta}/{q.replace('&','_')}-{i}-{k}.jpg", 'wb').write(base64.b64decode(u.split(',')[1]))
            print(q, 'bien' if not errs else 'FALLA', f"· peor diferencia {peor:.2f} % · trazos por fotograma (antes, ahora): {tr} · {r['mb']} MB de piezas")
            for e in errs: print('   -', e)
            fallos += len(errs); await pg.close()
        await b.close()
    sys.exit(1 if fallos else 0)
asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(RAIZ, 'index.html'), sys.argv[2] if len(sys.argv) > 2 else None))
