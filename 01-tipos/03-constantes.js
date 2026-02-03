const aplicacion = "Curso JavaScript";

// aplicacion = "Nuevo curso"; // Error: Assignment to constant variable

console.log(aplicacion);

// Buenas prácticas
const VERSION_APP = "1.0.0"; // UPPER_SNAKE_CASE para constantes globales
const configuracion = {
  tema: "oscuro",
  idioma: "español",
};

// const previene reasignación, NO inmutabilidad
const estudiante = {
  nombre: "Ana",
  edad: 22,
};

estudiante.nombre = "Carlos"; // Permitido
// estudiante = {}; // Error

const materias = ["JavaScript", "HTML", "CSS"];
materias.push("React"); // Permitido
// materias = []; // Error

// Cuándo usar cada uno
const PI = 3.14159; // Nunca cambia
let contador = 0; // Puede incrementarse

console.log(`Configuración: ${configuracion.tema}`);
console.log(`Estudiante: ${estudiante.nombre}`);
console.log(`Materias: ${materias.length}`);
