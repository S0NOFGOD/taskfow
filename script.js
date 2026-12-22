"use strict";

// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

// Find the form, input, task list and task counter.
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");

// ==========================================
// 2. LOAD SAVED TASKS
// ==========================================

// Read previously saved tasks from browser storage.
// If nothing has been saved, start with an empty array.
let tasks = JSON.parse(
  localStorage.getItem("taskflow-tasks") || "[]"
);

// ==========================================
// 3. SAVE TASKS
// ==========================================

function saveTasks() {
  // Convert the task array into text and save it.
  localStorage.setItem(
    "taskflow-tasks",
    JSON.stringify(tasks)
  );
}

// ==========================================
// 4. DISPLAY TASKS
// ==========================================

function renderTasks() {
  // Remove old list items before drawing the latest state.
  list.replaceChildren();

  // Process each task in the array.
  tasks.forEach((task) => {
    // Create the HTML elements for one task.
    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    const label = document.createElement("span");
    const remove = document.createElement("button");

    // Configure the checkbox.
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Complete task");

    // Show the task name.
    label.textContent = task.title;

    // Configure the delete button.
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute(
      "aria-label",
      "Delete " + task.title
    );

    // Apply the completed-task style when necessary.
    item.classList.toggle("done", task.done);

    // When checked, update and save the task.
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;

      saveTasks();
      renderTasks();
    });

    // When clicked, remove the task and save the changes.
    remove.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);

      saveTasks();
      renderTasks();
    });

    // Place the elements inside the task row.
    item.append(checkbox, label, remove);

    // Add the finished row to the page.
    list.append(item);
  });

  // Count tasks that have not been completed.
  const remaining = tasks.filter(
    (task) => !task.done
  ).length;

  // Update the message shown above the list.
  count.textContent =
    `${remaining} tasks remaining`;
}

// ==========================================
// 5. ADD A NEW TASK
// ==========================================

form.addEventListener("submit", (event) => {
  // Prevent the browser from refreshing the page.
  event.preventDefault();

  // Read the input and remove surrounding whitespace.
  const title = input.value.trim();

  // Do not add an empty task.
  if (!title) return;

  // Create and store the new task.
  tasks.push({
    id: Date.now(),
    title: title,
    done: false
  });

  // Clear the input after adding the task.
  input.value = "";

  // Save the updated array and redraw the page.
  saveTasks();
  renderTasks();

  // Return the cursor to the input.
  input.focus();
});

// ==========================================
// 6. INITIALISE THE APPLICATION
// ==========================================

// Display saved tasks as soon as the page opens.
renderTasks();