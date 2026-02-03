// Operadores aritméticos básicos
let numero1 = 5;
let numero2 = 7;

console.log(numero1 + numero2, "suma"); // 12
console.log(numero1 - numero2, "resta"); // -2
console.log(numero1 * numero2, "multiplicación"); // 35
console.log(numero1 / numero2, "división"); // 0.714...
console.log(numero1 % numero2, "módulo"); // 5

// Pre-incremento vs Post-incremento
let contador = 5;

console.log(++contador); // 6 (incrementa antes de usar)
console.log(contador++); // 6 (usa valor, luego incrementa)
console.log(contador); // 7

// Pre-decremento vs Post-decremento
console.log(--contador); // 6 (decrementa antes de usar)
console.log(contador--); // 6 (usa valor, luego decrementa)
console.log(contador); // 5

// Diferencia práctica en expresiones
let x = 10;
let y = 10;

let resultado1 = ++x * 2; // 22 (x=11, luego 11*2)
let resultado2 = y++ * 2; // 20 (10*2, luego y=11)

console.log(`Pre: ${resultado1}, x=${x}`); // 22, x=11
console.log(`Post: ${resultado2}, y=${y}`); // 20, y=11
