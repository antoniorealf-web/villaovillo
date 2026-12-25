# El laboratorio

Ficha de Villaovillo para Claude. **En preparación desde el 25 dic 2026 y apagado para las niñas**: ven el solar de «Laboratorio · muy pronto». Reglas y decisiones: apartado «Laboratorio» de las Instrucciones vivas. Guion del primer caso (gravedad): https://claude.ai/artifact/ArqXi4i5u5P5sJX1FkXMgq

- **Verlo:** `?prueba&fecha=2027-02-10&lab` (la barra de prueba trae «Ir al laboratorio», que termina el puente). `LAB_PRUEBA` solo es cierto en el modo prueba. En «Paquetes del pueblo» sale apagado; no encenderlo hasta el estreno.
- **`paquetes/laboratorio.js`:** paquete `laboratorio`, edificio `labVivo` (en `AMP.zonas.lab`; puerta 2541,1284), el equipo (`LAB_EQ` = teo, mina, nela; se añaden a `NPCS`, `NPC_DRAW`, `EMO2NPC`…) y quién pasea hoy (`labPasea`, enchufe `vecinos`).
- **`paquetes/laboratorio-sala.js`:** pantalla `scr-lab`, sala de 760×440. La niña anda por la franja `LAB_SUELO`; `labToca` lleva hasta un personaje (`LAB_SITIO`) o una cosa (`LAB_COSA`) y al llegar pasa algo. Dentro están siempre los tres.
- **Datos:** `paqDatosNina(p,'laboratorio')` = `{vista, vit:{manzana,barco,farol,fosil}}`. Con `VISIT` no se guarda nada (entra el alcalde).
- **Imágenes:** modelos en `herramientas/maqueta/laboratorio.js`. `labVivo` (edificio), `lb_camino` (parche de suelo con el camino, encima del suelo ya hecho), `esc_lab` (sala, con la pantalla apagada y la vitrina vacía), `lb_*` (objetos de la vitrina, martillo y pluma), hojas `teo|mina|nela` y `vg_*`. Se piden solo con el laboratorio encendido (`MQ_LUEGO`). Hay versión nevada del edificio, el camino y el equipo. Se añaden con `herramientas/maqueta/anade.py` (no con `junta.py`, que lo rehace todo).
- **Falta:** motor de casos y el de la gravedad, vídeo de la Luna (NASA, dominio público), obra de 600 botones con plano en Biblioteca 9 (hoy `ZONE_REQ.lab` dice 6), premio de la vitrina, experimentos de casa validados por el alcalde (15 + 15 botones), registro e informe.
