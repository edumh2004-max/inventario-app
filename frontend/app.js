const API = "http://localhost:3000/productos";

async function cargarProductos() {
    const res = await fetch(API);
    const data = await res.json();

    const tbody = document.querySelector("#tabla tbody");
    tbody.innerHTML = "";

    data.forEach(p => {
        tbody.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.nombre}</td>
            <td>${p.precio}</td>
            <td>${p.stock}</td>
            <td>
                <button onclick="editar(${p.id}, '${p.nombre}', ${p.precio}, ${p.stock})">Editar</button>
                <button onclick="eliminar(${p.id})">Eliminar</button>
            </td>
        </tr>
        `;
    });
}

async function agregarProducto() {
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const stock = document.getElementById("stock").value;

    if (!nombre || !precio || !stock) {
        alert("Completa todos los campos");
        return;
    }

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, precio, stock })
    });

    // limpiar inputs
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";

    cargarProductos();
}

async function eliminar(id) {
    if (!confirm("¿Eliminar producto?")) return;

    await fetch(API + "/" + id, { method: "DELETE" });
    cargarProductos();
}

async function editar(id, nombre, precio, stock) {
    const nuevoNombre = prompt("Nuevo nombre:", nombre);
    const nuevoPrecio = prompt("Nuevo precio:", precio);
    const nuevoStock = prompt("Nuevo stock:", stock);

    if (!nuevoNombre || !nuevoPrecio || !nuevoStock) return;

    await fetch(API + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nombre: nuevoNombre,
            precio: nuevoPrecio,
            stock: nuevoStock
        })
    });

    cargarProductos();
}

cargarProductos();