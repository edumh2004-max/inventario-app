const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 SERVIR FRONTEND (clave)
app.use(express.static(path.join(__dirname, '../frontend')));

// 🔹 RUTA PRINCIPAL (mostrar index.html)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// 🔹 GET productos
app.get('/productos', (req, res) => {
    db.all("SELECT * FROM productos", [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

// 🔹 POST producto
app.post('/productos', (req, res) => {
    const { nombre, precio, stock } = req.body;

    db.run(
        "INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)",
        [nombre, precio, stock],
        function (err) {
            if (err) return res.status(500).json(err);
            res.json({ id: this.lastID });
        }
    );
});

// 🔹 DELETE producto
app.delete('/productos/:id', (req, res) => {
    db.run("DELETE FROM productos WHERE id = ?", [req.params.id], function (err) {
        if (err) return res.status(500).json(err);
        res.json({ mensaje: "Eliminado" });
    });
});

// 🔹 PUT (editar)
app.put('/productos/:id', (req, res) => {
    const { nombre, precio, stock } = req.body;

    db.run(
        "UPDATE productos SET nombre=?, precio=?, stock=? WHERE id=?",
        [nombre, precio, stock, req.params.id],
        function (err) {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Actualizado" });
        }
    );
});

// 🔥 INICIAR SERVIDOR
app.listen(3000, () => console.log("Servidor en http://localhost:3000"));