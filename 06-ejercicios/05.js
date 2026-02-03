let objeto = {
  id: 1,
  name: false,
  login: function () {},
  logout: function () {},
};

let propiedad = "name";

function tieneProp(obj, prop) {
  for (let llave in obj) {
    if (llave === prop) {
      return true;
    }
  }
  return false;
}

console.log(tieneProp(objeto, propiedad));
