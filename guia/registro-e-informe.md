# Registro e informe semanal

Ficha de Villaovillo para Claude. Léela cuando Antonio pegue un texto que empiece por «VILLAOVILLO-INFORME» o al cambiar lo que se apunta.

- El juego guarda por día y por niña `p.log[fecha] = {t:[hechos,3★], p:[hechos,bien], b:[hechas,bien], ta, ty:{tipo:n}, cu:[cuadernos], e:botones ganados acumulados, m:[maestría telar, pan, bib acumuladas]}` y los minutos en `p.play[fecha]` (en segundos).
- Paquetes en el registro: `p.log[día]` también lleva `h`/`hw` (huerto: retos y trabajos) y `gc`/`ge`/`ga` (granja: comidas, encargos y álbum), `lb` (laboratorio: visitas terminadas y preguntas al equipo) y `ca` (canciones nuevas del quiosco), `cf` (turnos de la cafetería: preguntas y bien a la primera) `ct` (tertulias, igual) y `cs` (especial del sábado, igual). Cada paquete con `informe(p)` añade sus datos en `perfiles[i].paq[id]` del informe (hoy `huerto` y `granja`); al resumir la semana, coméntalos en una línea si hay datos.
- En el modo alcalde, «Informe para Claude» copia un texto que empieza por `VILLAOVILLO-INFORME v1 <fecha>` seguido de un JSON (`buildReport()`).
- Cuando Antonio pegue un informe (desde ahora puede traer también `ideas`, del buzón de ideas):
  1. Lee la hoja Registro (pestaña Diario) y añade solo los días que falten, una fila por niña y día. Columnas: Fecha, Niña (el nombre del perfil), Minutos (`min`), Telar hechos y 3★ (`t`), Panadería hechos y bien (`p`), Biblioteca hechas y bien (`b`), Tareas (`ta`), Botones ganados (diferencia de `e` con el día anterior registrado), Maestrías (`m`, acumuladas), Notas, Semana (lunes de esa semana).
  2. La fila 5 de la pestaña Resumen tiene los nombres (Berta y Cintia): las fórmulas buscan esos nombres en la columna Niña. Si los perfiles del juego se llaman distinto, usa los nombres de la fila 5 al escribir en Diario.
  3. Si el informe trae cuadernos con actividad, actualiza la pestaña Cuadernos (`sabidas`, `flojas`). Los temas que se le resisten (`flojas` de cada tema) se comentan en el resumen.
  - El informe trae hasta 120 días: usa solo los que falten en Diario.
  4. Resume la semana en 4-6 líneas: tiempo, áreas fuertes y flojas, lo que se le atasca y una sugerencia (tipo de reto, cuaderno nuevo, ajuste de economía).
- Las semanas de la pestaña Semanal llegan hasta mayo de 2027: amplíalas copiando la última fila cuando haga falta.
