"""Saca las imágenes del pueblo en maqueta (estilo C) a partir de los modelos 3D de modelos.js y mapa.js.

Uso:  python3 herramientas/maqueta/fabrica.py <carpeta de salida> [--rapido] [nombres…]
Necesita `npm install three@0.170` y copiar en herramientas/maqueta/lib/ three.module.min.js y RoundedBoxGeometry.js
(en el segundo, cambiar 'three' por './three.module.min.js'). lib/ no se sube.
"""
import asyncio, base64, io, json, os, sys, threading, http.server, functools
from PIL import Image
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PPU = 100
def img(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
async def main(sal, rapido, solo):
    os.makedirs(sal, exist_ok=True)
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=RAIZ)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    N = 6 if rapido else 36
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-watchdog'])
        pg = await b.new_page(); pg.set_default_timeout(0); pg.on('pageerror', lambda e: print('ERROR', e)); pg.on('console', lambda m: print(m.text[:300]) if m.type == 'error' and '404' not in m.text else None)
        await pg.goto(f'http://127.0.0.1:{srv.server_port}/herramientas/maqueta/fabrica.html'); await pg.wait_for_function('window.LISTO')
        D = await pg.evaluate('DATOS()'); fj = os.path.join(sal, 'mapa.json'); J = json.load(open(fj)) if os.path.exists(fj) else {'img': {}}
        J.update(ppu=PPU, SE=D['SE'], CE=D['CE'], suelo=D['suelo'], plaza=D['plaza'], cosas=[], caminos=D['caminos']); hechas = set()
        for c in D['cosas']:
            giro = c['g'] if isinstance(c['r'], list) or c['t'] in ('banco', 'rueda', 'oveja', 'alcalde', 'bertaNina', 'buzonC', 'barandilla') else 0
            n = c['t'] + ('' if giro == 0 or c['t'] != 'banco' else ('I' if giro > 0 else 'D')); J['cosas'].append([n, round(c['x'], 3), round(c['z'], 3), c['r'], c['g']])
            if n in hechas or (solo and n not in solo): continue
            hechas.add(n); r = await pg.evaluate('([t,g,p,n])=>imagen(t,g,p,n)', [c['t'], giro, PPU, N]); img(r['u']).save(f'{sal}/{n}.webp', quality=86, method=6); J['img'][n] = [r['ax'], r['ay'], r['w'], r['h']]; print(n, r['w'], r['h'], flush=True)
        if not solo or 'cintia_anda' in solo:
            r = await pg.evaluate('([c,p,n])=>andares(c,p,n)', ['#e4574f', PPU, max(4, N // 3)]); img(r['u']).save(f'{sal}/cintia_anda.webp', quality=84, method=6); J['img']['cintia_anda'] = [r['ax'], r['ay'], r['w'], r['h']]; print('cintia', r['w'], r['h'], flush=True)
        if not solo or 'suelo' in solo:
            await pg.evaluate('montaSuelo()'); E = D['suelo']; X0, Y0 = round(E['x0'] * PPU), round(E['z0'] * D['SE'] * PPU); W, Hh = round((E['x1'] - E['x0']) * PPU), round((E['z1'] - E['z0']) * D['SE'] * PPU); T = 800
            J['baldosas'] = {'x0': X0, 'y0': Y0, 'w': W, 'h': Hh, 't': T}
            for j in range(0, Hh, T):
                for i in range(0, W, T):
                    w, h = min(T, W - i), min(T, Hh - j); u = await pg.evaluate('([x,y,w,h,p,n])=>suelo(x,y,w,h,p,n)', [X0 + i, Y0 + j, w, h, PPU, max(3, N // 2)]); im = img(u).convert('RGB'); assert max(x[1] for x in im.getextrema()) > 20, 'suelo en negro: repite solo con «suelo»'; im.save(f'{sal}/suelo-{i//T}-{j//T}.webp', quality=80, method=6); print('suelo', i, j, flush=True)
        json.dump(J, open(fj, 'w'), separators=(',', ':')); await b.close()
a = [x for x in sys.argv[1:] if x != '--rapido']; asyncio.run(main(a[0], '--rapido' in sys.argv, a[1:]))
