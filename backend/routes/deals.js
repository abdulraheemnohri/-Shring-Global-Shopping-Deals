const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./backend/db/database.sqlite');

router.get('/', (req, res) => {
    db.all('SELECT * FROM deals', [], (err, rows) => {
        if (err) {
            res.status(500).send(err.message);
            return;
        }
        res.json(rows);
    });
});

module.exports = router;
