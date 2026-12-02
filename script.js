// Get saved tasks from Local Storage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Display tasks when page loads
displayTasks();


// Add a new task
function addTask() {

    const taskInput = document.getElementById("taskInput");

    const taskText = taskInput.value.trim();

    // Check if input is empty
    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    // Create new task
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Add task to array
    tasks.push(task);

    // Save to Local Storage
    saveTasks();

    // Display tasks
    displayTasks();

    // Clear input
    taskInput.value = "";

    // Put cursor back in input
    taskInput.focus();
}


// Display all tasks
function displayTasks() {

    const taskList = document.getElementById("taskList");

    const emptyMessage = document.getElementById("emptyMessage");

    // Clear existing tasks
    taskList.innerHTML = "";

    // Show empty message if there are no tasks
    if (tasks.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }


    // Create each task
    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        // Add completed class
        if (task.completed) {
            li.classList.add("completed");
        }


        // Task text
        const taskText = document.createElement("span");

        taskText.className = "task-text";

        taskText.textContent = task.text;


        // Buttons container
        const buttons = document.createElement("div");

        buttons.className = "buttons";


        // Complete button
        const completeButton = document.createElement("button");

        completeButton.className = "complete-btn";

        completeButton.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeButton.onclick = function() {
            toggleTask(task.id);
        };


        // Edit button
        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.textContent = "Edit";

        editButton.onclick = function() {
            editTask(task.id);
        };


        // Delete button
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteTask(task.id);
        };


        // Add buttons
        buttons.appendChild(completeButton);

        buttons.appendChild(editButton);

        buttons.appendChild(deleteButton);


        // Add text and buttons to task
        li.appendChild(taskText);

        li.appendChild(buttons);


        // Add task to list
        taskList.appendChild(li);

    });


    // Update statistics
    updateStats();
}


// Complete / Undo task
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


// Edit task
function editTask(id) {

    const task = tasks.find(function(task) {

        return task.id === id;

    });


    const newText = prompt("Edit your task:", task.text);


    // Check if user entered something
    if (newText !== null && newText.trim() !== "") {

        task.text = newText.trim();

        saveTasks();

        displayTasks();

    }
}


// Delete task
function deleteTask(id) {

    const confirmation = confirm(
        "Are you sure you want to delete this task?"
    );


    if (confirmation) {

        tasks = tasks.filter(function(task) {

            return task.id !== id;

        });


        saveTasks();

        displayTasks();

    }
}


// Save tasks to Local Storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Update statistics
function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    const pending = total - completed;


    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
}


// Allow Enter key to add task
document.getElementById("taskInput").addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);
