# De quién es cada juego de piezas

Ningún dibujo se copió ni se calcó de Chess.com. Los nombres son los que usa Chess.com, para encontrar rápido
el parecido; los colores y las sombras los puso `dibujar.mjs`, mirando los de allá.

| Base | Juegos nuestros | Autor | Licencia |
|---|---|---|---|
| `mpchess` | Neo, Neo-madera y `siluetas/` | [Maxime Chupin](https://github.com/chupinmaxime) | [GPL-3.0 o posterior](https://www.gnu.org/licenses/gpl-3.0.html) |
| Merida | Clásico, Base, Madera, Océano, Lolz, Vintage y casi todo Cristal | Armando H. Marroquin | Gratuita |
| Condal | Condal | Armando H. Marroquin | Gratuita |
| Maya | Maya, Torneo, Metal, Club y el peón de Cristal | Armando H. Marroquin | Gratuita |
| Lucena, Merida, Kingdom y Maya | Mármol, Cielo y Tigres | Armando H. Marroquin | Gratuita |
| Cases | Estuche | Matthieu Leschemelle | Gratuita |
| Alpha | Alfa, Sala de juegos, Gótico y Espacio | Eric Bentzen | Gratuita para uso personal, no comercial |
| Cheq | Moderno, Claro, Neón y Grafiti | John S. Renner, Adobe | Gratuita, con el aviso de abajo |
| Good Companion (`companion`) | Libro, Chicle, Lineal, Naturaleza y Periódico | David L. Brown | Gratuita |
| `staunty` | Luca | [sadsnake1](https://github.com/sadsnake1) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| `pixel` | 8-Bits | [therealqtpi](https://github.com/therealqtpi) | [AGPL-3.0 o posterior](https://www.gnu.org/licenses/agpl-3.0.html) |

**Si algún día la web tiene anuncios o se cobra,** hay que sacar `staunty` y Alpha, que no permiten uso
comercial, y consultar a los autores de las tipografías: están declaradas gratuitas, pero ninguna aclara eso.
Cheq no se puede vender.

## De dónde salieron

- **Tipografías** (`tipografias.json`): de la [galería de chessfss](https://ctan.org/pkg/chessfss) en CTAN, que las trae adentro. Autores y condiciones, según el [README de enpassant](https://mirrors.ctan.org/fonts/chess/enpassant/README).
- **Los demás** (`originales/` y el contorno de `mpchess`): de [Lichess](https://github.com/lichess-org/lila/tree/master/public/piece), con las licencias de su [COPYING.md](https://github.com/lichess-org/lila/blob/master/COPYING.md).

## Qué se cambió

- **`mpchess`:** contorno más fino, sombra a la derecha, brillo a la izquierda, ojo en el caballo y dama un 7 % más chica. En las `siluetas/`, que van entre el texto, solo el color y el tamaño.
- **Tipografías:** se les puso relleno, color y, en las sombreadas, un contorno más fino.
- **`companion`, `staunty` y `pixel`:** solo los colores y, en `companion`, el tamaño.

## Aviso de Cheq

Tiene que acompañar a toda copia:

> Copyright (c) 1989 Adobe Systems Incorporated. All rights reserved.
>
> Adobe is licensing this font software "Cheq" to you royalty-free for your use and not for sale to others.
> This font software is provided as is and Adobe disclaims all warranties, including merchantability and
> fitness for a particular purpose. Any and all copies of this software must contain this notice intact.
>
> Design (D) 1989 John S. Renner, Adobe Systems, Inc.
