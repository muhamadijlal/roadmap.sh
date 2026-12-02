import db from "../config/db.js";
import AppError from "../utils/AppError.js";

// Semua query difilter user_id: user hanya bisa menyentuh todo miliknya sendiri.
// Todo milik orang lain diperlakukan sama seperti tidak ada (404), supaya id-nya tidak bisa ditebak.

const notFound = () => new AppError(404, "TODO_NOT_FOUND", "Todo tidak ditemukan");

// MySQL menyimpan boolean sebagai TINYINT(1), kirim ke klien sebagai true/false
const serialize = (todo) => ({ ...todo, is_completed: Boolean(todo.is_completed) });

const findOwned = (userId, id) => db("todos").where({ id, user_id: userId }).first();

export async function create(userId, { title, description }) {
  const [id] = await db("todos").insert({
    user_id: userId,
    title,
    description: description ?? null,
  });
  return serialize(await findOwned(userId, id));
}

export async function list(userId, { page, limit, is_completed }) {
  const filter = { user_id: userId };
  if (is_completed !== undefined) filter.is_completed = is_completed;

  const [rows, count] = await Promise.all([
    db("todos")
      .where(filter)
      .orderBy([{ column: "created_at", order: "desc" }, { column: "id", order: "desc" }])
      .limit(limit)
      .offset((page - 1) * limit),
    db("todos").where(filter).count({ total: "*" }).first(),
  ]);

  return {
    items: rows.map(serialize),
    meta: { page, limit, total: Number(count.total) },
  };
}

export async function getById(userId, id) {
  const todo = await findOwned(userId, id);
  if (!todo) throw notFound();
  return serialize(todo);
}

export async function update(userId, id, changes) {
  await db("todos").where({ id, user_id: userId }).update(changes);
  // Cek lewat select (bukan jumlah baris), karena update tanpa perubahan nilai bisa mengembalikan 0
  return getById(userId, id);
}

export async function remove(userId, id) {
  const deleted = await db("todos").where({ id, user_id: userId }).del();
  if (!deleted) throw notFound();
}
