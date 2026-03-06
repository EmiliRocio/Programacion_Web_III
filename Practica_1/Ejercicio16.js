// VERSIÓN ORIGINAL CON PROMESAS
function obtenerUsuario(id) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({id: id, nombre: "Juan"});
        }, 1000);
    });
}

function obtenerPosts(usuario) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Post 1", "Post 2"]);
        }, 1000);
    });
}

function obtenerComentarios(post) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Comentario 1", "Comentario 2"]);
        }, 1000);
    });
}

// Usando PROMESAS (versión original)
console.log("Ejercicio 16 - Versión con Promesas:");
obtenerUsuario(1)
    .then(usuario => {
        console.log("Usuario:", usuario);
        return obtenerPosts(usuario);
    })
    .then(posts => {
        console.log("Posts:", posts);
        return obtenerComentarios(posts[0]);
    })
    .then(comentarios => {
        console.log("Comentarios:", comentarios);
    });

// MIGRADO A ASYNC/AWAIT (versión mejorada)
async function obtenerTodoAsync() {
    console.log("\nVersión con Async/Await:");
    
    let usuario = await obtenerUsuario(1);
    console.log("Usuario:", usuario);
    
    let posts = await obtenerPosts(usuario);
    console.log("Posts:", posts);
    
    let comentarios = await obtenerComentarios(posts[0]);
    console.log("Comentarios:", comentarios);
}

// Ejecutar después
setTimeout(() => obtenerTodoAsync(), 4000);