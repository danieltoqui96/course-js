// Operador ternario básico
let años = 18;
let permisoAcceso = años > 17 ? "Acceso autorizado" : "Acceso denegado";
console.log(permisoAcceso);

// Ternarios anidados para múltiples condiciones
let calificacion = 92;
let categoria =
  calificacion >= 90
    ? "Excelente"
    : calificacion >= 80
    ? "Muy bueno"
    : calificacion >= 70
    ? "Bueno"
    : calificacion >= 60
    ? "Regular"
    : "Insuficiente";

console.log(`Calificación ${calificacion}: ${categoria}`);

// Asignaciones condicionales
let usuario = "admin";
let permisos =
  usuario === "admin" ? ["leer", "escribir", "eliminar"] : ["leer"];

let esMiembro = true;
let descuento = esMiembro ? 0.15 : 0;

console.log(`Permisos: ${permisos}`);
console.log(`Descuento: ${descuento * 100}%`);

// En funciones
function saludar(nombre, esAmigo) {
  return esAmigo ? `¡Hola ${nombre}!` : `Buenos días, ${nombre}`;
}

console.log(saludar("Ana", true));
console.log(saludar("Sr. García", false));

// Casos comunes
let cantidad = 1;
let texto = `${cantidad} producto${cantidad !== 1 ? "s" : ""}`;

let precio = 99.99;
let precioFormateado = precio > 0 ? `$${precio.toFixed(2)}` : "Gratis";

console.log(texto);
console.log(precioFormateado);
