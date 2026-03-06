// Tenemos una función que trabaja con callback
function funcionConCallback(callback) {
    setTimeout(() => {
        callback(null, "Datos del callback");
    }, 1000);
}

// La convertimos para que trabaje con promesa
function callbackAPromesa() {
    return new Promise((resolve, reject) => {
        funcionConCallback((error, resultado) => {
            if(error) {
                reject(error);
            } else {
                resolve(resultado);
            }
        });
    });
}

// Usando la versión con promesa
console.log("Ejercicio 15: Callback → Promesa");
callbackAPromesa()
    .then(resultado => console.log("Resultado:", resultado))
    .catch(error => console.log("Error:", error));