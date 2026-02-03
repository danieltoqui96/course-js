// Ejercicio 1: comparar precios.
let precioTiendaA = 150;
let precioTiendaB = 130;

console.log(precioTiendaA > precioTiendaB);
console.log(precioTiendaA === precioTiendaB);

// Ejercicio 2: permisos para los usuarios.
let usuario1 = "moderador";
let usuario2 = "usuario";
let usuario3 = "propietario";

console.log("Usuario1 puede modificar: ", usuario1 != "usuario");
console.log("Usuario2 puede modificar: ", usuario2 != "usuario");
console.log("Usuario3 puede modificar: ", usuario3 != "usuario");

// Ejercicio 3: revisar plan.
let planUsuario = "pago";

console.log("plan de usuario free: ", planUsuario === "free");
console.log("plan de usuario premiun: ", planUsuario === "pago");

// Ejercicio 4: elegir un aire acondicionado adecuado.
let largo = 4;
let ancho = 3.8;
let area = largo * ancho;

let tipo1 = area == 16 ? true : false;
let tipo2 = area > 15 && area < 25 ? true : false;
let tipo3 = area > 25 && area < 30 ? true : false;

console.log("Area de la habitacion: " + area + "m²");
console.log("Es adecado un aire de 1 tonelada?: " + tipo1);
console.log("Es adecado un aire de 1 tonelada y media?: " + tipo2);
console.log("Es adecado un aire de 2 toneladas?: " + tipo3);

// Ejercicio 5: mostrar contenido a usuarios.
let paqueteUsuario = "LATAM";

let accesoContenidoLibre = true;

let accesoContenidoFree = paqueteUsuario !== "no registrado";

let accesoContenidoEUR =
  paqueteUsuario === "EUR" || paqueteUsuario === "AllAccess";

let accesoContenidoNacional =
  paqueteUsuario === "Nacional" ||
  paqueteUsuario === "LATAM" ||
  paqueteUsuario === "AllAccess";

let accesoContenidoLatinoamerica =
  paqueteUsuario === "LATAM" || paqueteUsuario === "AllAccess";

console.log("Usuario con paquete: " + paqueteUsuario);
console.log("¿Puede ver contenido libre?: " + accesoContenidoLibre);
console.log("¿Puede ver contenido free?: " + accesoContenidoFree);
console.log("¿Puede ver contenido EUR?: " + accesoContenidoEUR);
console.log("¿Puede ver contenido Nacional?: " + accesoContenidoNacional);
console.log(
  "¿Puede ver contenido Latinoamérica?: " + accesoContenidoLatinoamerica
);

// Ejercicio 6: encendido de molino de café.
let estaConectado = true;
let tieneContenedor = true;

let puedeEncender = estaConectado && tieneContenedor;

console.log("¿el molino puede encender?: " + puedeEncender);
