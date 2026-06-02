function actualizarContenido(nuevoTexto, nuevaImagen, nuevoVideoID, nuevaImagen2, nuevoTexto2) {
    document.getElementById("texto-principal").innerText = nuevoTexto;
    document.getElementById("texto-desarrollo").innerText = nuevoTexto2;

    document.getElementById("imagen-mundo").src = nuevaImagen;
    document.getElementById("imagen-mundo2").src = nuevaImagen2;
    
    document.getElementById("mi-video").src = "https://www.youtube.com/embed/" + nuevoVideoID;
}
    

