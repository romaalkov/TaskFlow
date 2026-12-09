-- Выполнить в отдельной базе taskflow_test.
CREATE TABLE IF NOT EXISTS users (
 id UUID PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(255) UNIQUE NOT NULL,
 password_hash TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS tasks (
 id UUID PRIMARY KEY, user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 title VARCHAR(200) NOT NULL, project VARCHAR(120) NOT NULL,
 status VARCHAR(30) NOT NULL CHECK (status IN ('Нужно сделать','В работе','Готово')),
 priority VARCHAR(20) NOT NULL CHECK (priority IN ('Низкий','Средний','Высокий')),
 due_date DATE, description TEXT NOT NULL DEFAULT '',
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
