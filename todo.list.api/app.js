import express from "express";
import db from "./src/config/db.js";
import { errorHandler, notFound } from "./src/middlewares/error.middleware.js";
import authRoutes from "./src/routes/auth.route.js";
import todoRoutes from "./src/routes/todo.route.js";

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

// ROUTES: Auth
app.use("/api/v1/auth", authRoutes);

// ROUTES: Todo
app.use("/api/v1/todos", todoRoutes);

// Harus paling akhir
app.use(notFound);
app.use(errorHandler);

export default app;
