import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <section className="panel">
      <h1>404 — Страница не найдена</h1>
      <Link to="/">На главную</Link>
    </section>
  );
}
