const punto = {
  x: 10,
  y: 15,
  dibujar() {
    console.log("dibujando");
  },
};

// Verificar propiedad con 'in'
if ("dibujar" in punto) {
  punto.dibujar();
}

// Listar claves propias enumerables
for (let llave of Object.keys(punto)) {
  console.log(llave, punto[llave]);
}

// Listar pares [clave, valor]
for (let entry of Object.entries(punto)) {
  console.log(entry);
}

// for...in incluye propiedades heredadas
for (let llave in punto) {
  console.log(llave, punto[llave]);
}

// Solo propiedades propias con for...in
for (let llave in punto) {
  if (Object.prototype.hasOwnProperty.call(punto, llave)) {
    console.log("[propia]", llave, punto[llave]);
  }
}

// Métodos útiles
const propiasEnumerables = Object.keys(punto);
const propiasConValores = Object.entries(punto);
const propiasTodas = Object.getOwnPropertyNames(punto);
const propiosSimbolos = Object.getOwnPropertySymbols(punto);

console.log(punto.hasOwnProperty("x")); // true

// Eliminar propiedad
// delete punto.dibujar;
// console.log("dibujar" in punto); // false
