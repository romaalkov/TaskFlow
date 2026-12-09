import { statuses, priorities } from "../data/tasks.js";
export default function TaskToolbar({
  search,
  setSearch,
  status,
  setStatus,
  priority,
  setPriority,
  onRefresh,
}) {
  return (
    <div className="toolbar">
      <input
        aria-label="Поиск"
        placeholder="Поиск по названию или проекту"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select
        aria-label="Фильтр по статусу"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Все статусы</option>
        {statuses.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      {setPriority && (
        <select
          aria-label="Фильтр по приоритету"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">Все приоритеты</option>
          {priorities.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      )}
      {onRefresh && <button onClick={onRefresh}>Обновить</button>}
    </div>
  );
}
