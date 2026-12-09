import { useState } from "react";
import { statuses, priorities } from "../data/tasks.js";
export default function TaskForm({ task, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: task?.title || "",
    project: task?.project || "",
    status: task?.status || statuses[0],
    priority: task?.priority || priorities[1],
    dueDate: task?.dueDate || "",
    description: task?.description || "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.project.trim()) {
      setError("Заполните название и проект");
      return;
    }
    setBusy(true);
    try {
      await onSave({
        ...form,
        title: form.title.trim(),
        project: form.project.trim(),
      });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="overlay">
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={task ? "Редактирование задачи" : "Новая задача"}
      >
        <h2>{task ? "Редактирование задачи" : "Новая задача"}</h2>
        <form onSubmit={submit}>
          <label>
            Название
            <input
              required
              maxLength={200}
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
            />
          </label>
          <label>
            Проект
            <input
              required
              maxLength={120}
              value={form.project}
              onChange={(e) => set("project", e.target.value)}
            />
          </label>
          <div className="formRow">
            <label>
              Статус
              <select
                value={form.status}
                onChange={(e) => set("status", e.target.value)}
              >
                {statuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Приоритет
              <select
                value={form.priority}
                onChange={(e) => set("priority", e.target.value)}
              >
                {priorities.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Срок
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => set("dueDate", e.target.value)}
            />
          </label>
          <label>
            Описание
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </label>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <div className="actions">
            <button type="button" onClick={onCancel}>
              Отмена
            </button>
            <button className="primary" disabled={busy} type="submit">
              Сохранить
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
