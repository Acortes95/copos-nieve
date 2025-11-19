document.addEventListener("DOMContentLoaded", () => {

    function crearCopo() {
        const snowContainer = document.getElementById("snow-container");

        const copo = document.createElement("img");
        copo.src = "invierno.png";  // tu imagen

        copo.classList.add("snowflake");

        // Tamaño aleatorio
        const size = Math.random() * 30 + 20;
        copo.style.width = size + "px";

        // Posición aleatoria
        copo.style.left = Math.random() * window.innerWidth + "px";

        // Duración aleatoria
        const duration = Math.random() * 5 + 5;
        copo.style.animationDuration = duration + "s";

        snowContainer.appendChild(copo);

        setTimeout(() => copo.remove(), duration * 1000);
    }

    setInterval(crearCopo, 300);
});
