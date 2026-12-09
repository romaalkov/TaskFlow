import { NavLink, Outlet } from "react-router-dom";
export default function AppLayout({ user, onLogout }) {
  return (
    <div className="appShell">
      <aside className="sidebar">
        <div className="brand">
          <b>T</b>
          <div>
            <strong>TaskFlow</strong>
            <small>student edition</small>
          </div>
        </div>
        <nav>
          <NavLink className="menu" to="/" end>
            Обзор
          </NavLink>
          <NavLink className="menu" to="/tasks">
            Мои задачи
          </NavLink>
          {user && (
            <>
              <NavLink className="menu" to="/profile">
                Профиль
              </NavLink>
              <button className="menu" onClick={onLogout}>
                Выйти
              </button>
            </>
          )}
        </nav>
        <div className="sidebarNote">
          <strong>{user?.name || "Альков · ИКБО-20-25"}</strong>
          <small>{user?.email || "Учебный проект"}</small>
        </div>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
