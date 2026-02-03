let i = 0;

while (i < 6) {
  i++;
  if (i === 2) continue;
  if (i === 4) break;
  console.log(i);
}

// Continue: saltar números pares
for (let j = 1; j <= 10; j++) {
  if (j % 2 === 0) continue;
  console.log(`Impar: ${j}`);
}

// Break: parar al encontrar elemento
let numeros = [1, 5, 8, 12, 3];
for (let num of numeros) {
  if (num > 10) break;
  console.log(num);
}

// Buscar en array
let usuarios = ["ana", "carlos", "admin", "luis"];
for (let usuario of usuarios) {
  if (usuario === "admin") {
    console.log("Admin encontrado!");
    break;
  }
}

// Filtrar elementos
for (let k = 1; k <= 5; k++) {
  if (k === 3) continue;
  console.log(`Procesando: ${k}`);
}
