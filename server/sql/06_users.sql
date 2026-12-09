CREATE TABLE IF NOT EXISTS users (
 id UUID PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 email VARCHAR(255) NOT NULL UNIQUE,
 password_hash TEXT NOT NULL,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id) ON DELETE CASCADE;
-- Старые задачи без владельца сохраняются, но не отображаются авторизованным пользователям.
-- Для новой базы можно выполнить ALTER TABLE tasks ALTER COLUMN user_id SET NOT NULL.
