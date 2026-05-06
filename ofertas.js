const imgCarrusel = document.querySelector("#img-carrusel");
const btnAnt = document.querySelector("#btnAnt");
const btnSig = document.querySelector("#btnSig");
const displayPosition = document.querySelector("#displayPosition");

const carrusel = [
    "imagenes/boteDeTomate.jpg",
    "imagenes/pescadoFresco.jpg",
    "imagenes/carne fresca.jpg",
    "imagenes/verdura fresca.jpg",
    "imagenes/frutas frescas.jpg",
    "imagenes/queso-curado-de-oveja-al-romero-hontanar.jpg"
];

let indice = 0;

btnSig.addEventListener("click", siguienteImagen);
btnAnt.addEventListener("click", anteriorImagen);

function siguienteImagen() {
    indice++;
    if (indice >= carrusel.length) {
        indice = 0; // vuelve al inicio
    }
    mostrarImagenCarrusel();
}

function anteriorImagen() {
    indice--;
    if (indice < 0) {
        indice = carrusel.length - 1; // vuelve al final
    }
    mostrarImagenCarrusel();
}

function mostrarImagenCarrusel() {
    imgCarrusel.src = carrusel[indice];
    displayPosition.textContent = `${indice + 1} / ${carrusel.length}`;
}
