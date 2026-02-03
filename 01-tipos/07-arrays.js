let criaturas = ["dragón", "unicornio"];
console.log(criaturas);

// Acceso a elementos (índice desde 0)
console.log(criaturas[0]); // "dragón"

// Asignación
criaturas[2] = "fénix";
console.log(criaturas);

// Arrays dispersos
criaturas[10] = "kraken"; // Crea huecos
console.log(criaturas[7]); // undefined

// Tipo de dato
console.log(typeof criaturas); // "object"

// Propiedad length
console.log(criaturas.length); // 11

// Métodos útiles
let mascotas = ["perro", "gato"];

mascotas.push("pájaro"); // Agregar al final
mascotas.unshift("pez"); // Agregar al inicio

let ultimo = mascotas.pop(); // Eliminar último
let primero = mascotas.shift(); // Eliminar primero

console.log(mascotas);

// Verificar si es array
console.log(Array.isArray(criaturas)); // true
console.log(Array.isArray("texto")); // false
