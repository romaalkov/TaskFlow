import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../api/authApi.js";
export default function RegisterPage({ onAuth }) {
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      onAuth(await register({ name, email, password }));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="authScreen">
      <section className="authCard">
        <p className="eyebrow">TaskFlow</p>
        <h1>Регистрация</h1>
        <p>Создайте личное рабочее пространство.</p>
        <form onSubmit={submit}>
          <label>
            Имя
            <input
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Пароль
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <button disabled={busy} className="primary">
            Создать аккаунт
          </button>
        </form>
        <p>
          Уже зарегистрированы? <Link to="/login">Войти</Link>
        </p>
      </section>
    </main>
  );
}
