import express from "express";
import {
  notFoundHandler,
  errorHandler,
} from "../middlewares/error.middleware.js";
import postRoutes from "../routes/post.route.js";

const app = express();
app.use(express.json()); // parsing body JSON

app.get("/api/v1/health", (req, res) =>
  res.json({ success: true, message: "OK" }),
);
app.use("/api/v1/posts", postRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
