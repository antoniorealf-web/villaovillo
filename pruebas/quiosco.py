"""Prueba de las canciones del quiosco: componer, guardar, no perder lo que está a medias, elegir la del domingo, el concierto al acercarse y alejarse,
el paseo del alcalde (no guarda nada), el informe, y que apagado todo siga como antes.   Uso: python3 pruebas/quiosco.py [carpeta para capturas]"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = sys.argv[1] if len(sys.argv) > 1 else None
PREP = "()=>{ [['Berta',9,'#4a8fdc'],['Cintia',6,'#e4574f']].forEach((x,i)=>{ const p=DB.profiles[i]=newProfile(...x); p.met=true; p.bridge=400; p.coins=100; bvD(p).voto='quiosco'; bvD(p).elegida='quiosco'; p.obras=p.obras||{}; p.obras.a={glQuiosco:200}; }); DB.paqForce={'otra-orilla':true}; saveQuiet(); }"
async def main():
    mal = []; ok = lambda c, t: None if c else mal.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required']); url = sirve(os.path.join(RAIZ, 'index.html')); err = []
        async def abre(q, tam=(1180, 820), prep=True, ctx=None):
            ctx = ctx or await b.new_context(service_workers='block'); pg = await ctx.new_page(); await pg.set_viewport_size({'width': tam[0], 'height': tam[1]}); pg.on('pageerror', lambda e: err.append(str(e)[:200])); await pg.route('**/*googleapis*/**', lambda r: r.abort()); await pg.goto(url + '?prueba' + q)
            if prep: await pg.evaluate(PREP); await pg.reload()
            await pg.wait_for_function('MQ.lista||MQ.falla'); return ctx, pg
        async def cierra(pg):
            for _ in range(8): await pg.evaluate("()=>document.querySelectorAll('#dlg.on .dlgbtns .btn').forEach(b=>b.click())"); await pg.wait_for_timeout(120)
        async def entra(pg, i): await pg.evaluate(f"()=>{{ void enterGame({i}); }}"); await pg.wait_for_timeout(700); await cierra(pg)
        bt = lambda pg, t: pg.evaluate("t=>{ const b=[...document.querySelectorAll('#dlg.on .dlgbtns button, #scr-quiosco.on button')].find(b=>b.textContent.includes(t)&&!b.disabled); if(!b) throw new Error('no está el botón '+t); b.click(); }", t)
        foto = lambda pg, n: pg.screenshot(path=f'{SAL}/{n}.png') if SAL else asyncio.sleep(0)
        pinta = lambda pg, n: pg.evaluate("n=>{ [...n].forEach((x,i)=>{ if(x!=='-') document.querySelectorAll('.cq-cas')[CQ_FILAS[cqPeque(P())?6:9].indexOf(+x)*8+i].click(); }); }", n)
        # viernes: componer las dos
        ctx, pg = await abre('&quiosco&fecha=2027-01-22&dia')
        for i, (A, B) in ((0, ('0242354-', '76543214')), (1, ('45421200', None))):
            await entra(pg, i); await pg.evaluate("()=>{ void glToca(); }"); await pg.wait_for_timeout(300); ok(await pg.evaluate("curScreen") == 'quiosco', 'el quiosco no se abre'); await foto(pg, f'{i}-hola'); await cierra(pg)
            await pinta(pg, A)
            if B: await bt(pg, 'Parte B'); await pinta(pg, B)
            ok(await pg.evaluate("CQ.s.A") == A, f'{i}: las casillas no se pintan bien: ' + await pg.evaluate("CQ.s.A"))
            await bt(pg, 'Marcha'); await bt(pg, 'Escuchar'); await pg.wait_for_timeout(1500); ok(await pg.evaluate("!!CQ_SUENA&&document.querySelectorAll('.cq-cas.va').length>0"), f'{i}: no suena o no se ve por dónde va'); await foto(pg, f'{i}-suena'); await bt(pg, 'Parar')
            # a medias, salir y volver a abrir el juego
            await pg.evaluate("()=>cqSale()"); await pg.reload(); await pg.wait_for_function('MQ.lista||MQ.falla'); await entra(pg, i); await pg.evaluate("()=>{ void openQuiosco(); }"); await pg.wait_for_timeout(200); ok(await pg.evaluate("CQ.s.A") == A and (not B or await pg.evaluate("CQ.s.B") == B), f'{i}: se pierde lo que estaba a medias')
            m = await pg.evaluate("P().coins"); await bt(pg, 'Para el domingo'); await pg.wait_for_timeout(200); await foto(pg, f'{i}-titulo'); await pg.evaluate("t=>{ document.querySelector('#cq-tit').value=t; }", ['El baile de Nube', 'La canción del conejo'][i]); await bt(pg, 'Listo'); await pg.wait_for_timeout(300); await foto(pg, f'{i}-domingo'); await cierra(pg)
            d = await pg.evaluate("()=>P().paq.canciones"); ok(len(d['l']) == 1 and d['dom'].get('2027-01-24', {}).get('A') == A, f'{i}: no queda elegida para el domingo'); ok(m == await pg.evaluate("P().coins"), f'{i}: ha dado botones')
            # cambiarla después también cambia la del domingo; otra canción nueva
            await pg.evaluate("()=>{ CQ.s.A=CQ.s.A.slice(0,7)+'0'; CQ.sucia=true; cqPinta(); }"); await bt(pg, 'Guardar'); ok(await pg.evaluate("P().paq.canciones.dom['2027-01-24'].A[7]") == '0', f'{i}: la del domingo no se actualiza'); ok(await pg.evaluate("P().paq.canciones.l.length") == 1, f'{i}: al cambiarla se duplica')
            await bt(pg, 'Mi cancionero'); await pg.wait_for_timeout(150); await foto(pg, f'{i}-cancionero'); await bt(pg, 'Canción nueva'); await pinta(pg, '0-2-4-5-'); await bt(pg, 'Guardar'); await pg.wait_for_timeout(100); await bt(pg, 'Listo'); await pg.wait_for_timeout(150); ok(await pg.evaluate("cqLista(P()).length") == 2, f'{i}: no guarda la segunda')
            await bt(pg, 'Mi cancionero'); await bt(pg, 'Quitar'); await pg.wait_for_timeout(100); await bt(pg, 'Sí, quitarla'); await pg.wait_for_timeout(100); ok(await pg.evaluate("cqLista(P()).length===1&&P().paq.canciones.l.length===2"), f'{i}: quitar borra de verdad'); await pg.evaluate("()=>cqSale()")
        ok(await pg.evaluate("cqHoy().length") == 0, 'suena un viernes'); ok('conejo' in await pg.evaluate("JSON.stringify(CQ_DEF.informe(DB.profiles[1]))"), 'no sale en el informe')
        # sonido: que no se pase de volumen
        pico = await pg.evaluate("async()=>{ let M=0; for(const a in CQ_ACOMP){ const s=DB.profiles[0].paq.canciones.l[0], O=new OfflineAudioContext(1,44100*8,44100), V=AC, G=O.createGain(); G.gain.value=1.5; G.connect(O.destination); AC=O; const E=cqMonta({...s,a}).ev.filter(e=>e.t<7); if(E.some(e=>!isFinite(e.f)||!isFinite(e.t)||e.d<=0)) M=99; E.forEach(e=>playNote(e,e.t,G)); AC=V; const D=(await O.startRendering()).getChannelData(0); for(const x of D) M=Math.max(M,Math.abs(x)); } return M; }"); print('volumen máximo', round(pico, 2)); ok(0.1 < pico < 0.95, f'volumen {pico}')
        # paseo del alcalde: no guarda nada
        antes = await pg.evaluate("()=>{ show('profiles'); startVisit(0); return JSON.stringify(DB.profiles); }"); await pg.wait_for_timeout(400); await cierra(pg); antes = await pg.evaluate("JSON.stringify(DB.profiles)"); await pg.evaluate("()=>{ void glToca(); }"); await pg.wait_for_timeout(200); await bt(pg, 'Berta'); await pg.wait_for_timeout(300); await pg.evaluate("()=>{ cqToque(0,0); cqToque(4,1); }"); await bt(pg, 'Guardar'); await bt(pg, 'Mi cancionero'); await pg.evaluate("()=>cqSale()"); await pg.wait_for_timeout(700)
        ok(antes == await pg.evaluate("JSON.stringify(DB.profiles)"), 'el paseo del alcalde cambia una partida'); await pg.evaluate("()=>{ endVisit(); renderAlcalde(); show('alcalde'); }"); ok(await pg.evaluate("document.querySelector('#scr-alcalde').textContent.includes('La canción del conejo')"), 'no sale en el modo alcalde')
        # domingo, en la misma tablet
        dom = await pg.evaluate("JSON.stringify(DB)"); ctx2, p2 = await abre('&quiosco&fecha=2027-01-24&dia', prep=False); await p2.evaluate("t=>{ DB=JSON.parse(t); saveQuiet(); }", dom); await p2.reload(); await p2.wait_for_function('MQ.lista||MQ.falla'); await entra(p2, 0); await p2.evaluate("()=>{ DB.sound={music:true,sfx:true}; musicStart(); }"); await p2.wait_for_timeout(700)
        ok(not await p2.evaluate("!!document.querySelector('#cq-cartel')||!!SND.esp"), 'suena lejos del quiosco')
        await p2.evaluate("()=>{ player.x=player.tx=BV.glorieta.x+150; player.y=player.ty=BV.glorieta.y+90; }"); await p2.wait_for_timeout(1800); t1 = await p2.evaluate("(document.querySelector('#cq-cartel')||{}).innerText||''"); await foto(p2, 'domingo'); ok('Berta' in t1 and 'Cintia' in t1, 'no sale el cartel del concierto: ' + t1); ok(await p2.evaluate("!!SND.esp&&!!SND.cur&&SND.cur.ev.length>10"), 'no suena el concierto')
        await p2.evaluate("()=>{ SND.t0-=60; SND.idx=SND.cur.ev.length; }"); await p2.wait_for_timeout(900); t2 = await p2.evaluate("document.querySelector('#cq-cartel').innerText"); ok(t2 != t1, 'no se turnan')
        await p2.evaluate("()=>{ DB.sound.music=false; musicStop(); }"); await p2.wait_for_timeout(500); ok('apagada' in await p2.evaluate("document.querySelector('#cq-cartel').innerText"), 'no avisa de la música apagada'); await p2.evaluate("()=>{ DB.sound.music=true; musicStart(); }")
        await p2.evaluate("()=>{ player.x=player.tx=600; player.y=player.ty=548; }"); await p2.wait_for_timeout(1200); ok(await p2.evaluate("!document.querySelector('#cq-cartel')&&!SND.esp&&!!SND.cur"), 'al alejarse no vuelve la música del pueblo')
        ok(await p2.evaluate("CQ_DEF.enchufes.tablon().length") == 1, 'no hay cartel en el tablón')
        # sin elegir: solo la de la hermana; y en domingo se puede estrenar hoy
        await p2.evaluate("()=>{ delete DB.profiles[0].paq.canciones.dom['2027-01-24']; saveQuiet(); }"); ok(await p2.evaluate("cqHoy().map(x=>x.q.name).join()") == 'Cintia', 'sin elegir debería sonar solo la otra'); await p2.evaluate("()=>{ void openQuiosco(); }"); await p2.wait_for_timeout(200); await bt(p2, 'Mi cancionero'); await bt(p2, 'Domingo'); await p2.wait_for_timeout(200); await bt(p2, '¡Que suene hoy!'); await p2.wait_for_timeout(200); await cierra(p2); ok(await p2.evaluate("cqHoy().length") == 2, 'no deja estrenar hoy'); await p2.close()
        # pantallas pequeñas: todo cabe a lo ancho y las casillas se pueden tocar
        for n, tam in (('de-pie', (800, 1280)), ('movil', (390, 780)), ('tumbado', (844, 390)), ('baja', (1280, 690))):
            await pg.set_viewport_size({'width': tam[0], 'height': tam[1]})
            for i in (0, 1):
                await entra(pg, i); await pg.evaluate("()=>{ void openQuiosco(); }"); await pg.wait_for_timeout(200); r = await pg.evaluate("()=>{ const c=document.querySelector('#cq-cuerpo'), b=[...document.querySelectorAll('.cq-cas')].map(x=>x.getBoundingClientRect()), h=document.querySelector('.cq-hoja').getBoundingClientRect(), u=[...document.querySelectorAll('.cq-rej, .cq-ord')].pop().getBoundingClientRect(); return [c.scrollWidth-c.clientWidth, Math.min(...b.map(x=>Math.min(x.width,x.height))), u.bottom-h.bottom]; }"); ok(r[0] <= 1 and r[1] >= 28 and r[2] <= 0, f'{n} {i}: no cabe bien {r}'); await foto(pg, f'{n}-{i}'); await pg.evaluate("()=>cqSale()")
        # apagado: como antes
        ctx3, p3 = await abre('&fecha=2027-01-22&dia'); await entra(p3, 0); await p3.evaluate("()=>{ void glToca(); }"); await p3.wait_for_timeout(200); ok(await p3.evaluate("curScreen==='village'&&document.querySelector('#dlg.on')&&document.querySelector('#dlg').innerText.includes('Qué canción quieres')"), 'apagado, el quiosco no hace lo de antes'); ok('canciones' not in await p3.evaluate("JSON.stringify(Object.keys(P().paq||{}))"), 'apagado, guarda datos')
        mal += ['error: ' + e for e in dict.fromkeys(err)]; await b.close()
    print('\n'.join('❌ ' + m for m in mal) or '✅ Las canciones del quiosco funcionan'); sys.exit(bool(mal))
asyncio.run(main())
