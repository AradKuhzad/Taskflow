import { db } from "../Database/database.js";
import express from "express";
const app = express();
app.use(express.json());

            };

            const result = db.prepare(`
                INSERT INTO tasks (title, description, status)
                VALUES (?, ?, ?)
                `).run(title.trim(), taskDescription, taskStatus);

            const task = db.prepare(`
                    SELECT * FROM tasks WHERE id = ?
                    `).get(result.lastInsertRowid);

            res.status(201).json({
                message: "Created.",
                task: task
            })
});


app.listen(3000, () => {
    console.log("app is running on port 3000");
});