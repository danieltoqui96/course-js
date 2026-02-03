let usuarios = [
  { id: 1, activo: true },
  { id: 2, activo: false },
  { id: 3, activo: false },
];

let todosActivos = usuarios.every((u) => {
  console.log("todos activos", u.id);
  return u.activo;
});

let algunActivos = usuarios.some((u) => {
  console.log(u.id);
  return u.activo;
});
