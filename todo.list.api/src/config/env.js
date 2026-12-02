// Satu-satunya tempat yang memuat .env dan membaca process.env.
// Dipakai oleh server, db, dan knexfile (CLI migration).
import path from "node:path";

try {
  // Path eksplisit ke root project, karena CLI knex mengubah working directory
  process.loadEnvFile(path.resolve(import.meta.dirname, "../../.env"));
} catch {
  // .env tidak ada, pakai environment variable sistem
}

const env = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || "development",
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1h",
  DB: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
  },
};

// Variabel yang selalu wajib (server maupun migration butuh database)
const missing = [
  ["DB_USER", env.DB.user],
  ["DB_NAME", env.DB.name],
]
  .filter(([, value]) => !value)
  .map(([key]) => key);

if (missing.length > 0) {
  console.error(`❌ .env belum lengkap, kosong: ${missing.join(", ")}`);
  process.exit(1);
}

export default env;
