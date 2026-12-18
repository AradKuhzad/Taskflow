# ✅ Task Management: a tiny task manager with a real REST API
 
> Add it. Edit it. Finish it. Forget about it. 🧠✨
> A full-stack task manager built with **Express** and **SQLite**, with zero extra dependencies.
 
![Node](https://img.shields.io/badge/Node.js-24.13.1%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-API-000000?logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-node%3Asqlite-003B57?logo=sqlite&logoColor=white)
![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-E34F26?logo=html5&logoColor=white)
 
---
 
## 📖 About
 
TaskFlow lets you manage your to-dos end to end: create tasks, edit them, change their status, delete them, and filter the list. Everything is stored in a local **SQLite** database, so your tasks survive a server restart. 💾
 
The project is built **API first, UI second**: the database table and the REST API come first, and the web page is just a client of that API. 🚀
 
## ✨ Features
 
- 📝 Create, read, update and delete tasks (full CRUD)
- 🏷️ Three statuses: `todo`, `doing`, `done`
- 🔎 Filter the list by status
- 🕒 Every task has a title, a description, a status and a creation date
- 🛡️ Input validation: an empty title is rejected with `400 Bad Request`
- 🔍 Unknown ids return `404 Not Found`
- 📦 Only **one** dependency (Express). The database is Node's built-in `node:sqlite` module
 
## 🧰 Tech Stack
 
| Layer      | Tech                         |
|------------|------------------------------|
| 🎨 Frontend | HTML, CSS, vanilla JavaScript |
| ⚙️ Backend  | Node.js + Express            |
| 🗄️ Database | SQLite (`node:sqlite`)       |
 
## 🚀 Running the backend on your machine
 
### 1. Requirements
 
- [Node.js](https://nodejs.org) **24.13.1 or newer** (needed for the built-in `node:sqlite` module)
- Git
 
Check your version:
 
```bash
node -v
```
 
### 2. Clone the repository
 
```bash
git clone https://github.com/AradKuhzad/Task-Management-.git
cd Task-Management-
```
 
### 3. Install dependencies
 
```bash
npm install
```
 
### 4. Start the server
 
```bash
node server.js
```
 
You should see something like:
 
```
Server running on http://localhost:3000
```
 
The database file (`tasks.db`) is created automatically on the first run. 🎉
 
### 5. Open the app
 
Go to **http://localhost:3000** in your browser.
 
> 💡 On Node versions older than 22.13 you may need to run `node --experimental-sqlite server.js`.
> A warning that `node:sqlite` is experimental is normal and harmless.
 
## 🔌 API Reference
 
Base URL: `http://localhost:3000`
 
| Method   | Endpoint        | Description                          |
|----------|-----------------|--------------------------------------|
| `GET`    | `/tasks`        | List all tasks (`?status=done` to filter) |
| `GET`    | `/tasks/:id`    | Get a single task                    |
| `POST`   | `/tasks`        | Create a task                        |
| `PUT`    | `/tasks/:id`    | Update a task                        |
| `DELETE` | `/tasks/:id`    | Delete a task                        |
 
### Task object
 
```json
{
  "id": 1,
  "title": "Write the README",
  "description": "Make it friendly and not boring",
  "status": "todo",
  "created_at": "2026-12-18 10:30:00"
}
```
 
### Status codes
 
| Code  | Meaning                                  |
|-------|------------------------------------------|
| `200` | OK                                       |
| `201` | Task created                             |
| `400` | Invalid input (e.g. empty title, bad status) |
| `404` | Task not found                           |
 
### Try it with curl 🧪
 
```bash
# Create a task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn SQL", "description": "Start with SELECT", "status": "todo"}'
 
# List only finished tasks
curl "http://localhost:3000/tasks?status=done"
 
# Mark task 1 as done
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn SQL", "description": "Start with SELECT", "status": "done"}'
 
# Delete task 1
curl -X DELETE http://localhost:3000/tasks/1
 
# Empty title -> 400
curl -i -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": ""}'
```
 
## 🗂️ Project Structure
 
```
.
├── server.js        # Express app and routes
├── db.js            # SQLite connection and table setup
├── public/          # Frontend (HTML, CSS, JS)
│   ├── index.html
│   ├── style.css
│   └── app.js
├── package.json
└── README.md
```
 
## 🗄️ Database Schema
 
```sql
CREATE TABLE IF NOT EXISTS tasks (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  description TEXT DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'todo'
              CHECK (status IN ('todo', 'doing', 'done')),
  created_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```
 
## 🎯 What I practiced
 
- Designing a clean REST API and choosing correct HTTP status codes
- Writing SQL and validating data on both the database and server sides
- Connecting a vanilla JS frontend to a backend with `fetch`
 
## 📌 Part of a 14-day challenge
 
This is **Day 1** of my 14-day project sprint: one project at a time, building things for real. 🔥
 
---
 
Made with ☕ and a lot of `console.log`.
 
