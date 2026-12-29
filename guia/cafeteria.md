# La cafetería de Ulises

Ficha de Villaovillo para Claude (28 dic 2026). **Apagada hasta que Antonio encienda «La cafetería» en «Paquetes del pueblo».** Reglas y decisiones: «Cafetería» en las Instrucciones vivas.

## Hecho (fase 1)

- **Dos llaves, como el laboratorio:** `cfActiva()` (papá la enciende) y el plano (`CF_OBRA`: Panadería 8, 600 botones entre las dos). `cfLista()` = obra terminada. Está en el solar `s2` del bulevar (`bvSolarOcupado` quita el cartel de «Solar libre»). Para verla: `?prueba&cafe` o `?prueba&cafe=obra`.
- **Archivos:** `paquetes/cafeteria.js` (paquete, obra, Ulises, edificio, datos), `cafeteria-sala.js` (por dentro), `cafeteria-maquina.js` (máquina de canciones), `cafeteria-discos.js` (cómo suenan) y `cafeteria-discos-1.js` (las notas; lo escribe `herramientas/discos.py`). Todo empieza por `cf` o `CF`.
- **Local:** 1300×440, más ancho que la pantalla; `CS.cam` sigue a la niña. Ulises va detrás del mostrador: se dibuja y encima se repiten los trozos del fondo de `CF_BARRA` (si cambia la imagen `esc_caf`, revisarlos). Cada día vienen cuatro vecinos (`cfHoy`).
- **Máquina de canciones:** es un premio, no una actividad. Trocito de 15 segundos gratis; el disco cuesta 5 sellos o 40 botones (`cfConsigue`). Los conseguidos se ponen o se quitan de la música del pueblo (`cfSuena`, entradas de `SONGS` con `cf` y `solo`). También se escuchan las canciones del quiosco, que no van al pueblo.
- **Discos:** solo obras de dominio público, tocadas por el juego. Las notas salen de partituras CC0 del Proyecto Mutopia pasadas a MIDI. El sonido son grabaciones nota a nota de un piano de pared y de cuerdas en pellizco (VSCO 2 Community Edition, Versilian Studios, CC0), en `maqueta/img/s_piano.mp3` y `s_pizzicato.mp3`; las prepara `herramientas/sonidos.py` y sus notas y tiempos están en `CF_BANCO`. `cfCarga` las descarga la primera vez que hacen falta y `cfListoIns` hace esperar al disco. Si fallan, `cfNota` usa un oscilador de reserva.
- **Modelos:** `herramientas/maqueta/cafeteria.js` (`cafVivo`, `cf_maquina`, `esc_caf`, `ulises` los platos `cf_p_*` y las tartas por capas `cf_e_*`).
- **Pruebas:** `python3 pruebas/cafeteria.py` y `python3 pruebas/cafeteria_turno.py [carpeta]` (juega turnos enteros con las dos, con fallos, a medias y en vertical).

## Hecho (fase 2): el turno del día

- **Una mesa al día** (`cafeteria-turno.js`, `cfTurno`): se empieza hablando con Ulises. Elige qué cocinar (hasta dos cosas de su cesta del huerto y otra de la despensa) y pasa por comanda, obrador y cuenta. Todo sale de la misma mesa (`cfMesa`), que depende del día, de la niña y de los turnos hechos (`T.lv`): al salir a medias se guarda el paso y sigue igual. `CFT.run` corta el turno anterior si se sale de la pantalla.
- **Comanda** (`cafeteria-comanda.js`): Berta deduce con pistas (3 clientes; 4 desde el quinto turno). `cfPistas` crea las pistas y comprueba que solo hay una solución. Cintia recuerda 2 o 3 pedidos que se esconden y puede pedir que se los repitan.
- **Obrador** (`cafeteria-obrador.js`): Berta ajusta la receta (para 4 o para 6) y mide en balanza y jarra; desde el turno 4, un dato en kg o litros; desde el 6, a veces la balanza pesa también el bol. Cintia: hasta la raya, el doble o la mitad, las que faltan.
- **Cuenta** (`cafeteria-cuenta.js`): el tique lo hace Hilo y casi siempre tiene un error (`cfTique`: total, multiplicación, precio o cantidad; a veces está bien). Berta lo encuentra, calcula el total y da el cambio con céntimos; Cintia, con euros enteros (`r` en `CF_CARTA`).
- **Premio** (`cfCobra`, una vez): 5 botones, 2 más y una unidad menos de la cesta si es del huerto, y un sello. Lo cocinado se regala (noticia en el tablón) o va a casa: una mesita durante tres días en el primer hueco libre (`cfTartaCasa` y `cfTocaTarta`, llamadas desde `maqueta/casa.js` y `casa2.js`).
- **Registro:** `p.log[día].cf = [preguntas, bien a la primera]`; informe en `perfiles[i].paq.cafeteria`; apartado «☕ La cafetería» en el modo alcalde.

## Hecho (fase 3): la tertulia

- **Una por semana y niña** (`paquetes/cafeteria-tertulia.js`, `cfTertulia`): en la mesa de los sillones (`CF_COSA.tertulia`) o hablando con los dos vecinos de los sillones. Van en orden y no se salta ninguna: si una semana no viene o la deja a medias, sigue por ahí. El globito «!» (`cfGlobito`) avisa de que hay turno o tertulia.
- **Contenido:** `contenido/tertulias.js`, seis misterios (`nueve`) y seis cuentos (`seis`). Formato al principio del archivo; se amplía añadiendo al final. El modo alcalde dice cuántas quedan.
- **Berta:** testigos → verdad, falso o no se puede saber → lo que no cuadra → el final → la frase que Hilo se ha inventado en su resumen. **Cintia:** cuento en cuatro escenas → ordenarlas → dos preguntas → ¿tiene razón Hilo?
- **Guardado:** `cfD(p).te` (la de ahora) y `teh` (todas las hechas). Premio: 5 botones y un sello (`cfTePaga`). Registro: `p.log[día].ct`.
- **Prueba:** `python3 pruebas/cafeteria_tertulia.py [carpeta]` (revisa también que las historias estén bien escritas).

## Hecho (fase 4): el especial del sábado

- **Sábados y domingos, uno por semana y niña** (`paquetes/cafeteria-sabado.js`, `cfVitrina`): se toca la vitrina. Empezado, se puede terminar cualquier día. En `?prueba&cafe` está siempre abierto (`cfEsAbierto`).
- **La tarta:** `K = {b, c, a:[[adorno,x,z]], nm}`. Se dibuja por capas con `cfTartaDib` (imágenes `cf_e_b_*`, `cf_e_c_*`, `cf_e_a_*`, todas con el mismo centro). `cfDecora` es el taller: tocar la tarta pone un adorno y tocar un adorno lo quita.
- **Berta:** inventa la tarta con 8 adornos → suma lo que cuesta y lo reparte entre 8 trozos → calcula lo que se gana con tres precios (`CF_VENTAS`: la mejor respuesta cambia y Hilo siempre aconseja mal) y elige libremente → la caja: entra, sale y queda. Desde el tercer especial, uno de cada dos sábados llueve y se venden 4 trozos menos. Todos los números salen de `cfEsNum`.
- **Cintia:** decora un encargo (contar; luego la mitad; luego el doble) → inventa la suya → precio para ganar algo → cuenta la caja de 2 en 2, de 5 en 5 o de 10 en 10.
- **Guardado:** `cfD(p).es` (el de ahora), `esh` (las doce últimas tartas, en «Ver mis tartas») y `en` (cuántos lleva). Premio: 5 botones y un sello (`cfEsPaga`). Registro: `p.log[día].cs`. El dinero de la caja es del cuento: no se convierte en botones.
- **Prueba:** `python3 pruebas/cafeteria_sabado.py [carpeta]`.

## Falta

- Los otros once discos de la lista aprobada.
