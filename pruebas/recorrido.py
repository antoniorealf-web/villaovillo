"""Recorrido completo: abre todas las pantallas con el pueblo en marcha y falla si hay algún error.

Uso:  python3 pruebas/recorrido.py [ruta a index.html]  (también prueba &noche y la Navidad, de día y de noche)
"""
import asyncio, os, sys
from playwright.async_api import async_playwright
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PASOS = [
 "DB.profiles[0]=newProfile('Berta',9,'#4a8fdc'); DB.profiles[1]=newProfile('Cintia',6,'#e4574f'); DB.profiles.forEach(p=>{p.met=true;p.code='1111';}); saveQuiet(); show('profiles'); renderProfiles()",
 "enterGame(0)", "player.tx=900; player.ty=700; player.moving=true", "openWorkshop()", "openPuzzle(ENC[0])",
 "openBakery()", "openLibrary()", "openShop()", "openHouse(DB.cur)", "openNews()",
 "P().coins=2000; P().days.count=20; P().inv.fu_pecera=1; openAqua(P())", "openBoardView(DB.profiles[0])",
 "renderBoard(); show('board')", "boardCards().forEach(c=>{ openPaper(c); closePaper(); }); openPaper(boardCards()[0])", "closePaper()", "renderAlcalde(); show('alcalde')", "openFicha(DB.profiles[0])", "startVisit(1)", "endVisit()",
 "renderCatalog(); show('catalog')", "show('village')",
 "if(typeof openArbolNav==='function'&&paqActivo(NAV)){ P().coins=500; void openArbolNav(); }", "if(typeof navPoner==='function'&&paqActivo(NAV)) void navPoner(NAV_ADORNOS[0])", "show('village')",
 "if(typeof NAV!=='undefined'&&paqActivo(NAV)){ openShop(); shopTab='navidad'; renderShop(); document.querySelectorAll('#shopgrid button.btn.green').forEach(b=>{ if(!b.disabled) b.click(); }); }",
 "if(typeof NAV!=='undefined'&&paqActivo(NAV)){ const p=P(), R=roomOf(p); FURN.filter(f=>f.paq&&p.inv['fu_'+f.k]).forEach((f,i)=>{ if(f.z==='wall') R.wl[i%6]='fu_'+f.k; else casaPon(p,'fu_'+f.k); }); houseView='room'; openHouse(DB.cur); }", "show('village')",
 "if(typeof openBelen==='function'&&paqActivo(NAV)){ const p=P(); p.coins=500; openBelen(p,'pueblo'); BL_GRUPOS.forEach(([g])=>{ BL.tab=g; blPanel(); }); const b=blDatos(p); BL_PIEZAS.forEach(x=>{ b.own[x.id]=1; b.esc.push({i:x.id,x:450,y:400}); }); BL.sel=0; blHerramientas(); b.foto=today(); }",
 "if(typeof openBelen==='function'&&paqActivo(NAV)&&DB.profiles[1]) openBelen(DB.profiles[1]===P()?DB.profiles[0]:DB.profiles[1],'pueblo')", "openBoard()", "show('village')",
 "void openTaller()", "if(typeof obAporta==='function'&&OBRAS[0]&&obraAhora(OBRAS[0])){ P().coins=600; void obAporta(OBRAS[0],50); }", "void obComenta('lia')", "void obComenta('rufo')", "void obCharla(OB_TXT.como,P())", "show('village')",
 "if(typeof blMejora==='function'&&paqActivo(NAV)){ const p=P(); p.coins=1000; openBelen(p,'pueblo'); const b=blDatos(p); BL_LUZ.forEach(x=>b.luz[x.id]=1); BL_ANIM.forEach(x=>b.anim[x.id]=1); void blMejora('amp',BL_AMP[0]); }", "if(typeof blFlechas==='function'&&curScreen==='belen'){ document.getElementById('bl-izq').click(); blPanel(); }", "show('village')",
 "if(typeof openAdviento==='function'&&paqActivo(NAV)){ const p=P(); logAct(p,'t',1,1,'seq'); logAct(p,'b',1,1,'x'); logAct(p,'p',1,1); void openAdviento(p); }", "if(typeof advAbrir==='function'&&paqActivo(NAV)) void advAbrir(P(),advPendiente(P())||1)",
 "if(typeof openCartaReyes==='function'&&paqActivo(NAV)) void openCartaReyes()", "show('village')",
 "if(typeof chHoy==='function'&&chHoy()) void chEncontrado()", "if(typeof CH_SITIOS!=='undefined'&&paqActivo(NAV)){ const p=P(); chD(p).dias['2026-12-02']=1; void chDespedida(p); }", "show('village')",
 "if(typeof navTurnoNavidad==='function'&&paqActivo(NAV)){ openBakery(); navTurnoNavidad(); }", "show('village')",
 "if(typeof navEntregas==='function'&&paqActivo(NAV)){ NAV.ordenes.premio(P(),NAV_PREMIOS[0]); NAV.ordenes.reyes(P(),{r:'nav_bici',b:10,m:'hola'}); renderAlcalde(); }",
 "if(typeof openCorral==='function'){ const p=P(); p.obras=p.obras||{a:{}}; p.obras.a=p.obras.a||{}; p.obras.a.granja=550; p.coins=500; openCorral(p); gcIni(p).an.push({id:'r1',k:'vaca',s:'h',n:'Lola',v:0,dc:30,pts:60,ult:null,desde:today(),comp:1},{id:'r2',k:'gallina',s:'m',n:'Kiko',v:0,dc:3,pts:5,ult:null,desde:today(),comp:1}); void gcTienda(); }", "if(typeof gcFicha==='function'&&curScreen==='corral') void gcFicha(P().paq.granja.an[0])", "if(typeof gcBebedero==='function'&&curScreen==='corral'){ huIni(P()).cesta={col:2}; gcBebedero(); void gcComer(P().paq.granja.an[0]); }", "if(typeof gcAcariciar==='function'&&curScreen==='corral') void gcAcariciar(P().paq.granja.an[1])", "if(typeof openAlbum==='function'&&curScreen==='corral'){ gjAlbAbre(gcIni(P()),'vaca',2); void gjAlbEspecie(P(),'vaca',true,1); }", "if(typeof gjAlbPreguntas==='function'&&curScreen==='corral') void gjAlbPreguntas(P(),'vaca',2)", "if(typeof gjHacerEncargo==='function'&&curScreen==='corral') void gjHacerEncargo()", "if(typeof openLibreta==='function'&&curScreen==='corral') void openLibreta(P())", "if(typeof gjVender==='function'&&curScreen==='corral'){ const p=P(); p.obras.a.gjEstanque=120; p.obras.a.gjComedero=90; p.obras.a.gjEstablo=180; huIni(p).cesta={col:3}; gcIni(p).espera={gallina:{f:today(),madre:'r2'}}; openCorral(p); void gjComidaTodos(); }", "if(typeof gjVender==='function'&&curScreen==='corral') void gjVender()", "if(typeof gjNacimientos==='function'&&curScreen==='corral') void gjNacimientos(P())", "if(typeof openTaller==='function') openTaller()", "if(typeof gjVerNivel==='function'&&P()){ void gjVerNivel(P()); }", "if(typeof gjPerroFicha==='function'&&P()){ const p=P(); p.obras.a.gjCaseta=150; gcIni(p).perro={n:'Rayo',s:'m',raza:gjPerroRazaDe(p),dc:12,pts:30,ult:null,desde:today(),past:{}}; openCorral(p); void gjPerroFicha(); }", "if(typeof gjPerroTruco==='function'&&curScreen==='corral'){ gjPerroTira(); void gjPerroTruco(); }", "if(typeof gjPerroArmario==='function'&&curScreen==='corral'){ void gjPerroArmario(); }", "if(typeof gjMonta==='function'&&P()){ const p=P(), G=gcIni(p); p.obras.a.gjEstablo=180; G.an.push({id:'cabR',k:'caballo',s:'h',n:'Brisa',dc:40,pts:72,ult:today(),desde:today()}); G.encN=20; G.logros={espanta:today(),cartel:today(),nido:today(),veleta:today(),campana:today(),estatua:today()}; openCorral(p); setTimeout(()=>{ try{ gjMonta(G.an.find(a=>a.id==='cabR')); GC.yo.tx=GC.W*0.3; }catch(e){} },300); }", "if(typeof gjVerNivel==='function'&&curScreen==='corral'){ void gjVerNivel(P()); }", "if(typeof gjPaseoCambia==='function'&&gjPerro(P())){ const d=P().paq.granja.perro; d.acc={t:['capa','gorra','panR'],lomo:'capa',cabeza:'gorra',cuello:'panR'}; d.pasea=true; show('village'); }", "if(typeof gjPastoreo==='function'&&gjPerro(P())) gjPastoreo(P(),false)", "if(curScreen==='robot'){ RBZ.prog=rbClona(RBZ.R.sol); rbRender(); rbEjecuta(false); }", "if(typeof GJ_DEF!=='undefined'&&GJ_DEF.alcalde){ renderAlcalde(); show('alcalde'); buildReport(); openCorral(P(),{alcalde:1}); }", "if(curScreen==='corral') $('#gc-back').click()", "if(typeof openCorral==='function'&&DB.profiles[1]) openCorral(DB.profiles[1]===P()?DB.profiles[0]:DB.profiles[1],{visita:1})", "show('village')",
 "if(typeof ADV_REGALOS!=='undefined'&&paqActivo(NAV)){ const p=P(); for(let d=1;d<=24;d++) ADV_REGALOS[d](p); const R=roomOf(p); R.wl[2]='fu_nav_adviento'; R.pat='nav_papel'; casaPon(p,'fu_nav_alfombra'); casaPon(p,'fu_nav_musica'); houseView='room'; openHouse(DB.cur); }", "show('village')",
 "if(typeof cqListo==='function'&&location.search.includes('quiosco')){ const p=P(); DB.paqForce={'otra-orilla':true}; bvD(p).elegida='quiosco'; p.obras=p.obras||{a:{}}; p.obras.a=p.obras.a||{}; p.obras.a.glQuiosco=400; void openQuiosco(); }", "if(curScreen==='quiosco'){ cqToque(0,0); cqToque(4,1); cqToque(2,2); cqToque(0,3); cqEscucha(); }", "if(curScreen==='quiosco') void cqParaDomingo(CQ.s)", "if(curScreen==='quiosco'){ CQ.vista='lista'; cqPinta(); }", "if(curScreen==='quiosco') cqSale(); show('village'); if(location.search.includes('quiosco')){ player.x=player.tx=BV.glorieta.x+140; player.y=player.ty=BV.glorieta.y+90; }", "show('village')",
 "if(typeof openCafe==='function'&&cfActiva()&&cfLista()) openCafe()", "if(curScreen==='cafe') cfPinta(P(),document.createElement('div'))", "show('village')",
 "if(typeof openLab==='function'&&labActivo()){ setupNPCs(); openLab(); }", "if(curScreen==='lab') LAB_EQ.forEach(k=>void labHabla(k))", "if(curScreen==='lab') Object.values(LAB_COSA).forEach(o=>labToca((o.z[0]+o.z[2])/2,(o.z[1]+o.z[3])/2))", "show('village')",
]
from servidor import sirve
async def main(path):
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        fallos = 0; url = sirve(path) if '--sin-imagenes' not in sys.argv else 'file://' + os.path.abspath(path)
        for extra in ['', '&noche', '&fecha=2026-12-10', '&fecha=2026-12-10&noche', '&fecha=2027-01-10', '&fecha=2027-01-10&noche', '&fecha=2027-02-10&lab', '&fecha=2027-02-10&lab&noche', '&fecha=2027-01-24&quiosco']:  # también en Navidad y con el pueblo ampliado
            pg = await b.new_page(viewport={'width': 1180, 'height': 820})
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('**/*googleapis*/**', lambda r: r.abort())
            await pg.goto(url + '?prueba' + extra); await pg.wait_for_function("typeof MQ==='undefined'||MQ.lista||MQ.falla")
            await pg.evaluate("()=>{ window.__auto=setInterval(()=>{ const b=document.querySelectorAll('#dlg.on .dlgbtns button'); if(b.length) b[b.length-1].click(); },60); }")
            for js in PASOS:
                try:
                    await pg.evaluate('()=>{ ' + js + '; return 0; }')
                except Exception as e:
                    errs.append(f'{js}: {e}')
                await pg.wait_for_timeout(450)
            await pg.screenshot(path='/tmp/recorrido' + extra.replace('&', '_') + '.png')
            print((extra or 'día') + ':', 'sin errores' if not errs else errs)
            fallos += len(errs)
            await pg.close()
        await b.close()
        sys.exit(1 if fallos else 0)
asyncio.run(main(next((a for a in sys.argv[1:] if not a.startswith('--')), '') or os.path.join(RAIZ, 'index.html')))
