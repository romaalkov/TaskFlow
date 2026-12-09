import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask } from "../api/tasksApi.js";
import LoadingState from "../components/LoadingState.jsx";
import ErrorState from "../components/ErrorState.jsx";
export default function TaskDetailsPage() {
  const { id } = useParams(),
    [task, setTask] = useState(null),
    [error, setError] = useState("");
  function load() {
    setTask(null);
    setError("");
    getTask(id)
      .then(setTask)
      .catch((e) => setError(e.message));
  }
  useEffect(load, [id]);
  return (
    <>
      <p>
        <Link to="/tasks">← Назад к задачам</Link>
      </p>
      <section className="panel detail">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : task ? (
          <>
            <h1>{task.title}</h1>
            <p>Проект: {task.project}</p>
            <p>Статус: {task.status}</p>
            <p>Приоритет: {task.priority}</p>
            <p>Срок: {task.dueDate || "Без срока"}</p>
            <p>Описание: {task.description || "Нет описания"}</p>
          </>
        ) : (
          <LoadingState />
        )}
      </section>
    </>
  );
}
