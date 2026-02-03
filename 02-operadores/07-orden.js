// Precedencia de operadores (PEMDAS)
let calculo = (8 / 2) * (2 + 2);
console.log(calculo); // 16

// Sin paréntesis - precedencia natural
let sinParentesis1 = 2 + 3 * 4; // 2 + 12 = 14
let sinParentesis2 = 10 - 6 / 2; // 10 - 3 = 7

console.log(`2 + 3 * 4 = ${sinParentesis1}`);
console.log(`10 - 6 / 2 = ${sinParentesis2}`);

// Cambiar precedencia con paréntesis
let conParentesis1 = (2 + 3) * 4; // 5 * 4 = 20
let conParentesis2 = (10 - 6) / 2; // 4 / 2 = 2

console.log(`(2 + 3) * 4 = ${conParentesis1}`);
console.log(`(10 - 6) / 2 = ${conParentesis2}`);

// Exponenciación tiene mayor precedencia
let exponente1 = 2 ** 3 * 4; // 8 * 4 = 32
let exponente2 = 2 * 3 ** 2; // 2 * 9 = 18

console.log(`2 ** 3 * 4 = ${exponente1}`);
console.log(`2 * 3 ** 2 = ${exponente2}`);

// Asociatividad
let asociatividad1 = (12 / 3) * 2; // Izq a der: (12/3)*2 = 8
let asociatividad2 = 2 ** (3 ** 2); // Der a izq: 2**(3**2) = 512

console.log(`12 / 3 * 2 = ${asociatividad1}`);
console.log(`2 ** 3 ** 2 = ${asociatividad2}`);
