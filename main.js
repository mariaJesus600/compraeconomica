// Cargar usuarios desde localStorage
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// Inputs correctos
const inputProducto = document.getElementById("nombre_producto");
const inputMarca = document.getElementById("marca");
const btnBuscar = document.getElementById("btnBuscar");
const resultadosDiv = document.getElementById("resultadosBusqueda");

// Función para comparar precios
function compararPrecios(nombreBuscado, marcaBuscada = "") {
    const resultados = [];

    usuarios.forEach(usuario => {
        usuario.compras.forEach(c => {
            const coincideNombre = c.nombre.toLowerCase().includes(nombreBuscado);
            const coincideMarca = marcaBuscada ? c.marca.toLowerCase().includes(marcaBuscada) : true;

            if (coincideNombre && coincideMarca) {
                resultados.push({
                    nombre: c.nombre,
                    marca: c.marca,
                    comercio: c.comercio,
                    precio: c.precio,
                    fecha: c.fecha,
                    usuario: usuario.nombre
                });
            }
        });
    });

    resultados.sort((a, b) => a.precio - b.precio);
    return resultados;
}

// Evento del botón buscar
btnBuscar.addEventListener("click", (e) => {
    e.preventDefault();

    const nombre = inputProducto.value.trim().toLowerCase();
    const marca = inputMarca.value.trim().toLowerCase();

    if (!nombre) {
        alert("Introduce al menos el nombre del producto");
        return;
    }

    const resultados = compararPrecios(nombre, marca);
    mostrarResultados(resultados, nombre + " " + marca);
});

// Mostrar resultados
function mostrarResultados(resultados, textoBuscado) {
    resultadosDiv.innerHTML = `<h4>Resultados para: "${textoBuscado}"</h4>`;

    if (resultados.length === 0) {
        resultadosDiv.innerHTML += "<p>No se encontraron coincidencias.</p>";
        return;
    }

    let html = "<ul>";

    resultados.forEach(r => {
        html += `
            <li>
                <strong>${r.nombre} ${r.marca}</strong><br>
                Comercio: ${r.comercio}<br>
                Precio: ${r.precio.toFixed(2)} €<br>
                Fecha: ${r.fecha}
            </li>
        `;
    });

    html += "</ul>";
    resultadosDiv.innerHTML += html;
}


