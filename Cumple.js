const btnComenzar = document.getElementById("btnComenzar");
const btnCarta = document.getElementById("btnCarta");
const btnCerrar = document.getElementById("btnCerrar");
const modalCarta = document.getElementById("modalCarta");

btnComenzar.addEventListener("click", function () {
    document.getElementById("bienvenida").scrollIntoView({
        behavior: "smooth"
    });
});

btnCarta.addEventListener("click", function () {
    modalCarta.classList.add("mostrar");
});

btnCerrar.addEventListener("click", function () {
    modalCarta.classList.remove("mostrar");
});

modalCarta.addEventListener("click", function (evento) {
    if (evento.target === modalCarta) {
        modalCarta.classList.remove("mostrar");
    }
});

const imagenesClic = document.querySelectorAll(".imagen-clic");
const visorImagen = document.getElementById("visorImagen");
const imagenGrande = document.getElementById("imagenGrande");
const cerrarImagen = document.getElementById("cerrarImagen");

imagenesClic.forEach(function (imagen) {
    imagen.addEventListener("click", function () {
        imagenGrande.src = imagen.src;
        imagenGrande.alt = imagen.alt;
        visorImagen.classList.add("mostrar");
    });
});

cerrarImagen.addEventListener("click", function () {
    visorImagen.classList.remove("mostrar");
});

visorImagen.addEventListener("click", function (evento) {
    if (evento.target === visorImagen) {
        visorImagen.classList.remove("mostrar");
    }
});
