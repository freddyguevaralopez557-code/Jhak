const form = document.getElementById("line-form");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nuevaLinea = {

        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value

    };

    try {

        const response = await fetch(
            "http://localhost:3000/api/lineas",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(nuevaLinea)
            }
        );

        const data = await response.json();

        alert(data.mensaje);

        form.reset();

        window.location.href =
        "lineas.html";

    } catch (error) {

        console.log(error);

    }

});