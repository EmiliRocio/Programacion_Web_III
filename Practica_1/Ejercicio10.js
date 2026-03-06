console.log("===== PRÁCTICA 1 - SOLUCIONES =====\n");

// Ejercicio 1
function ej1(texto) {
    const res = {a:0,e:0,i:0,o:0,u:0};
    const t = texto.toLowerCase();
    for(let i=0; i<t.length; i++) {
        switch(t[i]) {
            case 'a': res.a++; break;
            case 'e': res.e++; break;
            case 'i': res.i++; break;
            case 'o': res.o++; break;
            case 'u': res.u++; break;
        }
    }
    return res;
}
console.log("Ej1:", ej1("euforia"));

// Ejercicio 2
function ej2(cad) {
    return cad.split('').reverse().join('');
}
console.log("Ej2:", ej2("abcd"));