import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import TaskDetailsPage from "./pages/TaskDetailsPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import { getMe, logout } from "./api/authApi.js";
function AppRoutes() {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    getMe()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);
  function auth(u) {
    setUser(u);
    navigate("/tasks");
  }
  async function signOut() {
    try {
      await logout();
      setUser(null);
      navigate("/login");
    } catch (e) {
      alert(e.message);
    }
  }
  return (
    <Routes>
      <Route
        path="/login"
        element={
          user ? <Navigate to="/tasks" replace /> : <LoginPage onAuth={auth} />
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/tasks" replace />
          ) : (
            <RegisterPage onAuth={auth} />
          )
        }
      />
      <Route
        element={
          <ProtectedRoute user={user} loading={loading}>
            <AppLayout user={user} onLogout={signOut} />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="tasks/:id" element={<TaskDetailsPage />} />
        <Route path="profile" element={<ProfilePage user={user} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
