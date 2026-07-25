document.addEventListener("DOMContentLoaded", function () {

    const musica = document.getElementById("musicaFondo");
    const botonAbrir = document.getElementById("abrir");
    const controlMusica = document.getElementById("controlMusica");

    if (!musica || !botonAbrir || !controlMusica) {
        return;
    }

    /* Volumen inicial */

    musica.volume = 0;


    /* =====================================
       INICIAR MÚSICA AL ABRIR INVITACIÓN
    ===================================== */

    botonAbrir.addEventListener("click", function () {

        musica.play()
            .then(function () {

                controlMusica.classList.add("visible");
                controlMusica.classList.add("reproduciendo");

                /* Fade-in suave */

                let volumen = 0;

                const fade = setInterval(function () {

                    volumen += 0.02;

                    if (volumen >= 0.45) {

                        volumen = 0.45;

                        clearInterval(fade);
                    }

                    musica.volume = volumen;

                }, 80);

            })
            .catch(function (error) {

                console.log("El navegador bloqueó la reproducción:", error);

                /* Mostramos el control para que pueda iniciarla manualmente */

                controlMusica.classList.add("visible");

            });

    });


    /* =====================================
       PAUSAR / REANUDAR
    ===================================== */

    controlMusica.addEventListener("click", function () {

        if (musica.paused) {

            musica.play();

            /* Si estaba pausada, recuperamos
               un volumen agradable */

            musica.volume = 0.45;

            controlMusica.classList.add("reproduciendo");

        } else {

            musica.pause();

            controlMusica.classList.remove("reproduciendo");

        }

    });

});