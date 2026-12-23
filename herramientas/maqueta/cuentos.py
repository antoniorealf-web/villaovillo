"""Saca las ilustraciones de los cuentos de Roque (ct_<país>_<día>.webp, 1280×720) y las postales (ctp_<país>.webp, un trozo de la mejor).  Uso: python3 cuentos.py <carpeta> [--rapido] [nombres o globs]"""
import asyncio, base64, fnmatch, functools, http.server, io, json, os, sys, threading
from PIL import Image
from playwright.async_api import async_playwright
POST = {'r01': (2, .56), 'r02': (1, .52), 'r03': (1, .5), 'r04': (1, .6), 'r05': (1, .52), 'r06': (1, .5), 'r07': (2, .6), 'r08': (1, .68), 'r09': (1, .45), 'r10': (1, .5), 'r11': (2, .55), 'r12': (1, .62), 'r13': (2, .6), 'r14': (2, .55), 'r15': (2, .48), 'r16': (1, .5)}  # día y centro del trozo
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
async def main(sal, rapido, solo):
    os.makedirs(sal, exist_ok=True)
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=RAIZ)); threading.Thread(target=srv.serve_forever, daemon=True).start(); fj = sal + '/mapa.json'
    if not os.path.exists(fj): json.dump({'img': {}, 'hoja': {}}, open(fj, 'w'))
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-watchdog'])
        pg = None; c = 0
        async def abre():
            p = await b.new_page(); p.set_default_timeout(0); p.on('pageerror', lambda e: print('ERROR', e, flush=True)); await p.goto(f'http://127.0.0.1:{srv.server_port}/herramientas/maqueta/cuentos.html'); await p.wait_for_function('window.LISTO', timeout=20000); return p
        pg = await abre()
        for n in await pg.evaluate('INFO'):
            if solo and not any(fnmatch.fnmatchcase(n, x) for x in solo): continue
            if c and c % 8 == 0: await pg.close(); pg = await abre()
            c += 1; e = 1 if not rapido else 2; u = await pg.evaluate('([n,w,h,l])=>cuento(n,w,h,l)', [n, 1280 // e, 720 // e, 4 if rapido else 32]); im = Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB'); im.save(f'{sal}/ct_{n}.webp', quality=80, method=6); print(n, end=' ', flush=True)
        await b.close(); print()
    for k, (d, x) in POST.items():
        f = f'{sal}/ct_{k}_{d}.webp'
        if os.path.exists(f): q = Image.open(f); w, h = q.size; n = round(h * 1.4); a = min(max(0, round(w * x - n / 2)), w - n); q.crop((a, 0, a + n, h)).resize((392, 280), 1).save(f'{sal}/ctp_{k}.webp', quality=82, method=6)
a = [x for x in sys.argv[1:] if not x.startswith('--')]; asyncio.run(main(a[0], '--rapido' in sys.argv, a[1:]))
