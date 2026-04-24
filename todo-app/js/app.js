import { getTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./ui.js";

const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");

let tasks = getTasks();

// ✅ Add Task
function addTask() {
    const text = input.value.trim();

    if (!text) return;

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks(tasks);
    input.value = "";

    renderTasks(tasks, toggleTask, deleteTask);
}

// ✅ Toggle Task (checkbox based)
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks(tasks);
    renderTasks(tasks, toggleTask, deleteTask);
}

// ✅ Delete Task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks(tasks);
    renderTasks(tasks, toggleTask, deleteTask);
}

// ✅ Event: Button click
button.addEventListener("click", addTask);

// ✅ Event: Press Enter
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

// ✅ Initial render (VERY IMPORTANT)
renderTasks(tasks, toggleTask, deleteTask);