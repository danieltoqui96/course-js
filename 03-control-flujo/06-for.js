for (let i = 0; i < 10; i++) {
  if (i % 2 === 0) console.log("Numero par", i);
}

// Contar hacia atrás
for (let i = 5; i > 0; i--) {
  console.log(`Cuenta regresiva: ${i}`);
}

// Recorrer array
let frutas = ["manzana", "banana", "naranja"];
for (let i = 0; i < frutas.length; i++) {
  console.log(`${i}: ${frutas[i]}`);
}

// Tabla de multiplicar
for (let i = 1; i <= 5; i++) {
  console.log(`3 x ${i} = ${3 * i}`);
}

// Incremento de 2 en 2
for (let i = 0; i <= 10; i += 2) {
  console.log(`Número par: ${i}`);
}
