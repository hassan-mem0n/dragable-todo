const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");

const addTaskButton = document.querySelector("#addTaskButton");
const modal = document.querySelector("#modal");
const titleInput = document.querySelector("#titleInput");
const descriptionInput = document.querySelector("#descriptionInput");
const cancelButton = document.querySelector(".cancel");
const submitButton = document.querySelector(".submit");

let dragElement = null;

/* ---------- Modal ---------- */
addTaskButton.addEventListener("click", () => {
  modal.style.display = "flex";
});

cancelButton.addEventListener("click", () => {
  modal.style.display = "none";
});

/* ---------- Create Task ---------- */
submitButton.addEventListener("click", () => {
  const titleValue = titleInput.value.trim();
  const descriptionValue = descriptionInput.value.trim();

  if (titleValue.length === 0 || descriptionValue.length === 0) return;

  const task = document.createElement("div");
  task.className = "task";
  task.setAttribute("draggable", "true");

  const h2 = document.createElement("h2");
  h2.innerText = titleValue;

  const p = document.createElement("p");
  p.innerText = descriptionValue;

  const button = document.createElement("button");
  button.innerText = "Delete";

  /* delete task */
  button.addEventListener("click", () => {
    task.remove();
  });

  /* drag start */
  task.addEventListener("dragstart", () => {
    dragElement = task;
  });

  task.appendChild(h2);
  task.appendChild(p);
  task.appendChild(button);
  todo.appendChild(task);

  titleInput.value = "";
  descriptionInput.value = "";
  modal.style.display = "none";
});

/* ---------- Drag & Drop Columns ---------- */
function dragEventOnColumns(column) {
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  column.addEventListener("dragenter", () => {
    column.classList.add("hover-over");
  });

  column.addEventListener("dragleave", () => {
    column.classList.remove("hover-over");
  });

  column.addEventListener("drop", (e) => {
    e.preventDefault();

    if (dragElement) {
      column.appendChild(dragElement);
      dragElement = null;
    }

    column.classList.remove("hover-over");
  });
}

dragEventOnColumns(todo);
dragEventOnColumns(progress);
dragEventOnColumns(done);
