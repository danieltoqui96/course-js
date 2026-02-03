function nombreResolucion(ancho, alto) {
  if (ancho >= 7680 && alto >= 4320) return "8K";
  if (ancho >= 3840 && alto >= 2160) return "4K";
  if (ancho >= 2560 && alto >= 1440) return "WQHD";
  if (ancho >= 1920 && alto >= 1080) return "FHD";
  return "HD";
}

let nombre = nombreResolucion(1366, 768);
console.log(nombre);
