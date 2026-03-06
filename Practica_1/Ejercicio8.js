function miFuncionCallback(callback) {
    setTimeout(function() {
        callback("¡Han pasado 2 segundos!");
    }, 2000);
}


console.log(" Esperando 2 segundos...");
miFuncionCallback(function(mensaje) {
    console.log("Callback ejecutado:", mensaje);
});