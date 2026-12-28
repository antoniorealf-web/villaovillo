/* Lista de imágenes del pueblo: nombre → modelo. Opciones: ran (colores que se tiñen en la tablet), sombra (imagen de sombra aparte, para lo que no está siempre) */
import * as M from './modelos.js'; import * as E from './edificios.js'; import * as N from './vecinos.js'; import { PLANTAS, tiovivo, noria } from './plantas.js'; import { NAVIDAD, HNAV, FNAV } from './navidad.js'; import { ACUARIO, PECES, FAQ } from './acuario.js'; import { GRANJA } from './animales.js'; import { DENTRO, FONDOS as F0 } from './dentro.js'; import { INTERIOR, ESCENAS } from './interiores.js'; import { LAB, LAB_FONDO, LAB_GENTE } from './laboratorio.js'; import { CAF, CAF_FONDO, CAF_GENTE } from './cafeteria.js'; const FONDOS = { ...F0, ...ESCENAS, ...LAB_FONDO, ...CAF_FONDO }; import { JOYAS } from './joyas.js';
const S = { sombra: 1 };
export const PIEZAS = {
  taller: [E.telar], tienda: [E.tienda], ayto: [E.ayto],
  panaderia: [() => E.hogar({ wall: '#ffeccb', roof: '#f79a42', roof2: '#ffb868', roofD: '#c96f28', door: '#a4643a', aw: '#ff9a3d', t: 'Panadería', ch: 1, cajas: 1, w: 3 })],
  biblio: [() => E.hogar({ wall: '#e8effc', roof: '#4f82d6', roof2: '#6d9ee8', roofD: '#365fa6', door: '#a4643a', t: 'Biblioteca', columnas: 1, libros: 1, viga: '#cfd8ea', w: 3, sw: 1.9 })],
  casaNina: [E.casaNina, { ran: 1 }], buzon0: [() => E.buzonNina(0), { ran: 1 }], buzon1: [() => E.buzonNina(1), { ran: 1 }],
  casa_bellota: [E.bellotaCasa], casa_roque: [E.roqueCasa], obras: [E.obras], tablon: [E.tablon], tend: [E.tendedero],
  pozo: [M.pozo, S], fuente: [E.fuente, S], reloj: [E.reloj, S], quiosco: [E.quiosco, S], fuentePeces: [E.fuentePeces, S],
  granero: [E.granero, S], gallinero: [E.gallinero, { ran: 1, sombra: 1 }], abrevadero: [E.abrevadero, S], vallaG: [() => E.valla(6, '#fff6e6', .66), S], vallaGF: [() => E.valla(5, '#fff6e6', .577), S], vallaL: [() => E.vallaLado(8), S], obraSolar: [E.obraSolar, S],
  caseta: [E.caseta, S], espanta: [E.espanta, S], girasol: [E.girasol, S], vallaH: [() => E.valla(14, '#ecd2a4', .609), S], vallaHF: [() => E.valla(6, '#ecd2a4', .613), S], vallaHL: [() => E.vallaLado(13, '#ecd2a4', .735), S],
  letrero: [() => E.letrero(2.2), S], letreroG: [() => E.letrero(3.4), S], letreroP: [() => E.letrero(1.3), S],
  arbol: [() => M.arbol(null, 29)], arbol2: [() => M.arbol(null, 53)], pino: [() => M.pino(9)], pino2: [() => M.pino(44)],
  spot0: [() => M.arbol('#ff9d3a', 5), S], spot1: [() => M.arbol('#ee4f49', 17), S], arbustoS: [() => M.arbusto(true), S],
  arbusto: [() => M.arbusto(false)], arbustoF: [() => M.arbusto(true)], roca: [E.roca], banco: [M.banco], farola: [M.farola, S],
  almendro_flor: [() => E.almendro('flor')], almendro_hoja: [() => E.almendro('hoja')], almendro_fruto: [() => E.almendro('fruto')], almendro_otono: [() => E.almendro('otono')], almendro_dormido: [() => E.almendro('dormido')],
  a_frondoso: [() => M.arbol(null, 71), S], a_pino: [() => M.pino(31), S], a_palmera: [() => E.arbolDe(['#4f9c49', '#62b356', '#74c564'], 0, 3, 'palmera'), S], a_naranjo: [() => M.arbol('#ff9d3a', 13), S], a_limonero: [() => M.arbol('#ffe14a', 19), S], a_cerezo: [() => E.arbolDe(['#ee9fbd', '#ffd5e4', '#fbc0d5', '#fff0f5'], 0, 23), S], a_arcoiris: [() => E.arbolDe(['#ff8a80', '#ffd24a', '#8bd572', '#6fc3ff', '#b592f5', '#ff9ec0'], 0, 27), S], a_olivo: [() => E.arbolDe(['#7f9a72', '#9fb58e', '#b3c6a2', '#8ba57d'], { c: '#4a5a3a', r: .05, n: 18 }, 33, 'olivo'), S], a_jacaranda: [() => E.arbolDe(['#8a63c9', '#b592f5', '#a57fe0', '#cdb4fa'], 0, 37), S], a_magnolio: [() => E.arbolDe(['#2f7a4a', '#3f9450', '#4aa35a', '#3a8a4e'], { c: '#ffffff', flor: 1, n: 11 }, 41), S], a_brote: [E.brote, S],
  baranda: [() => E.puente('frente')], barandaB: [() => E.puenteBulevar('frente')], pato: [E.pato]
};
Object.assign(PIEZAS, PLANTAS, DENTRO, INTERIOR, NAVIDAD, JOYAS); Object.assign(PIEZAS, ACUARIO, LAB, CAF); Object.assign(FONDOS, FNAV, FAQ); // huerto, jardín y árboles según el mes
/* hojas de gente. Niñas: 8 pasos, quieta, ojos cerrados, saluda, sentada, sentada agarrada, a caballo. vg_ = vecinos grandes, quietos (diálogos y mostradores) */
export const HOJAS = { ...GRANJA, rueda: { f: c => E.rueda(c / 6 * 6 / 6), n: 6, p: 100, giros: [0] } }; HOJAS.g_tiovivo = { f: c => tiovivo(c / 30), n: 30, p: 100, giros: [0] }; HOJAS.g_noria = { f: c => noria(c / 28), n: 28, p: 100, giros: [0] }; const G5 = ['rosa', 'tomas', 'coco', 'bruno', 'lia', 'rufo', 'nube', 'hilo', 'alcalde', 'bellota', 'roque', ...LAB_GENTE, ...CAF_GENTE];
for (const k of G5) HOJAS[k] = { f: c => N.vecino(k, c < 4 ? c / 4 : null, c === 5), n: 6, p: 100, luz: 1.45 }; for (const k of [...G5, 'remedios', 'sabina']) HOJAS['vg_' + k] = { f: c => N.vecino(k, null, c === 1), n: 2, p: 150, giros: [0, .55], luz: 1.45 };
for (const k of ['coco', 'bruno', 'sabina', 'lia', 'rufo', 'rosa']) HOJAS['vt_' + k] = { f: c => N.vecino(k, null, c === 1), n: 2, p: 300, giros: [0], luz: 1.45 }; // detrás del mostrador, muy grandes
for (const k of ['coletas', 'melena', 'corto', 'mono']) HOJAS['nina_' + k] = { f: c => N.heroina(k, c < 8 ? c / 8 : null, c === 9, [, , 'saluda', 'sienta', 'arriba', 'monta'][c - 8]), n: 14, p: 120, m: 1, luz: 1.45 };
/* joyas puestas (maqueta/joyero.js): jn_<clase>_<peinado>, las mismas casillas que nina_* */
for (const j of ['corona', 'tiara', 'colgante', 'broche', 'pendientes', 'pulsera']) for (const k of ['coletas', 'melena', 'corto', 'mono']) { const f = x => c => N.heroina(k, c < 8 ? c / 8 : null, c === 9, [, , 'saluda', 'sienta', 'arriba', 'monta'][c - 8], x); HOJAS[`jn_${j}_${k}`] = { f: f(j), base: f(), n: 14, p: 120, m: 1, luz: 1.45 }; }
Object.assign(HOJAS, HNAV, PECES);
export { M, E, N, FONDOS };
