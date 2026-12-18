
const taskList = document.getElementById("task-list");
const empty = document.getElementById("empty");
const filter = document.getElementById("filter");

const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const statusInput = document.getElementById("status");
const formError = document.getElementById("form-error");
const submitButton = document.getElementById("submit-btn");

let editId = null;

const statusLabels = {
    todo: "To do",
    doing: "Doing",
    done: "Done"
};

async function loadTask() {
    let url;

    if (filter.value === "") {
        url = "/tasks";
    } else {
        url = "/tasks?status=" + filter.value;
    }

    try {
        const response = await fetch(url);

        console.log("Request URL:", url);
        console.log("Response Status:", response.status);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const tasks = await response.json();

        renderTasks(tasks);

    } catch (error) {
        console.error("Load Tasks Error:", error);
    }
}

// Render Tasks
function renderTasks(tasks) {
    taskList.textContent = "";

    empty.hidden = tasks.length !== 0;

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task";
        li.dataset.id = task.id;

        // Task Body
        const body = document.createElement("div");
        body.className = "task-body";

        const title = document.createElement("h3");
        title.className = "task-title";
        title.textContent = task.title;

        const desc = document.createElement("p");
        desc.className = "task-desc";
        desc.textContent = task.description;

        const date = document.createElement("p");
        date.className = "task-date";
        date.textContent = task.created_at;

        body.appendChild(title);

        if (task.description) {
            body.appendChild(desc);
        }

        body.appendChild(date);

        // Task Side
        const side = document.createElement("div");
        side.className = "task-side";

        const badge = document.createElement("span");
        badge.className = "badge badge-" + task.status;
        badge.textContent = statusLabels[task.status];

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "btn btn-small";
        editButton.dataset.action = "edit";
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-small btn-danger";
        deleteButton.dataset.action = "delete";
        deleteButton.textContent = "Delete";

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        side.appendChild(badge);
        side.appendChild(actions);

        li.appendChild(body);
        li.appendChild(side);

        taskList.appendChild(li);
    });
}

// Add / Update Task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    formError.hidden = true;

    const isEditing = editId !== null;

    const url = isEditing
        ? `/tasks/${editId}`
        : "/tasks";

    const method = isEditing ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: titleInput.value,
                description: descriptionInput.value,
                status: statusInput.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            formError.textContent = data.error || "Something went wrong";
            formError.hidden = false;
            return;
        }

        resetForm();
        await loadTask();

    } catch (error) {
        console.error(error);

        formError.textContent = "Network error. Please try again.";
        formError.hidden = false;
    }
});

// Delete / Edit Tasks
taskList.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button || !taskList.contains(button)) {
        return;
    }

    const li = button.closest(".task");
    const id = li.dataset.id;

    // Delete Task
    if (button.dataset.action === "delete") {
        try {
            const response = await fetch(`/tasks/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            if (editId === id) {
                resetForm();
            }

            await loadTask();

        } catch (error) {
            console.error(error);
            alert("Could not delete task");
        }
    }

    // Edit Task
    if (button.dataset.action === "edit") {
        try {
            const response = await fetch(`/tasks/${id}`);

            if (!response.ok) {
                throw new Error("Failed to load task");
            }

            const task = await response.json();

            editId = id;

            titleInput.value = task.title;
            descriptionInput.value = task.description || "";
            statusInput.value = task.status;

            submitButton.textContent = "Update task";
            formError.hidden = true;

            titleInput.focus();

        } catch (error) {
            console.error(error);
            alert("Could not load task for editing");
        }
    }
});

// Reset Form
function resetForm() {
    taskForm.reset();

    editId = null;

    submitButton.textContent = "Add task";
    formError.hidden = true;
}

// Filter
filter.addEventListener("change", () => {
    loadTask();
});

// Initial Load
loadTask();
