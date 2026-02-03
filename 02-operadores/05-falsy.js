// Los 7 valores falsy en JavaScript
console.log(Boolean(false)); // false
console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false
console.log(Boolean(0n)); // false (BigInt)

// Valores por defecto con ||
let nombreUsuario = "";
let displayName = nombreUsuario || "invitado";
console.log(displayName); // "invitado"

// Short-circuit con funciones
function procesarDatos() {
  console.log("Procesando datos costosos...");
  return false;
}

function mostrarError() {
  console.log("Mostrando error");
  return true;
}

// Solo ejecuta procesarDatos(), mostrarError() se omite
let resultado = procesarDatos() && mostrarError();
console.log("Resultado:", resultado); // false

// Diferencia entre || y ?? (nullish coalescing)
let valor1 = 0;
let valor2 = "";

console.log(valor1 || "default"); // "default" (0 es falsy)
console.log(valor1 ?? "default"); // 0 (0 no es null/undefined)
console.log(valor2 || "default"); // "default" ("" es falsy)
console.log(valor2 ?? "default"); // "" ("" no es null/undefined)

// Casos prácticos
let usuario = null;
let email = usuario && usuario.email; // null (sin error)

let callback = null;
callback && callback(); // No ejecuta

let esAdmin = true;
let permisos = esAdmin && ["leer", "escribir", "eliminar"];
console.log("Permisos:", permisos);
