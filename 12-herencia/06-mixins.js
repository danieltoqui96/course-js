let vuela = {
  vuela() {
    console.log("volando");
  },
};

let nada = {
  nada() {
    console.log("nada");
  },
};

let baño = {
  baño() {
    console.log("va al baño");
  },
};

let camina = {
  camina() {
    console.log("camina");
  },
};

// vuela, nada, camina, va al baño
function Pato() {}

// camina, nada, va al baño
function Perro() {}

// nada, va al baño
function Pez() {}

// vuela pero no nada, camina ni va al baño
function Avion() {}

// forma para asignar metodos si la herencia se nos complica
Object.assign(Avion.prototype, vuela);
Object.assign(Pez.prototype, nada, baño);
Object.assign(Perro.prototype, vuela, nada, baño);

console.log(Avion.prototype, new Avion());

// tambien es posible crear una funcion mixin que hace lo mismo
function mixin(Ctr, ...args) {
  Object.assign(Ctr.prototype, ...args);
}

mixin(Pato, vuela, nada, camina, baño);
