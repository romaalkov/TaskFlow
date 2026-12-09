import { useState, useEffect } from "react";
import { getMe } from "../api/authApi.js";
import ErrorState from "../components/ErrorState.jsx";
export default function ProfilePage({ user }) {
  const [profile, setProfile] = useState(user),
    [error, setError] = useState("");
  async function load() {
    setError("");
    try {
      setProfile(await getMe());
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, []);
  return (
    <section className="panel profile">
      <h1>Личный кабинет</h1>
      {error && <ErrorState message={error} onRetry={load} />}
      <dl>
        <dt>Имя</dt>
        <dd>{profile.name}</dd>
        <dt>Email</dt>
        <dd>{profile.email}</dd>
        <dt>Количество задач</dt>
        <dd>{profile.taskCount}</dd>
        <dt>Дата регистрации</dt>
        <dd>{new Date(profile.createdAt).toLocaleDateString("ru-RU")}</dd>
      </dl>
      <button onClick={load}>Обновить данные</button>
    </section>
  );
}
