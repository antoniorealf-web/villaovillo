#!/usr/bin/env python3
"""El trabajo de hoy del huerto, por partes: siempre cabe la solución y hacerlo en tandas deja la parcela igual que de una vez.
Uso: python3 pruebas/huerto_partes.py"""
import asyncio, os, sys
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = r"""async()=>{ const mal=[], ord=f=>{ return f; };
  const llena=(e,m,niv,s)=>{ let k=s; const r=()=>{ k=(k*16807+11)%2147483647; return k/2147483647; }; const p=newProfile('x',e,'#4a8fdc'), H=huIni(p); H.modo=m; H.niv=niv; let sem=0; const ay=(()=>{ const d=new Date(today()+'T12:00'); d.setDate(d.getDate()-1); return d.toISOString().slice(0,10); })();
    H.cel=H.cel.map(()=>{ const x=r(); if(x<.2&&sem<H.W){ sem++; return {c:'zanahoria',e:'sem'}; } if(x<.6) return {c:'zanahoria',e:'brote',ag:1,ur:ay}; if(x<.85) return {c:'zanahoria',e:'brote',ag:9,ur:ay}; return null; }); return p; };
  const hace=(R,quiere)=>{ // programa que solo hace un tipo de tarea, casilla a casilla, en absoluto; luego se pasa a girar si toca
    let x=0,y=0; const q=[]; R.cel.forEach((c,i)=>{ const t=c.t; if(!quiere(t)) return; const tx=i%R.w, ty=Math.floor(i/R.w); while(x<tx){q.push('R');x++;} while(x>tx){q.push('L');x--;} while(y<ty){q.push('D');y++;} while(y>ty){q.push('U');y--;} q.push(t==='mad'?'H':t==='sw'?'P':'W'); }); return (R.modo==='flechas'?q:rbAGirar(q,1)).map(op=>({op})); };
  let n=0;
  for(const [e,m] of [[6,'flechas'],[9,'girar'],[9,'si']]) for(const niv of [1,5,10]) for(let s=1;s<=12;s++){
    const a=llena(e,m,niv,s*977), b=migrate(JSON.parse(JSON.stringify(a))); const R=huTrabajo(a); if(!R) continue; n++;
    if(rbTope(R)<R.best) mal.push('no cabe '+m+niv);
    const c0=a.coins; huGanaTrabajo(a,R,{prog:R.sol,cel:rbRun(R,R.sol).cel});
    let partes=0, c1=b.coins; for(const q of [t=>t==='mad',t=>t==='sw',t=>t==='sed']){ const R2=huTrabajo(b); if(!R2) break; const pr=hace(R2,q); if(!pr.length) continue; const z=rbRun(R2,pr); if(z.err){ mal.push('error '+z.err.t); break; } huGanaTrabajo(b,R2,{parte:z.pend>0,partes,prog:pr,cel:z.cel}); partes++; }
    const lim=H=>JSON.stringify([H.cel.map(c=>c&&[c.c,c.e,c.ag,c.ur]),H.cesta,H.tot]);
    if(lim(huLee(a))!==lim(huLee(b))) mal.push('distinta '+m+niv+' s'+s+' '+lim(huLee(a))+' / '+lim(huLee(b)));
    if(a.coins-c0!==b.coins-c1) mal.push('botones '+(a.coins-c0)+' ≠ '+(b.coins-c1));
    if(huTrabajo(b)) mal.push('queda trabajo');
  }
  return {n,mal:mal.slice(0,6)}; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None, args=['--no-sandbox']); pg = await b.new_page(viewport={'width': 1280, 'height': 800}); er = []
        pg.on('pageerror', lambda e: er.append(str(e))); await pg.route('**/*google*/**', lambda r: r.abort())
        await pg.goto('file://' + R + '/index.html?prueba&fecha=2026-12-23'); await pg.wait_for_timeout(1200)
        r = await pg.evaluate(JS); print(r['n'], 'parcelas'); mal = r['mal']
        # en la pantalla: una parte, el botón, y seguir con lo que falta
        await pg.evaluate("""()=>{ DB.paqForce={'otra-orilla':true}; const p=DB.profiles[0]=newProfile('Prueba',9,'#4a8fdc'); DB.profiles[1]=newProfile('Otra',6,'#e46fa8'); DB.cur=0; p.met=true; p.bridge=9999; p.mastery.telar=900; const H=huIni(p); const ay='2026-12-22'; H.cel=H.cel.map((_,i)=>i===24?{c:'lechuga',e:'sem'}:i%3?{c:'zanahoria',e:'brote',ag:1,ur:ay}:{c:'zanahoria',e:'brote',ag:9,ur:ay}); openHuerto(); }""")
        await pg.wait_for_timeout(500); await pg.evaluate("[...document.querySelectorAll('#hu-right button')].find(b=>b.textContent.includes('Programar')).click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ for(const o of ['H','F','W','F','W']) rbAdd({op:o}); void rbEjecuta(false); }"); await pg.wait_for_selector('#rb-parte', timeout=15000)
        if len(sys.argv) > 1: await pg.screenshot(path=sys.argv[1] + '1.jpg', type='jpeg')
        await pg.click('#rb-parte'); await pg.wait_for_timeout(500)
        if len(sys.argv) > 1: await pg.screenshot(path=sys.argv[1] + '2.jpg', type='jpeg')
        q = await pg.evaluate("()=>{ const H=huLee(DB.profiles[0]); return [curScreen,H.cesta.zanahoria,H.cel[0],H.cel[1].ur,H.cel[2].ag,RBZ.R.cel.filter(c=>c.t&&c.t!=='peq').length,RBZ.prog.length,document.querySelector('#rb-parte')]; }"); print(q)
        if q[:7] != ['robot', 1, None, '2026-12-23', 2, 22, 0]: mal.append('la pantalla no sigue bien: ' + str(q))
        await b.close(); mal += er
        print('MAL:\n' + '\n'.join(mal) if mal else 'Todo bien'); sys.exit(1 if mal else 0)
asyncio.run(main())
