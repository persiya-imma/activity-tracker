// Activity data
const activities = [
    { id: 1, name: "Wake up early", completed: false },
    { id: 2, name: "Exercise", completed: false },
    { id: 3, name: "Study", completed: false },
    { id: 4, name: "Drink water", completed: false },
    { id: 5, name: "Read book", completed: false }
];

const list = document.getElementById("activityList");
const progressText = document.getElementById("progress");

// Load activities
function loadActivities() {
    list.innerHTML = "";

    activities.forEach((activity, index) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = activity.completed;

        checkbox.addEventListener("change", () => {
            activities[index].completed = checkbox.checked;
            updateUI();
        });

        const text = document.createElement("span");
        text.innerText = " " + activity.name;

        if (activity.completed) {
            text.classList.add("completed");
        }

        li.appendChild(checkbox);
        li.appendChild(text);

        list.appendChild(li);
    });

    updateProgress();
}

// Update UI
function updateUI() {
    loadActivities();
}

// Update progress
function updateProgress() {
    const completedCount = activities.filter(a => a.completed).length;
    const total = activities.length;

    progressText.innerText = `${completedCount} out of ${total} completed`;

    // Save to localStorage
    localStorage.setItem("completedCount", completedCount);
    localStorage.setItem("totalCount", total);
}

// Next page
function goToSummary() {
    window.location.href = "summary.html";
}

// Initial load
loadActivities();
