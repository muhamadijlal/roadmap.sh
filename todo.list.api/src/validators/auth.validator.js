import { z } from "zod";

// Batas panjang mengikuti kolom di database (users.name 100, users.email 150).
// Password maksimal 72 karakter: bcrypt hanya memakai 72 byte pertama.
const email = z.string().trim().toLowerCase().pipe(z.email().max(150));

export const registerSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi").max(100),
  email,
  password: z.string().min(8, "Password minimal 8 karakter").max(72),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password wajib diisi"),
});
