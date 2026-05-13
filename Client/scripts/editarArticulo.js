const form = document.getElementById("edit-form");

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const selectLinea = document.getElementById("linea_id");

async function cargarLineas() {

    const response = await fetch(
        "http://localhost:3000/api/lineas"
    );

    const lineas = await response.json();

    lineas.forEach(linea => {

        selectLinea.innerHTML += `
        
            <option value="${linea.id}">
                ${linea.nombre}
            </option>
        
        `;

    });

}

async function cargarArticulo() {

    const response = await fetch(
        `http://localhost:3000/api/articulos/${id}`
    );

    const articulo = await response.json();

    document.getElementById("nombre").value =
    articulo.nombre;

    document.getElementById("precio").value =
    articulo.precio;

    document.getElementById("stock").value =
    articulo.stock;

    document.getElementById("linea_id").value =
    articulo.linea_id;

}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const articuloActualizado = {

        nombre: document.getElementById("nombre").value,
        precio: document.getElementById("precio").value,
        stock: document.getElementById("stock").value,
        linea_id: document.getElementById("linea_id").value

    };

    await fetch(
        `http://localhost:3000/api/articulos/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(articuloActualizado)
        }
    );

    alert("✅ Artículo actualizado");

    window.location.href =
    "articulos.html";

});

cargarLineas();

cargarArticulo();