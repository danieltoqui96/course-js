// Dentro de un objeto: this hace referencia a un objeto
const user = {
  name: "Daniel",
  login() {
    console.log(this);
  },
};

user.logout = function () {
  console.log(this);
};

// user.login();

// En una funcion: this hace referencia al objeto window, global
function log() {
  console.log(this);
}
// log();

// si se usa new hace referencia al objeto que sera creado
function Log(mensaje) {
  this.mensaje = mensaje;
  console.log(this);
}

const l = new Log("hola mundo");
