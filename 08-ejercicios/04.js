const usuarios = [
  { edad: 17, nombre: "Nico", plan: "premium" },
  { edad: 13, nombre: "Chanchito", plan: "premium" },
  { edad: 32, nombre: "Fernanda", plan: "free" },
  { edad: 25, nombre: "Felipe", plan: "gold" },
];

function cuantosPremium(users) {
  const premium = users.filter((u) => u.plan !== "free");
  return premium.length;
}
function cuantosMayores(users) {
  const mayores = users.filter((u) => u.edad > 17);
  return mayores.length;
}

console.log(cuantosPremium(usuarios));
console.log(cuantosMayores(usuarios));
