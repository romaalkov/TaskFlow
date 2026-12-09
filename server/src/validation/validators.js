export const statuses = ["Нужно сделать", "В работе", "Готово"];
export const priorities = ["Низкий", "Средний", "Высокий"];
const text = (v, max) =>
  typeof v === "string" && v.trim().length > 0 && v.trim().length <= max;
export function validateTask(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body))
    return "Ожидается JSON-объект";
  const allowed = [
    "title",
    "project",
    "status",
    "priority",
    "dueDate",
    "description",
  ];
  if (Object.keys(body).some((k) => !allowed.includes(k)))
    return "Неизвестное поле";
  if ((!partial || "title" in body) && !text(body.title, 200))
    return "Название задачи обязательно (до 200 символов)";
  if ((!partial || "project" in body) && !text(body.project, 120))
    return "Проект обязателен (до 120 символов)";
  if ("status" in body && !statuses.includes(body.status))
    return "Недопустимый статус задачи";
  if ("priority" in body && !priorities.includes(body.priority))
    return "Недопустимый приоритет задачи";
  if ("description" in body && typeof body.description !== "string")
    return "Описание должно быть строкой";
  if (
    body.dueDate != null &&
    body.dueDate !== "" &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(body.dueDate) ||
      isNaN(Date.parse(body.dueDate)) ||
      new Date(body.dueDate + "T00:00:00Z").toISOString().slice(0, 10) !==
        body.dueDate)
  )
    return "Срок должен иметь формат YYYY-MM-DD и существующую дату";
  return null;
}
export function validateRegistration(body) {
  if (!text(body?.name, 100) || body.name.trim().length < 2)
    return "Имя должно содержать минимум 2 символа";
  if (!text(body.email, 255) || !/^\S+@\S+\.\S+$/.test(body.email))
    return "Укажите корректный email";
  if (
    typeof body.password !== "string" ||
    body.password.length < 8 ||
    Buffer.byteLength(body.password) > 72
  )
    return "Пароль должен содержать от 8 символов и не более 72 байт";
  return null;
}
export function validateLogin(body) {
  return text(body?.email, 255) &&
    typeof body.password === "string" &&
    body.password
    ? null
    : "Укажите email и пароль";
}
