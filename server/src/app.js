import express from "express";
import { randomUUID } from "node:crypto";
import { validateTask } from "./validation/validators.js";
const app = express();
app.use(express.json());
let tasks = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    title: "Подготовить макет главной страницы",
    project: "Учебный проект",
    status: "В работе",
    priority: "Высокий",
    dueDate: "2026-12-12",
    description: "Спроектировать дашборд",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    title: "Разобраться с REST API",
    project: "Обучение",
    status: "Нужно сделать",
    priority: "Средний",
    dueDate: "2026-12-14",
    description: "Изучить методы HTTP",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    title: "Проверить запросы к серверу",
    project: "TaskFlow",
    status: "Готово",
    priority: "Низкий",
    dueDate: "2026-12-07",
    description: "Проверить коды ответа",
  },
];
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.get("/api/tasks", (req, res) =>
  res.json(
    tasks.filter(
      (t) =>
        (!req.query.project || t.project === req.query.project) &&
        (!req.query.status || t.status === req.query.status),
    ),
  ),
);
app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);
  return task
    ? res.json(task)
    : res.status(404).json({ message: "Задача не найдена" });
});
app.post("/api/tasks", (req, res) => {
  const error = validateTask(req.body);
  if (error) return res.status(400).json({ message: error });
  const task = {
    id: randomUUID(),
    status: "Нужно сделать",
    priority: "Средний",
    dueDate: null,
    description: "",
    ...req.body,
    title: req.body.title.trim(),
    project: req.body.project.trim(),
  };
  tasks.push(task);
  res.status(201).json(task);
});
app.patch("/api/tasks/:id", (req, res) => {
  const error = validateTask(req.body, { partial: true });
  if (error) return res.status(400).json({ message: error });
  const i = tasks.findIndex((t) => t.id === req.params.id);
  if (i < 0) return res.status(404).json({ message: "Задача не найдена" });
  tasks[i] = { ...tasks[i], ...req.body };
  res.json(tasks[i]);
});
app.delete("/api/tasks/:id", (req, res) => {
  const i = tasks.findIndex((t) => t.id === req.params.id);
  if (i < 0) return res.status(404).json({ message: "Задача не найдена" });
  tasks.splice(i, 1);
  res.status(204).end();
});
app.use((req, res) => res.status(404).json({ message: "Маршрут не найден" }));
app.listen(3000, () => console.log("TaskFlow API: http://localhost:3000"));
