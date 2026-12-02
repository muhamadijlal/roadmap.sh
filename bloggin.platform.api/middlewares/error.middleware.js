import { AppError } from "../utils/AppError.js";

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
}

export function errorHandler(err, req, res, next) {
  // Error yang sengaja dilempar (404, 400 validasi, dll.)
  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message, errors: err.errors });
  }

  // JSON body rusak, ditangkap oleh express.json()
  if (err.type === "entity.parse.failed") {
    return res
      .status(400)
      .json({ success: false, message: "Body JSON tidak valid." });
  }

  // Error tak terduga: detail hanya ke log, bukan ke client
  console.error(`[${req.method}] [${req.originalUrl}]`, err);
  res
    .status(500)
    .json({ success: false, message: "Terjadi kesalahan pada server" });
}
