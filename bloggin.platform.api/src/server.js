import { verifyConnection, DB_ERROR } from "../config/db.js";
import app from "./app.js";

const PORT = process.env.PORT || 3000;

// call mysql pool
try {
  await verifyConnection();
  console.log("Koneksi database berhasil");
} catch (e) {
  if (DB_ERROR[e.code]) {
    console.error(DB_ERROR[e.code]);
  } else {
    // Fallback jika muncul error database lain yang belum terdaftar di atas
    console.error("Terjadi kesalahan database:", e.message);
  }

  process.exit(1);
}

app.listen(PORT, () =>
  console.log(`Server berjalan di http://localhost:${PORT}`),
);
