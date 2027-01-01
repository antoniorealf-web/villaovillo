# Villaovillo · guía para Claude

Juego educativo para las dos hijas de Antonio: la mayor juega en el grupo «9» y la pequeña en el grupo «6». Antonio las llama por su nombre: quién es cada una y su nivel actual están en las Instrucciones vivas («Reglas vigentes», «Las niñas»); léelo al empezar y nunca le pidas que las nombre de otra forma. Enseña habilidades para la era de la IA (lógica y programación, matemáticas, comprensión lectora, revisar el trabajo de una IA) dentro de un pueblo que crece, al estilo de Animal Crossing. Sesiones de 15-20 minutos en una tablet, cada niña con su perfil y su nivel. Papá es «el alcalde»: escribe cartas, pone tareas y sube el temario del cole.

## Direcciones

- Repositorio: https://github.com/antoniorealf-web/villaovillo (rama `main`; lo que se sube a `main` se publica solo).
- Juego: https://antoniorealf-web.github.io/villaovillo/
- Modo prueba (guardado aparte): https://antoniorealf-web.github.io/villaovillo/?prueba (catálogo de ejercicios: `?prueba#catalogo`)
- Alcalde a distancia, para el móvil o el ordenador de papá (necesita la nube): https://antoniorealf-web.github.io/villaovillo/?alcalde (`panel.html` solo redirige aquí)
- Instrucciones vivas (doc editable, por pestañas): https://claude.ai/artifact/Bq5jDtQdVyTyu2wmVdu2YL — «Reglas vigentes» (las niñas, economía, calendario de paquetes, otra orilla, Taller, maestrías), «Biblioteca», «Granja», «Navidad» y «Archivo» (planes terminados e historial de decisiones). Lee solo la pestaña que toque.
- Registro y estadísticas (hoja): https://claude.ai/artifact/MWN7Cmeky4eZqGc3Li6bhJ
- Cuaderno de mejoras (doc): https://claude.ai/artifact/48tKRmZC1pvs9KCrZrLVQK — pestaña «Pendiente» (Siguiente, ideas, fallos conocidos y pruebas) y pestaña «Hecho» (archivo). Lee «Pendiente» al empezar una sesión de mejoras; al terminar, lo hecho pasa a «Hecho» con la fecha y se apuntan las ideas nuevas (también las del buzón de ideas de los informes) y los fallos encontrados. No hace falta leer «Hecho».
- Auditoría del 15 dic 2026 (punto de partida, con lo que queda por hacer): https://claude.ai/artifact/RUafiArag2aiZJW7gMMeaU

Lo que cambia a menudo vive en los docs, no aquí: las reglas y decisiones en las Instrucciones vivas y lo que falta por hacer en el Cuaderno. Cómo está hecha cada parte, en las fichas de `guia/` (abajo).

## Reglas fijas

- La tablet nunca usa una sesión de Claude. Todo el contenido se genera aquí y se publica en GitHub Pages.
- Interfaz y textos en español de España, cálidos y cortos. Pensado para tablet: botones grandes y nada que dependa de pasar el ratón.
- Estética redondeada tipo Nintendo dibujada por código (canvas o SVG). Nunca personajes, logos ni diseños con derechos de autor.
- Nunca se pierde el progreso: un campo nuevo se añade en `migrate()` con valor por defecto y nunca se renombra ni se borra un campo guardado.
- El repositorio es público: nunca se suben partidas reales, claves ni datos personales o del nivel de las niñas.
- Todo edificio o zona nueva se publica apagado, se prueba en el modo prueba y solo lo enciende Antonio.
- Un cambio grande se ensaya antes con copias de las partidas reales, fuera del repositorio.
- Cada cambio se prueba en el modo prueba antes de subirlo y se resume a Antonio en pocas líneas, sin tecnicismos.

## Arquitectura

| Archivo | Qué es |
| --- | --- |
| `index.html` | Las pantallas (HTML) y la lista ordenada de archivos que se cargan |
| `estilos.css` | El aspecto de todo el juego |
| `js/` | El programa, un archivo por módulo: `nucleo/` (datos, guardado, perfiles, códigos, nube, música, progresión, maestrías, modo prueba, catálogo), `mundo/` (pueblo, cámara, personajes, vecinos, noche), `zonas/` (telar, panadería, biblioteca, tablón, casa), `alcalde/` (modo alcalde y paseo) e `inicio.js` |
| `paquetes/` | Paquetes: temporadas, eventos y zonas nuevas (`gaceta.js`: noticias, chistes y adivinanzas del tablón) |
| `maqueta/` | El aspecto del juego desde el 24 dic 2026 (pueblo en maqueta, modelos 3D convertidos en imágenes), el joyero, la casa viva y los cuentos de Roque. Se carga lo último y **cambia funciones de `js/` y `paquetes/` a propósito** (`MD.antes` guarda las de antes, que siguen saliendo si faltan las imágenes): antes de tocar una función de dibujo, mira si `maqueta/` la cambia. `maqueta/img/` son las imágenes (nunca se editan a mano) |
| `fuentes/` | Tipografías guardadas en el juego (Baloo 2, Patrick Hand y Caveat, licencia OFL) para que no dependan de internet |
| `sw.js`, `manifest.webmanifest`, `iconos/` | Juego instalable y sin wifi: copia de todas las piezas en la tablet, ficha del juego e icono (dibujo en `iconos/icono-fuente.html`; se redibuja con `herramientas/iconos.py`) |
| `contenido/cuadernos.js` | Cuadernos de repaso antiguos de la Biblioteca (`window.CUADERNOS`) |
| `contenido/temas/` | Temas de la Biblioteca con libro y lecciones (`window.TEMAS`, uno por archivo) |
| `contenido/tertulias.js` | Las historias de la tertulia semanal de la cafetería (`window.TERTULIAS`) |
| `herramientas/version.py` | Pone el número de versión en todo lo que carga `index.html` y comprueba que no falta ni sobra ningún archivo de `js/`, `paquetes/` y `maqueta/` (que los temas de la Biblioteca estén cargados lo comprueba `pruebas/temas.js`) |
| `pruebas/` | Pruebas automáticas: `reglas.py` (las reglas que nunca se rompen; también llama a `temas.js`, el revisor de los temas de la Biblioteca), `recorrido.py`, `equivalencia.py`, `pueblo_equiv.py`, `pueblo_ligero.py`, `revision.py`, `huerto_partes.py` (el trabajo del huerto por partes), `laboratorio_caso.py` (los casos del laboratorio enteros), `laboratorio_obra.py` (su plano, su obra y la validación de papá), `ensayo_laboratorio.py` (el estreno con copias de las partidas reales), `bellota_respuestas.py` (las respuestas de Bellota contadas como un cuento), `quiosco.py` (las canciones del quiosco), `cafeteria.py` (la cafetería), `cafeteria_turno.py` (su turno del día), `cafeteria_tertulia.py` (sus tertulias), `cafeteria_sabado.py` (el especial del sábado), `joyero.py`, `casa_viva.py` y `roque_cuentos.py` (el joyero, la casa viva y los cuentos de Roque, en la página de muestra `c/`), `sin_conexion.py` y `ensayo.py` (copias de las partidas reales en el juego actual y en el nuevo); `partidas/` guarda partidas de versiones antiguas (`hacer_partida.py`) |
| `videos/` | Vídeos de verdad para el laboratorio (se guardan en la tablet aparte, ver `guia/laboratorio.md`) |
| `config.js` | URL del Apps Script de la nube |
| `guia/` | Fichas para Claude: cómo está hecha cada parte del juego (no las carga el juego) |
| `panel.html` | Redirige a `?alcalde` (el panel antiguo; se conserva para los favoritos) |
| `manifest-alcalde.webmanifest` | Ficha para instalar el alcalde a distancia en el móvil («Alcalde», abre `?alcalde`) |
| `apps-script/Code.gs` | Backend en una hoja de Google (`CLAVE` y `PIN`) |

- Guardado: `localStorage` con la clave `villaovillo.v1`; en el modo prueba, `villaovillo.prueba`. `DB.profiles[]` guarda un objeto por niña; `P()` devuelve la niña activa. Todo se escribe con `writeDB()`, que avisa si falla. `load()` aparta una partida ilegible en `KEY+'.danada'` y guarda una copia diaria en `KEY+'.copia'`; las dos se recuperan desde «Restaurar» (`autoCopyButtons`).
- El programa está repartido en `js/`, un archivo por módulo, y `index.html` los carga en un orden fijo. El orden importa: lo que se ejecuta nada más cargar un archivo solo puede usar cosas de archivos anteriores; dentro de las funciones se puede usar cualquier cosa. Un archivo nuevo se añade a la lista de `index.html` antes de `js/nucleo/paquetes.js`; un paquete, después, junto a los demás de `paquetes/`. Todos los archivos empiezan por `"use strict";`.
- Cada función existe en un único sitio. Para ampliarla se edita en su archivo (búscala con `grep -rn "function nombre" js`); nunca se vuelve a declarar en otro archivo, porque la última versión cargada taparía a la otra sin avisar.
- Antes de cada publicación: `python3 herramientas/version.py`. Pone un número de versión nuevo en todo lo que carga `index.html` (y en `<meta name="villa-version">`) para que la tablet no mezcle archivos viejos y nuevos, y escribe en `sw.js` la versión y la lista de piezas que se guardan en la tablet. Esa lista no se toca a mano. Las imágenes de `maqueta/img` van en una copia aparte con la huella de cada una: al publicar solo se descargan las que cambian. Una imagen, sonido o archivo nuevo que el juego cargue debe estar en esa lista: si no está en `iconos/` o `fuentes/` ni se carga con `?v=` desde `index.html`, añádelo en `version.py`.
- Juego instalable (`js/nucleo/instalacion.js` y `sw.js`): la tablet guarda todas las piezas y abre sin wifi; una versión nueva se descarga entera en segundo plano y se pone sola en la pantalla de inicio, nunca a mitad de partida (`swTick`). La nube (POST a Google) no pasa por la copia. Para probarlo hace falta un servidor (`pruebas/sin_conexion.py`).
- Zonas: telar (lógica), Panadería de Bruno (mates), Biblioteca de Sabina (temas y repasos), Tablón (tareas), Tienda de Coco, casa propia (interior y jardín), puente de Lía (`p.bridge`, `BRIDGE_GOAL`), Taller de obras, y desde el 21 dic 2026 la otra orilla (huerto, bulevar y granja), que Antonio encendió antes de lo previsto (8 ene): para verlo como las niñas en el modo prueba hay que encender «La otra orilla» en «Paquetes del pueblo».
- Paseo del alcalde: `VISIT` no nulo mientras papá recorre el pueblo; `save()` no toca la partida y los encargos se abren en modo `catalog`. **Todo lo nuevo que pueda cambiar la partida debe comprobar `VISIT`.**
- Órdenes del alcalde: todo lo que cambia papá pasa por `alcHaz(para, tipo, dato, texto)`; nunca se cambia una partida directamente desde el modo alcalde (detalle en `guia/alcalde-y-nube.md`).
- Diálogos: `say()` enseña uno solo a la vez y el segundo tapa al primero. No llames a `say` desde un `setTimeout` ni en paralelo; en el corral, usa `gcAviso`.

## Fichas por tema (`guia/`)

Cada parte del juego tiene su ficha con los nombres de funciones, datos guardados y reglas internas. **Léela antes de tocar esa parte y actualízala al cambiarla** (no se añade detalle a este archivo).

| Ficha | Qué cubre |
| --- | --- |
| `guia/pueblo.md` | Mundo y cámara, edificios, caminos, interiores, vecinos, tablón de corcho, buzones, buzón de ideas, música y noche |
| `guia/telar-panaderia-maestrias.md` | Ejercicios del telar y niveles de reto, panadería por escalones, maestrías 1-15, inventar para la hermana |
| `guia/biblioteca.md` | Temas (lecciones), libros por capítulos, material del cole y cuadernos antiguos |
| `guia/casa-y-jardin.md` | Suelo de la casa, muebles, jardín de césped, plantas, flores nuevas, encargos de ramos, objetos, la niña en el jardín, pizarra y pecera |
| `guia/alcalde-y-nube.md` | Nube y `Code.gs`, varias tablets, órdenes, modo alcalde, alcalde a distancia y códigos |
| `guia/taller-obras.md` | Taller de obras, planos y maquetas |
| `guia/otra-orilla-huerto.md` | Pueblo ampliado, almendro, robot del huerto, huerto vivo y el bulevar (árboles, glorieta, Bellota y Roque) |
| `guia/granja.md` | La granja entera (corral, cuidados, álbum, encargos, familias, retos, niveles, exóticos, perro, montar, logros) |
| `guia/laboratorio.md` | El laboratorio (apagado hasta que Antonio lo encienda): plano y obra, sala, equipo Teo, Mina y Nela, casos, preguntas, vitrina y validación |
| `guia/cafeteria.md` | La cafetería de Ulises (apagada hasta que Antonio la encienda): plano y obra, local que se desplaza, máquina de canciones y discos |
| `guia/canciones.md` | Las canciones del quiosco de música (apagado hasta que Antonio lo encienda): componer, cancionero, concierto del domingo |
| `guia/navidad.md` | Paquete de Navidad (árbol, tienda, Belén, Adviento, Reyes, Chispín, progreso) |
| `guia/maqueta.md` | El aspecto del juego (pueblo en maqueta): modelos 3D, fábrica de imágenes, `maqueta/` (motor y escena), cuentos de Roque y página de muestra `c/` |
| `guia/joyero.md` | El joyero (cuentas, gemas, joyas, legendarias, libro, encargos de pulseras y regalos) |
| `guia/casa-viva.md` | Paredes libres, muebles que hacen cosas y visitas de los vecinos |
| `guia/cumple.md` | La fiesta de cumpleaños (tarta en la plaza; el día lo pone papá, nunca va en el código) |
| `guia/registro-e-informe.md` | Registro diario, informe semanal y cómo pasarlo a la hoja |

## Paquetes

- Todo lo nuevo, temporal (Navidad, la feria) o permanente (Huerto, Laboratorio), es un paquete: un archivo en `paquetes/` que llama a `paquete({id, nombre, emoji, cuando, enchufes, recuerdos, info})`. La explicación completa está al principio de `js/nucleo/paquetes.js`.
- `cuando`: `'siempre'`, `'alcalde'` (lo enciende papá), `{desde:'12-15', hasta:'01-07'}` (cada año), `{desde:'2026-12-15', hasta:'2027-01-07'}` (una vez) o `{logro:()=>…}`. Papá puede forzar cualquiera en el modo alcalde («Paquetes del pueblo»).
- El núcleo pide a los paquetes lo que aportan con `enchufe(nombre, …)`. Hoy existen `tablon`, `taller`, `tienda`, `buzon`, `jardin`, `panaderia`, `prendas`, `vecino`, `vecinos` (explicados al principio de `js/nucleo/paquetes.js`) y `pueblo` (lo que el paquete pone en el pueblo en cada fotograma: `DECO`, ver `decoPueblo()` en `js/mundo/mundo.js`: fondo con clave, `adorna(c, tipo, o)` en árboles, tejados, vecinos, niñas…, entidades con profundidad, `encima` y luces de noche). Fuera de temporada `DECO` está vacío y el pueblo es idéntico (compruébalo con `pueblo_equiv.py`).
- Un paquete puede traer `pruebas: [{t, q}]`: salen como enlaces al modo prueba en el apartado «🧪 Probar lo nuevo» del modo alcalde.
- Lo que se gana en un paquete se guarda en `paqDatos(id)` (común) o `paqDatosNina(p,id)` (de cada niña) y nunca se borra. Lo que deba seguir viéndose fuera de temporada (un objeto comprado) va en `recuerdos`.
- Un paquete con errores no rompe el juego: se salta y el aviso sale en el modo alcalde.
- Para probar un paquete de temporada: `?prueba&fecha=2026-12-20`.
- El calendario de paquetes vive en las instrucciones vivas.
- La Gaceta (`paquetes/gaceta.js`) saca edición nueva cada lunes y jueves: 2 noticias, 1 dato curioso, 1 chiste, 1 adivinanza (la solución se ve desde el día siguiente) y 1 cartel del día. Para ampliarla, añade elementos al final de cada lista; el modo alcalde dice hasta qué día hay carteles nuevos.
- Paquetes hechos: Navidad, otra orilla, huerto, granja, Gaceta, encargos de ramos y bulevar (cada uno en su ficha; los ramos, en `guia/casa-y-jardin.md`; el bulevar, en `guia/otra-orilla-huerto.md`).

## Cómo probar

- **Antes de publicar, siempre:** `python3 pruebas/reglas.py` (partidas antiguas que se abren sin perder nada, paseo del alcalde que no toca las partidas, dos tablets que juntan su pueblo) y `python3 pruebas/recorrido.py`. Si una de las dos falla, no se publica.
- Cuando se cambie lo que se guarda (un campo nuevo, `migrate()`), haz una partida con la versión publicada antes del cambio (`python3 pruebas/hacer_partida.py <index.html de esa versión> pruebas/partidas/partida-<MMDD-HHMM>-<commit>.json`, con `git worktree`) y añádela a `pruebas/partidas/`. Nunca se borran las que hay.
- Un edificio, adorno o paquete nuevo en el pueblo: `python3 pruebas/pueblo_ligero.py` (que no se corte ningún dibujo, que se vea igual que dibujado en vivo y cuántos trazos cuesta).
- Cambios en el pueblo que no deberían cambiar nada: `python3 pruebas/pueblo_equiv.py <index.html> salida.json` con la versión anterior y la nueva, y `cmp` (dibujo de día y de noche, mapa y 1.800 toques de la niña y del alcalde).

- Playwright con Chromium por http (`pruebas/servidor.py`; con `file://` no cargan las imágenes y sale el dibujo de antes: `recorrido.py --sin-imagenes` prueba eso). Bloquea las fuentes de Google (`route('**/*googleapis*/**', abort)`), pulsa los diálogos con JS (`#dlg.on .dlgbtns button`) y llama con `void` a las funciones que esperan un diálogo.
- `python3 pruebas/recorrido.py` abre todas las pantallas, de día y de noche, y falla si hay errores. `python3 pruebas/revision.py` dice qué fallos de la revisión siguen pendientes.
- Para cambios que no deberían alterar nada (reorganizar, limpiar), `python3 pruebas/equivalencia.py index.html salida.json` juega una sesión fija con el azar y la hora fijados: compara la salida con la de la versión anterior (`cmp`) y debe ser idéntica.
- Crea perfiles de prueba con `newProfile(nombre, edad, color)`. La barra de prueba permite saltar días y dar botones o maestría.
- Revisa siempre que no haya `pageerror` y mira capturas de las pantallas tocadas.

## Para que escale

- Al añadir una zona o casa con actividades, comprueba esta lista: archivo propio con `edificio({...})` (y su pantalla y `open…()`); si cambia la partida, campo nuevo en `migrate()` con valor por defecto; nada cambia la partida con `VISIT` (el paseo tiene su `alcalde(ctx)`); lo común del pueblo, en `puebloDatos()` y `mezclaPueblo()`; si papá lo ajusta, orden en `ORD_SET_*`; si cuenta en el registro, `logAct()` y el informe; `version.py`; `reglas.py` y `recorrido.py` en verde.

- Cada zona o casa nueva es un módulo con su pantalla `<section id="scr-…">`, su apertura `open…()`, su requisito en `ZONE_REQ` o `MAST_UNLOCK` y, si da puntos, su área en `MAST` y su registro con `logAct()`.
- Un tipo de ejercicio nuevo se añade a `genEncargo`, a `TYPE_NAMES` y al catálogo de pruebas.
- Si un archivo de `js/` pasa de unos 40 KB, pártelo por temas dentro de su carpeta.
- Si cambia el formato del informe, sube la versión (`v2`) y mantén la lectura de la anterior.
- Al cambiar una parte, actualiza su ficha de `guia/`; si nace una parte nueva, crea su ficha y añádela a la tabla de arriba.
