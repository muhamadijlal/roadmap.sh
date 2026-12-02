import express from "express";
import db from "./src/config/db.js";

// Format response standar:
//   sukses: { data }
//   gagal : { error: { code, message } }
const app = express();
app.use(express.json());

app.get("/api/health", async (_, res) => {
  try {
    await db.raw("SELECT 1");
    res.status(200).json({ data: { status: "ok", database: "up" } });
  } catch (err) {
    console.error("Health check gagal:", err.code ?? err.message);
    res.status(503).json({
      error: {
        code: "SERVICE_UNAVAILABLE",
        message: "Database tidak dapat dijangkau",
      },
    });
  }
});

export default app;
