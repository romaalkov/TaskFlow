import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TaskCard from "./TaskCard.jsx";
test("Показывает задачу и вызывает смену статуса", () => {
  const onStatus = vi.fn();
  render(
    <TaskCard
      task={{
        id: "1",
        title: "Подготовить отчёт",
        project: "Учёба",
        status: "Нужно сделать",
        priority: "Высокий",
      }}
      onEdit={() => {}}
      onDelete={() => {}}
      onStatus={onStatus}
    />,
  );
  expect(screen.getByText("Подготовить отчёт")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Статус задачи"), {
    target: { value: "Готово" },
  });
  expect(onStatus).toHaveBeenCalledWith("1", "Готово");
});
