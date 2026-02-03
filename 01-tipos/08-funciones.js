// Declaración básica
function mostrarBienvenida() {
  console.log("Bienvenido al curso de JavaScript");
}

mostrarBienvenida();

// Función con return
function calcularSuma() {
  return 15 + 27;
}

let total = calcularSuma();
console.log(total);

// Función con parámetros
function saludarPersona(nombre, edad) {
  return `Hola ${nombre}, tienes ${edad} años`;
}

let mensaje = saludarPersona("Ana", 25);
console.log(mensaje);

// Parámetros predeterminados (ES6+)
function crearPerfil(usuario = "Invitado", rol = "Usuario") {
  return `${usuario} - Rol: ${rol}`;
}

console.log(crearPerfil());
console.log(crearPerfil("Carlos", "Admin"));

// Expresión de función
const multiplicar = function (a, b) {
  return a * b;
};

console.log(multiplicar(6, 7));

// Función flecha (ES6+)
const dividir = (a, b) => {
  return a / b;
};

// Versión corta para una expresión
const elevarAlCuadrado = (x) => x * x;

console.log(dividir(84, 2));
console.log(elevarAlCuadrado(6));
