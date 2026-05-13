const connection = require("../settings/database");

const obtenerArticulos = (callback) => {

    const sql = `
        SELECT
            articulos.id,
            articulos.nombre,
            articulos.precio,
            articulos.stock,
            articulos.linea_id,
            lineas.nombre AS linea
        FROM articulos
        LEFT JOIN lineas
        ON articulos.linea_id = lineas.id
    `;

    connection.query(sql, callback);

};

const obtenerArticuloPorId = (id, callback) => {

    const sql = `
        SELECT * FROM articulos
        WHERE id = ?
    `;

    connection.query(sql, [id], callback);

};

const crearArticulo = (data, callback) => {

    const sql = `
        INSERT INTO articulos(nombre, precio, stock, linea_id)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [
            data.nombre,
            data.precio,
            data.stock,
            data.linea_id
        ],
        callback
    );

};

const actualizarArticulo = (id, data, callback) => {

    const sql = `
        UPDATE articulos
        SET nombre = ?, precio = ?, stock = ?, linea_id = ?
        WHERE id = ?
    `;

    connection.query(
        sql,
        [
            data.nombre,
            data.precio,
            data.stock,
            data.linea_id,
            id
        ],
        callback
    );

};

const eliminarArticulo = (id, callback) => {

    const sql = `
        DELETE FROM articulos
        WHERE id = ?
    `;

    connection.query(sql, [id], callback);

};

module.exports = {
    obtenerArticulos,
    obtenerArticuloPorId,
    crearArticulo,
    actualizarArticulo,
    eliminarArticulo
};