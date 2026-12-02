import { AppError } from "../utils/AppError.js";
import pool from "../config/db.js";

const UPDATABLE = ["title", "content", "category", "tags"];

const toPost = (r) => ({
  id: r.id,
  title: r.title,
  content: r.content,
  category: r.category,
  tags: typeof r.tags === "string" ? JSON.parse(r.tags) : r.tags,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

function validate(input, { partial = false } = {}) {
  const errors = [];

  if (typeof input !== "object" || input === null || Array.isArray(input))
    throw new AppError(400, "Body request harus berupa objek JSON");

  const text = (field, max) => {
    if (partial && input[field] === undefined) return;
    const v = input[field];
    if (typeof v !== "string" || v.trim() === "")
      errors.push({ field, message: `${field} wajib diisi` });
    else if (v.length > max)
      errors.push({ field, message: `${field} maksimal ${max} karakter` });
  };

  text("title", 255);
  text("content", 65535);
  text("category", 100);

  if (!partial || input.tags !== undefined) {
    if (
      !Array.isArray(input.tags) ||
      input.tags.length === 0 ||
      input.tags.some((tag) => typeof tag !== "string" || tag.trim() === "")
    ) {
      errors.push({
        field: "tags",
        message: "tags wajib berupa array string dan tidak boleh kosong",
      });
    }
  }

  if (errors.length) throw new AppError(400, "Validasi Gagal", errors);
}

export async function findAll(term) {
  let sql = "SELECT * FROM posts";
  const params = [];

  if (term) {
    sql += " WHERE title LIKE ? OR content LIKE ? OR category LIKE ?";
    params.push(`%${term}%`, `%${term}%`, `%${term}%`);
  }

  const [rows] = await pool.query(sql + " ORDER BY id", params);
  return rows.map(toPost);
}

export async function findById(id) {
  const [rows] = await pool.query("SELECT * FROM posts WHERE id = ?", [id]);
  if (rows.length === 0)
    throw new AppError(404, `Post dengan id ${id} tidak ditemukan`);

  return toPost(rows[0]);
}

export async function create(input) {
  validate(input);

  const { title, content, category, tags } = input;

  const [result] = await pool.query(
    "INSERT INTO posts (title,  content, category, tags) VALUES (?, ?, ?, ?)",
    [title, content, category, JSON.stringify(tags)],
  );

  return findById(result.insertId);
}

export async function update(id, input) {
  validate(input, { partial: true });

  const fields = UPDATABLE.filter((f) => input[f] !== undefined);
  if (fields.length === 0)
    throw new AppError(400, "Minimal satu field harus dikirim");

  const sets = fields.map((f) => `${f} = ?`).join(", ");
  const values = fields.map((f) =>
    f === "tags" ? JSON.stringify(input[f]) : input[f],
  );

  const [result] = await pool.query(`UPDATE posts SET ${sets} WHERE id = ?`, [
    ...values,
    id,
  ]);

  if (result.affectedRows === 0)
    throw new AppError(404, `Post dengan id ${id} tidak ditemukan`);

  return findById(id);
}

export async function remove(id) {
  const [result] = await pool.query("DELETE FROM posts WHERE id = ?", [id]);

  if (result.affectedRows === 0)
    throw new AppError(404, `Post dengan id ${id} tidak ditemukan`);
}
