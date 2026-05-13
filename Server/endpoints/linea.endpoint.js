const express = require("express");

const router = express.Router();

const {
    listarLineas,
    obtenerLinea,
    registrarLinea,
    editarLinea
} = require("../handlers/linea.handler");

router.get("/lineas", listarLineas);

router.get("/lineas/:id", obtenerLinea);

router.post("/lineas", registrarLinea);

router.put("/lineas/:id", editarLinea);

module.exports = router;