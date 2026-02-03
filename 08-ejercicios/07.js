const usuarios = [
  { edad: 17, nombre: "Nico", plan: "premiun" },
  { edad: 13, nombre: "Chanchito", plan: "free" },
  { edad: 32, nombre: "Fernanda", plan: "free" },
  { edad: 25, nombre: "Felipe", plan: "gold" },
];

function groupBy(arr, prop) {
  return arr.reduce((acc, el) => {
    const key = el[prop];
    return {
      ...acc,
      [key]: acc[key] ? [...acc[key], el] : [el],
    };
  }, {});
}

const grouped = groupBy(usuarios, "plan");
console.log({ grouped });
