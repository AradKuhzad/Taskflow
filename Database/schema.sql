CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL, 
    description TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'todo'
        CHECK  (status IN ('todo', 'doing' ,'done')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);