import { Router } from "express";

import * as ctrl from "../controllers/todo.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  createTodoSchema,
  listTodoQuerySchema,
  todoIdSchema,
  updateTodoSchema,
} from "../validators/todo.validator.js";

const router = Router();

router.use(authenticate); // semua route todo wajib login

router.post("/", validate(createTodoSchema), ctrl.create);
router.get("/", validate(listTodoQuerySchema, "query"), ctrl.list);
router.get("/:id", validate(todoIdSchema, "params"), ctrl.getById);
router.patch(
  "/:id",
  validate(todoIdSchema, "params"),
  validate(updateTodoSchema),
  ctrl.update,
);
router.delete("/:id", validate(todoIdSchema, "params"), ctrl.remove);

export default router;
