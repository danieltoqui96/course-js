function suma(fn, ...rest) {
  return fn(rest.reduce((acc, el) => acc + el));
}

suma(
  (resultado) => {
    console.log(resultado);
  },
  1,
  2,
  3,
  4
);
