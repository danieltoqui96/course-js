console.log(
  Math.PI,
  Math.abs(-15),
  Math.round(15.5),
  Math.round(15.1),
  Math.floor(15.9),
  Math.ceil(15.00000001),
  Math.pow(2, 3),
  Math.sqrt(9),
  Math.random()
);

function getRandom(min, max) {
  return Math.random() * (max - min) + min;
}

console.log(getRandom(1, 10));
