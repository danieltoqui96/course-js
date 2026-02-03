// validar indice que no sea menor a cero y que el elemento exista en el array
function getByIdx(arr, idx) {
  if (idx < 0 || idx >= arr.length) {
    return -1;
  }
  return arr[idx];
}

let resultado = getByIdx([1, 2], 1);
console.log("Resultado " + resultado);
