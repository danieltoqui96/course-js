const obj = {
  nombre: "Daniel",
};

function Extender() {
  this.login = () => {
    console.log(this.nombre);
  };
  this.logout = () => {
    console.log(this.nombre);
  };
}

Extender.call(obj);

console.log(obj);
