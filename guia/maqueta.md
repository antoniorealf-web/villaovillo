# Pueblo en maqueta (estilo C)

Ficha de Villaovillo para Claude. En preparación desde el 22 dic 2026; **es una sorpresa para las niñas**: nada del juego la enlaza, la nombra ni la descarga hasta que Antonio decida el día. Se cambia **todo de golpe**.

Decidido por Antonio (22 dic 2026): profundidad «Suave» de serie y un ajuste en el modo alcalde; le gustan casas y personajes; el pueblo conserva la distribución actual. Medida de la tablet de Cintia con la primera prueba: 48 · 53 · 58 imágenes por segundo.

## Cómo está hecho
- Los modelos 3D se hacen aquí y a la tablet solo llegan imágenes. Sin giros de cámara. La tablet no carga three.js.
- **`herramientas/maqueta/`** (fábrica): `modelos.js` (base: casa, árboles), `edificios.js`, `vecinos.js` (vecinos y niñas), `pueblo.js` (catálogo `PIEZAS`: nombre → modelo), `suelo.js` (el suelo por trozos; todo sale de la posición para que casen), `pueblo.json` (posiciones sacadas del juego), `fabrica.html/.py` (sacan las imágenes), `junta.py` (las pone en `maqueta/img/`), `pagina.py` + `muestra.js` (hacen `c/index.html`).
- **`maqueta/`** (lo que usará el juego): `motor.js` (cargar, teñir, colocar, profundidad, suelo por baldosas, andares), `escena.js` (qué se dibuja: réplica de `drawVillage()`, `drawNight()` y del mapa), `enchufa.js` (se carga la última y reasigna `resizeVillage`, `drawVillage`, `handleWorldTap`, `openMap` y `renderAlcalde`), `img/` (imágenes y `mapa.json`).
- **`c/`**: página escondida = el `index.html` de verdad + `maqueta/`, con guardado aparte (todas las claves llevan `maqueta:` delante), siempre en modo prueba, 10 feb 2027 y sin service worker. No se edita a mano: `python3 herramientas/maqueta/pagina.py` (repetir si cambia `index.html` o algo de `maqueta/`). No hace falta `version.py`.

## Medidas
- 1 unidad = 68 píxeles del mundo del juego = 100 píxeles de imagen. Punto (x, y) del juego → `x/68`, `y/(68·SE)` (`SE = sen 36°`). Las posiciones, caminos y toques son los del juego: no cambian.
- Cada imagen trae su punto de apoyo (`img[n].a = [ax, ay, ancho, alto]`), su sombra aparte si no está siempre (`s`), sus luces de noche (`luz`) y el sitio del cartel (`rot`). Las sombras de lo que está siempre (bosque, casas, bancos) van pintadas en el suelo: **si se mueve algo de eso en el juego, hay que rehacer `pueblo.json` y el suelo**.
- Color por niña: la imagen va en gris y `n.m.webp` dice qué parte lleva cada color (`mqTinte`): casa (tejado, puerta, paredes), buzón, gallinero, niña (pelo, vestido, piel). Peinados: `nina_coletas`, `nina_melena`, `nina_mono`, `nina_corto`.
- Hojas de andar: 5 filas (hacia la cámara → de espaldas; la izquierda, en espejo) × pasos + quieto + ojos cerrados.
- Profundidad (`mqPon`): la base no se mueve y lo alto se aparta del centro de la pantalla. `DB.hondo` = `no|suave|media|fuerte`.
- Lo alto se vuelve transparente si la niña queda detrás. Tocar un tejado cuenta como tocar el edificio.
- Velocidad: las baldosas del suelo se guardan ya a la medida de la pantalla; las sombras van recortadas. En este ordenador sin tarjeta gráfica: 53 de día y 27 de noche (la versión actual, 60 y 38).

## Falta para el estreno
1. Con dibujo de siempre todavía: verduras del huerto, plantas de los jardines, animales y perro de la granja, puente a medio hacer, y el interior de todas las zonas.
2. Navidad (nieve, árbol, Belén, Reyes, Chispín) y `DECO.adorna` / `sinFlores`: hoy, en temporada, los paquetes se verían con su dibujo de siempre.
3. Lo que se construya nuevo (laboratorio, solares) necesita su pieza.
4. Ensayo con copias de las partidas reales de las niñas.
5. El día del estreno: integrar `enchufa.js` en `js/mundo/`, `DB.hondo` en `ORD_SET_PUEBLO`, `puebloDatos()` y `mezclaPueblo()`, `maqueta/img` en la lista de `version.py`, y pasar todas las pruebas.

## Avisos
- three.js: ver la cabecera de `fabrica.py` (`lib/` no se sube). Unos 35 minutos para sacarlo todo. Si el suelo sale en negro, repite con `fabrica.py <carpeta> suelo`.
