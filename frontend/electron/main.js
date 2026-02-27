const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const db = require("./database");

let mainWindow;


function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 750,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(
    path.join(__dirname, "../dist/index.html")
  );
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});


// ===============================
// IPC: Save Bill (Transaction)
// ===============================

ipcMain.handle("save-bill", async (_, bill) => {
  return new Promise((resolve, reject) => {
    // Get last bill number
    db.get(
      "SELECT bill_number FROM transactions ORDER BY id DESC LIMIT 1",
      [],
      (err, row) => {
        if (err) {
          console.error("Error getting last bill:", err);
          reject(err);
          return;
        }

        const nextBillNumber = row ? row.bill_number + 1 : 1;

        // Insert transaction
        db.run(
          `
          INSERT INTO transactions
          (bill_number, customer_name, phone, subtotal, discount_pct, discount_amt, total_amount)
          VALUES (?, ?, ?, ?, ?, ?, ?)
          `,
          [
            nextBillNumber,
            bill.customerName,
            bill.phone,
            bill.subtotal,
            bill.discountPct,
            bill.discountAmt,
            bill.total,
          ],
          function (err) {
            if (err) {
              console.error("Error inserting transaction:", err);
              reject(err);
              return;
            }

            const transactionId = this.lastID;

            // Insert items
            const stmt = db.prepare(`
              INSERT INTO transaction_items
              (transaction_id, item_id, item_name, price, quantity)
              VALUES (?, ?, ?, ?, ?)
            `);

            bill.items.forEach((item) => {
              stmt.run([
                transactionId,
                item.id,
                item.name,
                item.price,
                item.qty,
              ]);
            });

            stmt.finalize();

            resolve({
              success: true,
              billNumber: nextBillNumber,
            });
          }
        );
      }
    );
  });
});