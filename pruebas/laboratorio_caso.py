"""Juega enteros los casos del laboratorio (Berta, Cintia y papá en su paseo), fallando a propósito a veces.

Uso: [CASOS=arquimedes] python3 pruebas/laboratorio_caso.py [carpeta para capturas]   (sin CASOS, todos)
Falla si hay errores, si el caso se atasca, si los premios no son 15 + 15 o si el paseo del alcalde cambia una partida.
"""
import asyncio, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
VIDEO = os.environ.get('VIDEO')  # copia .webm del vídeo de la Luna: el Chromium de las pruebas no abre .mp4 (sin ella sale el dibujo)
SAL = sys.argv[1] if len(sys.argv) > 1 else None
# un paso del jugador automático: contesta el diálogo, maneja la máquina o va a hablar con quien toca
PASO = r"""()=>{
  const d=document.querySelector('#dlg.on'); if(d){
    const sel=[...d.querySelectorAll('.labsel .btn')], num=d.querySelector('.labnum'), bs=[...d.querySelectorAll('.dlgbtns .btn')];
    if(sel.length){ window.__e=(window.__e||0)+1; sel[window.__e%sel.length].click(); }
    if(num){ window.__n=(window.__n||0)+1; const t=d.querySelector('.dlgtext').textContent; if(/canica|sostiene 300|200 gramos para/.test(t)) window.__q='25'; else if(/purpurina|3 debajo|3 × 3|1 \+ 3/.test(t)) window.__q='13'; else if(/cráneo: mide|un cuarto|4 cabezas/.test(t)) window.__q='480'; else if(/cada centímetro es|mismo lado de la cuerda|196 −/.test(t)) window.__q='130'; else if(/cuadrado|cuadritos/.test(t)) window.__q='4'; else if(/Pequeño tuviera|20 en 100|5 veces/.test(t)) window.__q='25'; else if(/corona|cabe|Cabe/.test(t)) window.__q='200'; else window.__q=window.__q||'80'; for(const c of (window.__n%2===0?window.__q:'60')) num.querySelector(`[data-d="${c}"]`).click(); }
    const T=d.querySelector('.dlgtext'); (window.__leido=window.__leido||[]).push((T||{}).textContent||'');
    let b=bs.find(b=>/Ahora!|Comprobar|ya lo he hecho|Listo/.test(b.textContent))||bs[0]; const ta=d.querySelector('textarea'); if(ta) ta.value='Porque el aire frena'; b.click(); return 'dlg'; }
  if(curScreen!=='lab') return 'fuera:'+curScreen;
  if(LS.maq){ const M=LS.maq, bs=[...document.querySelectorAll('#lab-pie .btn')].filter(b=>!b.disabled), T=M.T;
    if(T&&T.cubeta){ if(T.sel){ bs[Math.random()<0.5?0:1].click(); return 'agua'; } const ya=bs.find(b=>/Lo tengo/.test(b.textContent)); if(!ya){ for(let x=60;x<720&&!T.sel;x+=20) M.toca(x,380); return 'agua'; } }
    if(T&&T.huella&&Object.keys(T.ve).length<T.cosas.length){ const i=T.cosas.findIndex(k=>!T.ve[k]); M.toca(...T.xy[i]); return 'linterna'; }
    if(T&&T.excava&&!T.fin){ window.__x=((window.__x||0)+1)%60; M.toca(40+(window.__x%10)*76,40+Math.floor(window.__x/10)*74); M.suelta(); return 'excava'; }
    if(T&&(T.lupa||T.piedras)){ const i=T.xy.findIndex((p,i)=>!T.ve[i]); if(i>=0){ M.toca(...T.xy[i]); return 'toca'; } }
    if(T&&T.dibujo){ const k=T.fallos.find(k=>!T.ve[k]); if(k){ if(Math.random()<0.4) M.toca(560,262); else M.toca(...T.xy[k]); return 'mira'; } }
    if(T&&T.fichas&&T.buena!==undefined){ const b=bs.filter(b=>b.classList.contains('primary')), n=LAB_CAUSA[Math.random()<0.8?T.buena:0][0]; b.find(b=>b.textContent===n).click(); return 'ficha'; }
    if(T&&T.rosa){ const i=T.pide.find(i=>!T.ve[i]); if(i!==undefined){ const n=LAB_ROSA[i][1], [x,y]=i<12?[238,196]:[596,226], a=Math.PI+(i%12+0.5)*Math.PI/6, r=Math.max(12,172*Math.sqrt(n/2761)*0.6); M.toca(x+Math.cos(a)*r,y+Math.sin(a)*r); return 'rosa'; } }
    if(T&&(T.plastilina||T.vaso||T.sal||T.marcas||T.huella||T.manos||T.fichas||T.rosa||T.camas||T.eje||T.excava||T.capas||T.cuello||T.lupa||T.piedras||T.tiempo||T.dibujo)){ const b=bs.find(b=>/Lo tengo/.test(b.textContent))||bs.find(b=>b.classList.contains('primary'))||bs.find(b=>!/Volver|✓/.test(b.textContent)&&!b.classList.contains('blue')); if(b) b.click(); return 'agua'; }
    const bal=bs.find(b=>/Estas dos/.test(b.textContent)), pq=labPeque(P()), N=pq?4:7, S=k=>[380+(k-(N-1)/2)*Math.min(112,640/N),386];
    if(!T&&!/visto/.test(document.querySelector('#lab-pie .bs').textContent)){ // la balanza: primero dos que no pesan igual; luego, los folios
      if(window.__b===undefined){ window.__b=0; M.toca(...S(0)); M.toca(...S(1)); } else if(window.__b===0){ window.__b=1; bal.click(); M.toca(210,250); M.toca(210,220); M.toca(550,220); M.toca(550,190); (pq?[1,3]:[1,5]).forEach(k=>M.toca(...S(k))); } else { window.__b=undefined; bal.click(); } return 'pesa'; }
    const p=bs.find(b=>/Lo tengo|visto/.test(b.textContent)); if(p){ p.click(); return 'maq'; }
    if(T&&T.man!==undefined&&!T.cae&&T.aire>0&&!bs.some(b=>/Soltar|Otra vez|Ahora sin/.test(b.textContent))){ M.toca(700,250); for(let i=1;i<9;i++) M.mueve(640+60*Math.cos(i*0.7),250+60*Math.sin(i*0.7)); M.suelta(); return 'gira'; }
    if(T&&T.hecho){ const f=['Tierra','Luna','Júpiter'].map(n=>bs.find(b=>b.textContent===n)).filter(Boolean)[0]; if(f&&!f.classList.contains('blue')){ f.click(); return 'mundo'; } }
    const s=bs.find(b=>/Ahora sin/.test(b.textContent))||bs.find(b=>/despacio|Saltar|Ver el/.test(b.textContent))||bs.find(b=>/Soltar|Otra vez|Verlo/.test(b.textContent)); if(s){ s.click(); return 'suelta'; }
    return 'mira'; }
  if(LS.ocup||LS.anda) return 'espera'; const p=P(), s=labPaso(p); if(!s) return 'fin'; if(s.auto) return 'espera'; const k=s.todos?s.todos.find(k=>!labE(p).h.includes(k)):s.k;
  window.__v=(window.__v||0)+1; const q=window.__v%3===0?LAB_EQ.find(x=>x!==k):k, S=LAB_SITIO[q]; labToca(S.x,S.y-40); return 'va'; }"""
async def orden(b, url):
    pg = await b.new_page(); await pg.route('**/*googleapis*/**', lambda r: r.abort()); await pg.goto(url + '?prueba&lab'); r = await pg.evaluate('()=>LAB_ORDEN'); await pg.close(); return r
async def main():
    fallos = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        casos = await orden(b, url); pide = os.environ.get('CASOS', '').split(',') if os.environ.get('CASOS') else casos
        for n_caso, caso, quien in [(i, c, q) for i, c in enumerate(casos) if c in pide for q in ('Berta', 'Cintia', 'papá')]:
            pg = await b.new_page(viewport={'width': 390, 'height': 780} if quien == 'Cintia' else {'width': 1180, 'height': 820}); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200])); await pg.route('**/*googleapis*/**', lambda r: r.abort())
            if VIDEO: await pg.route('**/videos/luna-1971.mp4', lambda r: r.fulfill(path=VIDEO, content_type='video/webm'))
            await pg.goto(url + '?prueba&fecha=2027-02-10&dia&lab')
            await pg.evaluate("()=>{ DB.profiles[0]=newProfile('Berta',9,'#4a8fdc'); DB.profiles[1]=newProfile('Cintia',6,'#e4574f'); DB.profiles.forEach(p=>{p.met=true;p.bridge=400;p.coins=100}); DB.profiles.forEach(p=>{ const D=labD(p); D.casos=labHasta(%d).casos; D.vit={}; LAB_ORDEN.slice(0,%d).forEach(x=>D.vit[LAB_CASOS[x].objeto]=1); }); saveQuiet(); }" % (n_caso, n_caso)); await pg.reload(); await pg.wait_for_function('MQ.lista||MQ.falla')
            if quien == 'papá': await pg.evaluate("()=>{ startVisit(0); }"); await pg.wait_for_timeout(300); antes = await pg.evaluate("()=>JSON.stringify(DB.profiles)")
            else: await pg.evaluate(f"()=>{{ void enterGame({1 if quien == 'Cintia' else 0}); }}"); await pg.wait_for_timeout(800)
            await pg.wait_for_timeout(600); await pg.evaluate("()=>{ document.querySelectorAll('#dlg.on .dlgbtns .btn').forEach(b=>b.click()); P().coins=100; }") if quien != 'papá' else None
            for v in ((1,) if quien == 'papá' else (1, 2, 3)):
                await pg.evaluate("()=>{ document.querySelectorAll('#dlg.on .dlgbtns .btn').forEach(b=>b.click()); show('village'); void openLab(); }"); n = 0; ult = ''; fotos = 0
                if quien == 'papá': await pg.wait_for_timeout(200); await pg.evaluate("()=>document.querySelectorAll('#dlg.on .dlgbtns .btn')[1].click()"); await pg.wait_for_timeout(200); await pg.evaluate(f"()=>document.querySelectorAll('#dlg.on .dlgbtns .btn')[{n_caso}].click()")
                for n in range(900):
                    await pg.wait_for_timeout(70)
                    if SAL and n % 9 == 4: await pg.screenshot(path=f'{SAL}/{caso}-{quien}-{v}-{fotos:02d}.png'); fotos += 1
                    r = await pg.evaluate(PASO)
                    fase = await pg.evaluate("()=>labE(P(),'%s').v" % caso)
                    if fase > v and r in ('fin', 'va', 'espera') and not await pg.evaluate("()=>LS.ocup"): break
                else: fallos.append(f'{quien}: la visita {v} se atasca ({r})')
                print(caso, quien, 'visita', v, 'pasos', n, 'errores', errs)
            if quien == 'papá':
                if antes != await pg.evaluate("()=>JSON.stringify(DB.profiles)"): fallos.append('el paseo del alcalde ha cambiado una partida')
            else:
                for _ in range(60):
                    if await pg.evaluate("()=>!!labE(P(),'%s').casa&&!LS.ocup" % caso): break
                    await pg.evaluate("()=>{ if(!document.querySelector('#dlg.on')&&!LS.ocup&&!LS.anda) labToca(418,310); }"); await pg.wait_for_timeout(60)
                    await pg.evaluate("()=>{ const d=document.querySelector('#dlg.on'); if(!d) return; const bs=[...d.querySelectorAll('.dlgbtns .btn')], ta=d.querySelector('textarea'); if(ta) ta.value='El aire'; (bs.find(b=>/ya lo he hecho/.test(b.textContent))||bs[bs.length-1]).click(); }")
                m = await pg.evaluate("()=>P().coins"); await pg.evaluate("()=>void labValida(P())"); await pg.wait_for_timeout(200); await pg.evaluate("()=>document.querySelector('#dlg.on .btn').click()"); await pg.wait_for_timeout(200)
                e = await pg.evaluate("()=>({E:labE(P(),'%s'),c:P().coins,vit:labL(P()).vit,o:LAB_CASOS['%s'].objeto})" % (caso, caso)); print(json.dumps(e, ensure_ascii=False)[:900])
                if len(e['E'].get('pq', [])) < 5: fallos.append(f'{quien}: ha hecho pocas preguntas')
                if m != 115 or e['c'] != 130 or e['E']['v'] != 5 or not e['vit'].get(e['o']) or len(e['vit']) != n_caso + 1: fallos.append(f'{quien}: premios o cierre mal ({m}, {e["c"]}, visita {e["E"]["v"]})')
                await pg.reload(); await pg.wait_for_timeout(600)
                if await pg.evaluate("()=>DB.profiles.filter(p=>labL(p).casos&&labL(p).casos['%s']&&labL(p).casos['%s'].v===5).length" % (caso, caso)) != 1: fallos.append(f'{quien}: no se ha guardado')
                if SAL: await pg.evaluate(f"()=>{{ void enterGame({1 if quien == 'Cintia' else 0}); void openLab(); }}"); await pg.wait_for_timeout(1200); await pg.screenshot(path=f'{SAL}/{caso}-{quien}-final.png'); await pg.evaluate("()=>void labCorre(()=>labCuaderno(P()))"); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{SAL}/{caso}-{quien}-cuaderno.png')
            fallos += [f'{quien}: {e}' for e in errs]; await pg.close()
        await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ Los casos se juegan enteros'); sys.exit(1 if fallos else 0)
if __name__ == "__main__": asyncio.run(main())
