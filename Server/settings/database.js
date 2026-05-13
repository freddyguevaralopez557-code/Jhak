const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "nova_system"
});

connection.connect((error) => {
    if (error) {
        console.log("❌ Error de conexión:", error);
    } else {
        console.log("✅ Conexión exitosa a MySQL");
    }
});

module.exports = connection;