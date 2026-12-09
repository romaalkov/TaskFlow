export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <b>T</b>
        <div>
          <strong>TaskFlow</strong>
          <small>student edition</small>
        </div>
      </div>
      <nav>
        <span className="menu active">Обзор</span>
        <span className="menu">Мои задачи</span>
        <span className="menu">Проекты</span>
      </nav>
      <div className="sidebarNote">
        <strong>Альков · ИКБО-20-25</strong>
        <small>Учебный проект</small>
      </div>
    </aside>
  );
}
