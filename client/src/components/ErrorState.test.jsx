import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ErrorState from "./ErrorState.jsx";
test("Отображает ошибку и повторяет запрос", () => {
  const retry = vi.fn();
  render(<ErrorState message="Ошибка сети" onRetry={retry} />);
  expect(screen.getByRole("alert")).toHaveTextContent("Ошибка сети");
  fireEvent.click(screen.getByText("Повторить"));
  expect(retry).toHaveBeenCalledOnce();
});
