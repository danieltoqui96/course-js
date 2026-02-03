// Operadores de asignación compuesta
let puntuacion = 10;

puntuacion += 5; // puntuacion = puntuacion + 5
puntuacion -= 3; // puntuacion = puntuacion - 3
puntuacion *= 2; // puntuacion = puntuacion * 2
puntuacion /= 4; // puntuacion = puntuacion / 4
puntuacion %= 5; // puntuacion = puntuacion % 5
puntuacion **= 2; // puntuacion = puntuacion ** 2

console.log(puntuacion);

// Casos prácticos
let experiencia = 100;
let nivel = 1;
let vida = 50;

experiencia += 25; // Ganar XP
nivel *= 2; // Subir nivel
vida -= 15; // Recibir daño
vida *= 1.1; // Regeneración 10%

console.log(`XP: ${experiencia}, Nivel: ${nivel}, Vida: ${vida}`);

// Asignación con strings
let mensaje = "Hola";
mensaje += " mundo";
mensaje += "!";
console.log(mensaje); // "Hola mundo!"

// Destructuring assignment
let [x, y, z] = [10, 20, 30];
x += 5; // 15
y *= 2; // 40
z -= 10; // 20
console.log(`x: ${x}, y: ${y}, z: ${z}`);
