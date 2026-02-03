function Usuario() {
  let id = 1; // Variable privada
  this.name = "Nicolas"; // Propiedad pública

  let log = function () {
    // Función privada
    console.log("logging...");
  };

  this.guardar = function () {
    // Método público
    log(); // Accede a función privada
    console.log("guardando...");
  };
}

const usuario = new Usuario();
usuario.guardar(); // Funciona
// usuario.log(); // Error - no accesible
// console.log(usuario.id); // undefined - no accesible
