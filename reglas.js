// reglas.js · TU PARTE. Aquí conviertes los puntos de la mano en gestos y los gestos en acciones.
// (No hace falta tocar index.html.)

const TITULO = "Cuenta Dedos · del 0 al 5";

// `puntos` son los 21 puntos de UNA mano. Cada punto tiene x e y (entre 0 y 1).
// OJO: la y crece HACIA ABAJO (arriba del todo es y = 0).
//
//   0 muñeca
//   4 punta del pulgar     8 punta del índice     12 punta del corazón
//   16 punta del anular    20 punta del meñique
//   nudillos (la articulación de en medio):  6 índice · 10 corazón · 14 anular · 18 meñique
//   9 base del corazón (la usamos para saber el tamaño de la mano)
//   3 nudillo del pulgar · 17 base del meñique (los uso para el pulgar)
//
// Todas las reglas suponen la mano con los dedos hacia ARRIBA.
// Marca «Mostrar el número de cada punto» en la página para verlos.

// Distancia entre dos puntos.
function distancia(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// ¿Está levantado un dedo? Sí si su punta está más arriba (y menor) que su nudillo.
function levantado(puntos, punta, nudillo) {
  return puntos[punta].y < puntos[nudillo].y;
}

// Cuántos dedos hay levantados (sin contar el pulgar).
function contarDedos(puntos) {
  let total = 0;
  if (levantado(puntos, 8, 6)) total++;
  if (levantado(puntos, 12, 10)) total++;
  if (levantado(puntos, 16, 14)) total++;
  if (levantado(puntos, 20, 18)) total++;
  return total;
}

// ¿Está abierto el pulgar? El pulgar se abre hacia un lado, no hacia arriba,
// así que no sirve mirar la y. Miro si la punta del pulgar 4 está más lejos de
// la base del meñique 17 que su nudillo 3: estirado se aleja de la mano;
// doblado, la punta se mete hacia la palma y queda más cerca del 17.
function pulgarAbierto(puntos) {
  return distancia(puntos[4], puntos[17]) > distancia(puntos[3], puntos[17]);
}

// Devuelve el NOMBRE del gesto que reconoces, o "ninguno".
// Mi gesto es el número de dedos levantados de la mano, del 0 al 5.
function interpretar(puntos) {
  const pulgar = pulgarAbierto(puntos) ? 1 : 0;
  const total = contarDedos(puntos) + pulgar;

  // puño (0): ningún dedo levantado: las puntas 8, 12, 16 y 20 están por debajo
  // de sus nudillos 6, 10, 14 y 18, y el pulgar está doblado.
  if (total === 0) return "puño";

  // uno (1): un solo dedo levantado (por ejemplo, la punta del índice 8 más
  // arriba que su nudillo 6) y el resto doblados.
  if (total === 1) return "uno";

  // dos (2): dos dedos levantados (por ejemplo, índice 8/6 y corazón 12/10).
  if (total === 2) return "dos";

  // tres (3): tres dedos levantados (por ejemplo, índice, corazón y anular 16/14).
  if (total === 3) return "tres";

  // cuatro (4): los cuatro dedos levantados (8/6, 12/10, 16/14 y 20/18) y el
  // pulgar doblado (su punta 4 más cerca del 17 que su nudillo 3).
  if (total === 4) return "cuatro";

  // abierta (5): los cuatro dedos levantados y además el pulgar abierto
  // (su punta 4 más lejos del 17 que su nudillo 3).
  if (total === 5) return "abierta";

  return "ninguno";
}

// Qué pasa con cada gesto. Puedes usar mostrar(texto, color) y decir(frase).
// Cada número se ve en grande con su color y se dice en voz alta.
const ACCIONES = {
  "puño": () => {
    mostrar("0", "#57534E");
    decir("cero");
  },
  uno: () => {
    mostrar("1", "#DC2626");
    decir("uno");
  },
  dos: () => {
    mostrar("2", "#EA580C");
    decir("dos");
  },
  tres: () => {
    mostrar("3", "#CA8A04");
    decir("tres");
  },
  cuatro: () => {
    mostrar("4", "#0284C7");
    decir("cuatro");
  },
  abierta: () => {
    mostrar("5", "#16A34A");
    decir("cinco");
  },
};
