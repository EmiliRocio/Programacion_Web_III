// REWRITE CON ASYNC/AWAIT (código limpio y legible)
function esperar(segundos) {
    return new Promise(resolve => setTimeout(resolve, segundos * 1000));
}

async function asyncAwaitLimpio() {
    console.log("\nVersión con Async/Await:");
    
    await esperar(1);
    console.log("Paso 1: Preparar ingredientes");
    
    await esperar(1);
    console.log("Paso 2: Cocinar");
    
    await esperar(1);
    console.log("Paso 3: Servir");
    
    await esperar(1);
    console.log("Paso 4: Comer");
    
    await esperar(1);
    console.log("Paso 5: Lavar platos");
    console.log("¡Terminado! (con async/await)");
}

// Ejecutar después para ver la diferencia
setTimeout(() => asyncAwaitLimpio(), 6000);