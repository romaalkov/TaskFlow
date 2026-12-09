export default function Header({
  onNew,
  title = "Добро пожаловать в TaskFlow",
  subtitle = "Планируйте учебные дела и следите за прогрессом.",
}) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Рабочее пространство</p>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
      </div>
      <button className="primary" onClick={onNew} disabled={!onNew}>
        + Новая задача
      </button>
    </header>
  );
}
