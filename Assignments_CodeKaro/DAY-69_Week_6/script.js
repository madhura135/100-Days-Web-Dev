let box = document.querySelector(".box");

box.addEventListener("mouseenter", () => {
  console.log("Cursor inside the box");
});

box.addEventListener("mouseleave", () => {
  console.log("Cursor outside the box");
});

const Checkbox = document.querySelector("#Orange,#Mango,#Apple");

Checkbox.addEventListener("change", (event) => {
  console.log("Is checked:", event.target.checked);
});

const keyupDiv = document.querySelector(".keyup-div");
keyupDiv.addEventListener("keyup", (event) => {
  console.log("Key released:", event.key);
  console.log(event.target.value);
});

const textBox = document.querySelector("#textArea");
textBox.addEventListener("scroll", () => {
  console.log("scrolled.....");
});

const cdnFiles = document.querySelector("link");
cdnFiles.addEventListener("load", () => {
  console.log("CDN loaded ..");
});
