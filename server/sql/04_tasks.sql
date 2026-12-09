CREATE TABLE IF NOT EXISTS tasks (
 id UUID PRIMARY KEY,
 title VARCHAR(200) NOT NULL,
 project VARCHAR(120) NOT NULL,
 status VARCHAR(30) NOT NULL DEFAULT 'Нужно сделать' CHECK (status IN ('Нужно сделать','В работе','Готово')),
 priority VARCHAR(20) NOT NULL DEFAULT 'Средний' CHECK (priority IN ('Низкий','Средний','Высокий')),
 due_date DATE,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE tasks ADD COLUMN IF NOT EXISTS description TEXT NOT NULL DEFAULT '';
