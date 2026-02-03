let años = 15;

if (años > 17) {
  console.log("Usuario mayor de edad");
} else if (años > 13) {
  console.log("Usuario necesita estar acompañado de sus padres");
} else {
  console.log("No puede ingresar");
}

// Sistema de calificaciones
let puntuacion = 87;

if (puntuacion >= 90) {
  console.log("Calificación: A - Excelente");
} else if (puntuacion >= 80) {
  console.log("Calificación: B - Muy bueno");
} else if (puntuacion >= 70) {
  console.log("Calificación: C - Bueno");
} else if (puntuacion >= 60) {
  console.log("Calificación: D - Regular");
} else {
  console.log("Calificación: F - Reprobado");
}

// Validación de email
let email = "usuario@email.com";

if (!email) {
  console.log("Error: Email es requerido");
} else if (!email.includes("@")) {
  console.log("Error: Email debe contener @");
} else if (email.length < 5) {
  console.log("Error: Email muy corto");
} else {
  console.log("Email válido");
}

// Sistema de descuentos
let cantidadProductos = 25;

if (cantidadProductos >= 100) {
  console.log("Descuento mayorista: 20%");
} else if (cantidadProductos >= 50) {
  console.log("Descuento por volumen: 15%");
} else if (cantidadProductos >= 20) {
  console.log("Descuento estándar: 10%");
} else if (cantidadProductos >= 10) {
  console.log("Descuento mínimo: 5%");
} else {
  console.log("Sin descuento aplicable");
}

// Return temprano para evitar else if innecesarios
function clasificarEdad(edad) {
  if (edad < 0) return "Edad inválida";
  if (edad < 13) return "Niño";
  if (edad < 18) return "Adolescente";
  if (edad < 65) return "Adulto";
  return "Adulto mayor";
}

console.log(clasificarEdad(15));
