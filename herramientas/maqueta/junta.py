"""Junta lo que saca fabrica.py en maqueta/img/ (y hace el suelo en pequeño).  Uso: python3 herramientas/maqueta/junta.py <carpeta> [<carpeta>…]"""
import json,os,shutil,sys,glob
from PIL import Image
o=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'maqueta/img'); J=None; shutil.rmtree(o,1); os.makedirs(o+'/nieve'); V={'img':{},'hoja':{},'otras':[]}  # las carpetas que acaban en /nieve van aparte (Navidad)
for d in sys.argv[1:]:
  K=json.load(open(d+'/mapa.json'))
  if d.endswith('/nieve'):
    V['img'].update(K['img']); V['hoja'].update(K['hoja'])
    for f in glob.glob(d+'/*.webp'):
      n=os.path.basename(f)[:-5]; shutil.copy(f,o+'/nieve')
      if n not in K['img'] and n not in K['hoja'] and not n.endswith(('.m','.s')): V['otras'].append(n)
    if any(n.startswith('suelo-') for n in os.listdir(d)): V['suelo']=K['suelo']
    continue
  if J is None: J=K
  else: J['img'].update(K['img']);J['hoja'].update(K['hoja']); J.update({k:K[k] for k in ('suelo',) if k in K and ('sin' in K[k] or 'suelo' not in J)})
  for f in glob.glob(d+'/*.webp'): shutil.copy(f,o)
for S,q in ((J['suelo'],o),(V.get('suelo'),o+'/nieve')):
  if not S: continue
  C=Image.new('RGB',(S['w'],S['h']),'#9ccf70')
  for j in range(6):
    for i in range(6):
      f=f'{q}/suelo-{i}-{j}.webp'
      if os.path.exists(f): C.paste(Image.open(f),(i*800,j*800))
  C.resize((S['w']//8,S['h']//8),1).save(q+'/suelo-mini.webp',quality=70)
if V['img']: V['otras'].append('suelo-mini'); J['nieve']=V
# retratos: cada animal del corral, parado y de medio lado, todos en una sola imagen
G=[]
for n,h in J['hoja'].items():
  if n.startswith('gn_'):
    a=h['a']; q=Image.open(f'{o}/{n}.webp').convert('RGBA').crop((4*a[2],a[3],5*a[2],2*a[3])); G.append((n,q.crop(q.getbbox())))
if G:
  G.sort(key=lambda g:-g[1].height); M=Image.new('RGBA',(1400,2400)); x=y=al=0; J['mini']={}
  for n,q in G:
    if x+q.width>1400: x=0; y+=al+2; al=0
    M.paste(q,(x,y)); J['mini'][n]=[x,y,q.width,q.height]; x+=q.width+2; al=max(al,q.height)
  M.crop((0,0,1400,y+al)).save(o+'/mini.webp',quality=84,method=6)
import time; J['v']=int(time.time()); json.dump(J,open(o+'/mapa.json','w'),separators=(',',':'))
print(sum(os.path.getsize(f) for f in glob.glob(o+'/**',recursive=True) if os.path.isfile(f))/1e6,'MB',len(os.listdir(o)),len(os.listdir(o+'/nieve')))
