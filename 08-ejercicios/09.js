const usuarios = [
  { edad: 17, nombre: "Nico", plan: "premiun" },
  { edad: 13, nombre: "Chanchito", plan: "free" },
  { edad: 32, nombre: "Fernanda", plan: "free" },
];

const users = [
  { age: 22, name: "Michael", membership: "premium" },
  { age: 27, name: "Kevin", membership: "free" },
  { age: 29, name: "Happy pig", membership: "free" },
];

const lista = users
  // Unificar las estructuras de usuarios y user
  .map((u) => ({
    edad: u.age,
    nombre: u.name,
    plan: u.membership,
  }))
  // fusionar los array
  .concat(usuarios)
  // Ordenar por edad
  .sort((a, b) => a.edad - b.edad)
  // crear plantilla HTML:
  // <li>Nombre: name, Edad: edad</li>
  .map((u) => `<li>Nombre: ${u.nombre}, Edad: ${u.edad}</li>`);

const html = `
<ol>
  ${lista.join(`
  `)}
</ol>`;

// Imprimir lista en consola
console.log(html);
