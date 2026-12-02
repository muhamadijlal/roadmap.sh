import { z } from "zod";

// Batas mengikuti kolom database: title VARCHAR(255), description TEXT (65535)
const title = z.string().trim().min(1, "Title wajib diisi").max(255);
const description = z.string().trim().max(65535).nullable();

export const createTodoSchema = z.object({
  title,
  description: description.optional(),
});

// PATCH: semua field opsional, tapi minimal satu harus dikirim
export const updateTodoSchema = z
  .object({
    title: title.optional(),
    description: description.optional(),
    is_completed: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Minimal satu field harus diisi (title, description, is_completed)",
  });

export const todoIdSchema = z.object({
  id: z.coerce.number().int().positive().max(4294967295), // INT UNSIGNED
});

export const listTodoQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  is_completed: z.enum(["true", "false"]).transform((v) => v === "true").optional(),
});
