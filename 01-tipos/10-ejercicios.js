//  Ejercicio 1: Datos de identificación
const nombre = "Chanchito";
const apellido = "Feliz";
const fechaNacimiento = "15 de marzo de 1990";
let direccion = "Calle Falsa 123";
let edad = 34;
const paisNacimiento = "Argentina";
let suscripcionActiva = true;

console.log(`
  --- Carta de Identificación ---
  Nombre : ${nombre}
  Apellido: ${apellido}
  Fecha de Nacimiento: ${fechaNacimiento}
  Dirección: ${direccion}
  Edad: ${edad}
  País de Nacimiento: ${paisNacimiento}
  Suscripción Activa: ${suscripcionActiva}
  --- Fin de los datos ---
  `);

//  Ejercicio 2: Datos de un jugador.
let pasesJugador = null;
console.log(pasesJugador);
pasesJugador = 18;
console.log(pasesJugador);
pasesJugador = "87%";
console.log(pasesJugador);

// Ejercicio 3: Crear listas.
const listaCompras = ["leche", "pan", "atún"];
const listaDeseos = ["TV", "Nintendo"];
const listaPendientes = ["agua", "gas", "cerveza"];

console.log(listaCompras);
console.log(listaDeseos);
console.log(listaPendientes);

//  Ejercicio 4: Lista de stock con valores null.
const listaArticulos = [2, 4, 5, null, 2, 3, null, 6];
console.log(listaArticulos);

// Ejercicio 5: crear objeto de usuario.
const usuario = {
  nombre: "Chanchito",
  apellido: "Feliz",
  fechaNacimiento: "15 de marzo de 1990",
  direccion: "Calle Falsa 123",
  edad: 34,
  paisNacimiento: "Argentina",
  suscripcionActiva: true,
};
console.log("--- Carta de Identificación ---");
console.log(usuario);
console.log("--- Fin de los datos ---");
