"""El especial del sábado de la cafetería: solo en fin de semana, uno por semana, jugado entero por las dos en todos los niveles, con fallos y a medias.

Uso: python3 pruebas/cafeteria_sabado.py [carpeta para capturas]
"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = sys.argv[1] if len(sys.argv) > 1 else None
CHROME = os.environ.get('CHROME') or '/opt/pw-browsers/chromium'
CIERRA = "()=>{ for(let i=0;i<3;i++){ const b=[...document.querySelectorAll('#dlg.on .dlgbtns .btn')]; if(b.length) b[b.length-1].click(); } }"
AYUDA = r"""()=>{ window.CF_RAPIDO=1; window.bt=t=>[...document.querySelectorAll('#cft-c button,#dlg.on button')].find(b=>b.textContent.includes(t)&&!b.disabled);
 window.pone=(k,x,z)=>{ [...document.querySelectorAll('.cft-ad')].find(b=>b.innerHTML.includes('cf_e_a_'+k+'.webp')||b.textContent===CF_ADO[k][2]).click(); const c=document.querySelector('.cft-lie'), r=c.getBoundingClientRect(), u=440/118; c.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.left+(220+x*34*u)/440*r.width,clientY:r.top+(272-33.2*u+z*34*u*.588)/400*r.height,bubbles:true})); };
 window.corona=l=>{ const S=[[.92,0],[.46,.8],[-.46,.8],[-.92,0],[-.46,-.8],[.46,-.8],[.42,-.05],[-.42,-.05],[0,-.55],[0,.45]]; l.forEach((k,i)=>pone(k,...S[i])); };
 window.tecla=c=>{ const s=(c/100).toFixed(2).replace('.',','), K=[...document.querySelectorAll('.cft-kp .btn')]; for(let i=0;i<7;i++) K.find(b=>b.textContent==='⌫').click(); [...s].forEach(x=>K.find(b=>b.textContent===x).click()); bt('Listo').click(); }; }"""
async def main():
    fallos = []
    def ok(c, t): print('✅' if c else '❌', t, flush=True); c or fallos.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        async def abre(q, w=1180, h=800):
            cx = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); pg = await cx.new_page(); pg.on('pageerror', lambda e: fallos.append('error: ' + str(e)[:300])); await pg.route('**/*google*/**', lambda r: r.abort()); await pg.goto(f'{url}?prueba&fecha=2027-02-13&dia&cafe'); await pg.wait_for_function('MQ.lista||MQ.falla', timeout=60000)
            await pg.evaluate("q=>{ if(!DB.profiles.filter(Boolean).length) DB.profiles=[newProfile('Berta',9,'#e4574f'),newProfile('Cintia',6,'#a678d6')]; DB.profiles.forEach((p,i)=>{ p.id='prueba'+i; p.met=true; p.bridge=BRIDGE_GOAL; cfD(p).vista='2027-01-01'; }); void enterGame(q); }", q); await pg.wait_for_timeout(700)
            for _ in range(12): await pg.evaluate(CIERRA); await pg.wait_for_timeout(30)
            await pg.evaluate(AYUDA); await pg.evaluate("()=>{ openCafe(); }"); await pg.wait_for_timeout(400); return pg
        async def foto(pg, n):
            if SAL and n: await pg.wait_for_timeout(900); await pg.screenshot(path=f'{SAL}/sab-{n}.png')
        async def pul(pg, t):
            try: await pg.wait_for_function("t=>!!window.bt(t)", arg=t, timeout=5000)
            except Exception: fallos.append('no sale el botón ' + t); print('❌ falta', t, await pg.evaluate("()=>document.querySelector('#cf-turno')?.innerText.slice(0,400)"), flush=True); return
            await pg.evaluate("t=>bt(t).click()", t); await pg.wait_for_timeout(50)
        async def empieza(pg): await pg.evaluate("()=>{ void cfCorre(cfVitrina); }"); await pul(pg, '¡Sí!'); await pg.wait_for_timeout(100)
        async def tecla(pg, v, mal=False):
            await pg.wait_for_function("()=>!!document.querySelector('.cft-kp')")
            if mal: await pg.evaluate("v=>tecla(v+10)", v); await pg.wait_for_timeout(30)
            await pg.evaluate("v=>tecla(v)", v); await pg.wait_for_timeout(50)
        async def berta(pg, n=None, mal=False):
            f = lambda x: foto(pg, n and n + x); await pg.wait_for_function("()=>!!document.querySelector('.cft-lie')"); await pg.evaluate("()=>corona(['fresa','nata','fresa','nata','fresa','nata','fresa','nata'])"); await f('1-tarta'); await pul(pg, '¡Lista!')
            Q = await pg.evaluate("()=>cfEsNum(cfT0())"); await f('2-coste'); await tecla(pg, Q['tar'], mal); await tecla(pg, Q['c']); await f('2b-trozo'); await pul(pg, 'A poner precio')
            for i, o in enumerate(Q['op']): await f('3-gana') if i == 1 else None; await tecla(pg, o['g'], mal and i == 0)
            await pg.wait_for_function("()=>document.querySelectorAll('.cft-op').length===3"); await f('4-precio'); e = Q['op'][0] if mal else Q['mejor']; await pul(pg, f"{e['p'] / 100:.2f}".replace('.', ',')); await f('4b-elige'); await pul(pg, '¡Abrir')
            Q = await pg.evaluate("()=>cfEsNum(cfT0())"); await tecla(pg, Q['entra']); await f('5-caja'); await tecla(pg, Q['sale']); await tecla(pg, Q['entra'] - Q['sale'], mal); await f('6-queda'); await pul(pg, 'Cerrar la caja'); await pg.wait_for_timeout(150); return Q
        async def cintia(pg, n=None, mal=False):
            f = lambda x: foto(pg, n and n + x); await pg.wait_for_function("()=>!!document.querySelector('.cft-lie')"); L = await pg.evaluate("()=>{ const Q=cfEsPedido(P(),cfT0()); return Object.entries(Q.q).flatMap(([k,n])=>Array(n).fill(k)); }")
            if mal: await pg.evaluate("k=>pone(k,0,0)", L[0]); await pul(pg, '¡Ya está!'); await pg.evaluate("k=>pone(k,0,0)", L[0])
            await pg.evaluate("l=>corona(l)", L); await f('1-encargo'); await pul(pg, '¡Ya está!'); await pul(pg, 'Ahora, la mía'); await pg.wait_for_function("()=>!!document.querySelector('.cft-nom')"); await pg.evaluate("()=>corona(['corazon','estrella','flor','arandano','vela','galleta'])"); await f('2-mia'); await pul(pg, '¡Lista!')
            lv = await pg.evaluate("()=>cfT0().lv"); c, p = [(1, 2), (2, 5), (1, 2), (5, 10)][lv % 4]; await f('3-precio')
            if mal: await pul(pg, f'{c} €')
            await pul(pg, f'{p} €'); await pg.wait_for_function("()=>!!document.querySelector('.cft-mesa')"); k = await pg.evaluate("()=>document.querySelectorAll('.cft-mesa .cft-cl').length"); await f('4-caja'); await pg.evaluate("t=>[...document.querySelectorAll('.cft-op')].find(b=>b.textContent===t).click()", f'{k * p} €'); await pul(pg, 'Cerrar la caja'); await pg.wait_for_timeout(150)
        pg = await abre(0); r = await pg.evaluate("()=>{ const f=today, d=[]; for(const x of ['2027-02-08','2027-02-12','2027-02-13','2027-02-14','2027-02-15']){ today=()=>x; d.push((dayNum(today())+3)%7>=5); } today=f; return d; }"); ok(r == [False, False, True, True, False], f'solo sábado y domingo {r}')
        r = await pg.evaluate("()=>{ const E=[]; for(const b in CF_BIZ) for(const c in CF_COB) for(let lv=0;lv<6;lv++){ const Q=cfEsNum({K:{b,c,a:[]},lv}); if(Q.c%10||Q.op.some(o=>o.n%8||o.p%10)||Q.op.filter(o=>o.g===Q.mejor.g).length!==1) E.push(b+c+lv); for(const o of Q.op){ const Z=cfEsNum({K:{b,c,a:[]},lv,pr:o.p}); if(!Z.llueve&&Z.entra-Z.sale!==o.g||Z.entra-Z.sale<0) E.push('caja'+b+c+lv+' '+o.p+' '+(Z.entra-Z.sale)); } } return E; }"); ok(not r, f'las cuentas salen exactas {r[:6]}')
        for q, juega, n in ((0, berta, 'b'), (1, cintia, 'c')):
            pg = await abre(q); await pg.evaluate("()=>{ window.cfT0=()=>cfL(P()).es; }"); c0 = await pg.evaluate("()=>P().coins"); await foto(pg, n + '0-sala'); await pg.evaluate("()=>{ CS.x=CS.tx=446; CS.y=CS.ty=408; cfToque(446,230); }"); await pul(pg, '¡Sí!'); await juega(pg, n); await foto(pg, n + '7-premio')
            r = await pg.evaluate("()=>{ const d=cfL(P()); return {c:P().coins,s:d.sel,h:d.esh.length,en:d.en,n:d.es.n,ok:d.es.ok,l:P().log[today()].cs,no:DB.news.at(-1).txt}; }"); ok(r['c'] == c0 + 5 and r['s'] == 1 and r['h'] == r['en'] == 1 and r['n'] == r['ok'] and r['l'] == [r['n'], r['ok']], f'premio una vez {r}'); await pg.evaluate(CIERRA); await pg.wait_for_timeout(100)
            await pg.evaluate("()=>{ void cfCorre(cfVitrina); }"); await pg.wait_for_timeout(100); ok(await pg.evaluate("()=>!bt('¡Sí!')&&!!bt('Ver mis tartas')"), 'una por semana, y se puede ver la tarta'); await pul(pg, 'Ver mis tartas'); await foto(pg, n + '8-mias'); await pg.evaluate(CIERRA)
            for i in range(1, 14):
                await pg.evaluate("([f,lv])=>{ today=()=>f; }", [f'2027-{3 + (i * 7) // 28:02d}-{6 + (i * 7) % 28 - (6 if (i * 7) % 28 > 21 else 0):02d}', i]); await pg.evaluate("()=>{ const T=cfL(P()).es; if(T.pg) T.w=-1; }"); await pg.wait_for_timeout(50); await empieza(pg)
                if i == 2: await pg.evaluate("()=>show('village')"); await pg.evaluate("()=>{ openCafe(); }"); await pg.wait_for_timeout(80); await empieza(pg)
                await juega(pg, n + 'll' if q == 0 and i == 2 else None, i % 3 == 1); await pg.evaluate(CIERRA); await pg.wait_for_timeout(50)
            r = await pg.evaluate("()=>{ const d=cfL(P()), a=JSON.stringify(DB.profiles.map(p=>p.paq.cafeteria)), b=JSON.stringify(migrate(JSON.parse(JSON.stringify(DB))).profiles.map(p=>p.paq.cafeteria)); return {en:d.en,h:d.esh.length,ig:a===b,i:cfResumen(P()).especialesHechos}; }"); ok(r == {'en': 14, 'h': 12, 'ig': True, 'i': 14}, f'catorce seguidas {r}')
        r = await pg.evaluate("()=>{ const a=JSON.stringify(DB.profiles), v=VISIT; VISIT={}; void cfVitrina(); cfEsPaga(P(),{K:{nm:'x'},n:1,ok:1}); const q=a===JSON.stringify(DB.profiles)&&!CFT.on; VISIT=v; return q; }"); ok(r, 'el paseo de papá no toca la partida')
        for q, juega, n in ((0, berta, 'vb'), (1, cintia, 'vc')): pg = await abre(q, 800, 1180); await pg.evaluate("()=>{ window.cfT0=()=>cfL(P()).es; }"); await empieza(pg); await juega(pg, n)
        await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ El especial del sábado va bien'); sys.exit(1 if fallos else 0)
asyncio.run(main())
