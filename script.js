
function welcomeMessage() {
    alert("Welcome to TeamTaskManager!");
}

console.log("TeamTaskManager initialized successfully.");
// Function to add a new task
function addTask() {

    const name = document.getElementById("taskName").value;
    const deadline = document.getElementById("taskDeadline").value;
    const priority = document.getElementById("taskPriority").value;

    // Check whether all fields are filled
    if (name === "" || deadline === "" || priority === "") {
        alert("Please fill in all task details.");
        return;
    }

    // Get the task list
    const taskList = document.getElementById("taskList");

    // Create a new task
    const task = document.createElement("li");

    task.innerHTML = `
        <strong>${name}</strong><br>
        Deadline: ${deadline}<br>
        Priority: ${priority}
        <button onclick="this.parentElement.remove()">
            Delete
        </button>
    `;

    // Display the task
    taskList.appendChild(task);

    // Clear the form
    document.getElementById("taskName").value = "";
    document.getElementById("taskDeadline").value = "";
    document.getElementById("taskPriority").value = "";

}
