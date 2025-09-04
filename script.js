// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
  let input = document.getElementById("todo-input");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleComplete(this)">${taskText}</span>
    <button onclick="deleteTask(this)">X</button>
  `;

  document.getElementById("todo-list").appendChild(li);
  saveTasks();
  input.value = "";
}

function toggleComplete(element) {
  element.parentElement.classList.toggle("completed");
  saveTasks();
}

function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}

function saveTasks() {
  let tasks = document.getElementById("todo-list").innerHTML;
  localStorage.setItem("todos", tasks);
}

function loadTasks() {
  let saved = localStorage.getItem("todos");
  if (saved) {
    document.getElementById("todo-list").innerHTML = saved;
  }
}