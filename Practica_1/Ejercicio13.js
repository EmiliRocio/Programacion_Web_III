// EJEMPLO CON PROMESAS ANIDADAS
function promesasAnidadas() {
    console.log("Ejercicio 13 - Promesas anidadas:");
    
    new Promise(resolve => {
        setTimeout(() => {
            console.log("Paso 1: Buscar usuario");
            resolve({id: 1, nombre: "Juan"});
        }, 1000);
    })
    .then(usuario => {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log("Paso 2: Buscar posts de", usuario.nombre);
                resolve(["Post 1", "Post 2"]);
            }, 1000);
        });
    })
    .then(posts => {
        return new Promise(resolve => {
            setTimeout(() => {
                console.log("Paso 3: Buscar comentarios de", posts[0]);
                resolve(["Comentario 1", "Comentario 2"]);
            }, 1000);
        });
    })
    .then(comentarios => {
        console.log("Comentarios encontrados:", comentarios);
    });
}

promesasAnidadas();

// REWRITE CON ASYNC/AWAIT
function esperarMs(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function asyncAwaitPromesas() {
    console.log("\nVersión con Async/Await:");
    
    await esperarMs(1000);
    console.log("Paso 1: Buscar usuario");
    let usuario = {id: 1, nombre: "Juan"};
    
    await esperarMs(1000);
    console.log("Paso 2: Buscar posts de", usuario.nombre);
    let posts = ["Post 1", "Post 2"];
    
    await esperarMs(1000);
    console.log("Paso 3: Buscar comentarios de", posts[0]);
    let comentarios = ["Comentario 1", "Comentario 2"];
    
    console.log("Comentarios encontrados:", comentarios);
}

// Ejecutar después
setTimeout(() => asyncAwaitPromesas(), 4000);