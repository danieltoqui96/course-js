let criaturas = ["dragón", "unicornio", "fénix"];

for (let criatura of criaturas) {
  console.log(criatura);
}

// Iterar string
let palabra = "JavaScript";
for (let letra of palabra) {
  console.log(letra);
}

// Procesar números
let numeros = [10, 20, 30];
for (let numero of numeros) {
  console.log(`Doble: ${numero * 2}`);
}

// Con objetos usando Object.values()
let usuario = { nombre: "Ana", edad: 25, ciudad: "Madrid" };
for (let valor of Object.values(usuario)) {
  console.log(valor);
}
