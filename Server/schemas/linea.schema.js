const connection = require("../settings/database");

const obtenerLineas = (callback) => {

    const sql = "SELECT * FROM lineas";

    connection.query(sql, callback);

};

const obtenerLineaPorId = (id, callback) => {

    const sql = `
        SELECT * FROM lineas
        WHERE id = ?
    `;

    connection.query(sql, [id], callback);

};

const crearLinea = (data, callback) => {

    const sql = `
        INSERT INTO lineas(nombre, descripcion)
        VALUES (?, ?)
    `;

    connection.query(
        sql,
        [data.nombre, data.descripcion],
        callback
    );

};

const actualizarLinea = (id, data, callback) => {

    const sql = `
        UPDATE lineas
        SET nombre = ?, descripcion = ?
        WHERE id = ?
    `;

    connection.query(
        sql,
        [
            data.nombre,
            data.descripcion,
            id
        ],
        callback
    );

};

module.exports = {
    obtenerLineas,
    obtenerLineaPorId,
    crearLinea,
    actualizarLinea
};