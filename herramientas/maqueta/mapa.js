/* El trozo de pueblo de la prueba: qué hay y dónde (x, z en unidades). [nombre, imagen, x, z, giro, radio que no se pisa] */
import * as M from './modelos.js';
export const SUELO = { x0: -16, x1: 16, z0: -10.5, z1: 11 };
export const rio = z => 10.7 + Math.sin(z * .42) * .7;
export const CAMINOS = [[[-16, .3], [-8, .1], [0, 0], [16, .2]], [[0, -10.5], [.2, -5], [0, 0], [0, 6.6]], [[-10.4, 6.8], [-4, 6.7], [0, 6.6], [5.4, 6.7]], [[-10.2, .1], [-10.3, 3.4], [-10.4, 6.8]], [[-9.6, -2.6], [-9.6, .1]], [[-4.9, -2.4], [-4.7, .1]], [[5, -2.4], [4.8, .1]]];
export const PLAZA = { x: 0, z: 0, r: 2.5 };
export const TIPOS = {
  panaderia: () => M.casa({ wall: '#ffeccb', roof: '#f79a42', roof2: '#ffb868', roofD: '#c96f28', door: '#a4643a', aw: '#ff9a3d', t: 'Panadería', ch: 1, cajas: 1, w: 3 }),
  biblioteca: () => M.casa({ wall: '#e8effc', roof: '#4f82d6', roof2: '#6d9ee8', roofD: '#365fa6', door: '#a4643a', t: 'Biblioteca', columnas: 1, libros: 1, viga: '#cfd8ea', w: 3, sw: 1.9 }),
  berta: () => M.casa({ wall: '#dfeefd', roof: '#4a8fdc', roof2: '#6facec', roofD: '#346eb0', door: '#3f7cc8', t: 'Berta', ch: 1, acc: '#4a8fdc', viga: '#fffaf0', sw: 1.3 }),
  cintia: () => M.casa({ wall: '#fde2dc', roof: '#e4574f', roof2: '#f27a70', roofD: '#b13e38', door: '#cc4841', t: 'Cintia', ch: 1, acc: '#e4574f', viga: '#fffaf0', sw: 1.3 }),
  telar: () => M.casa({ wall: '#f8dfba', roof: '#d9534f', roof2: '#ea726b', roofD: '#a93c38', door: '#8a5432', t: 'Telar', ch: 1, acc: '#4a8fdc', w: 3.1, sw: 1.3 }),
  obras: () => M.casa({ troncos: 1, wall: '#c58d55', roof: '#93683f', roof2: '#a87a4c', roofD: '#6b4a2b', door: '#7a4e2a', t: 'Taller de obras', ch: 1, w: 3, sw: 2.4 }),
  naranjo: () => M.arbol('#ff9d3a', 5), manzano: () => M.arbol('#ee4f49', 17), arbol: () => M.arbol(null, 29), pino: () => M.pino(9), pino2: () => M.pino(44),
  arbusto: () => M.arbusto(false), arbustoF: () => M.arbusto(true), pozo: M.pozo, farola: M.farola, banco: M.banco, buzonB: () => M.buzon('#4a8fdc'), buzonC: () => M.buzon('#e4574f'), rueda: M.rueda, barandilla: () => M.puente('frente'),
  oveja: M.oveja, alcalde: M.alcalde, bertaNina: () => M.nina('#4a8fdc', null, false), bertaCierra: () => M.nina('#4a8fdc', null, true)
};
const A = []; const p = (t, x, z, g = 0, r = .45) => A.push({ t, x, z, g, r });
p('panaderia', -4.6, 4.3, .16, [1.75, 1.35]); p('biblioteca', 4.7, 4.3, -.16, [1.75, 1.35]); p('cintia', -12.9, 3.9, .3, [1.7, 1.35]); p('berta', -9.7, -4.3, .14, [1.65, 1.3]); p('telar', -4.8, -4.2, .1, [1.8, 1.35]); p('obras', 5.1, -4.2, -.12, [1.75, 1.35]);
p('rueda', 7.7, -3.7, -.12, .7); p('pozo', 0, -.85, 0, .8); p('buzonC', -11.1, 5.1, .4, .3); p('buzonB', -7.8, -2.5, 0, .3);
p('banco', -2.75, 1.7, .9, .5); p('banco', 2.75, 1.7, -.9, .5);
[[-1.25, 3], [1.25, 3], [-1.2, -3], [1.2, -3], [-7, 1.2], [7.4, 1.25]].forEach(([x, z]) => p('farola', x, z, 0, .2));
[['naranjo', -2.5, -2.2], ['manzano', 2.6, -2.5], ['naranjo', -7.4, 3], ['manzano', 8.1, 5.6], ['arbol', -1.95, 8.9], ['naranjo', 3, 9], ['arbol', -7.6, 9], ['manzano', -14.6, -1.7], ['arbol', 7.9, 9.2], ['arbol', -12.8, 9.2], ['naranjo', 14.2, 3.2], ['arbol', 13.3, 7.2], ['manzano', 14.4, -4], ['arbol', -7.2, -2.1]].forEach(([t, x, z], i) => p(t, x, z, i * 1.1, .4));
[[-14.6, -7.6], [-12.6, -8.6], [-13.6, -5.9], [-7.3, -8.4], [-5.4, -9], [-3.2, -8.3], [-1.7, -9.3], [2, -8.9], [3.8, -8.5], [6.2, -9], [8.2, -8.2], [13, -8.3], [14.8, -7], [13.2, -6], [-10.8, -9.3], [-15.2, -4]].forEach(([x, z], i) => p(i % 2 ? 'pino' : 'pino2', x, z, i, .45));
[[-2.7, 7.9, 1], [2.1, 5, 0], [-6.9, 5.2, 1], [6.9, 3.4, 1], [-2.3, 3.4, 0], [8.2, .95 + .6, 1], [-12.4, -2.2, 1], [-6.8, -5.4, 0], [2.6, -4.6, 1], [-2.1, -5, 0], [13.2, 1.6, 1], [12.9, -2.2, 0], [-14.9, 6.4, 0], [5.6, 8.5, 1], [-5.2, 8.4, 0]].forEach(([x, z, f]) => p(f ? 'arbustoF' : 'arbusto', x, z, 0, .4));
p('oveja', -6.1, 1.15, .7, .5); p('alcalde', 1.9, .95, -.45, .4); p('bertaNina', -1.5, .75, .5, .35); p('barandilla', rio(.2), .2, 0, 0);
export const COSAS = A;
