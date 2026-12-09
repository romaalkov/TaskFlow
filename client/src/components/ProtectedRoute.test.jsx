import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
test("Перенаправляет гостя на страницу входа", () => {
  render(
    <MemoryRouter initialEntries={["/tasks"]}>
      <Routes>
        <Route
          path="/tasks"
          element={
            <ProtectedRoute user={null}>
              <p>Секрет</p>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<p>Вход</p>} />
      </Routes>
    </MemoryRouter>,
  );
  expect(screen.getByText("Вход")).toBeInTheDocument();
  expect(screen.queryByText("Секрет")).not.toBeInTheDocument();
});
test("Показывает страницу авторизованному пользователю", () => {
  render(
    <MemoryRouter>
      <ProtectedRoute user={{ id: "1" }}>
        <p>Мои задачи</p>
      </ProtectedRoute>
    </MemoryRouter>,
  );
  expect(screen.getByText("Мои задачи")).toBeInTheDocument();
});
