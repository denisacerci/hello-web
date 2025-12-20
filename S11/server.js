import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { Pool } from "pg";

const app = express();
app.use(express.json());

// --- Postgres (Heroku pune automat DATABASE_URL) ---
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
});

// creează tabelul dacă nu există (simplu, ca să nu ai “migrări”)
async function ensureDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      type TEXT NOT NULL CHECK (type IN ('admin','regular'))
    );
  `);

  // seed doar dacă e gol
  const { rows } = await pool.query("SELECT COUNT(*)::int AS c FROM users");
  if (rows[0].c === 0) {
    await pool.query(
      `INSERT INTO users(name, type) VALUES
       ('Andrei','admin'),
       ('Ioana','admin'),
       ('Maria','regular'),
       ('Paul','regular');`
    );
  }
}
ensureDb().catch(console.error);

// --- API ---
app.get("/api/users", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM users ORDER BY id");
  res.json(rows);
});

app.get("/api/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { rows } = await pool.query("SELECT * FROM users WHERE id=$1", [id]);
  if (!rows[0]) return res.status(404).json({ message: "Not found" });
  res.json(rows[0]);
});

app.post("/api/users", async (req, res) => {
  const { name, type } = req.body;
  if (!name || !["admin", "regular"].includes(type)) {
    return res.status(400).json({ message: "name + type(admin|regular) required" });
  }
  const { rows } = await pool.query(
    "INSERT INTO users(name, type) VALUES($1,$2) RETURNING *",
    [name, type]
  );
  res.status(201).json(rows[0]);
});

// --- Serve React build (Vite dist) ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "dist")));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});


const PORT = process.env.PORT || 5173;
app.listen(PORT, () => console.log("Server running on", PORT));
