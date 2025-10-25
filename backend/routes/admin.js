const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./backend/db/database.sqlite');

router.get('/settings', (req, res) => {
    db.get('SELECT * FROM settings', [], (err, row) => {
        if (err) {
            res.status(500).send(err.message);
            return;
        }
        res.json(row);
    });
});

router.post('/settings', (req, res) => {
    const { affiliate_id, proxy_list, vpn_api_key, schedule_interval } = req.body;
    db.run(`UPDATE settings SET
        affiliate_id = ?,
        proxy_list = ?,
        vpn_api_key = ?,
        schedule_interval = ?
        WHERE id = 1`,
        [affiliate_id, proxy_list, vpn_api_key, schedule_interval],
        (err) => {
            if (err) {
                res.status(500).send(err.message);
                return;
            }
            res.sendStatus(200);
        }
    );
});

module.exports = router;
