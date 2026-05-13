const form = document.getElementById("edit-line-form");

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

async function cargarLinea() {

    try {

        const response = await fetch(
            `http://localhost:3306/api/lineas/${id}`
        );

        const linea = await response.json();

        document.getElementById("nombre").value =
        linea.nombre;

        document.getElementById("descripcion").value =
        linea.descripcion;

    } catch (error) {

        console.log("Error:", error);

    }

}

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const lineaActualizada = {

        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value

    };

    try {

        await fetch(
            `http://localhost:3306/api/lineas/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(lineaActualizada)
            }
        );

        alert("✅ Línea actualizada");

        window.location.href =
        "lineas.html";

    } catch (error) {

        console.log("Error:", error);

    }

});

cargarLinea();