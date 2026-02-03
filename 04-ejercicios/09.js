// crear algoritmo que devuelva un array de objetos en base a pares
let pairs = [
  [1, { name: "Nicolas" }],
  [2, { name: "Felipe" }],
  [3, { name: "Chanchito" }],
];

let array = [
  { id: 1, name: "Nicolas" },
  { id: 2, name: "Felipe" },
  { id: 3, name: "Chanchito" },
];

function toCollection(arr) {
  let collection = [];
  for (let i = 0; i < arr.length; i++) {
    collection[i] = {
      id: arr[i][0],
      name: arr[i][1].name,
    };
  }
  return collection;
}

let resultado = toCollection(pairs);
console.log(resultado);
