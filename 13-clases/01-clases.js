// function User(name) {
//   this.name = name;
//   this.instancia = function () {};
// }

// User.prototype.login = function () {
//   console.log("hola mundo");
// };

class User {
  constructor(name) {
    this.name = name;
    this.instancia = function () {};
  }

  // propiedades
  activo = true;
  logout = () => {
    console.log("logout");
  };

  // funciones de prototypo
  login() {
    console.log("hola mundo");
  }
}

const u = new User("chanchito feliz");

// las clases deben definirse antes de usarse, a diferencia de las funciones constructoras
