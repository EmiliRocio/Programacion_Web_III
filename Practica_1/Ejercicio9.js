function miPromesa() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            resolve("¡Promesa cumplida después de 3 segundos!");
        }, 3000);
    });
}


console.log(" Esperando 3 segundos...");
miPromesa().then(function(mensaje) {
    console.log("Promesa resuelta:", mensaje);
});