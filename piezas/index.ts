import type { Color, Pieza } from '../partida/tipos.ts'

// Los dibujos viajan dentro del programa, así las piezas nunca aparecen tarde.
const dibujos = import.meta.glob<string>('./*.svg', {
  eager: true,
  query: '?inline',
  import: 'default',
})

export function dibujoDe(pieza: Pieza, color: Color): string {
  const letra = color === 'blancas' ? 'w' : 'b'
  return dibujos[`./${letra}${pieza.toUpperCase()}.svg`]
}
