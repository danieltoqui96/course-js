// Promedio
const promedio = (arr) => {
  if (arr.length === 0) return 0;

  const suma = arr.reduce((acc, el) => acc + el, 0);
  return suma / arr.length;
};

const precios = [100, 200, 300, 400, 500];
console.log(`El precio promedio es: ${promedio(precios)}`);

// Invertir array
const invertirArreglo = (arreglo) => {
  const arregloInvertido = [];
  for (let i = arreglo.length - 1; i >= 0; i--) {
    arregloInvertido.push(arreglo[i]);
  }
  return arregloInvertido;
};

const numeros = [1, 2, 3, 4, 5];
console.log("Arreglo original:", numeros);
console.log("Arreglo invertido:", invertirArreglo(numeros));

// Combinar arrays
const combinar1 = [10, 5, 8];
const combinar2 = [2, 7, 3];

const combinarOrdenar = (combinar1, combinar2) => {
  const combinado = [...combinar1, ...combinar2];
  return combinado.sort((a, b) => a - b);
};

const arregloCombinado = combinarOrdenar(combinar1, combinar2);
console.log(arregloCombinado);

// Eliminar duplicados
const eliminarDuplicados = (arreglo) => {
  const unique = [];
  for (let i of arreglo) {
    if (!unique.includes(i)) unique.push(i);
  }
  return unique;
};

const arrayConDuplicados = [1, 2, 2, 3, 4, 4, 5, 6, 6];
const arraySinDuplicados = eliminarDuplicados(arrayConDuplicados);

console.log(arraySinDuplicados);

// Reorganizar array

const reorganizar = (arreglo) => {
  const reorganizado = [];
  const ceros = [];

  for (let i of arreglo) {
    if (i === 0) ceros.push(i);
    else reorganizado.push(i);
  }

  return [...reorganizado, ...ceros];
};
const arregloConCeros = [0, 1, 0, 3, 12, 0, 5];

console.log(reorganizar(arregloConCeros));

// Aplicación para registrar boletos
function Evento(nombre, duracion, boletosDisponibles) {
  let _boletosDisponibles = boletosDisponibles;
  let _boletosRegistrados = [];

  this.registrarBoleto = function (boleto) {
    if (_boletosRegistrados.includes(boleto)) {
      console.log("Este boleto ya ha sido registrado. ");
    } else if (_boletosDisponibles.includes(boleto)) {
      _boletosRegistrados.push(boleto);
      _boletosDisponibles = _boletosDisponibles.filter((b) => b !== boleto);
      console.log(`Boleto registrado: ${boleto}`);
    } else {
      console.log("Boleto inválido o inexistente");
    }
  };

  this.regresarBoleto = function (boleto) {
    if (_boletosRegistrados.includes(boleto)) {
      _boletosRegistrados = _boletosRegistrados.filter((b) => b !== boleto);
      _boletosDisponibles.push(boleto);
      console.log(`Boleto regresado ${boleto}`);
    } else {
      console.log("Este boleto no esta registrado");
    }
  };

  this.mostrarInformación = function () {
    console.log(`Boletos disponibles: ${_boletosDisponibles.length}`);
    console.log(`Boletos registrados: ${_boletosRegistrados.length}`);
  };
}

const concierto = new Evento("Concierto de Paul McCartney", 3, [1, 2, 3, 4, 5]);

concierto.mostrarInformación();
concierto.registrarBoleto(2);
concierto.mostrarInformación();
concierto.regresarBoleto(6);
