function miFuncion(cadena) {
    const cadenaMinusculas = cadena.toLowerCase();
    const cadenaInvertida = cadenaMinusculas.split('').reverse().join('');
    return cadenaMinusculas === cadenaInvertida;
}

let band1 = miFuncion("oruro");
let band2 = miFuncion("hola");
console.log("Respuesta:", "oruro:", band1, "hola:", band2); 