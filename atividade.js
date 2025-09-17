// conversor.js
const valor = parseFloat(process.argv[2]);
const unidadeOrigem = process.argv[3].toLowerCase();
const unidadeDestino = process.argv[4].toLowerCase();

function converter(valor, origem, destino) {
  // Distância
  if (origem === "km" && destino === "milhas") {
    return `${valor} quilômetros é igual a ${(valor * 0.621371).toFixed(2)} milhas.`;
  }
  if (origem === "milhas" && destino === "km") {
    return `${valor} milhas é igual a ${(valor / 0.621371).toFixed(2)} quilômetros.`;
  }

  // Temperatura
  if (origem === "celsius" && destino === "fahrenheit") {
    return `${valor} graus Celsius é igual a ${((valor * 9) / 5 + 32).toFixed(2)} graus Fahrenheit.`;
  }
  if (origem === "fahrenheit" && destino === "celsius") {
    return `${valor} graus Fahrenheit é igual a ${(((valor - 32) * 5) / 9).toFixed(2)} graus Celsius.`;
  }

  return `Conversão de ${origem} para ${destino} não suportada.`;
}

console.log(converter(valor, unidadeOrigem, unidadeDestino));
