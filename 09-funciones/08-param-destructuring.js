// const config = {
//   url: "https://holamundo.io",
//   direccion: {
//     calle: "hola mundo",
//     numero: 80,
//   },
// };

// function webserver({ url, direccion: { calle } }) {
// const url = config.url;
// const { url } = config;
//   console.log(calle);

//   return url;
// }

const config = ["https://holamundo.io", 145, 80];

function webserver([url, backet, port]) {
  // const [url, backet, port] = configuracion;

  return url;
}

console.log(webserver(config));
