"""Prueba del joyero (maqueta/joyero.js) en la página escondida: recetas con una sola solución, encargos, cuentas que nunca se pierden,
paseo del alcalde que no toca nada y regalos entre hermanas.   Uso: python3 pruebas/joyero.py [carpeta para las capturas]"""
import asyncio, functools, http.server, json, os, sys, threading
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CAP = sys.argv[1] if len(sys.argv) > 1 else None
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer):
    def handle_error(self, *a): pass
srv = S(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
CUENTAS = """()=>{ const mal=[]; const p=P(), J=jyDatos(p); J.ini=today(); p.beads=[]; for(let i=0;i<220;i++) p.beads.push(['r','b','y','g','w','p','#4a8fdc','#f29b38'][i%8]); for(let i=0;i<8;i++) p.beads.push('c:🧶','c:🥐','c:🦉','c:⭐','c:🎨');
  const antes=JSON.stringify(p.beads), cas=0; let n=0;
  const libres=()=>Object.entries(jyTiene(p)).filter(([k])=>JY_COL[k]).reduce((s,[,v])=>s+v,0), valor=()=>{ let v=libres(); for(const k in J.gem) v+=3*J.gem[k]; for(const k in J.joy) v+=9*J.joy[k]; for(const k in J.leg) v+=27*J.leg[k]; return v; }; const v0=valor();
  const haz=id=>{ const x=JY_TODO[id]; if(!jyPuede(p,x)) (x.v>1?x.r:[]).forEach((k,i)=>{ const f=jyCuenta(x.r)[k]; while(((x.v===2?J.gem:J.joy)[k]||0)<f) haz(k); }); const r=jyHaz(p,x); if(!r) throw new Error('no se puede hacer '+id); n++; if(valor()!==v0) mal.push('al hacer '+id+' no cuadran las cuentas'); };
  try{ JY_GEMAS.forEach(x=>haz(x.id)); ['mareas','bosque'].forEach(haz); }catch(e){ mal.push(e.message); }
  if(JSON.stringify(p.beads)!==antes) mal.push('ha cambiado p.beads'); for(const k in J.us) if(J.us[k]>(jyGanadas(p)[k]||0)) mal.push('gastadas de más: '+k);
  // paseo del alcalde: nada cambia
  const f=()=>JSON.stringify(DB.profiles); const s=f(); VISIT={from:0}; openJoyero(); jyHaz(p,JY_GEMAS[0]); jyAlDia(p); JY_DEF.enchufes.buzon(p); renderBracelet(document.createElement('div'),p); VISIT=null; if(f()!==s) mal.push('el paseo del alcalde cambia la partida');
  // partida sin joyero y partida antigua: se lee sin escribir
  const q=DB.profiles.find(z=>z&&z!==p); if(q){ const t=JSON.stringify(q); jyResumen(q); jyPuesta(q); jyRegalos(q); jyTiene(q); if(JSON.stringify(q)!==t) mal.push('mirar cambia la partida de la hermana'); }
  // regalo
  if(q){ J.pul.push({id:'t1',m:['r','b'],f:today(),para:q.id}); if(jyRegalos(q).length!==1||jyRegalos(p).length) mal.push('el regalo no llega bien'); jyDatos(q).pue='r:t1'; const w=jyPuesta(q); if(!w||w.cl!=='pulsera') mal.push('el regalo no se puede poner'); }
  J.pue='mareas'; if(!(jyPuesta(p)||{}).leg||!lookOf(p).joya) mal.push('la legendaria no se ve puesta'); saveQuiet(); return {n,mal}; }"""
async def main():
    err = []; fallos = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
        for nina in (0, 1):
            c = await b.new_context(viewport={'width': 1280, 'height': 800}, device_scale_factor=1.5 if CAP else 1); pg = await c.new_page(); pg.on('pageerror', lambda e: err.append(str(e))); await pg.route('**/*google*/**', lambda r: r.abort())
            await pg.goto(f'http://127.0.0.1:{srv.server_port}/c/'); await pg.wait_for_function('MQ.lista||MQ.falla')
            await pg.evaluate("i=>{ DB.cur=i; DB.dayMode='dia'; show('village'); updateHUD(); }", nina)
            if not nina: r = await pg.evaluate('(' + open(os.path.join(R, 'pruebas/joyero.js'), encoding='utf-8').read().split('*/', 1)[1].strip() + ')()'); print('recetas y encargos:', r); fallos += r['mal']
            foto = lambda n: pg.screenshot(path=f'{CAP}/jy{nina}-{n}.jpg', type='jpeg', quality=82) if CAP else asyncio.sleep(0)
            async def di(i=-1): await pg.wait_for_timeout(350); return await pg.evaluate("i=>{ if(!$('#dlg').classList.contains('on')) return null; const t=$('#dlgbox').innerText.slice(0,60), b=[...document.querySelectorAll('#dlg .dlgbtns button')]; b[i<0?b.length+i:i].click(); return t; }", i)
            await pg.evaluate("()=>{ const p=P(); p.beads=[]; delete p.paq.joyero; for(let i=0;i<61;i++) p.beads.push(['r','b','w','r','y','g','b','p','r','b'][i%10]); p.beads.push('c:🧶','c:🧶','c:🥐','c:🦉','c:⭐'); updateHUD(); }"); await pg.wait_for_timeout(600); await foto('pueblo')
            await pg.click('#hud-bracelet'); await pg.wait_for_timeout(900); await foto('bienvenida'); assert await di(); assert await di(); await pg.wait_for_timeout(400); await foto('mesa')
            # una mala y luego la buena, tocando la pantalla
            async def pon(k): await pg.evaluate("k=>{ const v=JYU.v, ks=v===1?Object.keys(JY_COL).filter(q=>q!=='o'||(jyGanadas(P()).o||0)>0):Object.keys(jyMat(P(),v)); document.querySelectorAll('.jy-mat')[0].children[ks.indexOf(k)].click(); }", k)
            for k in 'rrw': await pon(k)
            await pg.click('.jy-mesa .btn.green'); await pg.wait_for_timeout(1500); await foto('falla'); m = await pg.evaluate('[JYU.msg,JSON.stringify(P().paq.joyero.us)]')
            if not m[0] or m[1] != '{}': fallos.append('una combinación mala gasta cuentas o no avisa: ' + str(m)) if m[1] != '{"r":2,"w":1}' else None
            if await pg.evaluate("$('#dlg').classList.contains('on')"): await foto('descubre'); await di()
            await pg.evaluate("()=>{ jyElige(JY_GEMAS[1]); jyPinta(); }")
            for k in 'bbb': await pon(k)
            await pg.click('.jy-mesa .btn.green'); await pg.wait_for_timeout(1500); await foto('gema'); await di(); await di()
            # encargos: todos los tipos se pueden entregar tocando
            tipos = set()
            for v in range(1, 6):
                for _ in range(6):
                    t = await pg.evaluate("v=>{ const J=jyDatos(P()); JYU.enc=null; JYU.tab='pul'; J.enc=Object.assign(jyGenera(jyG6(P()),v),{f:today(),v:'coco',int:0,hecho:null}); jyPinta(); return J.enc.tipo+(J.enc.prog?'P':''); }", v)
                    if t in tipos: continue
                    tipos.add(t); await pg.wait_for_timeout(300); await foto('enc-' + t)
                    ok = await pg.evaluate("""()=>{ const E=P().paq.joyero.enc, T=document.querySelector('.jy-tira'), U=JYU.enc; if(E.tipo==='hilo'){ T.children[E.falla].click(); return 1; } let S=E.S; if(!S){ const q=E.fr.map(x=>x.slice(0,2)); S=[]; while(S.length<12){ q.sort((a,b)=>b[1]-a[1]); const x=q.find(z=>z[1]&&z[0]!==S[S.length-1]); if(!x) return 0; x[1]--; S.push(x[0]); } } const pal=[...document.querySelectorAll('.jy-pal button')]; S.forEach((k,i)=>{ if(E.fija[i]) return; pal[E.pal.indexOf(k)].click(); T.children[i].click(); }); [...document.querySelectorAll('.jy-car .btn.green')][0].click(); return 1; }""")
                    d1 = await di(); await pg.wait_for_timeout(150); d2 = await di(0); d3 = await di()  # el vecino, elegir cuenta y, a veces, subir de maestría
                    if not (ok and d1 and d2 and await pg.evaluate('!!P().paq.joyero.enc.hecho')): fallos.append(f'no se puede entregar {t} (nivel {v}): {d1} / {d2} / {d3}')
            print(['Berta', 'Cintia'][nina], 'encargos probados:', sorted(tipos))
            await pg.evaluate("()=>{ JYU.tab='pul'; const N=Object.keys(jyTiene(P())).filter(k=>JY_COL[k]&&jyTiene(P())[k]>1); JYU.mot=Object.assign([N[0],N[0],N[1]],{pid:P().id}); jyPinta(); $('#jy-cuerpo').scrollTop=0; }"); await foto('inventa')
            r = await pg.evaluate(CUENTAS); print('cuentas:', r); fallos += r['mal']
            for t in ('libro', 'joyas'): await pg.evaluate("t=>{ JYU.tab=t; jyPinta(); $('#jy-cuerpo').scrollTop=0; }", t); await pg.wait_for_timeout(1600); await foto(t)
            await pg.evaluate("()=>{ jyElige(JY_LEG[2]); JYU.tab='mesa'; jyPinta(); }"); await pg.wait_for_timeout(400); await foto('legendaria')
            await pg.evaluate("()=>{ player.x=player.tx=1200; player.y=player.ty=960; player.path=[]; cam.ok=false; $('#jy-back').click(); }"); await pg.wait_for_timeout(2500); await foto('puesta')
            fallos += await pg.evaluate('(DB.errores||[]).map(e=>e.msg+" "+e.donde)'); await c.close()
        await b.close()
    fallos += err; print('✅ Joyero: todo bien' if not fallos else '❌ ' + '\n❌ '.join(map(str, fallos))); sys.exit(1 if fallos else 0)
asyncio.run(main())
