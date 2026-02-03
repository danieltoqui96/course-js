// Creación de objetos
let obj1 = {}; // Literal (recomendado)
let obj2 = new Object(); // Constructor

// Otros tipos - usar literales, no constructores con 'new'
let arr1 = [];
let arr2 = new Array();

let str1 = "Hola";
let str2 = new String("Hola"); // ❌ Crea objeto, no primitivo

let num1 = 42;
let num2 = new Number(42); // ❌ Crea objeto

console.log(typeof str1, typeof str2); // "string" "object"
console.log(typeof num1, typeof num2); // "number" "object"

// Constructor personalizado
function Usuario() {
  this.name = "Chanchito feliz";
}

let user = new Usuario();
console.log(user.constructor); // [Function: Usuario]
