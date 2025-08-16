const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');

const app = express();
const port = 5000;
const dbPath = path.resolve(__dirname, 'data/db.sqlite');
const db = new sqlite3.Database(dbPath);

app.use(express.json());
app.use(cors());

// API Inventori
app.get('/api/products', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        });
    });
});

app.post('/api/products', (req, res) => {
    const { name, category, stock, price } = req.body;
    db.run(`INSERT INTO products (name, category, stock, price) VALUES (?, ?, ?, ?)`, [name, category, stock, price], function(err) {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({
            "message": "success",
            "id": this.lastID
        });
    });
});

app.put('/api/products/:id', (req, res) => {
    const { name, category, stock, price } = req.body;
    db.run(`UPDATE products SET name = ?, category = ?, stock = ?, price = ? WHERE id = ?`,
        [name, category, stock, price, req.params.id], function(err) {
            if (err) {
                res.status(400).json({"error": err.message});
                return;
            }
            res.json({
                "message": "success",
                "changes": this.changes
            });
        });
});

app.delete('/api/products/:id', (req, res) => {
    db.run(`DELETE FROM products WHERE id = ?`, req.params.id, function(err) {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }
        res.json({"message":"deleted", "changes": this.changes});
    });
});

// API Penjualan
app.post('/api/sales', (req, res) => {
    const { items, total_amount } = req.body;
    const date = new Date().toISOString();

    db.serialize(() => {
        db.run("BEGIN TRANSACTION;");

        // Kurangi stok
        const updateStmt = db.prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
        for (const item of items) {
            updateStmt.run(item.quantity, item.id);
        }
        updateStmt.finalize();

        // Simpan transaksi penjualan
        db.run(`INSERT INTO sales (date, total_amount, items) VALUES (?, ?, ?)`,
            [date, total_amount, JSON.stringify(items)], function(err) {
                if (err) {
                    db.run("ROLLBACK;");
                    res.status(400).json({"error": err.message});
                    return;
                }
                db.run("COMMIT;");
                res.json({
                    "message": "success",
                    "id": this.lastID
                });
            });
    });
});

// API Laporan
app.get('/api/reports', (req, res) => {
    db.all("SELECT * FROM sales", [], (err, sales) => {
        if (err) {
            res.status(400).json({"error": err.message});
            return;
        }

        const daily = {};
        const bestSellers = {};

        sales.forEach(sale => {
            const saleDate = sale.date.split('T')[0];
            if (!daily[saleDate]) {
                daily[saleDate] = { total: 0, sales_count: 0 };
            }
            daily[saleDate].total += sale.total_amount;
            daily[saleDate].sales_count++;

            const items = JSON.parse(sale.items);
            items.forEach(item => {
                if (!bestSellers[item.name]) {
                    bestSellers[item.name] = 0;
                }
                bestSellers[item.name] += item.quantity;
            });
        });

        res.json({
            "message": "success",
            "daily_report": daily,
            "best_sellers": Object.entries(bestSellers).sort(([, a], [, b]) => b - a)
        });
    });
});

app.listen(port, () => {
    console.log(`Server backend berjalan di http://localhost:${port}`);
});
