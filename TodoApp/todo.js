const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const count = document.getElementById("count");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Load tasks
todos.forEach(task => {
    renderTask(task);
});

updateCount();

// Add Task
addBtn.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// ✅ Search Events (MOVED HERE)
searchBtn.addEventListener("click", searchTask);

searchInput.addEventListener("keyup", searchTask);

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        text: text,
        completed: false,
        date: new Date().toLocaleString()
    };

    todos.unshift(task);

    saveData();

    renderTask(task, true);

    taskInput.value = "";
    taskInput.focus();

    updateCount();
}

function renderTask(task, prepend = false) {

    const todoItem = document.createElement("div");
    todoItem.className = "todo-item";

    if (task.completed) {
        todoItem.classList.add("completed");
    }

    const p = document.createElement("p");
    p.className = "task";
    p.textContent = task.text;

    const date = document.createElement("div");
    date.className = "date";
    date.textContent = "Added : " + task.date;

    const buttons = document.createElement("div");
    buttons.className = "buttons";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Completed" : "Complete";
    completeBtn.className = "complete";

    if (task.completed) {
        completeBtn.disabled = true;
    }

    // Complete
    completeBtn.addEventListener("click", function () {

        task.completed = true;

        todoItem.classList.add("completed");

        completeBtn.textContent = "Completed";

        completeBtn.disabled = true;

        saveData();

    });

    // Delete
    deleteBtn.addEventListener("click", function () {

        if (confirm("Delete this task?")) {

            const index = todos.indexOf(task);

            if (index !== -1) {
                todos.splice(index, 1);
            }

            todoItem.remove();

            saveData();

            updateCount();

        }

    });

    // Edit
    editBtn.addEventListener("click", function () {

        editBtn.disabled = true;

        const input = document.createElement("input");
        input.type = "text";
        input.value = task.text;

        const saveBtn = document.createElement("button");
        saveBtn.textContent = "Save";
        saveBtn.className = "save";

        p.replaceWith(input);

        buttons.prepend(saveBtn);

        input.focus();

        function saveTask() {

            const updatedText = input.value.trim();

            if (updatedText === "") {
                alert("Task cannot be empty.");
                return;
            }

            task.text = updatedText;

            p.textContent = updatedText;

            input.replaceWith(p);

            saveBtn.remove();

            editBtn.disabled = false;

            saveData();

        }

        saveBtn.addEventListener("click", saveTask);

        input.addEventListener("keydown", function (e) {

            if (e.key === "Enter") {
                saveTask();
            }

            if (e.key === "Escape") {
                input.replaceWith(p);
                saveBtn.remove();
                editBtn.disabled = false;
            }

        });

    });

    buttons.append(editBtn, deleteBtn, completeBtn);

    todoItem.append(p, date, buttons);

    if (prepend) {
        todoList.prepend(todoItem);
    } else {
        todoList.append(todoItem);
    }

}

function updateCount() {
    count.textContent = "Total Tasks : " + todos.length;
}

function saveData() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function searchTask() {

    const searchText = searchInput.value.toLowerCase().trim();

    const items = document.querySelectorAll(".todo-item");

    items.forEach(function (item) {

        const taskText = item.querySelector(".task").textContent.toLowerCase();

        if (taskText.includes(searchText)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });

}