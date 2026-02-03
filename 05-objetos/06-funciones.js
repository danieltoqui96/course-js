function Usuario(nombre) {
  this.nombre = nombre;
}

// Propiedades de funciones
console.log(Usuario.name); // "Usuario"
console.log(Usuario.length); // 1

// Asignar función a variable
const U = Usuario;
let user = new U("Nicolas");
console.log(user);

// Función que recibe función como parámetro
function of(Fn, arg) {
  return new Fn(arg);
}

let user1 = of(Usuario, "Chanchito");

// Función que retorna función
function returned() {
  return function () {
    console.log("Hola mundo");
  };
}

let saludo = returned();
saludo();

// Factory de constructores
function crearConstructor(nombreClase, propiedadDefecto) {
  return function (valor) {
    this.tipo = nombreClase;
    this.valor = valor || propiedadDefecto;
  };
}

const Producto = crearConstructor("Producto", "Sin nombre");
let producto = new Producto("Laptop");
console.log(producto);

// Decorador de funciones
function conLog(fn) {
  return function (...args) {
    console.log(`Ejecutando ${fn.name} con argumentos:`, args);
    return fn.apply(this, args);
  };
}

const UsuarioConLog = conLog(Usuario);
let userLogged = new UsuarioConLog("Test");
