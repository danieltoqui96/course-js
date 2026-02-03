// Encapsulación

const usuario = {
  nombre: "Hola",
  apellido: "Mundo",
  getNombreCompleto() {
    return [this.nombre, this.apellido].join(" ");
  },
};

console.log(usuario.getNombreCompleto());

// Abstracción
const user = new User();
user.password = "chanchito";
user.save();

// Herencia
// User
// Restaurante
// Motociclista

// Polimorfismo
function validaEntidad(entidad) {
  // ...
  entidad.save();
}
