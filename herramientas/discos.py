"""Convierte partituras libres (MIDI) en discos para la máquina de canciones de la cafetería y escribe paquetes/cafeteria-discos-1.js.

Uso: python3 herramientas/discos.py <carpeta con los .midi>
Los MIDI se sacan de los archivos .ly del Proyecto Mutopia (github.com/MutopiaProject/MutopiaProject) con LilyPond (pip install lilypond mido). Usar solo partituras CC0 o de dominio público.
"""
import mido, os, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
def lee(f):
    m = mido.MidiFile(f); out = []
    for i, t in enumerate(m.tracks[1:]):
        a = 0; on = {}
        for x in t:
            a += x.time; b = a / m.ticks_per_beat
            if x.type == 'note_on' and x.velocity > 0: on.setdefault(x.note, []).append(b)
            elif x.type in ('note_off', 'note_on') and on.get(x.note): s = on[x.note].pop(0); out.append((s, x.note, b - s, i))
    return sorted(out)
def trozos(L, bar, T):
    """T: (primer compás, compás final sin incluir, semitonos que sube)"""
    out = []; b0 = 0
    for a, z, tr in T: out += [(s - a * bar + b0, n + tr, d, k) for s, n, d, k in L if a * bar - 1e-6 <= s < z * bar - 1e-6]; b0 += (z - a) * bar
    return out, b0
def notas(q):
    """Como mucho 3 notas por mano a la vez, y sin repetir la misma en las dos."""
    por = {}
    for x in q: por.setdefault((round(x[0] * 24), x[3]), {})[x[1]] = x[2]
    R = []
    for (s, k), g in por.items():
        ks = sorted(g); ks = ([ks[0], ks[-2], ks[-1]] if k == 0 else [ks[0], ks[1], ks[-1]]) if len(ks) > 3 else ks
        R += [(s, n, max(1, round(g[n] * 24)), 'm' if k == 0 and n == ks[-1] else 'b' if k == 1 and n == ks[0] and n < 50 else 'a') for n in ks]
    vis = set(); S = []
    for r in sorted(R, key=lambda r: (r[0], 'mba'.index(r[3]))):
        if (r[0], r[1]) not in vis: vis.add((r[0], r[1])); S.append(r)
    return S
def b36(n):
    s = ''
    while True:
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[n % 36] + s; n //= 36
        if not n: return s
def disco(f, bar, T, hasta, **k):
    q, b = trozos(lee(os.path.join(sys.argv[1], f)), bar, T); N = notas([x for x in q if x[0] < (hasta or b)]); ant = 0; o = []
    for s, n, d, v in N: o += [b36(s - ant), b36(n), b36(d), v]; ant = s
    k['b'] = k.get('b', b); return 'CF_DISCOS.push({' + ','.join(f"{a}:{v!r}" if not isinstance(v, list) else f"{a}:{str(v).replace(' ', '')}" for a, v in k.items()) + ",\n  s:'" + ' '.join(o) + "'});"
def main():
    D = [disco('Dans_l_antre_du_roi_de_la_montagne.midi', 4, [(1, 5, 24), (13, 17, 12), (29, 33, 0), (37, 41, 0), (49, 53, 0), (69, 73, 0), (77, 88, 0)], 0, id='montana', n='En la gruta del rey de la montaña', a='Edvard Grieg', e='⛰️', ins='pizzicato', t=[[0, 116], [64, 150], [96, 180], [140, 204]]),
         disco('entertainer.midi', 2, [(0, 36, 0)], 71, id='entertainer', n='The Entertainer', a='Scott Joplin', e='🎩', ins='pianola', t=[[0, 76], [72, 76]]),
         disco('debussy_Ste_Bergamesq_Clair.midi', 4.5, [(0, 15, 0)], 63.4, id='luna', n='Claro de luna', a='Claude Debussy', e='🌙', ins='piano', noche=1, b=66, t=[[0, 66], [54, 64], [66, 52]])]
    open(os.path.join(AQUI, '..', 'paquetes', 'cafeteria-discos-1.js'), 'w').write('"use strict";\n/* Lo escribe herramientas/discos.py. No se toca a mano. */\n' + '\n'.join(D) + '\n')
if __name__ == '__main__': main()
