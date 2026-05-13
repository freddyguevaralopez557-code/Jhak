const express = require("express");

const router = express.Router();

const {
    listarArticulos,
    obtenerArticulo,
    registrarArticulo,
    editarArticulo,
    borrarArticulo
} = require("../handlers/articulo.handler");

router.get("/articulos", listarArticulos);

router.get("/articulos/:id", obtenerArticulo);

router.post("/articulos", registrarArticulo);

router.put("/articulos/:id", editarArticulo);

router.delete("/articulos/:id", borrarArticulo);

module.exports = router;