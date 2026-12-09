import { Router } from "express";
import { randomUUID } from "node:crypto";
import { pool } from "./db/pool.js";
import { validateTask } from "./validation/validators.js";
const fields =
  'id,title,project,status,priority,to_char(due_date,\'YYYY-MM-DD\') AS "dueDate",description,created_at AS "createdAt",updated_at AS "updatedAt"';
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const asyncRoute = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res)).catch(next);
export default function tasksRoutes({ protectedTasks = false } = {}) {
  const router = Router();
  const scope = (req, values) => {
    if (!protectedTasks) return "TRUE";
    values.push(req.session.userId);
    return "user_id=$" + values.length;
  };
  const missing = (res) =>
    res.status(404).json({ message: "Задача не найдена" });
  router.get(
    "/stats",
    asyncRoute(async (req, res) => {
      const values = [];
      const where = scope(req, values);
      const { rows } = await pool.query(
        `SELECT COUNT(*)::int AS total,COUNT(*) FILTER(WHERE status='В работе')::int AS "inProgress",COUNT(*) FILTER(WHERE status='Готово')::int AS done FROM tasks WHERE ${where}`,
        values,
      );
      res.json(rows[0]);
    }),
  );
  router.get(
    "/tasks",
    asyncRoute(async (req, res) => {
      const values = [];
      let where = scope(req, values);
      for (const field of ["status", "project"])
        if (req.query[field]) {
          values.push(req.query[field]);
          where += " AND " + field + "=$" + values.length;
        }
      const { rows } = await pool.query(
        `SELECT ${fields} FROM tasks WHERE ${where} ORDER BY created_at DESC`,
        values,
      );
      res.json(rows);
    }),
  );
  router.get(
    "/tasks/:id",
    asyncRoute(async (req, res) => {
      if (!uuid.test(req.params.id)) return missing(res);
      const values = [req.params.id];
      const where = scope(req, values);
      const { rows } = await pool.query(
        `SELECT ${fields} FROM tasks WHERE id=$1 AND ${where}`,
        values,
      );
      return rows.length ? res.json(rows[0]) : missing(res);
    }),
  );
  router.post(
    "/tasks",
    asyncRoute(async (req, res) => {
      const error = validateTask(req.body);
      if (error) return res.status(400).json({ message: error });
      const b = req.body;
      const cols = [
        "id",
        "title",
        "project",
        "status",
        "priority",
        "due_date",
        "description",
      ];
      const values = [
        randomUUID(),
        b.title.trim(),
        b.project.trim(),
        b.status || "Нужно сделать",
        b.priority || "Средний",
        b.dueDate || null,
        b.description || "",
      ];
      if (protectedTasks) {
        cols.push("user_id");
        values.push(req.session.userId);
      }
      const { rows } = await pool.query(
        `INSERT INTO tasks (${cols.join(",")}) VALUES (${values.map((_, i) => "$" + (i + 1)).join(",")}) RETURNING ${fields}`,
        values,
      );
      res.status(201).json(rows[0]);
    }),
  );
  router.patch(
    "/tasks/:id",
    asyncRoute(async (req, res) => {
      if (!uuid.test(req.params.id)) return missing(res);
      const error = validateTask(req.body, { partial: true });
      if (error) return res.status(400).json({ message: error });
      const cols = {
        title: "title",
        project: "project",
        status: "status",
        priority: "priority",
        dueDate: "due_date",
        description: "description",
      };
      const values = [req.params.id];
      const where = scope(req, values);
      const sets = Object.entries(req.body).map(([k, v]) => {
        values.push(
          k === "dueDate" ? v || null : typeof v === "string" ? v.trim() : v,
        );
        return cols[k] + "=$" + values.length;
      });
      sets.push("updated_at=NOW()");
      const { rows } = await pool.query(
        `UPDATE tasks SET ${sets.join(",")} WHERE id=$1 AND ${where} RETURNING ${fields}`,
        values,
      );
      return rows.length ? res.json(rows[0]) : missing(res);
    }),
  );
  router.delete(
    "/tasks/:id",
    asyncRoute(async (req, res) => {
      if (!uuid.test(req.params.id)) return missing(res);
      const values = [req.params.id];
      const where = scope(req, values);
      const result = await pool.query(
        `DELETE FROM tasks WHERE id=$1 AND ${where}`,
        values,
      );
      return result.rowCount ? res.status(204).end() : missing(res);
    }),
  );
  return router;
}
