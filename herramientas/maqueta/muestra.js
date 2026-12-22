/* Pueblo de muestra: dos partidas inventadas con casi todo construido, y los botones para mirarlo. */
{
  if(!DB.profiles[0]||!DB.profiles[1]){
    const hace=(n,e,c,look,arb)=>{ const p=newProfile(n,e,c); Object.assign(p,{met:true,unlocked:3,xp:140,coins:320,bridge:200,look,lastWater:today()}); p.counters.encargos=60; p.mastery={telar:400,pan:300,bib:60}; p.days={last:today(),streak:3,best:6,count:20}; p.newsSeen=Date.now(); p.seenHelp={todo:true};
      p.obras.a={granja:275,glFuente:150}; p.paq.bulevar={elegida:'fuente',arb}; if(p.paq.huerto) p.paq.huerto.aviso=today(); else p.paq.huerto={aviso:today()};
      p.fabrics=[0,1,2].map(k=>({w:6,cells:Array.from({length:36},(_,i)=>Object.keys(COLORS)[(k+(k?Math.floor(i/6)*(k+1)+i%6*(k-1):i))%4])})); return p; };
    DB.profiles[0]=hace('Berta',9,'#4a8fdc',{hair:'#6b4226',style:'coletas',skin:'#ffdcc0'},[{h:'h7',k:'bv_jacaranda',rg:60,f:'2027-02-10',t:1},{h:'h9',k:'L1',rg:70,f:'2027-02-10',t:2},{h:'h4',k:'bv_magnolio',rg:45,f:'2027-02-10',t:3}]);
    DB.profiles[1]=hace('Cintia',6,'#e46fa8',{hair:'#e8b94a',style:'melena',skin:'#ffdcc0'},[{h:'h8',k:'L3',rg:70,f:'2027-02-10',t:4},{h:'h6',k:'M',rg:70,f:'2027-02-10',t:5},{h:'h11',k:'pl_🌴',rg:50,f:'2027-02-10',t:6}]);
    try{ // animales, jardín y bancales
      const an=[['vaca','h'],['oveja','h'],['gallina','h'],['pato','m']], an2=[['burro','m'],['conejo','h'],['cerdo','h'],['gallina','m']];
      DB.profiles.forEach((p,i)=>{ const G=gcIni(p); (i?an2:an).forEach(([k,s],j)=>G.an.push({id:'m'+i+j,k,s,n:k,v:j%2,dc:60,pts:50,ult:today(),desde:today(),comp:1}));
        G.perro={n:'Lana',s:'h',raza:i?'corgi':'collie',dc:30,pts:60,ult:today()}; [['pl_🌳',70],['L1',60],['pl_🌷',4],['pl_🌻',4],['pl_🌹',4],['pl_🌷',4],['L3',50],['sh_noria',0],['sh_tiovivo',0],['sh_banco',0],['sh_fuente',0],['sh_seta',0],['pl_lavanda',4],['pl_dalia',4],['pl_nomeolvides',4],['pl_🌵',6]].forEach(([k,rg],j)=>{ if(jdPonCerca) jdPonCerca(p,k.startsWith('sh_')?{k}:{k,rg,g:4,need:4},[1,1,4,4,4,2,5,2,6,3,7,5,7,7,6,3][j],[2,8,3,6,9,12,1,12,12,5,2,7,8,10,9,10][j]%JD.C); });
        const H=huIni(p), cs=Object.keys(HU_CULT); H.cel.forEach((x,j)=>{ if(j%7!==3) H.cel[j]={c:cs[(j%H.W+i)%cs.length],ag:j<H.W*2?6:1,ur:'2027-02-09'}; }); });
    }catch(e){ console.error('muestra: '+e.message); }
    DB.cur=0; DB.dayMode='dia'; saveQuiet();
  }
  try{ // corral completo para verlo todo por dentro (solo en esta muestra)
    DB.profiles.forEach((p,i)=>{ const G=gcIni(p); if(G.muestra2) return; G.muestra2=1; G.vista=today(); for(const k in GJ_INST) p.obras.a[GJ_INST[k].id]=GJ_INST[k].p; G.logros={espanta:1,cartel:1,nido:1,veleta:1,campana:1,estatua:1}; if(G.perro) G.perro.acc=i?{t:['panC','flor'],cuello:'panC',cabeza:'flor'}:{t:['panR','lana','manta'],cuello:'panR',cabeza:'lana'}; });
    const o=DB.profiles[0].jardin.cel.find(o=>o&&plTipo(o.k)==='arbol'); if(o&&!(o.en&&o.en.some(Boolean))) o.en=['sh_columpio','sh_farolillo']; saveQuiet();
  }catch(e){ console.error('muestra: '+e.message); }
  try{ DB.profiles.forEach((p,i)=>{ const R=roomOf(p); if(p.muestra3) return; p.muestra3=1; ['silla','mesa','cama','sofa','lampara','planta','osito','lanas','muneca','estante','caballete','pecera','piano',i?'alf_m':'alf_r'].forEach((k,j)=>casaPonCerca(R,'fu_'+k,j%4,(j*3)%9)); R.wl=['fu_pizarra','fu_cuadro','fu_guirnalda','fu_mapa','fu_reloj',i?'fu_estrella':'fu_espejo']; R.pat=i?'flores':'liso'; R.wall=i?'#fde2e4':'#e2ecfb'; for(const w of WALLPATS) R.owned[w.k]=1; for(const w of FLOORS) R.owned[w.k]=1; p.obras.vistos={lia:[],rufo:[]}; }); saveQuiet(); }catch(e){ console.error('muestra: '+e.message); }
  const d=document.createElement('div'); d.id='mqbar'; d.innerHTML='<button data-a="abre">🎛️</button><span></span>';
  const st=document.createElement('style'); st.textContent=`#mqbar{position:fixed;left:10px;bottom:74px;z-index:60;display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100vw - 20px);font:700 15px 'Baloo 2',sans-serif;align-items:center}#mqbar span{display:none;gap:6px;flex-wrap:wrap;align-items:center;background:rgba(255,250,241,.94);border-radius:18px;padding:6px 8px}#mqbar.on span{display:flex}
#mqbar button{font:inherit;min-height:44px;min-width:44px;padding:4px 12px;border:0;border-radius:14px;background:#fff3d6;color:#5a3d22}#mqbar button.sel{background:#5a3d22;color:#fff}#mqbar b{padding:0 8px}`; document.head.append(st); document.body.append(d);
  const sp=d.querySelector('span'), va=(x,y)=>{ player.x=player.tx=x; player.y=player.ty=y; player.path=[]; player.act=null; cam.ok=false; if(curScreen!=='village') show('village'); };
  const B=[['Berta',()=>{ DB.cur=0; setupNPCs(); updateHUD(); },()=>DB.cur===0],['Cintia',()=>{ DB.cur=1; setupNPCs(); updateHUD(); },()=>DB.cur===1],['☀️',()=>{ DB.dayMode='dia'; },()=>DB.dayMode==='dia'],['🌙',()=>{ DB.dayMode='noche'; },()=>DB.dayMode==='noche'],
    ...Object.keys(MQ_HONDO).map(k=>['Prof. '+MQ_HONDO[k][1].toLowerCase().replace('sin efecto','no'),()=>{ DB.hondo=k; },()=>mqHondo()===k]),
    ['Plaza',()=>va(1200,940)],['Casas',()=>va(540,900)],['Bulevar',()=>va(1330,1950)],['Granja',()=>va(1330,-44)],['Huerto',()=>va(2480,810)],['Almendro',()=>va(2100,1110)],['🏡 Jardín',()=>{ houseView='garden'; openHouse(DB.cur); }],['🐄 Corral',()=>openCorral(P())],['🛋️ Casa',()=>{ houseView='room'; openHouse(DB.cur); }],['🏪 Tienda',()=>openShop()],['🥐 Panadería',()=>openBakery()],['🦉 Biblioteca',()=>openLibrary()],['🧶 Telar',()=>openWorkshop()],['🏗️ Taller',()=>openTaller()],['🥕 Huerto',()=>openHuerto()],['🐑 Pastoreo',()=>{ const R=RB_TEMAS.pastoreo.genera({modo:'girar',nivel:4},'m'+Date.now()); R.perro={raza:DB.cur?'corgi':'collie',e:2,collar:P().color,n:'Lana',acc:gjPerroAcc(gjPerro(P()))}; openRobot(R,{catalog:true,volver:()=>show('village')}); }]];
  B.forEach(([t,f,s])=>{ const b=document.createElement('button'); b.textContent=t; b.onclick=()=>{ f(); nightCache.t=0; saveQuiet(); pinta(); }; b._s=s; sp.append(b); }); const fps=document.createElement('b'); sp.append(fps);
  const pinta=()=>sp.querySelectorAll('button').forEach(b=>b.classList.toggle('sel',!!(b._s&&b._s()))); pinta(); d.firstChild.onclick=()=>d.classList.toggle('on');
  let n=0,t0=performance.now(); const cuenta=t=>{ n++; if(t-t0>1000){ fps.textContent=Math.round(n*1000/(t-t0))+' img/s'; n=0; t0=t; } requestAnimationFrame(cuenta); }; requestAnimationFrame(cuenta);
  setInterval(()=>{ d.style.display=curScreen==='village'&&!VISIT&&!document.querySelector('#dlg.on')?'flex':'none'; },300);
  if(!P()) DB.cur=0; show('village');
}
