import AppError from "../utils/AppError.js";

// Validasi bagian request ("body" | "params" | "query") dengan skema zod.
// Hasil parse (sudah di-trim, di-coerce, diberi default) menggantikan nilai aslinya.
export const validate =
  (schema, source = "body") =>
  (req, _res, next) => {
    const result = schema.safeParse(req[source] ?? {});

    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));
      return next(
        new AppError(400, "VALIDATION_ERROR", "Data yang dikirim tidak valid", details),
      );
    }

    // Express 5: req.query hanya getter, jadi ditimpa lewat defineProperty
    Object.defineProperty(req, source, {
      value: result.data,
      writable: true,
      configurable: true,
      enumerable: true,
    });
    next();
  };
