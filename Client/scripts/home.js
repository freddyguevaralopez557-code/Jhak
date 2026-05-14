const container = document.getElementById("article-container");

async function obtenerArticulos() {

    try {

        const response = await fetch(
            "http://localhost:3000/api/articulos"
        );

        const articulos = await response.json();

        mostrarArticulos(articulos);

    } catch (error) {

        console.log(error);

    }

}

function mostrarArticulos(articulos) {

    container.innerHTML = "";

    articulos.forEach(articulo => {

        container.innerHTML += `
        
            <div class="article-card" id="card-${articulo.id}">

                <h2>${articulo.nombre}</h2>

                <p>
                    <strong>💲 Precio:</strong>
                    S/ ${articulo.precio}
                </p>

                <p>
                    <strong>📦 Stock:</strong>
                    ${articulo.stock}
                </p>

                <p>
                    <strong>🧩 Línea:</strong>
                    ${articulo.linea}
                </p>

                <div class="button-group">

                    <button 
                        class="edit-btn"
                        onclick="editarArticulo(${articulo.id})"
                    >
                        ✏️ Editar
                    </button>

                    <button 
                        class="delete-btn"
                        onclick="ocultarArticulo(${articulo.id})"
                    >
                        🗑️ Ocultar
                    </button>

                </div>

            </div>

        `;

    });

}

function ocultarArticulo(id){

    const card = document.getElementById(`card-${id}`);

    card.style.display = "none";

}

function editarArticulo(id){

    window.location.href =
    `editarArticulo.html?id=${id}`;

}

obtenerArticulos();