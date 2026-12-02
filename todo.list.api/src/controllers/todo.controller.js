import * as todoService from "../services/todo.service.js";

export async function create(req, res) {
  const todo = await todoService.create(req.user.id, req.body);
  res.status(201).json({ data: todo });
}

export async function list(req, res) {
  const { items, meta } = await todoService.list(req.user.id, req.query);
  res.status(200).json({ data: items, meta });
}

export async function getById(req, res) {
  const todo = await todoService.getById(req.user.id, req.params.id);
  res.status(200).json({ data: todo });
}

export async function update(req, res) {
  const todo = await todoService.update(req.user.id, req.params.id, req.body);
  res.status(200).json({ data: todo });
}

export async function remove(req, res) {
  await todoService.remove(req.user.id, req.params.id);
  res.status(204).end();
}
