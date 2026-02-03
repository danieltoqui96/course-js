// Ejercicio 1: Usuarios
// Función constructora para crear usuaros
function Usuario(
  nombre,
  apellido,
  fechaNacimiento,
  direccion,
  edad,
  paisNacacimiento,
  suscripcionActiva
) {
  this.nombre = nombre;
  this.apellido = apellido;
  this.fechaNacimiento = fechaNacimiento;
  this.direccion = direccion;
  this.edad = edad;
  this.paisNacacimiento = paisNacacimiento;
  this.suscripcionActiva = suscripcionActiva;
}
// Crear usuarios
let usuario1 = new Usuario(
  "Chanchito",
  "Feliz",
  "10 de abril de 1992",
  "Av. Siempre Viva 742",
  31,
  "Mexíco",
  true
);
let usuario2 = new Usuario(
  "Chanchito",
  "Triste",
  "25 de junio de 1985",
  "Calle Luna 123",
  38,
  "España",
  false
);
let usuario3 = new Usuario(
  "Felipe",
  "Schurmann",
  "3 de septiembre de 2000",
  "Boulevard del Sol 456",
  23,
  "Argentina",
  true
);
// Imprimir usuarios
// console.log(usuario1);
// console.log(usuario2);
// console.log(usuario3);

//Ejercicio 2
if ("suscripcionActiva" in usuario1)
  usuario1.suscripcionActiva = !usuario1.suscripcionActiva;

if ("direccion" in usuario1) delete usuario1.direccion;
if ("altura" in usuario1) delete usuario1.altura;

// console.log(usuario1);

// Ejercicio 3: App para vender boletos de eventos
function Evento(nombre, duracion, boletosDisponibles) {
  let boletos = boletosDisponibles;
  this.nombre = nombre;
  this.duracion = duracion;

  this.mostrarInfo = function () {
    console.log(`
      Evento: ${this.nombre}
      Duración: ${this.duracion} horas
      Boletos disponibles: ${boletos}`);
  };

  this.comprarBoleto = function (cantidad) {
    if (cantidad > 5) {
      console.log("No se pueden comprar más de 5 boletos");
      return;
    }

    if (cantidad > boletos) console.log(`Solo quedan ${boletos} boletos`);
    else boletos = boletos - cantidad;
  };

  this.cancelarBoleto = function (cantidad) {
    boletos = boletos + cantidad;
  };
}

let evento1 = new Evento("lola", 2, 50);

// evento1.mostrarInfo();
// evento1.comprarBoleto(3);
// evento1.mostrarInfo();
// evento1.comprarBoleto(6);
// evento1.cancelarBoleto(2);
// evento1.mostrarInfo();

// Ejercicio4: Propiedad privada para app de boletos
// evento1.mostrarInfo();
// evento1.comprarBoleto(3);
// evento1.mostrarInfo();
// evento1.boletos = 100;
// evento1.cancelarBoleto(1);
// evento1.mostrarInfo();

// Ejercicio 5: Estandarizar biblioteca.
let libros = [
  { titulo: "Libro A", autor: "Autor A", categoria: "Ficción" },
  { titulo: "Libro B", autor: "Autor B", ano: 2021, paginas: 300 },
  { titulo: "Libro C", categoria: "Historia", paginas: 150 },
];

const estandarizar = (libros) => {
  const propiedades = ["titulo", "autor", "ano", "categoria", "paginas"];

  for (let libro of libros) {
    for (let prop of propiedades) {
      if (!(prop in libro)) libro[prop] = null;
    }
  }
};

estandarizar(libros);
// console.log(libros);

// Ejercicio6: Juego de cartas
function Carta(nombre, puntosVida, tipo, ataques, debilidades) {
  this.nombre = nombre;
  this.puntosVida = puntosVida;
  this.tipo = tipo;
  this.ataques = ataques;
  this.energia = 0;
  this.debilidades = debilidades;

  this.atacar = function (objetivo, ataqueIndex) {
    if (ataqueIndex >= this.ataques.length) {
      console.log(`${this.nombre} no tiene ese ataque.`);
      return;
    }

    let ataque = this.ataques[ataqueIndex];
    if (this.energia >= ataque.energiaNecesaria) {
      console.log(
        `${this.nombre} ataca con ${ataque.nombre} causando ${ataque.puntos} de daño.`
      );
      objetivo.recibirAtaque(ataque.puntos);
      this.energia -= ataque.energiaNecesaria;
    } else {
      console.log(`${this.nombre} no tiene suficiente energía para atacar.`);
    }
  };

  this.recibirAtaque = function (puntosAtaque) {
    if (this.puntosVida <= 0) {
      return console.log(
        "Esta carta ha sido derrotada, no tiene puntos de vida, el ataque no se realizó"
      );
    }
    this.puntosVida -= puntosAtaque;
    console.log(
      `${this.nombre} ha recibido ${puntosAtaque} de daño. Vida restante: ${this.puntosVida}`
    );
    if (this.puntosVida <= 0) {
      console.log(`${this.nombre} ha sido derrotado.`);
    }
  };

  this.anadirEnergia = function (energia) {
    this.energia += energia;
    console.log(
      `${this.nombre} ha ganado ${energia} de energía. Energía actual: ${this.energia}`
    );
  };
}

// Creación de cartas
const carta1 = new Carta(
  "Dragón de Fuego",
  100,
  "Fuego",
  [
    { nombre: "Llamarada", puntos: 30, energiaNecesaria: 2 },
    { nombre: "Golpe Igneo", puntos: 50, energiaNecesaria: 3 },
  ],
  ["Agua"]
);

const carta2 = new Carta(
  "Serpiente Acuática",
  120,
  "Agua",
  [{ nombre: "Tsunami", puntos: 40, energiaNecesaria: 2 }],
  ["Eléctrico"]
);

// Simulación de juego
carta1.anadirEnergia(2);
carta1.atacar(carta2, 0);
carta2.anadirEnergia(3);
carta2.atacar(carta1, 0);
carta1.atacar(carta2, 1);
carta1.anadirEnergia(3);
carta1.atacar(carta2, 1);
carta1.anadirEnergia(2);
carta1.atacar(carta2, 0);
