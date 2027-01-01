# Cumpleaños

Ficha de Villaovillo para Claude (`paquetes/cumple.js`). Siempre activo, pero sin fecha no enseña nada.

- **Nunca se escribe en el repositorio la fecha ni el nombre**: papá pone día, velas y mensaje en el modo alcalde («🎂 Cumpleaños»), con la orden `paq` → `cumple.dia` `{md, v, y, m}` (sirve desde el móvil).
- `cuFiesta(p)` dice si hay fiesta (el día y `CU_ESPERA` días más si no ha soplado las velas). Las velas suben una cada año.
- Plaza: edificio `tartaCumple` (`CUP`), dibujado por código sin contorno, no tiene modelo de la maqueta. `openTarta()`: velas que se tocan, regalo (`fu_cu_globos`, 30 botones, mensaje). `cuAviso` avisa una vez al entrar. Los vecinos felicitan con el enchufe `vecino`.
- Guardado: `p.paq.cumple` = `dia`, `dado[año]`, `aviso`. Un solo regalo por año.
- Prueba: `python3 pruebas/cumple.py [carpeta de capturas]`.
