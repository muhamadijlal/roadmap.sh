import mysql from "mysql2/promise";

const required = ["DB_DATABASE", "DB_USER"];
const missing = required.filter((k) => !process.env[k]);
export const DB_ERROR = {
  ER_ACCESS_DENIED_ERROR:
    "Username atau password database salah, atau user tidak memiliki izin akses dari host (IP) tersebut",
  ECONNREFUSED:
    "Server database sedang mati (stopped), belum dijalankan, atau nomor port (misalnya 3306) salah",
  ETIMEDOUT:
    "Koneksi terputus karena server database terlalu lama merespons atau terblokir firewall.",
  ER_CON_COUNT_ERROR:
    "Jumlah koneksi ke database sudah mencapai batas maksimal (too many connections).",
  ER_BAD_DB_ERROR: `Database '${process.env.DB_DATABASE}' tidak ditemukan`,
};

if (missing.length) {
  throw new Error(`Missing env: ${missing.join(", ")}`);
}

const port = Number(process.env.DB_PORT ?? 3306);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid DB_PORT: ${process.env.DB_PORT}`);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD ?? "",
  waitForConnections: true,
  connectionLimit: 10,
});

export async function verifyConnection() {
  const conn = await pool.getConnection();
  conn.release();
}

export default pool;
