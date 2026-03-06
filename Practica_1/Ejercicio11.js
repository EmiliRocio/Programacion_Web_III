function paso3(numero) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Paso 3 completado");
            resolve(numero * 2);
        }, 1000);
    });
}

// Encadenando las promesas
console.log(" Iniciando encadenamiento...");
paso1()
    .then(resultado1 => paso2(resultado1))
    .then(resultado2 => paso3(resultado2))
    .then(resultadoFinal => {
        console.log("Resultado final:", resultadoFinal);
    })
    .catch(error => console.log("Error:", error));