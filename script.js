class Parquimetro {
  calcularTempo(valor) {
    if (valor < 1) {
      return "Valor insuficiente";
    }

    let tempo = 0;
    let troco = 0;

    if (valor >= 3) {
      tempo = 120;
      troco = valor - 3;
    } else if (valor >= 1.75) {
      tempo = 60;
      troco = valor - 1.75;
    } else {
      tempo = 30;
      troco = valor - 1;
    }

    return `Tempo: ${tempo} minutos | Troco: R$ ${troco.toFixed(2)}`;
  }
}

function calcular() {
  const valor = parseFloat(document.getElementById("valor").value);
  const resultado = document.getElementById("resultado");

  const parquimetro = new Parquimetro();

  if (isNaN(valor)) {
    resultado.innerText = "Digite um valor válido";
    return;
  }

  resultado.innerText = parquimetro.calcularTempo(valor);
}