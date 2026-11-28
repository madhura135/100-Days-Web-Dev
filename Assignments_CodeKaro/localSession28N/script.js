const nameinp = document.getElementById("name-inp");
const emailinp = document.getElementById("email-inp");
const submitBtn = document.getElementById("submit");
const arrayObj = [];

// submitBtn.addEventListener("click", (e) => {
//   e.preventDefault(); // Prevents page reload if submitBtn is inside a <form>

//   let name = nameinp.value;
//   let email = emailinp.value;

//   console.log("This is name: " + name);
//   localStorage.setItem("name", name);
//   localStorage.setItem("email", email);
//   console.log("Length of local storage item: " + localStorage.length);

//   document.querySelector("span").innerText = name;
// });

// // Clear storage after 10 seconds (pass function name without parentheses)
// setTimeout(() => {
//   console.log("Clearing storage now...");
//   localStorage.clear();
// }, 60000);


submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let name = nameinp.value;
  let email = emailinp.value;
  let user = { name: name, email: email };
  arrayObj.push(user);

  localStorage.setItem("users", JSON.stringify(arrayObj));
  console.log(
    "here is the object saved in local storage:",
    JSON.parse(localStorage.getItem("users"))
  );
});
