// Planta de um apartamento fictício (10 x 7). Coordenadas em x/z, centro na origem.

// parede: [x, z, largura, profundidade, altura, material]
export const WALLS = [
  [0, -3.5, 10.15, 0.15, 1.9, 'wall'],
  [-5, 0, 0.15, 7, 1.9, 'wall'],
  [5, -1.6, 0.15, 3.8, 1.9, 'wall'],
  [5, 2.55, 0.15, 1.9, 0.45, 'wall'],
  [-3.6, 3.5, 2.8, 0.15, 0.45, 'wall'],
  [2.9, 3.5, 4.2, 0.15, 0.45, 'wall'],
  [-0.9, -2.45, 0.12, 2.1, 1.9, 'olive'],
  [-0.9, 0.05, 0.12, 0.9, 1.9, 'wall'],
  [-4.1, 0.45, 1.8, 0.12, 1.1, 'wall'],
  [-1.7, 0.45, 1.6, 0.12, 1.1, 'wall'],
  [1.7, -1.52, 0.12, 3.96, 1.1, 'wall'],
  [-0.1, 0.45, 1.6, 0.12, 1.1, 'wall'],
]

// portas: dobradiça, raio, ângulo da folha aberta e ângulo fechada (0 = +x, horário)
export const DOORS = [
  { x: -3.2, z: 0.45, r: 0.7, from: 0, to: -Math.PI / 2 }, // quarto
  { x: -0.9, z: -1.4, r: 1, from: Math.PI / 2, to: Math.PI }, // suíte
  { x: 0.7, z: 0.45, r: 0.95, from: 0, to: -Math.PI / 2 }, // banho
  { x: 5, z: 0.3, r: 1.3, from: Math.PI / 2, to: Math.PI }, // entrada
]
export const WINDOWS = [[-2.2, 3.5, 0.8, 3.5]]

export const ROOMS = [
  ['QUARTO', -2.9, -0.45],
  ['BANHO', 0.4, -1.65],
  ['COZINHA', 3.35, -2.25],
  ['JANTAR', 3.6, 0.3],
  ['ESTAR', -0.45, 2.15],
]

// contorno dos móveis na planta: [x, z, largura, profundidade]
export const OUTLINES = [
  [-3.1, -2.2, 2.1, 2.3], // cama
  [-4.6, -0.7, 0.6, 1.9], // armário
  [-2.9, 2.65, 2.8, 0.95], // sofá
  [-2.9, 1.45, 1.1, 0.7], // mesa de centro
  [2, 1.6, 2.4, 1.2], // mesa de jantar
  [3.6, -1.4, 2, 0.8], // ilha
  [3.35, -3.1, 3, 0.6], // bancada
  [0.4, -2.75, 1.9, 1.1], // banheira
  [0.2, -0.75, 1.5, 0.5], // pia
]

// peça: [forma, material, posição, dimensões]
const box = (m, x, y, z, w, h, d) => ['box', m, [x, y, z], [w, h, d]]
const cyl = (m, x, y, z, rt, rb, h) => ['cyl', m, [x, y, z], [rt, rb, h]]
const ball = (m, x, y, z, r) => ['ball', m, [x, y, z], [r]]

const chair = (x, z, dir) => [
  box('leather', x, 0.34, z, 0.46, 0.1, 0.46),
  box('leather', x, 0.62, z + dir * 0.21, 0.46, 0.5, 0.07),
  cyl('wood', x, 0.15, z, 0.04, 0.16, 0.3),
]
const plant = (x, z, s = 1) => [
  cyl('stone', x, 0.2 * s, z, 0.2 * s, 0.15 * s, 0.4 * s),
  ball('leaf', x, 0.7 * s, z, 0.33 * s),
  ball('leaf', x + 0.12 * s, 1 * s, z - 0.05, 0.22 * s),
]

export const FURNITURE = [
  // quarto
  [box('wood', -3.1, 0.14, -2.2, 2.1, 0.28, 2.3), box('linen', -3.1, 0.4, -2.1, 1.95, 0.24, 2.05), box('stone', -3.55, 0.58, -2.95, 0.7, 0.14, 0.4), box('stone', -2.65, 0.58, -2.95, 0.7, 0.14, 0.4), box('olive', -3.1, 0.54, -1.4, 2, 0.05, 0.6)],
  [box('wood', -3.1, 0.75, -3.37, 2.7, 1.5, 0.08), box('led', -3.1, 1.53, -3.34, 2.7, 0.04, 0.05)],
  [box('wood', -4.6, 0.95, -0.7, 0.6, 1.9, 1.9)],
  // banheiro
  [box('stone', 0.4, 0.28, -2.75, 1.9, 0.55, 1.1), box('water', 0.4, 0.57, -2.75, 1.65, 0.03, 0.85)],
  [box('stone', 0.2, 0.75, -0.75, 1.5, 0.12, 0.5), cyl('wall', -0.15, 0.89, -0.75, 0.2, 0.13, 0.16), cyl('wall', 0.55, 0.89, -0.75, 0.2, 0.13, 0.16), box('led', 0.2, 0.68, -0.52, 1.5, 0.03, 0.03)],
  // cozinha
  [box('wood', 3.35, 0.45, -3.1, 3, 0.9, 0.6), box('stone', 3.35, 0.93, -3.1, 3.05, 0.07, 0.65), box('wood', 3.35, 1.55, -3.25, 3, 0.5, 0.35), box('led', 3.35, 1.27, -3.12, 2.9, 0.03, 0.05)],
  [box('stone', 3.6, 0.45, -1.4, 2, 0.9, 0.8), box('dark', 3.6, 0.91, -1.4, 0.7, 0.02, 0.45), box('led', 3.6, 0.05, -0.99, 1.9, 0.04, 0.02)],
  [cyl('leather', 3, 0.35, -0.65, 0.22, 0.14, 0.7)],
  [cyl('leather', 4.2, 0.35, -0.65, 0.22, 0.14, 0.7)],
  // jantar
  [box('stone', 2, 0.74, 1.6, 2.4, 0.09, 1.2), cyl('wood', 2, 0.36, 1.6, 0.22, 0.45, 0.72), ball('gold', 2, 0.92, 1.6, 0.13)],
  chair(1.35, 0.8, -1), chair(2.65, 0.8, -1), chair(1.35, 2.4, 1), chair(2.65, 2.4, 1),
  [box('gold', 2, 1.75, 1.6, 1.6, 0.05, 0.05), ball('led', 1.2, 1.72, 1.6, 0.11), ball('led', 2.8, 1.72, 1.6, 0.11)],
  // estar
  [box('linen', -2.9, 0.22, 2.65, 2.8, 0.44, 0.95), box('linen', -2.9, 0.6, 3.05, 2.8, 0.45, 0.2), box('linen', -4.2, 0.55, 2.65, 0.22, 0.3, 0.95), box('linen', -1.6, 0.55, 2.65, 0.22, 0.3, 0.95), box('olive', -3.7, 0.62, 2.8, 0.5, 0.35, 0.2), box('gold', -2.1, 0.62, 2.8, 0.5, 0.35, 0.2)],
  [box('olive', -2.9, 0.015, 1.75, 3.4, 0.02, 2.1)],
  [cyl('stone', -2.9, 0.3, 1.45, 0.6, 0.6, 0.08), cyl('dark', -2.9, 0.14, 1.45, 0.12, 0.18, 0.28)],
  [box('wood', -2.9, 0.3, 0.68, 3.2, 0.34, 0.35), box('dark', -2.9, 0.82, 0.56, 1.7, 0.6, 0.06), box('led', -2.9, 0.1, 0.76, 3.1, 0.03, 0.03)],
  plant(-4.5, 1.1), plant(4.5, -0.3, 1.1), plant(-0.3, 3, 0.9), plant(1.3, -3, 0.6),
  [box('wood', 4.55, 0.3, 2.3, 0.7, 0.12, 1.6), box('olive', 4.55, 0.42, 2.3, 0.65, 0.12, 1.5)],
]
