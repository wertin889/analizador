// Arma todos los juegos de piezas: node src/piezas/dibujar.mjs
// Salen de tres lados: el contorno de mpchess (los del estilo Neo), tipografías de ajedrez gratuitas
// (tipografias.json) y juegos libres de Lichess (originales/). Los colores y las sombras son nuestros.
// De quién es cada uno: LICENCIAS.md.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const MATRIZ = [1.07361, 1, -0.233, -286.97]
const ESCALA = [0.26458, 0.26458, 0, 0]
/** La dama original casi toca el borde de la casilla: va un 7 % más chica, apoyada en el mismo pie. */
const DAMA = [0.24606, 0.24606, 0.35, 0.505]

const PIE = { en: MATRIZ, plano: true, d: 'M6.542 294.178c1.078 0 1.125.858 1.125 1.495H2.069c0-.65.046-1.495 1.124-1.495z' }

/** De atrás para adelante. */
const PIEZAS = {
  K: [
    {
      en: MATRIZ,
      d: 'M4.48 288.116v.484h-.537v.753h.537c0 .582-.142.476-.533.717-2.418-.972-3.734 2.055-.939 4.107l3.715-.014c2.848-2.038 1.504-5.064-.913-4.077-.46-.253-.545-.111-.545-.733h.548v-.753h-.548v-.484zm1.929 3.058c.644.065.894.873-.79 2.028v-1.617c.312-.315.497-.44.79-.41zm-2.962.008c.272.01.402.139.675.415v1.616c-1.683-1.154-1.433-1.962-.789-2.027a.85.85 0 0 1 .114-.004z',
    },
    PIE,
  ],
  Q: [
    {
      en: DAMA,
      d: 'M15.014 3.873a3.016 3.016 0 0 0-3.018 3.016 3.016 3.016 0 0 0 1.91 2.804l-.373 8.116-3.984-6.524a3.016 3.016 0 0 0 .53-1.709 3.016 3.016 0 0 0-3.017-3.015 3.016 3.016 0 0 0-3.015 3.015 3.016 3.016 0 0 0 2.504 2.97l4.773 14.69h15.147l4.76-14.6a3.016 3.016 0 0 0 2.595-2.982 3.016 3.016 0 0 0-3.015-3.015 3.016 3.016 0 0 0-3.016 3.015 3.016 3.016 0 0 0 .455 1.584l-4.072 6.57-.319-8.128a3.016 3.016 0 0 0 1.875-2.791 3.016 3.016 0 0 0-3.015-3.016 3.016 3.016 0 0 0-3.016 3.016 3.016 3.016 0 0 0 .854 2.103l-1.702 8.817-1.625-8.88a3.016 3.016 0 0 0 .8-2.04 3.016 3.016 0 0 0-3.016-3.016z',
    },
    PIE,
  ],
  B: [
    {
      en: MATRIZ,
      d: 'M6.552 294.164c.202-.292 1.198-2.21-.75-4.165 0 0-.783 1.088-.913 2.696l-.477-.001c-.009-1.476 1.01-3.004 1.01-3.004.82-1.66-1.874-1.665-1.13 0-2.275 2.009-1.262 4.219-1.095 4.474z',
    },
    PIE,
  ],
  N: [
    {
      en: MATRIZ,
      d: 'M6.545 294.15H3.201c.046-1.268 1.457-1.942 1.521-2.553.065-.612-.223-.77-.223-.77s-.197.736-.448.886-.836.291-.836.291-.41.37-.651.344c-.242-.025-.449-.603-.449-.603l.82-1.306.417-.926.392-.428.168-.628.473.552c2.601 0 3.165 3.352 2.16 5.14z',
      ojo: [3.86, 290.32],
    },
    PIE,
  ],
  R: [
    { en: MATRIZ, d: 'M6.74 294.177l-.567-3.253H3.569l-.561 3.253z' },
    {
      en: MATRIZ,
      d: 'M6.66 289.342l-.8-.222-.173.439-.328-.002v-.624l-1.002.017v.607h-.292l-.21-.436-.784.307s-.008 1.53.404 1.521h2.781c.412 0 .404-1.606.404-1.606z',
    },
    PIE,
  ],
  P: [
    {
      en: ESCALA,
      d: 'M18.875 10.234a3.938 3.938 0 0 0-3.938 3.938 3.938 3.938 0 0 0 1.27 2.889l-2.234.959v2.33l2.643-.008c-1.555 10.05-6.007 6.96-6.007 12.527h16.657c0-5.646-4.56-2.232-6.124-12.53l2.64-.04v-2.315l-2.21-.945a3.938 3.938 0 0 0 1.242-2.867 3.938 3.938 0 0 0-3.939-3.938z',
    },
  ],
}

const NEO = {
  neo: {
    w: { cuerpo: '#f8f8f6', sombra: '#cfcfca', brillo: '#fff', borde: '#42413d' },
    b: { cuerpo: '#5b5a56', sombra: '#454440', brillo: '#7d7c77', borde: '#262522' },
  },
  'neo-madera': {
    w: { cuerpo: '#e0cfbb', sombra: '#bfae9b', brillo: '#efe2d1', borde: '#3d332c' },
    b: { cuerpo: '#433b37', sombra: '#322b28', brillo: '#5f544e', borde: '#1a1614' },
  },
}

/** `luz` y `sombra` son el cuerpo, de arriba a la izquierda para abajo; `linea`, el contorno y las rayas. */
const NEGRA_LISA = { luz: '#000', sombra: '#000', linea: '#fff', calada: true }
const BLANCA_LISA = { luz: '#fff', sombra: '#fff', linea: '#000' }

/** Con cuerpo sombreado el contorno original queda tosco: va más fino. En Cheq, además, se borra el de afuera y se hace de nuevo. */
const fina = (luz, sombra, linea, mas) => ({ luz, sombra, linea, tapa: 20, marca: 50, ...mas })
const CHEQ = { tapa: 44, borra: 104, marca: 40 }

/** Todas de Marroquín, con el mismo trazo. */
const MARROQUIN = { K: 'lucena', Q: 'merida', R: 'merida', B: 'merida', N: 'kingdom', P: 'maya' }

const DE_TIPOGRAFIA = {
  clasico: ['merida', BLANCA_LISA, NEGRA_LISA],
  estuche: ['cases', BLANCA_LISA, NEGRA_LISA],
  condal: ['condal', BLANCA_LISA, NEGRA_LISA],
  maya: ['maya', BLANCA_LISA, NEGRA_LISA],
  alfa: ['alpha', BLANCA_LISA, NEGRA_LISA],
  moderno: ['cheq', BLANCA_LISA, NEGRA_LISA],
  vintage: ['merida', fina('#fff', '#fff', '#000'), fina('#040808', '#040808', '#fff', { contorno: '#040808' })],
  base: ['merida', { luz: '#efeac7', sombra: '#e3debd', linea: '#1a1a20' }, { luz: '#23232a', sombra: '#16161b', linea: '#efeac7', calada: true }],
  madera: ['merida', fina('#f9e4cf', '#ceb8a2', '#2b211b'), fina('#5a524f', '#26201d', '#0f0c0b')],
  oceano: ['merida', fina('#fbf7f0', '#cbc7c0', '#1f2022'), fina('#6f7073', '#303235', '#121314')],
  cristal: [{ ...MARROQUIN, K: 'merida', N: 'merida' }, fina('#eef2e8', '#a9bba2', '#2f3a33'), fina('#767d7d', '#2f3536', '#121516')],
  lolz: ['merida', fina('#f4f3f3', '#c6c4c4', '#262626'), fina('#707070', '#262726', '#0e0e0e')],
  'sala-de-juegos': ['alpha', fina('#f2e3d4', '#d3c0ad', '#2a211c'), fina('#706965', '#2b2422', '#0f0c0b')],
  gotico: ['alpha', fina('#cfd6da', '#8f9a9e', '#22282b'), fina('#a98a55', '#66491f', '#201507')],
  espacio: ['alpha', fina('#eef3f5', '#bcc4c8', '#1c2124'), fina('#666', '#121212', '#000')],
  marmol: [MARROQUIN, fina('#f3f3f3', '#d6d6d6', '#262626'), fina('#525252', '#303030', '#0f0f0f')],
  cielo: [MARROQUIN, fina('#d6d7d3', '#a6a8a1', '#1f1f1f'), fina('#4596bb', '#2a7394', '#0c1f29')],
  tigres: [MARROQUIN, fina('#f4f1e6', '#d6d3c4', '#2b2620'), fina('#735d3f', '#4d3b26', '#1a120a')],
  club: ['maya', fina('#fbdc96', '#e2b04f', '#4a3413'), fina('#76706d', '#453f3b', '#1d1a18')],
  torneo: ['maya', fina('#f7f1e2', '#dccba4', '#2f2a20'), fina('#707070', '#232323', '#0a0a0a')],
  metal: ['maya', fina('#fefefc', '#8f999f', '#1f2427'), fina('#a5a9a7', '#242c2e', '#070a0b')],
  claro: ['cheq', fina('#fdfdfd', '#ececec', '#3a3a3a', CHEQ), fina('#646464', '#565656', '#222', CHEQ)],
  neon: ['cheq', fina('#cdf8fb', '#a6e6ea', '#1f3a3d', { ...CHEQ, halo: '#d6feff' }), fina('#ff534a', '#e6342a', '#4a0f0b', { ...CHEQ, halo: '#ff9a94' })],
  grafiti: ['cheq', fina('#f3e9e5', '#cbbcb6', '#43383a', CHEQ), fina('#b5404a', '#5e2632', '#2b0f15', CHEQ)],
}

/** Juegos de Lichess: qué color de los suyos va en lugar de cuál. */
const DE_LICHESS = {
  libro: ['companion', { '#fff': '#fff' }, { '#333': '#000', '#201917': '#000' }],
  chicle: ['companion', { '#fff': ['#ebe8e1', '#c2c0ba'], '#000': '#2d2a29' }, { '#333': ['#c9517a', '#8c2347'], '#201917': '#2f0a18', '#000': '#2f0a18', '#fff': '#3d0f20' }],
  naturaleza: ['companion', { '#fff': ['#f0dabc', '#c9ab85'], '#000': '#33271c' }, { '#333': ['#8a7a72', '#463b35'], '#201917': '#17110e', '#000': '#17110e', '#fff': '#1c1512' }],
  periodico: ['companion', { '#fff': '#e6e7e1', '#000': '#3b3a37' }, { '#333': '#7b7974', '#201917': '#33322f', '#000': '#33322f', '#fff': '#33322f' }],
  lineal: ['companion', { '#fff': ['#e8e8e8', '#b9b9b9'], '#000': '#222' }, { '#333': ['#6c6c6c', '#3a3a3a'], '#201917': '#141414', '#000': '#141414', '#fff': '#141414' }],
  luca: ['staunty', { '#f0f0f0': '#fafafa', '#3c3c3c': '#4a4846' }, { '#5f5955': '#575654', '#1e1e1e': '#2b2a29' }],
  '8-bits': [
    'pixel',
    { '#fdfdfd': '#f8d99c', '#e1e1e1': '#f0c375', '#c1c1c1': '#edbd6b', '#a7a7a7': '#e2a94f', '#494949': '#c98f3c', '#000': '#d39a45' },
    { '#6d6d6d': '#696969', '#494949': '#4b4b4b', '#242424': '#3c3d3c', '#151515': '#363636', '#000': '#2e2e2e' },
  ],
}

/** En unidades del dibujo: la casilla mide 9,4. */
const GROSOR = 0.23
const SOMBRA = [-0.62, -0.3]
const BRILLO = [0.16, 0.14]

const n = (valor) => String(+valor.toFixed(3))

function parte({ en: [a, b, x, y], d, ojo, plano }, i, { cuerpo, sombra, brillo, borde }) {
  // Lo que queda afuera del mismo contorno, corrido: del otro lado se ve un borde con forma de luna.
  const luna = ([dx, dy], color) =>
    `<g transform="translate(${n(dx / a)} ${n(dy / b)})"><path fill="${color}" fill-rule="evenodd" d="M-99-99h999v999h-999z${d}"/></g>`
  return [
    `<g transform="matrix(${a} 0 0 ${b} ${x} ${y})">`,
    `<clipPath id="c${i}"><path d="${d}"/></clipPath>`,
    `<path fill="${cuerpo}" d="${d}"/>`,
    `<g clip-path="url(#c${i})">${luna(BRILLO, brillo)}${plano ? '' : luna(SOMBRA, sombra)}</g>`,
    ojo ? `<ellipse cx="${ojo[0]}" cy="${ojo[1]}" rx=".17" ry=".15" fill="${borde}"/>` : '',
    `<path fill="none" stroke="${borde}" stroke-width="${n(GROSOR / Math.sqrt(a * b))}" stroke-linejoin="round" d="${d}"/>`,
    '</g>',
  ].join('')
}

/** Cada carpeta junta sus doce dibujos en un solo archivo del programa. */
const JUNTAR = "export default import.meta.glob<string>('./*.svg', { eager: true, query: '?inline', import: 'default' })\n"

function guardar(juego, archivo, dibujo) {
  const carpeta = new URL(`./juegos/${juego}/`, import.meta.url)
  mkdirSync(carpeta, { recursive: true })
  writeFileSync(new URL('juego.ts', carpeta), JUNTAR)
  writeFileSync(new URL(`${archivo}.svg`, carpeta), `${dibujo}\n`)
}

for (const [juego, colores] of Object.entries(NEO)) {
  for (const [color, tonos] of Object.entries(colores)) {
    for (const [pieza, partes] of Object.entries(PIEZAS)) {
      const dibujo = partes.map((una, i) => parte(una, i, tonos)).join('')
      guardar(juego, color + pieza, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0.4 0.5 9.2 9.2">${dibujo}</svg>`)
    }
  }
}

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox='
const TIPOGRAFIAS = JSON.parse(readFileSync(new URL('./tipografias.json', import.meta.url), 'utf8'))
/** Lo que ocupan de la casilla la más alta y la más ancha, y a qué altura pisan. */
const ALTO = 0.86
const ANCHO = 0.88
const PISO = 0.93

for (const [juego, [tipografias, blancas, negras]] of Object.entries(DE_TIPOGRAFIA)) {
  const trazos = (color, pieza) => TIPOGRAFIAS[tipografias[pieza] ?? tipografias][color + pieza]
  const cajas = Object.keys(PIEZAS).map((pieza) => trazos('w', pieza).caja)
  const lado = Math.max(...cajas.map(([x0, y0, x1, y1]) => Math.max((x1 - x0) / ANCHO, (y1 - y0) / ALTO)))
  for (const [color, tonos] of Object.entries({ w: blancas, b: negras })) {
    const { luz, sombra, linea, calada, tapa, borra, marca, contorno = linea, halo } = tonos
    const tinta = luz === sombra ? luz : 'url(#g)'
    for (const pieza of Object.keys(PIEZAS)) {
      const { cuerpo, trazo, caja } = trazos(calada ? 'b' : 'w', pieza)
      const [x0, y0, x1, y1] = caja
      // El peón de Maya es casi tan alto como el rey: sombreado y al lado de otras piezas, va más chico.
      const zoom = tapa && pieza === 'P' && caja[3] - caja[1] > 860 ? lado / 0.84 : lado
      const ventana = [500 - zoom / 2, y1 - zoom * (1 - (1 - PISO) * (lado / zoom)), zoom, zoom].map(Math.round).join(' ')
      const capas = []
      if (tinta !== luz)
        capas.push(
          `<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"><stop offset=".2" stop-color="${luz}"/><stop offset=".9" stop-color="${sombra}"/></linearGradient>`,
        )
      // Un filtro de desenfoque sería más lindo, pero con 32 piezas traba las animaciones.
      if (halo) capas.push(...[90, 50].map((g) => `<path fill="none" stroke="${halo}" stroke-opacity=".3" stroke-width="${g}" stroke-linejoin="round" d="${cuerpo}"/>`))
      if (calada) capas.push(`<path fill="${linea}" d="${cuerpo}"/><path fill="${tinta}" d="${trazo}"/>`)
      else if (!tapa) capas.push(`<path fill="${tinta}" d="${cuerpo}"/><path fill="${linea}" d="${trazo}"/>`)
      else
        // El borde de adentro de cada raya se tapa con el color del cuerpo; el contorno se vuelve a marcar.
        capas.push(
          `<clipPath id="c"><path d="${cuerpo}"/></clipPath><g clip-path="url(#c)"><path fill="${tinta}" d="${cuerpo}"/>`,
          `<path fill="${linea}" stroke="${tinta}" stroke-width="${tapa}" d="${trazo}"/>`,
          borra ? `<path fill="none" stroke="${tinta}" stroke-width="${borra}" d="${cuerpo}"/>` : '',
          `<path fill="none" stroke="${contorno}" stroke-width="${marca}" d="${cuerpo}"/></g>`,
        )
      guardar(juego, color + pieza, `${SVG}"${ventana}">${capas.join('')}</svg>`)
    }
  }
}

/** "#FFFFFF" y "#fff" son el mismo color. */
const corto = (hex) => {
  const h = hex.toLowerCase()
  return h.length === 7 && h[1] === h[2] && h[3] === h[4] && h[5] === h[6] ? `#${h[1]}${h[3]}${h[5]}` : h
}

for (const [juego, [original, blancas, negras]] of Object.entries(DE_LICHESS)) {
  for (const [color, cambios] of Object.entries({ w: blancas, b: negras })) {
    for (const pieza of Object.keys(PIEZAS)) {
      let degrades = ''
      const dibujo = readFileSync(new URL(`./originales/${original}/${color + pieza}.svg`, import.meta.url), 'utf8').trim()
      const pintado = dibujo.replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi, (hex) => {
        const nuevo = cambios[corto(hex)]
        if (!Array.isArray(nuevo)) return nuevo ?? hex
        degrades = `<linearGradient id="g"><stop stop-color="${nuevo[0]}"/><stop offset="1" stop-color="${nuevo[1]}"/></linearGradient>`
        return 'url(#g)'
      })
      // Lo que no dice color es negro: también cambia.
      const raiz = `<svg fill="${cambios['#000'] ?? '#000'}" `
      guardar(juego, color + pieza, pintado.replace('viewBox="0 0 64 64"', 'viewBox="2 2.5 60 60"').replace(/<svg ([^>]*>)/, `${raiz}$1${degrades}`))
    }
  }
}

for (const color of ['w', 'b']) {
  for (const pieza of Object.keys(PIEZAS)) guardar('a-ciegas', color + pieza, `${SVG}"0 0 1 1"/>`)
}
