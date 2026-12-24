"""Ensayo del estreno con copias de las partidas de verdad (que nunca se guardan en el repositorio): las abre con el juego publicado y con el nuevo (la de esta carpeta), da el mismo paseo por todo con las dos niñas y dice en qué se diferencia lo guardado.
Uso: VIEJA=<git worktree de la versión publicada> python3 pruebas/ensayo.py <partida Berta.json> <partida Cintia.json> <pueblo.json> [fecha…]   Lo que sale al azar (el encargo del ramo) puede variar."""
import asyncio, functools, http.server, json, os, re, sys, threading
from playwright.async_api import async_playwright
SIN_DIALOGOS = "()=>{ window.__auto=setInterval(()=>{ const b=document.querySelectorAll('#dlg.on .dlgbtns button'); if(b.length) b[b.length-1].click(); },25); }"
def diferencias(viejo, nuevo, ruta=''):
    """Todo lo que había en `viejo` tiene que seguir igual en `nuevo` (nuevo puede tener campos de más)."""
    out = []
    if isinstance(viejo, dict):
        if not isinstance(nuevo, dict): return [ruta + ' ya no es un objeto']
        for k, v in viejo.items():
            if k not in nuevo: out.append(ruta + '.' + k + ' ha desaparecido')
            else: out += diferencias(v, nuevo[k], ruta + '.' + k)
    elif isinstance(viejo, list) and isinstance(nuevo, list):
        if len(nuevo) < len(viejo): out.append(f'{ruta} tenía {len(viejo)} elementos y ahora {len(nuevo)}')
        for i, v in enumerate(viejo[:len(nuevo)]): out += diferencias(v, nuevo[i], f'{ruta}[{i}]')
    elif viejo != nuevo:
        out.append(f'{ruta}: {json.dumps(viejo, ensure_ascii=False)[:60]} → {json.dumps(nuevo, ensure_ascii=False)[:60]}')
    return out

R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B0,C0,P0=[json.load(open(f)) for f in sys.argv[1:4]]; DB={'v':1,'cur':0,'profiles':[B0,C0],**P0}
VIEJA=os.environ['VIEJA'] # carpeta con la versión publicada (git worktree)
sys.path.insert(0,os.path.join(R,'pruebas')); from servidor import sirve
U={'actual':sirve(VIEJA+'/index.html'),'nuevo':sirve(R+'/index.html')}
PASEO="""async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), F=[], T=async(n,f)=>{ try{ const r=f(); await W(350); }catch(e){ F.push(n+': '+e.message); } $('#dlg').classList.remove('on'); const c=$('#cuento'); if(c) c.remove(); };
 for(const i of [0,1]){ await enterGame(i); await W(900); for(const f of ['openWorkshop','openBakery','openLibrary','openShop','openBoard','openNews','openHuerto']) await T(f,()=>eval(f+'()')); 
  for(const v of ['garden','room']) await T(v,()=>{ houseView=v; openHouse(DB.cur); }); await T('hermana',()=>{ houseView='room'; openHouse(1-DB.cur); }); await T('taller',()=>openVTaller&&openVTaller());
  await T('pueblo',()=>show('village')); await W(600); show('profiles'); await W(150); } saveQuiet(); return F; }"""
async def abre(b,cual,fecha,db,tam=(1280,800)):
    c=await b.new_context(viewport={'width':tam[0],'height':tam[1]},service_workers='block'); pg=await c.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'Villaovillo' in m.text else None)
    await pg.route('**/*google*/**',lambda r:r.abort()); u=U[cual]
    await pg.goto(u.rsplit('/',1)[0]+'/README.md'); await pg.evaluate("d=>{ localStorage.clear(); localStorage.setItem('villaovillo.prueba',d); }",json.dumps(db)); await pg.goto(f'{u}?prueba&fecha={fecha}')
    if cual=='nuevo': await pg.wait_for_function('MQ.lista||MQ.falla',timeout=60000)
    await pg.wait_for_timeout(800); return c,pg,errs
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for fecha in sys.argv[4:] or ['2026-12-24']:
      sal={}
      for cual in ('actual','nuevo'):
        c,pg,errs=await abre(b,cual,fecha,DB); car=json.loads(await pg.evaluate('JSON.stringify(DB)')); d=diferencias(DB,car); print(fecha,cual,'al abrir:',len(d),d[:8]); await pg.evaluate(SIN_DIALOGOS)
        f=await pg.evaluate(PASEO); fin=json.loads(await pg.evaluate('JSON.stringify(DB)')); sal[cual]=fin; print('  fallos:',f,'errores:',sorted(set(errs))[:6]); await c.close()
      norm=lambda x:re.sub(r'\d{13}','T',x)
      for i in (0,1):
        A=set(map(norm,diferencias(DB['profiles'][i],sal['actual']['profiles'][i]))); N=set(map(norm,diferencias(DB['profiles'][i],sal['nuevo']['profiles'][i])))
        print(' ',DB['profiles'][i]['name'],'cambios actual',len(A),'nuevo',len(N)); print('   solo nuevo:',sorted(N-A)[:14]); print('   solo actual:',sorted(A-N)[:14])
        def cl(a,b,r=''):
          o=[]
          for k in b:
            if k not in a: o.append(r+k)
            elif isinstance(a[k],dict) and isinstance(b[k],dict): o+=cl(a[k],b[k],r+k+'.')
          return o
        print('   campos que añade el nuevo:',cl(sal['actual']['profiles'][i],sal['nuevo']['profiles'][i])[:20])
    await b.close()
if __name__=='__main__': asyncio.run(main())
