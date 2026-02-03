// call vs apply - ambos invocan función estableciendo 'this'
function Punto(x, y) {
  this.x = x;
  this.y = y;
  this.dibujar = function () {
    console.log("Dibujando...");
  };
}

let punto = { z: 7 };

// call: argumentos separados
// Punto.call(punto, 1, 2);

// apply: argumentos en array
Punto.apply(punto, [1, 2]);
console.log(punto); // { z: 7, x: 1, y: 2, dibujar: [Function] }

// Con ES6 spread, simular apply con call:
// Punto.call(punto, ...[1, 2]);

// Constructor dinámico con new Function
const Point = new Function(
  "x",
  "y",
  `this.x = x;
   this.y = y;
   this.dibujar = function () {
     console.log("Dibujando...");
   };`
);

const p = new Point(1, 2);
console.log(p);
