const express = require("express");
const fs = require("fs");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

function readTasks() {
    try {
        return JSON.parse(fs.readFileSync("db.json"));
    } catch (e) {
        return [];
    }
}

function writeTasks(tasks) {
    fs.writeFileSync("db.json", JSON.stringify(tasks));
}

app.get("/api/tasks", (req, res) => {
    res.json(readTasks());
});

app.post("/api/tasks", (req, res) => {
    const tasks = readTasks();
    const newTask = { id: Date.now().toString(), task: req.body.task };
    tasks.push(newTask);
    writeTasks(tasks);
    res.json(newTask);
});

app.delete("/api/tasks/:id", (req, res) => {
    let tasks = readTasks();
    tasks = tasks.filter(t => t.id !== req.params.id);
    writeTasks(tasks);
    res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
