function Usuario() {
  this.id = 1;
  this.recuperarClave = function () {
    console.log("recuperando clave..");
  };
}

let usuario = new Usuario();
console.log(usuario);

// Constructor con parámetros
function Cliente(nombre, email) {
  this.nombre = nombre;
  this.email = email;
  this.activo = true;
  this.mostrarInfo = function () {
    return `${this.nombre} - ${this.email}`;
  };
}

let cliente1 = new Cliente("Ana", "ana@email.com");
let cliente2 = new Cliente("Carlos", "carlos@email.com");

console.log(cliente1.mostrarInfo());

// Diferencia con factory functions
function crearProducto(nombre) {
  return { nombre }; // return explícito
}

function Producto(nombre) {
  this.nombre = nombre; // sin return, usa 'new'
}

let producto1 = crearProducto("Laptop");
let producto2 = new Producto("Mouse");
