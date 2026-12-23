const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const error = document.getElementById("error");

// Update the total and completed counts
function updateCounts() {
  document.getElementById("total").textContent = list.children.length;
  document.getElementById("completed").textContent =
    list.querySelectorAll("li.completed").length;
}

// Create one task row and add it to the list
function addTask(text, done = false) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = done;
  li.classList.toggle("completed", done);
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    updateCounts();
  });

  const span = document.createElement("span");
  span.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
    <path d="M3 6h18M8 6V3h8v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/></svg>`;
  deleteButton.setAttribute("aria-label", "Delete task");
  deleteButton.addEventListener("click", () => {
    li.remove();
    updateCounts();
  });

  li.append(checkbox, span, deleteButton);
  list.appendChild(li);
  updateCounts();
}

// Add a task when the form is submitted
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (text === "") {
    error.textContent = "Please enter a task.";
    return;
  }

  error.textContent = "";
  addTask(text);
  input.value = "";
  input.focus();
});

// Sample tasks shown in the assignment picture
addTask("Learn HTML", true);
addTask("Practice CSS", true);
addTask("Build JavaScript Projects");
addTask("Revise DOM Manipulation");