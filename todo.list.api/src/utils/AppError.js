// Error yang boleh ditampilkan ke klien: { error: { code, message, details? } } dengan status HTTP-nya.
export default class AppError extends Error {
  constructor(statusCode, code, message, details) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}
