import AppError from "../utils/AppError.js";

export function notFound(req, _res, next) {
  next(new AppError(404, "NOT_FOUND", `Route ${req.method} ${req.path} tidak ditemukan`));
}

// Error handler terpusat. Semua error (termasuk dari handler async di Express 5) berakhir di sini.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  // Error yang memang boleh ditampilkan ke klien
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details && { details: err.details }),
      },
    });
  }

  // JSON body rusak
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: { code: "INVALID_JSON", message: "Body request bukan JSON yang valid" },
    });
  }

  // Selain itu: bug / error tak terduga. Detail hanya di log, tidak dikirim ke klien.
  console.error(err);
  res.status(500).json({
    error: { code: "INTERNAL_ERROR", message: "Terjadi kesalahan pada server" },
  });
}
