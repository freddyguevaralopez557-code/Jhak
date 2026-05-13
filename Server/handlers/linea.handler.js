const lineaSchema = require("../schemas/linea.schema");

const listarLineas = (req, res) => {

    lineaSchema.obtenerLineas((error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al obtener líneas",
                error
            });
        }

        res.json(results);

    });

};

const obtenerLinea = (req, res) => {

    const id = req.params.id;

    lineaSchema.obtenerLineaPorId(id, (error, results) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(results[0]);

    });

};

const registrarLinea = (req, res) => {

    const data = req.body;

    lineaSchema.crearLinea(data, (error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al crear línea",
                error
            });
        }

        res.json({
            mensaje: "✅ Línea registrada",
            results
        });

    });

};

const editarLinea = (req, res) => {

    const id = req.params.id;

    const data = req.body;

    lineaSchema.actualizarLinea(id, data, (error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al actualizar línea",
                error
            });
        }

        res.json({
            mensaje: "✅ Línea actualizada",
            results
        });

    });

};

module.exports = {
    listarLineas,
    obtenerLinea,
    registrarLinea,
    editarLinea
};