"""Hace c/index.html (la página escondida del pueblo en maqueta) a partir del index.html del juego.

Uso: python3 herramientas/maqueta/pagina.py
Es el juego de verdad con maqueta/ por encima, pero con todo aparte: guarda con otro nombre (nunca lee ni toca las partidas),
siempre en modo prueba y el día que se elija en su barra, sin instalarse y sin copia sin wifi.
"""
import os, re
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
h = open(os.path.join(R, 'index.html'), encoding='utf-8').read(); m = open(os.path.join(R, 'herramientas/maqueta/muestra.js'), encoding='utf-8').read()
CAB = """<base href="../"><meta name="robots" content="noindex,nofollow">
<script>
"use strict";
/* Página escondida: hecha con herramientas/maqueta/pagina.py, no se edita a mano. */
{ // 1) guardado aparte: todo lo que se lee o se escribe aquí lleva otro nombre delante
  const A='maqueta:', S=Storage.prototype; for(const f of ['getItem','setItem','removeItem']){ const o=S[f]; S[f]=function(k,...r){ return o.call(this,A+k,...r); }; } S.clear=function(){};
  // 2) siempre modo prueba y el día que se elija en la barra (de serie, Navidad)
  history.replaceState(null,'',location.pathname+'?prueba&fecha='+(localStorage.getItem('fecha')||'2026-12-28')+(location.hash||''));
  // 3) sin copia sin wifi
  try{ delete Navigator.prototype.serviceWorker; }catch(e){}
}
</script>
<style>#testbar,#testflag{display:none!important}</style>
"""
h = re.sub(r'<link rel="manifest"[^>]*>\n?', '', h); h = re.sub(r'<script>/\* \?alcalde:.*?</script>\n?', '', h, flags=re.S); h = re.sub(r'<title>.*?</title>', '<title>Prueba</title>', h)
h = h.replace('<head>', '<head>\n' + CAB, 1)
v = re.search(r'name="villa-version" content="([^"]+)"', h).group(1)
import time; q = time.strftime('%m%d%H%M%S')
fin = ''.join(f'<script src="maqueta/{f}.js?v={q}"></script>\n' for f in ('motor', 'escena', 'campo', 'dentro', 'casa', 'navidad', 'acuario', 'joyero', 'casa2', 'roque-cuentos', 'roque', 'enchufa')) + '<script>\n' + m + '</script>\n'
assert h.count('</body>') == 1 and 'manifest' not in h.split('</head>')[0].replace('manifestar', '')
os.makedirs(os.path.join(R, 'c'), exist_ok=True); open(os.path.join(R, 'c/index.html'), 'w', encoding='utf-8').write(h.replace('</body>', fin + '</body>')); print('c/index.html', v)
