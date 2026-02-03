let operacion = "listar";

switch (operacion) {
  case "listar":
    console.log("Accion de listar");
    break;
  case "guardar":
    console.log("Accion de guardar");
    break;
  default:
    console.log("Accion no definida");
}

// Días de la semana
let dia = "lunes";
switch (dia) {
  case "lunes":
  case "martes":
  case "miércoles":
  case "jueves":
  case "viernes":
    console.log("Día laboral");
    break;
  case "sábado":
  case "domingo":
    console.log("Fin de semana");
    break;
  default:
    console.log("Día inválido");
}

// Estados de pedido
let estado = "procesando";
switch (estado) {
  case "pendiente":
    console.log("⏳ Esperando pago");
    break;
  case "procesando":
    console.log("⚙️ Preparando envío");
    break;
  case "enviado":
    console.log("🚚 En camino");
    break;
  default:
    console.log("❓ Estado desconocido");
}

// Fall-through sin break
let calificacion = "B";
switch (calificacion) {
  case "A":
    console.log("Excelente");
    break;
  case "B":
    console.log("Muy bueno");
  // Sin break - continúa al siguiente caso
  case "C":
    console.log("Aprobado");
    break;
  default:
    console.log("Revisar calificación");
}
