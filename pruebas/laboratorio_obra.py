"""El plano y la obra del laboratorio, y la validación de papá.

Uso: python3 pruebas/laboratorio_obra.py [carpeta para capturas]
Apagado no se insinúa nada aunque una niña llegue a Biblioteca 9; encendido, el plano sale con el nivel, se paga entre las dos (600)
y el laboratorio solo se abre al terminar. La orden del alcalde cierra el caso una sola vez.
"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome'); SAL = sys.argv[1] if len(sys.argv) > 1 else None
INI = """bib=>{ DB.paqForce={'otra-orilla':true}; DB.profiles[0]=newProfile('Berta',9,'#4a8fdc'); DB.profiles[1]=newProfile('Cintia',6,'#e4574f'); DB.profiles.forEach(p=>{p.met=true;p.bridge=400;p.coins=500;p.lastWater=today()}); DB.profiles[0].mastery={telar:139,pan:175,bib}; saveQuiet(); }"""
CLIC = "()=>{ const b=document.querySelectorAll('#dlg.on .dlgbtns .btn'); if(b.length) b[b.length-1].click(); return b.length; }"
async def main():
    fallos = []
    def ok(c, t): print('✅' if c else '❌', t); c or fallos.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        async def abre(q, bib):
            pg = await b.new_page(viewport={'width': 1180, 'height': 820}); pg.on('pageerror', lambda e: fallos.append('error: ' + str(e)[:200])); await pg.route('**/*googleapis*/**', lambda r: r.abort())
            await pg.goto(url + '?prueba' + q); await pg.evaluate(INI, bib); await pg.reload(); await pg.wait_for_function('MQ.lista||MQ.falla'); await pg.evaluate('()=>{ void enterGame(0); }'); await pg.wait_for_timeout(900); await limpia(pg); return pg
        async def limpia(pg):
            for _ in range(14):
                await pg.evaluate(CLIC); await pg.wait_for_timeout(60)
        async def foto(pg, n, solar=True):
            if solar: await pg.evaluate("()=>{ show('village'); player.x=player.tx=2640; player.y=player.ty=1390; player.path=[]; cam.ok=false; }")
            await pg.wait_for_timeout(1500)
            if SAL: await pg.screenshot(path=f'{SAL}/{n}.png')
        # 1) apagado: como hasta ahora
        pg = await abre('&fecha=2026-12-28&dia', 339)
        r = await pg.evaluate("()=>{ const n=JSON.stringify(DB.news||[]).length; addMastery(P(),'bib',1); return {nivel:mLevel(P(),'bib'),obra:obrasVisibles().map(o=>o.id),plano:!!obraPlanoEn('bib',9,P()),zona:zonaAbierta('lab'),txt:JSON.stringify(DB.news||P().news||[]).includes('Laboratorio'),npc:npcs.some(n=>LAB_EQ.includes(n.k))}; }")
        ok(r['nivel'] == 9 and not r['plano'] and 'laboratorio' not in r['obra'] and not r['zona'] and not r['txt'] and not r['npc'], f'apagado y con Biblioteca 9, no se insinúa nada {r}'); await limpia(pg)
        await pg.evaluate("()=>{ void zoneMsg('lab'); }"); await pg.wait_for_timeout(200); t = await pg.evaluate("()=>document.querySelector('.dlgtext').textContent"); ok('Muy pronto' in t or 'muy pronto' in t.lower(), 'cartel con el nivel: ' + t); await limpia(pg); await foto(pg, 'obra-0-apagado')
        # papá lo enciende con el nivel ya alcanzado
        await pg.evaluate("()=>{ void alcHaz('pueblo','set',{campo:'paqForce.laboratorio',valor:true},'x'); }"); await pg.wait_for_timeout(300)
        ok(await pg.evaluate("()=>labActivo()&&obrasVisibles().some(o=>o.id==='laboratorio')&&zonaAbierta('lab')&&!labLista()"), 'al encenderlo con el nivel ya alcanzado, el plano aparece'); await pg.close()
        # 2) encendido desde antes, con la barra de prueba
        pg = await abre('&fecha=2027-02-10&dia&lab=obra', 254)
        await pg.evaluate("()=>{ void zoneMsg('lab'); }"); await pg.wait_for_timeout(200); t = await pg.evaluate("()=>document.querySelector('.dlgtext').textContent"); ok('faltan 86' in t, 'antes del nivel: ' + t); await limpia(pg)
        ok(not await pg.evaluate("()=>zonaAbierta('lab')||obrasVisibles().some(o=>o.id==='laboratorio')"), 'antes del nivel no hay plano')
        await pg.evaluate("()=>{ [...document.querySelectorAll('#tb-btns button')].find(b=>/Biblioteca 9/.test(b.textContent)).click(); }"); await pg.wait_for_timeout(400); vio = ''
        for _ in range(12): vio += await pg.evaluate("()=>($('#dlg.on')?$('#dlgbox').textContent:'')"); await pg.evaluate(CLIC); await pg.wait_for_timeout(150)
        ok('plano' in vio.lower(), 'al llegar a Biblioteca 9 avisa del plano nuevo'); await foto(pg, 'obra-1-empieza')
        await pg.evaluate("()=>{ edificiosActivos().find(e=>e.id==='labVivo').abre(); }"); await pg.wait_for_timeout(500); ok(await pg.evaluate("()=>curScreen==='obras'"), 'tocar el solar abre el Taller'); await limpia(pg); await foto(pg, 'obra-2-taller', False)
        await pg.evaluate("()=>{ P().coins=500; void obAporta(LAB_OBRA,350); }"); await pg.wait_for_timeout(200); await foto(pg, 'obra-3-mitad'); ok(await pg.evaluate("()=>obraTotal('laboratorio')===350&&P().coins===150&&!labLista()&&labObraPaso()===2"), 'Berta pone 350')
        await pg.evaluate("()=>{ DB.cur=1; P().coins=500; void obAporta(LAB_OBRA,250); }"); await pg.wait_for_timeout(400); await limpia(pg)
        ok(await pg.evaluate("()=>labLista()&&P().coins===250&&obraAport(DB.profiles[0],'laboratorio')===350"), 'Cintia pone 250 y se termina'); await pg.evaluate("()=>{ DB.cur=0; setupNPCs(); }"); await foto(pg, 'obra-4-terminado')
        ok(await pg.evaluate("()=>npcs.some(n=>LAB_EQ.includes(n.k))"), 'el equipo ya pasea por el pueblo')
        await pg.evaluate("()=>{ edificiosActivos().find(e=>e.id==='labVivo').abre(); }"); await pg.wait_for_timeout(500); ok(await pg.evaluate("()=>curScreen==='lab'"), 'terminado, se entra')
        # 3) papá valida
        await limpia(pg); await pg.evaluate("()=>{ show('village'); const p=P(), D=labD(p); D.vista='x'; D.casos=labHasta(1).casos; Object.assign(D.casos.gravedad,{v:4,p2:0,casa:{folios:'El arrugado',libro:'Bajó pegado al libro',porque:'El aire',t:1,dia:'2027-02-09',est:'hecha'}}); D.vit={}; p.coins=100; saveQuiet(); renderAlcalde(); show('alcalde'); }"); await pg.wait_for_timeout(400)
        if SAL: await pg.evaluate("()=>{ [...document.querySelectorAll('#scr-alcalde *')].filter(e=>/El laboratorio/.test(e.textContent)&&e.children.length<3).pop()?.click(); [...document.querySelectorAll('#scr-alcalde button')].find(b=>/Validar el exp/.test(b.textContent)).scrollIntoView({block:'center'}); }"); await foto(pg, 'obra-5-alcalde', False)
        await pg.evaluate("()=>{ const b=[...document.querySelectorAll('#scr-alcalde button')].find(b=>/Validar el exp/.test(b.textContent)); b.previousSibling.value='¡Qué bien lo has hecho!'; b.click(); }"); await pg.wait_for_timeout(300)
        r = await pg.evaluate("()=>{ const E=labL(P()).casos.gravedad, o={id:LAB_ID,campo:'valida',valor:{caso:'gravedad',nota:'otra'}}; aplicaOrden({id:'z',para:P().id,tipo:'paq',dato:o}); return {v:E.v,c:P().coins,n:E.nota,t:labL(P()).vit,inf:LAB_DEF.informe(P())}; }")
        ok(r['v'] == 5 and r['c'] == 115 and r['n'] == '¡Qué bien lo has hecho!' and r['t'].get('manzana'), f'validar da 15 botones una sola vez, con su nota'); ok(r['inf']['casos']['gravedad']['fase'].startswith('cerrado'), 'sale en el informe')
        await pg.evaluate("()=>{ void openLab(); }"); await pg.wait_for_timeout(500); t = await pg.evaluate("()=>$('#dlgbox').textContent"); ok('Qué bien lo has hecho' in t, 'la niña lo ve al entrar'); await foto(pg, 'obra-6-aviso', False)
        await pg.close(); await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ Plano, obra y validación bien'); sys.exit(1 if fallos else 0)
asyncio.run(main())
