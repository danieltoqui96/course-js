const usuario = { id: 1 };

// Agregar propiedades dinámicamente
usuario.nombre = "Nicolas";
usuario.guardar = function () {
  console.log("Guardando", usuario.nombre);
};

usuario.guardar();

// Eliminar propiedades
delete usuario.nombre;
delete usuario.guardar;
console.log(usuario); // { id: 1 }

// Object.seal() - permite modificar pero no agregar/eliminar
const usuario1 = Object.seal({ id: 1 });
usuario1.nombre = "Nico"; // No se agrega
usuario1.id = 2; // Se modifica
console.log(usuario1); // { id: 2 }

// Comparación de mutabilidad
let normal = { id: 1 };
let sellado = Object.seal({ id: 1 });
let congelado = Object.freeze({ id: 1 });

normal.id = 2; // ✅ Funciona
sellado.id = 2; // ✅ Funciona
congelado.id = 2; // ❌ No funciona

normal.nombre = "Ana"; // ✅ Funciona
sellado.nombre = "Ana"; // ❌ No funciona
congelado.nombre = "Ana"; // ❌ No funciona
