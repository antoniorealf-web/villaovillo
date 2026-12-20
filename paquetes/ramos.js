"use strict";
/* =========================================================
   PAQUETE: ENCARGOS DE RAMOS 💐 (desde el 20 dic 2026; reglas en «Reglas vigentes» de las Instrucciones vivas)
   ---------------------------------------------------------
   Cada 3 días un vecino escribe a la niña pidiendo un ramo con condiciones (cuántas flores, de qué clase,
   de qué color, el doble, ninguna…). La carta sale en su buzón (enchufe 'buzon') y en el jardín hay un botón
   (enchufe 'jardin'). Ella corta flores crecidas de su jardín para hacer el ramo: así deja sitio para plantar.
   Los ramos de Hilo (1 de cada 3, si Hilo ya vive en el pueblo): Hilo lo ha preparado y ella revisa si cumple
   y qué falla; después lo arregla.
   Premio: 3 botones a la primera (1 si no) y 1 de maestría de Biblioteca a la primera. En el ramo 1, 4, 7…
   una semilla de una flor nueva (FLOR_NUEVA, en js/zonas/casa/jardin-flores.js), en orden; con todas, una al azar.
   Al cortar una flor nueva, deja su semilla en la cesta (no se pierde).
   Niveles 1-5 por niña (grupo 6 empieza en 1 y grupo 9 en 2): sube con 3 ramos perfectos seguidos y baja con
   2 seguidos de 2 fallos o más. Papá lo cambia (orden 'paq' {id:'ramos', campo:'niv'}).
   Datos de cada niña en paqDatosNina(p,'ramos') = RM:
     niv, run (perfectos seguidos), mal (malos seguidos), n (ramos hechos), sem (semillas dadas),
     enc: {f, v, mot, niv, conds, S, hilo:{sel, falla}|null, rev, int, hecho} (el encargo actual; hecho = día de entrega),
     ult: {v, f, cols} (último ramo entregado: el vecino lo lleva en la mano 3 días), hist: [{f, v, niv, int, rev, hilo}] (40 últimos).
   Las condiciones se guardan como datos ({c, a, b, n, op}) y se comprueban con rmCumple.
   ========================================================= */
const RM_ID='ramos';
const RM_CADA=3;          // días entre encargos
const RM_SEM_CADA=3;      // semilla en el ramo 1, 4, 7…
paquete({ id:RM_ID, nombre:'Encargos de ramos', emoji:'💐', cuando:'siempre',
  info(){ return 'Un ramo cada '+RM_CADA+' días; semilla de flor nueva en los ramos 1, 4, 7…'; } });
const RM_DEF=PAQUETES.find(d=>d.id===RM_ID);

/* ---------- nombres de las flores ---------- */
const RM_NOM={'pl_🌷':['tulipán','tulipanes','m'],'pl_🌼':['margarita','margaritas','f'],'pl_🌻':['girasol','girasoles','m'],'pl_🌹':['rosa','rosas','f'],
  'pl_🌺':['hibisco','hibiscos','m'],'pl_🌸':['flor de cerezo','flores de cerezo','f'],'pl_lavanda':['ramita de lavanda','ramitas de lavanda','f'],
  'pl_amapola':['amapola','amapolas','f'],'pl_nomeolvides':['nomeolvides','nomeolvides','m'],'pl_narciso':['narciso','narcisos','m'],'pl_dalia':['dalia','dalias','f'],
  'pl_luna':['flor de luna','flores de luna','f'],'pl_arcoiris':['rosa arcoíris','rosas arcoíris','f']};
function rmEsRamo(k){ return !!RM_NOM[k]; }
function rmUno(k){ return RM_NOM[k][2]==='m'?'un':'una'; }
function rmNum(k,n){ return n===1?rmUno(k)+' '+RM_NOM[k][0]:n+' '+RM_NOM[k][1]; }
function rmCol(k){ return FLOR_COLOR[k]; }
function rmNumCol(c,n){ return n===1?'una flor '+COLOR_N[c][0]:n+' flores '+COLOR_N[c][1]; }
function rmLos(k){ return RM_NOM[k][2]==='m'?'los':'las'; } // «los girasoles», «las margaritas»
function rmLista(ks){ const t=ks.map(k=>RM_NOM[k][1]); return t.length<2?t.join(''):t.slice(0,-1).join(', ')+' y '+t[t.length-1]; }

/* ---------- datos ---------- */
function rmDatos(p){ const R=paqDatosNina(p,RM_ID); if(R.niv==null) R.niv=p.age<=7?1:2; R.run=R.run||0; R.mal=R.mal||0; R.n=R.n||0; R.sem=R.sem||0; R.hist=R.hist||[]; return R; }
function rmLee(p){ return (p&&p.paq&&p.paq[RM_ID])||{}; }
function rmG6(p){ return p.age<=7; }
/* flores crecidas de su jardín que pueden ir en un ramo: {clave: cuántas} */
function rmDispo(p){ const A={}; jdPlantas(p).forEach(o=>{ const k=jdK(o.k); if(rmEsRamo(k)&&plTipo(k)==='flor'&&plCrecida(o)) A[k]=(A[k]||0)+1; }); return A; }
function rmTotal(S){ return Object.values(S).reduce((a,b)=>a+b,0); }
function rmMinimo(p){ return rmG6(p)?3:4; }

/* ---------- condiciones ---------- */
function rmCuentaCol(S,c){ let n=0; for(const k in S) if(rmCol(k)===c) n+=S[k]; return n; }
function rmCumple(d,S){ const n=k=>S[k]||0, tot=rmTotal(S);
  switch(d.c){
    case 'tipo': return d.op==='0'?n(d.a)===0:d.op==='>='?n(d.a)>=d.n:n(d.a)===d.n;
    case 'color': { const v=rmCuentaCol(S,d.a); return d.op==='0'?v===0:d.op==='>='?v>=d.n:v===d.n; }
    case 'total': return tot===d.n;
    case 'solo': return Object.keys(S).every(k=>!S[k]||d.a.includes(k));
    case 'doble': return n(d.b)>0&&n(d.a)===2*n(d.b);
    case 'igual': return n(d.a)>0&&n(d.a)===n(d.b);
    case 'mas': return n(d.b)>0&&n(d.a)>n(d.b);
    case 'mas1': return n(d.a)===n(d.b)+1;
    case 'colmas': return rmCuentaCol(S,d.a)===rmCuentaCol(S,d.b)+d.n&&rmCuentaCol(S,d.b)>0;
    case 'mitad': return tot>0&&rmCuentaCol(S,d.a)*2===tot;
    case 'colores': return new Set(Object.keys(S).filter(k=>S[k]).map(rmCol)).size===d.n;
    case 'max': return Object.values(S).every(v=>v<=d.n);
  } return false; }
function rmTexto(d){
  switch(d.c){
    case 'tipo': return d.op==='0'?(RM_NOM[d.a][2]==='m'?'Ningún ':'Ninguna ')+RM_NOM[d.a][0]+'.':(d.op==='>='?'Al menos ':'')+rmNum(d.a,d.n).replace(/^./,x=>d.op==='>='?x:x.toUpperCase())+'.';
    case 'color': return d.op==='0'?'Ninguna flor '+COLOR_N[d.a][0]+'.':(d.op==='>='?'Al menos ':'')+(d.op==='>='?rmNumCol(d.a,d.n):rmNumCol(d.a,d.n).replace(/^./,x=>x.toUpperCase()))+'.';
    case 'total': return 'En total, '+d.n+' flores.';
    case 'solo': return 'Solo '+rmLista(d.a)+'; nada más.';
    case 'doble': return 'El doble de '+RM_NOM[d.a][1]+' que de '+RM_NOM[d.b][1]+'.';
    case 'igual': return 'El mismo número de '+RM_NOM[d.a][1]+' que de '+RM_NOM[d.b][1]+'.';
    case 'mas': return 'Más '+RM_NOM[d.a][1]+' que '+RM_NOM[d.b][1]+'.';
    case 'mas1': return (RM_NOM[d.a][2]==='m'?'Un ':'Una ')+RM_NOM[d.a][0]+' más que '+RM_NOM[d.b][1]+'.';
    case 'colmas': return d.n+' flores '+COLOR_N[d.a][1]+' más que '+COLOR_N[d.b][1]+'.';
    case 'mitad': return 'La mitad de las flores tienen que ser '+COLOR_N[d.a][1]+'.';
    case 'colores': return 'Flores de '+d.n+' colores distintos.';
    case 'max': return 'Como mucho '+d.n+' flores de cada clase.';
  } return ''; }
function rmPista(d){
  switch(d.c){
    case 'tipo': return d.op==='0'?'Mira bien: no puede haber '+(RM_NOM[d.a][2]==='m'?'ningún ':'ninguna ')+RM_NOM[d.a][0]+'.':'Cuenta '+rmLos(d.a)+' '+RM_NOM[d.a][1]+' de tu ramo, de uno en uno.';
    case 'color': return d.op==='0'?'Busca si se te ha colado alguna flor '+COLOR_N[d.a][0]+'.':'Cuenta solo las flores '+COLOR_N[d.a][1]+', sean de la clase que sean.';
    case 'total': return 'Cuenta todas las flores del ramo, juntas.';
    case 'solo': return 'Mira si hay alguna flor que no te han pedido.';
    case 'doble': return 'El doble es dos veces: por cada '+RM_NOM[d.b][0]+', dos '+RM_NOM[d.a][1]+'.';
    case 'igual': return 'Cuenta los dos grupos: tienen que salir iguales.';
    case 'mas': return 'Compara los dos grupos: tiene que haber más '+RM_NOM[d.a][1]+'.';
    case 'mas1': return 'Cuenta '+rmLos(d.b)+' '+RM_NOM[d.b][1]+' y suma uno: así tienen que salir '+rmLos(d.a)+' '+RM_NOM[d.a][1]+'.';
    case 'colmas': return 'Cuenta las flores '+COLOR_N[d.b][1]+' y súmale '+d.n+': así tienen que salir las '+COLOR_N[d.a][1]+'.';
    case 'mitad': return 'La mitad es partir en dos partes iguales: cuenta todas y divide entre dos.';
    case 'colores': return 'Cuenta cuántos colores distintos hay, no cuántas flores.';
    case 'max': return 'Mira si alguna clase de flor se repite demasiado.';
  } return ''; }

/* ---------- generador ---------- */
function rmAzar(){ return Math.random(); }
function rmElige(a){ return a[Math.floor(rmAzar()*a.length)]; }
function rmRango(a,b){ return a+Math.floor(rmAzar()*(b-a+1)); }
function rmColDispo(A){ const C={}; for(const k in A){ const c=rmCol(k); C[c]=(C[c]||0)+A[k]; } return C; }
/* elige n flores de un color, de las clases que haya (para que el ramo de ejemplo sea posible) */
function rmTomaCol(A,usado,c,n){ const S={}; let falta=n; const ks=shuffle(Object.keys(A).filter(k=>rmCol(k)===c),rmAzar);
  for(const k of ks){ const libre=A[k]-(usado[k]||0); const t=Math.min(libre,falta); if(t>0){ S[k]=t; falta-=t; } if(!falta) break; }
  return falta?null:S; }
function rmSuma(...xs){ const S={}; xs.forEach(x=>{ for(const k in x) S[k]=(S[k]||0)+x[k]; }); return S; }
/* Cada plantilla recibe lo disponible y devuelve {conds, S} o null si no se puede con esas flores */
const RM_T6={
  1:[A=>{ const ks=Object.keys(A).filter(k=>A[k]>=2); if(!ks.length) return null; const a=rmElige(ks), n=rmRango(2,Math.min(3,A[a]));
      return {conds:[{c:'tipo',a,n},{c:'total',n}],S:{[a]:n}}; }],
  2:[A=>{ const ks=Object.keys(A); if(ks.length<2) return null; const [a,b]=shuffle(ks.slice(),rmAzar); const x=rmRango(1,Math.min(3,A[a])), y=rmRango(1,Math.min(2,A[b]));
      return {conds:[{c:'tipo',a,n:x},{c:'tipo',a:b,n:y},{c:'total',n:x+y}],S:{[a]:x,[b]:y}}; }],
  3:[A=>{ const C=rmColDispo(A), cs=Object.keys(C).filter(c=>c!=='arcoiris'&&C[c]>=2); if(!cs.length) return null; const c1=rmElige(cs), n1=rmRango(2,Math.min(3,C[c1]));
      const S1=rmTomaCol(A,{},c1,n1); if(!S1) return null; const otros=Object.keys(C).filter(c=>c!==c1&&c!=='arcoiris'&&C[c]>=1);
      if(otros.length&&rmAzar()<0.7){ const c2=rmElige(otros), n2=rmRango(1,Math.min(2,C[c2])), S2=rmTomaCol(A,S1,c2,n2); if(S2) return {conds:[{c:'color',a:c1,n:n1},{c:'color',a:c2,n:n2},{c:'total',n:n1+n2}],S:rmSuma(S1,S2)}; }
      return {conds:[{c:'color',a:c1,n:n1},{c:'total',n:n1}],S:S1}; }],
  4:[A=>{ const ks=Object.keys(A).filter(k=>A[k]>=2); if(ks.length<2) return null; const [a,b]=shuffle(ks.slice(),rmAzar); const n=rmRango(1,Math.min(2,A[a],A[b]));
      return {conds:[{c:'igual',a,b},{c:'solo',a:[a,b]},{c:'total',n:2*n}],S:{[a]:n,[b]:n}}; },
     A=>{ const C=rmColDispo(A), cs=Object.keys(C); if(cs.length<2) return null; const x=rmElige(cs); const resto={}; for(const k in A) if(rmCol(k)!==x) resto[k]=A[k];
      const tot=rmTotal(resto); if(tot<3) return null; const n=Math.min(4,tot), S={}; let f=n; shuffle(Object.keys(resto),rmAzar).forEach(k=>{ const t=Math.min(resto[k],f); if(t>0){ S[k]=t; f-=t; } });
      return {conds:[{c:'total',n},{c:'color',a:x,op:'0'}],S}; }],
  5:[A=>{ const C=rmColDispo(A), cs=Object.keys(C).filter(c=>c!=='arcoiris'&&C[c]>=2); if(!cs.length) return null; const c=rmElige(cs);
      const bs=Object.keys(A).filter(k=>rmCol(k)!==c&&A[k]>=2); if(!bs.length) return null; const b=rmElige(bs), x=2, y=rmRango(2,Math.min(3,A[b])), S1=rmTomaCol(A,{},c,x); if(!S1) return null;
      return {conds:[{c:'total',n:x+y},{c:'color',a:c,n:x},{c:'tipo',a:b,n:y},{c:'solo',a:Object.keys(S1).concat([b])}].slice(0,3),S:rmSuma(S1,{[b]:y})}; },
     A=>{ const ks=Object.keys(A).filter(k=>A[k]>=2); if(ks.length<2) return null; const [a,b]=shuffle(ks.slice(),rmAzar); if(A[a]<3) return null; const x=3, y=rmRango(1,Math.min(2,A[b]));
      return {conds:[{c:'total',n:x+y},{c:'solo',a:[a,b]},{c:'mas',a,b}],S:{[a]:x,[b]:y}}; }]
};
const RM_T9={
  1:[A=>{ const ks=Object.keys(A); if(ks.length<2) return null; const a=rmElige(ks), x=rmRango(1,Math.min(3,A[a])); const C=rmColDispo(A); delete C[rmCol(a)]; delete C.arcoiris;
      const cs=Object.keys(C); if(!cs.length) return null; const c=rmElige(cs), y=rmRango(1,Math.min(3,C[c])), S2=rmTomaCol(A,{[a]:x},c,y); if(!S2) return null;
      return {conds:[{c:'tipo',a,n:x},{c:'color',a:c,n:y},{c:'total',n:x+y}],S:rmSuma({[a]:x},S2)}; }],
  2:[A=>{ const ks=Object.keys(A); const pares=[]; ks.forEach(a=>ks.forEach(b=>{ if(a!==b&&A[a]>=2&&A[b]>=1) pares.push([a,b]); })); if(!pares.length) return null;
      const [a,b]=rmElige(pares), m=rmRango(1,Math.min(3,A[b],Math.floor(A[a]/2)));
      return {conds:[{c:'solo',a:[a,b]},{c:'doble',a,b},{c:'total',n:3*m}],S:{[a]:2*m,[b]:m}}; },
     A=>{ const ks=Object.keys(A).filter(k=>A[k]>=1); if(ks.length<2) return null; const [a,b]=shuffle(ks.slice(),rmAzar); if(A[a]<2) return null; const y=rmRango(1,Math.min(3,A[b],A[a]-1)), x=y+1;
      return {conds:[{c:'solo',a:[a,b]},{c:'mas1',a,b},{c:'total',n:x+y}],S:{[a]:x,[b]:y}}; }],
  3:[A=>{ const C=rmColDispo(A), cs=Object.keys(C); if(cs.length<4) return null; const x=rmElige(cs.filter(c=>c!=='arcoiris')); const ot=shuffle(cs.filter(c=>c!==x),rmAzar).slice(0,3);
      const n=rmRango(5,Math.min(7,ot.reduce((s,c)=>s+C[c],0))); if(n<5) return null; const cnt={}; ot.forEach(c=>cnt[c]=1); let f=n-3, g=0;
      while(f>0&&g<50){ const c=rmElige(ot); if(cnt[c]<C[c]){ cnt[c]++; f--; } g++; } if(f) return null; let S={}; for(const c of ot){ const s=rmTomaCol(A,S,c,cnt[c]); if(!s) return null; S=rmSuma(S,s); }
      return {conds:[{c:'total',n},{c:'color',a:x,op:'0'},{c:'colores',n:3}],S}; }],
  4:[A=>{ const C=rmColDispo(A), cs=Object.keys(C).filter(c=>c!=='arcoiris'&&C[c]>=2); if(!cs.length) return null; const c=rmElige(cs), h=rmRango(2,Math.min(3,C[c]));
      const S1=rmTomaCol(A,{},c,h); if(!S1||Object.values(S1).some(v=>v>2)) return null; const resto={}; for(const k in A) if(rmCol(k)!==c) resto[k]=Math.min(2,A[k]);
      if(rmTotal(resto)<h) return null; const S2={}; let f=h; shuffle(Object.keys(resto),rmAzar).forEach(k=>{ const t=Math.min(resto[k],f); if(t>0){ S2[k]=t; f-=t; } });
      return {conds:[{c:'total',n:2*h},{c:'mitad',a:c},{c:'max',n:2}],S:rmSuma(S1,S2)}; },
     A=>{ const ks=Object.keys(A).filter(k=>A[k]>=1); if(ks.length<3) return null; const [a,b]=shuffle(ks.slice(),rmAzar); if(A[a]<2) return null; const y=rmRango(1,Math.min(2,A[b],A[a]-1)), x=y+1;
      const C=rmColDispo(A), xs=Object.keys(C).filter(c=>c!==rmCol(a)&&c!==rmCol(b)); if(!xs.length) return null; const no=rmElige(xs);
      const otros=Object.keys(A).filter(k=>k!==a&&k!==b&&rmCol(k)!==no); if(!otros.length) return null; const o=rmElige(otros), z=rmRango(1,Math.min(2,A[o]));
      return {conds:[{c:'total',n:x+y+z},{c:'mas1',a,b},{c:'color',a:no,op:'0'},{c:'tipo',a:o,n:z}],S:{[a]:x,[b]:y,[o]:z}}; }],
  5:[A=>{ const C=rmColDispo(A), cs=Object.keys(C).filter(c=>c!=='arcoiris'); const pares=[]; cs.forEach(a=>cs.forEach(b=>{ if(a!==b&&C[a]>=3&&C[b]>=1) pares.push([a,b]); })); if(!pares.length) return null;
      const [ca,cb]=rmElige(pares), yb=rmRango(1,Math.min(2,C[cb],C[ca]-2)), ya=yb+2; const Sa=rmTomaCol(A,{},ca,ya), Sb=Sa&&rmTomaCol(A,Sa,cb,yb); if(!Sb) return null;
      const no=Object.keys(C).filter(c=>c!==ca&&c!==cb); if(!no.length) return null; const x=rmElige(no), S=rmSuma(Sa,Sb);
      return {conds:[{c:'total',n:ya+yb},{c:'colmas',a:ca,b:cb,n:2},{c:'color',a:x,op:'0'},{c:'colores',n:2}],S}; },
     A=>{ const ks=Object.keys(A); const pares=[]; ks.forEach(a=>ks.forEach(b=>{ if(a!==b&&A[a]>=2&&A[b]>=1&&rmCol(a)!==rmCol(b)) pares.push([a,b]); })); if(!pares.length) return null;
      const [a,b]=rmElige(pares), m=rmRango(1,Math.min(2,A[b],Math.floor(A[a]/2))); const C=rmColDispo(A), cs=Object.keys(C).filter(c=>c!==rmCol(a)&&c!==rmCol(b)&&c!=='arcoiris');
      if(!cs.length) return null; const c=rmElige(cs), z=rmRango(1,Math.min(2,C[c])), Sz=rmTomaCol(A,{[a]:2*m,[b]:m},c,z); if(!Sz) return null;
      return {conds:[{c:'total',n:3*m+z},{c:'doble',a,b},{c:'color',a:c,n:z},{c:'colores',n:3}],S:rmSuma({[a]:2*m,[b]:m},Sz)}; }]
};
/* comprueba que el ramo de ejemplo cumple todo y cabe en lo que tiene */
function rmValido(E,A){ return E&&rmTotal(E.S)>0&&E.conds.every(d=>rmCumple(d,E.S))&&Object.keys(E.S).every(k=>E.S[k]<=(A[k]||0)); }
function rmGenera(p,niv,A){ const T=rmG6(p)?RM_T6:RM_T9;
  for(let l=niv;l>=1;l--){ for(let i=0;i<30;i++){ const E=rmElige(T[l])(A); if(rmValido(E,A)){ E.niv=l; return E; } } }
  return null; }
/* Ramo de Hilo: el bueno con un solo fallo (o perfecto, 1 de cada 4) */
function rmHilo(E,A){ if(rmAzar()<0.25) return {sel:Object.assign({},E.S),falla:-1};
  const ks=Object.keys(A);
  for(let i=0;i<80;i++){ const S=Object.assign({},E.S), m=rmAzar();
    if(m<0.4){ const k=rmElige(ks); if((S[k]||0)<A[k]) S[k]=(S[k]||0)+1; else continue; }
    else if(m<0.7){ const k=rmElige(Object.keys(S)); S[k]--; if(!S[k]) delete S[k]; }
    else { const k=rmElige(Object.keys(S)), o=rmElige(ks); if(o===k||(S[o]||0)>=A[o]) continue; S[k]--; if(!S[k]) delete S[k]; S[o]=(S[o]||0)+1; }
    if(!rmTotal(S)) continue; const mal=E.conds.map((d,j)=>rmCumple(d,S)?-1:j).filter(j=>j>=0); if(mal.length===1) return {sel:S,falla:mal[0]}; }
  return {sel:Object.assign({},E.S),falla:-1}; }

/* ---------- vecinos y motivos ---------- */
const RM_MOT={rosa:['regalárselo a mi abuela, que cumple años','adornar mi casa, que mañana vienen mis primas'],tomas:['ponerlo en la mesa de la cena del sábado','regalárselo a mi vecina, que se ha mudado'],
  coco:['adornar el mostrador de mi tienda','el escaparate: quiero que mi tienda sea la más bonita'],
  bruno:['adornar la panadería','regalárselo a mi madre, que viene a visitarme'],lia:['mi casita del río','dárselo a Rufo por su buen trabajo'],rufo:['la inauguración de la próxima obra','adornar el Taller de obras'],
  nube:['la fiesta de mi madriguera','regalárselo a mi hermana pequeña']};
function rmVecinos(){ const lv=townLv(); return ['rosa','tomas','coco'].concat(lv>=2?['bruno','lia','rufo']:[]).concat(lv>=3?['nube']:[]); }
function rmHayHilo(){ return townLv()>=3; }

/* ---------- el encargo de cada 3 días ---------- */
function rmToca(p){ const R=rmLee(p), E=R.enc; if(!E) return true; if(!E.hecho) return false;
  const t=dayNum(today()); return t>=dayNum(E.f)+RM_CADA&&t>dayNum(E.hecho); }
/* Crea el encargo si toca. Solo para la niña activa, en su tablet (nunca en el paseo ni a distancia). */
let RM_NOSE=''; // para no reintentar en cada fotograma si hoy no se puede (mismo día y mismas flores)
function rmAlDia(p){ if(!p||p!==P()||VISIT||REMOTO) return null; if(!rmToca(p)) return rmLee(p).enc||null;
  const A=rmDispo(p), llave=p.id+today()+JSON.stringify(A); if(RM_NOSE===llave) return null; if(rmTotal(A)<rmMinimo(p)){ RM_NOSE=llave; return null; }
  const R=rmDatos(p), E=rmGenera(p,R.niv,A); if(!E){ RM_NOSE=llave; return null; }
  const vs=rmVecinos().filter(v=>!R.enc||v!==R.enc.v), v=rmElige(vs);
  const hilo=rmHayHilo()&&R.n%3===2?rmHilo(E,A):null;
  R.enc={f:today(),v,mot:rmElige(RM_MOT[v]||['una fiesta']),niv:E.niv,conds:E.conds,S:E.S,hilo,rev:0,int:0,hecho:null};
  addNews(p,'💐',`ha recibido una carta de ${NPCS[v].n.split(' ')[0]}: quiere un ramo`); saveQuiet(); return R.enc; }
function rmPendiente(p){ const E=rmLee(p).enc; return E&&!E.hecho?E:null; }
function rmNombreV(v){ return NPCS[v].n.split(' ')[0]; }
function rmCarta(p,E){ return `¡Hola, ${p.name}! ¿Me harías un ramo con las flores de tu jardín? Es para ${E.mot}. Lo quiero así: `+E.conds.map(rmTexto).join(' '); }

/* ---------- dibujo del ramo ---------- */
function rmPlano(S){ const L=[]; Object.keys(S).forEach(k=>{ for(let i=0;i<S[k];i++) L.push(k); }); return L; }
function rmRamoCanvas(S,w,h){ w=w||300; h=h||210; const cv=document.createElement('canvas'), dpr=window.devicePixelRatio||1; cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr); cv.style.width=w+'px'; cv.style.maxWidth='100%'; cv.style.height='auto';
  const c=cv.getContext('2d'); c.setTransform(dpr*w/300,0,0,dpr*w/300,0,0); rmRamoDibuja(c,S,150,200); return cv; }
function rmRamoDibuja(c,S,cx,by){ const L=rmPlano(S), n=L.length;
  if(!n){ c.fillStyle='#8a7a66'; c.font="700 17px 'Baloo 2',sans-serif"; c.textAlign='center'; c.fillText('El ramo está vacío: elige flores abajo',cx,by-90); return; }
  // tallos que se juntan abajo
  L.forEach((k,i)=>{ const a=(n===1?0:(i/(n-1)-0.5))*Math.min(1.6,0.25*n), r=95+(i%2)*22, x=cx+Math.sin(a)*r*0.95, y=by-70-Math.cos(a)*r*0.55-(i%2)*8;
    c.strokeStyle='#4f9e45'; c.lineWidth=3; c.beginPath(); c.moveTo(cx+(i-n/2)*1.5,by-30); c.lineTo(x,y); c.stroke(); });
  L.forEach((k,i)=>{ const a=(n===1?0:(i/(n-1)-0.5))*Math.min(1.6,0.25*n), r=95+(i%2)*22, x=cx+Math.sin(a)*r*0.95, y=by-70-Math.cos(a)*r*0.55-(i%2)*8;
    c.save(); c.translate(x,y); const F=PL_FLOR[k]; const s=1.15; c.scale(s,s);
    if(F&&F.cap){ try{ if(F.arbusto){ c.fillStyle='#5aa64a'; c.beginPath(); c.arc(0,-4,12,0,Math.PI*2); c.fill(); ol(c,1.4); } F.cap(c,F.arbusto?2:6,1); }catch(e){} }
    c.restore(); });
  // papel de envolver y lazo
  c.beginPath(); c.moveTo(cx-62,by-78); c.lineTo(cx+62,by-78); c.lineTo(cx+16,by); c.lineTo(cx-16,by); c.closePath(); c.fillStyle='#fde3ee'; c.fill(); ol(c,2.4);
  c.strokeStyle='rgba(216,52,74,.25)'; c.lineWidth=2; for(let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(cx+i*22,by-76); c.lineTo(cx+i*6,by-4); c.stroke(); }
  c.fillStyle='#e4574f'; c.beginPath(); c.ellipse(cx-12,by-40,11,7,-0.4,0,Math.PI*2); c.fill(); ol(c,1.6); c.beginPath(); c.ellipse(cx+12,by-40,11,7,0.4,0,Math.PI*2); c.fill(); ol(c,1.6);
  c.beginPath(); c.arc(cx,by-40,5,0,Math.PI*2); c.fill(); ol(c,1.6); }

/* ---------- pantalla del ramo (en un diálogo) ---------- */
function rmCondsHtml(E,S,marca){ return `<ul style="margin:4px 0 8px;padding-left:22px;font-size:19px;line-height:1.45">${E.conds.map((d,j)=>`<li${marca===j?' style="background:#ffe2dc;border-radius:8px"':''}>${esc(rmTexto(d))}${S&&marca==='todas'?(rmCumple(d,S)?' ✅':' ❌'):''}</li>`).join('')}</ul>`; }
function rmTarjetaCarta(p,E){ return `<div style="background:#fff3cf;border-radius:14px;padding:8px 14px;margin:2px 0 6px"><div style="font-size:17px">✉️ Es para ${esc(E.mot)}. Lo quiero así:</div>${rmCondsHtml(E)}</div>`; }
/* Elige flores: devuelve la selección o null si cierra */
async function rmElegir(p,E,sel,aviso){ const A=rmDispo(p), V=E.v;
  while(true){
    const ks=Object.keys(A).sort((a,b)=>Object.keys(RM_NOM).indexOf(a)-Object.keys(RM_NOM).indexOf(b));
    const html=`${rmTarjetaCarta(p,E)}${aviso?`<div style="background:#e4f3ff;border-radius:12px;padding:8px 12px;margin:4px 0 6px;font-size:18px">💡 ${esc(aviso)}</div>`:''}<div id="rm-ramo" style="text-align:center"></div>
      <div style="font-size:16px;text-align:center;margin:2px 0 6px">Toca <b>+</b> para cortar una flor de tu jardín y ponerla en el ramo.</div><div id="rm-fl" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center"></div>`;
    const pr=say({face:NPCS[V].e,name:`💐 Ramo para ${rmNombreV(V)}`,text:'',html,buttons:[{t:'Ahora no'},{t:'💐 Entregar el ramo',cls:'primary'}],speak:false});
    const pinta=()=>{ const r=$('#rm-ramo'); if(!r) return; r.innerHTML=''; r.append(rmRamoCanvas(sel,300,210)); const tot=rmTotal(sel); r.append(el('div','counter',tot?`${tot} ${tot===1?'flor':'flores'} en el ramo`:'')); };
    const box=$('#rm-fl');
    if(!ks.length) box.append(el('div','counter','No tienes flores crecidas en el jardín.'));
    ks.forEach(k=>{ const card=el('div',''); card.style.cssText='width:118px;background:#fff;border:3px solid #e6d6bd;border-radius:16px;padding:4px;text-align:center';
      card.append(florMini(k,56)); card.append(el('div','',`<div style="font-weight:800;font-size:15px;line-height:1.1">${esc(RM_NOM[k][0])}</div><div class="counter" style="font-size:13px">${COLOR_N[rmCol(k)][0]} · tienes ${A[k]}</div>`));
      const f=el('div',''); f.style.cssText='display:flex;align-items:center;justify-content:center;gap:6px;margin-top:2px';
      const menos=el('button','btn','−'), num=el('b','',String(sel[k]||0)), mas=el('button','btn green','+'); [menos,mas].forEach(b=>{ b.style.cssText='min-width:42px;min-height:42px;padding:0;font-size:22px'; });
      num.style.cssText='font-size:22px;min-width:24px';
      menos.onclick=()=>{ if(!(sel[k]>0)) return; sel[k]--; if(!sel[k]) delete sel[k]; num.textContent=sel[k]||0; beep(420,0.04); pinta(); };
      mas.onclick=()=>{ if((sel[k]||0)>=A[k]){ toast('No tienes más '+RM_NOM[k][1]+' crecidas',1600); return; } sel[k]=(sel[k]||0)+1; num.textContent=sel[k]; beep(700,0.04); pinta(); };
      f.append(menos,num,mas); card.append(f); box.append(card); });
    pinta();
    const r=await pr; if(r!==1) return null;
    if(!rmTotal(sel)){ aviso='El ramo está vacío. Toca + para poner flores.'; continue; }
    return sel; } }

/* ¿Sigue siendo posible? Si ha cortado o movido flores y el ramo de ejemplo ya no cabe, el vecino cambia un poco el pedido */
function rmRevisaPosible(p,E){ const A=rmDispo(p); if(Object.keys(E.S).every(k=>E.S[k]<=(A[k]||0))) return true;
  const N=rmGenera(p,E.niv,A); if(!N) return false; E.conds=N.conds; E.S=N.S; E.niv=N.niv; if(E.hilo) E.hilo=rmHilo(N,A); saveQuiet(); return 'cambiado'; }

async function rmHacer(){ const p=P(); if(!p||VISIT||REMOTO) return; const E=rmPendiente(p)||rmAlDia(p)&&rmPendiente(p); if(!E) return;
  if(houseView!=='garden'||curScreen!=='house'){ houseView='garden'; openHouse(DB.cur); }
  const V=E.v, nv=rmNombreV(V);
  const ok=rmRevisaPosible(p,E);
  if(!ok){ await say({face:NPCS[V].e,name:nv,text:`¡Hola, ${p.name}! Para mi ramo necesito que tengas más flores crecidas en tu jardín. Riégalas unos días y vuelve, ¡no hay prisa!`}); return; }
  if(ok==='cambiado') await say({face:NPCS[V].e,name:nv,text:'¡Vaya, veo que tu jardín ha cambiado! He cambiado un poco mi pedido para que puedas hacerlo con las flores que tienes.'});
  let sel={}, aviso='';
  // ramo de Hilo: primero revisar
  if(E.hilo&&!E.revOk){
    const H=E.hilo, opc=[{t:'¡Está perfecto!',ok:H.falla===-1}].concat(E.conds.map((d,j)=>({t:'Falla: '+rmTexto(d),ok:H.falla===j})));
    let ops=opc; if(rmG6(p)){ const buena=opc.find(o=>o.ok), malas=shuffle(opc.filter(o=>!o.ok),rmAzar).slice(0,2); ops=shuffle([buena].concat(malas),rmAzar); }
    const r0=await say({face:'🤖',name:'Hilo el robot',text:`Bip bip. ${nv} quiere un ramo y lo he preparado yo, ¡en un segundo! ¿Lo revisas antes de entregarlo? Mira bien si cumple todo lo que pide.`,html:rmTarjetaCarta(p,E),buttons:[{t:'Ahora no'},{t:'Revisar',cls:'primary'}]});
    if(r0!==1) return;
    while(true){ const pr=say({face:'🤖',name:'¿Cumple el encargo?',text:'',html:rmTarjetaCarta(p,E)+'<div id="rm-h" style="text-align:center"></div>',buttons:ops.map(o=>({t:o.t,cls:'primary'})),speak:false});
      const hb=$('#rm-h'); if(hb){ hb.append(rmRamoCanvas(H.sel,300,210)); hb.append(el('div','',rmRecuento(H.sel))); }
      const r=await pr; E.rev++; saveQuiet();
      if(ops[r].ok){ E.revOk=1; saveQuiet(); sfxBuy(); await say({face:'🤖',name:'Hilo el robot',text:H.falla===-1?'¡Bip! Menos mal que lo has comprobado: estaba bien. Ahora haz tú el ramo; puedes empezar por el mío.':'¡Bip bip! Tienes razón, me he equivocado. Arréglalo tú: empieza por mi ramo y cambia lo que falla.'}); break; }
      await say({face:'🤖',name:'Hilo el robot',text:'Mmm, no es eso. Vuelve a comprobar cada línea de la carta, una a una, contando las flores de mi ramo.'}); } }
  if(E.hilo){ const A=rmDispo(p); for(const k in E.hilo.sel){ const n=Math.min(E.hilo.sel[k],A[k]||0); if(n>0) sel[k]=n; } } // se empieza por el ramo de Hilo
  while(true){
    const s=await rmElegir(p,E,sel,aviso); if(!s){ saveQuiet(); return; }
    E.int++; saveQuiet();
    const mal=E.conds.findIndex(d=>!rmCumple(d,s));
    if(mal<0) break;
    beep(300,0.12,'triangle'); aviso=`${nv} dice: «Casi… pero no es lo que pedí». Pista: ${rmPista(E.conds[mal])}`; }
  await rmEntrega(p,E,sel); }
function rmRecuento(S){ return '<div style="font-size:16px;margin:2px 0 6px">'+Object.keys(S).filter(k=>S[k]).map(k=>esc(rmNum(k,S[k]))).join(' · ')+'</div>'; }

async function rmEntrega(p,E,sel){ const R=rmDatos(p), V=E.v, nv=rmNombreV(V);
  // cortar las flores del jardín (las flores nuevas dejan su semilla en la cesta)
  const semillas=[];
  Object.keys(sel).forEach(k=>{ let n=sel[k]; p.jardin.cel.forEach((o,i)=>{ if(n>0&&o&&jdK(o.k)===k&&plCrecida(o)){ p.jardin.cel[i]=null; n--; if(florNueva(k)){ p.inv[k]=(p.inv[k]||0)+1; semillas.push(k); } } }); });
  const fallos=(E.int-1)+(E.hilo?Math.max(0,E.rev-1):0), perfecto=fallos===0, b=perfecto?3:1;
  p.coins+=b; p.counters.earned+=b; if(perfecto) addMastery(p,'bib',1); logAct(p,'rm',1,perfecto?1:0);
  E.hecho=today(); R.n++; R.ult={v:V,f:today(),cols:rmPlano(sel).slice(0,7).map(k=>COLOR_N[rmCol(k)][2])};
  R.hist=(R.hist||[]).concat([{f:today(),v:V,niv:E.niv,int:E.int,rev:E.hilo?E.rev:null,hilo:!!E.hilo}]).slice(-40);
  // nivel
  let cambio=null; if(perfecto){ R.mal=0; R.run++; if(R.run>=3&&R.niv<5){ R.niv++; R.run=0; cambio='sube'; } } else { R.run=0; if(fallos>=2){ R.mal++; if(R.mal>=2&&R.niv>1){ R.niv--; R.mal=0; cambio='baja'; } } else R.mal=0; }
  // semilla de flor nueva en el ramo 1, 4, 7…
  let sem=null; if((R.n-1)%RM_SEM_CADA===0){ sem=R.sem<FLOR_NUEVA.length?FLOR_NUEVA[R.sem]:rmElige(FLOR_NUEVA); R.sem++; p.inv['pl_'+sem.id]=(p.inv['pl_'+sem.id]||0)+1; }
  save('Ramo para '+nv); fanfare(); renderHouse();
  addNews(p,'💐',`ha hecho un ramo precioso para ${nv}`);
  const pr=say({face:NPCS[V].e,name:nv,text:`¡Es precioso, ${p.name}! Justo como lo quería. ${perfecto?'¡Y a la primera! Toma 3 botones.':'Toma 1 botón por tu ayuda.'}${semillas.length?' Las flores nuevas que has cortado te dejan su semilla en la cesta.':''}`,html:'<div id="rm-fin" style="text-align:center"></div>'});
  const fb=$('#rm-fin'); if(fb) fb.append(rmRamoCanvas(sel,260,182)); await pr;
  if(sem){ const pr2=say({face:NPCS[V].e,name:'🌱 ¡Una semilla nueva!',text:`Y como me has ayudado, te regalo una semilla muy especial: ${sem.n}. ${sem.txt} Plántala en tu jardín y riégala para verla florecer.`,html:'<div id="rm-sem" style="text-align:center"></div>',center:true});
    const sb=$('#rm-sem'); if(sb){ sb.append(florMini('pl_'+sem.id,110)); } await pr2;
    addNews(p,'🌱',`ha conseguido una semilla de ${sem.n.toLowerCase()}`); }
  else { const faltan=RM_SEM_CADA-((R.n-1)%RM_SEM_CADA); toast(`🌱 Te faltan ${faltan} ${faltan===1?'ramo':'ramos'} para la próxima semilla especial`,3000); }
  if(cambio==='sube') await say({face:NPCS[V].e,name:nv,text:`¡Haces unos ramos estupendos! A partir de ahora los vecinos te pediremos ramos un poco más difíciles (nivel ${R.niv}).`});
  else if(cambio==='baja') await say({face:NPCS[V].e,name:nv,text:'Estos pedidos eran difíciles. Durante un tiempo os pediremos ramos más tranquilos, ¡y luego volvemos a subir!'});
  save('Ramo entregado'); if(typeof showRankUps==='function') await showRankUps(); if(curScreen==='house') renderHouse(); }

/* ---------- enchufes ---------- */
RM_DEF.enchufes.buzon=function(p){ if(!p) return [];
  const E=p===P()&&!VISIT?rmAlDia(p)||rmLee(p).enc:rmLee(p).enc; if(!E) return [];
  const nv=rmNombreV(E.v);
  if(!E.hecho) return [{icono:'💐',titulo:'Carta de '+nv+(E.hilo?' · 🤖 Hilo':''),texto:rmCarta(p,E),nuevo:true,boton:'💐 Hacer el ramo',fn:()=>rmHacer()}];
  if(E.hecho===today()) return [{icono:'💐',titulo:'Carta de '+nv,texto:'¡Gracias por el ramo! Es precioso.',nuevo:false,hecho:'✅ Ramo entregado'}];
  return []; };
RM_DEF.enchufes.jardin=function(p){ if(VISIT||REMOTO) return []; const E=rmAlDia(p)||rmPendiente(p);
  if(E&&!E.hecho) return [{t:`💐 Hacer el ramo para ${rmNombreV(E.v)}`,cls:'primary',fn:rmHacer,nota:E.hilo?'🤖 Este ramo lo ha preparado Hilo: revísalo primero.':''}];
  const R=rmLee(p); if(R.enc&&R.enc.hecho){ const d=dayNum(R.enc.f)+RM_CADA-dayNum(today()); const prox=Math.max(1,d);
    return [{t:'💐 Próximo ramo '+(prox===1?'mañana':`en ${prox} días`),cls:'',fn:()=>toast('Los vecinos piden un ramo cada '+RM_CADA+' días. ¡Ve regando para tener flores!',2600)}]; }
  const A=rmDispo(p); if(rmTotal(A)<rmMinimo(p)) return [{t:'💐 Encargos de ramos',cls:'',fn:()=>toast(`Cuando tengas ${rmMinimo(p)} flores crecidas, los vecinos te pedirán ramos.`,2800)}];
  return []; };
RM_DEF.enchufes.vecino=function(n,p){ const E=rmPendiente(p); if(!E||n.k!==E.v) return null; return `¡Hola, ${p.name}! ¿Has visto mi carta? Me encantaría tener un ramo de tu jardín. Lo puedes hacer desde tu jardín.`; };
/* el vecino lleva el ramo en la mano 3 días */
RM_DEF.enchufes.pueblo=function(ctx){ return {adorna(c,tipo,o){ if(tipo!=='vecino') return; const t=dayNum(today());
  for(const q of DB.profiles){ const u=rmLee(q).ult; if(!u||u.v!==o.k||t-dayNum(u.f)>2) continue;
    c.save(); c.translate(11,-15); const cols=u.cols&&u.cols.length?u.cols:['#e4453a'];
    c.strokeStyle='#4f9e45'; c.lineWidth=1.6; cols.forEach((col,i)=>{ const a=(i/(Math.max(1,cols.length-1))-0.5)*1.2; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*9,-10-Math.cos(a)*3); c.stroke(); });
    cols.forEach((col,i)=>{ const a=(i/(Math.max(1,cols.length-1))-0.5)*1.2; c.beginPath(); c.arc(Math.sin(a)*9,-11-Math.cos(a)*3,3.2,0,Math.PI*2); c.fillStyle=col; c.fill(); c.strokeStyle=OUT; c.lineWidth=1; c.stroke(); });
    c.beginPath(); c.moveTo(-6,-5); c.lineTo(6,-5); c.lineTo(2,6); c.lineTo(-2,6); c.closePath(); c.fillStyle='#fde3ee'; c.fill(); c.strokeStyle=OUT; c.lineWidth=1.2; c.stroke(); c.restore(); return; } } }; };

/* ---------- alcalde, órdenes e informe ---------- */
RM_DEF.ordenes={ niv(p,v){ const n=Math.round(+v); if(!(n>=1&&n<=5)) return false; const R=rmDatos(p); R.niv=n; R.run=0; R.mal=0; return true; } };
function rmResumen(q){ const R=rmLee(q), E=R.enc, A=rmDispo(q);
  return {nivel:R.niv||(q.age<=7?1:2), ramosHechos:R.n||0, semillas:R.sem||0, floresCrecidas:rmTotal(A),
    encargo:E?{de:rmNombreV(E.v),dia:E.f,nivel:E.niv,hilo:!!E.hilo,condiciones:E.conds.map(rmTexto),entregado:E.hecho||null,intentos:E.int||0,revisiones:E.hilo?E.rev||0:null}:null,
    ultimos:(R.hist||[]).slice(-10).map(h=>({dia:h.f,de:rmNombreV(h.v),nivel:h.niv,intentos:h.int,hilo:h.hilo,revisiones:h.rev})),
    floresNuevas:FLOR_NUEVA.filter(x=>(q.bloomedKinds||{})[x.id]).map(x=>x.n)}; }
RM_DEF.informe=function(q){ return q?rmResumen(q):null; };
RM_DEF.alcalde=function(box){ const b=box('💐 Encargos de ramos');
  b.append(el('div','counter',`Cada ${RM_CADA} días un vecino pide a cada niña un ramo con condiciones (contar, colores, el doble, ninguna…). Corta flores crecidas de su jardín, así deja sitio para plantar. Uno de cada tres lo prepara Hilo y ella lo revisa. Premio: 3 botones a la primera (1 si no) y, en los ramos 1, 4, 7…, una semilla de una flor nueva.`));
  DB.profiles.filter(Boolean).forEach(q=>{ const R=rmResumen(q), card=el('div','panel'); card.style.cssText='margin:10px 0;background:#fdf6ec';
    card.append(el('div','wsec',esc(q.name)));
    card.append(el('div','',`💐 <b>${R.ramosHechos}</b> ${R.ramosHechos===1?'ramo hecho':'ramos hechos'} · 🌱 ${R.semillas} ${R.semillas===1?'semilla especial':'semillas especiales'} · flores nuevas que han florecido: ${R.floresNuevas.length?R.floresNuevas.map(esc).join(', '):'ninguna todavía'}`));
    const E=R.encargo;
    card.append(el('div','counter',E?(E.entregado?`Último: ramo para ${esc(E.de)}, entregado el ${E.entregado.slice(8)}/${E.entregado.slice(5,7)} (${E.intentos} ${E.intentos===1?'intento':'intentos'}${E.hilo?`, revisión de Hilo en ${E.revisiones}`:''}). El siguiente llega 3 días después del anterior.`:`Pendiente: ramo para ${esc(E.de)} (nivel ${E.nivel}${E.hilo?', de Hilo':''}): ${E.condiciones.map(esc).join(' ')}`):(R.floresCrecidas<rmMinimo(q)?`Esperando a que tenga ${rmMinimo(q)} flores crecidas (tiene ${R.floresCrecidas}).`:'El primer encargo llega la próxima vez que juegue.')));
    const fila=el('div'); fila.style.cssText='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:4px 0';
    fila.append(el('span','',`📈 Nivel de los ramos: <b>${R.nivel}</b> de 5`));
    const sel=el('select'); for(let n=1;n<=5;n++){ const o=el('option','',''+n); o.value=n; if(n===R.nivel) o.selected=true; sel.append(o); }
    const bn=el('button','btn','Cambiar nivel'); bn.onclick=async()=>{ if(+sel.value===R.nivel){ toast('Ya tiene ese nivel'); return; } if(await alcHaz(q.id,'paq',{id:RM_ID,campo:'niv',valor:+sel.value},'Ramos de '+q.name+': nivel '+sel.value)){ toast('Nivel cambiado'); renderAlcalde(); } };
    fila.append(sel,bn); card.append(fila);
    if(R.ultimos.length) card.append(el('div','counter','Últimos: '+R.ultimos.slice().reverse().map(h=>`${h.dia.slice(8)}/${h.dia.slice(5,7)} ${esc(h.de)} n${h.nivel} ${h.intentos===1&&(!h.hilo||h.revisiones===1)?'✅':'🔁 '+h.intentos}${h.hilo?' 🤖':''}`).join(' · ')));
    b.append(card); }); };
