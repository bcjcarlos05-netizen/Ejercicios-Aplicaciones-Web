/* Proyecto web */

const acc = document.getElementsByClassName("accordion");

for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
        this.classList.toggle("active");

        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
}
/* DOM */
let boton = document.getElementById("ocultarGaleria");
let galeria = document.querySelector(".galeriaa");

boton.addEventListener("click", function () {
    galeria.classList.toggle("oculta");
});