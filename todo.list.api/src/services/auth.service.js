import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db.js";
import env from "../config/env.js";
import AppError from "../utils/AppError.js";

const SALT_ROUNDS = 10;

// Hash palsu: login dengan email yang tidak terdaftar tetap menjalankan bcrypt.compare,
// supaya waktu responsnya sama dan email terdaftar tidak bisa ditebak dari kecepatan.
const DUMMY_HASH = bcrypt.hashSync("dummy-password", SALT_ROUNDS);

const normalizeEmail = (email) => email.trim().toLowerCase();

// Kolom yang aman dikirim ke klien (tanpa password)
const publicUser = ({ id, name, email, created_at }) => ({
  id,
  name,
  email,
  created_at,
});

export async function register({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const [id] = await db("users").insert({
      name: name.trim(),
      email: normalizeEmail(email),
      password: passwordHash,
    });
    return publicUser(await db("users").where({ id }).first());
  } catch (err) {
    // Constraint UNIQUE di database adalah sumber kebenaran (aman dari race condition)
    if (err.code === "ER_DUP_ENTRY") {
      throw new AppError(409, "EMAIL_TAKEN", "Email sudah terdaftar");
    }
    throw err;
  }
}

export async function getById(id) {
  const user = await db("users").where({ id }).first();
  // Token valid tapi user sudah dihapus
  if (!user) throw new AppError(401, "UNAUTHORIZED", "User tidak ditemukan");
  return publicUser(user);
}

export async function login({ email, password }) {
  const user = await db("users")
    .where({ email: normalizeEmail(email) })
    .first();

  const valid = await bcrypt.compare(password, user?.password ?? DUMMY_HASH);

  // Pesan sama untuk email salah maupun password salah
  if (!user || !valid) {
    throw new AppError(401, "INVALID_CREDENTIALS", "Email atau password salah");
  }

  const token = jwt.sign({ sub: String(user.id) }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });

  return { token, user: publicUser(user) };
}
