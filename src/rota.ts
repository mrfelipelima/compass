import { app } from "./server";

type Ponto = {
  x: number
  y: number
}

function calcDistancia(locAtual: Ponto, proxLoc: Ponto) {
  const dx = proxLoc.x - locAtual.x;
  const dy = proxLoc.y - locAtual.y;
  return Math.sqrt(dx * dx + dy * dy);
}

function rotaRapida(pontos: Ponto[], inicio = 0) {
  const total = pontos.length;
  const entregas = new Array(total).fill(false);
  const path = [inicio];
  let distanciaTotal = 0;

  entregas[inicio] = true;
  let entregaAtual = inicio;

  for (let parada = 1; parada < total; parada++) {
      let proximaEntrega = -1;
      let menorDistancia = Infinity;

      for (let entrega = 0; entrega < total; entrega++) {
          if (!entregas[entrega]) {
              const distancia = calcDistancia(pontos[entregaAtual], pontos[entrega]);
              if (distancia < menorDistancia) {
                  menorDistancia = distancia;
                  proximaEntrega = entrega;
              }
          }
      }

      entregas[proximaEntrega] = true;
      path.push(proximaEntrega);
      distanciaTotal += menorDistancia;
      entregaAtual = proximaEntrega;
  }

  // Retornar à entrega inicial
  distanciaTotal += calcDistancia(pontos[entregaAtual], pontos[inicio]);
  path.push(inicio);

  return { path, distancia: distanciaTotal };
}

const distanciaCentro = [
  { id: 1, x: 0, y: 0 },
  { id: 2, x: 10, y: 5 },
  { id: 3, x: 5, y: 12 },
  { id: 4, x: 8, y: 3 },
  { id: 5, x: 2, y: 8 }
];

const resultado = rotaRapida(distanciaCentro);
const view = {
  ordemRota: resultado.path,
  distanciaTotal: resultado.distancia.toFixed(2)
}

console.log(JSON.stringify(view, null, 2))

app