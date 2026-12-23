# La casa viva

Ficha de Villaovillo para Claude. Léela al tocar las paredes de la casa, lo que hacen los muebles o las visitas de los vecinos. Decidido con Antonio el 23 dic 2026; se estrena con el estilo nuevo. De momento solo se carga en la página escondida. El suelo, los muebles y la pecera siguen en `guia/casa-y-jardin.md`.

- Archivo: `maqueta/casa2.js` (paquete `casaViva`). Reasigna `roomClick`, `roomGente`, `roomAndar`, `roomMover`, `drawGenteRoom`, `renderRoomPanel`, `openHouse`, `casaTiene`, `casaCuenta` y `drawWallItem`; el cuarto se dibuja en `drawRoom` de `maqueta/casa.js`. El día del estreno se integra en `js/zonas/casa/`.
- **Sala larga (sin flechas):** la sala mide 2420 (x de -760 a 1660): tres tramos seguidos `q` = -1, 0 y 1, y el de siempre es el 0. La vista sigue a la niña (`GD.camX`, en `roomMover`); también se arrastra con el dedo (`GD.pan`) y solo salen flechas mientras se colocan o se mueven cosas (`cvColoca`). Fondos `pared_<papel>` y `piso_<suelo>` de 2420×600.
- **Muebles en los tramos nuevos:** `p.room.z[q] = {suelo, alf}` (40 casillas cada uno); los del 0 siguen en `p.room.suelo` y `alf`. Se leen con `cvZR(R,q)` y las funciones de `suelo.js` valen para cualquiera dentro de `cvZona(q, …)` (coordenadas locales: x − 760·q).
- **Paredes:** Las cosas siguen en `p.room.wl` (ahora puede pasar de 6) y su sitio en `p.room.wp[i] = {q, x, y, en, d, ap}`. Sin `wp`, las seis primeras están en `WALL_SLOTS`: no hay conversión y una versión antigua sigue leyendo `wl`. Tamaños en `CV_TAM`; `cvBusca` da el sitio libre más cercano. Algo nuevo para la pared: `FURN` (`z:'wall'`), `CV_TAM` y su modelo `m_<clave>`.
- **Tocar usa, nunca quita.** Para mover o quitar, el botón «Mover o quitar cosas» (`cvCoge`: va a la cesta y se queda en la mano).
- Cosas nuevas: balda (3 cosas pequeñas, `en`), marco (`d`: tela, cuadro o postal), ventana, lamparita, canario, cartel con su nombre, vitrina (joyas del joyero) y tocadiscos.
- Lo que hacen: sofá y silla (se sienta), cama (duerme), lámparas (`ap`: 1 apagada, 2 encendida, sin valor automática), piano (`cvPiano`: 4 canciones de dominio público con guía y componer la suya, `mus`), caballete (`cvPinta`: hasta 8 cuadros en `pint`, JPEG de 320×245), estantería, reloj (leer la hora), mapa (postales de Roque), espejo (aspecto), ventanas (pájaro o estrella fugaz). Lo demás, una frase y un sonido (`CV_GRACIA`).
- **Visitas** (`cvVisita`): más o menos un día de cada dos, si hay al menos 3 cosas en casa; sale del día y de la niña, igual en las dos tablets. Una pregunta al día sobre su propia casa (`cvPregunta`): 2 botones y 1 de maestría de Panadería si acierta, 1 botón si no. Firma en el libro de visitas (`lib`).
- De visita o en el paseo del alcalde se puede usar todo, pero no se guarda nada (`mine`).
- Registro: `p.log[día].cv`. Informe: `perfiles[i].paq.casaViva`. El modo alcalde enseña los cuadros.
- Prueba: `python3 pruebas/casa_viva.py [carpeta]`.
