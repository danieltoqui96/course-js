/**
 * {
 * url: ...
 * bucket: amazon S3
 * port: 80
 * }
 */

function configurarAPI(url = "https://holamundo.io") {
  // const defaultURL = url || "https://holamundo.io";
  return `${url}`;
}

console.log(configurarAPI());
console.log(configurarAPI("https://chaomundo.io"));

// Destructuring
const config = {
  url: "https://holamundo.io",
};

function configurarAPI2({ url } = { url: "por defecto" }) {
  // const defaultURL = url || "https://holamundo.io";
  return `${url}`;
}

console.log(configurarAPI2());
console.log(configurarAPI2(config));
