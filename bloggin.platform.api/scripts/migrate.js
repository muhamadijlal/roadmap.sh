import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "../migrations");
const { DB_HOST = "127.0.0.1", DB_PORT = 3306, DB_USER, DB_PASSWORD = "", DB_DATABASE } = process.env;

if (!DB_USER || !DB_DATABASE) throw new Error("DB_USER dan DB_DATABASE wajib diisi");
if (!/^\w+$/.test(DB_DATABASE)) throw new Error("DB_DATABASE hanya boleh huruf/angka/underscore");

const conn = await mysql.createConnection({
  host: DB_HOST, port: Number(DB_PORT), user: DB_USER, password: DB_PASSWORD,
});

try {
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${DB_DATABASE}\` CHARACTER SET utf8mb4`);
  await conn.query(`USE \`${DB_DATABASE}\``);
  await conn.query(
    "CREATE TABLE IF NOT EXISTS migrations (name VARCHAR(255) PRIMARY KEY, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)",
  );
  const [rows] = await conn.query("SELECT name FROM migrations");
  const done = new Set(rows.map((r) => r.name));

  for (const file of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) {
    if (done.has(file)) { console.log(`skip    ${file}`); continue; }
    await conn.query(await readFile(path.join(dir, file), "utf8"));
    await conn.query("INSERT INTO migrations (name) VALUES (?)", [file]);
    console.log(`applied ${file}`);
  }
} finally {
  await conn.end();
}
