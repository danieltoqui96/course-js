let promesa = new Promise((resolve, reject) => {
  // resolve(42);
  // setTimeout(() => resolve(42), 10000);
  // setTimeout(() => reject(42), 10000);
  setTimeout(() => resolve("Hola mundo"), 1000);
});

promesa.then(
  (valor) => console.log(valor),
  (e) => console.log("error", e)
);
