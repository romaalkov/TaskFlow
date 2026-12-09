import StatCard from "./StatCard.jsx";
export default function Stats({ tasks }) {
  const today = new Date().toLocaleDateString("sv-SE");
  const items = [
    ["Всего задач", tasks.length, "Все проекты"],
    [
      "В работе",
      tasks.filter((t) => t.status === "В работе").length,
      "Текущий фокус",
    ],
    ["Готово", tasks.filter((t) => t.status === "Готово").length, "Завершено"],
    ["Проектов", new Set(tasks.map((t) => t.project)).size, "Направления"],
    [
      "Просрочено",
      tasks.filter(
        (t) => t.dueDate && t.dueDate < today && t.status !== "Готово",
      ).length,
      "Требуют внимания",
    ],
  ];
  return (
    <section className="statsGrid">
      {items.map(([label, value, note]) => (
        <StatCard key={label} {...{ label, value, note }} />
      ))}
    </section>
  );
}
