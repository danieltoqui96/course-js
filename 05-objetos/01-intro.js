let usuario = {
  email: "nico@holamundo.io",
  nombre: "Nicolas",
  direccion: {
    calle: "Queen st",
    numero: 15,
  },
  activo: true,
  recuperarClave: function () {
    console.log("Recuperando Clave...");
  },
};

// Acceso a propiedades
console.log(usuario.email); // "nico@holamundo.io"
console.log(usuario.direccion.calle); // "Queen st"
console.log(usuario["direccion"]["numero"]); // 15

// Invocar métodos
usuario.recuperarClave();

// Modificar propiedades
usuario.direccion.numero = 25;
usuario.direccion.ciudad = "Toronto";

// Agregar métodos
usuario.mostrarInfo = function () {
  console.log(`Usuario: ${this.nombre}, Email: ${this.email}`);
};

// Sintaxis moderna para métodos (ES6+)
let usuarioModerno = {
  nombre: "Ana",
  saludar() {
    return `Hola, soy ${this.nombre}`;
  },
};
