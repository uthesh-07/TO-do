let tasks = [];
let filter = "all";

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

// Step 6: Save & Load
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function load() {
  try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  } catch {
    tasks = [];
  }
}

// Step 3: Render
function render() {
  list.innerHTML = "";

  let filtered = tasks.filter(task => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  filtered.forEach(task => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");
    li.innerHTML = `
      <input type="checkbox" data-action="toggle" data-id="${task.id}" ${task.done ? "checked" : ""}>
      <span>${task.text}</span>
      <button class="deleteBtn" data-action="delete" data-id="${task.id}">Delete</button>
    `;
    list.appendChild(li);
  });

  // Step 7: Counter
  const left = tasks.filter(t => !t.done).length;
  counter.textContent = `${left} tasks left`;
}

// Step 4: Add task
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = "";
  save();
  render();
});

// Step 5: Complete & Delete (Event Delegation)
list.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  const action = e.target.dataset.action;
  if (!id) return;

  if (action === "delete") {
    tasks = tasks.filter(t => t.id !== id);
  }
  if (action === "toggle") {
    const task = tasks.find(t => t.id === id);
    task.done = !task.done;
  }
  save();
  render();
});

// Step 7: Filter + Clear
document.querySelector(".filters").addEventListener("click", (e) => {
  if (!e.target.dataset.filter) return;
  filter = e.target.dataset.filter;
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  render();
});

document.getElementById("clearBtn").addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

// Start
load();
render();