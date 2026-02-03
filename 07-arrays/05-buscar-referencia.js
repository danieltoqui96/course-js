const usuarios = [
  { id: 1, name: "Chanchito" },
  { id: 1, name: "Felipe" },
  { id: 2, name: "Feliz" },
];

// buscar objeto
// const resultado = usuarios.indexOf({ id: 1, name: "Chanchito" });
const resultado = usuarios.find(function (usuario) {
  return usuario.id === 1;
});

const resultado2 = usuarios.find((usuario) => usuario.id === 1);
console.log(resultado2);

// buscar indice
const resultado3 = usuarios.findIndex((usuario) => usuario.id === 1);
console.log(resultado3);
