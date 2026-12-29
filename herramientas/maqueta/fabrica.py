"""Saca las imágenes del pueblo en maqueta (estilo C) a partir de los modelos 3D.

Uso:  python3 herramientas/maqueta/fabrica.py <carpeta> [--rapido] [--nieve] [nombres…]   (sin nombres, todo; «suelo» o «suelo-3-2» para el suelo; vale «gn_*»)
Necesita `npm install three@0.170` y copiar en herramientas/maqueta/lib/ three.module.min.js y RoundedBoxGeometry.js
(en el segundo, cambiar 'three' por './three.module.min.js'). lib/ no se sube.
pueblo.json guarda las posiciones del juego (bosque, caminos, edificios): si cambian en el juego, hay que volver a sacarlas y rehacer el suelo.
"""
import asyncio, base64, fnmatch, io, json, os, sys, threading, http.server, functools, time
from PIL import Image
from playwright.async_api import async_playwright
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PPU = 100; T = 800
PUNTOS = lambda n: 420 if n.startswith('lbg_') else 150 if n.startswith('most_') else 230 if n.startswith('cf_p_') else 260 if n.startswith('cf_e_') else 110 if n.startswith('jy_c_') else 200 if n.startswith('jy_') else 120 if n.startswith(('bl_', 'aq_')) else 130 if n.startswith(('m_', 'punto')) else 220 if n.startswith('h_') else 150 if n.startswith(('bancal', 'paja', 'gallineroG')) else PPU  # más puntos para lo que se ve más grande por dentro
def img(u): return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
def recorta(im, a, u=4):
    # quita el borde transparente (dibujar píxeles vacíos también cuesta en la tablet) y corrige el punto de apoyo
    b = im.getchannel('A').point(lambda v: 255 if v > u else 0).getbbox() or (0, 0, 1, 1); return im.crop(b), [a[0] - b[0], a[1] - b[1], b[2] - b[0], b[3] - b[1]]
async def main(sal, rapido, solo, nv=0):
    if nv: sal += '/nieve'  # lo mismo, nevado: va en su propia carpeta, con los mismos nombres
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
        q = lambda n: not solo or any(fnmatch.fnmatchcase(n, x) for x in solo)
        for n in I['piezas']:
            if not q(n): continue
            r = await pg.evaluate('([n,p,l,v])=>pieza(n,p,l,v)', [n, PUNTOS(n), N, nv]); img(r['u']).save(f'{sal}/{n}.webp', quality=86, method=6); d = {'a': [r['ax'], r['ay'], r['w'], r['h']], **({'q': PUNTOS(n)} if PUNTOS(n) != PPU else {})}
            if r.get('m'): img(r['m']).save(f'{sal}/{n}.m.webp', quality=90, method=6); d['m'] = 1
            if r.get('s'): im, d['s'] = recorta(img(r['s']), r['sb']); im.save(f'{sal}/{n}.s.webp', quality=60, method=6)
            if r['luz']: d['luz'] = r['luz']
            if r['rot']: d['rot'] = r['rot']
            if r['bo']: d['bo'] = r['bo']
            J['img'][n] = d; guarda(); print(n, r['w'], r['h'], flush=True)
        for n in I['hojas']:
            if not q(n): continue
            r = await pg.evaluate('([n,l,v])=>hoja(n,l,v)', [n, max(4, N // (6 if n.startswith(('pa_', 'jn_')) else 3)), nv]); im = img(r['u']); w, h = r['a'][2:]; F = im.height // h; bs = [z for z in (im.crop((c * w, f * h, c * w + w, f * h + h)).getchannel('A').point(lambda v: 255 if v > 4 else 0).getbbox() for f in range(F) for c in range(r['n'])) if z]
            x0, y0, x1, y1 = [g(z[k] for z in bs) for k, g in enumerate((min, min, max, max))]; x0 = max(0, x0 - 1); y0 = max(0, y0 - 1); x1 = min(w, x1 + 1); y1 = min(h, y1 + 1)  # todas las casillas recortadas igual
            def corta(v):
                o = Image.new('RGBA', ((x1 - x0) * r['n'], (y1 - y0) * F))
                for f in range(F):
                    for c in range(r['n']): o.paste(v.crop((c * w + x0, f * h + y0, c * w + x1, f * h + y1)), (c * (x1 - x0), f * (y1 - y0)))
                return o
            im = corta(im); im.save(f'{sal}/{n}.webp', quality=84, method=6); r['a'] = [r['a'][0] - x0, r['a'][1] - y0, x1 - x0, y1 - y0]
            if r['m']: corta(img(r['m'])).save(f'{sal}/{n}.m.webp', quality=88, method=6)
            w, h = r['a'][2:]; f = min(2, F - 1); k = 4 if r['n'] == 5 else 0; vis = im.crop((k * w, f * h, (k + 1) * w, (f + 1) * h)).getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox() or (0, 0, 1, 1)
            J['hoja'][n] = {'a': r['a'], 'n': r['n'], 'p': 8 if n.startswith('nina') else 6 if n == 'rueda' else 4, 'q': r['p'], 'v': r['a'][1] - vis[1], **({'m': 1} if r['m'] else {})}; guarda(); print(n, w, h, flush=True)
        for n in I['fondos']:
            if not q(n): continue
            r = await pg.evaluate('([n,p,l,v])=>fondo(n,p,l,v)', [n, PPU, max(4, N // 2), nv]); im = img(r['u']); (im if r['o'].get('alfa') else im.convert('RGB')).save(f'{sal}/{n}.webp', quality=82, method=6); print(n, im.size, flush=True)
            if r['m']: img(r['m']).save(f'{sal}/{n}.m.webp', quality=86, method=6)
        if q('lb_camino'):  # el camino que llega al laboratorio (edificio que se abre después de hecho el suelo): un parche con los bordes difuminados
            from PIL import ImageDraw, ImageFilter
            x, y, w, h = 3560, 1770, 540, 260; im = img(await pg.evaluate('([x,y,w,h,p,n,v,c])=>sueloMas(x,y,w,h,p,n,v,c)', [x, y, w, h, PPU, max(3, N // 2), nv, [[[2780, 1290], [2541, 1290]], [[2541, 1290], [2541, 1262]]]]))
            m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rectangle((30, 30, w - 31, h - 31), fill=255); im.putalpha(m.filter(ImageFilter.GaussianBlur(12))); im.save(f'{sal}/lb_camino.webp', quality=80, method=6); J['img']['lb_camino'] = {'a': [-x, -y, w, h]}; guarda(); print('lb_camino', flush=True)
        if nv: I.update(I['nieve'])
        y0, W, A = round(I['y0'] * PPU), round(I['x1'] * PPU), round((I['y1'] - I['y0']) * PPU); J['suelo'] = {'y0': y0, 'w': W, 'h': A, 't': T}; guarda(); c = 0
        for j in range(0, A, T):
            for i in range(0, W, T):
                n = f'suelo-{i//T}-{j//T}'
                if not (q('suelo') or n in solo): continue
                if c and c % 6 == 0: await pg.close(); pg = await abre()  # página nueva de vez en cuando: suelta memoria
                c += 1; t = time.time(); w, h = min(T, W - i), min(T, A - j); im = img(await pg.evaluate('([x,y,w,h,p,n,v])=>suelo(x,y,w,h,p,n,0,v)', [i, y0 + j, w, h, PPU, max(3, N // 2), nv])).convert('RGB')
                assert max(x[1] for x in im.getextrema()) > 20, n + ' ha salido en negro'
                im.save(f'{sal}/{n}.webp', quality=78, method=6); print(n, round(time.time() - t), 's', flush=True)
        if not nv and (q('suelo') or 'suelo-sin' in solo):  # el río donde va el puente de Lía, para cuando aún no está hecho
            x, y, w, h = 2660, 1100, 320, 240; img(await pg.evaluate('([x,y,w,h,p,n])=>suelo(x,y,w,h,p,n,1)', [x, y, w, h, PPU, max(3, N // 2)])).convert('RGB').save(f'{sal}/suelo-sin.webp', quality=80, method=6); J['suelo']['sin'] = [x, y, w, h]; guarda()
        await b.close()
a = [x for x in sys.argv[1:] if not x.startswith('--')]; asyncio.run(main(a[0], '--rapido' in sys.argv, a[1:], int('--nieve' in sys.argv)))
