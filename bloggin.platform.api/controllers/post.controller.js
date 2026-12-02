import * as postService from "../services/post.service.js";
import { AppError } from "../utils/AppError.js";

function parseId(req) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1)
    throw new AppError(400, "id harus bilangan positif");

  return id;
}

export async function getAll(req, res) {
  const data = await postService.findAll(req.query.term);
  res.json(data);
}

export async function getById(req, res) {
  const data = await postService.findById(parseId(req));
  res.json({ success: true, message: "Post berhasil diambil", data });
}

export async function create(req, res) {
  const data = await postService.create(req.body);
  res
    .status(201)
    .json({ success: true, message: "Post berhasil dibuat", data });
}

export async function update(req, res) {
  const data = await postService.update(parseId(req), req.body);
  res.json({ success: true, message: "Post berhasil diubah", data });
}

export async function remove(req, res) {
  await postService.remove(parseId(req));
  res.status(204).send();
}
