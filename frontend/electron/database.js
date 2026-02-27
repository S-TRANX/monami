const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "database.sqlite");

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
  } else {
    console.log("✅ Connected to SQLite database.");
  }
});

// Create Tables
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bill_number INTEGER,
      customer_name TEXT,
      phone TEXT,
      subtotal REAL,
      discount_pct REAL,
      discount_amt REAL,
      total_amount REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS transaction_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      transaction_id INTEGER,
      item_id TEXT,
      item_name TEXT,
      price REAL,
      quantity INTEGER,
      FOREIGN KEY(transaction_id) REFERENCES transactions(id)
    )
  `);
});

module.exports = db;