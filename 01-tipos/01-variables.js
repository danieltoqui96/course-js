let javascript = "Hola Mundo";

// Convenciones de nomenclatura: PascalCase, camelCase, snake_case
let UpperCamelCase; // Para clases
let camelCase; // Estándar JS
let snake_case; // Evitar en JS

console.log(javascript);

// Declaración múltiple
let apellido, animal;
apellido = "Hernández";

let nombre = "Juan",
  edad = 25;
let a,
  b,
  c = 10; // Solo 'c' = 10, a y b = undefined

// let vs var: block scope vs function scope
if (true) {
  var oldWay = "visible fuera del bloque";
  let newWay = "solo visible dentro del bloque";
}

console.log(oldWay);
// console.log(newWay); // Error: newWay is not defined
