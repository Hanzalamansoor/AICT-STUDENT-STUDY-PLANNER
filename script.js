
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Store tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Current filter
let currentFilter = "all";

// Add New Task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const subject = document.getElementById("subject").value;
    const task = document.getElementById("task").value;
    const deadline = document.getElementById("deadline").value;

    // Create task object
    const newTask = {
        id: Date.now(),
        subject: subject,
        task: task,
        deadline: deadline,
        completed: false
    };

    // Add task to array
    tasks.push(newTask);

    saveTasks();

    taskForm.reset();

    displayTasks();

});

// Save tasks in browser
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    // Apply filter
    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });

    // Show message if empty
    if (filteredTasks.length === 0) {
        taskList.innerHTML =
            '<p class="empty-message">No tasks found!</p>';
    }

    // Display each task
    filteredTasks.forEach(function(task) {

        const taskCard = document.createElement("div");

        taskCard.className = "task-card";

        if (task.completed) {
            taskCard.classList.add("completed");
        }

        taskCard.innerHTML = `
            <h3>${escapeHTML(task.task)}</h3>

            <p><strong>Subject:</strong> ${escapeHTML(task.subject)}</p>

            <p><strong>Deadline:</strong> ${escapeHTML(task.deadline)}</p>

            <p><strong>Status:</strong>
                ${task.completed ? "Completed" : "Pending"}
            </p>

            <div class="task-buttons">

                <button class="done-btn"
                    onclick="toggleTask(${task.id})">
                    ${task.completed ? "Undo" : "Mark Completed"}
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${task.id})">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(taskCard);

    });

    updateDashboard();

}

// Escape user-entered text before displaying it
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };
        return entities[char];
    });
}

// Mark Task Completed or Pending
function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    saveTasks();

    displayTasks();

}

// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();

    displayTasks();

}

// Filter Tasks
function filterTasks(filter) {

    currentFilter = filter;

    displayTasks();

}

// Update Dashboard
function updateDashboard() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    // Update numbers
    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;

    // Calculate progress
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";

}

// Display saved tasks when website opens
displayTasks();
