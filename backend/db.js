const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./inventario.db', (err) => {
    if (err) console.error(err.message);
    else console.log("Conectado a SQLite");
});

db.serialize(() => {

    db.run(`
    CREATE TABLE IF NOT EXISTS productos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT,
        precio REAL,
        stock INTEGER
    )
    `);

    // Verificar si la tabla está vacía
    db.get("SELECT COUNT(*) as count FROM productos", (err, row) => {
        if (err) {
            console.error(err.message);
            return;
        }

        if (row.count === 0) {
            const stmt = db.prepare("INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)");

            stmt.run("Laptop Lenovo", 2500, 10);
            stmt.run("Mouse inalámbrico", 50, 25);
            stmt.run("Teclado mecánico", 150, 15);
            stmt.run("Monitor 24 pulgadas", 600, 8);
            stmt.run("Audífonos gamer", 120, 20);
            stmt.run("Impresora HP", 800, 5);
            stmt.run("Webcam HD", 90, 18);
            stmt.run("Disco duro 1TB", 300, 12);
            stmt.run("Memoria USB 64GB", 40, 30);
            stmt.run("Silla gamer", 700, 7);

            stmt.finalize();

            console.log("Datos de prueba insertados");
        }
    });

});

module.exports = db;