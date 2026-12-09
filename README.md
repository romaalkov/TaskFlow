# TaskFlow — практическая работа 7

Тестирование и сборка. Vitest, Supertest, production, документация.

## Запуск
Установите Node.js LTS (22 или 24), Git и VS Code. Откройте папку taskflow.

### PostgreSQL
1. Установите PostgreSQL и pgAdmin. Откройте pgAdmin и подключитесь к локальному серверу.
2. Создайте базу данных `taskflow` через Databases → Create → Database.
3. Откройте Query Tool именно базы taskflow и выполните содержимое `server/sql/04_tasks.sql`.
4. Выполните `server/sql/06_users.sql`. Не добавляйте задачи без регистрации; старые задачи без владельца скрыты.
5. Скопируйте `server/.env.example` в `server/.env` (в PowerShell: `Copy-Item .env.example .env` из server). Укажите пароль PostgreSQL в DB_PASSWORD, а для сессий замените SESSION_SECRET длинной случайной строкой. Не коммитьте .env.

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

### Тестирование
В pgAdmin создайте отдельную базу taskflow_test и выполните в ней server/sql/07_test.sql. Тесты очищают тестовые таблицы; рабочая база не используется.
В server: `npm test`. В client: `npm test`.
Дополнительный тест проверяет неизвестный API endpoint и ожидает JSON со статусом 404.
### Production
Остановите процессы dev. В client выполните `npm run build`. В server выполните `npm run start:prod`. Откройте http://localhost:3000. Сервер отдаёт React-сборку и API на одном порту.
### План демонстрации
Регистрация → создание задачи → смена статуса → фильтрация → профиль → F5 → выход → вход вторым пользователем → проверка изоляции → тесты и сборка.
Для реальной публичной эксплуатации используйте HTTPS и COOKIE_SECURE=true. GitHub Pages не запускает Express и PostgreSQL.

## Git
Проект не включает node_modules, dist и секретный .env. Из корня taskflow: git status, git add ., git commit.
