"""Prueba de la casa viva (maqueta/casa2.js) en la página escondida: nada se pierde al poner, mover y quitar; las cosas de antes siguen en su sitio;
cada mueble hace algo; las visitas preguntan bien; de visita y en el paseo del alcalde no cambia nada.   Uso: python3 pruebas/casa_viva.py [carpeta para las capturas]"""
import asyncio, functools, http.server, os, sys, threading
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); CAP = sys.argv[1] if len(sys.argv) > 1 else None
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer):
    def handle_error(self, *a): pass
srv = S(('127.0.0.1', 0), functools.partial(H, directory=R)); threading.Thread(target=srv.serve_forever, daemon=True).start()
PREP = """i=>{ DB.cur=i; DB.dayMode='dia'; const p=P(), R=p.room; p.inv=p.inv||{}; R.wl=['fu_pizarra','fu_cuadro','fu_guirnalda','fu_mapa','fu_reloj','fu_espejo']; delete R.wp; delete R.z; R.suelo=Array(40).fill(null); R.alf=Array(40).fill(null); R.ampliada=2; R.aviso=[]; for(const k in p.inv) if(k.startsWith('fu_')) delete p.inv[k];
  for(const [k,r,c] of [['estante',0,1],['piano',0,3],['tocadiscos',0,6],['lampara',0,9],['cama',1,8],['sofa',2,1],['mesa',2,5],['silla',2,7],['caballete',3,9],['pecera',1,5],['alf_m',3,4]]) casaPonCerca(R,'fu_'+k,r,c);
  for(const k of ['balda','marco','marco','ventana','aplique','canario','nombre','vitrina','osito','planta','muneca','lanas','estrella','cuadro']) p.inv['fu_'+k]=(p.inv['fu_'+k]||0)+1; p.fabrics=p.fabrics||[]; if(!p.fabrics.length) p.fabrics.push({cells:[...'rrbbrryybbyyrrbbrr'],w:6,name:'Prueba'}); saveQuiet(); houseView='room'; openHouse(i); }"""
CUENTA = "()=>{ const p=P(), n={}, m=k=>{ n[k]=(n[k]||0)+1; }; cvCosas(p.room).forEach(m); for(const k in p.inv) if(k.startsWith('fu_')) for(let i=0;i<p.inv[k];i++) m(k); return Object.keys(n).sort().map(k=>k+n[k]).join(); }"
async def main():
    err = []; mal = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
        for nina in (0, 1):
            c = await b.new_context(viewport={'width': 1280, 'height': 800}, device_scale_factor=1.5 if CAP else 1); pg = await c.new_page(); pg.on('pageerror', lambda e: err.append(str(e))); await pg.route('**/*google*/**', lambda r: r.abort())
            await pg.goto(f'http://127.0.0.1:{srv.server_port}/c/'); await pg.wait_for_function('MQ.lista||MQ.falla'); await pg.evaluate(PREP, nina); await pg.wait_for_timeout(2500)
            foto = lambda n: pg.screenshot(path=f'{CAP}/cv{nina}-{n}.jpg', type='jpeg', quality=84) if CAP else asyncio.sleep(0)
            async def di(i=-1):
                await pg.wait_for_timeout(300); return await pg.evaluate("i=>{ if(!$('#dlg').classList.contains('on')) return null; const t=$('#dlgbox').innerText.slice(0,90), b=[...document.querySelectorAll('#dlg .dlgbtns button')]; b[i<0?b.length+i:i].click(); return t; }", i)
            await di(); await foto('antes'); t0 = await pg.evaluate(CUENTA)
            # poner en las tres paredes, tocando
            for k, q, x, y in [('nombre', 0, 200, 40), ('aplique', 0, 330, 270), ('ventana', 1, 230, 110), ('vitrina', 1, 450, 120), ('balda', 1, 650, 90), ('marco', 1, 690, 230), ('canario', -1, 450, 150), ('marco', -1, 250, 130), ('estrella', -1, 640, 90), ('cuadro', -1, 640, 220)]:
                await pg.evaluate("([k,q,x,y])=>{ invSel='fu_'+k; roomClick(x+q*760,y); }", [k, q, x, y]); d = await di()
                if k == 'marco' and not d: mal.append('el marco no pregunta qué enseñar')
            for j, k in enumerate(['osito', 'planta', 'muneca']): await pg.evaluate("([k,j])=>{ const o=cvPared(P().room,1).find(o=>o.f.k==='balda'); invSel='fu_'+k; roomClick(760+o.x+(j-1)*46,o.y); }", [k, j])
            await pg.evaluate("()=>{ const R=P().room; R.wl.forEach((k,i)=>{ if(k==='fu_marco') R.wp[i].d={t:'tela',c:P().fabrics[0].cells.join(''),w:P().fabrics[0].w}; }); }")
            t1 = await pg.evaluate(CUENTA)
            if t1 != t0: print(t0, '\n', t1); mal.append('al poner cosas en la pared se pierde o se duplica algo')
            if await pg.evaluate("()=>[-1,0,1].some(q=>{ const L=cvPared(P().room,q); return L.some((a,i)=>L.some((b,j)=>{ const A=cvTam(a.k),B=cvTam(b.k); return j>i&&Math.abs(a.x-b.x)<(A[0]+B[0])/2-8&&Math.abs(a.y-b.y)<(A[1]+B[1])/2-8; })); })"): mal.append('dos cosas de la pared se pisan')
            for q in (0, 1, -1): await pg.evaluate("q=>{ invSel=null; $('#dlg').classList.remove('on'); roomAndar(450+q*900,560); }", q); await pg.wait_for_timeout(5500); await foto(f'pared{q}')
            # muebles en los tramos nuevos: se ponen, cuentan y la vista sigue a la niña
            await pg.evaluate("()=>{ const p=P(); for(const k of ['silla','sofa','alf_r','osito']) p.inv['fu_'+k]=(p.inv['fu_'+k]||0)+1; }"); t0 = await pg.evaluate(CUENTA)
            for k, x, y in [('silla', -400, 500), ('sofa', 1300, 440), ('alf_r', 1200, 560), ('osito', 1270, 410)]: await pg.evaluate("([k,x,y])=>{ invSel='fu_'+k; roomClick(x,y); }", [k, x, y])
            r = await pg.evaluate("()=>{ const R=P().room; return [R.z&&R.z[-1]&&R.z[-1].suelo.filter(Boolean).map(o=>o.k).join(),R.z&&R.z[1]&&JSON.stringify(R.z[1].suelo.filter(Boolean)),R.z[1].alf.filter(Boolean).join(),casaTiene(R,'fu_alf_r')]; }"); print(r)
            if r[0] != 'fu_silla' or 'fu_sofa' not in (r[1] or '') or 'osito' not in r[1] or r[2] != 'fu_alf_r' or not r[3] or await pg.evaluate(CUENTA) != t0: mal.append('los muebles de los tramos nuevos no quedan bien: ' + str(r))
            await pg.evaluate("()=>{ invSel=null; roomAndar(1250,570); }"); await pg.wait_for_timeout(6500); r = await pg.evaluate("[Math.round(GD.camX),Math.round(roomAndador().x),GD.roomVW]"); await foto('derecha')
            if r[1] != 1250 or r[0] < 600: mal.append('la vista no sigue a la niña: ' + str(r))
            # guardar y volver a abrir
            await pg.evaluate("()=>{ writeDB(); }"); a = await pg.evaluate("JSON.stringify([P().room.wl,P().room.wp,P().room.z])"); await pg.evaluate("()=>{ load(); }"); await pg.evaluate("i=>{ DB.cur=i; openHouse(i); }", nina)
            if await pg.evaluate("JSON.stringify([P().room.wl,P().room.wp,P().room.z])") != a: mal.append('al guardar y abrir cambia la pared')
            # mover y quitar: todo vuelve a la cesta
            await pg.evaluate("""()=>{ const p=P(), R=p.room; for(let v=0;v<80;v++){ GD.mover=true; invSel=null; let o=null; for(const q of [-1,0,1]){ const L=cvPared(R,q); if(L.length){ o=[q,L[0]]; break; } } if(o){ const w=o[1]; cvFlecha=()=>null; roomGente().forEach(a=>{ a.x=a.tx=20; }); const g=suToca; suToca=()=>null; roomClick(w.x+o[0]*760,w.y-(w.f.k==='balda'?6:0)); suToca=g; continue; } break; } GD.mover=false; invSel=null; }""")
            if await pg.evaluate(CUENTA) != t0: mal.append('al quitar cosas de la pared se pierde o se duplica algo')
            if await pg.evaluate("(P().room.wl||[]).filter(Boolean).length"): mal.append('quedan cosas sin quitar')
            # usar cada cosa del suelo: nada desaparece
            await pg.evaluate(PREP, nina); await pg.wait_for_timeout(500); await di(); usos = []
            for k in ['estante', 'piano', 'tocadiscos', 'lampara', 'cama', 'sofa', 'silla', 'mesa', 'caballete', 'pecera']:
                await pg.evaluate("k=>{ if(curScreen!=='house') openHouse(DB.cur); const R=P().room, i=R.suelo.findIndex(o=>o&&o.k==='fu_'+k), w=suW('fu_'+k), s=suCentro(Math.floor(i/10),i%10,w); void cvUsaSuelo(P(),R,{i,o:R.suelo[i],x:s.x,y:s.y,s:s.s,top:-1},true,s.x+5); }", k)
                await pg.wait_for_timeout(3200 if k in ('cama', 'sofa', 'silla') else 700); await foto('uso-' + k); r = await pg.evaluate("[curScreen,$('#dlg').classList.contains('on'),(roomAndador().usa||{}).t||'']"); usos.append(k + ':' + ('/'.join(map(str, r)))); await di(); await pg.evaluate("()=>{ $('#dlg').classList.remove('on'); show('house'); houseView='room'; openHouse(DB.cur); }")
            print(['Berta', 'Cintia'][nina], usos)
            if not any(u.startswith('cama') and u.endswith('cama') for u in usos): mal.append('no se duerme en la cama')
            if not any(u.startswith('sofa') and u.endswith('sienta') for u in usos): mal.append('no se sienta en el sofá')
            if await pg.evaluate("P().room.suelo.filter(Boolean).length") != 10: mal.append('al usar un mueble desaparece')
            # preguntas de las visitas: la buena está, sin repetir, y las cuentas salen
            r = await pg.evaluate("()=>{ const m=[]; for(let i=0;i<300;i++){ const [t,b,O,x]=cvPregunta(P()); if(O.length!==3||new Set(O).size!==3||!O.includes(b)||O.some(n=>n<0)) m.push(t+' '+O); } return [...new Set(m)].slice(0,5); }"); mal += ['pregunta: ' + x for x in r]
            await pg.evaluate("()=>{ CV._v=cvVisita; cvVisita=()=>'bruno'; renderHouse(); }"); await pg.wait_for_timeout(1500); await foto('visita'); await pg.evaluate("()=>{ void cvHabla(P()); }"); await pg.wait_for_timeout(500); await foto('visita2'); await di(); await pg.wait_for_timeout(300); await foto('visita3'); await di(0); await di(); await di()
            if not await pg.evaluate("(cvLee(P()).lib||[]).length"): mal.append('la visita no firma')
            await pg.evaluate("()=>{ $('#dlg').classList.remove('on'); void cvReloj(P(),true); }"); await pg.wait_for_timeout(400); await foto('reloj'); await di()
            r = await pg.evaluate("()=>[0,15,65,95,275,435,700,719].map(cvHora).join(' | ')"); print(r)
            # de visita y en el paseo del alcalde: usar no cambia la partida
            r = await pg.evaluate("""async i=>{ const f=()=>JSON.stringify(DB.profiles), q=[]; const prueba=n=>{ const s=f(), p=GD.p, R=roomOf(p); { for(let x=-740;x<1640;x+=45) for(let y=30;y<590;y+=45){ GD.mover=GD.girar=false; roomClick(x,y); $('#dlg').classList.remove('on'); if(curScreen!=='house') show('house'); } } if(f()!==s) q.push(n); };
              DB.cur=i?0:1; houseView='room'; openHouse(i); await new Promise(r=>setTimeout(r,200)); prueba('de visita en casa de la hermana cambia la partida'); DB.cur=i; VISIT={from:0}; openHouse(i); await new Promise(r=>setTimeout(r,200)); prueba('el paseo del alcalde cambia la partida'); VISIT=null; return q; }""", nina); mal += r
            mal += await pg.evaluate('(DB.errores||[]).map(e=>e.msg+" "+e.donde)'); await c.close()
        await b.close()
    mal += err; print('✅ Casa viva: todo bien' if not mal else '❌ ' + '\n❌ '.join(dict.fromkeys(map(str, mal)))); sys.exit(1 if mal else 0)
asyncio.run(main())
