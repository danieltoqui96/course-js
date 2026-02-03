const p1 = Promise.reject(3);
const p2 = 42;
const p3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 1000, "foo");
});

// Promise.all([p1, p2, p3])
//   .then((valores) => console.log("all", valores))
//   .catch((e) => console.log("Error", e));

// Promise.race([p1, p2, p3])
//   .then((valores) => console.log("race", valores))
//   .catch((e) => console.log("Error", e));

// Promise.any([p1, p2, p3])
//   .then((valor) => console.log({valor}))
//   .catch((e) => console.log("Error", e));

Promise.allSettled([p1, p2, p3])
  .then((valores) => console.log({ valores }))
  .catch((e) => console.log("Error", e));
