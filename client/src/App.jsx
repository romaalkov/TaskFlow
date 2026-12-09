import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Stats from "./components/Stats.jsx";
import TaskCard from "./components/TaskCard.jsx";
import TaskToolbar from "./components/TaskToolbar.jsx";
import TaskForm from "./components/TaskForm.jsx";
import { tasks as initialTasks } from "./data/tasks.js";
const STORAGE_KEY = "taskflow.tasks";
function loadTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(value) ? value : initialTasks;
  } catch {
    return initialTasks;
  }
}
export default function App() {
  const [tasks, setTasks] = useState(loadTasks),
    [search, setSearch] = useState(""),
    [status, setStatus] = useState(""),
    [editing, setEditing] = useState(null),
    [open, setOpen] = useState(false);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);
  const visible = tasks.filter(
    (t) =>
      (!status || t.status === status) &&
      [t.title, t.project].some((s) =>
        s.toLowerCase().includes(search.toLowerCase()),
      ),
  );
  function save(values) {
    setTasks((prev) =>
      editing
        ? prev.map((t) => (t.id === editing.id ? { ...t, ...values } : t))
        : [...prev, { ...values, id: crypto.randomUUID() }],
    );
    setOpen(false);
  }
  function edit(task) {
    setEditing(task);
    setOpen(true);
  }
  return (
    <div className="appShell">
      <Sidebar />
      <main className="content">
        <Header onNew={() => edit(null)} />
        <Stats tasks={tasks} />
        <section className="panel">
          <h2>Мои задачи</h2>
          <TaskToolbar {...{ search, setSearch, status, setStatus }} />
          <div className="taskList">
            {visible.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={edit}
                onDelete={(id) => {
                  if (confirm("Удалить задачу?"))
                    setTasks((prev) => prev.filter((t) => t.id !== id));
                }}
                onStatus={(id, status) =>
                  setTasks((prev) =>
                    prev.map((t) => (t.id === id ? { ...t, status } : t)),
                  )
                }
              />
            ))}
            {!visible.length && <p className="empty">Задачи не найдены</p>}
          </div>
        </section>
      </main>
      {open && (
        <TaskForm
          task={editing}
          onSave={save}
          onCancel={() => setOpen(false)}
        />
      )}
    </div>
  );
}
