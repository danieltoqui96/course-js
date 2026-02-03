// Ejercicio 1: Tamaño máximo de carga.
let tamanoArchivo = 4;
let tamanoMaximo = 5;

if (tamanoArchivo <= tamanoMaximo)
  console.log("El archivo cumple con el tamaño permitido");
else console.log("El archivo ha excedido el tamaño maximo permitido");

// Ejercicio 2: Contraseña más segura.
let nuevaContrasena = "palabra";
const numCaracteresMinimos = 6;

if (nuevaContrasena < numCaracteresMinimos) console.log("muy corta");
else console.log("contraseña segura");

// Ejercicio 3: pava eléctrica.
let pavaElectrica = {
  agua: true,
  temperatura: 0,
  encendido: false,
};

let tieneAgua = true;
let encendido = false;
let temperatura = 0;

if (!tieneAgua) {
  console.log("La pava no tiene agua, no puede encender");
} else {
  encendido = true;
  console.log("La pava está encendida");
}

while (encendido && temperatura < 100) {
  console.log(
    "Calentando agua... la temperatura es de: " + temperatura + " grados"
  );
  temperatura = temperatura + 25;
}

if (temperatura >= 100) {
  console.log(
    "La temperatura de la pava ha llegado al máximo, la pava se apagará."
  );
  encendido = false;
  console.log("Ahora tienes agua caliente a " + temperatura + " grados");
}

// Ejercicio 4: Batería portátil.
let dispositivo = "MacBook";
let potencia = 0;

switch (dispositivo.toLowerCase()) {
  case "movil":
    potencia = 25;
    break;
  case "macbook":
    potencia = 65;
    break;
  case "lampara":
    potencia = 5;
    break;
  default:
    potencia = 0;
    console.log("Dispositivo desconocido, no se suministra energia");
}

if (potencia > 0) {
  console.log("la bateria suministra " + potencia + " watts al " + dispositivo);
}

// Ejercicio 5: Molino de café.

let tieneContenedor = true;
let tazas = 0;

const tiempoPorTaza = 5;

if (!tieneContenedor) {
  console.log('"Error: Coloca el contenedor de café molido antes de moler');
} else if (tazas <= 0) {
  console.log("No se ha seleccionado ninguna taza.");
} else {
  console.log("Molino listo. Iniciando molienda...");

  let tiempoTotal = tazas * tiempoPorTaza;
  console.log("Moliendo café para " + tazas + " tazas...");
  console.log("Tiempo estimado: " + tiempoTotal + " segundos");
}

// Ejercicio 6: Prestamos.
// Datos del usuario
let tieneCuenta = false; // Cambiar a true o false según el caso
let puntajeCredito = 720; // Cambiar según el puntaje del usuario

// Definir la tasa base según el puntaje de crédito
let tasaInteres;

if (puntajeCredito >= 750) {
  tasaInteres = 10;
} else if (puntajeCredito >= 700) {
  tasaInteres = 15;
} else if (puntajeCredito >= 650) {
  tasaInteres = 20;
} else {
  console.log(
    "No podemos ofrecer un préstamo debido a un puntaje de crédito bajo."
  );
  tasaInteres = null;
}

// Aplicar descuento del 10% si la tasa es mayor o igual a 15% y el usuario tiene cuenta
if (tasaInteres !== null && tieneCuenta && tasaInteres >= 15) {
  tasaInteres *= 0.9;
}

// Mostrar el resultado si el usuario califica
if (tasaInteres !== null) {
  console.log("El préstamo ha sido aprobado.");
  console.log("Tasa de interés final: " + tasaInteres + "%");
}

// Ejercicio 7: Alimentador mascota .
// Datos del animal
let tipoMascota = "perro"; // "perro" o "gato"
let peso = 10; // Peso en kg

// Definir la cantidad de comida según el peso y tipo de animal
let cantidadComida;

if (tipoMascota === "perro") {
  if (peso < 5) {
    cantidadComida = 100; // gramos
  } else if (peso < 10) {
    cantidadComida = 200;
  } else if (peso < 20) {
    cantidadComida = 300;
  } else {
    cantidadComida = 400;
  }
} else if (tipoMascota === "gato") {
  if (peso < 3) {
    cantidadComida = 50; // gramos
  } else if (peso < 6) {
    cantidadComida = 100;
  } else {
    cantidadComida = 150;
  }
}

console.log(
  "Cantidad de comida diaria recomendada: " + cantidadComida + " gramos"
);
// Mostrar resultado si el tipo de animal es válido
if (cantidadComida !== null) {
  console.log(
    "El alimentador liberará " +
      cantidadComida +
      " gramos de comida para tu " +
      tipoAnimal +
      "."
  );
}
