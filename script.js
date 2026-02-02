document.addEventListener("DOMContentLoaded", () => {
    const musica = document.getElementById("musica");

    // FUNCION PARA MOSTRAR UNA PANTALLA Y OCULTAR LAS DEMÁS
    function mostrarPantalla(id) {
        document.querySelectorAll(".pantalla").forEach(p => p.style.display = "none");
        document.getElementById(id).style.display = "block";
    }

    // BOTÓN BIENVENIDA (pantalla inicial)
    document.getElementById("btn-bienvenida").addEventListener("click", (e) => {
        e.preventDefault();
        musica.play().catch(() => console.log("El navegador bloqueó la música"));
        mostrarPantalla("pantalla-index");
    });

    // BOTÓN SI EN PANTALLA PRINCIPAL
    document.getElementById("btn-si").addEventListener("click", (e) => {
        e.preventDefault();
        musica.play().catch(() => console.log("El navegador bloqueó la música"));
        mostrarPantalla("pantalla-si");
    });

    // BOTÓN NO EN PANTALLA PRINCIPAL
    document.getElementById("btn-no1").addEventListener("click", (e) => {
        e.preventDefault();
        mostrarPantalla("pantalla-no1");
    });

    // BOTÓN SI EN NO1
    document.getElementById("btn-si-no1").addEventListener("click", (e) => {
        e.preventDefault();
        musica.play().catch(() => console.log("El navegador bloqueó la música"));
        mostrarPantalla("pantalla-si");
    });

    // BOTÓN NO EN NO1
    document.getElementById("btn-no2").addEventListener("click", (e) => {
        e.preventDefault();
        mostrarPantalla("pantalla-no2");
    });

    // BOTÓN SI EN NO2
    document.getElementById("btn-si-no2").addEventListener("click", (e) => {
        e.preventDefault();
        musica.play().catch(() => console.log("El navegador bloqueó la música"));
        mostrarPantalla("pantalla-si");
    });

    // ----------------------------
    // BOTÓN NO FINAL (pantalla NO2) – movimiento infinito
    // ----------------------------
    const btnNoFinal = document.getElementById("btn-no-final");
    btnNoFinal.style.position = "absolute"; // necesario para mover

    // Función que mueve el NO aleatoriamente
    function moverAleatorio() {
        const top = Math.random() * 60 + 20;  // 20% a 80% vertical
        const left = Math.random() * 60 + 20; // 20% a 80% horizontal
        btnNoFinal.style.top = top + "%";
        btnNoFinal.style.left = left + "%";
        btnNoFinal.style.fontWeight = "bolder";
        btnNoFinal.style.transition = "top 0.2s, left 0.2s";
    }

    // Cada vez que el mouse entra o se intenta hacer click en NO final, se mueve infinitamente
    btnNoFinal.addEventListener("mouseenter", moverAleatorio);
    btnNoFinal.addEventListener("mousemove", moverAleatorio);
    btnNoFinal.addEventListener("click", (e) => {
        e.preventDefault(); // evita que se presione
        moverAleatorio();   // se mueve cada vez que intentas clickearlo
    });
});
