const usuario = {
  nombre: "Daniel",
  apellido: "Hernandez",
  nombreCompleto: function () {
    return `${usuario.nombre} ${usuario.apellido}`;
  },

  nombreCompleto2() {
    return `${usuario.nombre} ${usuario.apellido}`;
  },

  get nombreCompleto3() {
    return `${usuario.nombre} ${usuario.apellido}`;
  },

  set nombreCompleto3(valor) {
    const [nombre, apellido] = valor.split(" ");
    this.nombre = nombre;
    this.apellido = apellido;
  },
};

usuario.nombreCompleto3 = "Hola";

console.log(usuario.nombreCompleto3);
