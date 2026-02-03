const punto = { x: 10, y: 15 };

// Object.assign - MODIFICA el primer argumento
let referencia = Object.assign(punto, { z: 20, x: 1 });
// punto ahora es: { x: 1, y: 15, z: 20 } - ¡MUTADO!

// Object.assign - copia usando objeto vacío
let clonePunto = Object.assign({}, punto, { z: 20 });

// Object.assign - copia simple
let copiaPunto = Object.assign({}, punto);

// Spread operator - sintaxis moderna (recomendado)
let copia3 = { ...punto };

// Copia manual con for...in
let copia4 = {};
for (let llave in punto) {
  copia4[llave] = punto[llave];
}

// Ejemplo comparativo
const original = { a: 1, b: 2 };

// ❌ Muta el original
// Object.assign(original, { c: 3 });

// ✅ Crea nueva instancia
const nuevaCopia = { ...original, c: 3 };
console.log(original); // { a: 1, b: 2 } - intacto
console.log(nuevaCopia); // { a: 1, b: 2, c: 3 }

// IMPORTANTE: Shallow copy - objetos anidados siguen compartidos
const objetoAnidado = {
  datos: { nombre: "test" },
  numeros: [1, 2, 3],
};

const copiaSuperficial = { ...objetoAnidado };
copiaSuperficial.datos.nombre = "modificado";
console.log(objetoAnidado.datos.nombre); // "modificado" - ¡compartido!
