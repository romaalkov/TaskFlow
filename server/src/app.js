import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./db/pool.js";
import tasksRoutes from "./tasksRoutes.js";
const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.get("/api/health", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (e) {
    next(e);
  }
});
app.use("/api", tasksRoutes());
app.use((req, res) => res.status(404).json({ message: "Маршрут не найден" }));
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ message: "Ошибка сервера" });
});
app.listen(Number(process.env.PORT || 3000), () =>
  console.log("TaskFlow API: http://localhost:" + (process.env.PORT || 3000)),
);
