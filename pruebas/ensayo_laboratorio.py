"""Ensayo del laboratorio con copias de las partidas de verdad (que nunca se guardan en el repositorio), con las reglas de verdad: una visita al día.

Uso: python3 pruebas/ensayo_laboratorio.py <partida Berta.json> <partida Cintia.json> <pueblo.json> [carpeta para capturas]
Papá enciende el laboratorio, Berta llega a Biblioteca 9, las dos pagan la obra y resuelven los cuatro casos día a día, cerrando y abriendo el juego cada vez.
Falla si algo de lo que ya tenían se pierde, si se puede hacer más de una visita al día o si los botones no cuadran.
"""
import asyncio, datetime, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from laboratorio_caso import PASO, CHROME, RAIZ
from playwright.async_api import async_playwright
B, C, P = [json.load(open(f)) for f in sys.argv[1:4]]; SAL = sys.argv[4] if len(sys.argv) > 4 else None
DB = {'v': 1, 'cur': 0, 'profiles': [B, C], **P}
CIERRA = "()=>{ const b=document.querySelectorAll('#dlg.on .dlgbtns .btn'); if(b.length) b[b.length-1].click(); return b.length; }"
CAMBIA = ('.xp', '.daily', '.days', '.updatedAt', '.play', '.log', '.paq.ramos', '.paq.joyero', '.paq.bulevar', '.paq.laboratorio', '.paq.huerto', '.paq.granja', '.paq.casaViva', '.paq.navidad.duende', '.coins', '.counters', '.mastery.bib', '.obras', '.newsSeen', '.ords', '.lastWater', '.dev')  # lo que cambia solo al pasar los días o por el propio ensayo
def perdido(a, b, r=''):
    if isinstance(a, dict): return [x for k, v in a.items() for x in ([r + '.' + k + ' ha desaparecido'] if not isinstance(b, dict) or k not in b else perdido(v, b[k], r + '.' + k))]
    if isinstance(a, list): return [f'{r}: {len(a)} → {len(b) if isinstance(b, list) else b}'] if not isinstance(b, list) or len(b) < len(a) else [x for i, v in enumerate(a) for x in perdido(v, b[i], f'{r}[{i}]')]
    return [] if a == b else [f'{r}: {str(a)[:40]} → {str(b)[:40]}']
async def main():
    fallos = []; dia = datetime.date(2026, 12, 28)
    def ok(c, t): print('✅' if c else '❌', t, flush=True); c or fallos.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html')); cx = await b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); pg = await cx.new_page()
        pg.on('pageerror', lambda e: fallos.append(f'{dia} error: ' + str(e)[:200])); await pg.route('**/*google*/**', lambda r: r.abort())
        await pg.goto(url.rsplit('/', 1)[0] + '/README.md'); await pg.evaluate("d=>{ localStorage.clear(); localStorage.setItem('villaovillo.prueba',d); }", json.dumps(DB))
        async def abre(i):
            await pg.goto(f'{url}?prueba&fecha={dia}'); await pg.wait_for_function('MQ.lista||MQ.falla', timeout=60000); await pg.evaluate('i=>{ void enterGame(i); }', i); await pg.wait_for_timeout(1200)
            for _ in range(25): await pg.evaluate(CIERRA); await pg.wait_for_timeout(50)
        async def foto(n):
            if SAL: await pg.wait_for_timeout(900); await pg.screenshot(path=f'{SAL}/ensayo-{n}.png')
        await abre(0); ok(await pg.evaluate("()=>!labActivo()&&!obrasVisibles().some(o=>o.id==='laboratorio')"), 'antes de encenderlo no aparece')
        await pg.evaluate("()=>{ void alcHaz('pueblo','set',{campo:'paqForce.laboratorio',valor:true},'x'); }"); await pg.wait_for_timeout(300); ok(await pg.evaluate("()=>labActivo()&&!labLista()&&!obrasVisibles().some(o=>o.id==='laboratorio')"), 'encendido, aún falta el nivel')
        await pg.evaluate("()=>{ addMastery(P(),'bib',340-P().mastery.bib); }"); await pg.wait_for_timeout(400)
        for _ in range(12): await pg.evaluate(CIERRA); await pg.wait_for_timeout(60)
        ok(await pg.evaluate("()=>obrasVisibles().some(o=>o.id==='laboratorio')"), 'al llegar a Biblioteca 9 sale el plano')
        n = 0
        while not await pg.evaluate("()=>labLista()") and n < 14:  # cada día, cada una pone 50
            dia += datetime.timedelta(1); n += 1
            for i in (0, 1):
                await abre(i); r = await pg.evaluate("()=>{ P().coins+=50; const a=P().coins, t=obraTotal('laboratorio'); void obAporta(LAB_OBRA,50); return a-P().coins===obraTotal('laboratorio')-t; }"); r or fallos.append(f'{dia}: los botones de la obra no cuadran'); await pg.wait_for_timeout(150)
        ok(await pg.evaluate("()=>labLista()&&obraTotal('laboratorio')===600"), f'obra pagada en {n} días'); await abre(0); await pg.evaluate("()=>{ show('village'); player.x=player.tx=2640; player.y=player.ty=1390; player.path=[]; cam.ok=false; }"); await foto('pueblo')
        for caso in await pg.evaluate('()=>LAB_ORDEN'):
            for v in (1, 2, 3, 'casa'):
                dia += datetime.timedelta(1)
                for i in (0, 1):
                    await abre(i); q = f'{caso} {"Berta" if i == 0 else "Cintia"} {v}'; await pg.evaluate("()=>{ show('village'); void openLab(); }"); await pg.wait_for_timeout(300); c0 = await pg.evaluate('()=>P().coins')
                    if v == 'casa':
                        for _ in range(90):
                            if await pg.evaluate("()=>!!labE(P(),'%s').casa&&!LS.ocup" % caso): break
                            await pg.evaluate("()=>{ if(!document.querySelector('#dlg.on')&&!LS.ocup&&!LS.anda) labToca(418,310); }"); await pg.wait_for_timeout(60); await pg.evaluate("()=>{ const d=document.querySelector('#dlg.on'); if(!d) return; const bs=[...d.querySelectorAll('.dlgbtns .btn')], ta=d.querySelector('textarea'); if(ta) ta.value='El aire'; (bs.find(b=>/ya lo he hecho/.test(b.textContent))||bs[bs.length-1]).click(); }")
                        r = await pg.evaluate("()=>{ const c=P().coins; aplicaOrden({id:'v%s'+P().id,para:P().id,tipo:'paq',dato:{id:LAB_ID,campo:'valida',valor:{caso:'%s',nota:'Bien'}}}); saveQuiet(); return [P().coins-c,labE(P(),'%s').v,Object.keys(labL(P()).vit).length]; }" % (caso, caso, caso)); ok(r[0] == 15 and r[1] == 5, f'{dia} {q}: validado, +{r[0]} botones, {r[2]} trofeos'); await pg.wait_for_timeout(200)
                    else:
                        for n in range(900):
                            await pg.wait_for_timeout(60); r = await pg.evaluate(PASO); f = await pg.evaluate("()=>labE(P(),'%s').v" % caso)
                            if f > v and r in ('fin', 'va', 'espera') and not await pg.evaluate('()=>LS.ocup'): break
                        else: fallos.append(f'{q}: se atasca ({r})')
                        g = await pg.evaluate('()=>P().coins') - c0; esp = await pg.evaluate("()=>labEspera(P(),labE(P()))") if v < 3 else True
                        ok(esp and g == (15 if v == 3 else 0), f'{dia} {q}: {n} pasos, +{g} botones, hasta mañana')
            if SAL: await abre(0); await pg.evaluate("()=>{ show('village'); void openLab(); }"); await foto(caso)
        await abre(0); await abre(1); fin = json.loads(await pg.evaluate('()=>JSON.stringify(DB)'))
        for a, z in zip(DB['profiles'], fin['profiles']):
            d = [x for x in perdido(a, z) if not x.startswith(CAMBIA)]; ok(not d and z['xp'] >= a['xp'], f'{a["name"]} conserva todo lo que tenía {d[:12]}')
            dd = [x for x in perdido(a, z) if x.startswith(CAMBIA) and ('desaparecido' in x) and not any(k in x for k in ('.enc', '.daily'))]; print('   cambios del día a día que quitan algo:', dd[:20])
            print('  ', a['name'], 'casos', {k: v['v'] for k, v in z['paq']['laboratorio']['casos'].items()}, 'tamaño', len(json.dumps(a)), '→', len(json.dumps(z)))
        await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ El ensayo con las partidas de verdad sale bien'); sys.exit(1 if fallos else 0)
asyncio.run(main())
