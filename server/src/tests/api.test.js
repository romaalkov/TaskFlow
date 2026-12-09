import { beforeAll, afterAll, test, expect } from "vitest";
import request from "supertest";
import app, { sessionStore } from "../app.js";
import { pool } from "../db/pool.js";
let alice, bob, id;
beforeAll(async () => {
  if (process.env.DB_NAME !== "taskflow_test")
    throw new Error("Используйте только taskflow_test");
  await pool.query("DELETE FROM tasks; DELETE FROM users");
  alice = request.agent(app);
  bob = request.agent(app);
});
afterAll(async () => {
  await sessionStore.close();
  await pool.end();
});
test("GET health: база подключена", async () => {
  expect((await request(app).get("/api/health")).body.database).toBe(
    "connected",
  );
});
test("Без авторизации задачи недоступны", async () => {
  expect((await request(app).get("/api/tasks")).status).toBe(401);
});
test("Регистрация, профиль, второй аккаунт", async () => {
  const r = await alice
    .post("/api/auth/register")
    .send({
      name: "Анна",
      email: "alice@example.test",
      password: "TestPassword123",
    });
  expect(r.status).toBe(201);
  expect(r.body.password_hash).toBeUndefined();
  expect((await alice.get("/api/auth/me")).body.email).toBe(
    "alice@example.test",
  );
  expect(
    (
      await bob
        .post("/api/auth/register")
        .send({
          name: "Борис",
          email: "bob@example.test",
          password: "TestPassword123",
        })
    ).status,
  ).toBe(201);
});
test("Создание и изменение задачи", async () => {
  const r = await alice
    .post("/api/tasks")
    .send({ title: "Тест задачи", project: "Учёба" });
  expect(r.status).toBe(201);
  id = r.body.id;
  expect(
    (await alice.patch("/api/tasks/" + id).send({ status: "Готово" })).body
      .status,
  ).toBe("Готово");
  expect((await alice.get("/api/tasks")).body).toHaveLength(1);
});
test("Изоляция пользователей", async () => {
  expect((await bob.get("/api/tasks")).body).toEqual([]);
  expect((await bob.get("/api/tasks/" + id)).status).toBe(404);
  expect(
    (await bob.patch("/api/tasks/" + id).send({ title: "Чужая" })).status,
  ).toBe(404);
  expect((await bob.delete("/api/tasks/" + id)).status).toBe(404);
});
test("Валидация некорректной задачи", async () => {
  expect(
    (await alice.post("/api/tasks").send({ title: "", project: "Учёба" }))
      .status,
  ).toBe(400);
});
test("Удаление собственной задачи", async () => {
  expect((await alice.delete("/api/tasks/" + id)).status).toBe(204);
  expect((await alice.get("/api/tasks")).body).toEqual([]);
});
test("Дополнительный тест: неизвестный API endpoint возвращает 404", async () => {
  const r = await alice.get("/api/nonexistent");
  expect(r.status).toBe(404);
  expect(r.body.message).toBeTruthy();
});
test("Выход и повторный вход", async () => {
  expect((await alice.post("/api/auth/logout")).status).toBe(204);
  expect((await alice.get("/api/auth/me")).status).toBe(401);
  expect(
    (
      await alice
        .post("/api/auth/login")
        .send({ email: "alice@example.test", password: "wrong" })
    ).status,
  ).toBe(401);
  expect(
    (
      await alice
        .post("/api/auth/login")
        .send({ email: "alice@example.test", password: "TestPassword123" })
    ).status,
  ).toBe(200);
});
