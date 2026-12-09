export default function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (
    err.type === "entity.parse.failed" ||
    ["22P02", "22007", "22008", "23514", "22001"].includes(err.code)
  )
    return res.status(400).json({ message: "Некорректные данные" });
  if (err.code === "23505")
    return res.status(409).json({ message: "Такая запись уже существует" });
  console.error(err.message);
  res.status(500).json({ message: "Внутренняя ошибка сервера" });
}
