const todoInput = document.getElementById("todoInput");
const addTodoBtn = document.getElementById("addTodoBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const todoList = document.getElementById("todoList");

const THEME_KEY = "todo-theme";

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("theme-dark");
    themeToggleBtn.textContent = "Light mode";
  } else {
    document.body.classList.remove("theme-dark");
    themeToggleBtn.textContent = "Dark mode";
  }
  localStorage.setItem(THEME_KEY, theme);
}

function getSavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function toggleTheme() {
  const newTheme = document.body.classList.contains("theme-dark") ? "light" : "dark";
  applyTheme(newTheme);
}

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) {
    todoInput.value = "";
    todoInput.focus();
    return;
  }

  const li = document.createElement("li");
  li.className = "todo-item";

  const p = document.createElement("p");
  p.className = "todo-text";
  p.textContent = text;

  const button = document.createElement("button");
  button.className = "delete-btn";
  button.type = "button";
  button.textContent = "Delete";

  li.appendChild(p);
  li.appendChild(button);
  todoList.appendChild(li);

  todoInput.value = "";
  todoInput.focus();
}

function handleTodoListClick(event) {
  const target = event.target;

  if (target.classList.contains("delete-btn")) {
    const item = target.closest(".todo-item");
    if (item) {
      item.remove();
    }
    return;
  }

  if (target.classList.contains("todo-text")) {
    target.classList.toggle("completed");
  }
}

addTodoBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});

todoList.addEventListener("click", handleTodoListClick);

themeToggleBtn.addEventListener("click", toggleTheme);

window.addEventListener("DOMContentLoaded", () => {
  applyTheme(getSavedTheme());
});