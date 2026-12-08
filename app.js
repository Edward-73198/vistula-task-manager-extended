let config;
let editingTaskId = null;

async function loadConfig() {
    const response = await fetch("config.json");
    config = await response.json();

    setupForm();
    loadTasks();
}

async function loadTasks() {
    try {
        const response = await fetch(
            `${config.supabaseUrl}/rest/v1/tasks_extended?select=*`,
            {
                headers: {
                    apikey: config.supabasePublishableKey,
                    Authorization: `Bearer ${config.supabasePublishableKey}`
                }
            }
        );

        const tasks = await response.json();

        const taskList = document.getElementById("task-list");
        taskList.innerHTML = "";

        tasks.forEach(task => {

            let categoryName = "Unknown";

            if (task.category_id == 1) categoryName = "University";
            if (task.category_id == 2) categoryName = "Work";
            if (task.category_id == 3) categoryName = "Personal";

            const taskDiv = document.createElement("div");

            taskDiv.className = "task-item";
            taskDiv.dataset.id = task.id;

            taskDiv.innerHTML = `
                <h3 class="task-title">${task.title}</h3>
                <p class="task-description">${task.description || ""}</p>
                <p>Category: ${categoryName}</p>
                <p class="task-status">
                    ${task.completed ? "Completed" : "Incomplete"}
                </p>

                <button class="edit-task">Edit</button>
                <button class="toggle-task">Toggle</button>
                <button class="delete-task">Delete</button>
            `;

            taskDiv.querySelector(".edit-task").addEventListener("click", () => editTask(task));
            taskDiv.querySelector(".toggle-task").addEventListener("click", () => toggleTask(task));
            taskDiv.querySelector(".delete-task").addEventListener("click", () => deleteTask(task.id));

            taskList.appendChild(taskDiv);
        });

    } catch (error) {
        document.getElementById("status-message").textContent =
            "Error loading tasks.";
    }
}

function setupForm() {
    document.getElementById("task-form").addEventListener("submit", async (e) => {
        e.preventDefault();

        const title = document.getElementById("task-title").value;
        const description = document.getElementById("task-description").value;
        const category_id = document.getElementById("task-category").value;

        if (editingTaskId === null) {

            await fetch(
                `${config.supabaseUrl}/rest/v1/tasks_extended`,
                {
                    method: "POST",
                    headers: {
                        apikey: config.supabasePublishableKey,
                        Authorization: `Bearer ${config.supabasePublishableKey}`,
                        "Content-Type": "application/json",
                        Prefer: "return=minimal"
                    },
                    body: JSON.stringify({
                        title,
                        description,
                        completed: false,
                        category_id
                    })
                }
            );

        } else {

            await fetch(
                `${config.supabaseUrl}/rest/v1/tasks_extended?id=eq.${editingTaskId}`,
                {
                    method: "PATCH",
                    headers: {
                        apikey: config.supabasePublishableKey,
                        Authorization: `Bearer ${config.supabasePublishableKey}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        title,
                        description,
                        category_id
                    })
                }
            );

            editingTaskId = null;
        }

        document.getElementById("task-form").reset();

        loadTasks();
    });
}

function editTask(task) {

    document.getElementById("task-title").value = task.title;
    document.getElementById("task-description").value = task.description || "";
    document.getElementById("task-category").value = task.category_id;

    editingTaskId = task.id;
}

async function toggleTask(task) {

    await fetch(
        `${config.supabaseUrl}/rest/v1/tasks_extended?id=eq.${task.id}`,
        {
            method: "PATCH",
            headers: {
                apikey: config.supabasePublishableKey,
                Authorization: `Bearer ${config.supabasePublishableKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                completed: !task.completed
            })
        }
    );

    loadTasks();
}

async function deleteTask(id) {

    await fetch(
        `${config.supabaseUrl}/rest/v1/tasks_extended?id=eq.${id}`,
        {
            method: "DELETE",
            headers: {
                apikey: config.supabasePublishableKey,
                Authorization: `Bearer ${config.supabasePublishableKey}`
            }
        }
    );

    loadTasks();
}

loadConfig();
