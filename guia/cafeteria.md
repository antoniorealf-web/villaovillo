# La cafetería de Ulises

Ficha de Villaovillo para Claude (28 dic 2026). **Apagada hasta que Antonio encienda «La cafetería» en «Paquetes del pueblo».** Reglas y decisiones: «Cafetería» en las Instrucciones vivas.

## Hecho (fase 1)

- **Dos llaves, como el laboratorio:** `cfActiva()` (papá la enciende) y el plano (`CF_OBRA`: Panadería 8, 600 botones entre las dos). `cfLista()` = obra terminada. Está en el solar `s2` del bulevar (`bvSolarOcupado` quita el cartel de «Solar libre»). Para verla: `?prueba&cafe` o `?prueba&cafe=obra`.
- **Archivos:** `paquetes/cafeteria.js` (paquete, obra, Ulises, edificio, datos), `cafeteria-sala.js` (por dentro), `cafeteria-maquina.js` (máquina de canciones), `cafeteria-discos.js` (cómo suenan) y `cafeteria-discos-1.js` (las notas; lo escribe `herramientas/discos.py`). Todo empieza por `cf` o `CF`.
- **Local:** 1300×440, más ancho que la pantalla; `CS.cam` sigue a la niña. Ulises va detrás del mostrador: se dibuja y encima se repiten los trozos del fondo de `CF_BARRA` (si cambia la imagen `esc_caf`, revisarlos). Cada día vienen cuatro vecinos (`cfHoy`).
- **Máquina de canciones:** es un premio, no una actividad. Trocito de 15 segundos gratis; el disco cuesta 5 sellos o 40 botones (`cfConsigue`). Los conseguidos se ponen o se quitan de la música del pueblo (`cfSuena`, entradas de `SONGS` con `cf` y `solo`). También se escuchan las canciones del quiosco, que no van al pueblo.
- **Discos:** solo obras de dominio público, tocadas por el juego. Las notas salen de partituras CC0 del Proyecto Mutopia pasadas a MIDI. `cfNota` usa un solo oscilador por nota para no pesar.
- **Modelos:** `herramientas/maqueta/cafeteria.js` (`cafVivo`, `cf_maquina`, `esc_caf`, `ulises`).
- **Prueba:** `python3 pruebas/cafeteria.py`.

## Falta

- El turno del día (comanda, obrador y cuenta, en euros): 5 botones, 2 más si usan algo de su huerto, y un sello (`cfD(p).sel`). La tarta se regala o se lleva a casa.
- Tertulia semanal y especial del sábado.
- Los otros once discos de la lista aprobada.
- Registro e informe (`logAct`), y avisos en el tablón.
