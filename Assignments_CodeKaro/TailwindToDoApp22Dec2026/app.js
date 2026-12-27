const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskCard = document.getElementById("taskCard");
const taskText = document.getElementById("taskText");
const checkBox = document.getElementById("checkBox");

const tasksArray = [];

function taskAdd() {
  if (taskInput.value.trim() === "") return; // Prevents empty tasks

  tasksArray.push(taskInput.value);

  taskText.innerText = taskInput.value; // 1. Set the <p> text
  taskCard.classList.remove("hidden"); // 2. Make the div visible

  taskInput.value = ""; // Clear input
}

function taskDelete() {
  console.log("Delete btn clicked....");
}

function taskUpdate() {
  console.log("Update btn clicked....");
}

function isChecked() {
  if (checkBox.checked) {
    taskText.append('line-through');
    taskCard.removeChild("#updateBtn");
  } else {
    console.log("inside else block !!");
  }
}
