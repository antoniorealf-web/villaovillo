# Pueblo en maqueta (estilo C)

Ficha de Villaovillo para Claude. En preparación desde el 22 dic 2026; **es una sorpresa para las niñas**: nada del juego la enlaza, la nombra ni la descarga hasta que Antonio decida el día. Se cambia **todo de golpe**.

Decidido por Antonio (22 dic 2026): profundidad «Suave» de serie y un ajuste en el modo alcalde; le gustan casas y personajes; el pueblo conserva la distribución actual. Medida de la tablet de Cintia con la primera prueba: 48 · 53 · 58 imágenes por segundo.

## Cómo está hecho
- Los modelos 3D se hacen aquí y a la tablet solo llegan imágenes. Sin giros de cámara. La tablet no carga three.js.
- **`herramientas/maqueta/`** (fábrica): `modelos.js` (base: casa, árboles), `edificios.js`, `vecinos.js` (vecinos y niñas), `pueblo.js` (catálogo `PIEZAS`: nombre → modelo), `animales.js` (granja y perros; `GRANJA`), `dentro.js` (instalaciones del corral, vallas del jardín, casillas del robot; `DENTRO` y los fondos enteros `FONDOS`), `interiores.js` (muebles `m_*`, paredes, suelos, escenas de los locales y mostradores), `plantas.js` (cultivos, flores, objetos del jardín y árboles según el mes; `PLANTAS`), `suelo.js` (el suelo por trozos; todo sale de la posición para que casen), `pueblo.json` (posiciones sacadas del juego), `fabrica.html/.py` (sacan las imágenes), `junta.py` (las pone en `maqueta/img/`), `pagina.py` + `muestra.js` (hacen `c/index.html`).
- **`maqueta/`** (lo que usará el juego): `motor.js` (cargar, teñir, colocar, profundidad, suelo por baldosas, andares), `escena.js` (qué se dibuja: réplica de `drawVillage()`, `drawNight()` y del mapa), `campo.js` (huerto, jardines y granja vistos desde el pueblo), `dentro.js` y `casa.js` (las pantallas por dentro: ver abajo), `enchufa.js` (se carga la última y reasigna `resizeVillage`, `drawVillage`, `handleWorldTap`, `openMap` y `renderAlcalde`), `img/` (imágenes y `mapa.json`).
- **`c/`**: página escondida = el `index.html` de verdad + `maqueta/`, con guardado aparte (todas las claves llevan `maqueta:` delante), siempre en modo prueba, 10 feb 2027 y sin service worker. No se edita a mano: `python3 herramientas/maqueta/pagina.py` (repetir si cambia `index.html` o algo de `maqueta/`). No hace falta `version.py`.

## Medidas
- 1 unidad = 68 píxeles del mundo del juego = 100 píxeles de imagen. Punto (x, y) del juego → `x/68`, `y/(68·SE)` (`SE = sen 36°`). Las posiciones, caminos y toques son los del juego: no cambian.
- Cada imagen trae su punto de apoyo (`img[n].a = [ax, ay, ancho, alto]`), su sombra aparte si no está siempre (`s`), sus luces de noche (`luz`) y el sitio del cartel (`rot`). Las sombras de lo que está siempre (bosque, casas, bancos) van pintadas en el suelo: **si se mueve algo de eso en el juego, hay que rehacer `pueblo.json` y el suelo**.
- Color por niña: la imagen va en gris y `n.m.webp` dice qué parte lleva cada color (`mqTinte`): casa (tejado, puerta, paredes), buzón, gallinero, niña (pelo, vestido, piel). Peinados: `nina_coletas`, `nina_melena`, `nina_mono`, `nina_corto`.
- Hojas de andar: 5 filas (hacia la cámara → de espaldas; la izquierda, en espejo) × pasos + quieto + ojos cerrados.
- Profundidad (`mqPon`): la base no se mueve y lo alto se aparta del centro de la pantalla. `DB.hondo` = `no|suave|media|fuerte`.
- Lo alto se vuelve transparente si la niña queda detrás. Tocar un tejado cuenta como tocar el edificio.
- Velocidad: las baldosas del suelo se guardan ya a la medida de la pantalla; las sombras van recortadas. En este ordenador sin tarjeta gráfica: 56 de día y 35 de noche (la versión actual, 60 y 43). En la tablet de Cintia, medido por Antonio el 22 dic (antes de aligerar la noche): unas 50 de día y 40 de noche, con algún bajón.

## Campo (`campo.js`, 22 dic 2026)
- Animales: hoja `an_<especie>_<etapa>[m][v]` (m = macho cuando es distinto, v = variante `a.v===1`), 5 direcciones × 4 pasos + quieto. Perros: `pe_<raza>_<etapa>`, además sentado y dormido, con el collar teñido. `mqAnimalHoja` busca la más parecida. Pasean con `mqPasea` (posición solo en memoria); de noche no andan.
- Jardín: `mqPlanta(o)` dice qué imagen lleva cada cosa (`f_` plantas, `o_` objetos, `a_` árboles; `mqArbolMes` elige la estación, también en el bulevar). Medidas en píxeles del juego (casilla 58), a 100 puntos por unidad: sirven igual para la pantalla del jardín.
- Huerto: `bancal4/5/6`, `h_<cultivo>`, `h_brote`, `h_seca`, `h_semilla` y `paja` (parcela cerrada). Jardines y bancales se guardan dibujados y se repasan cada 1,2-1,5 s.
- Las imágenes de `MQ_LUEGO` se piden cuando hacen falta, no al empezar.
- Una especie, planta, objeto o cultivo nuevo necesita su modelo; sin él sale el dibujo de siempre (los animales sin hoja no salen).

## Por dentro (`dentro.js`, 22 dic 2026)
- Reasigna funciones de dibujo del juego y guarda las de antes en `MD.antes`: si una imagen no ha llegado (o es Navidad en el jardín), sale el dibujo de siempre. No toca posiciones, toques ni datos.
- **Sirve para cualquier pantalla**: `drawHero` (hoja `nina_*`: 8 pasos, quieta, ojos cerrados, saluda, sentada, agarrada, a caballo), `drawNPCFig` y `npcIcon` (`vg_*`, vecinos grandes quietos, con Remedios y Sabina), `gjAnimal`, `gjPinta`, `gcMini` (`mini.webp`, que hace `junta.py`), `gjPerroDibuja` (postura → columna en `MD_POSE`; accesorios `pa_<id>_<raza>_<etapa>` encima, tapados ya por donde toca) y `gjPerroMini`. `mdGiro` decide hacia dónde mira cada uno según lo que se ha movido.
- **Jardín**: `drawGarden` entero (menos con nieve), `plDibuja`, `jdObjeto`, `jdEncima`, `jdCamino`; tiovivo y noria giran con las hojas `g_*` y la niña va en el número 0.
- **Corral**: `gcFondo` (fondo `corral_fondo` + instalaciones), bebedero, nidos, cuenco, regalos (la veleta se corre al tejado del gallinero) y `gjMontaJinete`. Los animales grandes (`gn_*`) se sueltan de la memoria al volver al pueblo (`mdSuelta`). **Terreno** (23 dic 2026): `gcMide` da la base `GC.B` = 1640 (en el juego actual, 1180) y `GC.W` = base + 460 por cada ampliación (`amp1`, `amp2`). `corral_fondo` lleva el terreno entero (2560) y se corta donde llega la valla (`corral_lado`); lo ampliado se modela en `ampliado()` (`herramientas/maqueta/dentro.js`), con el pie por encima de y = 275, donde no llegan los animales. También hay versión nevada.
- **Huerto y robot**: `huDibuja`, `rbCasilla`, `rbRobot`, y `rbDibuja` con césped debajo (también el pastoreo).
- Un accesorio nuevo del perro: su modelo en `accesorio()` y su id en `ACC` (`animales.js`). Un campo `q` en `mapa.json` = puntos por unidad de esa imagen (si falta, 100).

## La casa y los locales (`casa.js`, 23 dic 2026)
- **Cuarto**: `drawRoom` entero. Fondo guardado en `MC.cuarto` = suelo `piso_<suelo>` + pared `pared_<papel>` teñida (0 pared, 1 cortinas); por el hueco de la ventana se ve `mcCielo`. Un papel, suelo o mueble de un paquete (Navidad) sale con su dibujo de siempre.
- **Muebles**: `drawFurn` y `drawWallItem` usan `m_<clave de FURN>` (alfombras: `m_alf` teñida). Un mueble nuevo: su modelo en `D` de `interiores.js`, con el pie en (0,0) y los sitios de encima donde dice `MUEBLE_TAM.apoyo`. Encima se dibujan los peces, las agujas del reloj (hora de verdad) y la pizarra.
- **Locales**: `dibujaRecinto` = `esc_<local>` + quien atiende (`vt_*`, muy grande) + `most_<local>`. Se mueven el fuego, el río y las nubes. En el Taller, planos y maquetas son los de verdad; `MC_OBRA` dice qué imagen lleva cada obra y lo que falta se ve en azul.
- **Telar**: los puntos (`drawStitch`) son la imagen `punto` teñida, con parte del color puro encima para que se distingan bien, y `renderWorkshop` pone arriba una escena con Rosa y el telar.
- Las escenas grandes se piden al entrar y se sueltan al volver al pueblo.

## Navidad (`navidad.js`, 23 dic 2026)
- **Nieve:** `fabrica.py <carpeta> --nieve [nombres]` nieva cualquier modelo solo (lo que mira hacia arriba; `nevar()` y `MAS` en `fabrica.html`) y lo guarda en `<carpeta>/nieve` con el mismo nombre. `userData.sinNieve` = nada; `pisado` = a medias. Los tejados llevan un manto (`manto()`) y los aleros, carámbanos y bombillas (`alero()`; salen en el mapa como `bo`). Con `NIEVE`, vecinos y niñas se ponen ropa de invierno (`abrigo.js`).
- **En el juego:** `mqTemporada()` (`motor.js`) usa `maqueta/img/nieve/` cuando `plNieve()`; lo que no esté ahí sale de `img/`. `mqCambia()` lo recarga si la temporada cambia con el juego abierto. `mqHaySuelo()`: solo hay suelo para el pueblo ampliado, con y sin nieve (Antonio encendió la otra orilla el 21 dic 2026). Si se apaga, sale el pueblo de siempre.
- **Plaza:** `MQ_NAV` (árbol con sus adornos en una sola imagen, `mnArbol`; Belén; buzón real), corona de la puerta en `mqCasa`, bombillas en `mqBombillas`. Chispín es una hoja (`chispin`, 9 posturas) y los escondites que dependían del dibujo antiguo se recolocan en `CH_SITIOS`.
- **Casa y jardín:** `m_nav_*` (muebles y regalos de Reyes) y `o_nav_*`; se ven todo el año. Papel de pared `pared_nav_papel`.
- **Belén de cada niña:** piezas `bl_*` (48 px de esa pantalla = 1 unidad; `BEL` en `herramientas/maqueta/navidad.js`), color de la ropa por ranura 0 (`MN_DEF` = el de serie), suelos `bl_suelo_*` y lo que se mueve en `MN_VIVO`. Una pieza nueva sin imagen sale con su dibujo de siempre.

## Pecera (`acuario.js`, 23 dic 2026)
Peces en hojas `pz_<forma>` (6 pasos, colores `c` y `c2` por ranuras 0 y 1), adornos `aq_*` y `aq_fondo`. Los movimientos siguen en `pecera.js`. Un pez con una forma nueva necesita su hoja en `PEZ`.

## Cuentos de Roque

- `maqueta/roque-cuentos.js` (`ROQUE_CUENTOS[id][día] = {g6:[2 páginas], g9:[3 páginas], f:[encuadres]}`) y `maqueta/roque.js` (lector `rqLibro`, `rqPags`, postal con foto, álbum que se toca para releer sin premio, `rqMuestra`). Las preguntas, los premios y lo guardado siguen en `contenido/roque.js` y `paquetes/bulevar-vecinos.js`; el enganche es `roqCuenta(p,X,c,tit,cab,modo)`. No guarda nada nuevo.
- La respuesta de cada pregunta tiene que poder leerse en los dos textos. Un país nuevo: sus datos en `contenido/roque.js`, su cuento aquí, tres escenas en `herramientas/maqueta/cuentos.js` y su postal en `POST` (`cuentos.py`).
- Ilustraciones: `python3 herramientas/maqueta/cuentos.py <carpeta> [--rapido] [r05*]` saca `ct_<país>_<día>.webp` (1280×720) y `ctp_<país>.webp`. En el estreno se cargan al abrir el cuento; hay que añadirlas a la copia sin wifi.
- El marco (`.rqmarco`) es siempre 16:9, lo más grande que quepa: nada se recorta (tablet, con barras del navegador, móvil de pie o tumbado). La página 1 enseña la ilustración entera; las siguientes se acercan a propósito (`f`).
- `rqMapa(D,X)`: mundo entero y, a los 1,5 s, se acerca al país corrigiendo la forma según la latitud; las Canarias se dibujan aparte (`RQ_CANARIAS`).
- Prueba: `python3 pruebas/roque_cuentos.py [carpeta]`.

## Falta para el estreno
1. Lo que se construya nuevo (laboratorio, solares) necesita su pieza. El puente a medio hacer no hace falta: ya está construido.
2. Ensayo con copias de las partidas reales: hecho el 23 dic 2026, sin pérdidas (`pruebas/ensayo.py`; las partidas no se guardan en el repositorio). Repetirlo con copias nuevas justo antes del estreno. Ojo: las telas de los cuadros mágicos no llevan `w` (son cuadradas); `p.name` de Berta es «Pitu».
3. El día del estreno: integrar `enchufa.js` en `js/mundo/`, `DB.hondo` en `ORD_SET_PUEBLO`, `puebloDatos()` y `mezclaPueblo()`, `maqueta/img` (y `maqueta/img/nieve`) en la lista de `version.py`, y pasar todas las pruebas.

## Cambios que se estrenan con el estilo nuevo (decididos por Antonio el 23 dic 2026)
Se hacen solo en la página escondida; las niñas no los ven hasta el estreno.
1. Granja más grande: hecho.
2. Casa: paredes libres, objetos que hacen algo y visitas de vecinos: hecho (`guia/casa-viva.md`).
3. Pulsera: joyero con patrones, jerarquía de joyas y libro: hecho (`guia/joyero.md`). El día del estreno, `maqueta/joyero.js` pasa a `paquetes/`.
4. Roque: textos más largos, en páginas, con ilustraciones: hecho.

## Avisos
- three.js: ver la cabecera de `fabrica.py` (`lib/` no se sube). Cerca de hora y media para sacarlo todo (los accesorios del perro, unos 20 minutos). Si el suelo sale en negro, repite con `fabrica.py <carpeta> suelo`.
