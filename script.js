const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function renderTasks() {
  taskList.innerHTML = "";
  let filteredTasks = tasks.filter((task) => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
      <span class="task-name" contenteditable="false">${task.name}</span>
      <div class="buttons">
        <button class="edit">✏️</button>
        <button class="delete">🗑️</button>
      </div>
    `;

    li.querySelector(".task-name").addEventListener("click", () =>
      toggleComplete(index)
    );
    li.querySelector(".delete").addEventListener("click", () =>
      deleteTask(index)
    );
    li.querySelector(".edit").addEventListener("click", () =>
      editTask(index, li)
    );
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const taskName = taskInput.value.trim();
  if (taskName === "") return;
  tasks.push({ name: taskName, completed: false });
  taskInput.value = "";
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index, li) {
  const nameEl = li.querySelector(".task-name");
  const editBtn = li.querySelector(".edit");
  if (nameEl.isContentEditable) {
    nameEl.contentEditable = false;
    editBtn.textContent = "✏️";
    tasks[index].name = nameEl.textContent.trim();
    renderTasks();
  } else {
    nameEl.contentEditable = true;
    nameEl.focus();
    editBtn.textContent = "💾";
  }
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((f) => f.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
