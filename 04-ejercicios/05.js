// Crear algoritmo que devuelva número menor y mayor de un array
let array = [2, 5, 7, 15, -5, -100, 55];

function getMenorMayor(arr) {
  let menor = arr[0];
  let mayor = arr[0];

  for (let numero of arr) {
    menor = numero < menor ? numero : menor;
    mayor = numero > mayor ? numero : mayor;
  }

  return [menor, mayor];
}

let numeros = getMenorMayor(array);
console.log(numeros);
