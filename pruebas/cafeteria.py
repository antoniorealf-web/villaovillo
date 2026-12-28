"""La cafetería: escondida hasta que papá la enciende y llegan a Panadería 8, la obra, el local por dentro y la máquina de canciones.

Uso: python3 pruebas/cafeteria.py [carpeta para capturas]
"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from servidor import sirve
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAL = sys.argv[1] if len(sys.argv) > 1 else None
CHROME = os.environ.get('CHROME') or '/opt/pw-browsers/chromium'
CIERRA = "()=>{ for(let i=0;i<3;i++){ const b=[...document.querySelectorAll('#dlg.on .dlgbtns .btn')]; if(b.length) b[b.length-1].click(); } }"
async def main():
    fallos = []
    def ok(c, t): print('✅' if c else '❌', t, flush=True); c or fallos.append(t)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--autoplay-policy=no-user-gesture-required']); url = sirve(os.path.join(RAIZ, 'index.html'))
        async def abre(q, w=1180, h=800):
            cx = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); pg = await cx.new_page(); pg.on('pageerror', lambda e: fallos.append('error: ' + str(e)[:200])); await pg.route('**/*google*/**', lambda r: r.abort())
            await pg.goto(f'{url}?prueba&fecha=2027-02-10&dia{q}'); await pg.wait_for_function('MQ.lista||MQ.falla', timeout=60000); await pg.evaluate("()=>{ if(!DB.profiles.filter(Boolean).length){ DB.profiles=[newProfile('Berta',9,'#e4574f'),newProfile('Cintia',6,'#a678d6')]; } DB.profiles.forEach(p=>{ p.met=true; p.bridge=BRIDGE_GOAL; }); void enterGame(0); }"); await pg.wait_for_timeout(900)
            for _ in range(15): await pg.evaluate(CIERRA); await pg.wait_for_timeout(40)
            return pg
        async def foto(pg, n):
            if SAL: await pg.wait_for_timeout(1300); await pg.screenshot(path=f'{SAL}/cafe-{n}.png')
        pueblo = "()=>{ show('village'); player.x=player.tx=1510; player.y=player.ty=1935; player.path=[]; cam.ok=false; setupNPCs(); }"
        # 1. apagada: ni rastro
        pg = await abre(''); r = await pg.evaluate("()=>{ addMastery(P(),'pan',400); return {a:cfActiva(),o:obrasVisibles().some(o=>o.id==='cafeteria'),e:edificiosActivos().some(e=>e.id==='cafVivo'),n:enchufe('vecinos').some(v=>v&&v.k==='ulises'),s:bvSolarOcupado('s2'),c:SONGS.filter(x=>x.cf&&x.solo()).length}; }"); ok(not any(r.values()), f'apagada, aunque lleguen a Panadería 8 no se ve nada {r}')
        await pg.evaluate("()=>{ void alcHaz('pueblo','set',{campo:'paqForce.cafeteria',valor:true},'x'); }"); await pg.wait_for_timeout(300); ok(await pg.evaluate("()=>cfActiva()&&obrasVisibles().some(o=>o.id==='cafeteria')&&edificiosActivos().some(e=>e.id==='cafVivo')&&!cfLista()"), 'al encenderla, sale el plano y el solar en obras')
        # 2. la obra
        await pg.evaluate(CIERRA); await pg.evaluate("()=>{ P().coins=700; void obAporta(CF_OBRA,250); }"); await pg.wait_for_timeout(200); await pg.evaluate(CIERRA); await pg.evaluate(pueblo); await foto(pg, '1-obra')
        await pg.evaluate("()=>{ void obAporta(CF_OBRA,350); }"); await pg.wait_for_timeout(300); await pg.evaluate(CIERRA); ok(await pg.evaluate("()=>cfLista()&&P().coins===100&&enchufe('vecinos').some(v=>v.k==='ulises')"), 'con 600 botones se abre y Ulises sale a pasear')
        for _ in range(6): await pg.evaluate(CIERRA); await pg.wait_for_timeout(60)
        await pg.evaluate(pueblo); await foto(pg, '2-pueblo'); ok(await pg.evaluate("()=>{ handleWorldTap(1510,1850); return true; }"), 'se toca'); await pg.wait_for_timeout(2500); ok(await pg.evaluate("()=>curScreen==='cafe'"), 'tocando la taza se entra'); await foto(pg, '3-bienvenida')
        for _ in range(8): await pg.evaluate(CIERRA); await pg.wait_for_timeout(80)
        ok(await pg.evaluate("()=>!CS.ocup&&!!cfL(P()).vista"), 'Ulises da la bienvenida una vez'); await foto(pg, '4-barra')
        # 3. todos hablan y todo se puede tocar
        for k in ('ulises', 'a', 'b', 'c', 'd'): await pg.evaluate("k=>{ const s=CF_SITIO[k]; CS.x=CS.tx=s.ve[0]; CS.y=CS.ty=s.ve[1]; cfToque(s.x,s.y-40); }", k); await pg.wait_for_timeout(80); ok(await pg.evaluate("()=>!!document.querySelector('#dlg.on')"), 'habla ' + k); await pg.evaluate(CIERRA); await pg.wait_for_timeout(60)
        for k in ('vitrina', 'pizarra', 'cafetera', 'chimenea', 'timon'): await pg.evaluate("k=>{ const o=CF_COSA[k]; CS.x=CS.tx=o.ve[0]; CS.y=CS.ty=o.ve[1]; cfToque((o.z[0]+o.z[2])/2,(o.z[1]+o.z[3])/2); }", k); await pg.wait_for_timeout(80); ok(await pg.evaluate("()=>!!document.querySelector('#dlg.on')"), 'se mira ' + k); await pg.evaluate(CIERRA); await pg.wait_for_timeout(60)
        # 4. la máquina
        await pg.evaluate("()=>{ cfD(P()).sel=7; P().coins=30; CS.x=CS.tx=1100; cfToque(1216,200); }"); await pg.wait_for_timeout(1200); ok(await pg.evaluate("()=>document.querySelectorAll('#cf-maq .cf-f').length===CF_DISCOS.length"), 'la máquina enseña los discos'); await foto(pg, '5-maquina')
        await pg.evaluate("()=>document.querySelector('.cf-play').click()"); await pg.wait_for_timeout(700); ok(await pg.evaluate("()=>cfSonando()===CF_DISCOS[0].id&&SND.duck===0"), 'se escucha un trocito y la música del pueblo calla'); await pg.wait_for_timeout(1500); ok(await pg.evaluate("()=>!!CF_BANCO[CF_INS[CF_DISCOS[0].ins].de].b"), 'con las cuerdas grabadas de verdad')
        r = await pg.evaluate("()=>{ const p=P(), id=CF_DISCOS[0].id, [s,b]=[...document.querySelectorAll('.cf-f .cf-a')][0].children, x=b.disabled; s.click(); return {x,sel:cfL(p).sel,t:cfTiene(p,id),su:cfSuena(id),coins:p.coins,otra:cfConsigue(p,id,'s'),pobre:cfConsigue(p,CF_DISCOS[1].id,'s'),pobre2:cfConsigue(p,CF_DISCOS[1].id,'b')}; }"); ok(r == {'x': True, 'sel': 2, 't': True, 'su': True, 'coins': 30, 'otra': False, 'pobre': False, 'pobre2': False}, f'5 sellos, un disco; sin sellos ni botones, no {r}'); await foto(pg, '6-conseguida')
        r = await pg.evaluate("()=>{ const p=P(); p.coins=45; const a=cfConsigue(p,CF_DISCOS[1].id,'b'), i=SONGS.findIndex(s=>s.cf===CF_DISCOS[1].id), M=buildSong(i); cfPonQuita(p,CF_DISCOS[1].id); const q=cfSuena(CF_DISCOS[1].id); return {a,c:p.coins,n:M.ev.length>100,l:Math.round(M.len),q,h:SONGS.filter(s=>s.cf&&s.solo()).length}; }"); ok(r['a'] and r['c'] == 5 and r['n'] and not r['q'] and r['h'] == 1, f'40 botones, otro disco; se pone y se quita del pueblo {r}')
        await pg.evaluate(CIERRA); await pg.wait_for_timeout(300); ok(await pg.evaluate("()=>!cfSonando()&&SND.duck>0"), 'al salir calla y vuelve la música del pueblo')
        g = await pg.evaluate("()=>{ const a=JSON.stringify(P().paq.cafeteria), b=JSON.stringify(migrate(JSON.parse(JSON.stringify(DB))).profiles[0].paq.cafeteria); return a===b; }"); ok(g, 'se guarda y se vuelve a abrir igual')
        r = await pg.evaluate("()=>{ const a=JSON.stringify(DB.profiles); DB.cur=1; const t=cfTiene(P(),CF_DISCOS[0].id); DB.cur=0; return {t,igual:a===JSON.stringify(DB.profiles)}; }"); ok(not r['t'] and r['igual'], 'cada niña tiene sus discos')
        # 5. papá de paseo: no cambia nada
        r = await pg.evaluate("()=>{ const a=JSON.stringify(DB.profiles), v=VISIT; VISIT={}; const c=cfConsigue(P(),CF_DISCOS[2].id,'b'); cfPonQuita(P(),CF_DISCOS[0].id); openCafe(); VISIT=v; return !c&&a===JSON.stringify(DB.profiles); }"); ok(r, 'el paseo de papá no toca la partida')
        # 6. otras pantallas
        for w, h, n in ((800, 1180, 'vertical'), (1280, 680, 'ancha')):
            pg = await abre('&cafe', w, h); await pg.evaluate("()=>{ void openCafe(); }"); await pg.wait_for_timeout(300)
            for _ in range(5): await pg.evaluate(CIERRA); await pg.wait_for_timeout(60)
            await pg.evaluate("()=>{ cfD(P()).sel=3; CS.x=CS.tx=1060; }"); await foto(pg, '7-' + n); r = await pg.evaluate("()=>{ const c=$('#cafe-cv').getBoundingClientRect(); return c.width<=innerWidth&&c.height<=innerHeight&&CS.cam>=0&&CS.cam+CS.vw<=CF_W+1; }"); ok(r, n + ': cabe en la pantalla'); await pg.evaluate("()=>{ void cfMaquina(); }"); await foto(pg, '8-maquina-' + n)
        await b.close()
    print('\n'.join('❌ ' + f for f in fallos) or '✅ La cafetería va bien'); sys.exit(1 if fallos else 0)
asyncio.run(main())
