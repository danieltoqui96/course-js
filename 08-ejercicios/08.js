const usuarios = [
  { edad: 17, nombre: "Nico", plan: "premiun" },
  { edad: 13, nombre: "Chanchito", plan: "free" },
  { edad: 32, nombre: "Fernanda", plan: "free" },
  { edad: 25, nombre: "Felipe", plan: "gold" },
];

const lista = usuarios
  // Obtener los usuarios pago
  .filter((u) => u.plan !== "free")
  // Ordenar de mayor a menor edad
  .sort((a, b) => b.edad - a.edad)
  // Devolver el nombre del usuario
  .reduce((acc, el) => [...acc, el.nombre], [])
  // Crear una plantilla HTML
  .map((u) => `<li>${u}</li>`);

const html = `<ol>${lista.join("")}</ol>`;

console.log(html);
