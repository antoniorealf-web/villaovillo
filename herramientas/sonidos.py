"""Prepara los instrumentos grabados de la máquina de canciones: maqueta/img/s_piano.mp3 y s_pizzicato.mp3.

Uso: python3 herramientas/sonidos.py <carpeta de VSCO-2-CE>   (https://github.com/sgossner/VSCO-2-CE, licencia CC0)
Cada archivo lleva las notas una detrás de otra, una cada «paso» segundos; la lista se copia en CF_BANCO (paquetes/cafeteria-discos.js).
"""
import numpy as np, os, subprocess, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); R = 44100; V = sys.argv[1]
def lee(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True).stdout, np.float32).copy()
UR = os.path.join(V, 'Keys/Upright Nr1/UR1_%s_mf_RR%d.wav'); CE = os.path.join(V, 'Strings/Cello Section/pizzT/pizzT_%s_v2_RR1.wav'); VI = os.path.join(V, 'Strings/Solo Violin/Pizz/LLVln_Pizz_%s_f_RR1.wav')
PIANO = [(36, UR % ('C2', 1)), (43, UR % ('G2', 1)), (48, UR % ('C3', 1)), (55, UR % ('G3', 1)), (60, UR % ('C4', 1)), (67, UR % ('G4', 1)), (72, UR % ('C5', 1)), (79, UR % ('G5', 1)), (84, UR % ('C6', 1)), (91, UR % ('G6', 1)), (96, UR % ('C7', 1))]
PIZZ = [(36, CE % 'C1'), (43, CE % 'G1'), (47, CE % 'B1'), (50, CE % 'D2'), (57, CE % 'A2'), (60, CE % 'C3'), (64, CE % 'E3'), (67, CE % 'G3'), (71, CE % 'B3'), (76, VI % 'E5'), (81, VI % 'A5'), (88, VI % 'E6'), (93, VI % 'A6')]
def banco(n, L, paso, dura, kb):
    o = np.zeros(int(len(L) * paso * R), np.float32)
    for i, (m, f) in enumerate(L):
        x = lee(f); a = np.abs(x); ini = max(0, int(np.argmax(a > a.max() * .06)) - 90); d = dura(m); y = x[ini:ini + int(d * R)]; t = np.arange(len(y)) / R
        y = y * np.minimum(1, t / .002) * np.clip((len(y) / R - t) / (d * .35), 0, 1)  # entrada sin clic y final suave
        q = np.sqrt(np.mean(y[:int(.25 * R)] ** 2)); y = y * (.11 / q); y = y / max(1, np.abs(y).max() / .92); k = int((i * paso + .05) * R); o[k:k + len(y)] = y
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-b:a', kb, os.path.join(AQUI, '..', 'maqueta', 'img', f's_{n}.mp3')], stdin=subprocess.PIPE); p.communicate(o.tobytes()); print(n, [m for m, _ in L], 'paso', paso)
banco('piano', PIANO, 3.2, lambda m: 3.0 if m < 60 else 2.6 if m < 80 else 1.6, '80k')
banco('pizzicato', PIZZ, 1.3, lambda m: 1.15 if m < 72 else .8, '80k')
