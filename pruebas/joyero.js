/* Revisor de las recetas del joyero: cada pista tiene una sola solución, los colores suman lo que dice la pista y los encargos salen bien. Se ejecuta dentro del juego (pruebas/joyero.py). */
()=>{ const mal=[], di=t=>mal.push(t);
  const multi=(ks,n)=>n===0?[[]]:ks.flatMap((k,i)=>multi(ks.slice(i),n-1).map(r=>[k,...r])), COL=Object.keys(JY_COL);
  const cl=new Set(); [JY_GEMAS,JY_JOYAS,JY_LEG].forEach((L,v)=>L.forEach(x=>{ const k=v+jyClave(jyRec(x)); if(cl.has(k)) di('receta repetida: '+x.id); cl.add(k); jyRec(x).forEach(m=>{ if(!(v?JY_TODO[m]&&JY_TODO[m].v===v:JY_COL[m])) di(x.id+' pide algo que no existe: '+m); }); }));
  const nom={}; COL.forEach(k=>{ nom[JY_COL[k][0]]=k; nom[JY_COL[k][1]]=k; });
  // «Suma 7 cuentas azules, 1 blanca y 1 verde»: los números de la pista de Berta coinciden con la receta y no hay otra combinación de gemas que los cumpla
  JY_JOYAS.forEach(x=>{ const s=jySuma(x.r), m=[...x.t9.matchAll(/(\d+)(?: cuentas)? (roja|rojas|azul|azules|amarilla|amarillas|verde|verdes|blanca|blancas|lila|lilas|naranja|naranjas)\b/g)]; m.forEach(q=>{ if(s[nom[q[2]]]!==+q[1]) di(`${x.id}: la pista dice ${q[0]} y hay ${s[nom[q[2]]]}`); });
    const ig=multi(JY_GEMAS.map(g=>g.id),3).filter(c=>{ const t=jySuma(c); return COL.every(k=>(t[k]||0)===(s[k]||0)); }).filter(c=>x.id!=='peineta'||(c.includes('perla')&&new Set(c).size===2)); if(ig.length!==1) di(`${x.id}: ${ig.length} combinaciones con los mismos colores`); });
  // encargos: 400 de cada nivel
  let n=0; for(const g of [true,false]) for(let v=1;v<=5;v++) for(let i=0;i<400;i++){ const E=jyGenera(g,v); n++; const d=(g?6:9)+'/'+v+'/'+E.tipo;
    if(E.tipo==='hilo'){ if(E.M[E.falla]===E.S[E.falla]||E.M.filter((k,j)=>k!==E.S[j]).length!==1) di(d+': Hilo no tiene justo un fallo'); if(E.prog&&jyExp(E.prog).join()!==E.S.join()) di(d+': programa'); continue; }
    if(E.tipo==='frac'){ if(E.fr.reduce((s,q)=>s+q[1],0)!==12||E.fr.some(q=>q[1]%1)) di(d+': no suma 12'); // hay una colocación posible sin iguales seguidas
      const pon=(L,q)=>{ if(L.length===12) return L; const o=q.slice().sort((x,y)=>y[1]-x[1]); for(const c of o) if(c[1]&&(!E.sep||L[L.length-1]!==c[0])){ const r=pon([...L,c[0]],q.map(z=>z===c?[z[0],z[1]-1]:z)); if(r) return r; } return null; }; const L=pon([],E.fr.map(q=>q.slice(0,2))); if(!L||jyMal(E,L)!==-1) di(d+': sin solución'); if(jyMal(E,L.slice().fill(E.fr[0][0]))===-1) di(d+': acepta una mala'); continue; }
    if(jyMal(E,E.S)!==-1) di(d+': no acepta la buena'); if(E.S.some(k=>!E.pal.includes(k))) di(d+': falta un color en la paleta'); if(E.fija.every(Boolean)) di(d+': no hay nada que hacer'); if(E.tipo==='prog'&&jyExp(E.prog).join()!==E.S.join()) di(d+': programa'); if(new Set(E.S).size<2) di(d+': un solo color'); }
  return {n,mal:[...new Set(mal)].slice(0,20)}; }
