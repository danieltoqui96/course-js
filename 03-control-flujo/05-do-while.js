// WHILE - condición se evalúa ANTES
let i = 2;

while (i < 2) {
  if (i % 2 === 0) console.log("Numero par", i);
  i++;
}

// DO-WHILE - código se ejecuta PRIMERO
i = 0;
do {
  if (i % 2 === 0) console.log("Numero par desde do while", i);
  i++;
} while (i < 2);

// Menú que debe mostrarse al menos una vez
let opcion;
do {
  console.log("1. Nuevo juego");
  console.log("2. Cargar juego");
  console.log("3. Salir");
  opcion = 3;
} while (opcion !== 3);

// Validación que debe intentarse al menos una vez
let password;
do {
  password = "123456";
  console.log("Validando contraseña...");
} while (password !== "123456");
