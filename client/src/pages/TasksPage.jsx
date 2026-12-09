import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../api/tasksApi.js";
import Header from "../components/Header.jsx";
import Stats from "../components/Stats.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskToolbar from "../components/TaskToolbar.jsx";
import TaskForm from "../components/TaskForm.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";
export default function TasksPage() {
  const [tasks, setTasks] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [search, setSearch] = useState(""),
    [status, setStatus] = useState(""),
    [priority, setPriority] = useState(""),
    [open, setOpen] = useState(false),
    [editing, setEditing] = useState(null);
  async function load() {
    setLoading(true);
    setError("");
    try {
      setTasks(await getTasks());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);
  function edit(t) {
    setEditing(t);
    setOpen(true);
  }
  async function save(values) {
    if (editing) await updateTask(editing.id, values);
    else await createTask(values);
    setOpen(false);
    await load();
  }
  async function change(id, status) {
    try {
      await updateTask(id, { status });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }
  async function remove(id) {
    if (!confirm("Удалить задачу?")) return;
    try {
      await deleteTask(id);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }
  const visible = tasks.filter(
    (t) =>
      (!status || status === t.status) &&
      (!priority || priority === t.priority) &&
      [t.title, t.project].some((s) =>
        s.toLowerCase().includes(search.toLowerCase()),
      ),
  );
  return (
    <>
      <Header
        title="Мои задачи"
        onNew={() => edit(null)}
        subtitle="Данные синхронизируются с сервером."
      />
      <Stats tasks={tasks} />
      <section className="panel">
        <h2>Список задач</h2>
        <TaskToolbar
          {...{ search, setSearch, status, setStatus, priority, setPriority }}
          onRefresh={load}
        />
        {error && <ErrorState message={error} onRetry={load} />}{" "}
        {loading ? (
          <LoadingState />
        ) : (
          <div className="taskList">
            {visible.map((task) => (
              <div key={task.id}>
                <TaskCard
                  task={task}
                  onEdit={edit}
                  onDelete={remove}
                  onStatus={change}
                />
                <Link to={"/tasks/" + task.id}>Подробнее →</Link>
              </div>
            ))}
            {!visible.length && <p className="empty">Задачи не найдены</p>}
          </div>
        )}
      </section>
      {open && (
        <TaskForm
          task={editing}
          onSave={save}
          onCancel={() => setOpen(false)}
        />
      )}
    </>
  );
}
