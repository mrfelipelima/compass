type Ponto = {
  x: number
  y: number
}

type ResultadoRota = {
  caminho: number[]
  distancia: number
}

function calcDistancia(locAtual: Ponto, proxLoc: Ponto) {
  const dx = proxLoc.x - locAtual.x;
  const dy = proxLoc.y - locAtual.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function calculaRotaMaisRapida(pontos: Ponto[], inicio = 0): ResultadoRota {
  const totalDePontos = pontos.length;
  const paradas = new Array(totalDePontos).fill(false);
  const caminho = [inicio];
  let distanciaTotal = 0;

  paradas[inicio] = true;
  let entregaAtual = inicio;

  for (let parada = 1; parada < totalDePontos; parada++) {
      let proximaEntrega = -1;
      let menorDistancia = Infinity;

      for (let entrega = 0; entrega < totalDePontos; entrega++) {
          if (!paradas[entrega]) {
              const distancia = calcDistancia(pontos[entregaAtual], pontos[entrega]);
              if (distancia < menorDistancia) {
                  menorDistancia = distancia;
                  proximaEntrega = entrega;
              }
          }
      }

      paradas[proximaEntrega] = true;
      caminho.push(proximaEntrega);
      distanciaTotal += menorDistancia;
      entregaAtual = proximaEntrega;
  }

  // Retornar à entrega inicial
  distanciaTotal += calcDistancia(pontos[entregaAtual], pontos[inicio]);
  caminho.push(inicio);

  return { caminho, distancia: distanciaTotal };
}
