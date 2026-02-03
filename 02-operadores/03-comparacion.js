let edad = 10;

// Operadores de comparación numérica
console.log(edad > 5); // true
console.log(edad >= 10); // true
console.log(edad < 5); // false
console.log(edad <= 5); // false

// Igualdad débil (==) vs estricta (===)
console.log(edad == 10); // true
console.log(edad == "10"); // true (coerción)
console.log(edad === 10); // true
console.log(edad === "10"); // false (tipos diferentes)

// Desigualdad
console.log(edad != 5); // true
console.log(edad !== "10"); // true (tipo diferente)

// Casos especiales de coerción
console.log(null == undefined); // true (caso especial)
console.log(null === undefined); // false
console.log(0 == false); // true (coerción)
console.log(0 === false); // false

// Mejor práctica: usar === para evitar coerción
let puntuacion = "85";

if (Number(puntuacion) === 85) {
  console.log("Conversión explícita");
}

if (puntuacion === "85") {
  console.log("Comparación de strings");
}
