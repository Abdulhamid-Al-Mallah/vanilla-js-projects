const input = document.querySelector("input"),
  form = document.querySelector("form"),
  select = document.querySelector("select"),
  counter = document.querySelector(".counter"),
  emptyText = document.querySelector(".empty"),
  todosContainer = document.querySelector(".todos-container");

let arrayOfTasks = [];

if (localStorage.getItem("tasks")) {
  arrayOfTasks = JSON.parse(localStorage.getItem("tasks"));
}

createElements(arrayOfTasks);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (input.value.trim() != "") {
    addTaskToArray(input.value.trim());
    input.value = "";
  }
  input.focus();
});
todosContainer.addEventListener("click", deleteAndDone);
select.addEventListener("change", display);

function addTaskToArray(taskText) {
  const task = {
    id: Date.now(),
    content: taskText,
    completed: false,
  };

  arrayOfTasks.push(task);
  createElements(arrayOfTasks);
  saveAtStorage(arrayOfTasks);
}

function escapeText(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function createElements(arrayOfTasks) {
  todosContainer.innerHTML = "";
  arrayOfTasks.forEach((taskInfo) => {
    const clas = taskInfo.completed ? "todo done" : "todo";
    todosContainer.innerHTML += `
   <div data-id="${taskInfo.id}" class="${clas}">
   <p title="Click to mark as done">${escapeText(taskInfo.content)}</p>
  <button class="check" title="Mark as done">&#10004</button>
  <button class="delete" title="Delete">&#10006</button>
  </div>
   `;
  });
  display();
}

function saveAtStorage(arrayOfTasks) {
  window.localStorage.setItem("tasks", JSON.stringify(arrayOfTasks));
}

function deleteAndDone(e) {
  const todo = e.target.closest(".todo");
  if (!todo) return;
  const id = todo.getAttribute("data-id");

  if (e.target.classList.contains("delete")) {
    removeFromStorage(id);
    todo.remove();
  } else if (e.target.classList.contains("check") || e.target.tagName == "P") {
    todo.classList.toggle("done");
    setDone(id);
  }
  display();
}

function setDone(taskId) {
  arrayOfTasks.forEach((task) => {
    if (task.id == +taskId) {
      task.completed = !task.completed;
    }
  });
  saveAtStorage(arrayOfTasks);
}

function removeFromStorage(taskId) {
  arrayOfTasks = arrayOfTasks.filter((task) => task.id != Number(taskId));
  saveAtStorage(arrayOfTasks);
}

function display() {
  const todoes = document.querySelectorAll(".todos-container .todo");
  let shown = 0;

  todoes.forEach((todo) => {
    const isDone = todo.classList.contains("done");
    let show = true;
    if (select.value == "completed") show = isDone;
    if (select.value == "not-completed") show = !isDone;
    todo.style.display = show ? "flex" : "none";
    if (show) shown++;
  });

  const left = arrayOfTasks.filter((task) => !task.completed).length;
  counter.innerHTML = `${left} task${left == 1 ? "" : "s"} left`;

  if (arrayOfTasks.length == 0) {
    emptyText.innerHTML = "No tasks yet, add your first one above";
  } else if (shown == 0) {
    emptyText.innerHTML = "No tasks here";
  } else {
    emptyText.innerHTML = "";
  }
}
