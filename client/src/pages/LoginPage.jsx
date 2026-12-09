import { useState } from "react";
import { Link } from "react-router-dom";
import { login } from "../api/authApi.js";
export default function LoginPage({ onAuth }) {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [show, setShow] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      onAuth(await login({ email, password }));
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
        <h1>Вход</h1>
        <p>Войдите, чтобы открыть свои задачи.</p>
        <form onSubmit={submit}>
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
              type={show ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={show}
              onChange={(e) => setShow(e.target.checked)}
            />{" "}
            Показать пароль
          </label>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <button disabled={busy} className="primary">
            Войти
          </button>
        </form>
        <p>
          Нет аккаунта? <Link to="/register">Регистрация</Link>
        </p>
      </section>
    </main>
  );
}
