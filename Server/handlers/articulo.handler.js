const articuloSchema = require("../schemas/articulo.schema");

const listarArticulos = (req, res) => {

    articuloSchema.obtenerArticulos((error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al obtener artículos",
                error
            });
        }

        res.json(results);

    });

};

const obtenerArticulo = (req, res) => {

    const id = req.params.id;

    articuloSchema.obtenerArticuloPorId(id, (error, results) => {

        if (error) {
            return res.status(500).json(error);
        }

        res.json(results[0]);

    });

};

const registrarArticulo = (req, res) => {

    const data = req.body;

    articuloSchema.crearArticulo(data, (error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al registrar artículo",
                error
            });
        }

        res.json({
            mensaje: "✅ Artículo registrado",
            results
        });

    });

};

const editarArticulo = (req, res) => {

    const id = req.params.id;

    const data = req.body;

    articuloSchema.actualizarArticulo(id, data, (error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al actualizar artículo",
                error
            });
        }

        res.json({
            mensaje: "✅ Artículo actualizado",
            results
        });

    });

};

const borrarArticulo = (req, res) => {

    const id = req.params.id;

    articuloSchema.eliminarArticulo(id, (error, results) => {

        if (error) {
            return res.status(500).json({
                mensaje: "❌ Error al eliminar artículo",
                error
            });
        }

        res.json({
            mensaje: "🗑️ Artículo eliminado",
            results
        });

    });

};

module.exports = {
    listarArticulos,
    obtenerArticulo,
    registrarArticulo,
    editarArticulo,
    borrarArticulo
};