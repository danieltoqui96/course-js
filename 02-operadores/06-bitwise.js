// Operadores bitwise básicos
console.log(1 | 3); // OR:  00000001 | 00000011 = 3
console.log(1 | 4); // OR:  00000001 | 00000100 = 5
console.log(3 | 5); // OR:  00000011 | 00000101 = 7

console.log(1 & 3); // AND: 00000001 & 00000011 = 1
console.log(1 & 4); // AND: 00000001 & 00000100 = 0
console.log(3 & 5); // AND: 00000011 & 00000101 = 1

// Otros operadores bitwise
console.log(1 ^ 3); // XOR: 2
console.log(~1); // NOT: -2 (invierte todos los bits)
console.log(1 << 1); // Left shift: 2
console.log(4 >> 1); // Right shift: 2

// Sistema de permisos con flags
const PERMISOS = {
  LEER: 1, // 00000001
  ESCRIBIR: 2, // 00000010
  EJECUTAR: 4, // 00000100
  ELIMINAR: 8, // 00001000
};

let permisosUsuario = PERMISOS.LEER | PERMISOS.ESCRIBIR; // 3
permisosUsuario |= PERMISOS.EJECUTAR; // Agregar permiso

let puedeEscribir = (permisosUsuario & PERMISOS.ESCRIBIR) !== 0;
console.log("¿Puede escribir?", puedeEscribir); // true

permisosUsuario &= ~PERMISOS.ESCRIBIR; // Quitar permiso
console.log("Permisos finales:", permisosUsuario);
