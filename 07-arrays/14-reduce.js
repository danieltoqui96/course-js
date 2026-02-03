const numeros = [1, 2, 3, 4];

const suma = numeros.reduce((acc, el) => {
  return acc + el;
}, 0);

console.log(suma);

const anidado = [[1, 2], 3, [4, 5]];

const plano = anidado.reduce((acc, el) => acc.concat(el), []);
console.log(plano);

const usuarios = [
  { edad: 17, nombre: "Nico" },
  { edad: 13, nombre: "Chanchito" },
  { edad: 25, nombre: "Felipe" },
  { edad: 23, nombre: "Poli" },
];

const indexado = usuarios.reduce(
  (acc, el) => ({ ...acc, [el.nombre]: { edad: el.edad } }),
  {}
);

console.log(indexado);
