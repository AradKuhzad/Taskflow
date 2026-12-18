import { db } from "../Database/database.js";
import express from "express";
import path from "node:path";

const app = express();
app.use(express.json());
const validStatuses = ['todo', 'doing', 'done'];

// Serve Frontend files
app.use("/Frontend", express.static(
    path.join(import.meta.dirname, "../Frontend")
));

// Serve index.html
app.get("/", (req, res) => {
    res.sendFile(
        path.join(import.meta.dirname, "../index.html")
    );
});


app.post("/tasks", (req, res) => {
    const { title, description, status } = req.body;
    const taskStatus = status ?? "todo";
    const taskDescription = description ?? "";

    if (typeof title !== "string" || title.trim() === "") {
            return res.status(400).json({
                error: "Title is required!"
            });
        };

            if (!validStatuses.includes(taskStatus) && status !== undefined) {
                return res.status(400).json({
                    error: "Invalid Status!"
                });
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


app.get("/tasks", (req, res) => {
    const { status } = req.query;
    let tasks;
        
         if (!validStatuses.includes(status) && status !== undefined) {
            return res.status(400).json({
                error: "Invalid Status!"
            });
        };

        if (status !== undefined) {
             tasks = db.prepare(`
                SELECT * FROM tasks WHERE status = ?
            `).all(status);
        }

        if (status === undefined) {
            tasks = db.prepare(`
                SELECT * FROM tasks
                `).all();
        }

        res.json(tasks);
        
})

app.get("/tasks/:id", (req, res) => {
    const { id } = req.params;
    const task = db.prepare(`
        SELECT * FROM tasks WHERE id = ?
        `).get(id);

        if (!task) {
            return res.status(404).json({
                error: "Task not found!"
            })
        };

        res.json(task);
});


app.put("/tasks/:id", (req, res) => {
    const { id } = req.params;
    const { title, description, status } = req.body;

        if (typeof title !== "string" || title.trim() === "") {
            return res.status(400).json({
                error: "Title is required!"
            });
        };

        const task = db.prepare(`
        SELECT * FROM tasks WHERE id = ?
        `).get(id);

        if (!task) {
            return res.status(404).json({
                error: "Task not found!"
            })
        };
        
         if (!validStatuses.includes(status) && status !== undefined) {
            return res.status(400).json({
                error: "Invalid Status!"
            });
        };

        db.prepare(`
            UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?
            `).run(title.trim(), description ?? task.description, status ?? task.status, id);

        const updatedTask = db.prepare(`
                SELECT * FROM tasks WHERE id = ? 
                `).get(id);
                

        res.json(updatedTask);

});


app.delete("/tasks/:id", (req, res) => {
    const { id } = req.params;

     const task = db.prepare(`
        SELECT * FROM tasks WHERE id = ?
        `).get(id);

        if (!task) {
            return res.status(404).json({
                error: "Task not found!"
            })
        };

        db.prepare(`
            DELETE FROM tasks WHERE id = ?
            `).run(id);

            res.status(204).end();

});


app.listen(3000, () => {
    console.log("app is running on port 3000");
});