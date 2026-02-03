function suma(a, b) {
  let total = 0;
  for (let n of arguments) {
    total += n;
  }

  return total;
}

console.log(suma(1, 2, 3, 4));

function suma2(a, b) {
  return Array.from(arguments).reduce((acc, el) => acc + el);
}

console.log(suma2(1, 2, 3, 4));
