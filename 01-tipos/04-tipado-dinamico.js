let puntuacion = 42; // number
let curso = "Curso de JavaScript"; // string
let activo = true; // boolean
let sinValor; // undefined
let datosVacios = null; // object (quirk histórico)

// Verificación de tipos
console.log(typeof puntuacion); // "number"
console.log(typeof curso); // "string"
console.log(typeof activo); // "boolean"
console.log(typeof sinValor); // "undefined"
console.log(typeof datosVacios); // "object"

// Cambio dinámico de tipos
let variable = 100;
console.log(typeof variable); // "number"

variable = "Ahora soy texto";
console.log(typeof variable); // "string"

variable = false;
console.log(typeof variable); // "boolean"

// Coerción automática de tipos
let edad = 25;
let mensaje = "Tienes " + edad + " años"; // number → string
console.log(mensaje);
console.log(typeof mensaje); // "string"

let resultado = puntuacion * "2"; // string → number
console.log(resultado); // 84
console.log(typeof resultado); // "number"
