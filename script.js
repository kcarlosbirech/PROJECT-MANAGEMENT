<<<<<<< HEAD
const projectData = [
    {
        name: "Website Development",
        description: "Developing a modern company website.",
        progress: 70
    },
    {
        name: "Mobile Application",
        description: "Building a mobile application.",
        progress: 45
    },
    {
        name: "Database Management",
        description: "Managing project database records.",
        progress: 85
    }
];

const taskData = [
    {
        name: "Design Website",
        assignedTo: "John",
        deadline: "2026-12-10",
        priority: "High",
        status: "Pending"
    },
    {
        name: "Create Database",
        assignedTo: "Mary",
        deadline: "2026-12-12",
        priority: "Medium",
        status: "In Progress"
    },
    {
        name: "Test Application",
        assignedTo: "David",
        deadline: "2026-12-15",
        priority: "Low",
        status: "Completed"
    }
];

const projectContainer = document.getElementById("projectsContainer");
const tasksTableBody = document.getElementById("tasksTableBody");
const taskForm = document.getElementById("taskForm");
const taskNameInput = document.getElementById("taskName");
const assignedToInput = document.getElementById("assignedTo");
const deadlineInput = document.getElementById("deadline");
const priorityInput = document.getElementById("priority");
const totalProjectsElement = document.getElementById("totalProjects");
const totalTasksElement = document.getElementById("totalTasks");
const pendingTasksElement = document.getElementById("pendingTasks");
const completedTasksElement = document.getElementById("completedTasks");

function renderProjects() {
    projectContainer.replaceChildren();

    for (const project of projectData) {
        const projectCard = document.createElement("article");
        const projectTitle = document.createElement("h3");
        const projectDescription = document.createElement("p");
        const progressTrack = document.createElement("div");
        const progressBar = document.createElement("span");
        const progressLabel = document.createElement("small");

        projectCard.className = "project-card";
        projectTitle.textContent = project.name;
        projectDescription.textContent = project.description;
        progressTrack.className = "progress";
        progressBar.style.width = `${project.progress}%`;
        progressBar.setAttribute("aria-label", `${project.progress}% complete`);
        progressLabel.textContent = `${project.progress}% Completed`;

        progressTrack.append(progressBar);
        projectCard.append(projectTitle, projectDescription, progressTrack, progressLabel);
        projectContainer.append(projectCard);
    }
}

function renderTasks() {
    tasksTableBody.replaceChildren();

    for (const task of taskData) {
        const taskRow = document.createElement("tr");

        for (const value of [
            task.name,
            task.assignedTo,
            task.deadline,
            task.priority,
            task.status
        ]) {
            const tableCell = document.createElement("td");
            tableCell.textContent = value;
            taskRow.append(tableCell);
        }

        tasksTableBody.append(taskRow);
    }
}

function updateStatistics() {
    const completedTaskCount = taskData.filter(
        (task) => task.status === "Completed"
    ).length;

    totalProjectsElement.textContent = projectData.length;
    totalTasksElement.textContent = taskData.length;
    pendingTasksElement.textContent = taskData.length - completedTaskCount;
    completedTasksElement.textContent = completedTaskCount;
}

function handleTaskSubmit(event) {
    event.preventDefault();

    const taskName = taskNameInput.value.trim();
    const assignedTo = assignedToInput.value.trim();

    if (!taskName || !assignedTo) {
        const invalidInput = taskName ? assignedToInput : taskNameInput;
        invalidInput.setCustomValidity("Please enter a value that is not only spaces.");
        invalidInput.reportValidity();
        invalidInput.setCustomValidity("");
        return;
    }

    taskData.push({
        name: taskName,
        assignedTo: assignedTo,
        deadline: deadlineInput.value,
        priority: priorityInput.value,
        status: "Pending"
    });

    taskForm.reset();
    renderTasks();
    updateStatistics();
}
=======
>>>>>>> c0202254dfdef72bebf40a8b1870c8f5af6d1db2

function welcomeMessage() {
    alert("Welcome to TeamTaskManager!");
}

<<<<<<< HEAD
taskForm.addEventListener("submit", handleTaskSubmit);
renderProjects();
renderTasks();
updateStatistics();

console.log("TeamTaskManager initialized successfully.");
=======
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
>>>>>>> c0202254dfdef72bebf40a8b1870c8f5af6d1db2
