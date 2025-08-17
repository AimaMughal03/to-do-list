const taskForm = document.querySelector(".task_form");
const taskInput = document.querySelector(".task_input");
const taskList = document.querySelector(".task_list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function taskElement(task, index) {
  const li = document.createElement("li");
  if (task.completed) {
    li.classList.add("completed");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;

  const span = document.createElement("span");
  span.textContent = task.text;
  span.classList.add("task-text");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  checkbox.addEventListener("change", () => {
    tasks[index].completed = checkbox.checked;
    saveTasks();
    renderTasks();
  });

  deleteBtn.addEventListener("click", () => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  });

  const leftSide = document.createElement("div");
  leftSide.classList.add("task-left");
  leftSide.appendChild(checkbox);
  leftSide.appendChild(span);

  li.appendChild(leftSide);
  li.appendChild(deleteBtn);
  return li;
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const element = taskElement(task, index);
    taskList.appendChild(element);
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text: text, completed: false });
    saveTasks();
    renderTasks();
    taskInput.value = "";
  }
});

renderTasks();
