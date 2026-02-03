// Paso por referencia en objetos
let a = { prop: 1 };

function suma(n) {
  n.prop++; // Mutación: afecta el objeto original
}

suma(a);
console.log(a); // { prop: 2 }

// Reasignación no afecta el original
function reemplazar(n) {
  n = { prop: 999 }; // Solo cambia referencia local
}

reemplazar(a);
console.log(a); // { prop: 2 } - no cambió

// Copia superficial para evitar mutación
function sumaInmutable(obj) {
  const copia = { ...obj };
  copia.prop++;
  return copia;
}

const b = { prop: 5 };
const b2 = sumaInmutable(b);
console.log(b); // { prop: 5 } - original intacto
console.log(b2); // { prop: 6 } - copia modificada
