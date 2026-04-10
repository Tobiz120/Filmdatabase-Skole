const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Bolle.er.godt',
    database: 'filmdatabase'
}).promise();

// ---------- SJANGRE ----------

app.get('/api/sjangre', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Sjanger ORDER BY Navn');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ---------- FILMER ----------

app.get('/api/filmer', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT Film.*, Sjanger.Navn AS SjangerNavn
            FROM Film
            INNER JOIN Sjanger ON Film.SjangerId = Sjanger.SjangerId
            ORDER BY Film.Tittel
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/filmer/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT Film.*, Sjanger.Navn AS SjangerNavn
            FROM Film
            INNER JOIN Sjanger ON Film.SjangerId = Sjanger.SjangerId
            WHERE Film.FilmId = ?
        `, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Film ikke funnet' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/filmer', async (req, res) => {
    try {
        const { Tittel, Spilletid, Produksjonsar, Regissor, SjangerId } = req.body;

        if (!Tittel || !Spilletid || !Produksjonsar || !Regissor || !SjangerId) {
            return res.status(400).json({ error: 'Alle felt er påkrevd' });
        }

        const [result] = await pool.query(
            'INSERT INTO Film (Tittel, Spilletid, Produksjonsar, Regissor, SjangerId) VALUES (?, ?, ?, ?, ?)',
            [Tittel, Spilletid, Produksjonsar, Regissor, SjangerId]
        );

        res.status(201).json({ FilmId: result.insertId, message: 'Film lagt til' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/filmer/:id', async (req, res) => {
    try {
        const { Tittel, Spilletid, Produksjonsar, Regissor, SjangerId } = req.body;

        if (!Tittel || !Spilletid || !Produksjonsar || !Regissor || !SjangerId) {
            return res.status(400).json({ error: 'Alle felt er påkrevd' });
        }

        const [result] = await pool.query(
            'UPDATE Film SET Tittel = ?, Spilletid = ?, Produksjonsar = ?, Regissor = ?, SjangerId = ? WHERE FilmId = ?',
            [Tittel, Spilletid, Produksjonsar, Regissor, SjangerId, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Film ikke funnet' });
        }

        res.json({ message: 'Film oppdatert' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/filmer/:id', async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM Film WHERE FilmId = ?', [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Film ikke funnet' });
        }

        res.json({ message: 'Film slettet' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server kjører på http://localhost:${PORT}`);
});
