function paraAbsoluto(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) arr[i] *= -1;
  }
  return arr;
}

const ns = [-2, 3, 5, -15];

const absolutos = paraAbsoluto(ns);

console.log(absolutos);
