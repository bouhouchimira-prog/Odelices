const { DatabaseSync } = require("node:sqlite");
const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "data", "odelices.sqlite3");
const seedPath = path.join(__dirname, "data", "menu-seed.json");

const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    price REAL NOT NULL DEFAULT 0,
    priceLabel TEXT NOT NULL DEFAULT '',
    image TEXT NOT NULL DEFAULT '',
    nonOrderable INTEGER NOT NULL DEFAULT 0,
    outOfStock INTEGER NOT NULL DEFAULT 0,
    soldOutDate TEXT,
    sortOrder INTEGER NOT NULL DEFAULT 0
  )
`);

const productCount = db.prepare("SELECT COUNT(*) AS count FROM products").get().count;

if (productCount === 0 && fs.existsSync(seedPath)) {
  const seed = JSON.parse(fs.readFileSync(seedPath, "utf8"));
  const insert = db.prepare(`
    INSERT INTO products (id, name, category, description, price, priceLabel, image, nonOrderable, outOfStock, soldOutDate, sortOrder)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  db.exec("BEGIN");
  for (const item of seed) {
    insert.run(
      item.id,
      item.name,
      item.category,
      item.description || "",
      Number(item.price) || 0,
      item.priceLabel || "",
      item.image || "",
      item.nonOrderable ? 1 : 0,
      item.outOfStock ? 1 : 0,
      item.soldOutDate || null,
      Number(item.sortOrder) || 0
    );
  }
  db.exec("COMMIT");
  console.log(`Base de données initialisée avec ${seed.length} produits.`);
}

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function rowToProduct(row) {
  if (!row) return null;
  const soldOutToday = row.soldOutDate === todayString();
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description,
    price: row.price,
    priceLabel: row.priceLabel,
    image: row.image,
    nonOrderable: !!row.nonOrderable,
    outOfStock: !!row.outOfStock,
    soldOutToday,
    available: !row.outOfStock && !soldOutToday,
    sortOrder: row.sortOrder
  };
}

function listProducts() {
  const rows = db.prepare("SELECT * FROM products ORDER BY sortOrder ASC, name ASC").all();
  return rows.map(rowToProduct);
}

function getProduct(id) {
  const row = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  return rowToProduct(row);
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function createProduct(data) {
  const baseId = data.id ? slugify(data.id) : slugify(data.name);
  let id = baseId || `produit-${Date.now()}`;
  let suffix = 1;
  while (db.prepare("SELECT 1 FROM products WHERE id = ?").get(id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }
  const maxSort = db.prepare("SELECT MAX(sortOrder) AS m FROM products").get().m || 0;
  db.prepare(`
    INSERT INTO products (id, name, category, description, price, priceLabel, image, nonOrderable, outOfStock, soldOutDate, sortOrder)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    data.name || "",
    data.category || "",
    data.description || "",
    Number(data.price) || 0,
    data.priceLabel || "",
    data.image || "",
    data.nonOrderable ? 1 : 0,
    data.outOfStock ? 1 : 0,
    data.soldOutToday ? todayString() : null,
    maxSort + 1
  );
  return getProduct(id);
}

function updateProduct(id, data) {
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  if (!existing) return null;
  const merged = {
    name: data.name ?? existing.name,
    category: data.category ?? existing.category,
    description: data.description ?? existing.description,
    price: data.price !== undefined ? Number(data.price) : existing.price,
    priceLabel: data.priceLabel ?? existing.priceLabel,
    image: data.image ?? existing.image,
    nonOrderable: data.nonOrderable !== undefined ? (data.nonOrderable ? 1 : 0) : existing.nonOrderable,
    outOfStock: data.outOfStock !== undefined ? (data.outOfStock ? 1 : 0) : existing.outOfStock,
    soldOutDate: data.soldOutToday !== undefined ? (data.soldOutToday ? todayString() : null) : existing.soldOutDate
  };
  db.prepare(`
    UPDATE products SET name=?, category=?, description=?, price=?, priceLabel=?, image=?, nonOrderable=?, outOfStock=?, soldOutDate=?
    WHERE id=?
  `).run(
    merged.name, merged.category, merged.description, merged.price, merged.priceLabel,
    merged.image, merged.nonOrderable, merged.outOfStock, merged.soldOutDate, id
  );
  return getProduct(id);
}

function deleteProduct(id) {
  const result = db.prepare("DELETE FROM products WHERE id = ?").run(id);
  return result.changes > 0;
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
