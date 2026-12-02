import jwt from "jsonwebtoken";
import env from "../config/env.js";
import AppError from "../utils/AppError.js";

// Memverifikasi header "Authorization: Bearer <token>", lalu mengisi req.user = { id }
export function authenticate(req, _res, next) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return next(new AppError(401, "UNAUTHORIZED", "Token tidak ditemukan"));
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);
    req.user = { id: Number(payload.sub) };
    next();
  } catch {
    next(new AppError(401, "UNAUTHORIZED", "Token tidak valid atau kedaluwarsa"));
  }
}
