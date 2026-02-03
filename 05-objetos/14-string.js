const saludo = "Hola Mundo!";
const despedida = new String("Chao mundo :(");

console.log(typeof saludo, typeof despedida); // "string" "object"
console.log(saludo.length);
console.log(saludo.indexOf("Mun"));
console.log(saludo.includes("Mun"));

let nuevoSaludo = saludo.replace("Mun", "Inmun");
console.log(nuevoSaludo);
console.log(saludo.toLowerCase());
console.log(saludo.toUpperCase());
console.log(saludo.substring(0, 3));

const espacios = " Hola Mundo! ";
console.log(espacios.trim());
console.log(espacios.trimStart());
console.log(espacios.trimEnd());
