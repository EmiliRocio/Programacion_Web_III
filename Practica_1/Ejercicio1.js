function miFuncion(texto){
    const resultado = {a:0, e:0, i:0, o:0, u:0};
    const textoMinusculas = texto.toLowerCase(); 

    for (let i = 0; i < textoMinusculas.length; i++){
        const caracter = textoMinusculas[i];
        switch (caracter){
            case 'a':
                resultado.a++;
                break;
            case 'e':
                resultado.e++;
                break;
            case 'i':
                resultado.i++;
                break;
            case 'o':
                resultado.o++;
                break;
            case 'u':
                resultado.u++;
                break;
        }
    }
    return resultado;
}

let obj = miFuncion("euforia");
console.log(obj);