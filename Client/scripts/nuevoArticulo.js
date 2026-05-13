const form = document.getElementById("article-form");

const selectLinea = document.getElementById("linea_id");

async function cargarLineas() {

    try {

        const response = await fetch("http://localhost:3306/api/lineas");

        const lineas = await response.json();

        lineas.forEach(linea => {

            selectLinea.innerHTML += `
            
                <option value="${linea.id}">
                    ${linea.nombre}
                </option>
            
            `;

        });

    } catch (error) {

        console.log(error);

    }

}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nuevoArticulo = {

        nombre: document.getElementById("nombre").value,
        precio: document.getElementById("precio").value,
        stock: document.getElementById("stock").value,
        linea_id: document.getElementById("linea_id").value

    };

    try {

        const response = await fetch(
            "http://localhost:3306/api/articulos",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(nuevoArticulo)
            }
        );

        const data = await response.json();

        alert(data.mensaje);

        window.location.href =
        "articulos.html";
        form.reset();

    } catch (error) {

        console.log(error);

    }

});

cargarLineas();