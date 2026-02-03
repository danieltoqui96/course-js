let esMayorDeEdad = false;
let tieneSuscripcion = true;

// Operadores lógicos básicos
console.log("AND:", esMayorDeEdad && tieneSuscripcion); // false
console.log("OR:", esMayorDeEdad || tieneSuscripcion); // true
console.log("NOT:", !esMayorDeEdad); // true

// Casos prácticos
let tienePermiso = esMayorDeEdad && tieneSuscripcion;
let puedeAcceder = esMayorDeEdad || tieneSuscripcion;

console.log(`Acceso completo: ${tienePermiso}`);
console.log(`Puede acceder: ${puedeAcceder}`);

// Short-circuit evaluation
let usuario = null;
let configuracion = { tema: "oscuro" };

// AND: retorna primer valor falsy sin evaluar el resto
let tema = usuario && usuario.preferencias && usuario.preferencias.tema;
console.log("tema:", tema); // null

// OR: retorna primer valor truthy o el último si todos son falsy
let temaDefault = tema || configuracion.tema || "claro";
console.log("tema con fallback:", temaDefault); // "oscuro"

// Precedencia: ! > && > ||
let a = true,
  b = false,
  c = true;
let resultado = a || (b && c); // Se evalúa como: a || (b && c)
console.log("precedencia:", resultado); // true
