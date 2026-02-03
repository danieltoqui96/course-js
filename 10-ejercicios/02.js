const obj = {
  nombre: "Daniel",
};

function extender(usuario) {
  const metods = {
    login() {
      console.log("iniciando sesion");
    },
    logout() {
      console.log("cerrando sesion");
    },
  };
  return Object.assign(usuario, metods);
}

const usuario = extender(obj);

console.log(usuario);
usuario.login();
