function calcularSuma(a, b) {
  // Objeto arguments (legacy) - contiene todos los argumentos
  console.log(arguments);
  return a + b;
}

let operacion = calcularSuma(5, 6);
console.log(operacion);
console.log(typeof calcularSuma);

// Flexibilidad de argumentos
function sumaFlexible(x, y) {
  console.log(`Parámetros definidos: x=${x}, y=${y}`);
  console.log(`Total argumentos recibidos: ${arguments.length}`);

  for (let i = 0; i < arguments.length; i++) {
    console.log(`Argumento ${i}: ${arguments[i]}`);
  }

  return x + y;
}

console.log(sumaFlexible(10)); // y será undefined, resultado: NaN
console.log(sumaFlexible(3, 4, 5, 6)); // Solo usa 3 y 4

// Parámetros rest (ES6+) - alternativa moderna
function sumaModerna(a, b, ...otrosNumeros) {
  console.log(`Primeros dos: ${a}, ${b}`);
  console.log(`Números adicionales:`, otrosNumeros); // Array real

  let total = a + b;
  otrosNumeros.forEach((num) => (total += num));
  return total;
}

console.log(sumaModerna(1, 2, 3, 4, 5)); // 15

// arguments vs rest parameters:
// - arguments: objeto array-like, no disponible en arrow functions
// - rest parameters: array real, funciona en arrow functions
