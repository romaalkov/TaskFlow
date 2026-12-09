const BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:3000/api" : "/api");
export async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    ...options,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (res.status === 204) return null;
  const data = await res
    .json()
    .catch(() => ({ message: "Некорректный ответ сервера" }));
  if (!res.ok) {
    const error = new Error(data.message || "Ошибка запроса");
    error.status = res.status;
    throw error;
  }
  return data;
}
export const getTasks = () => request("/tasks");
export const getTask = (id) => request("/tasks/" + id);
export const createTask = (task) =>
  request("/tasks", { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id, task) =>
  request("/tasks/" + id, { method: "PATCH", body: JSON.stringify(task) });
export const deleteTask = (id) => request("/tasks/" + id, { method: "DELETE" });
