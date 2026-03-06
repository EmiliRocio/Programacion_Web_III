function miFuncion(cadena){
    const invertida = cadena.split('').reverse().join('');
    return invertida; 
}

let obj = miFuncion('abcd');
console.log(obj); 