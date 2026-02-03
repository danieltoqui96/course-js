let protagonista = "Tanjiro";
let serie = "Demon Slayer";
let años = 16;

// Creación de objeto - sintaxis literal
let personajeAnime = {
  nombre: protagonista,
  anime: serie,
  edad: años,
};

console.log(personajeAnime);

// Acceso a propiedades
console.log(personajeAnime.anime); // Notación de punto
console.log(personajeAnime["nombre"]); // Notación de corchetes

// Modificación
personajeAnime.edad = 13;

// Acceso dinámico
let propiedad = "edad";
personajeAnime[propiedad] = 14;

// Eliminación
delete personajeAnime.anime;
console.log(personajeAnime);

// Sintaxis abreviada (ES6+)
let poder = "Respiración del agua";
let rango = "Cazador de demonios";

let otroPersonaje = {
  protagonista, // equivale a protagonista: protagonista
  poder,
  rango,
};

// Métodos en objetos
let guerrero = {
  nombre: "Inosuke",
  atacar: function () {
    return `${this.nombre} ataca con furia!`;
  },
  // Sintaxis moderna (ES6+)
  defender() {
    return `${this.nombre} se defiende`;
  },
};

console.log(guerrero.atacar());
