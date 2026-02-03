let usuario = {
  id: 1,
  nombre: "desarrollador",
  edad: 25,
};

for (let propiedad in usuario) {
  console.log(propiedad, usuario[propiedad]);
}

// Mostrar configuración
let config = { tema: "oscuro", idioma: "es", notificaciones: true };
for (let clave in config) {
  console.log(`${clave}: ${config[clave]}`);
}

// Contar propiedades
let contador = 0;
for (let prop in usuario) {
  contador++;
}
console.log(`Total propiedades: ${contador}`);

// Con arrays (no recomendado - usar for-of)
let frutas = ["manzana", "banana"];
for (let indice in frutas) {
  console.log(indice, frutas[indice]);
}
