"""Saca las imágenes del pueblo en maqueta (estilo C) a partir de los modelos 3D.

Uso:  python3 herramientas/maqueta/fabrica.py <carpeta> [--rapido] [nombres…]   (sin nombres, todo; «suelo» o «suelo-3-2» para el suelo)
Necesita `npm install three@0.170` y copiar en herramientas/maqueta/lib/ three.module.min.js y RoundedBoxGeometry.js
(en el segundo, cambiar 'three' por './three.module.min.js'). lib/ no se sube.
pueblo.json guarda las posiciones del juego (bosque, caminos, edificios): si cambian en el juego, hay que volver a sacarlas y rehacer el suelo.
"""
import asyncio, base64, io, json, os, sys, threading, http.server, functools, time
from PIL import Image
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PPU = 100; T = 800
HOJAS = {'rosa': 4, 'tomas': 4, 'coco': 4, 'bruno': 4, 'lia': 4, 'rufo': 4, 'nube': 4, 'hilo': 4, 'alcalde': 4, 'bellota': 4, 'roque': 4, 'nina_coletas': 8, 'nina_melena': 8, 'nina_corto': 8, 'nina_mono': 8, 'rueda': 6}
def img(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
def recorta(im, a, u=4):
    # quita el borde transparente (dibujar píxeles vacíos también cuesta en la tablet) y corrige el punto de apoyo
    b = im.getchannel('A').point(lambda v: 255 if v > u else 0).getbbox() or (0, 0, 1, 1); return im.crop(b), [a[0] - b[0], a[1] - b[1], b[2] - b[0], b[3] - b[1]]
async def main(sal, rapido, solo):
    os.makedirs(sal, exist_ok=True)
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=RAIZ)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    N = 5 if rapido else 32; fj = os.path.join(sal, 'mapa.json'); J = json.load(open(fj)) if os.path.exists(fj) else {'img': {}, 'hoja': {}}
    def guarda(): json.dump(J, open(fj, 'w'), separators=(',', ':'))
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-watchdog'])
        async def abre():
            pg = await b.new_page(); pg.set_default_timeout(0); pg.on('pageerror', lambda e: print('ERROR', e, flush=True)); await pg.goto(f'http://127.0.0.1:{srv.server_port}/herramientas/maqueta/fabrica.html'); await pg.wait_for_function('window.LISTO'); return pg
        pg = await abre(); I = await pg.evaluate('INFO'); J.update({k: I[k] for k in ('U', 'SE', 'CE', 'ARB')}, ppu=PPU)
        q = lambda n: not solo or n in solo
        for n in I['piezas']:
            if not q(n): continue
            r = await pg.evaluate('([n,p,l])=>pieza(n,p,l)', [n, PPU, N]); img(r['u']).save(f'{sal}/{n}.webp', quality=86, method=6); d = {'a': [r['ax'], r['ay'], r['w'], r['h']]}
            if r.get('m'): img(r['m']).save(f'{sal}/{n}.m.webp', quality=90, method=6); d['m'] = 1
            if r.get('s'): im, d['s'] = recorta(img(r['s']), r['sb']); im.save(f'{sal}/{n}.s.webp', quality=60, method=6)
            if r['luz']: d['luz'] = r['luz']
            if r['rot']: d['rot'] = r['rot']
            J['img'][n] = d; guarda(); print(n, r['w'], r['h'], flush=True)
        for n, k in {**HOJAS, **{x: 4 for x in I['granja']}}.items():
            if not q(n): continue
            r = await pg.evaluate('([n,p,l,k])=>andares(n,p,l,k)', [n, PPU, max(4, N // 3), k]); img(r['u']).save(f'{sal}/{n}.webp', quality=85, method=6)
            if r['m']: img(r['m']).save(f'{sal}/{n}.m.webp', quality=88, method=6)
            J['hoja'][n] = {'a': [r['ax'], r['ay'], r['w'], r['h']], 'n': r['n'], 'p': k, **({'m': 1} if r['m'] else {})}; guarda(); print(n, r['w'], r['h'], flush=True)
        y0, W, A = round(I['y0'] * PPU), round(I['x1'] * PPU), round((I['y1'] - I['y0']) * PPU); J['suelo'] = {'y0': y0, 'w': W, 'h': A, 't': T}; guarda(); c = 0
        for j in range(0, A, T):
            for i in range(0, W, T):
                n = f'suelo-{i//T}-{j//T}'
                if not (q('suelo') or n in solo): continue
                if c and c % 6 == 0: await pg.close(); pg = await abre()  # página nueva de vez en cuando: suelta memoria
                c += 1; t = time.time(); w, h = min(T, W - i), min(T, A - j); im = img(await pg.evaluate('([x,y,w,h,p,n])=>suelo(x,y,w,h,p,n)', [i, y0 + j, w, h, PPU, max(3, N // 2)])).convert('RGB')
                assert max(x[1] for x in im.getextrema()) > 20, n + ' ha salido en negro'
                im.save(f'{sal}/{n}.webp', quality=78, method=6); print(n, round(time.time() - t), 's', flush=True)
        if q('suelo') or 'suelo-sin' in solo:  # el río donde va el puente de Lía, para cuando aún no está hecho
            x, y, w, h = 2660, 1100, 320, 240; img(await pg.evaluate('([x,y,w,h,p,n])=>suelo(x,y,w,h,p,n,1)', [x, y, w, h, PPU, max(3, N // 2)])).convert('RGB').save(f'{sal}/suelo-sin.webp', quality=80, method=6); J['suelo']['sin'] = [x, y, w, h]; guarda()
        await b.close()
a = [x for x in sys.argv[1:] if x != '--rapido']; asyncio.run(main(a[0], '--rapido' in sys.argv, a[1:]))
