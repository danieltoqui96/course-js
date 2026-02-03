// Constructor padre con propiedades y métodos comunes
function Entidad(name) {
  this.name = name || "Entidad genérica";
}

Entidad.prototype.save = function () {
  console.log("Guardando", this.name);
};

// Constructor hijo User
function User(name) {
  // Llamamos al constructor padre para establecer propiedades
  Entidad.call(this, name);
}

// Heredamos métodos de Entidad
// User.prototype = Object.create(Entidad.prototype);
// User.prototype.constructor = User;
Object.setPrototypeOf(User.prototype, Entidad.prototype);

// Podemos agregar métodos específicos a User si queremos
User.prototype.sayHello = function () {
  console.log("Hola, soy", this.name);
};

// Constructor hijo Product
function Product(name) {
  Entidad.call(this, name);
}

Product.prototype = Object.create(Entidad.prototype);
Product.prototype.constructor = Product;

// Método específico de Product
Product.prototype.showName = function () {
  console.log("Producto:", this.name);
};

// Ejemplo de uso
const usuario = new User("Juan");
usuario.save(); // Guardando Juan
usuario.sayHello(); // Hola, soy Juan

const producto = new Product("Camisa");
producto.save(); // Guardando Camisa
producto.showName(); // Producto: Camisa

console.log(usuario);
