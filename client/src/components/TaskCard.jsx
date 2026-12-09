import { statuses } from "../data/tasks.js";
export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  const type =
    task.status === "Готово"
      ? "done"
      : task.status === "В работе"
        ? "progress"
        : "todo";
  return (
    <article className="taskCard">
      <div className="taskMain">
        <div className="tags">
          <span className={"status " + type}>{task.status}</span>
          <span className="priority">{task.priority}</span>
        </div>
        <h3>{task.title}</h3>
        <p>{task.project}</p>
        {task.description && <p className="description">{task.description}</p>}
      </div>
      <div className="taskDate">
        <small>Срок</small>
        <strong>{task.dueDate || "Без срока"}</strong>
      </div>
      {onEdit && (
        <div className="actions">
          <select
            aria-label="Статус задачи"
            value={task.status}
            onChange={(e) => onStatus(task.id, e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button onClick={() => onEdit(task)}>Изменить</button>
          <button className="danger" onClick={() => onDelete(task.id)}>
            Удалить
          </button>
        </div>
      )}
    </article>
  );
}
