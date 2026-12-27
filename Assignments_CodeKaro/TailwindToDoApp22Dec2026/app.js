const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskCard = document.getElementById("taskCard");
const taskText = document.getElementById("taskText");
const checkBox = document.getElementById("checkBox");
const taskAvailable = localStorage.getItem("tasksArray.length");

const tasksArray = [];

addBtn.addEventListener("click", function taskAdd() {
  do {
    if (taskInput.value.trim() === "") return; // Prevents empty tasks

    tasksArray.push(taskInput.value);

    taskText.innerText = taskInput.value; // 1. Set the <p> text
    taskCard.classList.remove("hidden"); // 2. Make the div visible

    taskInput.value = ""; // Clear input

    localStorage.setItem("tasksArray", JSON.stringify(tasksArray));
  } while (tasksArray.length > 0);

  isTaskAvailable();
});

function taskDelete() {
  console.log("Delete btn clicked....");
}

function taskUpdate() {
  console.log("Update btn clicked....");
}

function isChecked() {
  if (checkBox.checked) {
    taskText.classList.add("line-through", "m-2");
    taskCard.id.remove("UpdateBtn");
  } else {
  }
}

function isTaskAvailable() {
  if (taskAvailable) {
    taskCard.classList.remove("hidden");
  } else {
    return false;
  }
}
