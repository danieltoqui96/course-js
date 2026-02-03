function crearUsuario(nombre, email) {
  return {
    email,
    nombre,
    activo: true,
    recuperarClave: function () {
      console.log("Recuperando Clave...");
    },
  };
}

let usuario1 = crearUsuario("Nicolas", "nico@holamundo.io");
let usuario2 = crearUsuario("Chanchito", "chanchito@holamundo.io");

usuario1.recuperarClave();

// Factory function avanzada
function crearProducto(nombre, precio, categoria = "general") {
  return {
    nombre,
    precio,
    categoria,
    disponible: true,
    aplicarDescuento(porcentaje) {
      this.precio = this.precio * (1 - porcentaje / 100);
      return this.precio;
    },
    mostrarInfo() {
      return `${this.nombre} - $${this.precio} (${this.categoria})`;
    },
  };
}

let producto1 = crearProducto("Laptop", 1000, "tecnología");
let producto2 = crearProducto("Libro", 20);

console.log(producto1.mostrarInfo()); // "Laptop - $1000 (tecnología)"
producto1.aplicarDescuento(10);
console.log(producto1.precio); // 900
