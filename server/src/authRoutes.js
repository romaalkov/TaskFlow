import { Router } from "express";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";
import { pool } from "./db/pool.js";
import requireAuth from "./middleware/requireAuth.js";
import {
  validateRegistration,
  validateLogin,
} from "./validation/validators.js";
const router = Router();
const asyncRoute = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res)).catch(next);
async function profile(id) {
  const { rows } = await pool.query(
    'SELECT u.id,u.name,u.email,u.created_at AS "createdAt",COUNT(t.id)::int AS "taskCount" FROM users u LEFT JOIN tasks t ON t.user_id=u.id WHERE u.id=$1 GROUP BY u.id',
    [id],
  );
  return rows[0];
}
async function signIn(req, id) {
  await new Promise((resolve, reject) =>
    req.session.regenerate((err) => (err ? reject(err) : resolve())),
  );
  req.session.userId = id;
  await new Promise((resolve, reject) =>
    req.session.save((err) => (err ? reject(err) : resolve())),
  );
}
router.post(
  "/register",
  asyncRoute(async (req, res) => {
    const error = validateRegistration(req.body);
    if (error) return res.status(400).json({ message: error });
    const { name, email, password } = req.body;
    const id = randomUUID();
    const hash = await bcrypt.hash(password, 12);
    try {
      await pool.query(
        "INSERT INTO users(id,name,email,password_hash) VALUES($1,$2,$3,$4)",
        [id, name.trim(), email.trim().toLowerCase(), hash],
      );
    } catch (e) {
      if (e.code === "23505")
        return res
          .status(409)
          .json({ message: "Пользователь с таким email уже существует" });
      throw e;
    }
    await signIn(req, id);
    res.status(201).json(await profile(id));
  }),
);
router.post(
  "/login",
  asyncRoute(async (req, res) => {
    const error = validateLogin(req.body);
    if (error) return res.status(400).json({ message: error });
    const { rows } = await pool.query(
      "SELECT id,password_hash FROM users WHERE email=$1",
      [req.body.email.trim().toLowerCase()],
    );
    const u = rows[0];
    if (!u || !(await bcrypt.compare(req.body.password, u.password_hash)))
      return res.status(401).json({ message: "Неверный email или пароль" });
    await signIn(req, u.id);
    res.json(await profile(u.id));
  }),
);
router.get(
  "/me",
  requireAuth,
  asyncRoute(async (req, res) => {
    const user = await profile(req.session.userId);
    return user
      ? res.json(user)
      : res.status(401).json({ message: "Необходим вход" });
  }),
);
router.post("/logout", (req, res, next) =>
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("taskflow.sid");
    res.status(204).end();
  }),
);
export default router;
