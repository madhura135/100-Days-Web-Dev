const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput"); // 1. Grab the element only

const tasksArray = [];

function taskAdd() {
  console.log("Add button Clicked.....");
  tasksArray.push(taskInput.value); // 2. Read .value at the moment of the click
  console.log(tasksArray);

  taskInput.value = ""; // Optional: clears the input box after adding
}

function taskDelete() {
  console.log("Delete btn clicked....");
}

function taskUpdate() {
  console.log("Update btn clicked....");
}
