"""La fiesta de cumpleaños: la orden de papá, la tarta, las velas, el regalo (una sola vez), la hermana, el paseo y los días siguientes.
Uso:  python3 pruebas/cumple.py [carpeta para las capturas]"""
import asyncio, os, sys
from playwright.async_api import async_playwright
from servidor import sirve
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome'); RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp'; fallos = []
def ok(c, t):
    print('✓' if c else '✗', t)
    if not c: fallos.append(t)
PON = "DB.profiles[0]=newProfile('Ana',9,'#4a8fdc'); DB.profiles[1]=newProfile('Eva',6,'#e4574f'); DB.profiles.forEach(p=>{p.met=true;p.code='1111';}); saveQuiet();"
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox']); url = sirve(os.path.join(RAIZ, 'index.html'))
        async def abre(f, n=''):
            pg = await b.new_page(viewport={'width': 1180, 'height': 820}); pg.errs = []; pg.on('pageerror', lambda e: pg.errs.append(str(e)))
            await pg.route('**/*googleapis*/**', lambda r: r.abort()); await pg.goto(url + '?prueba&fecha=' + f + n); await pg.wait_for_function("MQ.lista||MQ.falla"); await pg.evaluate('()=>{' + PON + '}'); return pg
        async def dia(pg, md='03-10'):
            return await pg.evaluate("md=>alcHaz(DB.profiles[1].id,'paq',{id:'cumple',campo:'dia',valor:{md,y:2027,v:7,m:'Te quiero mucho'}},'x')", md)
        async def quita(pg):
            for _ in range(8):
                if not await pg.evaluate("()=>{const b=document.querySelectorAll('#dlg.on .dlgbtns button'); if(b.length) b[0].click(); return b.length}"): break
                await pg.wait_for_timeout(250)
        pg = await abre('2027-03-10', '&dia'); ok(await pg.evaluate('()=>!cuQuien()'), 'sin fecha no hay fiesta')
        await pg.evaluate("()=>{show('alcalde');renderAlcalde();document.querySelectorAll('details').forEach(d=>d.open=/Cumplea/.test(d.textContent.slice(0,40)))}"); await pg.wait_for_timeout(300)
        n = await pg.evaluate("()=>{const B=[...document.querySelectorAll('button')].filter(x=>x.textContent.includes('Preparar la fiesta')); if(B.length) B[1].click(); return B.length}"); await pg.wait_for_timeout(300)
        ok(n == 2 and await pg.evaluate("()=>cuDia(DB.profiles[1]).md==='03-11'&&!cuDia(DB.profiles[0])"), 'el botón del alcalde prepara la de mañana')
        await pg.evaluate("()=>{const t=[...document.querySelectorAll('.wsec')].filter(x=>x.textContent==='Eva').pop(); if(t) t.scrollIntoView()}"); await pg.screenshot(path=OUT + '/cumple-alcalde.png')
        ok(await dia(pg), 'la orden de papá se aplica')
        await pg.evaluate("()=>{void enterGame(1)}")
        for _ in range(12): # antes sale la bienvenida del día
            await pg.wait_for_timeout(700)
            if await pg.evaluate("()=>{const d=document.querySelector('#dlg.on'); if(!d) return false; if(d.textContent.includes('sorpresa')) return true; d.querySelector('.dlgbtns button').click(); return false}"): break
        try: await pg.wait_for_function("document.querySelector('#dlg.on')&&document.querySelector('#dlg').textContent.includes('sorpresa')", timeout=3000); ok(True, 'aviso al entrar')
        except Exception: ok(False, 'aviso al entrar: ' + await pg.evaluate("()=>document.querySelector('#dlg').textContent.slice(0,120)"))
        await pg.screenshot(path=OUT + '/cumple-aviso.png'); await quita(pg)
        await pg.evaluate("()=>{player.x=player.tx=CUP.x+30;player.y=player.ty=CUP.y+70;cam.ok=false}"); await pg.wait_for_timeout(1500); await pg.screenshot(path=OUT + '/cumple-plaza.png')
        antes = await pg.evaluate("()=>P().coins"); await pg.evaluate("()=>{void openTarta()}"); await pg.wait_for_timeout(700); await pg.screenshot(path=OUT + '/cumple-velas.png')
        for i in range(7):
            x, y = await pg.evaluate("i=>{const r=document.querySelector('#cu-cv').getBoundingClientRect(), v=cuVelas(7)[i]; return [r.left+(v[0]*4+360)/720*r.width, r.top+((v[1]-14)*4+470)/600*r.height]}", i); await pg.mouse.click(x, y); await pg.wait_for_timeout(120)
        await pg.wait_for_timeout(1700); await pg.screenshot(path=OUT + '/cumple-regalo.png')
        ok(await pg.evaluate("()=>document.querySelector('#dlg').textContent.includes('Te quiero mucho')"), 'sale el mensaje de papá'); await quita(pg)
        ok(await pg.evaluate("()=>P().inv.fu_cu_globos===1&&P().coins") == antes + 30, 'globos y 30 botones'); await pg.wait_for_timeout(400); await pg.screenshot(path=OUT + '/cumple-confeti.png')
        await pg.evaluate("()=>{void openTarta()}"); await pg.wait_for_timeout(300); await quita(pg); ok(await pg.evaluate("()=>P().inv.fu_cu_globos") == 1, 'el regalo solo se da una vez')
        await pg.evaluate("()=>{void talkNPC(npcs.find(n=>n.k==='tomas'))}"); await pg.wait_for_timeout(300); ok(await pg.evaluate("()=>document.querySelector('#dlg').textContent.includes('Feliz cumpleaños')"), 'Tomás felicita aunque tenga un encargo'); await quita(pg)
        await pg.evaluate("()=>{casaPon(P(),'fu_cu_globos');houseView='room';openHouse(1)}"); await pg.wait_for_timeout(1500); await pg.screenshot(path=OUT + '/cumple-casa.png'); ok(not pg.errs and not await pg.evaluate("()=>PAQ_ERR.cumple"), 'sin errores ' + str(pg.errs)); await pg.close()
        pg = await abre('2027-03-10'); await dia(pg); await pg.evaluate("()=>{void enterGame(0)}"); await pg.wait_for_timeout(1500); await quita(pg); await pg.evaluate("()=>{void openTarta()}"); await pg.wait_for_timeout(300)
        t = await pg.evaluate("()=>document.querySelector('#dlg').textContent"); ok('Eva' in t and 'abrazo' in t, 'a la hermana le pide que la felicite'); await quita(pg); ok(await pg.evaluate("()=>!cuD(DB.profiles[1]).dado&&!P().inv.fu_cu_globos"), 'la hermana no se lleva el regalo')
        await pg.evaluate("()=>{startVisit(1)}"); await pg.wait_for_timeout(600); await quita(pg); await pg.evaluate("()=>{void openTarta()}"); await pg.wait_for_timeout(300); await quita(pg); ok(await pg.evaluate("()=>!cuD(DB.profiles[1]).dado&&!cuD(DB.profiles[1]).aviso"), 'el paseo de papá no toca nada'); ok(not pg.errs, 'sin errores ' + str(pg.errs)); await pg.close()
        for f, md, v in [('2027-03-09', '03-10', None), ('2027-03-13', '03-10', 7), ('2027-03-14', '03-10', None), ('2028-03-10', '03-10', 8), ('2028-01-01', '12-30', 7)]:
            pg = await abre(f); await dia(pg, md); r = await pg.evaluate("()=>{const f=cuFiesta(DB.profiles[1]); return f?f.velas:null}"); ok(r == v, f'{f} (cumple {md}): velas {r}'); await pg.close()
        pg = await abre('2027-12-20', '&noche'); await dia(pg, '12-20'); await pg.evaluate("()=>{void enterGame(1)}"); await pg.wait_for_timeout(1500); await quita(pg); await pg.evaluate("()=>{player.x=player.tx=CUP.x+30;player.y=player.ty=CUP.y+70;cam.ok=false}"); await pg.wait_for_timeout(1500); await pg.screenshot(path=OUT + '/cumple-nieve-noche.png')
        pg2 = await abre('2027-12-20', '&dia'); await pg2.evaluate("()=>{const f=progressStats; progressStats=p=>Object.assign({},f(p),{trees:30,lv:4,stars:200})}"); await dia(pg2, '12-20'); await pg2.evaluate("()=>{void enterGame(1)}"); await pg2.wait_for_timeout(1500); await quita(pg2); await pg2.evaluate("()=>{player.x=player.tx=CUP.x+60;player.y=player.ty=CUP.y+70;cam.ok=false}"); await pg2.wait_for_timeout(1500); await pg2.screenshot(path=OUT + '/cumple-nieve.png'); ok(not pg.errs and not pg2.errs, 'con nieve, sin errores')
        await b.close()
    sys.exit(1 if fallos else 0)
asyncio.run(main())
