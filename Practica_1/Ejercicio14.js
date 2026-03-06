// Tenemos una función que trabaja con promesas
function funcionConPromesa() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Datos de la promesa");
        }, 1000);
    });
}

// La convertimos para que trabaje con callback
function promesaACallback(callback) {
    funcionConPromesa()
        .then(resultado => {
            callback(null, resultado); // null = sin error
        })
        .catch(error => {
            callback(error, null); // pasamos el error
        });
}

// Usando la versión con callback
console.log("Ejercicio 14: Promesa → Callback");
promesaACallback((error, resultado) => {
    if(error) {
        console.log("Error:", error);
    } else {
        console.log("Resultado:", resultado);
    }
});