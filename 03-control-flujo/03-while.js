let contador = 1;

while (contador < 10) {
  if (contador % 2 === 0) console.log("Número par", contador);
  contador++;
}

console.log("Fuera del while");

// Contador simple
let numero = 1;
while (numero <= 5) {
  console.log(`Número: ${numero}`);
  numero++;
}

// Suma acumulativa
let suma = 0;
let actual = 1;

while (actual <= 10) {
  suma += actual;
  actual++;
}

console.log(`Suma final: ${suma}`);

// Procesar array
let frutas = ["manzana", "banana", "naranja"];
let indice = 0;

while (indice < frutas.length) {
  console.log(`Fruta ${indice + 1}: ${frutas[indice]}`);
  indice++;
}
