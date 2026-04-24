export function renderTasks(tasks, toggleTask, deleteTask) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <button class="delete-btn">X</button>
        `;

        // Toggle complete
        li.querySelector("span").addEventListener("click", () => {
            toggleTask(index);
        });

        // Delete
        li.querySelector(".delete-btn").addEventListener("click", () => {
            deleteTask(index);
        });

        list.appendChild(li);
    });
}