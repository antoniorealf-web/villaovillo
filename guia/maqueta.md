# Pueblo en maqueta (estilo C)

Ficha de Villaovillo para Claude. En preparación desde el 22 dic 2026; **es una sorpresa para las niñas**: nada del juego la enlaza, la nombra ni la descarga hasta que Antonio decida el cambio.

- Idea: los modelos 3D se hacen aquí y a la tablet solo llegan imágenes (`.webp`). Sin giros de cámara. La tablet no carga three.js.
- `herramientas/maqueta/modelos.js`: los modelos (casas, árboles, vecinos, niñas). `mapa.js`: qué hay y dónde. `fabrica.html` y `fabrica.py`: sacan las imágenes con luz promediada de muchas direcciones (sombras suaves). El suelo lleva pintadas las sombras de todo lo que no anda.
- Cámara recta inclinada 36°. Un punto (x, y, z) cae en la pantalla en `x`, `z·SE − y·CE` (en unidades; 100 píxeles de imagen por unidad). Cada imagen trae su punto de apoyo en `mapa.json` (`img[nombre] = [ax, ay, ancho, alto]`).
- Las cabezas van inclinadas hacia arriba y, de lado, las niñas giran un poco hacia la cámara, para que se les vea la cara.
- Niña: `cintia_anda.webp`, 8 filas (direcciones; 0 = hacia la cámara, girando hacia la derecha) × 10 columnas (8 pasos, quieta, ojos cerrados).
- Profundidad (`pon()` en `c/index.html`): la base se queda en el suelo y lo alto se aparta del centro de la pantalla según su altura. Es la misma imagen, inclinada: no cuesta más.
- `c/`: página de prueba suelta para medir en la tablet de Cintia (Lenovo TB-X606F). No usa nada del juego ni guarda nada. Al cambiarla **no hace falta** `version.py` (el juego no la descarga).
- Si el suelo sale en negro, es que el navegador ha cortado el proceso: repite con `fabrica.py <carpeta> suelo`.
