import { pedirCarta, valorCarta, crearCartaHTML } from "./";

/**
 *
 * @param {Number} puntosMinimos puntos minimos que la computadora nesesita para ganar
 * @param {HTMLElement} puntosHTML elementos HTML paar amostrar los puntos
 * @param {HTMLElement} divCartasComputadoraelementos HTML paar amostrar la carta
 * @param {Array<string>} deck
 */

// turno de la computadora
export const turnoComputadora = (
  puntosMinimos,
  puntosHTML,
  divCartasComputadora,
  deck = []
) => {
  if (!puntosMinimos) throw new Error("Puntos minimos son necesario");
  if (!puntosHTML) throw new Error("Argumentos puntos es nesesario ");

  let puntosComputadora = 0;

  do {
    const carta = pedirCarta(deck);

    puntosComputadora = puntosComputadora + valorCarta(carta);
    puntosHTML.innerText = puntosComputadora;

    // TODO: CREA CARTA
    const imgCarta = crearCartaHTML(carta);

    divCartasComputadora.append(imgCarta);

    if (puntosMinimos > 21) {
      break;
    }
  } while (puntosComputadora < puntosMinimos && puntosMinimos <= 21);

  setTimeout(() => {
    if (puntosComputadora === puntosMinimos) {
      alert("Nadie gana :(");
    } else if (puntosMinimos > 21) {
      alert("Computadora gana");
    } else if (puntosComputadora > 21) {
      alert("Jugador Gana");
    } else {
      alert("Computadora Gana");
    }
  }, 100);
};
