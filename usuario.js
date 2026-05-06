


const nuevoUsuario = {
    nombre,
    apellido,
    email,
    password,
    rol: email === "DueñadelCortijo" ? "admin" : "user",
    compras: []
};

const formRegistro = document.getElementById("formRegistro");
const mensajeUsuarioCorrecto = document.getElementById("UsuarioCorrecto");

formRegistro.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!nombre || !apellido || !email || !password) {
        mensajeUsuarioCorrecto.style.display = "none";
        alert("Debes rellenar todos los campos");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Evitar duplicados
    if (usuarios.some(u => u.email === email)) {
        mensajeUsuarioCorrecto.style.display = "none";
        alert("Este email ya está registrado");
        return;
    }

    const nuevoUsuario = {
        nombre,
        apellido,
        email,
        password,
        compras: []
    };
    localStorage.setItem("usuarioActual", JSON.stringify(nuevoUsuario));

    const usuarioActual = JSON.parse(localStorage.getItem("usuarioActual"));


    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    const formProducto = document.getElementById("formProducto");

    formProducto.addEventListener("submit", function (e) {
        e.preventDefault();

        const fecha = document.getElementById("prodFecha").value;
        const nombre = document.getElementById("prodNombre").value.trim();
        const marca = document.getElementById("prodMarca").value.trim();
        const comercio = document.getElementById("prodComercio").value.trim();
        const precio = parseFloat(document.getElementById("prodPrecio").value);

        if (!fecha || !nombre || !marca || !comercio || isNaN(precio)) {
            alert("Debes rellenar todos los campos del producto");
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // El usuario actual es el ÚLTIMO registrado
        const usuarioActual = usuarios[usuarios.length - 1];

        if (!usuarioActual) {
            alert("Primero debes registrar un usuario");
            return;
        }

        const nuevaCompra = {
            fecha,
            nombre,
            marca,
            comercio,
            precio
        };

        usuarioActual.compras.push(nuevaCompra);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        formProducto.reset();
        mostrarTodosLosUsuarios();
    });

    // Mostrar mensaje verde
    mensajeUsuarioCorrecto.style.display = "block";
    mensajeUsuarioCorrecto.style.color = "green";

    formRegistro.reset();
});








function mostrarTodosLosUsuarios() {
    const contenedor = document.getElementById("listaUsuarios");
    contenedor.innerHTML = "";

    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];

    usuariosGuardados.forEach(usuario => {
        const divUsuario = document.createElement("div");
        divUsuario.classList.add("usuario-bloque");

        let html = `
            <h4>
                ${usuario.nombre} ${usuario.apellido} (${usuario.email})
                <button class="btnEditarUsuario" data-email="${usuario.email}">Editar usuario</button>
            </h4>
        `;

        if (!usuario.compras || usuario.compras.length === 0) {
            html += "<p>No tiene compras registradas.</p>";
        } else {
            html += "<ul>";
            usuario.compras.forEach((c, index) => {
                html += `
                    <li>
                        ${c.nombre} - ${c.marca} - ${c.comercio} - ${c.precio.toFixed(2)} € - ${c.fecha}
                        <button class="btnEditarCompra" data-email="${usuario.email}" data-index="${index}">
                            Editar compra
                        </button>
                    </li>
                `;
            });
            html += "</ul>";
        }

        divUsuario.innerHTML = html;
        contenedor.appendChild(divUsuario);
    });
}




document.getElementById("btnMostrarUsuarios").addEventListener("click", mostrarTodosLosUsuarios);

document.addEventListener("click", function (e) {

    // Editar usuario
    if (e.target.classList.contains("btnEditarUsuario")) {
        const email = e.target.dataset.email;
        editarUsuario(email);
    }

    // Editar compra
    if (e.target.classList.contains("btnEditarCompra")) {
        const email = e.target.dataset.email;
        const index = e.target.dataset.index;
        editarCompra(email, index);
    }
});

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("btnEditar")) {
        const email = e.target.dataset.email;
        editarUsuario(email);
    }
});

function editarUsuario(email) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(u => u.email === email);
    if (!usuario) return;

    const nuevoNombre = prompt("Nuevo nombre:", usuario.nombre);
    const nuevoApellido = prompt("Nuevo apellido:", usuario.apellido);

    if (nuevoNombre) usuario.nombre = nuevoNombre;
    if (nuevoApellido) usuario.apellido = nuevoApellido;

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrarTodosLosUsuarios();
}


function editarCompra(email, index) {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(u => u.email === email);
    if (!usuario) return;

    const compra = usuario.compras[index];

    const nuevoNombre = prompt("Nuevo nombre del producto:", compra.nombre);
    const nuevaMarca = prompt("Nueva marca:", compra.marca);
    const nuevoComercio = prompt("Nuevo comercio:", compra.comercio);
    const nuevoPrecio = prompt("Nuevo precio:", compra.precio);
    const nuevaFecha = prompt("Nueva fecha (YYYY-MM-DD):", compra.fecha);

    if (nuevoNombre) compra.nombre = nuevoNombre;
    if (nuevaMarca) compra.marca = nuevaMarca;
    if (nuevoComercio) compra.comercio = nuevoComercio;
    if (nuevoPrecio) compra.precio = parseFloat(nuevoPrecio);
    if (nuevaFecha) compra.fecha = nuevaFecha;

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrarTodosLosUsuarios();
}