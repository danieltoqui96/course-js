const usuario = {
  nombre: "Nicolas",
  ciudadanias: ["Chile", "Colombia", "New zeeland"],
  mostrarCiudadanias() {
    this.ciudadanias.forEach(function (ciudadania) {
      // this hace referencia al objeto window en una funcion
      // la solucion es hacer una arrow function
      console.log(this.nombre, ciudadania);
    });
  },
  mostrarCiudadanias2() {
    this.ciudadanias.forEach((ciudadania) => {
      // no tiene contexto de this
      console.log(this.nombre, ciudadania);
    });
  },
};

usuario.mostrarCiudadanias();
usuario.mostrarCiudadanias2();
