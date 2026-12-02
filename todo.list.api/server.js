import app from "./app.js";
import env from "./src/config/env.js";

if (!env.JWT_SECRET) {
  console.error("❌ JWT_SECRET kosong. Jalankan: npm run generate:secret");
  process.exit(1);
}

app.listen(env.PORT, () =>
  console.log(`Server berjalan di http://localhost:${env.PORT}`),
);
