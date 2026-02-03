function dividePorTipo(arr) {
  return arr.reduce((acc, el) => {
    let llave = typeof el;

    return { ...acc, [llave]: acc[llave] ? [...acc[llave], el] : [el] };
  }, {});
}

const miArray = ["Hola", 12, true, "Mundo", {}, { id: 15 }, ["lala"]];

let arr = dividePorTipo(miArray);
console.log(arr);
