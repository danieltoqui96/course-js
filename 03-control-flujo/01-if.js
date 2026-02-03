let años = 15;

if (años > 17) {
  console.log("Usuario mayor de edad");
}

let puntuacion = 85;

if (puntuacion >= 60) {
  console.log("¡Felicidades! Has aprobado el examen");
  console.log(`Tu puntuación es: ${puntuacion}`);
}

let usuario = "admin";
let estaLogueado = true;
let intentos = 3;

if (usuario === "admin") {
  console.log("Acceso de administrador concedido");
}

if (estaLogueado) {
  console.log("Sesión activa");
}

if (intentos > 0) {
  console.log(`Te quedan ${intentos} intentos`);
}

// Operadores lógicos
let edad = 25;
let tieneLicencia = true;

if (edad >= 18 && tieneLicencia) {
  console.log("Puede conducir legalmente");
}

if (!tieneLicencia) {
  console.log("Advertencia: Sin licencia");
}

// Valores truthy y falsy
let nombre = "Carlos";
let configuracion = null;

if (nombre) {
  console.log(`Bienvenido, ${nombre}`);
}

if (configuracion) {
  console.log("Configuración cargada");
}
