"""Añade a maqueta/img/ las piezas nuevas que ha sacado fabrica.py, sin tocar las que ya hay (junta.py lo rehace todo).
Uso: python3 herramientas/maqueta/anade.py <carpeta>      (si la carpeta trae nieve/, también se añade)"""
import glob, json, os, shutil, sys
o = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'maqueta/img'); d = sys.argv[1]
fj = o + '/mapa.json'; J = json.load(open(fj)); K = json.load(open(d + '/mapa.json')); J['img'].update(K['img']); J['hoja'].update(K['hoja'])
for f in glob.glob(d + '/*.webp'): shutil.copy(f, o)
if os.path.exists(d + '/nieve/mapa.json'):
    K = json.load(open(d + '/nieve/mapa.json')); V = J['nieve']; V['img'].update(K['img']); V['hoja'].update(K['hoja'])
    for f in glob.glob(d + '/nieve/*.webp'): shutil.copy(f, o + '/nieve')
json.dump(J, open(fj, 'w'), separators=(',', ':')); print(len(os.listdir(o)), 'archivos')
