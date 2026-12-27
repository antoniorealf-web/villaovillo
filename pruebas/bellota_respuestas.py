"""Prueba de las respuestas de Bellota contadas como un cuento (BELLOTA_RESP con pags): están los dibujos, el texto cabe en tableta y móvil, si se deja a medias
no se pierde, solo se da por contada al terminarla, se puede releer sin cambiar la partida y no da botones.   Uso: python3 pruebas/bellota_respuestas.py [carpeta para capturas]"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = sys.argv[1] if len(sys.argv) > 1 else None
DLG = "t=>{ const b=[...document.querySelectorAll('#dlg.on .dlgbtns button')].find(b=>b.textContent.includes(t)); if(!b) throw new Error('no está el botón '+t+': '+(document.querySelector('#dlg')||{}).innerText); b.click(); }"
async def main():
    mal = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        for tam, et in (((1280, 800), 'tableta'), ((800, 1280), 'de-pie'), ((390, 780), 'movil'), ((780, 390), 'tumbado')):
            pg = await b.new_page(viewport={'width': tam[0], 'height': tam[1]}); err = []; pg.on('pageerror', lambda e: err.append(str(e))); pg.on('response', lambda r: err.append(r.url) if r.status == 404 and 'ct_' in r.url else None); await pg.route('**/*googleapis*/**', lambda r: r.abort())
            await pg.goto(url + '?prueba&fecha=2027-01-05&dia'); ids = await pg.evaluate("()=>Object.keys(BELLOTA_RESP).filter(k=>BELLOTA_RESP[k].pags)")
            for id in ids:
                await pg.evaluate("id=>{ DB.profiles[1]=newProfile('Cintia',6,'#e4574f'); const p=DB.profiles[1]; p.met=true; bvVec(p).preg=[{id,f:'2026-12-22',txt:'¿Cómo se creó?'}]; DB.cur=1; saveQuiet(); }", id); await pg.reload(); await pg.wait_for_function('MQ.lista||MQ.falla'); await pg.evaluate("()=>{ void enterGame(1); }"); await pg.wait_for_timeout(700); await pg.evaluate("()=>document.querySelectorAll('#dlg.on .dlgbtns .btn').forEach(b=>b.click())"); await pg.wait_for_timeout(200)
                antes = await pg.evaluate('P().coins'); await pg.evaluate("()=>{ void belRespuestas(P()); }"); await pg.wait_for_timeout(250)
                if SAL: await pg.screenshot(path=f'{SAL}/{et}-0.png')
                await pg.evaluate(DLG, '¡Cuéntamelo!'); await pg.wait_for_timeout(300); n = await pg.evaluate("id=>BELLOTA_RESP[id].pags.length", id)
                await pg.evaluate("()=>document.querySelectorAll('#cuento .rqcab button')[1].click()"); await pg.wait_for_timeout(150); await pg.evaluate(DLG, 'Luego'); await pg.wait_for_timeout(150)
                if await pg.evaluate("()=>!!bvVec(P()).preg[0].vista"): mal.append(et + ': a medias y ya la da por contada')
                await pg.evaluate("()=>{ void belRespuestas(P()); }"); await pg.wait_for_timeout(150); await pg.evaluate(DLG, '¡Cuéntamelo!')
                for i in range(n):
                    await pg.wait_for_timeout(1900 if SAL else 250); r = await pg.evaluate("()=>{ const T=document.querySelector('#cuento .rqtx'), I=document.querySelector('#cuento .rqim img'); return [T.scrollHeight-T.clientHeight, I&&I.naturalWidth]; }")
                    if r[0] > 2: mal.append(f'{et}: el texto de la página {i + 1} no cabe ({r[0]} px)')
                    if not r[1]: mal.append(f'{et}: falta el dibujo de la página {i + 1}')
                    if SAL: await pg.screenshot(path=f'{SAL}/{et}-{i + 1}.png')
                    await pg.evaluate("()=>document.querySelector('#cuento .rqpie .primary').click()")
                await pg.wait_for_timeout(250)
                if SAL: await pg.screenshot(path=f'{SAL}/{et}-{n + 1}.png')
                await pg.evaluate("id=>{ const o=BELLOTA_RESP[id].p; [...document.querySelectorAll('#dlg.on .dlgbtns button')].find(b=>b.textContent===o[1]).click(); }", id); await pg.wait_for_timeout(250)
                if not await pg.evaluate("()=>!!bvVec(P()).preg[0].vista"): mal.append(et + ': no la da por contada')
                await pg.evaluate("()=>document.querySelectorAll('#dlg.on .dlgbtns .btn').forEach(b=>b.click())"); await pg.wait_for_timeout(200)
                if await pg.evaluate('P().coins') != antes: mal.append(et + ': ha dado botones')
                j = await pg.evaluate("()=>JSON.stringify(P())"); await pg.evaluate("()=>{ void belMisPreguntas(P()); }"); await pg.wait_for_timeout(200); await pg.evaluate("()=>document.querySelector('#dlg.on .dlgbtns button').click()"); await pg.wait_for_timeout(200)
                for _ in range(n): await pg.evaluate("()=>document.querySelector('#cuento .rqpie .primary').click()")
                if j != await pg.evaluate("()=>JSON.stringify(P())"): mal.append(et + ': releer cambia la partida')
            mal += [et + ' ' + e for e in err]; await pg.close()
        await b.close()
    print('\n'.join('❌ ' + m for m in mal) or '✅ Las respuestas de Bellota se cuentan bien'); sys.exit(bool(mal))
asyncio.run(main())
