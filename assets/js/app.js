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

/* ========================================
   ANIMACIÓN DE GALERÍA AL HACER SCROLL
======================================== */

const fotosGaleria = document.querySelectorAll(
    ".foto-principal-galeria, .foto-secundaria-galeria"
);

const observerGaleria = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            // La animación ocurre una sola vez
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

fotosGaleria.forEach(foto => {
    observerGaleria.observe(foto);
});

/* ========================================
   CONFIRMACIÓN DE ASISTENCIA - WHATSAPP
======================================== */

const botonConfirmar = document.getElementById("confirmarWhatsApp");

/* NÚMERO QUE RECIBE LAS CONFIRMACIONES
   Colombia: 57 + número celular
*/
const numeroWhatsApp = "573183761076";

if (botonConfirmar) {

    botonConfirmar.addEventListener("click", function(event) {

        event.preventDefault();

        const mensaje =
`Hola, quiero confirmar mi asistencia a los XV años de Thaliana.

Mi nombre es:

Número de personas que asistirán:

Nos vemos el 12 de septiembre.`;

        const mensajeCodificado =
            encodeURIComponent(mensaje);

        const enlaceWhatsApp =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            mensajeCodificado;

        window.open(enlaceWhatsApp, "_blank");

    });

}