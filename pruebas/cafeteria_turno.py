"""El turno del día de la cafetería, jugado entero: comanda, obrador, cuenta, premio, regalo o casa. Con errores a propósito, saliendo a medias y con papá de paseo.

Uso: python3 pruebas/cafeteria_turno.py [carpeta para capturas]
"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = sys.argv[1] if len(sys.argv) > 1 else None
CHROME = os.environ.get('CHROME') or '/opt/pw-browsers/chromium'
CIERRA = "()=>{ for(let i=0;i<3;i++){ const b=[...document.querySelectorAll('#dlg.on .dlgbtns .btn')]; if(b.length) b[b.length-1].click(); } }"
# ayudas dentro de la página: buscar un botón por su texto y resolver cada paso con lo que genera el propio juego
AYUDA = r"""()=>{ window.CF_RAPIDO=1; window.bt=t=>[...document.querySelectorAll('#cft-c button,#dlg.on button')].find(b=>b.textContent.includes(t)&&!b.disabled); window.pul=t=>{ const b=bt(t); if(b) b.click(); return !!b; };
 window.comanda=mal=>{ const p=P(), T=cfT(p), M=cfMesa(p,T), cs=[...document.querySelectorAll('.cft-cl')], pl=[...document.querySelectorAll('.cft-pl')], K=[...CF_BEBE,...CF_COME]; M.cl.forEach((c,i)=>{ cs[i].click(); ['b','c'].forEach(q=>{ if(!c[q]) return; let k=c[q]; if(mal&&i===0){ const L=q==='b'?CF_BEBE:CF_COME; k=L[(L.indexOf(k)+1)%4]; } const h=document.querySelectorAll('.cft-cl')[i].querySelectorAll('.cft-ped span')[c.b&&c.c&&q==='c'?1:0]; const img=h&&h.querySelector('img'); const f=k==='hoy'?T.pl:k; if(img&&img.src.includes('cf_p_'+f+'.webp')) return; cs[i].click(); pl[K.indexOf(k)].click(); }); }); };
 window.mide=(i,mal)=>{ const o=cfReceta(P(),cfT(P()))[i]; let d=(mal?o.ok+(o.ok>=o.max?-1:1)*o.pasos.at(-1):o.ok)-(o.v||0); window.V0=window.V0||{}; const ya=V0[i]!=null?V0[i]:(o.v||0); d=(mal?o.ok+o.pasos.at(-1):o.ok)-ya; V0[i]=ya+d; const par=[...document.querySelectorAll('.cft-par')], P2=[...o.pasos].reverse(); [...o.pasos].forEach(s=>{ const b=par[P2.indexOf(s)].children; while(Math.abs(d)>=s){ (d>0?b[1]:b[0]).click(); d+=d>0?-s:s; } }); };
 window.cambio=(mal)=>{ const p=P(), T=cfT(p), Q=cfTique(p,T,cfMesa(p,T)); let d=Q.paga-Q.total; if(mal) d+=100; [...document.querySelectorAll('.cft-plato .cft-din')].forEach(()=>document.querySelector('.cft-plato .cft-din').click()); const D=cfPeque(p)?[500,200,100]:CF_DINERO.map(x=>x[0]), b=[...document.querySelectorAll('.cft-caj .cft-din')]; D.forEach((v,i)=>{ while(d>=v){ b[i].click(); d-=v; } }); };
 window.tecla=c=>{ const s=(c/100).toFixed(2).replace('.',','); [...document.querySelectorAll('.cft-kp .btn')].filter(b=>b.textContent==='⌫').forEach(b=>{ for(let i=0;i<7;i++) b.click(); }); [...s].forEach(x=>[...document.querySelectorAll('.cft-kp .btn')].find(b=>b.textContent===x).click()); pul('Listo'); }; }"""
async def main():
    fallos = []
    def ok(c, t): print('✅' if c else '❌', t, flush=True); c or fallos.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        async def abre(quien, lv, fecha='2027-02-10', w=1180, h=800):
            cx = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); pg = await cx.new_page(); pg.on('pageerror', lambda e: fallos.append('error: ' + str(e)[:300])); await pg.route('**/*google*/**', lambda r: r.abort())
            await pg.goto(f'{url}?prueba&fecha={fecha}&dia&cafe'); await pg.wait_for_function('MQ.lista||MQ.falla', timeout=60000); await pg.evaluate("([q,lv])=>{ if(!DB.profiles.filter(Boolean).length) DB.profiles=[newProfile('Berta',9,'#e4574f'),newProfile('Cintia',6,'#a678d6')]; DB.profiles.forEach((p,i)=>{ p.id='prueba'+i; p.met=true; p.bridge=BRIDGE_GOAL; cfD(p).vista='2027-01-01'; cfD(p).tn=lv; const H=huIni(p); H.cesta={zanahoria:1}; }); void enterGame(q); }", [quien, lv]); await pg.wait_for_timeout(700)
            for _ in range(12): await pg.evaluate(CIERRA); await pg.wait_for_timeout(30)
            await pg.evaluate(AYUDA); await pg.evaluate("()=>{ openCafe(); }"); await pg.wait_for_timeout(500); return pg
        async def foto(pg, n):
            if SAL: await pg.wait_for_timeout(700); await pg.screenshot(path=f'{SAL}/turno-{n}.png')
        async def pul(pg, t, ms=4000):
            try: await pg.wait_for_function("t=>!!window.bt(t)", arg=t, timeout=ms)
            except Exception: fallos.append('no sale el botón ' + t); print('❌ falta', t, (await pg.evaluate("()=>document.querySelector('#cf-turno')?.innerText.slice(0,300)")), flush=True); return
            await pg.evaluate("t=>window.pul(t)", t); await pg.wait_for_timeout(60)
        async def empieza(pg, plato):
            await pg.evaluate("()=>{ void cfCorre(()=>cfHabla('ulises')); }"); await pul(pg, 'El turno de hoy'); await pul(pg, plato); await pg.wait_for_timeout(1500)
        async def juega(pg, pe, n=None, mal=False):
            f = (lambda x: foto(pg, n + x)) if n else (lambda x: asyncio.sleep(0))
            if pe:
                m = await pg.evaluate("()=>cfMesa(P(),cfT(P())).cl.length"); await f('1a-pedido')
                for i in range(m): await pul(pg, '¡Ya me acuerdo!' if i == m - 1 else '¡Apuntado!')
            else: await f('1-comanda')
            if mal: await pg.evaluate('()=>comanda(true)'); await pul(pg, 'Comprobar'); await pg.evaluate("()=>pul('Comprobar')"); await f('1b-pista')
            await pg.evaluate('()=>comanda()'); await f('1c-lista'); await pul(pg, 'Comprobar'); await pul(pg, 'Al obrador')
            for i in range(3):
                b2 = '¡Ya está!' if pe else 'Echar al bol'; await pg.wait_for_function("t=>!!bt(t)", arg=b2)
                if mal and i == 0: await pg.evaluate('i=>mide(i,true)', i); await pul(pg, b2)
                if i < 1 or pe: await f(f'2-obrador{i}')
                elif i == 1: await f('2-jarra')
                await pg.evaluate('i=>mide(i)', i); await pul(pg, b2); await pg.wait_for_timeout(120)
            await f('2z-horno'); await pul(pg, 'Servir'); await f('3-cuenta')
            Q = await pg.evaluate("()=>{ const T=cfT(P()), Q=cfTique(P(),T,cfMesa(P(),T)); return {er:Q.er&&Q.er.en,i:Q.er?(Q.er.en==='total'?-1:Q.V.findIndex(x=>x.k===Q.er.en)):0,total:Q.total}; }")
            if Q['er']:
                await pul(pg, 'Hay un error' if not mal else 'Está bien')
                if not pe: await f('3b-error'); await pg.evaluate("i=>[...document.querySelectorAll('.cft-ln')].at(i).click()", Q['i']); await pg.wait_for_timeout(100); await f('3c-total'); await pg.evaluate("t=>tecla(t)", Q['total'])
                else: await f('3b-cuanto'); await pul(pg, f"{Q['total']//100} €")
            else: await pul(pg, 'Está bien')
            await pul(pg, 'Dar el cambio') if mal else None
            await pg.wait_for_function("()=>!!document.querySelector('.cft-caj')"); await pg.wait_for_timeout(60); await pg.evaluate("()=>cambio()"); await f('4-cambio'); await pul(pg, 'Dar el cambio'); await pul(pg, 'Cerrar la caja'); await pg.wait_for_timeout(200); await f('5-premio')
        # 1. Berta, del huerto y para casa
        pg = await abre(0, 0); c0 = await pg.evaluate("()=>P().coins"); await foto(pg, 'berta-0-sala'); await empieza(pg, 'Tarta de zanahoria'); await juega(pg, False, 'berta-')
        r = await pg.evaluate("()=>{ const p=P(), d=cfL(p), T=d.t; return {n:T.n,ok:T.ok,sel:d.sel,tn:d.tn,c:p.coins,ces:p.paq.huerto.cesta.zanahoria||0,log:p.log[today()].cf}; }"); ok(r['n'] == r['ok'] and r['sel'] == 1 and r['tn'] == 1 and r['c'] == c0 + 7 and r['ces'] == 0 and r['log'] == [r['n'], r['ok']], f'Berta: turno perfecto, 7 botones, un sello y una zanahoria menos {r}')
        await pul(pg, 'Llevármelo'); await pg.wait_for_timeout(200); ok(await pg.evaluate("()=>!!cfTarta(P())&&!CFT.on"), 'la tarta va a casa'); await pg.evaluate("()=>{ houseView='room'; openHouse(DB.cur); }"); await pg.wait_for_timeout(2500); await foto(pg, 'berta-6-casa'); ok(await pg.evaluate("()=>!!CFT.casa&&cfTocaTarta(P(),CFT.casa.x,CFT.casa.y-30)"), 'se ve en casa y se puede probar'); await pg.evaluate(CIERRA)
        await pg.evaluate("async()=>{ openCafe(); await 0; await 0; await 0; void cfCorre(cfTurno); }"); await pg.wait_for_timeout(300); r = await pg.evaluate("()=>({t:document.querySelector('#dlg.on .dlgtext')?.textContent,on:CFT.on,c:P().coins})"); ok('mañana' in (r['t'] or '').lower() and not r['on'] and r['c'] == c0 + 7, f'solo un turno al día {r}')
        # 2. Cintia: con fallos y para regalar
        pg = await abre(1, 0); c0 = await pg.evaluate("()=>P().coins"); await empieza(pg, 'Tarta de zanahoria'); await juega(pg, True, 'cintia-', True); r = await pg.evaluate("()=>{ const T=cfT(P()); return {n:T.n,ok:T.ok,c:P().coins}; }"); ok(r['ok'] < r['n'] and r['c'] == c0 + 7, f'Cintia: con fallos también se termina y se cobra igual {r}')
        await pul(pg, 'Regalarlo'); await pg.wait_for_timeout(150); await foto(pg, 'cintia-6-regalo'); k = await pg.evaluate("()=>CF_NOM[Object.values(cfHoy())[0]]"); await pul(pg, k); await foto(pg, 'cintia-7-gracias'); ok(await pg.evaluate("k=>DB.news.at(-1).txt.includes(k)&&!cfTarta(P())", k), 'el vecino da las gracias en el tablón'); await pg.evaluate(CIERRA)
        # 3. salir a medias y volver; papá de paseo
        pg = await abre(0, 6, '2027-03-03'); await empieza(pg, 'Tarta de zanahoria'); a = await pg.evaluate("()=>{ comanda(); return JSON.stringify(cfMesa(P(),cfT(P())).cl); }"); await foto(pg, 'berta-dificil'); await pul(pg, 'Comprobar'); await pul(pg, 'Al obrador'); await pg.evaluate("()=>show('village')"); await pg.wait_for_timeout(200); await pg.evaluate("()=>openCafe()"); await pg.wait_for_timeout(200)
        ok(await pg.evaluate("a=>!CFT.on&&!CS.ocup&&cfT(P()).s===1&&a===JSON.stringify(cfMesa(P(),cfT(P())).cl)", a), 'se sale a medias y se guarda por dónde iba'); await pg.evaluate("()=>{ void cfCorre(()=>cfHabla('ulises')); }"); await pul(pg, 'Seguir con el turno'); await pg.wait_for_timeout(200); ok(await pg.evaluate("()=>document.querySelector('#cft-p .si').textContent.includes('Obrador')"), 'y sigue en el obrador'); await foto(pg, 'berta-dificil-obrador')
        r = await pg.evaluate("()=>{ openCafe(); const a=JSON.stringify(DB.profiles), v=VISIT; VISIT={}; void cfTurno(); cfCobra(P(),cfT(P())); const q=a===JSON.stringify(DB.profiles)&&!CFT.on; VISIT=v; return q; }"); ok(r, 'el paseo de papá no toca la partida')
        g = await pg.evaluate("()=>{ const a=JSON.stringify(DB.profiles.map(p=>p.paq.cafeteria)), b=JSON.stringify(migrate(JSON.parse(JSON.stringify(DB))).profiles.map(p=>p.paq.cafeteria)); return a===b; }"); ok(g, 'se guarda y se vuelve a abrir igual')
        # 4. muchos días seguidos, con todos los niveles, sin atascarse
        for q, dias in ((0, 9), (1, 9)):
            pg = await abre(q, 0)
            for i in range(dias):
                f = f'2027-04-{i+3:02d}'; await pg.evaluate("([f,lv])=>{ window.today=()=>f; try{ today=()=>f; }catch(e){} cfD(P()).tn=lv; delete cfD(P()).t; V0=null; openCafe(); }", [f, i * 2]); await pg.wait_for_timeout(50); await pg.evaluate("()=>{ void cfCorre(cfTurno); }"); await pg.wait_for_function("()=>!!document.querySelector('#dlg.on .dlgbtns .btn')"); await pg.evaluate("()=>document.querySelector('#dlg.on .dlgbtns .btn').click()"); await pg.wait_for_timeout(100); await pg.wait_for_function("()=>!!document.querySelector('.cft-cl')", timeout=20000)
                await juega(pg, q == 1, None, i % 3 == 2); await pul(pg, 'Llevármelo')
            r = await pg.evaluate("()=>({n:cfL(P()).h.length,t:cfResumen(P())})"); ok(r['n'] == dias, f"{'Berta' if q == 0 else 'Cintia'}: {dias} turnos seguidos {r['t']['turnos']}")
        # 5. en vertical
        for q in (0, 1):
            pg = await abre(q, 6, '2027-03-03', 800, 1180); await empieza(pg, 'Tarta de zanahoria'); await juega(pg, q == 1, f'v{q}-')
        await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ El turno del día va bien'); sys.exit(1 if fallos else 0)
asyncio.run(main())
