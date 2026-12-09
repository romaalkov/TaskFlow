# TaskFlow — практическая работа 3

Собственный REST API. Express, HTTP, CRUD, временный массив.

## Запуск
Установите Node.js LTS (22 или 24), Git и VS Code. Откройте папку taskflow.

### Сервер (первый терминал VS Code)
```powershell
cd server
npm install
npm run dev
```
API: http://localhost:3000/api/health. Для ручной проверки используйте REST Client в VS Code и файл server/requests.http.

### Клиент (отдельный терминал из корня taskflow)
```powershell
cd client
npm install
npm run dev
```
Откройте http://localhost:5173. Остановить сервер разработки: Ctrl+C.

На этапах 3–4 React ещё использует localStorage, API проверяется отдельно.

## Git
Проект не включает node_modules, dist и секретный .env. Из корня taskflow: git status, git add ., git commit.
