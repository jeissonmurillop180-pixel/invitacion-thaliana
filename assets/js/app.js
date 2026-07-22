document.addEventListener("DOMContentLoaded", function () {

    const botonAbrir = document.getElementById("abrir");
    const portada = document.querySelector(".hero");
    const invitacion = document.querySelector(".invitacion");

    if (!botonAbrir || !portada || !invitacion) {
        console.log("No se encontraron los elementos necesarios.");
        return;
    }

    botonAbrir.addEventListener("click", function () {

        // Efecto de salida de la portada
        portada.classList.add("abriendo");

        // Esperamos mientras ocurre la transición
        setTimeout(function () {

            // Ir suavemente hacia la invitación
            invitacion.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Animación de entrada
            invitacion.classList.add("entrada-elegante");

            // Recuperamos la portada para que no quede invisible
            // si el usuario vuelve a subir
            setTimeout(function () {
                portada.classList.remove("abriendo");
            }, 1400);

        }, 700);

    });

});