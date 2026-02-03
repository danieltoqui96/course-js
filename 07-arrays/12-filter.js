const usuarios = [
  { edad: 17, nombre: "Nico" },
  { edad: 13, nombre: "Chanchito" },
  { edad: 25, nombre: "Felipe" },
  { edad: 23, nombre: "Poli" },
];

const mayores = usuarios.filter((u) => u.edad > 17);

console.log(mayores);
