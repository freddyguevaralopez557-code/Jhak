const container = document.getElementById("line-container");

async function obtenerLineas() {

    try {

        const response = await fetch(
            "http://localhost:3000/api/lineas"
        );

        const lineas = await response.json();

        mostrarLineas(lineas);

    } catch (error) {

        console.log(error);

    }

}

function mostrarLineas(lineas) {

    container.innerHTML = "";

    lineas.forEach(linea => {

        container.innerHTML += `
        
            <div class="article-card" id="line-${linea.id}">

                <h2>${linea.nombre}</h2>

                <p>
                    ${linea.descripcion}
                </p>

                <div class="button-group">

                    <button 
                        class="edit-btn"
                        onclick="editarLinea(${linea.id})"
                    >
                        ✏️ Editar
                    </button>

                    <button 
                        class="delete-btn"
                        onclick="ocultarLinea(${linea.id})"
                    >
                        🗑️ Ocultar
                    </button>

                </div>

            </div>

        `;

    });

}

function ocultarLinea(id){

    const card = document.getElementById(`line-${id}`);

    card.style.display = "none";

}

function editarLinea(id){

    window.location.href =
    `editarLinea.html?id=${id}`;

}

obtenerLineas();