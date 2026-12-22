"""Junta lo que saca fabrica.py en maqueta/img/ (y hace el suelo en pequeño).  Uso: python3 herramientas/maqueta/junta.py <carpeta> [<carpeta>…]"""
import json,os,shutil,sys,glob
from PIL import Image
o=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'maqueta/img'); J=None; shutil.rmtree(o,1); os.makedirs(o)
for d in sys.argv[1:]:
  K=json.load(open(d+'/mapa.json'))
  if J is None: J=K
  else: J['img'].update(K['img']);J['hoja'].update(K['hoja']); J.update({k:K[k] for k in ('suelo',) if k in K and ('sin' in K[k] or 'suelo' not in J)})
  for f in glob.glob(d+'/*.webp'): shutil.copy(f,o)
S=J['suelo'];C=Image.new('RGB',(S['w'],S['h']),'#9ccf70')
for j in range(6):
  for i in range(6):
    f=f'{o}/suelo-{i}-{j}.webp'
    if os.path.exists(f): C.paste(Image.open(f),(i*800,j*800))
C.resize((S['w']//8,S['h']//8),1).save(o+'/suelo-mini.webp',quality=70)
import time; J['v']=int(time.time()); json.dump(J,open(o+'/mapa.json','w'),separators=(',',':'))
print(sum(os.path.getsize(f) for f in glob.glob(o+'/*'))/1e6,'MB',len(os.listdir(o)))
