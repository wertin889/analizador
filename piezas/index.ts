import type { Color, Pieza } from '../partida/tipos.ts'
import neo from './juegos/neo/juego.ts'

/** Los doce dibujos de un juego, por archivo: «./wK.svg» es el rey blanco. */
export type Dibujos = Record<string, string>

/** Viaja dentro del programa, así las piezas nunca aparecen tarde. */
export const NEO: Dibujos = neo

/** Los demás se bajan enteros, y solo si se los elige. */
const juegos = import.meta.glob<Dibujos>(['./juegos/*/juego.ts', '!./juegos/neo/juego.ts'], { import: 'default' })

export async function cargarJuego(id: string): Promise<Dibujos> {
  return id === 'neo' ? NEO : juegos[`./juegos/${id}/juego.ts`]()
}

export const dibujoDe = (dibujos: Dibujos, pieza: Pieza, color: Color): string =>
  dibujos[`./${color === 'blancas' ? 'w' : 'b'}${pieza.toUpperCase()}.svg`]

const siluetas = import.meta.glob<string>('./siluetas/*.svg', { eager: true, query: '?inline', import: 'default' })

/** Lisa, para los dibujos chiquitos que van entre el texto: ahí la sombra y el contorno no se distinguen. */
export const siluetaDe = (pieza: Pieza): string => siluetas[`./siluetas/${pieza.toUpperCase()}.svg`]
