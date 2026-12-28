"""Las tertulias de la cafetería: que estén bien escritas y que se jueguen enteras con las dos niñas, una por semana, con fallos y saliendo a medias.

Uso: python3 pruebas/cafeteria_tertulia.py [carpeta para capturas]
"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = sys.argv[1] if len(sys.argv) > 1 else None
CHROME = os.environ.get('CHROME') or '/opt/pw-browsers/chromium'
CIERRA = "()=>{ for(let i=0;i<3;i++){ const b=[...document.querySelectorAll('#dlg.on .dlgbtns .btn')]; if(b.length) b[b.length-1].click(); } }"
REVISA = """()=>{ const E=[], ids=new Set(), di=(X,t)=>E.push(X.id+': '+t); for(const X of [...TERTULIAS.nueve,...TERTULIAS.seis]){ if(ids.has(X.id)) di(X,'id repetido'); ids.add(X.id); }
 for(const X of TERTULIAS.nueve){ if(X.ti.length<3||X.ti.some(w=>!CF_NOM[w.k]||w.l.length<2)) di(X,'testigos'); if(X.af.length<3||X.af.some(a=>!['si','no','nose'].includes(a[1])||!a[2])) di(X,'afirmaciones'); if(new Set(X.af.map(a=>a[1])).size<3) di(X,'faltan tipos de afirmación'); if(X.raro&&(!X.ti[X.raro.i]||!X.ti[X.raro.i].l[X.raro.j]||!X.raro.por)) di(X,'lo raro'); if(new Set(X.res.ops).size!==3) di(X,'opciones'); if(X.hilo.l.length!==4||!X.hilo.l[X.hilo.x]||!X.hilo.por) di(X,'Hilo'); }
 for(const X of TERTULIAS.seis){ if(X.esc.length!==4||X.esc.some(s=>!s.v.every(k=>NPCS[k])||s.t.split(' ').length>22)) di(X,'escenas'); if(X.q.some(q=>new Set(q).size!==4)||typeof X.hilo[1]!=='boolean'||!X.hilo[2]) di(X,'preguntas'); } return E; }"""
AYUDA = r"""()=>{ window.CF_RAPIDO=1; window.bt=t=>[...document.querySelectorAll('#cft-c button,#dlg.on button')].find(b=>b.textContent.includes(t)&&!b.disabled); window.X=()=>cfTertHoy(P()).X; }"""
async def main():
    fallos = []
    def ok(c, t): print('✅' if c else '❌', t, flush=True); c or fallos.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        async def abre(q, w=1180, h=800):
            cx = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); pg = await cx.new_page(); pg.on('pageerror', lambda e: fallos.append('error: ' + str(e)[:300])); await pg.route('**/*google*/**', lambda r: r.abort()); await pg.goto(f'{url}?prueba&fecha=2027-02-10&dia&cafe'); await pg.wait_for_function('MQ.lista||MQ.falla', timeout=60000)
            await pg.evaluate("q=>{ if(!DB.profiles.filter(Boolean).length) DB.profiles=[newProfile('Berta',9,'#e4574f'),newProfile('Cintia',6,'#a678d6')]; DB.profiles.forEach((p,i)=>{ p.id='prueba'+i; p.met=true; p.bridge=BRIDGE_GOAL; cfD(p).vista='2027-01-01'; }); void enterGame(q); }", q); await pg.wait_for_timeout(700)
            for _ in range(12): await pg.evaluate(CIERRA); await pg.wait_for_timeout(30)
            await pg.evaluate(AYUDA); await pg.evaluate("()=>{ openCafe(); }"); await pg.wait_for_timeout(400); return pg
        async def foto(pg, n):
            if SAL and n: await pg.wait_for_timeout(600); await pg.screenshot(path=f'{SAL}/ter-{n}.png')
        async def pul(pg, t):
            try: await pg.wait_for_function("t=>!!window.bt(t)", arg=t, timeout=5000)
            except Exception: fallos.append('no sale el botón ' + t); print('❌ falta', t, await pg.evaluate("()=>document.querySelector('#cft-c')?.innerText.slice(0,300)"), flush=True); return
            await pg.evaluate("t=>bt(t).click()", t); await pg.wait_for_timeout(40)
        async def empieza(pg): await pg.evaluate("()=>{ void cfCorre(cfTertulia); }"); await pul(pg, '¡Sí!'); await pg.wait_for_timeout(100)
        async def berta(pg, n=None, mal=False):
            f = lambda x: foto(pg, n and n + x); X = await pg.evaluate("()=>X()")
            for i in range(len(X['ti']) + 1): await pul(pg, '→'); await f('1b-oyen') if i == len(X['ti']) - 1 else None
            await pg.wait_for_function("()=>!!document.querySelector('.cft-fra')")
            for i, a in enumerate(X['af']):
                T = {'si': 'Es verdad', 'no': 'Es falso', 'nose': 'No se puede'}; await f('2-sabe') if i == 0 else None
                if mal and i == 0: await pul(pg, T['no' if a[1] != 'no' else 'si'])
                await pul(pg, T[a[1]]); await f('2b-sabe') if i == 0 else None; await pul(pg, 'Seguir')
            if 'raro' in X:
                r = X['raro']; await f('3-raro')
                if mal: await pg.evaluate("r=>{ const b=[...document.querySelectorAll('.cft-fr')].find(b=>+b.dataset.i!==r.i); b.click(); }", r)
                await pg.evaluate("r=>document.querySelector(`.cft-fr[data-i='${r.i}'][data-j='${r.j}']`).click()", r); await pg.wait_for_timeout(50); await pul(pg, 'Seguir')
            await f('4-quien'); await pul(pg, X['res']['ops'][0]); await f('5-final'); await pul(pg, 'Seguir'); await f('6-hilo'); await pul(pg, X['hilo']['l'][X['hilo']['x']]); await pul(pg, 'Terminar'); await pg.wait_for_timeout(100)
        async def cintia(pg, n=None, mal=False):
            f = lambda x: foto(pg, n and n + x); X = await pg.evaluate("()=>X()")
            for i in range(4): await f(f'1-cuento{i}'); await pul(pg, 'Sigue' if i < 3 else '¡Ya me lo sé!')
            await pg.wait_for_function("()=>document.querySelectorAll('.cft-ord .cft-cl').length===4")
            if mal: await pg.evaluate("()=>document.querySelector('.cft-ord [data-i=\"3\"]').click()")
            for i in range(4): await pg.evaluate("i=>document.querySelector(`.cft-ord [data-i='${i}']`).click()", i); await f('2-orden') if i == 1 else None
            await pul(pg, 'Seguir')
            for i, q in enumerate(X['q']): await pg.wait_for_function("t=>document.querySelector('.cft-t b')?.textContent===t", arg=q[0]); await f('3-pregunta') if i == 0 else None; await pul(pg, q[1]); await pg.wait_for_timeout(60)
            await pg.wait_for_function("()=>document.querySelector('.cft-t b')?.textContent.includes('Hilo')"); await f('4-hilo'); await pul(pg, '👍 Sí' if X['hilo'][1] else '👎 No'); await pul(pg, 'Terminar'); await pg.wait_for_timeout(100)
        pg = await abre(0); e = await pg.evaluate(REVISA); ok(not e, f'bien escritas {e}'); await pg.evaluate("()=>{ CS.x=CS.tx=1066; CS.cam=null; }"); await foto(pg, '0-rincon')
        for q, juega, n in ((0, berta, 'b'), (1, cintia, 'c')):
            pg = await abre(q); c0 = await pg.evaluate("()=>P().coins"); tot = await pg.evaluate("()=>cfTertLista(P()).length")
            await pg.evaluate("()=>{ CS.x=CS.tx=1066; CS.y=CS.ty=428; cfToque(1066,380); }"); await pg.wait_for_timeout(150); ok(await pg.evaluate("()=>!!bt('¡Sí!')"), 'se empieza tocando la mesa'); await pul(pg, '¡Sí!'); await juega(pg, n)
            r = await pg.evaluate("()=>{ const d=cfL(P()); return {c:P().coins,s:d.sel,h:d.teh.length,n:d.te.n,ok:d.te.ok,l:P().log[today()].ct,no:DB.news.at(-1).txt}; }"); ok(r['c'] == c0 + 5 and r['s'] == 1 and r['h'] == 1 and r['n'] == r['ok'] and r['l'] == [r['n'], r['ok']], f'premio una vez {r}'); await foto(pg, n + '9-premio'); await pg.evaluate(CIERRA); await pg.wait_for_timeout(100)
            await pg.evaluate("()=>{ void cfCorre(cfTertulia); }"); await pg.wait_for_timeout(100); ok(await pg.evaluate("()=>document.querySelector('#dlg.on .dlgtext').textContent.toLowerCase().includes('lunes')&&!CFT.on"), 'una por semana'); await pg.evaluate(CIERRA)
            vistas = set()
            for i in range(1, tot):
                await pg.evaluate("f=>{ today=()=>f; }", f'2027-{3 + (i * 7) // 28:02d}-{1 + (i * 7) % 28:02d}'); await pg.wait_for_timeout(60); await empieza(pg); vistas.add(await pg.evaluate("()=>X().id"))
                if i == 2: # a medias: sale y vuelve la semana siguiente; sigue la misma
                    a = await pg.evaluate("()=>X().id"); await pg.evaluate("()=>show('village')"); await pg.evaluate("()=>{ today=()=>'2027-05-20'; openCafe(); }"); await pg.wait_for_timeout(100); ok(a == await pg.evaluate("()=>X().id"), 'a medias no se pierde'); await pg.evaluate("f=>{ today=()=>f; }", '2027-03-15'); await empieza(pg)
                await juega(pg, None, i % 2 == 1); await pg.evaluate(CIERRA); await pg.wait_for_timeout(60)
            await pg.evaluate("()=>{ today=()=>'2027-08-02'; void cfCorre(cfTertulia); }"); await pg.wait_for_timeout(100); r = await pg.evaluate("()=>({h:cfL(P()).teh.length,t:document.querySelector('#dlg.on .dlgtext').textContent,on:CFT.on,i:cfResumen(P()).tertulias.length})"); ok(r['h'] == tot == r['i'] and len(vistas) == tot - 1 and not r['on'] and 'buscando' in r['t'], f'las {tot} seguidas, sin repetir, y luego espera'); await pg.evaluate(CIERRA)
        pg = await abre(0); r = await pg.evaluate("()=>{ const a=JSON.stringify(DB.profiles), v=VISIT; VISIT={}; void cfTertulia(); cfTePaga(P(),{id:'t901',n:1,ok:1}); const q=a===JSON.stringify(DB.profiles)&&!CFT.on; VISIT=v; return q; }"); ok(r, 'el paseo de papá no toca la partida')
        for q, juega, n in ((0, berta, 'vb'), (1, cintia, 'vc')): pg = await abre(q, 800, 1180); await empieza(pg); await juega(pg, n)
        await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ Las tertulias van bien'); sys.exit(1 if fallos else 0)
asyncio.run(main())
