import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./db/pool.js";
import tasksRoutes from "./tasksRoutes.js";
import authRoutes from "./authRoutes.js";
import requireAuth from "./middleware/requireAuth.js";
import errorHandler from "./middleware/errorHandler.js";
import notFound from "./middleware/notFound.js";
const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
const PgStore = connectPgSimple(session);
if (!process.env.SESSION_SECRET)
  throw new Error("Настройте SESSION_SECRET в server/.env");
export const sessionStore = new PgStore({
  pool,
  tableName: "user_sessions",
  createTableIfMissing: true,
  pruneSessionInterval: false,
});
app.use(
  session({
    name: "taskflow.sid",
    store: sessionStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.COOKIE_SECURE === "true",
      maxAge: 86400000,
    },
  }),
);
app.get("/api/health", async (req, res, next) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch (e) {
    next(e);
  }
});
app.use("/api/auth", authRoutes);
app.use("/api/tasks", requireAuth);
app.use("/api/stats", requireAuth);
app.use("/api", tasksRoutes({ protectedTasks: true }));
app.use("/api", notFound);
app.use(notFound);
app.use(errorHandler);
app.listen(Number(process.env.PORT || 3000), () =>
  console.log("TaskFlow API: http://localhost:" + (process.env.PORT || 3000)),
);
