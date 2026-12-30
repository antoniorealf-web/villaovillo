# Biblioteca: temas, libros por capítulos y cuadernos

Ficha de Villaovillo para Claude. Léela antes de escribir un tema nuevo, preparar capítulos o convertir material del cole.

## Temas de la Biblioteca (lecciones) — el formato para todo tema nuevo

Todo tema nuevo de la Biblioteca es una **lección** (no un cuaderno): un archivo por tema en `contenido/temas/<asignatura-tema>.js` que hace `window.TEMAS.push({...})`, cargado en `index.html` después de `contenido/cuadernos.js` (ejemplos: `figuras.js`, `democracia.js`, `egipcios.js`). El motor está en `js/zonas/lecciones.js`.

- Formato: `{id:'asignatura-tema', para:'6'|'9'|nombre, lang?:'ca', emoji, asignatura, titulo, libro:[{h, html}], preguntas:[{v:[3 formas]}]}`. Cada forma es una pregunta (`opcion`, `vf`, `ordenar` o uno de los tipos nuevos), con `exp` y `vis` (dibujo SVG) opcionales. El `id` no se cambia nunca.
- Tipos nuevos (desde el 9 dic 2026, `js/zonas/preguntas.js`, `PQ_TIPOS`; en un tema se escriben con los atajos `T`, `PA`, `ER`, `CA`, `HU`): `{t:'todas', q, opts, a:[…]}` (marca todas las buenas; en lecciones dice cuántas, en repasos no), `{t:'parejas', q, pares:[[izq,der]…]}` (3-5), `{t:'error', q, frases:[…], mal:i, exp}` («¿Dónde se equivoca Hilo?»), `{t:'cajas', q, cajas:[2-3], items:[[texto, caja]…]}` y `{t:'huecos', q, texto:'…___…', a:[…], banco:[…con alguna de sobra]}`. Desde el 10 dic 2026, `{t:'escribe', q:'…___…', a:[respuestas válidas]}` (atajo `E`): escribe la palabra; mayúsculas y espacios dan igual, los acentos no (`pista` avisa si solo falla el acento) y trae botones de à è é í ò ó ú ç l·l. Un fallo a la primera limpia la respuesta y deja otro intento (no cuenta como acierto).
- Cómo se escriben (Instrucciones vivas): V/F con un 40-50 % de verdaderas (la falsa cambia un solo dato clave); en opción, 4 opciones para el grupo 9, de largo parecido, y la buena como la más larga como mucho 1 de cada 4; por tema, unas 4 de opción, 2 V/F, 1 ordenar y 3 de los tipos nuevos. `node pruebas/temas.js -v` lo comprueba (los temas de antes del 9 dic están en `ANTIGUOS` y solo se revisa que estén bien hechos).
- Lo que se guarda de cada tema en `p.lec.t[id]`: `dias` (rondas perfectas), `ap`, `hoy` y, desde el 20 nov 2026, `tot` (hechas y a la primera), `q[i]` (por pregunta: veces, a la primera, última bien) y `r` (últimas rondas). Lo apunta `lecApunta` al terminar cada ronda; la ficha del alcalde (`fichaBiblio`) y el informe lo enseñan, y `lecCuesta` saca las que se le resisten.
- Desde el 17 dic 2026, `{t:'mapa', q, mapa:'espana', nivel:'grupo'|'prov', zona?:[comunidades], a:id}` (atajo `MP`): «toca en el mapa». Tocar solo marca la pieza en naranja (se puede cambiar); cuenta al pulsar «Comprobar». Si falla dos veces, Sabina enseña el mapa con la buena en verde y la suya en rojo (`solHTML`). Ids: comunidades `gal ast can pvs nav rio ara cat cyl mad clm ext val mur and bal cnr ceu mel`; provincias, su código INE (`'12'` Castellón).
- **10 preguntas × 3 formas** (la misma pregunta dicha de otra manera, para que no se aprenda la frase de memoria). El **libro** explica todo lo que se pregunta, con dibujos hechos por código cuando ayuden.
- Reglas (decididas el 18 nov 2026): ronda de 6 preguntas distintas; acierto = a la primera. 6/6 → 12 botones; 4-5 → 4; ≤3 → nada, se le enseñan los fallos y se le ofrece el libro. Si no hace 6/6, un segundo intento ese día; con 6/6 no hay más ese día. **Aprendido** = 2 rondas perfectas en días distintos (se acumulan); después solo sale en los **repasos** (6 preguntas de los temas aprendidos; 6/6 → 3, 4-5 → 1; 2 repasos al día). Tope de 24 botones al día en la Biblioteca. Maestría: 1 por acierto, solo en el primer intento del día de cada tema.
- **Idioma: español siempre**, salvo que Antonio diga expresamente otro. En valenciano se pone `lang:'ca'` (los botones Verdadero/Falso y la voz pasan a valenciano/catalán si la tablet tiene esa voz).
- Grupo 6: frases cortas, 3 opciones. Grupo 9: 3-4 opciones y alguna pregunta de «por qué».
- Antes de subirlo: `node pruebas/temas.js -v` en verde (desde el 30 dic 2026 también comprueba que el archivo se carga en `index.html`, que el `id` no se repite y que hay 10 preguntas o más con 3 formas) y prueba el libro y una ronda en el catálogo (`?prueba#catalogo`). Después enséñale el tema entero a Antonio: solo se publica con su visto bueno.

## Libros por capítulos (lectura)

Para un libro que una niña lee en papel: un archivo por libro en `contenido/temas/<autor>.js` (ejemplo: `gombrich.js`, «Breve historia del mundo», para Berta). Cada capítulo es un tema sin `libro`, con `serie:{id, titulo, autor, orden, abiertos:2, total}` y `rondas:1`. Una serie también sirve para un tema por sesiones con libro: `serie.parte` cambia «Capítulo» por otra palabra (ejemplo: `connectors.js`, «Els connectors» para Berta, 3 sesiones en valenciano con `abiertos:1` y `rondas` 2, 2 y 3).

- `serie.solo:true`: mientras esa parte no se aprenda no se abre ninguna de detrás. `serie.espera:true`: esa parte solo se abre con todas las anteriores aprendidas (desde el 17 dic 2026; ejemplo: `espana.js`).
- Siempre hay `abiertos` capítulos sin aprender a la vista (los primeros en orden); al aprender uno (1 ronda perfecta) se abre el siguiente. No se guarda nada nuevo: sale de lo aprendido.
- Los aprendidos entran en los repasos como cualquier tema. Si falla, Sabina le dice que vuelva a leer el capítulo en su libro (no hay libro en el juego).
- Preguntas escritas con nuestras palabras a partir del capítulo (nunca se copia el texto del libro): qué pasa, por qué, ordenar hechos, alguna palabra. 10 × 3 formas, como todo tema.
- Ve preparando capítulos por delante: cuando le queden 2 o 3 por abrir, avisa a Antonio y escribe los siguientes (Antonio vuelve a subir el libro en el chat; hecho hasta ahora: capítulos 1-12).

## Mapas (desde el 17 dic 2026)

- `contenido/mapas/`: `mapas.js` (el dibujo, `mapaSVG(id, opciones)`; las opciones están explicadas al principio), `espana-datos.js` (las 52 provincias ya proyectadas, con Canarias en recuadro; **no se edita a mano**: lo genera `herramientas/mapas/generar-espana.js` con datos del IGN, CC BY 4.0) y `espana.js` (comunidades: provincias, color y capital). Se cargan antes de los temas; `pruebas/temas.js` también los carga.
- En un libro: `mapaSVG('espana',{zona:['val'], nivel:'prov', nombres:true, capitales:true, capCom:true})`. En las preguntas, el tipo `mapa` (arriba).
- Versión de Cintia: `temas/espana-cintia.js`, «España en el mapa» (4 sesiones de una en una: el mapa y España, las comunidades, nuestra comunidad y sus provincias, un viaje por España). Explica cada palabra en un recuadro 📘 y sus preguntas de mapa van en colores (`color:true`). El contorno grueso marca la pieza tocada también en los mapas de colores.
- Primer tema con mapas: `temas/espana.js`, «España: comunidades y provincias» (Berta, 9 sesiones; la 1 sola, luego de dos en dos, y la 9 de repaso final cuando estén las 8 y con 3 rondas). Nombres de provincias y capitales en castellano (Gerona, Lérida, La Coruña, Orense, Vizcaya, Guipúzcoa, Vitoria), con el oficial o el de la otra lengua entre paréntesis en el libro (decidido el 17 dic 2026).

## Material del cole

El material del cole se convierte siempre en un **tema** (lección con libro, arriba), no en un cuaderno.

## Cuadernos (formato antiguo)

Solo para mantener los que ya hay (`ej-estaciones` y `ej-vertebrados`, que las niñas usan: no se borran). Formato de `contenido/cuadernos.js`: `{id, para:'6'|'9'|'todas'|nombre, emoji, asignatura, titulo, preguntas:[…]}`. Tipos de pregunta: `{t:'opcion', q, opts, a, exp?}`, `{t:'vf', q, a:true|false, exp?}` y `{t:'ordenar', q, items}` (con los items en el orden correcto). De 6 a 10 preguntas, solo con lo que pone el material. Grupo 6: frases cortas y 3 opciones. Grupo 9: 3 o 4 opciones y alguna pregunta de «por qué». Pon una `exp` corta en las preguntas difíciles. Usa ids estables (`asignatura-tema`): si se cambia un id, se pierde la repetición espaciada de ese cuaderno.
