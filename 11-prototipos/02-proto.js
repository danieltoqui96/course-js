function User() {
  this.name = "hola mundo";
  // metodo de instancia
  this.logger = function () {
    console.log("logeando");
  };
}

// metodo de prototipo
User.prototype.login = function () {
  console.log("iniciando sesion", this.name);
  this.logger();
};

const user1 = new User();
const user2 = new User();

// user1.login();
// console.log(user1.login == user2.login);

console.log(user1);
