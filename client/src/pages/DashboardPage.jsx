import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks } from "../api/tasksApi.js";
import Header from "../components/Header.jsx";
import Stats from "../components/Stats.jsx";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";
export default function DashboardPage() {
  const [tasks, setTasks] = useState(null),
    [error, setError] = useState("");
  function load() {
    setError("");
    getTasks()
      .then(setTasks)
      .catch((e) => setError(e.message));
  }
  useEffect(load, []);
  return (
    <>
      <Header title="Обзор задач" />
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : tasks ? (
        <>
          <Stats tasks={tasks} />
          <section className="panel">
            <h2>Ближайшие задачи</h2>
            {tasks.slice(0, 5).map((t) => (
              <p key={t.id}>
                <Link to={"/tasks/" + t.id}>{t.title}</Link> · {t.status}
              </p>
            ))}
            <Link to="/tasks">Все задачи →</Link>
          </section>
        </>
      ) : (
        <LoadingState />
      )}
    </>
  );
}
