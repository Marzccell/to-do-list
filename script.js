// ===== Ambil elemen =====
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");
const clearBtn = document.getElementById("clear-btn");

// ===== Muat data dari localStorage =====
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ===== Render list =====
function renderTodos() {
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.addEventListener("click", () => toggleComplete(index));

    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => deleteTodo(index));

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
  });

  localStorage.setItem("todos", JSON.stringify(todos));
}

// ===== Tambah todo =====
function addTodo() {
  const text = input.value.trim();
  if (text === "") return;
  todos.push({ text, completed: false });
  input.value = "";
  renderTodos();
}

// ===== Hapus satu todo =====
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// ===== Toggle selesai / belum =====
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// ===== Hapus semua =====
function clearAll() {
  todos = [];
  renderTodos();
}

// ===== Event listener =====
addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});
clearBtn.addEventListener("click", clearAll);

// ===== Inisialisasi awal =====
renderTodos();
