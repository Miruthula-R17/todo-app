async function addTask() {
    const input = document.getElementById("taskInput");
    await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: input.value })
    });
    input.value = "";
    loadTasks();
}

async function deleteTask(id) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    loadTasks();
}

async function loadTasks() {
    const res = await fetch("/api/tasks");
    const tasks = await res.json();
    const ul = document.getElementById("taskList");
    ul.innerHTML = "";
    tasks.forEach((t) => {
        ul.innerHTML += `<li>${t.task} <button onclick="deleteTask('${t.id}')">Delete</button></li>`;
    });
}

window.onload = loadTasks;
