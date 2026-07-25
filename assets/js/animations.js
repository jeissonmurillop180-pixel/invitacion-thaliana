document.addEventListener("DOMContentLoaded", function(){

    const elementos = document.querySelectorAll(
        ".animar, " +
        ".animar-izquierda, " +
        ".animar-derecha, " +
        ".animar-zoom, " +
        ".escalonado"
    );

    const observer = new IntersectionObserver(

        function(entradas){

            entradas.forEach(function(entrada){

                if(entrada.isIntersecting){

                    entrada.target.classList.add("visible");

                    observer.unobserve(entrada.target);

                }

            });

        },

        {
            threshold:0.12
        }

    );

    elementos.forEach(function(elemento){

        observer.observe(elemento);

    });

});