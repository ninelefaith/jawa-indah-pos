const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(__dirname, 'data/db.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    // Buat tabel `products`
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        category TEXT,
        stock INTEGER,
        price REAL
    )`);

    // Buat tabel `sales`
    db.run(`CREATE TABLE IF NOT EXISTS sales (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT,
        total_amount REAL,
        items TEXT
    )`);

    // Data inventori awal
    const initialProducts = [
        ['Kemeja lengan panjang putih ukuran L', 'SMA', 20, 75000],
        ['Celana panjang abu-abu ukuran 35', 'SMA', 15, 80000],
        ['Rok abu-abu ukuran M', 'SMP', 18, 70000],
        ['Seragam pramuka lengan pendek ukuran S', 'Pramuka', 10, 85000],
        ['Topi pramuka wanita', 'Pramuka', 25, 30000],
        ['Dasi SMP', 'Aksesoris', 30, 15000],
        ['Sabuk hitam sekolah', 'Aksesoris', 20, 20000]
    ];

    const stmt = db.prepare("INSERT OR IGNORE INTO products (name, category, stock, price) VALUES (?, ?, ?, ?)");
    initialProducts.forEach(product => {
        stmt.run(product);
    });
    stmt.finalize();

    console.log("Database dan tabel siap dengan data awal.");
});

db.close();
