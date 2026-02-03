function getProto(u) {
  return Object.getPrototypeOf(u);
}

function Entidad() {}

Entidad.prototype.save = function () {
  console.log("guardadndo desde entidad");
};

function User() {}

User.prototype.save = function () {
  console.log("guardando desde user");
};

Object.setPrototypeOf(User.prototype, Entidad.prototype);

const u = new User();
// Hasta ahora tenemos un User con un metodo save (guardando desde user)

// Para acceder al save del Entidad debo hacer lo siguiente
console.log(Object.getPrototypeOf(Object.getPrototypeOf(u)).save());
// Tambien podemos crear una funcion para hacerlo mas legible
console.log(getProto(getProto(u)).save());

// mejor forma usando Call
function Product() {}

Product.prototype.save = function (datos, opciones) {
  // Llamo al método del padre pasando this y los parámetros adicionales
  Entidad.prototype.save.call(this, datos, opciones);
  console.log("Guardando desde product");
};

Object.setPrototypeOf(Product.prototype, Entidad.prototype);
