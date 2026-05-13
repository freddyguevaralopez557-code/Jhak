const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

require("./settings/database");

const lineaRoutes = require("./endpoints/linea.endpoint");
const articuloRoutes = require("./endpoints/articulo.endpoint");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../Client")));

app.use("/api", lineaRoutes);
app.use("/api", articuloRoutes);

const PORT = process.env.PORT || 3000;


app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "../Client/home.html")
    );

});

app.listen(PORT, () => {
    console.log(`🔥 Servidor ejecutándose en http://localhost:${PORT}`);
});