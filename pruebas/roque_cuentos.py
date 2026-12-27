"""Prueba de los cuentos de Roque (maqueta/roque.js) en la página escondida: están los 48 días con sus páginas e ilustraciones, el texto cabe,
la respuesta se puede leer en los dos niveles, un viaje entero acaba en postal igual que antes, el repaso funciona y releer o pasear no cambia la partida.
(No se mira play, updatedAt ni log: el reloj de minutos de juego avanza solo cada 15 segundos.)
Uso: python3 pruebas/roque_cuentos.py [carpeta para las capturas]"""
import asyncio, functools, http.server, os, sys, threading
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CAP = sys.argv[1] if len(sys.argv) > 1 else None
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer):
    def handle_error(self, *a): pass
srv = S(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
async def main():
    err = []; mal = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
        for nina, tam in ((0, (1280, 800)), (1, (1280, 800)), (0, (800, 1280)), (0, (1280, 690)), (1, (1280, 690))):
            c = await b.new_context(viewport={'width': tam[0], 'height': tam[1]}); pg = await c.new_page(); pg.on('pageerror', lambda e: err.append(str(e))); await pg.route('**/*google*/**', lambda r: r.abort()); falta = []; pg.on('response', lambda r: falta.append(r.url) if r.status == 404 and '/ct' in r.url else None)
            await pg.goto(f'http://127.0.0.1:{srv.server_port}/c/'); await pg.wait_for_function('MQ.lista||MQ.falla'); await pg.evaluate("i=>{ DB.cur=i; $('#dlg').classList.remove('on'); }", nina); g6 = await pg.evaluate('bvG6(P())'); et = f'{"6" if g6 else "9"}{"v" if tam[0] < tam[1] else "n" if tam[1] < 700 else ""}'
            foto = lambda n: pg.screenshot(path=f'{CAP}/rq{et}-{n}.jpg', type='jpeg', quality=84) if CAP else asyncio.sleep(0)
            r = await pg.evaluate("""async()=>{ const m=[], A=(({play,updatedAt,log,...p})=>JSON.stringify(p))(P()); for(const X of ROQUE_PAISES) for(let c=0;c<3;c++){ const g=rqPags(X,c,bvG6(P()),true); if(!g||g.length!==(bvG6(P())?2:3)+(c?0:1)){ m.push('faltan páginas '+X.id+c); continue; } const f=rqLibro(X.lugar,g,bvG6(P())); for(let i=0;i<g.length;i++){ await new Promise(r=>setTimeout(r,25)); const T=$('#cuento .rqtx'), I=$('#cuento .rqim'); if(T.scrollHeight>T.clientHeight+2) m.push('no cabe '+X.id+c+' pág '+i); const Q=$('#cuento .rqmarco'); if(Q.clientHeight<230) m.push('dibujo pequeño '+X.id+c+' '+Q.clientHeight); if(Math.abs(Q.clientWidth/Q.clientHeight-16/9)>0.02||Q.clientHeight>I.clientHeight+1) m.push('dibujo recortado '+X.id+c); const im=I.querySelector('img'); if(im) try{ await im.decode(); }catch(e){ m.push('sin ilustración '+X.id+c); } $('#cuento .rqpie .primary').click(); } if(!await f) m.push('no acaba '+X.id+c); }
              if((({play,updatedAt,log,...p})=>JSON.stringify(p))(P())!==A) m.push('releer cambia la partida'); return m; }"""); mal += [et + ' ' + x for x in r[:9]]
            # un viaje entero: tres días y postal; en el segundo se falla y se repasa
            await pg.evaluate("()=>{ const R=roqD(P()); R.postales=[]; R.pais=null; R.hoy=null; R.trolaToca=false; }")
            async def dia(falla=False, n=''):
                await pg.evaluate("()=>{ roqD(P()).hoy=null; $('#dlg').classList.remove('on'); void roqueHabla(); }"); await pg.wait_for_timeout(150)
                for paso in range(40):
                    k = await pg.evaluate("""falla=>{ const C=$('#cuento'); if(C){ C.querySelector('.rqpie .primary').click(); return 'libro'; } if(!$('#dlg').classList.contains('on')) return ''; const X=roqPais((roqD(P()).hoy||{}).id), B=[...document.querySelectorAll('#dlg .dlgbtns button')], T=$('#dlgbox').innerText; const q=X&&X.caps.find(c=>T.includes(c.p[0])); if(q){ const o=B.find(b=>b.textContent===(falla&&!window._f?q.p[2]:q.p[1])); window._f=1; o.click(); return 'pregunta'; } B[0].click(); return 'dlg'; }""", falla)
                    if paso == 1 and n: await pg.wait_for_timeout(1900); await foto(n)
                    if not k: break
                    await pg.wait_for_timeout(230)
                await pg.evaluate('window._f=0')
            await dia(n='dia1'); await dia(True, 'dia2'); await dia(n='dia3'); p1 = await pg.evaluate('JSON.stringify(roqD(P()).pais)'); await dia(); p2 = await pg.evaluate('JSON.stringify([roqD(P()).pais,roqD(P()).postales,roqD(P()).trolaToca])')
            if '"cap":3' not in p1 or '"ok":[1,0,1]' not in p1 or p2 != '[null,["r01"],true]': mal.append(f'{et} el viaje no acaba bien: {p1} {p2}')
            await pg.evaluate("()=>{ $('#dlg').classList.remove('on'); const R=roqD(P()); R.postales=ROQUE_PAISES.slice(0,9).map(x=>x.id); void roqPostales(P()); }"); await pg.wait_for_timeout(1200); await foto('album'); A = await pg.evaluate("(({play,updatedAt,log,...p})=>JSON.stringify(p))(P())"); await pg.evaluate("document.querySelector('#dlgbox .rqpost').click()"); await pg.wait_for_timeout(1500); n = await pg.evaluate("document.querySelectorAll('#cuento .rqpun i').length"); await foto('releer'); await pg.evaluate("document.querySelectorAll('#cuento .rqcab button')[1].click()")
            if n != (7 if g6 else 10): mal.append(f'{et} releer: {n} páginas')
            if await pg.evaluate("(({play,updatedAt,log,...p})=>JSON.stringify(p))(P())") != A: mal.append(et + ' releer una postal cambia la partida')
            if falta: mal.append('imágenes que faltan: ' + ', '.join(falta[:4]))
            await c.close()
        await b.close()
    mal += ['error: ' + e for e in err[:5]]; print('\n'.join('❌ ' + m for m in mal) or '✅ Cuentos de Roque: todo bien'); return bool(mal)
sys.exit(asyncio.run(main()))
